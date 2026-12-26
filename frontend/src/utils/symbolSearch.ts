import type { SearchResult } from "../types/market";

/** Checks if key event belongs to Chinese/CJK IME (IME）IME composition commit. */
export function isImeConfirmEvent(
  e: { keyCode?: number; nativeEvent?: { isComposing?: boolean } },
  isComposing: boolean,
  lastCompositionEndAt: number,
  now = Date.now()
): boolean {
  return Boolean(
    isComposing ||
      e.nativeEvent?.isComposing ||
      e.keyCode === 229 ||
      now - lastCompositionEndAt < 80
  );
}

/**
 * Safely pick the Enter key target symbol from filtered results.
 * Only if `resolvedQuery` vs curr `query` match before accepting list results, preventing rapid Enter presses from selecting stale items;
 * Prioritize exact symbol match if available.
 */
export function pickSearchEnterSymbol(
  query: string,
  resolvedQuery: string,
  filtered: SearchResult[]
): string | null {
  const q = query.trim();
  if (q !== resolvedQuery.trim() || filtered.length === 0) return null;
  const upper = q.toUpperCase();
  const exact = filtered.find((item) => item.symbol.trim().toUpperCase() === upper);
  return exact ? exact.symbol : filtered[0].symbol;
}
