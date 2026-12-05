# Bing Webmaster Tools 操作指南（vpndog.blog）

本指南对应 `https://vpndog.blog/` 上线后的 Bing 站长平台接入与日常运维。涉及账号登录与域名所有权授权的步骤需由站长本人手动完成。

## 1. 网站验证（需人工登录授权）

1. 访问 [Bing Webmaster Tools](https://www.bing.com/webmasters) 并使用 Microsoft / Google 账号登录。
2. 点击 **Add a site**，输入 `https://vpndog.blog/`。
3. 推荐验证方式（二选一）：
   - **DNS CNAME / TXT 验证（推荐）**：在域名 DNS 解析商（如 Cloudflare）后台按 Bing 提示添加 TXT 记录，等待 1–5 分钟后点击 Verify。
   - **Google Search Console 导入**：若已完成 GSC 验证，可直接授权导入。

## 2. Sitemap 提交

1. 进入左侧菜单 **Sitemaps** → 点击 **Submit sitemap**。
2. 提交索引地址：
   - `https://vpndog.blog/sitemap-index.xml`
3. 确认状态显示为 **Success**，并核对已发现 URL 数量（本阶段 42 个可索引页面，已自动排除 `404.html`）。

## 3. IndexNow 验证与增量提交

1. 本项目构建时会在 `dist/` 根目录自动生成密钥验证文件（默认 `vpndog2026indexnowkey9f3a8c1e.txt`，生产环境可通过环境变量 `INDEXNOW_KEY` 替换为自定义 32 位十六进制密钥）。
2. 上线后先在浏览器访问 `https://vpndog.blog/<你的KEY>.txt` 确认返回纯文本密钥。
3. 仅在新增或实质更新页面上线后，运行定向提交命令（严禁每次构建无差别提交全站）：
   ```bash
   npm run indexnow -- --url https://vpndog.blog/ranking/overall/
   ```
4. **重要说明**：IndexNow 返回 HTTP 200/202 仅代表 Bing 接口已接收推送通知，**不代表页面已被收录或获得排名**。

## 4. URL Inspection（URL 检查）

- 在 Bing Webmaster Tools 左侧进入 **URL Inspection**，输入核心落地页（如 `https://vpndog.blog/`、`https://vpndog.blog/ranking/value/`）。
- 检查项目：Canonical 是否指向 `https://vpndog.blog/...`、是否被 Robots 拦截、HTML 是否完整渲染。

## 5. Search Performance（搜索表现）

- 关注首页及核心专题页在以下主攻词上的展示（Impressions）、点击（Clicks）与平均排名：
  - `机场推荐`、`机场节点`、`性价比机场`、`梯子推荐`、`vpn`、`vpn机场`、`vpn节点`、`vpn推荐`

## 6. Index Coverage & Crawl Issues（索引覆盖与抓取问题）

- 定期查看 **Site Explorer / Index Coverage** 与 **Crawl Errors**：
  - 确认没有 `404` 死链、重复 Canonical 或误标 `noindex` 的正式页面。
  - 若发现异常，先在本地运行 `npm run qa` 检查后再修复重新部署。
