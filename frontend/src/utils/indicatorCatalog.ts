import type { IndicatorKind } from "../types/market";

export type IndicatorCategory = "technical" | "pattern" | "volume_fund";
export type IndicatorTag = "indicator" | "trend" | "oscillator" | "volatility" | "volume" | "pattern";

export interface IndicatorMeta {
  kind: IndicatorKind;
  name: string;
  enName: string;
  pane: "main" | "sub";
  category: IndicatorCategory;
  tags: IndicatorTag[];
  params: Record<string, number>;
  desc: string;
}

export const INDICATOR_CATALOG: IndicatorMeta[] = [
  { kind: "MA", name: "MA MA", enName: "Moving average simple (SMA)", pane: "main", category: "technical", tags: ["indicator", "trend"], params: { p1: 5, p2: 10, p3: 20, p4: 60 }, desc: "Overlay multi-period simple moving average (5/10/20/60)" },
  { kind: "EMA", name: "EMA EMA", enName: "Moving average exponential (EMA)", pane: "main", category: "technical", tags: ["indicator", "trend"], params: { p1: 12, p2: 26, p3: 200 }, desc: "Overlay EMA (12/26/200)" },
  { kind: "ALMA", name: "ALMA MA", enName: "Arnaud Legoux moving average", pane: "main", category: "technical", tags: ["indicator", "trend"], params: { window: 9, offset: 0.85, sigma: 6 }, desc: "Gaussian-weighted moving average balancing low lag and smoothness" },
  { kind: "WMA", name: "WMA WMA", enName: "Moving average weighted", pane: "main", category: "technical", tags: ["indicator", "trend"], params: { period: 20 }, desc: "Linearly weighted moving average favoring recent bars" },
  { kind: "HMA", name: "Hull MA (HMA) HMA", enName: "Hull moving average", pane: "main", category: "technical", tags: ["indicator", "trend"], params: { period: 20 }, desc: "Ultra-low-lag smooth trend moving average" },
  { kind: "DEMA", name: "DEMA DEMA", enName: "Double EMA", pane: "main", category: "technical", tags: ["indicator", "trend"], params: { period: 20 }, desc: "2×EMA - EMA(EMA) Fast MA" },
  { kind: "TEMA", name: "TEMA TEMA", enName: "Triple EMA", pane: "main", category: "technical", tags: ["indicator", "trend"], params: { period: 20 }, desc: "Triple exponential moving average for further lag reduction" },
  { kind: "VWMA", name: "VWMA VWMA", enName: "Volume weighted moving average", pane: "main", category: "technical", tags: ["indicator", "trend", "volume"], params: { period: 20 }, desc: "Volume-weighted moving average price line" },
  { kind: "VWAP", name: "VWAP VWAP", enName: "Volume weighted average price", pane: "main", category: "volume_fund", tags: ["indicator", "volume", "trend"], params: {}, desc: "Intraday institutional cost basis line resetting each day" },
  { kind: "BOLL", name: "Bollinger BOLL", enName: "Bollinger bands", pane: "main", category: "technical", tags: ["indicator", "volatility"], params: { period: 20, mult: 2 }, desc: "Standard deviation volatility channel (20, 2)" },
  { kind: "KC", name: "Keltner Channel KC", enName: "Keltner channels", pane: "main", category: "technical", tags: ["indicator", "volatility", "trend"], params: { period: 20, mult: 2 }, desc: "EMA Mid + ATR volatility trend channel" },
  { kind: "DC", name: "Donchian Channel DC", enName: "Donchian channels", pane: "main", category: "technical", tags: ["indicator", "volatility", "trend"], params: { period: 20 }, desc: "N Period High/Low breakout channel" },
  { kind: "SUPERTREND", name: "Supertrend Supertrend", enName: "Supertrend", pane: "main", category: "technical", tags: ["indicator", "trend"], params: { period: 10, mult: 3 }, desc: "Based on ATR trend-flipping trailing stop band" },
  { kind: "SAR", name: "Parabolic SAR Parabolic SAR", enName: "Parabolic SAR", pane: "main", category: "technical", tags: ["indicator", "trend"], params: { step: 0.02, max: 0.2 }, desc: "Parabolic stop and reverse trailing dots" },
  { kind: "ICHIMOKU", name: "Ichimoku Cloud Ichimoku", enName: "Ichimoku cloud", pane: "main", category: "technical", tags: ["indicator", "trend"], params: { tenkan: 9, kijun: 26, senkouB: 52 }, desc: "Conversion line, base line, and leading span cloud system" },
  { kind: "PIVOT", name: "Pivot Points Pivot Points", enName: "Pivot points standard", pane: "main", category: "pattern", tags: ["indicator", "pattern"], params: { lookback: 20 }, desc: "Calculated from period HLC P/R1/R2/S1/S2 S/R" },
  { kind: "AUTO_FIB", name: "Auto Fib Retracement", enName: "Auto fib retracement", pane: "main", category: "pattern", tags: ["pattern", "trend"], params: { lookback: 120 }, desc: "Auto-detects range high/low and projects levels 0~1 Fib Levels" },
  { kind: "AUTO_TREND", name: "Auto Trendline", enName: "Auto trendlines", pane: "main", category: "pattern", tags: ["pattern", "trend"], params: { lookback: 80 }, desc: "Automatically connects recent swing highs and lows as trend boundaries" },
  { kind: "ZIGZAG", name: "ZigZag ZigZag", enName: "Zig Zag", pane: "main", category: "pattern", tags: ["pattern", "trend"], params: { deviation: 3 }, desc: "Filters noise below threshold and connects major swing highs and lows" },

  { kind: "VOL", name: "Volume Volume", enName: "Volume", pane: "sub", category: "volume_fund", tags: ["indicator", "volume"], params: {}, desc: "Separate pane volume histogram" },
  { kind: "VOL_24H", name: "2424h rolling volume", enName: "24-hour volume", pane: "sub", category: "volume_fund", tags: ["indicator", "volume"], params: { bars: 24 }, desc: "Last N bar rolling cumulative volume curve" },
  { kind: "AD", name: "Cumul/A/D Line A/D", enName: "Accumulation/distribution", pane: "sub", category: "volume_fund", tags: ["indicator", "volume"], params: {}, desc: "Measures accumulation/distribution from close location and volume" },
  { kind: "OBV", name: "OBV OBV", enName: "On balance volume", pane: "sub", category: "volume_fund", tags: ["indicator", "volume"], params: {}, desc: "Cumulative volume energy line driven by price direction" },
  { kind: "CMF", name: "Chaikin Money Flow CMF", enName: "Chaikin money flow", pane: "sub", category: "volume_fund", tags: ["indicator", "volume", "oscillator"], params: { period: 20 }, desc: "Measures net buying/selling money flow intensity (-1 ~ +1)" },
  { kind: "MFI", name: "MFI MFI", enName: "Money flow index", pane: "sub", category: "volume_fund", tags: ["indicator", "volume", "oscillator"], params: { period: 14 }, desc: "Volume-weighted overbought/oversold strength oscillator (0~100)" },

  { kind: "MACD", name: "MACD MACD", enName: "MACD", pane: "sub", category: "technical", tags: ["indicator", "trend", "oscillator"], params: { fast: 12, slow: 26, signal: 9 }, desc: "DIF / DEA & Histogram (12, 26, 9)" },
  { kind: "RSI", name: "RSI RSI", enName: "Relative strength index", pane: "sub", category: "technical", tags: ["indicator", "oscillator"], params: { period: 14 }, desc: "Wilder Smoothed overbought/oversold oscillator (14)" },
  { kind: "KDJ", name: "Stochastic KDJ", enName: "KDJ stochastic", pane: "sub", category: "technical", tags: ["indicator", "oscillator"], params: { n: 9, m1: 3, m2: 3 }, desc: "K/D/J Stochastic Oscillator (9, 3, 3)" },
  { kind: "ATR", name: "ATR ATR", enName: "Average true range", pane: "sub", category: "technical", tags: ["indicator", "volatility"], params: { period: 14 }, desc: "Measures expansion and contraction of true range (14)" },
  { kind: "AROON", name: "Aroon Aroon", enName: "Aroon", pane: "sub", category: "technical", tags: ["indicator", "trend", "oscillator"], params: { period: 14 }, desc: "Tracks bars since highs/lows to gauge trend strength" },
  { kind: "ADX", name: "ADX ADX", enName: "Average directional index", pane: "sub", category: "technical", tags: ["indicator", "trend"], params: { period: 14 }, desc: "ADX & +DI / -DI Trend Strength" },
  { kind: "AO", name: "Momentum AO", enName: "Awesome oscillator", pane: "sub", category: "technical", tags: ["indicator", "oscillator"], params: { fast: 5, slow: 34 }, desc: "Median fast/MACD histogram bars" },
  { kind: "CCI", name: "CCI CCI", enName: "Commodity channel index", pane: "sub", category: "technical", tags: ["indicator", "oscillator"], params: { period: 20 }, desc: "Overbought/oversold oscillator measuring deviation from statistical mean" },
  { kind: "STOCH", name: "Stochastic Stoch", enName: "Stochastic", pane: "sub", category: "technical", tags: ["indicator", "oscillator"], params: { k: 14, d: 3, smooth: 3 }, desc: "Classic %K / %D Stochastic (14, 3, 3)" },
  { kind: "STOCH_RSI", name: "Stoch RSI Ind", enName: "Stochastic RSI", pane: "sub", category: "technical", tags: ["indicator", "oscillator"], params: { rsiPeriod: 14, stochPeriod: 14, k: 3, d: 3 }, desc: "to RSI High-sensitivity oscillator applying double stochastic normalization" },
  { kind: "WILLR", name: "Williams %R Williams %R", enName: "Williams %R", pane: "sub", category: "technical", tags: ["indicator", "oscillator"], params: { period: 14 }, desc: "Range high/low overbought/oversold oscillator (-100 ~ 0)" },
  { kind: "MOM", name: "Momentum Momentum", enName: "Momentum", pane: "sub", category: "technical", tags: ["indicator", "oscillator"], params: { period: 10 }, desc: "Current close vs N Price difference vs prior period close" },
  { kind: "ROC", name: "ROC ROC", enName: "Rate of change", pane: "sub", category: "technical", tags: ["indicator", "oscillator"], params: { period: 12 }, desc: "N Percent rate of price change over period" },
  { kind: "CHOP", name: "Oscillator Choppiness", enName: "Choppiness index", pane: "sub", category: "technical", tags: ["indicator", "volatility", "oscillator"], params: { period: 14 }, desc: "Distinguishes ranging consolidation (>61.8) or trend (<38.2)" },
  { kind: "TRIX", name: "TRIX TRIX", enName: "TRIX", pane: "sub", category: "technical", tags: ["indicator", "trend", "oscillator"], params: { period: 15 }, desc: "Rate of change of triple-smoothed log EMA" },
  { kind: "BBW", name: "BB Width BBW", enName: "Bollinger bands width", pane: "sub", category: "technical", tags: ["indicator", "volatility"], params: { period: 20, mult: 2 }, desc: "(Upper - Lower) / Mid Squeeze & expansion" },
  { kind: "STDDEV", name: "StdDev Volatility StdDev", enName: "Standard deviation", pane: "sub", category: "technical", tags: ["indicator", "volatility"], params: { period: 20 }, desc: "Close N Period StdDev" },
];

export const INDICATOR_META_MAP = Object.fromEntries(
  INDICATOR_CATALOG.map((item) => [item.kind, item])
) as Record<IndicatorKind, IndicatorMeta>;

export const INDICATOR_TEMPLATES = Object.fromEntries(
  INDICATOR_CATALOG.map((item) => [item.kind, { name: item.name, pane: item.pane, params: item.params }])
) as Record<IndicatorKind, { name: string; pane: "main" | "sub"; params: Record<string, number> }>;
