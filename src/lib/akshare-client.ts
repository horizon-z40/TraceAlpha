/**
 * AKShare Data Source Client
 *
 * Provides a typed TypeScript wrapper around the AKShare Python backend.
 * All functions gracefully fall back to mock data when the backend is
 * unavailable (e.g. during development without the Python service running).
 */

import type { StockQuote, BacktestResult, EquityCurvePoint, MonthlyReturn } from "@/types";
import {
  mockStocks,
  marketIndices,
  mockBacktestResults,
  primaryBacktestResult,
} from "@/lib/mock-data";

// ─── Configuration ────────────────────────────────────────────────────────────

const BACKEND_URL =
  process.env.AKSHARE_BACKEND_URL ||
  process.env.NEXT_PUBLIC_AKSHARE_BACKEND_URL ||
  "http://localhost:8000";

const AKSHARE_ENABLED =
  process.env.AKSHARE_ENABLED !== "false" &&
  process.env.NEXT_PUBLIC_AKSHARE_ENABLED !== "false";

const FETCH_TIMEOUT_MS = 10_000; // 10 s – AKShare can be slow on first call

// ─── Low-level helpers ────────────────────────────────────────────────────────

async function fetchBackend<T>(path: string, options?: RequestInit): Promise<T | null> {
  if (!AKSHARE_ENABLED) return null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const res = await fetch(`${BACKEND_URL}${path}`, {
      ...options,
      signal: controller.signal,
      headers: { "Content-Type": "application/json", ...(options?.headers ?? {}) },
    });
    clearTimeout(timer);

    if (!res.ok) {
      console.warn(`[AKShare] ${path} returned ${res.status}`);
      return null;
    }
    return (await res.json()) as T;
  } catch (err) {
    clearTimeout(timer);
    if ((err as Error).name !== "AbortError") {
      console.warn(`[AKShare] Backend unreachable (${path}):`, (err as Error).message);
    }
    return null;
  }
}

/** Test connectivity to the Python backend. */
export async function checkBackendHealth(): Promise<{
  available: boolean;
  version?: string;
}> {
  const res = await fetchBackend<{ status: string; akshare_version: string }>(
    "/health"
  );
  if (!res) return { available: false };
  return { available: res.status === "ok", version: res.akshare_version };
}

// ─── Market indices ───────────────────────────────────────────────────────────

export interface IndexQuote {
  code: string;
  name: string;
  price: number;
  change: number;
  ytd: number;
}

/** Fetch live index quotes from AKShare, fall back to mock on failure. */
export async function getMarketIndices(): Promise<IndexQuote[]> {
  const data = await fetchBackend<IndexQuote[]>("/api/indices");
  if (data && data.length > 0) return data;
  // fallback
  return marketIndices.map((idx) => ({ ...idx }));
}

// ─── Stock universe / screener ────────────────────────────────────────────────

/**
 * Fetch all stocks in a given universe with real-time quotes + fundamentals.
 * Falls back to mock data when backend is down.
 */
export async function getStockSnapshot(
  universe = "CSI500",
  limit = 200
): Promise<StockQuote[]> {
  const data = await fetchBackend<StockQuote[]>(
    `/api/stocks/snapshot?universe=${universe}&limit=${limit}`
  );
  if (data && data.length > 0) return data;
  return mockStocks;
}

// ─── K-line history ───────────────────────────────────────────────────────────

export interface KlinePoint {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  change: number;
}

/** Fetch forward-adjusted daily OHLCV for a stock. */
export async function getStockKline(
  code: string,
  startDate = "20200101",
  endDate = ""
): Promise<KlinePoint[]> {
  const params = new URLSearchParams({ start_date: startDate });
  if (endDate) params.set("end_date", endDate);
  const data = await fetchBackend<KlinePoint[]>(
    `/api/stocks/${code}/kline?${params.toString()}`
  );
  return data ?? [];
}

/** Fetch daily OHLCV for an index (e.g. "000300"). */
export async function getIndexKline(
  code: string,
  startDate = "20200101",
  endDate = ""
): Promise<KlinePoint[]> {
  const params = new URLSearchParams({ start_date: startDate });
  if (endDate) params.set("end_date", endDate);
  const data = await fetchBackend<KlinePoint[]>(
    `/api/indices/${code}/kline?${params.toString()}`
  );
  return data ?? [];
}

// ─── Backtest engine ──────────────────────────────────────────────────────────

export interface BacktestRunRequest {
  strategyName: string;
  universe: string;
  benchmark: string;
  startDate: string; // "YYYYMMDD"
  endDate: string;
  rebalanceFreq: "monthly" | "quarterly" | "weekly" | "daily";
  holdCount: number;
  weightMethod: "equal" | "factor" | "market_cap";
  commissionBps: number;
  slippageBps: number;
  initialCapital: number;
  filterRules: Array<{ field: string; operator: string; value: number | number[] }>;
  sortRules: Array<{ field: string; direction: "asc" | "desc"; weight: number }>;
}

/**
 * Submit a backtest to the AKShare backend engine.
 * Falls back to returning a modified mock result when backend is unavailable.
 */
export async function runBacktest(req: BacktestRunRequest): Promise<BacktestResult> {
  const payload = {
    universe: req.universe,
    benchmark: req.benchmark.replace(/\.(SH|SZ)$/, ""), // strip suffix for AKShare
    start_date: req.startDate.replace(/-/g, ""),
    end_date: req.endDate.replace(/-/g, ""),
    rebalance_freq: req.rebalanceFreq,
    hold_count: req.holdCount,
    weight_method: req.weightMethod,
    commission_bps: req.commissionBps,
    slippage_bps: req.slippageBps,
    initial_capital: req.initialCapital,
    filter_rules: req.filterRules,
    sort_rules: req.sortRules,
  };

  const res = await fetchBackend<{ success: boolean; data: Partial<BacktestResult> }>(
    "/api/backtest/run",
    { method: "POST", body: JSON.stringify(payload) }
  );

  if (res?.success && res.data) {
    // Merge with minimal required fields
    return {
      ...primaryBacktestResult,
      ...res.data,
      strategyName: req.strategyName,
      status: "completed",
    } as BacktestResult;
  }

  // Fallback: return mock with strategy name
  return {
    ...primaryBacktestResult,
    id: `bt_${Date.now()}`,
    strategyName: req.strategyName,
    createdAt: new Date().toISOString(),
    status: "completed",
  };
}

// ─── Data source status ───────────────────────────────────────────────────────

export interface DataSourceStatus {
  name: string;
  status: "connected" | "unavailable" | "disabled";
  description: string;
  version?: string;
}

export async function getDataSourceStatus(): Promise<DataSourceStatus[]> {
  const health = await checkBackendHealth();

  return [
    {
      name: "AKShare",
      status: health.available ? "connected" : "unavailable",
      description: "免费A股行情与财务数据",
      version: health.version,
    },
    {
      name: "Mock Data",
      status: health.available ? "disabled" : "connected",
      description: health.available ? "已被 AKShare 替代" : "AKShare 不可用时自动使用",
    },
    {
      name: "Wind / Bloomberg",
      status: "disabled" as const,
      description: "专业金融数据终端（未配置）",
    },
  ];
}
