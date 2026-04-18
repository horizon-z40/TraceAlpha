import type { StockQuote, BacktestResult, Strategy, EquityCurvePoint, MonthlyReturn, HoldingRecord, TradeRecord } from "@/types";

// ---- Market index data ----
export const marketIndices = [
  { code: "000001.SH", name: "上证指数", price: 3287.56, change: 0.42, ytd: 8.3 },
  { code: "399001.SZ", name: "深证成指", price: 10523.41, change: 0.87, ytd: 12.1 },
  { code: "000300.SH", name: "沪深300", price: 3921.33, change: 0.56, ytd: 9.7 },
  { code: "000905.SH", name: "中证500", price: 5842.17, change: 1.12, ytd: 15.2 },
  { code: "000852.SH", name: "中证1000", price: 5127.89, change: 1.34, ytd: 18.4 },
  { code: "399006.SZ", name: "创业板指", price: 2134.56, change: 1.56, ytd: 21.3 },
];

// ---- Stock pool ----
export const mockStocks: StockQuote[] = [
  { code: "600519.SH", name: "贵州茅台", market: "A", industry: "白酒", sector: "消费", listDate: "2001-08-27", isActive: true, isST: false, close: 1682.50, change: 0.32, volume: 125430, turnover: 0.31, marketCap: 21152, pe: 28.4, pb: 9.2, roe: 34.5, dividendYield: 1.8, revenueGrowth: 18.3, netIncomeGrowth: 19.1, debtRatio: 21.3, momentum60d: 8.7, volatility60d: 14.2, rsi14: 58.3 },
  { code: "000858.SZ", name: "五粮液", market: "A", industry: "白酒", sector: "消费", listDate: "1998-04-27", isActive: true, isST: false, close: 138.40, change: 0.51, volume: 352100, turnover: 0.45, marketCap: 5376, pe: 22.1, pb: 6.8, roe: 31.2, dividendYield: 2.4, revenueGrowth: 12.8, netIncomeGrowth: 14.2, debtRatio: 18.7, momentum60d: 6.2, volatility60d: 12.8, rsi14: 54.7 },
  { code: "600036.SH", name: "招商银行", market: "A", industry: "银行", sector: "金融", listDate: "2002-04-09", isActive: true, isST: false, close: 38.25, change: -0.18, volume: 1523400, turnover: 0.28, marketCap: 9638, pe: 6.8, pb: 0.98, roe: 15.4, dividendYield: 4.1, revenueGrowth: 5.2, netIncomeGrowth: 6.1, debtRatio: 88.3, momentum60d: -2.1, volatility60d: 11.4, rsi14: 44.2 },
  { code: "000333.SZ", name: "美的集团", market: "A", industry: "家电", sector: "制造", listDate: "2013-09-18", isActive: true, isST: false, close: 52.80, change: 1.23, volume: 1872300, turnover: 0.52, marketCap: 3726, pe: 14.2, pb: 3.1, roe: 23.4, dividendYield: 3.2, revenueGrowth: 10.7, netIncomeGrowth: 13.5, debtRatio: 45.6, momentum60d: 12.3, volatility60d: 16.7, rsi14: 62.1 },
  { code: "002415.SZ", name: "海康威视", market: "A", industry: "安防", sector: "科技", listDate: "2010-05-28", isActive: true, isST: false, close: 32.45, change: 2.14, volume: 2341800, turnover: 0.71, marketCap: 3088, pe: 18.6, pb: 3.8, roe: 21.7, dividendYield: 2.8, revenueGrowth: 8.4, netIncomeGrowth: 9.2, debtRatio: 32.4, momentum60d: 18.7, volatility60d: 19.3, rsi14: 68.4 },
  { code: "600900.SH", name: "长江电力", market: "A", industry: "电力", sector: "公用事业", listDate: "2003-11-18", isActive: true, isST: false, close: 25.13, change: 0.16, volume: 2876500, turnover: 0.33, marketCap: 5527, pe: 22.3, pb: 3.4, roe: 15.8, dividendYield: 4.7, revenueGrowth: 6.8, netIncomeGrowth: 7.3, debtRatio: 52.1, momentum60d: 4.3, volatility60d: 8.6, rsi14: 51.2 },
  { code: "601318.SH", name: "中国平安", market: "A", industry: "保险", sector: "金融", listDate: "2007-03-01", isActive: true, isST: false, close: 44.72, change: -0.42, volume: 3241700, turnover: 0.37, marketCap: 8161, pe: 8.4, pb: 1.02, roe: 12.8, dividendYield: 3.8, revenueGrowth: 3.2, netIncomeGrowth: -5.4, debtRatio: 87.6, momentum60d: -8.3, volatility60d: 15.2, rsi14: 38.7 },
  { code: "000001.SZ", name: "平安银行", market: "A", industry: "银行", sector: "金融", listDate: "1991-04-03", isActive: true, isST: false, close: 10.85, change: 0.74, volume: 5632100, turnover: 0.44, marketCap: 2107, pe: 5.3, pb: 0.61, roe: 11.5, dividendYield: 5.2, revenueGrowth: -2.3, netIncomeGrowth: 0.4, debtRatio: 89.2, momentum60d: 3.1, volatility60d: 12.7, rsi14: 50.3 },
  { code: "002594.SZ", name: "比亚迪", market: "A", industry: "汽车", sector: "制造", listDate: "2011-06-30", isActive: true, isST: false, close: 298.50, change: 3.41, volume: 872300, turnover: 0.68, marketCap: 8672, pe: 31.2, pb: 5.4, roe: 18.2, dividendYield: 0.6, revenueGrowth: 35.6, netIncomeGrowth: 38.4, debtRatio: 63.4, momentum60d: 28.7, volatility60d: 28.4, rsi14: 74.2 },
  { code: "600276.SH", name: "恒瑞医药", market: "A", industry: "医药", sector: "医疗健康", listDate: "2000-10-18", isActive: true, isST: false, close: 42.18, change: 1.87, volume: 1243700, turnover: 0.58, marketCap: 2674, pe: 42.3, pb: 6.1, roe: 14.7, dividendYield: 0.8, revenueGrowth: 22.4, netIncomeGrowth: 25.3, debtRatio: 22.8, momentum60d: 21.4, volatility60d: 22.3, rsi14: 67.8 },
  { code: "601166.SH", name: "兴业银行", market: "A", industry: "银行", sector: "金融", listDate: "2007-02-05", isActive: true, isST: false, close: 17.83, change: -0.28, volume: 2134500, turnover: 0.23, marketCap: 3675, pe: 4.8, pb: 0.52, roe: 11.2, dividendYield: 5.8, revenueGrowth: 1.4, netIncomeGrowth: 2.1, debtRatio: 91.2, momentum60d: -5.4, volatility60d: 11.8, rsi14: 41.3 },
  { code: "000568.SZ", name: "泸州老窖", market: "A", industry: "白酒", sector: "消费", listDate: "1994-05-09", isActive: true, isST: false, close: 148.32, change: 0.92, volume: 432100, turnover: 0.41, marketCap: 2218, pe: 19.4, pb: 7.3, roe: 38.7, dividendYield: 2.1, revenueGrowth: 16.2, netIncomeGrowth: 18.4, debtRatio: 24.3, momentum60d: 7.8, volatility60d: 15.6, rsi14: 55.4 },
  { code: "002475.SZ", name: "立讯精密", market: "A", industry: "电子", sector: "科技", listDate: "2010-12-09", isActive: true, isST: false, close: 36.28, change: 2.18, volume: 3127400, turnover: 0.84, marketCap: 2596, pe: 21.3, pb: 4.2, roe: 20.8, dividendYield: 1.3, revenueGrowth: 28.7, netIncomeGrowth: 26.4, debtRatio: 55.7, momentum60d: 22.1, volatility60d: 24.8, rsi14: 71.3 },
  { code: "600887.SH", name: "伊利股份", market: "A", industry: "食品", sector: "消费", listDate: "1996-03-12", isActive: true, isST: false, close: 28.40, change: 0.14, volume: 1872400, turnover: 0.38, marketCap: 1844, pe: 16.8, pb: 3.8, roe: 22.4, dividendYield: 3.6, revenueGrowth: 8.3, netIncomeGrowth: 10.2, debtRatio: 38.4, momentum60d: 2.4, volatility60d: 10.3, rsi14: 49.7 },
  { code: "601919.SH", name: "中远海控", market: "A", industry: "航运", sector: "交通运输", listDate: "2005-06-16", isActive: true, isST: false, close: 14.83, change: -1.23, volume: 5432100, turnover: 0.62, marketCap: 1064, pe: 3.2, pb: 0.72, roe: 22.4, dividendYield: 8.4, revenueGrowth: -28.4, netIncomeGrowth: -42.3, debtRatio: 42.3, momentum60d: -18.4, volatility60d: 32.4, rsi14: 32.4 },
];

