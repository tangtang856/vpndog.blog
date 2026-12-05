# GitHub 与 Cloudflare Pages 部署指南

## 1. 本地预览与纯静态验证

本项目输出为纯 HTML + 原生 CSS + 轻量原生 JS，且所有站内资源与页面跳转均使用标准相对路径：

1. 运行构建：
   ```bash
   npm run build
   ```
2. 本地直接双击 `dist/index.html`（`file://` 协议）即可完整加载样式、站内搜索与横向对比工具，无跨域报错。

## 2. GitHub 远程仓库配置

- 远程仓库：`https://github.com/tangtang856/vpndog.blog`
- 默认分支：`main`

## 3. Cloudflare Pages 部署配置（需人工登录 Cloudflare 后台绑定）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 选择仓库 `tangtang856/vpndog.blog`。
3. 填写构建配置：
   - **Production branch**：`main`
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
4. 环境变量（可选）：
   - `INDEXNOW_KEY`：建议设置一个专属的 32 位十六进制字符串，用于生成线上 IndexNow 验证文件。
5. 部署完成后，在 **Custom domains** 中绑定正式域名 `vpndog.blog`（并建议开启 `www.vpndog.blog` 到 `vpndog.blog` 的 301 重定向，避免域名重复索引）。
