export interface BreadcrumbItem {
  label: string;
  href?: string; // relative to site root, e.g. "ranking/overall/index.html"
}

export interface PageMeta {
  title: string;
  description: string;
  keywords?: string;
  canonicalPath: string; // e.g. "/" or "/recommend/budget/"
  depth: number; // 0 for root, 1 for /compare/, 2 for /recommend/budget/
  robots?: string;
  ogType?: "website" | "article";
  breadcrumbs?: BreadcrumbItem[];
  schemas?: object[];
  activeNav?: string;
  extraScripts?: string[]; // relative to root, e.g. "js/airports-data.js"
}

export const SITE_DOMAIN = "https://vpndog.blog";
export const SITE_NAME = "VPNDOG";

export function rootPrefix(depth: number): string {
  return depth <= 0 ? "" : "../".repeat(depth);
}

export function esc(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderPage(meta: PageMeta, bodyHtml: string): string {
  const prefix = rootPrefix(meta.depth);
  const canonicalUrl = `${SITE_DOMAIN}${meta.canonicalPath}`;
  const robots = meta.robots || "index, follow, max-snippet:-1, max-image-preview:large";
  const ogType = meta.ogType || "website";

  const navItems = [
    { id: "home", label: "首页", href: "index.html" },
    { id: "recommend", label: "机场推荐", href: "recommend/budget/index.html" },
    { id: "ranking", label: "机场排行", href: "ranking/overall/index.html" },
    { id: "review", label: "机场评测", href: "review/invisible/index.html" },
    { id: "compare", label: "机场对比", href: "compare/index.html" },
    { id: "guides", label: "使用教程", href: "guides/index.html" },
    { id: "blog", label: "博客文章", href: "blog/index.html" }
  ];

  const navHtml = navItems
    .map((item) => {
      const cls = meta.activeNav === item.id ? ' class="active"' : "";
      return `<li><a href="${prefix}${item.href}"${cls}>${esc(item.label)}</a></li>`;
    })
    .join("");

  const mobileNavHtml = navItems
    .map((item) => `<a href="${prefix}${item.href}">${esc(item.label)}</a>`)
    .join("");

  let breadcrumbHtml = "";
  if (meta.breadcrumbs && meta.breadcrumbs.length > 0) {
    const items = meta.breadcrumbs
      .map((b, idx) => {
        const isLast = idx === meta.breadcrumbs!.length - 1;
        if (isLast || !b.href) {
          return `<span>${esc(b.label)}</span>`;
        }
        return `<a href="${prefix}${b.href}">${esc(b.label)}</a>`;
      })
      .join(' <span aria-hidden="true">/</span> ');
    breadcrumbHtml = `<div class="container"><nav class="breadcrumb" aria-label="面包屑导航">${items}</nav></div>`;
  }

  const schemas = [...(meta.schemas || [])];
  if (meta.breadcrumbs && meta.breadcrumbs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: meta.breadcrumbs.map((b, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: b.label,
        item: b.href
          ? `${SITE_DOMAIN}/${b.href.replace(/index\.html$/, "")}`
          : canonicalUrl
      }))
    });
  }

  const schemaScripts = schemas
    .map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`)
    .join("\n  ");

  const extraScriptsHtml = (meta.extraScripts || [])
    .map((src) => `<script src="${prefix}${src}"></script>`)
    .join("\n  ");

  return `<!DOCTYPE html>