// ---- Generate equity curve ----
function generateEquityCurve(
  startDate: string,
  endDate: string,
  finalReturn: number,
  benchmarkReturn: number,
  volatility: number = 0.15
): EquityCurvePoint[] {
  const points: EquityCurvePoint[] = [];
  const start = new Date(startDate);
  const end = new Date(endDate);
  const totalDays = Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  
  let portfolio = 1.0;
  let benchmark = 1.0;
  let maxPortfolio = 1.0;

  const dailyReturn = Math.pow(1 + finalReturn / 100, 1 / totalDays) - 1;
  const dailyBenchmarkReturn = Math.pow(1 + benchmarkReturn / 100, 1 / totalDays) - 1;
  const dailyVol = volatility / Math.sqrt(252);

  for (let i = 0; i <= totalDays; i += 5) {
    const date = new Date(start.getTime() + i * 24 * 60 * 60 * 1000);
    const dateStr = date.toISOString().split("T")[0];
    
    const noise = (Math.random() - 0.5) * dailyVol * 5 * 2;
    portfolio = portfolio * (1 + dailyReturn * 5 + noise);
    benchmark = benchmark * (1 + dailyBenchmarkReturn * 5 + (Math.random() - 0.5) * 0.01);
    maxPortfolio = Math.max(maxPortfolio, portfolio);
    
    const drawdown = ((portfolio - maxPortfolio) / maxPortfolio) * 100;
    const excessReturn = ((portfolio / benchmark) - 1) * 100;

    points.push({
      date: dateStr,
      portfolioValue: parseFloat(portfolio.toFixed(4)),
      benchmarkValue: parseFloat(benchmark.toFixed(4)),
      drawdown: parseFloat(drawdown.toFixed(2)),
      excessReturn: parseFloat(excessReturn.toFixed(2)),
    });
  }
  return points;
}

