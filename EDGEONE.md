# TraceAlpha EdgeOne Pages 部署指南

## 部署方式

EdgeOne Pages 支持三种部署方式：

### 方式 A：通过 Git 仓库导入（推荐）

1. **推送代码到 GitHub**
   ```bash
   git remote add origin https://github.com/你的用户名/TraceAlpha.git
   git push -u origin main
   ```

2. **访问 EdgeOne Pages 控制台**
   - 访问 https://pages.edgeone.ai
   - 使用腾讯云账号登录

3. **导入仓库**
   - 点击「创建项目」→「导入 Git 仓库」
   - 授权 GitHub 并选择 `TraceAlpha` 仓库
   - 框架会自动检测为 Next.js

4. **配置构建设置**
   - 构建命令: `npm run build`
   - 输出目录: `.next`
   - Node.js 版本: 18.x 或更高

5. **添加环境变量（可选）**
   - `AKSHARE_BACKEND_URL`: Python 后端地址
   - `AKSHARE_ENABLED`: `true`

6. **点击「部署」**

---

### 方式 B：使用 EdgeOne CLI 直接部署

```bash
# 1. 安装 EdgeOne CLI
npm install -g edgeone

# 2. 初始化项目（首次使用）
edgeone pages init
# 选择「全球」区域，登录腾讯云账号

# 3. 链接项目
edgeone pages link

# 4. 部署
edgeone pages deploy
```

---

## 已部署地址

- **Vercel**: https://tracealpha.vercel.app
- **EdgeOne Pages**: 部署中...

---

## 本地开发

```bash
# 仅前端（使用 Mock 数据）
npm run dev

# 完整栈（前端 + Python 后端）
npm run dev:full
```

---

## 注意事项

1. **Python 后端**：EdgeOne Pages 支持边缘函数和云函数，但 Python 后端建议单独部署到：
   - Railway (https://railway.app)
   - Render (https://render.com)
   - 腾讯云云函数 SCF

2. **域名**：EdgeOne Pages 自动分配 `.edgeone.app` 域名，也可绑定自定义域名

3. **区域**：建议选择「全球」区域以获得最佳国内访问速度
