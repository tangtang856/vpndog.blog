import fs from "node:fs";
import path from "node:path";
import { AIRPORTS } from "../src/data/airports.js";
import { ARTICLES } from "../src/data/content.js";
import { SITE_DOMAIN } from "../src/templates/layout.js";
import {
  build404Page,
  buildAirportProfilePage,
  buildArticlePage,
  buildComparePage,
  buildHomePage,
  buildRankingPage,
  buildRecommendPage,
  buildReviewPage,
  buildSectionHubPage,
  buildTrustPage
} from "../src/templates/pages.js";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
const PUBLIC_DIR = path.join(ROOT, "public");
const TODAY = "2027-12-05";

interface BuiltPage {
  relFile: string;
  canonicalPath: string;
  lastmod: string;
  indexable: boolean;
  searchMeta?: {
    title: string;
    description: string;
    category: string;
    keywords: string;
    href: string;
  };
}

function ensureDir(dirPath: string) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function writeOut(relPath: string, content: string) {
  const full = path.join(DIST, relPath);
  ensureDir(path.dirname(full));
  fs.writeFileSync(full, content, "utf8");
}

function copyDir(src: string, dest: string) {
  if (!fs.existsSync(src)) return;
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function main() {
  if (fs.existsSync(DIST)) {
    fs.rmSync(DIST, { recursive: true, force: true });
  }
  ensureDir(DIST);
  copyDir(PUBLIC_DIR, DIST);

  const built: BuiltPage[] = [];

  // 1. Home
  writeOut("index.html", buildHomePage());
  built.push({
    relFile: "index.html",
    canonicalPath: "/",
    lastmod: TODAY,
    indexable: true,
    searchMeta: {
      title: "机场推荐与 VPN 节点选购指南（首页）",
      description: "性价比机场、综合排行榜与客户端教程总入口",
      category: "首页",
      keywords: "机场推荐,vpn机场,vpn推荐,梯子推荐,性价比机场,机场节点",
      href: "index.html"
    }
  });

  // 2. Recommend pages
  const recommendConfigs = [
    {
      slug: "budget" as const,
      title: "低预算性价比",
      seoTitle: "性价比机场与低预算梯子推荐：每 GB 单价折算与套餐避坑 - VPNDOG",
      description: "按月付每 GB 单价与低门槛套餐筛选性价比机场，明确区分月付、年付与不限时流量包。",
      h1: "高性价比与低预算机场推荐：按实际可用流量透明对比",
      intro: "面向预算敏感或需要低成本备用节点的读者，优先考察月付起步门槛与 1.0x 倍率折算后的每 GB 单价。",
      criteria: ["月付起步价在 ¥20/月及以下，或大流量档位每 GB 低于 ¥0.12", "计费倍率透明，不混入未核实套餐"]
    },
    {
      slug: "premium" as const,
      title: "高端 IEPL 专线",
      seoTitle: "高端专线机场推荐：IEPL/IPLC 线路特点与适用场景解析 - VPNDOG",
      description: "聚焦 IPLC/IEPL 内网专线机场，解析低延迟架构与多入口冗余特点。",
      h1: "高端专线机场推荐：低延迟与晚高峰稳定性解析",
      intro: "适合对晚高峰连通率、跨国远程协作和低延迟有较高要求的用户，核心筛选 IPLC/IEPL 内网专线服务。",
      criteria: ["公开资料明确采用 IEPL 或 IPLC 内网专线", "支持多端设备并发与主流桌面/移动客户端"]
    },
    {
      slug: "beginner" as const,
      title: "新手入门推荐",
      seoTitle: "新手机场推荐：一键导入订阅与客户端配置指南 - VPNDOG",
      description: "为首次接触机场与 VPN 的新手筛选月付门槛低、客户端教程完善的入门方案。",
      h1: "新手入门机场推荐：从零开始选择与使用机场服务",
      intro: "新手第一单最看重“少折腾、先月付试错、支持标准 Clash/Shadowrocket 订阅”。",
      criteria: ["支持标准订阅链接一键导入", "提供 ¥15–¥25 左右月付低试错门槛"]
    },
    {
      slug: "stable" as const,
      title: "稳定优先推荐",
      seoTitle: "稳定优先机场推荐：长期运营评估维度与风险排查清单 - VPNDOG",
      description: "从专线冗余、多入口设计与运营年限维度筛选稳定性优先的机场参考。",
      h1: "稳定优先机场推荐：如何评估长期可用性与抗风险能力",
      intro: "稳定性的核心来自内网专线冗余与长期规范运营，而非口头承诺。本站尚未完成长期实时监控，以下依据公开架构整理。",
      criteria: ["优先多入口 IEPL/IPLC 架构", "公开运营时间较长且套餐结构克制"]
    },
    {
      slug: "ai" as const,
      title: "AI 服务节点",
      seoTitle: "AI 服务专用机场节点推荐：ChatGPT 与 Claude 地区支持指南 - VPNDOG",
      description: "梳理支持 ChatGPT、Claude、Gemini 等 AI 工具所需的节点地区与 IP 纯净度要点。",
      h1: "AI 服务专用机场与节点指南：原生 IP 与地区解锁要点",
      intro: "使用 ChatGPT、Claude 或 Gemini 时，香港节点通常不可用，需优先关注日本、新加坡或美国节点。",
      criteria: ["具备日/新/美多地区节点", "公开资料提及支持常见 AI 服务访问"]
    },
    {
      slug: "streaming" as const,
      title: "流媒体解锁",
      seoTitle: "流媒体解锁机场推荐：Netflix、YouTube 与 Disney+ 节点支持对比 - VPNDOG",
      description: "对比支持 Netflix、YouTube 4K 与 Disney+ 跨区解锁的机场节点地区与套餐。",
      h1: "流媒体解锁机场推荐：常见平台地区限制与节点选择",
      intro: "观看 4K 流媒体既需要稳定的专线带宽，也需要节点具备对应地区的原生或 DNS 解锁能力。",
      criteria: ["公开资料标注支持 Netflix / Disney+ / YouTube", "月度流量配额建议 100GB 起步"]
    }
  ];

  for (const cfg of recommendConfigs) {
    const rel = `recommend/${cfg.slug}/index.html`;
    writeOut(rel, buildRecommendPage(cfg.slug, cfg));
    built.push({
      relFile: rel,
      canonicalPath: `/recommend/${cfg.slug}/`,
      lastmod: TODAY,
      indexable: true,
      searchMeta: {
        title: cfg.title,
        description: cfg.description,
        category: "机场推荐",
        keywords: `机场推荐,${cfg.title},vpn推荐`,
        href: rel
      }
    });
  }

  // 3. Ranking pages
  const rankingTypes = [
    { type: "overall" as const, title: "机场综合排行榜", desc: "基于公开核验维度的综合对比" },
    { type: "value" as const, title: "性价比机场排行榜", desc: "按每 GB 真实成本与倍率折算" },
    { type: "budget" as const, title: "低预算机场排行榜", desc: "按月付最低起步价排序" },
    { type: "stable" as const, title: "稳定性机场排行榜", desc: "基于线路冗余与专线架构对比" }
  ];
  for (const r of rankingTypes) {
    const rel = `ranking/${r.type}/index.html`;
    writeOut(rel, buildRankingPage(r.type));
    built.push({
      relFile: rel,
      canonicalPath: `/ranking/${r.type}/`,
      lastmod: TODAY,
      indexable: true,
      searchMeta: {
        title: r.title,
        description: r.desc,
        category: "排行榜",
        keywords: `${r.title},性价比机场,机场推荐`,
        href: rel
      }
    });
  }

  // 4. Airport profiles & Reviews
  for (const a of AIRPORTS) {
    const profRel = `airport/${a.slug}/index.html`;
    writeOut(profRel, buildAirportProfilePage(a));
    built.push({
      relFile: profRel,
      canonicalPath: `/airport/${a.slug}/`,
      lastmod: a.lastVerified || TODAY,
      indexable: true,
      searchMeta: {
        title: `${a.name} 资料档案`,
        description: a.description,
        category: "机场资料",
        keywords: `${a.name},${a.lineType},机场节点`,
        href: profRel
      }
    });

    const revRel = `review/${a.slug}/index.html`;
    writeOut(revRel, buildReviewPage(a));
    built.push({
      relFile: revRel,
      canonicalPath: `/review/${a.slug}/`,
      lastmod: a.lastVerified || TODAY,
      indexable: true,
      searchMeta: {
        title: `${a.name} 独立评测`,
        description: `${a.lineType} · ${getStatusLabelSafe(a.testStatus)}`,
        category: "独立评测",
        keywords: `${a.name}评测,${a.name},机场推荐`,
        href: revRel
      }
    });
  }

  // 5. Compare tool
  writeOut("compare/index.html", buildComparePage());
  built.push({
    relFile: "compare/index.html",
    canonicalPath: "/compare/",
    lastmod: TODAY,
    indexable: true,
    searchMeta: {
      title: "机场横向对比工具",
      description: "支持 2–4 家机场参数并排对照",
      category: "对比工具",
      keywords: "机场对比,vpn对比,每GB成本",
      href: "compare/index.html"
    }
  });

  // 6. Section Hubs (blog/index.html, guides/index.html) & Articles (Blog, Guides, Glossary)
  for (const hub of ["blog", "guides"] as const) {
    const hubRel = `${hub}/index.html`;
    writeOut(hubRel, buildSectionHubPage(hub));
    built.push({
      relFile: hubRel,
      canonicalPath: `/${hub}/`,
      lastmod: TODAY,
      indexable: true
    });
  }

  for (const art of ARTICLES) {
    const rel = `${art.section}/${art.slug}/index.html`;
    writeOut(rel, buildArticlePage(art));
    built.push({
      relFile: rel,
      canonicalPath: `/${art.section}/${art.slug}/`,
      lastmod: art.updatedAt,
      indexable: true,
      searchMeta: {
        title: art.title,
        description: art.description,
        category: art.categoryLabel,
        keywords: art.keywords,
        href: rel
      }
    });
  }

  // 7. Trust pages
  const trustPages: Array<{
    slug: "about" | "contact" | "editorial-policy" | "privacy-policy" | "disclaimer";
    title: string;
    seoTitle: string;
    desc: string;
    h1: string;
    html: string;
  }> = [
    {
      slug: "about",
      title: "关于我们",
      seoTitle: "关于 VPNDOG：站点定位与信息整理原则 - VPNDOG",
      desc: "了解 vpndog.blog 的站点定位、公开资料整理方法以及为什么我们坚持不虚构测速数据。",
      h1: "关于 VPNDOG (vpndog.blog)",
      html: `<p>VPNDOG 是一个专注于中文机场推荐、VPN 节点线路科普、性价比核算与客户端教程的静态资讯站点。</p>
      <p>我们的建站原则是<strong>信息透明与克制</strong>：不虚构不存在的“编辑评测团队经历”，不把官方宣传速率包装成实测数据，所有未核实项目均明确标注为“尚未核实”。</p>`
    },
    {
      slug: "contact",
      title: "联系方式",
      seoTitle: "联系 VPNDOG：商务合作、资料勘误与读者咨询 - VPNDOG",
      desc: "通过 Gmail (xintangtang888@gmail.com) 或 Telegram (@xintangtang) 联系 VPNDOG，支持机场套餐勘误、商务合作与教程反馈。",
      h1: "联络我们（商务合作与资料勘误）",
      html: `<p>无论是机场品牌套餐价格勘误、新服务收录申请、商务合作沟通，还是客户端使用教程反馈，均可通过以下官方渠道直接联系我们：</p>
      <div class="contact-cards" style="margin:1.25rem 0;">
        <div class="contact-card">
          <div class="contact-card-info">
            <small>GMAIL 官方邮箱</small>
            <strong>xintangtang888@gmail.com</strong>
          </div>
          <div class="contact-card-actions">
            <a class="btn btn-primary btn-sm" href="mailto:xintangtang888@gmail.com">发送邮件</a>
          </div>
        </div>
        <div class="contact-card">
          <div class="contact-card-info">
            <small>TELEGRAM 即时通讯</small>
            <strong>@xintangtang</strong>
          </div>
          <div class="contact-card-actions">
            <a class="btn btn-primary btn-sm" href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer">联系 Telegram</a>
          </div>
        </div>
      </div>
      <ul>
        <li><strong>资料勘误：</strong>来信请附带对应品牌名称、最新套餐截图或官方发布页说明，我们核实后会及时更新。</li>
        <li><strong>GitHub 仓库：</strong><a href="https://github.com/tangtang856/vpndog.blog" rel="noopener noreferrer">https://github.com/tangtang856/vpndog.blog</a></li>
      </ul>`
    },
    {
      slug: "editorial-policy",
      title: "编辑政策",
      seoTitle: "编辑政策与核验标准：推荐依据、排行规则与商业披露 - VPNDOG",
      desc: "详细说明 VPNDOG 的内容来源、推荐标准、排行榜计算规则、更新机制以及联盟推广披露。",
      h1: "编辑政策与核验标准",
      html: `<h2>1. 内容来源与资料分级</h2>
      <p>本站数据严格区分为四类：<strong>官方公开资料</strong>、<strong>编辑整理资料</strong>（如每 GB 成本换算）、<strong>实际测试结果</strong>（仅在完成真实采样后标注），以及<strong>尚未核实资料</strong>。</p>
      <h2>2. 排行榜排序依据</h2>
      <p>性价比排行榜仅对已核实月付套餐按 <code>价格 ÷（流量 ÷ 倍率）</code> 排序；年付套餐与一次性不限时流量包不混入月付自动排序。</p>
      <h2>3. 商业合作与联盟披露</h2>
      <p>本站未来可能包含部分服务的推荐链接，但所有榜单排序与缺点提示均独立于商业合作，绝不因推广关系隐藏风险或虚构评分。</p>`
    },
    {
      slug: "privacy-policy",
      title: "隐私政策",
      seoTitle: "隐私政策 - VPNDOG",
      desc: "说明 vpndog.blog 的纯静态站点特性及访问者隐私保护政策。",
      h1: "隐私政策",
      html: `<p>VPNDOG 为纯静态 HTML 站点，不设用户注册系统，不在服务端收集或存储您的个人身份信息、浏览历史或代理订阅链接。</p>
      <p>站内搜索与机场横向对比工具均在您的浏览器本地运行，不会向第三方发送输入内容。</p>`
    },
    {
      slug: "disclaimer",
      title: "免责声明",
      seoTitle: "免责声明 - VPNDOG",
      desc: "vpndog.blog 所载网络技术教程与第三方服务资料的免责声明。",
      h1: "免责声明",
      html: `<p>本站发布的教程与公开资料仅用于网络技术学习、跨国办公与学术检索参考。请读者遵守所在地法律法规合理使用网络工具。</p>
      <p>第三方服务商的可用性、定价与服务条款随时可能变化，本站不对任何第三方服务的持续运营作担保。首次购买任何服务均建议选择月付以控制风险。</p>`
    }
  ];

  for (const tp of trustPages) {
    const rel = `${tp.slug}/index.html`;
    writeOut(rel, buildTrustPage(tp.slug, tp.title, tp.seoTitle, tp.desc, tp.h1, tp.html));
    built.push({
      relFile: rel,
      canonicalPath: `/${tp.slug}/`,
      lastmod: TODAY,
      indexable: true
    });
  }

  // 8. 404 page (excluded from sitemap)
  writeOut("404.html", build404Page());
  built.push({
    relFile: "404.html",
    canonicalPath: "/404.html",
    lastmod: TODAY,
    indexable: false
  });

  // 9. Generate JS data bundles for file:// compatibility
  writeOut(
    "js/airports-data.js",
    `window.__VPNDOG_AIRPORTS__ = ${JSON.stringify(AIRPORTS)};\n`
  );
  const searchItems = built.filter((b) => b.searchMeta).map((b) => b.searchMeta);
  writeOut(
    "js/search-index.js",
    `window.__VPNDOG_SEARCH__ = ${JSON.stringify(searchItems)};\n`
  );

  // 10. Generate robots.txt
  writeOut(
    "robots.txt",
    `User-agent: *\nAllow: /\nDisallow: /404.html\n\nSitemap: ${SITE_DOMAIN}/sitemap-index.xml\n`
  );

  // 11. Generate sitemap.xml & sitemap-index.xml
  const indexablePages = built.filter((b) => b.indexable);
  const urlEntries = indexablePages
    .map(
      (p) =>
        `  <url>\n    <loc>${SITE_DOMAIN}${p.canonicalPath}</loc>\n    <lastmod>${p.lastmod}</lastmod>\n  </url>`
    )
    .join("\n");

  writeOut(
    "sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`
  );

  writeOut(
    "sitemap-index.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <sitemap>\n    <loc>${SITE_DOMAIN}/sitemap.xml</loc>\n    <lastmod>${TODAY}</lastmod>\n  </sitemap>\n</sitemapindex>\n`
  );

  // 12. IndexNow key verification file (if INDEXNOW_KEY provided, else default template key)
  const indexNowKey = process.env.INDEXNOW_KEY || "vpndog2027indexnowkey9f3a8c1e";
  writeOut(`${indexNowKey}.txt`, `${indexNowKey}\n`);

  // 13. Clean stale generated airport/review folders in root, then mirror dist/ to project root
  for (const staleDir of ["airport", "review"]) {
    const target = path.join(ROOT, staleDir);
    if (fs.existsSync(target)) {
      fs.rmSync(target, { recursive: true, force: true });
    }
  }
  copyDir(DIST, ROOT);

  console.log(`Build complete: ${built.length} HTML pages generated (${indexablePages.length} indexable) in dist/ and project root.`);
}

function getStatusLabelSafe(status: string): string {
  if (status === "tested") return "已完成实测";
  if (status === "official-data") return "公开资料整理（未实测）";
  return "尚未核实";
}

main();