// ---- Generate monthly returns ----
function generateMonthlyReturns(startYear: number, endYear: number): MonthlyReturn[] {
  const returns: MonthlyReturn[] = [];
  for (let year = startYear; year <= endYear; year++) {
    for (let month = 1; month <= 12; month++) {
      if (year === endYear && month > new Date().getMonth() + 1) break;
      returns.push({
        year,
        month,
        return: parseFloat(((Math.random() - 0.4) * 12).toFixed(2)),
        benchmarkReturn: parseFloat(((Math.random() - 0.45) * 8).toFixed(2)),
      });
    }
  }
  return returns;
}

// ---- Demo backtest results ----
export const mockBacktestResults: BacktestResult[] = [
  {
    id: "bt_001",
    strategyId: "strat_001",
    strategyName: "低估值高ROE价值策略",
    config: {
      name: "低估值高ROE价值策略",
      description: "筛选PE低于30倍、ROE高于15%的优质低估值股票，按ROE排序持有前20只",
      market: "A",
      universe: "CSI500",
      startDate: "2019-01-01",
      endDate: "2024-12-31",
      benchmark: "000300.SH",
      rebalanceFreq: "monthly",
      filterGroups: [],
      sortRules: [],
      holdCount: 20,
      weightMethod: "equal",
      commission: 10,
      slippage: 5,
      minTradeUnit: 100,
      riskRules: [],
      initialCapital: 1000000,
    },
    metrics: {
      totalReturn: 187.4,
      cagr: 21.8,
      maxDrawdown: -28.3,
      sharpeRatio: 1.42,
      sortinoRatio: 1.87,
      calmarRatio: 0.77,
      alpha: 12.4,
      beta: 0.85,
      winRate: 63.2,
      turnoverRate: 28.4,
      annualVolatility: 18.7,
      informationRatio: 0.94,
      excessReturn: 124.3,
      benchmarkReturn: 63.1,
      beatBenchmarkRatio: 71.4,
      maxConsecutiveLoss: 5,
      avgHoldingPeriod: 24.3,
    },
    equityCurve: generateEquityCurve("2019-01-01", "2024-12-31", 187.4, 63.1),
    monthlyReturns: generateMonthlyReturns(2019, 2024),
    holdings: [],
    trades: [],
    createdAt: "2025-01-15T10:30:00Z",
    status: "completed",
  },
  {
    id: "bt_002",
    strategyId: "strat_002",
    strategyName: "动量轮动策略",
    config: {
      name: "动量轮动策略",
      description: "选择过去60日涨幅最高的30只股票，每月轮动",
      market: "A",
      universe: "CSI500",
      startDate: "2020-01-01",
      endDate: "2024-12-31",
      benchmark: "000905.SH",
      rebalanceFreq: "monthly",
      filterGroups: [],
      sortRules: [],
      holdCount: 30,
      weightMethod: "equal",
      commission: 10,
      slippage: 5,
      minTradeUnit: 100,
      riskRules: [],
      initialCapital: 1000000,
    },
    metrics: {
      totalReturn: 142.8,
      cagr: 19.3,
      maxDrawdown: -34.2,
      sharpeRatio: 1.18,
      sortinoRatio: 1.52,
      calmarRatio: 0.56,
      alpha: 8.7,
      beta: 1.12,
      winRate: 58.4,
      turnoverRate: 42.3,
      annualVolatility: 22.4,
      informationRatio: 0.71,
      excessReturn: 87.4,
      benchmarkReturn: 55.4,
      beatBenchmarkRatio: 65.2,
      maxConsecutiveLoss: 7,
      avgHoldingPeriod: 18.7,
    },
    equityCurve: generateEquityCurve("2020-01-01", "2024-12-31", 142.8, 55.4, 0.22),
    monthlyReturns: generateMonthlyReturns(2020, 2024),
    holdings: [],
    trades: [],
    createdAt: "2025-01-20T14:22:00Z",
    status: "completed",
  },
];