<html lang="zh-CN" data-root-prefix="${prefix}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(meta.title)}</title>
  <meta name="description" content="${esc(meta.description)}">
  ${meta.keywords ? `<meta name="keywords" content="${esc(meta.keywords)}">` : ""}
  <meta name="robots" content="${esc(robots)}">
  <link rel="canonical" href="${esc(canonicalUrl)}">
  <meta property="og:site_name" content="${SITE_NAME}">
  <meta property="og:title" content="${esc(meta.title)}">
  <meta property="og:description" content="${esc(meta.description)}">
  <meta property="og:type" content="${ogType}">
  <meta property="og:url" content="${esc(canonicalUrl)}">
  <meta property="og:locale" content="zh_CN">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${esc(meta.title)}">
  <meta name="twitter:description" content="${esc(meta.description)}">
  <link rel="stylesheet" href="${prefix}css/style.css">
  ${schemaScripts}
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand-logo" href="${prefix}index.html">
        <span class="brand-mark" aria-hidden="true">V</span>
        <span>VPNDOG</span>
      </a>
      <nav aria-label="主导航">
        <ul class="nav-links">
          ${navHtml}
        </ul>
      </nav>
      <div class="header-actions">
        <button type="button" id="btn-contact" class="btn-contact" aria-expanded="false" aria-controls="contact-panel">联络我们</button>
        <button type="button" id="btn-search" class="btn-search" aria-label="站内搜索">搜索</button>
        <button type="button" id="btn-menu" class="btn-menu" aria-expanded="false" aria-controls="mobile-nav">菜单</button>
      </div>
    </div>
    <div id="mobile-nav" class="mobile-nav" aria-label="移动端导航">
      ${mobileNavHtml}
      <a href="${prefix}contact/index.html">联络我们</a>
    </div>
    <div id="contact-panel" class="contact-panel" role="region" aria-label="联络我们">
      <div class="container">
        <div class="contact-panel-head">
          <strong>官方联络通道 · 商务合作 / 品牌资料勘误 / 读者咨询</strong>
          <span>通常于 24 小时内回复 · <a href="${prefix}contact/index.html">查看完整联系说明 →</a></span>
        </div>
        <div class="contact-cards">
          <div class="contact-card">
            <div class="contact-card-info">
              <small>GMAIL 官方邮箱</small>
              <strong>xintangtang888@gmail.com</strong>
            </div>
            <div class="contact-card-actions">
              <a class="btn btn-primary btn-sm" href="mailto:xintangtang888@gmail.com">发送邮件</a>
              <button type="button" class="btn btn-secondary btn-sm" data-copy="xintangtang888@gmail.com">复制</button>
            </div>
          </div>
          <div class="contact-card">
            <div class="contact-card-info">
              <small>TELEGRAM 即时通讯</small>
              <strong>@xintangtang</strong>
            </div>
            <div class="contact-card-actions">
              <a class="btn btn-primary btn-sm" href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer">联系 Telegram</a>
              <button type="button" class="btn btn-secondary btn-sm" data-copy="@xintangtang">复制</button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div id="search-panel" class="search-panel" role="search">
      <div class="container">
        <div class="search-bar">
          <input id="search-input" class="search-input" type="search" placeholder="搜索关键词：机场推荐、性价比、IEPL、Shadowrocket、青云梯..." aria-label="输入搜索关键词">
        </div>
        <div id="search-results" class="search-results"></div>
      </div>
    </div>
  </header>

  ${breadcrumbHtml}

  <main>
    ${bodyHtml}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <h4>站点导航</h4>
          <ul class="footer-links">
            <li><a href="${prefix}index.html">首页</a></li>
            <li><a href="${prefix}ranking/overall/index.html">机场综合排行榜</a></li>
            <li><a href="${prefix}ranking/value/index.html">性价比排行榜</a></li>
            <li><a href="${prefix}compare/index.html">机场横向对比工具</a></li>
            <li><a href="${prefix}guides/windows/index.html">客户端使用教程</a></li>
          </ul>
        </div>
        <div>
          <h4>按需求推荐</h4>
          <ul class="footer-links">
            <li><a href="${prefix}recommend/budget/index.html">低预算性价比</a></li>
            <li><a href="${prefix}recommend/premium/index.html">高端 IEPL 专线</a></li>
            <li><a href="${prefix}recommend/beginner/index.html">新手入门推荐</a></li>
            <li><a href="${prefix}recommend/stable/index.html">稳定优先推荐</a></li>
            <li><a href="${prefix}recommend/ai/index.html">AI 服务节点</a></li>
            <li><a href="${prefix}recommend/streaming/index.html">流媒体解锁</a></li>
          </ul>
        </div>
        <div>
          <h4>编辑与合规</h4>
          <ul class="footer-links">
            <li><a href="${prefix}editorial-policy/index.html">编辑政策与核验标准</a></li>
            <li><a href="${prefix}about/index.html">关于我们</a></li>
            <li><a href="${prefix}contact/index.html">联系方式</a></li>
            <li><a href="${prefix}privacy-policy/index.html">隐私政策</a></li>
            <li><a href="${prefix}disclaimer/index.html">免责声明</a></li>
          </ul>
        </div>
        <div>
          <h4>索引与声明</h4>
          <ul class="footer-links">
            <li><a href="${prefix}sitemap.xml">XML Sitemap</a></li>
            <li><a href="${prefix}glossary/iepl-iplc/index.html">术语百科</a></li>
            <li><a href="${prefix}blog/airport-buying-checklist/index.html">购前核查清单</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2027 VPNDOG (vpndog.blog) · 坚持公开资料核验与透明对比，不虚构测速与用户评价。</span>
        <span>仅提供网络技术科普与公开信息整理</span>
      </div>
    </div>
  </footer>

  <script src="${prefix}js/search-index.js"></script>
  ${extraScriptsHtml}
  <script src="${prefix}js/app.js"></script>
</body>
</html>`;
}
