import type { PineInputMeta } from "../types/market";

interface LocalizedInputEntry {
  label: string;
  tooltip: string;
}

const SCRIPT_TITLE_ZH_MAP: Record<string, string> = {
  "apex signal matrix pro": "ASM Pro Signal Matrix",
  "asm pro": "ASM Pro Signal Matrix",
  "gex option walls": "GEX Opt Gamma Wall",
  gex: "GEX Opt Gamma Wall",
};

const GROUP_ZH_MAP: Record<string, string> = {
  engine: "Core Engine (Base Timeframe)",
  "signal thresholds": "Signal Thresholds (Scoring)",
  filters: "Filters (False Signal Guard)",
  "risk model": "Risk & TP/SL",
  "scoring weights": "Weights (5dimensions)",
  zones: "S/R Zones",
  visual: "Chart Display",
  dashboard: "Dashboard panel",
  alerts: "Alerts",
};

// [normalizedTitleKey, varId, Label, Description]
const INPUT_DEFS: Array<[string, string, string, string]> = [
  ["core lookback", "inputLookback", "Core lookback", "Lookback bars used for scoring K bars. Higher values make scoring smoother but slower; lower values react faster."],
  ["swing confirmation length", "inputSwingLen", "Pivot confirmation bars", "bars left/right K bars to confirm a swing high or low. Higher values detect only major turning points."],
  ["atr length", "inputATRLen", "Volatility period", "Lookback bar count K bars average range, used to auto-size stop loss width and offset signal labels K away."],
  ["fast ema", "inputEMAFast", "Fast MA", "Fast line (blue) K bar count. Closely tracks current price to detect early shifts in short-term strength."],
  ["mid ema", "inputEMAMid", "Mid MA", "Mid line (orange) K bar count used with the fast line to form the ribbon and judge swing trend."],
  ["slow ema", "inputEMASlow", "Slow MA", "Slow line (gray) K bar count (bull/bear line). Price above indicates a bullish macro trend; below indicates bearish."],
  ["adx length", "inputADXLen", "Trend strength period", "Identifies whether market is“Strong Rally/Crash”or“whipsawing in place”period, default 14 done."],
  ["score smoothing", "inputSmooth", "Score smoothing", "Smooths the scoring curve to reduce sudden jumps.1 means no smoothing; higher values are smoother."],
  ["entry threshold", "inputEntryThreshold", "Signal score threshold", "Minimum bull/bear score (0-100）before signaling buy/sell signals. Higher values are more conservative; lower values trigger more often."],
  ["strong entry threshold", "inputStrongThreshold", "Strong signal score", "Scores above this threshold show a plus strong signal (BUY+ / SELL+），means multiple conditions align together."],
  ["exit threshold", "inputExitThreshold", "Exit threshold score", "When the position direction score drops below this threshold, alerts you to consider exiting (EXIT）。"],
  ["bias edge", "inputBiasEdge", "Score spread", "Minimum gap between bull and bear score to consider bias“Bullish”or“Bearish”，Too small a gap shows Neutral."],
  ["signal cooldown (bars)", "inputCooldown", "Signal cooldown (K bars)", "Minimum bars to wait after a signal before firing again K bars cooldown before allowing the next signal to prevent repeated alerts in the same wave."],
  ["use higher-timeframe alignment", "inputUseHTF", "Higher timeframe filter", "When enabled, checks if the higher timeframe agrees before signaling to avoid trading against the main trend and reduce whipsaws."],
  ["higher-timeframe", "inputHTF", "Higher timeframe", "Timeframe used for major trend filter when enabled above (default 240 means 4 hour chart)."],
  ["avoid choppy regime", "inputAvoidChop", "Filter sideways chop", "When enabled, suppresses signals during choppy sideways markets to avoid getting whipsawed."],
  ["use session filter", "inputUseSessionFilter", "Session filter only", "When enabled, triggers buy/sell signals only within the time window below and filters out quiet sessions."],
  ["allowed session", "inputSession", "Allowed signal hours", "Enter allowed signal session window (format like 0700-1700），Active only when session filter is enabled."],
  ["minimum r:r", "inputMinRR", "Min R/R ratio", "Minimum reward-to-risk ratio required to take a signal. Default 1.2 at least“Loss 1 chance to earn 1.2 tile”。"],
  ["base stop atr", "inputStopATR", "Stop loss multiplier", "Distance of the stop loss line (as a multiple of average volatility). Larger values avoid getting stopped out by noise, but increase risk per trade."],
  ["trail atr", "inputTrailATR", "Trailing stop distance", "Distance of the yellow trailing stop line from price after moving into profit. Too tight may exit early; too wide gives back more profit."],
  ["trail lookback", "inputTrailLookback", "Trailing stop lookback", "Recent bars used for yellow trailing stop line K bars high/low to trail up or down and protect profits."],
  ["tp1 r multiple", "inputRR1", "TP1 multiplier", "Multiplier of stop loss distance for the 1st green TP target (default 1 x risk 1 risk before reward 1 blocks)."],
  ["tp2 r multiple", "inputRR2", "TP2 multiplier", "Multiplier of stop loss distance for the 2nd green TP target (default 2 x target 2 x risk)."],
  ["tp3 r multiple", "inputRR3", "TP3 multiplier", "Multiplier of stop loss distance for the 3rd green TP target (default 3 x: target big moves 3 x return)."],
  ["clear trade map on exit", "inputResetPlanOnExit", "Auto-clear old trade lines after exit", "Strongly recommended: erase old entry lines immediately after trade closes/SL/TP lines to prevent old prices from compressing K compressed."],
  ["trend", "inputWeightTrend", "Trend weight", "Weight of moving average alignment and trend strength in total score (0 to 1 between,5 weights usually total ~ 1）。"],
  ["momentum", "inputWeightMomentum", "Momentum weight", "Price Up/Weight of upside/downside acceleration and momentum indicators in total score."],
  ["structure", "inputWeightStructure", "Structure weight", "Weight of swing breakouts and support/resistance structure in the total score."],
  ["participation", "inputWeightParticipation", "Volume weight", "Weight of volume expansion confirmation in total score."],
  ["risk/reward", "inputWeightRisk", "Risk/Reward weight", "Weight of risk/reward attractiveness at the current level in the total score."],
  ["show demand/supply zones", "inputShowZones", "Show support & resistance zones", "Draws lower green support zones (potential bounce areas) and upper red resistance zones (potential rejection areas) on the chart."],
  ["zone memory", "inputZoneDepth", "S/R memory pivots", "Maximum number of historical swing points used to build support and resistance zones."],
  ["zone width (atr)", "inputZoneWidthATR", "S/R zone width", "Green Band/Thickness of the green/red zones (in average volatility units) for clearer visual range reading."],
  ["show liquidity sweep marks", "inputShowSweepMarks", "Show sweep dots", "When price briefly sweeps a high/low and snaps back, marks K bar marks an orange“S”dot alert."],
  ["show ema ribbon", "inputShowRibbon", "Show MA Ribbon", "Show on K overlays fast, mid, and slow lines with a translucent trend ribbon."],
  ["show trade map", "inputShowTradeMap", "Show trade plan lines", "Whether to draw the blue entry line, red stop loss line, green take profit targets, and yellow trailing protection line."],
  ["color candles by bias", "inputShowBarColor", "Color by bias K Color", "When on, bullish bias K candles teal on bullish bias, pink on bearish; off restores standard red/green K ."],
  ["show bias background", "inputShowBackground", "Show bias background", "Whether to tint chart background subtly green/red background tint for overall bias; disable for a cleaner look."],
  ["show marker shapes", "inputShowSignalMarkers", "Show signal arrows", "At signal K bars with compact arrows, crosses, and shapes."],
  ["show detailed signal tags", "inputShowSignalTags", "Show detailed buy/sell text bubbles", "at K bar labels showing Buy/sell probability and risk/reward text bubbles. Turn off for a cleaner chart."],
  ["show dashboard", "inputShowDashboard", "Show status dashboard", "Master toggle controlling visibility of the status table and floating info box."],
  ["dashboard mode", "inputDashMode", "Dashboard mode", "Choose between fixed corner table, floating K bar floating box, or show both together."],
  ["position", "inputDashPosition", "Dashboard position", "Which corner of the chart to dock the fixed status dashboard (e.g., top right, top left, bottom right)."],
  ["text size", "inputDashSize", "Dashboard text size", "Adjust font size inside the dashboard table and floating label."],
  ["hud bar offset", "inputHudBarsOffset", "Floating label offset", "Follow last bar K bars to offset the floating label to the right to avoid covering the latest price."],
  ["entry alerts", "inputAlertEntries", "Standard buy/sell alert", "Allow alert when reaching standard buy/sell threshold TradingView style alert condition."],
  ["strong signal alerts", "inputAlertStrong", "Strong Alert", "Reaches strong signal (BUY+ / SELL+）whether to allow triggering alerts."],
  ["exit alerts", "inputAlertExits", "Exit Alert", "Exit signal triggered (EXIT）whether to allow triggering alerts."],
  ["sweep alerts", "inputAlertSweeps", "Sweep Alert", "Hit“S”Whether to allow alerts on liquidity sweep dots."],
];