// ---- Template strategies ----
export const templateStrategies: Strategy[] = [
  {
    id: "tpl_001",
    userId: "system",
    config: {
      name: "低估值高ROE策略",
      description: "经典价值投资策略：筛选市盈率低、净资产收益率高的优质公司，长期持有等待价值回归",
      market: "A",
      universe: "CSI500",
      startDate: "2020-01-01",
      endDate: "2024-12-31",
      benchmark: "000300.SH",
      rebalanceFreq: "monthly",
      filterGroups: [
        {
          id: "g1",
          logic: "AND",
          conditions: [
            { id: "c1", field: "pe", fieldLabel: "市盈率", operator: "between", value: [0, 30] },
            { id: "c2", field: "roe", fieldLabel: "ROE", operator: ">=", value: 15 },
            { id: "c3", field: "marketCap", fieldLabel: "市值", operator: ">=", value: 50 },
          ],
        },
      ],
      sortRules: [
        { field: "roe", fieldLabel: "ROE", direction: "desc", weight: 0.6 },
        { field: "pe", fieldLabel: "市盈率", direction: "asc", weight: 0.4 },
      ],
      holdCount: 20,
      weightMethod: "equal",
      commission: 10,
      slippage: 5,
      minTradeUnit: 100,
      riskRules: [
        { type: "max_drawdown", value: -30, enabled: true },
        { type: "max_position", value: 10, enabled: true },
      ],
      initialCapital: 1000000,
    },
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
    tags: ["价值投资", "低估值", "高ROE"],
    isTemplate: true,
    templateCategory: "价值投资",
    lastBacktestId: "bt_001",
  },
  {
    id: "tpl_002",
    userId: "system",
    config: {
      name: "动量轮动策略",
      description: "追涨动量策略：选择近期涨幅最强的股票，每月轮动，捕捉市场趋势",
      market: "A",
      universe: "CSI500",
      startDate: "2020-01-01",
      endDate: "2024-12-31",
      benchmark: "000905.SH",
      rebalanceFreq: "monthly",
      filterGroups: [
        {
          id: "g1",
          logic: "AND",
          conditions: [
            { id: "c1", field: "momentum60d", fieldLabel: "60日动量", operator: ">", value: 0 },
            { id: "c2", field: "marketCap", fieldLabel: "市值", operator: ">=", value: 30 },
          ],
        },
      ],
      sortRules: [
        { field: "momentum60d", fieldLabel: "60日动量", direction: "desc", weight: 1.0 },
      ],
      holdCount: 30,
      weightMethod: "equal",
      commission: 10,
      slippage: 5,
      minTradeUnit: 100,
      riskRules: [],
      initialCapital: 1000000,
    },
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
    tags: ["动量", "趋势", "轮动"],
    isTemplate: true,
    templateCategory: "动量策略",
  },
  {
    id: "tpl_003",
    userId: "system",
    config: {
      name: "小市值成长策略",
      description: "成长股策略：筛选营收增速高、市值较小的成长型公司，捕捉小盘成长溢价",
      market: "A",
      universe: "ALL_A",
      startDate: "2020-01-01",
      endDate: "2024-12-31",
      benchmark: "000852.SH",
      rebalanceFreq: "quarterly",
      filterGroups: [
        {
          id: "g1",
          logic: "AND",
          conditions: [
            { id: "c1", field: "marketCap", fieldLabel: "市值", operator: "between", value: [20, 200] },
            { id: "c2", field: "revenueGrowth", fieldLabel: "营收增速", operator: ">=", value: 20 },
            { id: "c3", field: "netIncomeGrowth", fieldLabel: "净利润增速", operator: ">=", value: 15 },
          ],
        },
      ],
      sortRules: [
        { field: "revenueGrowth", fieldLabel: "营收增速", direction: "desc", weight: 0.5 },
        { field: "netIncomeGrowth", fieldLabel: "净利润增速", direction: "desc", weight: 0.5 },
      ],
      holdCount: 25,
      weightMethod: "equal",
      commission: 15,
      slippage: 10,
      minTradeUnit: 100,
      riskRules: [{ type: "max_position", value: 8, enabled: true }],
      initialCapital: 1000000,
    },
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
    tags: ["成长", "小市值", "高增速"],
    isTemplate: true,
    templateCategory: "成长投资",
  },
  {
    id: "tpl_004",
    userId: "system",
    config: {
      name: "高股息红利策略",
      description: "红利策略：筛选高股息率、低负债率的稳定分红公司，追求稳健现金流回报",
      market: "A",
      universe: "CSI300",
      startDate: "2019-01-01",
      endDate: "2024-12-31",
      benchmark: "000300.SH",
      rebalanceFreq: "quarterly",
      filterGroups: [
        {
          id: "g1",
          logic: "AND",
          conditions: [
            { id: "c1", field: "dividendYield", fieldLabel: "股息率", operator: ">=", value: 3 },
            { id: "c2", field: "debtRatio", fieldLabel: "资产负债率", operator: "<=", value: 60 },
            { id: "c3", field: "roe", fieldLabel: "ROE", operator: ">=", value: 10 },
          ],
        },
      ],
      sortRules: [
        { field: "dividendYield", fieldLabel: "股息率", direction: "desc", weight: 0.7 },
        { field: "roe", fieldLabel: "ROE", direction: "desc", weight: 0.3 },
      ],
      holdCount: 20,
      weightMethod: "equal",
      commission: 8,
      slippage: 3,
      minTradeUnit: 100,
      riskRules: [],
      initialCapital: 1000000,
    },
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
    tags: ["红利", "高股息", "稳健"],
    isTemplate: true,
    templateCategory: "红利投资",
  },
  {
    id: "tpl_005",
    userId: "system",
    config: {
      name: "多因子综合评分策略",
      description: "量化多因子策略：综合质量、价值、动量三大因子打分，按综合得分选股",
      market: "A",
      universe: "CSI500",
      startDate: "2020-01-01",
      endDate: "2024-12-31",
      benchmark: "000905.SH",
      rebalanceFreq: "monthly",
      filterGroups: [
        {
          id: "g1",
          logic: "AND",
          conditions: [
            { id: "c1", field: "marketCap", fieldLabel: "市值", operator: ">=", value: 30 },
            { id: "c2", field: "isST", fieldLabel: "是否ST", operator: "==", value: "false" },
          ],
        },
      ],
      sortRules: [
        { field: "roe", fieldLabel: "ROE（质量）", direction: "desc", weight: 0.33 },
        { field: "pe", fieldLabel: "PE（价值）", direction: "asc", weight: 0.33 },
        { field: "momentum60d", fieldLabel: "60日动量", direction: "desc", weight: 0.34 },
      ],
      holdCount: 25,
      weightMethod: "factor",
      commission: 10,
      slippage: 5,
      minTradeUnit: 100,
      riskRules: [{ type: "max_position", value: 10, enabled: true }],
      initialCapital: 1000000,
    },
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
    tags: ["多因子", "量化", "综合评分"],
    isTemplate: true,
    templateCategory: "多因子",
  },
];

