# TraceAlpha EdgeOne Pages 部署指南

## 前提条件

- 腾讯云账号（支持 Google 账号或邮箱注册）
- TraceAlpha 代码仓库（GitHub/GitLab）
- 或本地代码直接上传

---

## 方式一：通过控制台导入 Git 仓库（推荐）

### 步骤 1：登录 EdgeOne Pages

访问 https://pages.edgeone.ai → 点击右上角「登录」

- 支持 Google 账号登录
- 支持邮箱+密码登录

### 步骤 2：创建项目

登录后进入控制台：https://console.tencentcloud.com/edgeone/pages

点击「创建项目」→ 选择「导入 Git 仓库」

### 步骤 3：授权并选择仓库

1. 点击「连接 GitHub」或「连接 GitLab」
2. 授权 EdgeOne 访问您的代码仓库
3. 选择 `TraceAlpha` 仓库

### 步骤 4：配置构建设置

| 配置项 | 值 |
|--------|------|
| 框架预设 | Next.js |
| 构建命令 | `npm run build` |
| 输出目录 | `.next` |
| Node.js 版本 | 18.x 或更高 |
| 安装命令 | `npm install` |

### 步骤 5：添加环境变量（可选）

在「环境变量」部分添加：

| 变量名 | 值 |
|--------|------|
| `AKSHARE_BACKEND_URL` | 你的 Python 后端地址 |
| `AKSHARE_ENABLED` | `true` |

### 步骤 6：点击「部署」

EdgeOne Pages 会自动拉取代码、安装依赖、构建并部署。

部署完成后，您将获得：
- 默认域名：`https://<项目名>.edgeone.app`
- 可绑定自定义域名

---

## 方式二：使用 EdgeOne CLI 直接部署

适合不想使用 Git 仓库的场景。

### 1. 安装 EdgeOne CLI

```bash
npm install -g edgeone
```

### 2. 初始化项目

```bash
cd /Users/zhushilin/VibeCoding/TraceAlpha
edgeone pages init
```

- 选择「全球」区域
- 按提示登录腾讯云账号
- 选择是否创建 Edge Functions（可跳过）

### 3. 链接并部署

```bash
# 创建新项目并链接
edgeone pages link

# 或链接到已有项目
edgeone pages link <project-name>

# 部署
edgeone pages deploy
```

---

## 方式三：直接上传

适合快速测试。

1. 登录控制台
2. 点击「创建项目」→「直接上传」
3. 选择本地项目文件夹
4. 配置构建设置
5. 点击「部署」

---

## 部署后操作

### 绑定自定义域名

1. 进入项目「设置」→「域名」
2. 添加自定义域名
3. 按提示配置 DNS 记录（CNAME）
4. 等待 SSL 证书自动签发

### 配置环境变量

1. 进入项目「设置」→「环境变量」
2. 添加/修改环境变量
3. 重新部署生效

### 查看部署日志

1. 进入项目「部署」列表
2. 点击具体部署记录
3. 查看「构建日志」和「函数日志」

---

## 对比：EdgeOne Pages vs Vercel

| 特性 | EdgeOne Pages | Vercel |
|------|--------------|--------|
| 国内访问速度 | ⭐⭐⭐⭐⭐ 腾讯云加速 | ⭐⭐⭐ 需绑定自定义域名 |
| 免费额度 | 慷慨 | 慷慨 |
| 全栈支持 | ✅ | ✅ |
| Python 后端 | 需单独部署 | 需单独部署 |
| 自定义域名 | ✅ 免费 SSL | ✅ 免费 SSL |

---

## Python 后端部署建议

EdgeOne Pages 的函数仅支持 Node.js，Python 后端建议部署到：

- **Railway**: https://railway.app（推荐）
- **Render**: https://render.com
- **腾讯云云函数 SCF**: 国内访问更快

---

## 常见问题

### Q: 部署失败，提示构建错误？

检查：
1. `package.json` 中的依赖版本
2. Node.js 版本是否兼容（推荐 18.x+）
3. 构建命令是否正确

### Q: 页面加载慢？

1. 确认选择了正确的区域（全球 vs 中国）
2. 检查是否有大文件未优化
3. 开启 EdgeOne 的图片优化功能

### Q: 如何回滚？

1. 进入「部署」列表
2. 找到历史部署记录
3. 点击「回滚」按钮

---

## 相关链接

- EdgeOne Pages 文档: https://pages.edgeone.ai/zh/document
- EdgeOne CLI: https://www.npmjs.com/package/edgeone
- 控制台: https://console.tencentcloud.com/edgeone/pages
