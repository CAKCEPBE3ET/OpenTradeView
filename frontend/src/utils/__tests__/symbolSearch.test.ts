import { describe, expect, it } from "vitest";
import type { SearchResult } from "../../types/market";
import { isImeConfirmEvent, pickSearchEnterSymbol } from "../symbolSearch";

const mk = (symbol: string): SearchResult => ({
  symbol,
  name: symbol,
  market_type: "us_equity",
  exchange: "NYSE",
  quote_type: "EQUITY",
});

describe("symbolSearch", () => {
  it("Accurately detects IME composition state and confirmation Enter events", () => {
    expect(isImeConfirmEvent({}, true, 0, 1000)).toBe(true);
    expect(isImeConfirmEvent({ nativeEvent: { isComposing: true } }, false, 0, 1000)).toBe(true);
    expect(isImeConfirmEvent({ keyCode: 229 }, false, 0, 1000)).toBe(true);
    expect(isImeConfirmEvent({}, false, 950, 1000)).toBe(true); // compositionend post 50ms in
    expect(isImeConfirmEvent({}, false, 800, 1000)).toBe(false);
    expect(isImeConfirmEvent({ nativeEvent: { isComposing: false }, keyCode: 13 }, false, 0, 1000)).toBe(false);
  });

  it("Reject stale search results and prioritize exact ticker match", () => {
    const staleList = [mk("0P00005V1D.BO"), mk("COHR")];
    expect(pickSearchEnterSymbol("cohr", "co h r", staleList)).toBeNull();
    expect(pickSearchEnterSymbol("cohr", "cohr", staleList)).toBe("COHR");
    expect(pickSearchEnterSymbol("coh", "coh", [mk("COHX"), mk("COHR")])).toBe("COHX");
    expect(pickSearchEnterSymbol("cohr", "cohr", [])).toBeNull();
  });
});
