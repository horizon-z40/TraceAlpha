# TraceAlpha 部署指南

## 项目概述

TraceAlpha 是一个选股策略回测平台，采用前后端分离架构：
- **前端**：Next.js 16 + React 19 + TypeScript + Tailwind CSS
- **后端**：Python FastAPI + AKShare 数据服务

架构：前端部署到 Vercel，后端部署到 Railway/Render。

---

## 部署步骤

### 步骤 1：推送代码到 GitHub

```bash
# 在项目根目录
git add .
git commit -m "Initial commit: TraceAlpha stock strategy backtesting platform"
git remote add origin https://github.com/你的用户名/TraceAlpha.git
git push -u origin main
```

### 步骤 2：部署后端到 Railway

1. 访问 [Railway.app](https://railway.app) 并登录
2. 点击 "New Project" → "Deploy from GitHub repo"
3. 选择你的 `TraceAlpha` 仓库
4. 配置设置：
   - **Root Directory**: `backend`
   - **Start Command**: `python main.py`
   - **Port**: `8000`
5. 添加环境变量：
   - `AKSHARE_ENABLED` = `true`
6. 部署完成后，Railway 会分配一个 URL，如：`https://tracealpha-backend.railway.app`

**快速启动（本地开发）**：

```bash
cd backend
pip install -r requirements.txt
python main.py
```

**启动后访问**：http://localhost:8000

```yaml
subProjectPath: backend
command: python main.py
cwd: backend
port: 8000
previewUrl: http://localhost:8000
description: Python FastAPI 后端服务，提供 AKShare 数据接口
role: backend
```

### 步骤 3：部署前端到 Vercel

**方式 A：通过 Vercel Dashboard（推荐）**

1. 访问 [Vercel](https://vercel.com) 并登录
2. 点击 "New Project" → "Import Git Repository"
3. 选择你的 `TraceAlpha` 仓库
4. 保持默认设置，点击 "Deploy"
5. 部署完成后，在 Settings → Environment Variables 添加：
   - `AKSHARE_BACKEND_URL` = `https://你的railway地址.railway.app`
   - `AKSHARE_ENABLED` = `true`

**方式 B：通过 Vercel CLI**

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署（在项目根目录）
vercel

# 部署到生产环境
vercel --prod
```

**快速启动（本地开发）**：

```bash
npm run dev
```

**启动后访问**：http://localhost:3000

```yaml
subProjectPath: .
command: npm run dev
cwd: .
port: 3000
previewUrl: http://localhost:3000
description: Next.js 前端应用，策略回测平台界面
role: frontend
```

---

## 环境变量配置

### Vercel（前端）

| 变量名 | 说明 | 示例值 |
|--------|------|--------|
| `AKSHARE_BACKEND_URL` | Python 后端地址 | `https://tracealpha-backend.railway.app` |
| `AKSHARE_ENABLED` | 是否启用 AKShare | `true` |
| `NEXT_PUBLIC_APP_URL` | 前端地址 | `https://tracealpha.vercel.app` |

### Railway（后端）

| 变量名 | 说明 | 示例值 |
|--------|------|--------|
| `AKSHARE_ENABLED` | 启用 AKShare | `true` |
| `BACKEND_PORT` | 服务端口 | `8000` |

---

## 本地开发

### 仅前端（使用 Mock 数据）

```bash
npm run dev
```

### 完整栈（前端 + 后端）

```bash
# 终端 1：启动后端
cd backend && python main.py

# 终端 2：启动前端
npm run dev

# 或者使用并发命令
npm run dev:full
```

---

## 常见问题

### Q: 前端无法连接后端？

1. 检查后端 URL 是否正确（需要完整 HTTPS 地址）
2. 后端已配置 CORS 允许所有来源
3. 确认 Railway/Render 服务正常运行

### Q: Turbopack 不支持？

此项目已配置使用 Webpack：
```json
{
  "dev": "next dev --webpack",
  "build": "next build --webpack"
}
```

### Q: 磁盘空间不足？

清理 .next 缓存：
```bash
rm -rf .next
npm run dev
```
