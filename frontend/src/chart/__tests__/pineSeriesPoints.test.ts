import { describe, expect, it } from "vitest";
import { PINE_LINE_BREAK_COLOR, toPineSeriesPoints } from "../pineSeriesPoints";

describe("toPineSeriesPoints", () => {
  it("style=linebr at null Set transparent color on last valid point before a gap to break cross-gap lines", () => {
    const pts = [
      { time: 1, value: 91 },
      { time: 2, value: 93 },
      { time: 3, value: null },
      { time: 4, value: null },
      { time: 5, value: 92 }, // Isolated pt
      { time: 6, value: null },
      { time: 7, value: 94 },
      { time: 8, value: 95 },
    ];
    expect(toPineSeriesPoints("linebr", pts)).toEqual([
      { time: 1, value: 91 },
      { time: 2, value: 93, color: PINE_LINE_BREAK_COLOR },
      { time: 3 },
      { time: 4 },
      { time: 5, value: 92, color: PINE_LINE_BREAK_COLOR },
      { time: 6 },
      { time: 7, value: 94 },
      { time: 8, value: 95 },
    ]);
  });

  it("style=circles/cross filtered out null keep valid points only", () => {
    const pts = [
      { time: 1, value: null },
      { time: 2, value: 87 },
      { time: 3, value: null },
    ];
    expect(toPineSeriesPoints("circles", pts)).toEqual([{ time: 2, value: 87 }]);
    expect(toPineSeriesPoints("cross", pts)).toEqual([{ time: 2, value: 87 }]);
  });

  it("Std style=line no transparent gap", () => {
    const pts = [
      { time: 1, value: 10 },
      { time: 2, value: null },
      { time: 3, value: 12 },
    ];
    expect(toPineSeriesPoints("line", pts)).toEqual([
      { time: 1, value: 10 },
      { time: 2 },
      { time: 3, value: 12 },
    ]);
  });
});