// ---- Field definitions for screener ----
export const fieldDefs = [
  // 基本面
  { key: "pe", label: "市盈率 (PE)", category: "估值指标", type: "number" as const, unit: "倍" },
  { key: "pb", label: "市净率 (PB)", category: "估值指标", type: "number" as const, unit: "倍" },
  { key: "dividendYield", label: "股息率", category: "估值指标", type: "number" as const, unit: "%" },
  { key: "marketCap", label: "市值", category: "基本指标", type: "number" as const, unit: "亿元" },
  { key: "roe", label: "净资产收益率 (ROE)", category: "财务质量", type: "number" as const, unit: "%" },
  { key: "revenueGrowth", label: "营收增速", category: "成长指标", type: "number" as const, unit: "%" },
  { key: "netIncomeGrowth", label: "净利润增速", category: "成长指标", type: "number" as const, unit: "%" },
  { key: "debtRatio", label: "资产负债率", category: "财务质量", type: "number" as const, unit: "%" },
  // 技术指标
  { key: "momentum60d", label: "60日动量", category: "技术指标", type: "number" as const, unit: "%" },
  { key: "volatility60d", label: "60日波动率", category: "技术指标", type: "number" as const, unit: "%" },
  { key: "turnover", label: "换手率", category: "技术指标", type: "number" as const, unit: "%" },
  { key: "rsi14", label: "RSI(14)", category: "技术指标", type: "number" as const, unit: "" },
  // 市场指标
  { key: "change", label: "涨跌幅", category: "市场指标", type: "number" as const, unit: "%" },
  { key: "volume", label: "成交量", category: "市场指标", type: "number" as const, unit: "手" },
];

// Export backtest result for bt_001
export const primaryBacktestResult = mockBacktestResults[0];
