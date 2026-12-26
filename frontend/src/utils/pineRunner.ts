import type { Bar } from "../types/market";
import { executePineCore, type PineExecutionResult, type RunPineOptions } from "./pineCore";

export {
  aggregateBarsByMinutes,
  extractPineInputs,
  formatPineError,
  mapOpenViewIntervalToPine,
  mapPineTimeframeToOpenView,
  preprocessPineCode,
  type PineErrorDetail,
  type PineExecutionResult,
  type RunPineOptions,
} from "./pineCore";

const MAX_RUNS_PER_WORKER = 40;
const WORKER_IDLE_MS = 45_000;

let workerInst: Worker | null = null;
let workerRunCount = 0;
let workerIdleTimer: ReturnType<typeof setTimeout> | null = null;
let nextRunId = 1;
const pendingRuns = new Map<
  number,
  { resolve: (r: PineExecutionResult) => void; reject: (e: Error) => void; fetchBars?: (s: string, iv: string) => Promise<Bar[]> }
>();

function clearWorkerIdleTimer() {
  if (workerIdleTimer) {
    clearTimeout(workerIdleTimer);
    workerIdleTimer = null;
  }
}

/**
 * Destroy PineTS Web Worker and free its V8 heap memory; pending tasks will be safely rejected.
 */
export function terminatePineWorker(reason = "Pine Worker Slept & freed"): void {
  clearWorkerIdleTimer();
  for (const [, j] of pendingRuns) j.reject(new Error(reason));
  pendingRuns.clear();
  if (workerInst) {
    try {
      workerInst.terminate();
    } catch {
      /* ignore */
    }
    workerInst = null;
  }
  workerRunCount = 0;
}

function scheduleWorkerIdleCleanup() {
  clearWorkerIdleTimer();
  if (pendingRuns.size > 0 || !workerInst) return;
  if (workerRunCount >= MAX_RUNS_PER_WORKER) {
    terminatePineWorker("worker_recycle");
    return;
  }
  workerIdleTimer = setTimeout(() => {
    workerIdleTimer = null;
    if (pendingRuns.size === 0) {
      terminatePineWorker("worker_idle_timeout");
    }
  }, WORKER_IDLE_MS);
}

function getPineWorker(): Worker | null {
  if (typeof Worker === "undefined") return null;
  if (workerInst) return workerInst;
  try {
    const w = new Worker(new URL("./pineWorker.ts", import.meta.url), { type: "module" });
    w.onmessage = async (ev: MessageEvent) => {
      const msg = ev.data;
      if (msg.type === "fetchBars") {
        const jobId = Number(String(msg.reqId).split(":")[0]);
        const job = pendingRuns.get(jobId);
        try {
          const bars = job?.fetchBars ? await job.fetchBars(msg.symbol, msg.interval) : [];
          w.postMessage({ type: "fetchBarsResult", reqId: msg.reqId, bars });
        } catch (err) {
          w.postMessage({ type: "fetchBarsResult", reqId: msg.reqId, error: err instanceof Error ? err.message : String(err) });
        }
        return;
      }
      const job = pendingRuns.get(msg.id);
      if (!job) return;
      pendingRuns.delete(msg.id);
      workerRunCount += 1;
      if (msg.type === "done") job.resolve(msg.result);
      else job.reject(new Error(msg.error || "Pine Worker Exec Failed"));
      scheduleWorkerIdleCleanup();
    };
    w.onerror = () => {
      terminatePineWorker("Pine Worker Aborted");
    };
    workerInst = w;
    return w;
  } catch {
    return null;
  }
}

/**
 * Browser environment auto-runs in Web Worker async execution PineTS（Zero main-thread UI blocking),Node/Vitest None Worker fallback to main thread.
 */
export async function runPineScript(
  code: string,
  bars: Bar[],
  symbol = "AAPL",
  interval = "1d",
  options?: RunPineOptions
): Promise<PineExecutionResult> {
  const worker = getPineWorker();
  if (!worker) {
    return executePineCore(code, bars, symbol, interval, options);
  }
  clearWorkerIdleTimer();
  const id = nextRunId++;
  return new Promise<PineExecutionResult>((resolve, reject) => {
    pendingRuns.set(id, { resolve, reject, fetchBars: options?.fetchBars });
    worker.postMessage({
      type: "run", id, code, bars, symbol, interval,
      inputs: options?.inputs, hasFetcher: Boolean(options?.fetchBars),
    });
  });
}
