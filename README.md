# TraceAlpha — 选股策略回测平台

> 用数据验证你的选股逻辑。专业的量化策略研究与历史回测平台。

[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)](https://tailwindcss.com)
[![AKShare](https://img.shields.io/badge/AKShare-1.16-green)](https://github.com/akfamily/akshare)

---

## 产品简介

TraceAlpha 是面向个人投资者、量化爱好者和金融研究者的选股策略研究与回测平台。核心能力：

- **股票筛选（Stock Screener）** — 多维度条件组合筛选，支持财务、估值、技术指标
- **策略构建（Strategy Builder）** — 可视化无代码策略搭建，支持多因子联合打分
- **历史回测（Backtesting）** — 严谨回测引擎，考虑交易成本、滑点等真实约束
- **结果分析（Analytics）** — 15+核心指标，净值曲线、月度热力图等专业图表
- **模板策略** — 5个内置示例策略可一键加载回测
- **AKShare 数据源** — 免费A股实时行情与历史数据

---

## 技术栈

| 层次 | 技术 |
|------|------|
| 前端框架 | Next.js 16 + React 19 + TypeScript |
| 样式 | Tailwind CSS v4 |
| 图表 | Recharts |
| 表格 | @tanstack/react-table |
| 状态管理 | Zustand |
| 表单 | React Hook Form + Zod |
| UI 组件 | 自建（Radix UI 原语） |
| API | Next.js API Routes |
| **数据源** | **AKShare (Python FastAPI)** |
| 数据备选 | Mock Data（离线可用） |

---

## 快速开始

### 方式一：仅前端（使用 Mock 数据）

```bash
# 1. 克隆项目
cd /path/to/TraceAlpha

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev

# 4. 访问
open http://localhost:3030
```

当 AKShare 后端不可用时，系统自动使用内置 Mock 数据。

---

### 方式二：完整模式（AKShare 实时数据）

**步骤 1：启动 Python 后端**

```bash
# 进入后端目录
cd backend

# 创建虚拟环境（推荐）
python -m venv venv
source venv/bin/activate  # macOS/Linux
# 或 venv\Scripts\activate  # Windows

# 安装依赖
pip install -r requirements.txt

# 启动 FastAPI 服务
python main.py
# 或使用 uvicorn:
# uvicorn main:app --reload --port 8000
```

后端启动后访问 `http://localhost:8000/health` 验证。

**步骤 2：配置环境变量**

```bash
# 在项目根目录创建 .env.local
cp .env.example .env.local

# 编辑 .env.local，确保：
# AKSHARE_BACKEND_URL=http://localhost:8000
# AKSHARE_ENABLED=true
```

**步骤 3：启动前端**

```bash
# 回到项目根目录
cd ..

# 安装前端依赖（如未安装）
npm install

# 启动开发服务器
npm run dev

# 访问
open http://localhost:3030
```

---

## 项目结构

```
TraceAlpha/
├── backend/                    # Python AKShare 后端服务
│   ├── main.py                 # FastAPI 应用入口
│   ├── requirements.txt        # Python 依赖
│   └── .env                    # 后端配置
│
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx            # 首页 (Landing)
│   │   ├── dashboard/          # 仪表盘
│   │   ├── screener/           # 选股器
│   │   ├── strategy/builder/   # 策略构建器
│   │   ├── backtest/           # 回测结果列表与详情
│   │   ├── templates/          # 模板策略
│   │   ├── strategies/         # 我的策略
│   │   ├── settings/           # 设置
│   │   └── api/                # API Routes
│   │       ├── backtests/      # 回测 CRUD + 运行
│   │       ├── stocks/         # 股票数据代理
│   │       ├── indices/        # 指数数据代理
│   │       ├── datasource/     # 数据源状态检查
│   │       └── strategies/     # 策略 CRUD
│   │
│   ├── components/
│   │   ├── layout/             # AppLayout, Sidebar, Topbar
│   │   ├── ui/                 # Button, Card, Badge, Input, Select
│   │   ├── charts/             # EquityCurveChart, DrawdownChart, MonthlyHeatmap
│   │   └── landing/            # LandingChart
│   │
│   ├── lib/
│   │   ├── utils.ts            # 工具函数
│   │   ├── mock-data.ts        # Mock 数据
│   │   └── akshare-client.ts   # AKShare API 客户端
│   │
│   └── types/
│       └── index.ts            # TypeScript 类型定义
│
├── .env.example                # 环境变量示例
├── README.md
└── package.json
```

---

## 页面路由

| 路径 | 页面 |
|------|------|
| `/` | 首页 Landing Page |
| `/dashboard` | 仪表盘（显示 AKShare 连接状态）|
| `/screener` | 股票筛选器（AKShare 实时数据）|
| `/strategy/builder` | 策略构建器 |
| `/backtest` | 回测列表 |
| `/backtest/[id]` | 回测详情结果页 |
| `/templates` | 模板策略广场 |
| `/strategies` | 我的策略 |
| `/settings` | 设置（数据源状态检查）|

---

## AKShare 数据源

### 功能覆盖

| 接口 | 说明 |
|------|------|
| `/api/indices` | 主要指数实时报价（上证、深证、沪深300等）|
| `/api/stocks/snapshot` | 全市场股票快照 + 基础指标 |
| `/api/stocks/{code}/kline` | 单只股票历史 K 线（前复权）|
| `/api/indices/{code}/kline` | 指数历史 K 线 |
| `/api/backtest/run` | 提交回测任务 |

### 自动降级

- 当 Python 后端不可用时，前端自动使用 Mock 数据
- 设置页面实时显示数据源连接状态
- 选股器、仪表盘显示当前数据来源标识

### 为什么用 Python 后端？

AKShare 是 Python 库，无法在 Node.js 中直接调用。通过 FastAPI 服务封装：

- 前端通过 HTTP 调用，与语言解耦
- 可部署在独立服务器或 Docker 容器
- 支持缓存、限流、并发控制
- 便于未来替换为其他数据源（Tushare、Wind 等）

---

## 回测引擎设计

**关键原则**：

1. **Point-in-time 数据** — 区分财报发布日与会计期末
2. **交易成本** — 手续费（BP）+ 滑点（BP）
3. **信号与成交分离** — T日信号，T+1日成交
4. **权重归一化** — 仓位权重之和为1
5. **现金头寸** — 未满仓时保留现金

**规避的常见问题**：
- 未来函数
- 幸存者偏差
- 财务数据时间错位

---

## 内置模板策略

| 策略 | 类型 | 关键逻辑 |
|------|------|---------|
| 低估值高ROE策略 | 价值投资 | PE<30 + ROE>15% |
| 动量轮动策略 | 动量 | 60日动量排名靠前 |
| 小市值成长策略 | 成长 | 营收增速>20% + 市值20~200亿 |
| 高股息红利策略 | 红利 | 股息率>3% + 负债率<60% |
| 多因子综合评分 | 多因子 | 质量+价值+动量三因子 |

---

## 环境变量

| 变量 | 说明 | 默认值 |
|------|------|--------|
| `AKSHARE_BACKEND_URL` | Python 后端地址 | `http://localhost:8000` |
| `AKSHARE_ENABLED` | 是否启用 AKShare | `true` |
| `NEXT_PUBLIC_APP_URL` | 前端地址 | `http://localhost:3030` |

---

## 部署

### Vercel（前端） + Railway（后端）

```bash
# 前端部署到 Vercel
vercel --prod

# 后端部署到 Railway
# 1. 在 Railway 创建新项目
# 2. 连接 GitHub 仓库
# 3. 设置启动命令: python main.py
# 4. 添加环境变量 AKSHARE_ENABLED=true
```

### Docker Compose

```yaml
version: '3.8'
services:
  frontend:
    build: .
    ports:
      - "3030:3000"
    environment:
      - AKSHARE_BACKEND_URL=http://backend:8000
    depends_on:
      - backend

  backend:
    build: ./backend
    ports:
      - "8000:8000"
    environment:
      - AKSHARE_ENABLED=true
```

---

## 风险提示

**本平台仅供教育研究与策略验证使用，不构成任何投资建议。**

- 历史回测结果不代表未来投资表现
- 回测结果受数据质量、交易成本假设等多种因素影响
- 用户应独立进行投资判断并自行承担所有投资风险
- 股市有风险，入市须谨慎

---

## 许可证

MIT
