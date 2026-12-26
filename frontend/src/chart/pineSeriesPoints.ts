import type { Time } from "lightweight-charts";

export const PINE_LINE_BREAK_COLOR = "rgba(0, 0, 0, 0)";

/**
 * will Pine plot series points to Lightweight Charts series points.
 *
 * Lightweight Charts v5 的 LineSeries `walkLine` skips `{ time }` blank points and connect adjacent valid points,
 * Per seg `items[i-1] -> items[i]` Use `items[i-1].color` drawn; therefore for `linebr`，
 * Adjacent `null` Set transparent color on the last valid point before a gap to avoid drawing across `na` across gaps with messy lines.
 */
export function toPineSeriesPoints(
  style: string | undefined,
  pts: Array<{ time: number; value: number | null }>
) {
  if (
    style === "histogram" ||
    style === "columns" ||
    style === "area" ||
    style === "circles" ||
    style === "cross"
  ) {
    return pts
      .filter((pt): pt is { time: number; value: number } => pt.value !== null)
      .map((pt) => ({ time: pt.time as Time, value: pt.value }));
  }

  if (style === "linebr") {
    return pts.map((pt, i) => {
      if (pt.value === null) return { time: pt.time as Time };
      const nextIsGap = i + 1 < pts.length && pts[i + 1].value === null;
      return nextIsGap
        ? { time: pt.time as Time, value: pt.value, color: PINE_LINE_BREAK_COLOR }
        : { time: pt.time as Time, value: pt.value };
    });
  }

  return pts.map((pt) => (pt.value === null ? { time: pt.time as Time } : { time: pt.time as Time, value: pt.value }));
}
