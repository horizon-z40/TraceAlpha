// Core types for TraceAlpha

export type Market = "A" | "US" | "HK";
export type RebalanceFrequency = "daily" | "weekly" | "monthly" | "quarterly";
export type WeightMethod = "equal" | "factor" | "market_cap";
export type OperatorType = ">" | ">=" | "<" | "<=" | "==" | "between" | "in" | "not_in";
export type LogicType = "AND" | "OR";

// ---- Screening / Filter conditions ----

export interface FilterCondition {
  id: string;
  field: string;
  fieldLabel: string;
  operator: OperatorType;
  value: number | number[] | string | string[];
  valueLabel?: string;
}

export interface FilterGroup {
  id: string;
  logic: LogicType;
  conditions: FilterCondition[];
}

// ---- Strategy ----

export interface SortRule {
  field: string;
  fieldLabel: string;
  direction: "asc" | "desc";
  weight: number;
}

export interface RiskRule {
  type: "max_drawdown" | "stop_loss" | "take_profit" | "max_position" | "hold_period";
  value: number;
  enabled: boolean;
}

export interface StrategyConfig {
  name: string;
  description: string;
  market: Market;
  universe: string; // e.g. "CSI500", "ALL_A", "CSI300"
  startDate: string;
  endDate: string;
  benchmark: string;
  rebalanceFreq: RebalanceFrequency;
  filterGroups: FilterGroup[];
  sortRules: SortRule[];
  holdCount: number;
  weightMethod: WeightMethod;
  commission: number; // basis points
  slippage: number; // basis points
  minTradeUnit: number;
  riskRules: RiskRule[];
  initialCapital: number;
}

export interface Strategy {
  id: string;
  userId: string;
  config: StrategyConfig;
  createdAt: string;
  updatedAt: string;
  tags: string[];
  isTemplate: boolean;
  templateCategory?: string;
  lastBacktestId?: string;
}

// ---- Backtest ----

export interface BacktestMetrics {
  totalReturn: number;       // %
  cagr: number;              // %
  maxDrawdown: number;       // %
  sharpeRatio: number;
  sortinoRatio: number;
  calmarRatio: number;
  alpha: number;             // %
  beta: number;
  winRate: number;           // %
  turnoverRate: number;      // % per period
  annualVolatility: number;  // %
  informationRatio: number;
  excessReturn: number;      // %
  benchmarkReturn: number;   // %
  beatBenchmarkRatio: number; // %
  maxConsecutiveLoss: number;
  avgHoldingPeriod: number;
}

export interface EquityCurvePoint {
  date: string;
  portfolioValue: number;   // normalized to 1.0
  benchmarkValue: number;
  drawdown: number;         // %
  excessReturn: number;     // %
}

export interface MonthlyReturn {
  year: number;
  month: number;
  return: number;
  benchmarkReturn: number;
}

export interface HoldingRecord {
  date: string;
  stocks: HoldingStock[];
  totalValue: number;
  cash: number;
  turnover: number;
}

export interface HoldingStock {
  code: string;
  name: string;
  industry: string;
  weight: number;        // %
  shares: number;
  price: number;
  value: number;
  factorScore?: number;
  dayReturn?: number;
}

export interface TradeRecord {
  date: string;
  code: string;
  name: string;
  direction: "buy" | "sell";
  shares: number;
  price: number;
  amount: number;
  commission: number;
  reason: string;
}

export interface BacktestResult {
  id: string;
  strategyId: string;
  strategyName: string;
  config: StrategyConfig;
  metrics: BacktestMetrics;
  equityCurve: EquityCurvePoint[];
  monthlyReturns: MonthlyReturn[];
  holdings: HoldingRecord[];
  trades: TradeRecord[];
  createdAt: string;
  status: "running" | "completed" | "failed";
  progress?: number;
  errorMessage?: string;
}

// ---- Stock ----

export interface StockInfo {
  code: string;
  name: string;
  market: Market;
  industry: string;
  sector: string;
  listDate: string;
  isActive: boolean;
  isST: boolean;
}

export interface StockQuote extends StockInfo {
  close: number;
  change: number;          // %
  volume: number;
  turnover: number;        // %
  marketCap: number;       // 亿元
  pe: number;
  pb: number;
  roe: number;
  dividendYield: number;   // %
  revenueGrowth: number;   // %
  netIncomeGrowth: number; // %
  debtRatio: number;       // %
  momentum60d: number;     // %
  volatility60d: number;   // %
  rsi14: number;
}

// ---- User ----

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: string;
}

// ---- Field definitions for screener ----

export interface FieldDef {
  key: string;
  label: string;
  category: string;
  type: "number" | "string" | "boolean";
  unit?: string;
  description?: string;
}
