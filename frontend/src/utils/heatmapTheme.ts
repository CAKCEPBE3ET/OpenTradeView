import type { ColorScheme, HeatmapPerfPeriod } from "../types/market";

export const FULL_MAP_POOL_OPTIONS: Array<{ id: string; label: string; badge?: string }> = [
  { id: "sp500", label: "S&P 500 S&P All", badge: "500" },
  { id: "nasdaq100", label: "Nasdaq 100 NDX", badge: "100" },
  { id: "dow30", label: "Dow 30 Dow Jones", badge: "30" },
  { id: "us_all", label: "US Stocks Top 500", badge: "US" },
  { id: "etf", label: "US ETF Top 120", badge: "ETF" },
];

export const LEGACY_POOL_OPTIONS: Array<{ id: string; label: string }> = [
  { id: "sp_core", label: "S&P 500 59 Top" },
  { id: "nasdaq_core", label: "NASDAQ Core Tech" },
  { id: "watchlist", label: "My Watchlist Heatmap" },
];

export const PERF_PERIOD_OPTIONS: Array<{ id: HeatmapPerfPeriod; label: string; shortLabel: string; maxScale: number }> = [
  { id: "1d", label: "Today 1D", shortLabel: "1D", maxScale: 3 },
  { id: "1w", label: "1W 1W", shortLabel: "1W", maxScale: 6 },
  { id: "1m", label: "1M 1M", shortLabel: "1M", maxScale: 12 },
  { id: "3m", label: "3M 3M", shortLabel: "3M", maxScale: 20 },
  { id: "6m", label: "6M 6M", shortLabel: "6M", maxScale: 30 },
  { id: "ytd", label: "YTD YTD", shortLabel: "YTD", maxScale: 30 },
  { id: "1y", label: "1Y 1Y", shortLabel: "1Y", maxScale: 35 },
];

const SECTOR_CN_MAP: Record<string, string> = {
  Technology: "Tech",
  "Communication Services": "Comm. Services",
  "Consumer Cyclical": "Cons. Disc.",
  "Consumer Defensive": "Cons. Staples",
  Financial: "Fin",
  Healthcare: "Healthcare",
  Industrials: "Ind.",
  Energy: "Energy",
  Utilities: "Utilities",
  "Real Estate": "Real Estate",
  "Basic Materials": "Materials",
  Equity: "Equities ETF",
  "Fixed Income": "Bonds ETF",
  Commodities: "Commodities ETF",
  Currency: "FX ETF",
  Alternatives: "Alts ETF",
  "Multi-Asset": "Multi-Asset ETF",
};

export function formatSectorTitle(name: string): string {
  const cn = SECTOR_CN_MAP[name];
  return cn ? `${name.toUpperCase()} (${cn})` : name;
}

export function getPeriodMaxScale(period: HeatmapPerfPeriod): number {
  return PERF_PERIOD_OPTIONS.find((p) => p.id === period)?.maxScale ?? 3;
}

/** Finviz High Contrast 7 color scale: adapts to timeframe thresholds, supports green-up/red-down and A Red-up/Green-down. */
export function getHeatmapTileColor(pct: number, scheme: ColorScheme, maxScale = 3): string {
  const neutralThreshold = maxScale * 0.04;
  const ratio = Math.abs(pct) / Math.max(maxScale, 1);
  if (Math.abs(pct) < neutralThreshold) return "#363a45";
  const isGreen = (scheme === "intl" && pct >= 0) || (scheme === "cn" && pct < 0);
  if (isGreen) {
    if (ratio >= 0.92) return "#16b34a";
    if (ratio >= 0.55) return "#22914b";
    if (ratio >= 0.24) return "#2b6f47";
    return "#2f4e3d";
  }
  if (ratio >= 0.92) return "#ea2d2d";
  if (ratio >= 0.55) return "#bf3030";
  if (ratio >= 0.24) return "#8d3436";
  return "#5f3236";
}

export function formatCapShort(v: number): string {
  if (!v || v <= 0) return "--";
  if (v >= 1e12) return `${(v / 1e12).toFixed(2)}T`;
  if (v >= 1e9) return `${(v / 1e9).toFixed(1)}B`;
  return `${(v / 1e6).toFixed(0)}M`;
}