const INPUT_ZH_BY_KEY: Record<string, LocalizedInputEntry> = {};
const INPUT_ZH_BY_VAR_ID: Record<string, LocalizedInputEntry> = {};
for (const [key, varId, label, tooltip] of INPUT_DEFS) {
  const entry = { label, tooltip };
  INPUT_ZH_BY_KEY[key] = entry;
  INPUT_ZH_BY_VAR_ID[varId] = entry;
}

const OPTION_ZH_MAP: Record<string, string> = {
  "chart anchored": "Follow K Float", "fixed table": "Fixed Table", both: "Show Both",
  "top right": "Top Right", "top left": "Top Left", "bottom right": "Bottom Right", "bottom left": "Bottom Left",
  "middle right": "Middle Right", "middle left": "Middle Left", tiny: "XS", small: "S", normal: "Std", large: "L",
};

const normKey = (raw?: string) => String(raw || "").trim().replace(/\s+/g, " ").toLowerCase();

export const localizePineScriptTitle = (title: string) => SCRIPT_TITLE_ZH_MAP[normKey(title)] ?? title;
export const localizePineGroup = (group: string) => GROUP_ZH_MAP[normKey(group)] ?? group;
export const localizePineOption = (option: string | number) => OPTION_ZH_MAP[normKey(String(option))] ?? String(option);

export function localizePineInput(meta: Pick<PineInputMeta, "title" | "name" | "varId" | "tooltip">): { label: string; tooltip?: string } {
  return (
    INPUT_ZH_BY_KEY[normKey(meta.title)] ||
    INPUT_ZH_BY_KEY[normKey(meta.name)] ||
    (meta.varId ? INPUT_ZH_BY_VAR_ID[meta.varId] : undefined) || {
      label: meta.title || meta.name,
      tooltip: meta.tooltip,
    }
  );
}
