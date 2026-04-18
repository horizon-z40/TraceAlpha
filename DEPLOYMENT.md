# TraceAlpha 部署指南

## 架构说明

TraceAlpha 采用前后端分离架构：

```
┌─────────────────┐     ┌─────────────────────────┐
│   Vercel        │     │   Railway / Render       │
│   (Next.js)     │────▶│   (Python FastAPI)      │
│   前端托管       │     │   AKShare 数据服务        │
└─────────────────┘     └─────────────────────────┘
```

- **前端**：部署到 Vercel（全球 CDN，自动 HTTPS）
- **后端**：部署到 Railway 或 Render（需要 Python 运行时）

---

## 快速部署

### 步骤 1：推送代码到 GitHub

```bash
cd /Users/zhushilin/VibeCoding/TraceAlpha

# 创建 GitHub 仓库后
git remote add origin https://github.com/你的用户名/TraceAlpha.git
git add .
git commit -m "Initial commit: TraceAlpha stock strategy backtesting platform"
git push -u origin main
```

### 步骤 2：部署后端到 Railway

1. 访问 [Railway.app](https://railway.app)
2. 点击 "New Project" → "Deploy from GitHub repo"
3. 选择你的 `TraceAlpha` 仓库
4. 设置：
   - **Root Directory**: `backend`
   - **Start Command**: `python main.py`
   - **Port**: `8000`
5. 添加环境变量：
   - `AKSHARE_ENABLED` = `true`

Railway 会自动分配一个 URL，如：`https://tracealpha-backend.railway.app`

### 步骤 3：部署前端到 Vercel

1. 访问 [Vercel](https://vercel.com)
2. 点击 "New Project" → "Import Git Repository"
3. 选择你的 `TraceAlpha` 仓库
4. 保持默认设置，点击 "Deploy"
5. 部署完成后，在 Settings → Environment Variables 添加：
   - `AKSHARE_BACKEND_URL` = `https://你的railway地址.railway.app`
   - `AKSHARE_ENABLED` = `true`

---

## 使用 Vercel CLI 部署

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

## 单独部署各部分

### 仅部署前端（无后端）

前端会自动降级使用 Mock 数据：

```bash
vercel --prod
```

### 仅部署后端

```bash
cd backend
pip install -r requirements.txt
python main.py
# 或使用 Docker
docker build -t tracealpha-backend .
docker run -p 8000:8000 tracealpha-backend
```

---

## Docker 部署（完整栈）

创建 `docker-compose.yml`：

```yaml
version: '3.8'
services:
  frontend:
    build: .
    ports:
      - "3000:3000"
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

运行：

```bash
docker-compose up -d
```

---

## 常见问题

### Q: 前端无法连接后端？

检查：
1. 后端 URL 是否正确（需要完整 HTTPS 地址）
2. 后端是否配置了 CORS（`main.py` 已配置）
3. Railway/Render 服务是否正常运行

### Q: AKShare 数据获取慢？

AKShare 首次调用需要下载数据，可能需要 10-30 秒。后续调用会使用缓存。

### Q: 如何查看日志？

- **Vercel**: Dashboard → 项目 → Deployments → 点击部署 → Runtime Logs
- **Railway**: Dashboard → 项目 → Service → Deployments → Logs

---

## 域名配置

### 自定义域名（Vercel）

1. 进入项目 Settings → Domains
2. 添加你的域名，如 `tracealpha.com`
3. 按提示添加 DNS 记录

### 自定义域名（Railway）

1. 进入 Service → Settings → Networking
2. 添加自定义域名
3. 配置 DNS CNAME 记录指向 Railway 提供的地址
