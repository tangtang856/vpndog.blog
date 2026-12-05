import {
  AIRPORTS,
  Airport,
  getBestMonthlyPerGb,
  getStatusLabel
} from "../data/airports.js";
import { ARTICLES, ArticleEntry } from "../data/content.js";
import { SITE_DOMAIN, SITE_NAME, esc, renderPage, rootPrefix } from "./layout.js";

const TODAY = "2026-12-05";

function renderAirportCard(a: Airport, depth: number): string {
  const prefix = rootPrefix(depth);
  const priceText =
    typeof a.startingPrice === "number"
      ? `${a.currency || "¥"}${a.startingPrice}/月起`
      : "尚未核实";
  const firstPlan = a.plans[0] ? a.plans[0].trafficText : "尚未核实";
  const perGb = getBestMonthlyPerGb(a);
  const perGbText = perGb !== null ? `约 ¥${perGb.toFixed(2)}/GB` : "尚未核实";
  const statusTagClass = a.testStatus === "tested" ? "tag-green" : "tag-warn";

  return `
  <article class="card">
    <div class="card-meta">
      <span class="tag tag-blue">${esc(a.lineType)}</span>
      <span class="tag ${statusTagClass}">${esc(getStatusLabel(a.testStatus))}</span>
    </div>
    <h3 class="card-title"><a href="${prefix}airport/${esc(a.slug)}/index.html">${esc(a.name)}</a></h3>
    <p>${esc(a.description)}</p>
    <div class="kv-list">
      <div class="kv-item"><span>起步价格</span><strong>${esc(priceText)}</strong></div>
      <div class="kv-item"><span>参考流量</span><strong>${esc(firstPlan)}</strong></div>
      <div class="kv-item"><span>月付每 GB</span><strong>${esc(perGbText)}</strong></div>
      <div class="kv-item"><span>适合人群</span><strong>${esc(a.suitableFor[0] || "尚未核实")}</strong></div>
    </div>
    <p><strong>优点：</strong>${esc(a.advantages[0] || "尚未核实")}</p>
    <p><strong>注意：</strong>${esc(a.disadvantages[0] || "尚未核实")}</p>
    <div class="card-footer">
      <a class="btn btn-primary btn-sm" href="${prefix}review/${esc(a.slug)}/index.html">独立评测</a>
      <a class="btn btn-secondary btn-sm" href="${prefix}airport/${esc(a.slug)}/index.html">参数档案</a>
      ${a.affiliateUrl ? `<a class="btn btn-secondary btn-sm" href="${esc(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow sponsored">前往官网</a>` : ""}
    </div>
  </article>`;
}

function renderRankingTable(list: Airport[], depth: number, showPerGb = false): string {
  const prefix = rootPrefix(depth);
  const rows = list
    .map((a, i) => {
      const priceText =
        typeof a.startingPrice === "number" ? `${a.currency || "¥"}${a.startingPrice}/月起` : "尚未核实";
      const planText = a.plans[0] ? a.plans[0].trafficText : "尚未核实";
      const perGb = getBestMonthlyPerGb(a);
      const perGbCell = showPerGb
        ? `<td>${perGb !== null ? `¥${perGb.toFixed(2)}/GB` : "尚未核实"}</td>`
        : "";
      return `
      <tr>
        <td><strong>#${i + 1}</strong></td>
        <td>
          <strong><a href="${prefix}airport/${esc(a.slug)}/index.html">${esc(a.name)}</a></strong><br>
          <span class="tag">${esc(getStatusLabel(a.testStatus))}</span>
        </td>
        <td>${esc(priceText)}</td>
        <td>${esc(planText)}</td>
        ${perGbCell}
        <td>${esc(a.lineType)}</td>
        <td>${esc(a.suitableFor[0] || "尚未核实")}</td>
        <td>
          <a href="${prefix}review/${esc(a.slug)}/index.html">评测</a> ·
          <a href="${prefix}airport/${esc(a.slug)}/index.html">资料</a>
          ${a.affiliateUrl ? ` · <a href="${esc(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow sponsored">官网</a>` : ""}
        </td>
      </tr>`;
    })
    .join("");

  return `
  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>排名</th>
          <th>品牌名称</th>
          <th>起步价格</th>
          <th>主力套餐流量</th>
          ${showPerGb ? "<th>月付每 GB 成本</th>" : ""}
          <th>线路架构</th>
          <th>适合人群</th>
          <th>详情入口</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
      </tbody>
    </table>
  </div>`;
}

export function buildHomePage(): string {
  const depth = 0;
  const prefix = rootPrefix(depth);
  const featured = AIRPORTS.slice(0, 4);

  const categories = [
    { slug: "budget", title: "低预算性价比", desc: "按每 GB 成本与月付低门槛筛选，适合控制预算与备选。" },
    { slug: "premium", title: "高端 IEPL 专线", desc: "聚焦 IPLC/IEPL 内网专线架构，适合追求低延迟的用户。" },
    { slug: "beginner", title: "新手入门推荐", desc: "支持标准 Clash/Shadowrocket 一键导入，上手简单。" },
    { slug: "stable", title: "稳定优先推荐", desc: "关注多入口冗余、长期运营记录与抗高峰波动能力。" },
    { slug: "ai", title: "AI 服务专用", desc: "面向 ChatGPT、Claude、Gemini 等服务的地区与 IP 要点。" },
    { slug: "streaming", title: "流媒体解锁", desc: "梳理 Netflix、YouTube 4K 与 Disney+ 节点支持情况。" }
  ];

  const guides = ARTICLES.filter((a) => a.section === "guides").slice(0, 4);
  const glossary = ARTICLES.filter((a) => a.section === "glossary");
  const blogs = ARTICLES.filter((a) => a.section === "blog");

  const body = `
  <!-- Section 2: Hero -->
  <section class="hero">
    <div class="container">
      <span class="hero-badge">公开资料核验 · 2026 年 12 月更新</span>
      <h1>机场推荐与 VPN 节点实用指南：如何挑选稳定、高性价比的机场服务</h1>
      <p class="hero-lead">
        VPNDOG 致力于以透明、可核验的标准整理中文机场推荐、VPN 节点线路、性价比机场套餐与各平台客户端教程。所有收录品牌均明确区分“官方公开资料”与“尚未核实项目”，绝不虚构测速跑分或用户好评。
      </p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="${prefix}ranking/overall/index.html">查看机场综合排行榜</a>
        <a class="btn btn-secondary" href="${prefix}ranking/value/index.html">性价比每 GB 榜单</a>
        <a class="btn btn-secondary" href="${prefix}compare/index.html">机场横向对比工具</a>
      </div>
      <p class="hero-note">提示：当前所有收录品牌均基于公开资料整理（<code>official-data</code>），本站尚未发布独立实测带宽数据；建议首次购买一律选择月付试用。</p>
    </div>
  </section>

  <!-- Section 3: 快速答案 -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <h2>快速答案：选机场与梯子前先看这 4 点</h2>
          <p class="section-desc">直接解决搜索“机场推荐”“VPN 机场”时最常遇到的决策问题</p>
        </div>
      </div>
      <div class="grid grid-2">
        <div class="card">
          <h3>1. 新手应该如何选择第一家机场？</h3>
          <p>优先选择支持 <strong>月付 ¥15–¥30</strong>、提供标准 Clash / Shadowrocket 订阅且节点倍率清晰（1.0x）的专线或中转服务，避免一上来购买低价超长年付。可参考 <a href="${prefix}recommend/beginner/index.html">新手入门推荐</a>。</p>
        </div>
        <div class="card">
          <h3>2. 哪些因素最值得关注？</h3>
          <p>核心看三点：<strong>线路类型</strong>（IEPL/IPLC 专线晚高峰通常优于公网直连）、<strong>节点地区</strong>（港/日/新/美是否符合 AI 与流媒体需求），以及 <strong>设备并发限制</strong>。</p>
        </div>
        <div class="card">
          <h3>3. 如何判断套餐是否划算？</h3>
          <p>用公式 <code>月付价格 ÷（月度流量 ÷ 常用节点倍率）</code> 核算每 GB 真实成本。注意区分月付、年付折算与“一次性不限时流量包”。详见 <a href="${prefix}blog/how-to-evaluate-airport-pricing/index.html">套餐核算指南</a>。</p>
        </div>
        <div class="card">
          <h3>4. 购买前应该检查什么？</h3>
          <p>核对是否支持你手头的客户端（Windows/Mac/iOS/Android）、确认官方防失联渠道，并确保先用小额月付验证本地宽带连通性。查看 <a href="${prefix}blog/airport-buying-checklist/index.html">购前 7 项核查清单</a>。</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Section 4: 精选推荐 -->
  <section class="section section-alt">
    <div class="container">
      <div class="section-header">
        <div>
          <h2>精选机场资料与推荐概览</h2>
          <p class="section-desc">数据统一读取自本站结构化数据库，严格标注资料核验状态</p>
        </div>
        <a href="${prefix}recommend/budget/index.html">查看全部专题 →</a>
      </div>
      <div class="grid grid-2">
        ${featured.map((a) => renderAirportCard(a, depth)).join("")}
      </div>
    </div>
  </section>

  <!-- Section 5: 综合排行榜 -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <h2>机场综合排行榜（公开维度整理）</h2>
          <p class="section-desc">按线路架构清晰度、月付试错门槛与公开信息完整度整理，不含虚构测速分</p>
        </div>
        <a href="${prefix}ranking/overall/index.html">查看完整榜单与评分规则 →</a>
      </div>
      ${renderRankingTable(AIRPORTS, depth, true)}
    </div>
  </section>

  <!-- Section 6: 按需求选择 -->
  <section class="section section-alt">
    <div class="container">
      <div class="section-header">
        <div>
          <h2>按使用需求选择专题</h2>
          <p class="section-desc">每个专题对应明确搜索意图与筛选标准，避免重复堆砌</p>
        </div>
      </div>
      <div class="grid grid-3">
        ${categories
          .map(
            (c) => `
          <div class="card">
            <h3 class="card-title"><a href="${prefix}recommend/${c.slug}/index.html">${esc(c.title)}</a></h3>
            <p>${esc(c.desc)}</p>
            <div class="card-footer">
              <a href="${prefix}recommend/${c.slug}/index.html">进入专题 →</a>
            </div>
          </div>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- Section 7: 机场比较 -->
  <section class="section">
    <div class="container">
      <div class="callout">
        <div class="callout-title">需要把 2–4 家机场参数放在一起直接对比？</div>
        <p>使用本站 <a href="${prefix}compare/index.html"><strong>机场横向对比工具</strong></a>，实时从统一数据库读取起步价、套餐流量、每 GB 成本、节点地区、协议与 AI/流媒体支持情况，支持动态增删候选品牌。</p>
        <a class="btn btn-primary btn-sm" href="${prefix}compare/index.html">立即打开横向对比工具</a>
      </div>
    </div>
  </section>

  <!-- Section 8: 最新深度评测 -->
  <section class="section section-alt">
    <div class="container">
      <div class="section-header">
        <div>
          <h2>独立机场评测档案</h2>
          <p class="section-desc">遵循 17 项标准评测模板，明确区分官方资料与未核实项目</p>
        </div>
      </div>
      <div class="grid grid-3">
        ${AIRPORTS.map(
          (a) => `
          <div class="card">
            <span class="tag tag-warn">${esc(getStatusLabel(a.testStatus))}</span>
            <h3 class="card-title" style="margin-top:0.5rem;"><a href="${prefix}review/${esc(a.slug)}/index.html">${esc(a.name)} 独立评测</a></h3>
            <p>${esc(a.stabilityNote)}</p>
            <div class="card-footer">
              <span style="font-size:0.82rem;color:var(--text-muted);">核验：${esc(a.lastVerified || TODAY)}</span>
              <a href="${prefix}review/${esc(a.slug)}/index.html">阅读评测 →</a>
            </div>
          </div>`
        ).join("")}
      </div>
    </div>
  </section>

  <!-- Section 9: 教程中心 -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <h2>客户端使用教程中心（30 篇）</h2>
          <p class="section-desc">覆盖 Windows、Android、iOS、macOS、Linux 与软路由全平台代理配置教程</p>
        </div>
        <a href="${prefix}guides/index.html">查看全部 30 篇教程 →</a>
      </div>
      <div class="grid grid-4">
        ${guides
          .map(
            (g) => `
          <div class="card">
            <span class="tag tag-blue">${esc(g.categoryLabel)}</span>
            <h3 class="card-title" style="margin-top:0.5rem;"><a href="${prefix}guides/${esc(g.slug)}/index.html">${esc(g.title)}</a></h3>
            <p>${esc(g.quickAnswer.slice(0, 72))}…</p>
            <div class="card-footer">
              <a href="${prefix}guides/${esc(g.slug)}/index.html">查看教程 →</a>
            </div>
          </div>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- Section 10: 知识百科 -->
  <section class="section section-alt">
    <div class="container">
      <div class="section-header">
        <div>
          <h2>机场与 VPN 知识百科</h2>
          <p class="section-desc">弄懂 IEPL、Trojan/VLESS、订阅链接与流量倍率等核心概念</p>
        </div>
      </div>
      <div class="grid grid-3">
        ${glossary
          .map(
            (gl) => `
          <div class="card">
            <span class="tag">${esc(gl.categoryLabel)}</span>
            <h3 class="card-title" style="margin-top:0.5rem;"><a href="${prefix}glossary/${esc(gl.slug)}/index.html">${esc(gl.title)}</a></h3>
            <p>${esc(gl.quickAnswer.slice(0, 75))}…</p>
            <div class="card-footer">
              <a href="${prefix}glossary/${esc(gl.slug)}/index.html">阅读词条 →</a>
            </div>
          </div>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- Section 11: 最新文章 -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <h2>最新选购指南与深度文章（100 篇）</h2>
          <p class="section-desc">围绕机场节点、协议技术、AI/流媒体应用与 14 家品牌对比的深度内容</p>
        </div>
        <a href="${prefix}blog/index.html">查看全部 100 篇文章 →</a>
      </div>
      <div class="grid grid-2">
        ${blogs
          .map(
            (b) => `
          <article class="card">
            <div class="card-meta">
              <span class="tag tag-blue">${esc(b.categoryLabel)}</span>
              <span class="tag">更新于 ${esc(b.updatedAt)}</span>
            </div>
            <h3 class="card-title"><a href="${prefix}blog/${esc(b.slug)}/index.html">${esc(b.title)}</a></h3>
            <p>${esc(b.description)}</p>
            <div class="card-footer">
              <a href="${prefix}blog/${esc(b.slug)}/index.html">阅读全文 →</a>
            </div>
          </article>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- Section 12: FAQ -->
  <section class="section section-alt">
    <div class="container">
      <div class="section-header">
        <div>
          <h2>常见问题（FAQ）</h2>
          <p class="section-desc">针对机场推荐、VPN 节点与性价比选购的高频疑问解答</p>
        </div>
      </div>
      <div class="faq-list">
        <details class="faq-item" open>
          <summary>机场和传统 VPN 有什么区别？普通用户该选哪一种？</summary>
          <p>传统商业 VPN 采用全局加密隧道，适合隐私合规场景；机场基于 Clash/Shadowrocket 等规则分流客户端，国内网站直连、海外服务走代理，在访问速度、流媒体与 AI 灵活性上更符合中文用户日常习惯。</p>
        </details>
        <details class="faq-item">
          <summary>为什么你们不直接给所有机场标上“1000Mbps 实测跑分”？</summary>
          <p>根据本站编辑政策，未在本站可控测试环境下完成连续采样的数据一律不得虚构。当前数据库中标为“公开资料整理”的条目仅展示可核验的套餐、协议与线路定位，待实际测试完成后才会更新为“已完成实测”。</p>
        </details>
        <details class="faq-item">
          <summary>性价比机场真的越便宜越好吗？</summary>
          <p>不是。低于带宽成本的“年付几元无限流量”通常属于公网直连或严重超卖，晚高峰易卡顿甚至断联。建议结合每 GB 真实单价与线路架构（中转/IEPL 专线）综合判断，并始终先月付试用。</p>
        </details>
      </div>
    </div>
  </section>`;

  return renderPage(
    {
      title: "机场推荐与 VPN 节点选购指南（2026）：性价比机场与梯子对比评测 - VPNDOG",
      description:
        "VPNDOG 提供基于公开资料核验的机场推荐、VPN 节点线路解析、性价比机场每 GB 排行榜、横向对比工具及 Windows/iOS/Android/macOS 客户端使用教程。",
      canonicalPath: "/",
      depth,
      activeNav: "home",
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "Organization",
          name: SITE_NAME,
          url: `${SITE_DOMAIN}/`
        },
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: `${SITE_NAME} 中文机场资讯与评测`,
          url: `${SITE_DOMAIN}/`
        }
      ]
    },
    body
  );
}

export function buildRecommendPage(
  slug: "budget" | "premium" | "beginner" | "stable" | "ai" | "streaming",
  config: {
    title: string;
    seoTitle: string;
    description: string;
    h1: string;
    intro: string;
    criteria: string[];
  }
): string {
  const depth = 2;
  const prefix = rootPrefix(depth);
  const matched = AIRPORTS.filter((a) => a.categories.includes(slug));

  const body = `
  <section class="section">
    <div class="container">
      <h1>${esc(config.h1)}</h1>
      <p class="hero-lead">${esc(config.intro)}</p>
      <div class="callout">
        <div class="callout-title">本专题筛选标准</div>
        <ul>${config.criteria.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
      </div>
      <h2>符合条件的收录机场（${matched.length} 家）</h2>
      <div class="grid grid-2">
        ${matched.map((a) => renderAirportCard(a, depth)).join("")}
      </div>
      <div style="margin-top:2rem;">
        <a class="btn btn-primary" href="${prefix}ranking/overall/index.html">查看机场综合排行榜</a>
        <a class="btn btn-secondary" href="${prefix}compare/index.html">进入横向对比工具</a>
      </div>
    </div>
  </section>`;

  return renderPage(
    {
      title: config.seoTitle,
      description: config.description,
      canonicalPath: `/recommend/${slug}/`,
      depth,
      activeNav: "recommend",
      breadcrumbs: [
        { label: "首页", href: "index.html" },
        { label: "机场推荐", href: "recommend/budget/index.html" },
        { label: config.title }
      ],
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: config.h1,
          itemListElement: matched.map((a, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: a.name,
            url: `${SITE_DOMAIN}/airport/${a.slug}/`
          }))
        }
      ]
    },
    body
  );
}

export function buildRankingPage(type: "overall" | "value" | "budget" | "stable"): string {
  const depth = 2;
  const prefix = rootPrefix(depth);

  const configs = {
    overall: {
      title: "机场综合排行榜",
      seoTitle: "机场综合排行榜：基于公开核验维度的机场服务对比 - VPNDOG",
      desc: "基于线路架构、月付门槛、协议兼容性与公开信息完整度整理的机场综合排行榜，不虚构未测试的速度跑分。",
      h1: "机场综合排行榜（透明评分规则与公开资料核验）",
      quick: "综合榜优先考虑采用 IEPL/IPLC 专线架构、支持月付试错、不限或宽松设备并发且计费倍率清晰的服务；所有条目均标注当前核验状态。",
      rule: "评分规则公开：由于本站尚未发布独立晚高峰测速采样，本榜不使用测速数值参与加权，而是按（1）线路架构层级、（2）月付起步试错成本、（3）1.0x 倍率透明度、（4）多平台客户端兼容性进行客观排序。",
      list: [...AIRPORTS]
    },
    value: {
      title: "性价比排行榜",
      seoTitle: "性价比机场排行榜：按每 GB 真实成本与倍率折算排序 - VPNDOG",
      desc: "自动按月付套餐价格 ÷ 实际可用流量（已折算倍率）计算每 GB 单价，明确区分月付、年付与一次性流量包。",
      h1: "性价比机场排行榜：每 GB 单价与流量倍率透明折算",
      quick: "月付每 GB 成本最低的专线级参考为微风网络 Breezenet（¥8/200GB ≈ ¥0.04/GB）与飞猫云（折算约 ¥7/150GB ≈ ¥0.047/GB），低预算备用可选飞V（¥4.9/100GB ≈ ¥0.049/GB）。",
      rule: "计算规则：每 GB 单价 = 月付套餐价格 ÷（月度可用流量 ÷ 倍率）。年付折算、一次性不限时流量包及“未核实套餐”均在备注中明确区分。",
      list: [...AIRPORTS].sort((a, b) => (getBestMonthlyPerGb(a) ?? 999) - (getBestMonthlyPerGb(b) ?? 999))
    },
    budget: {
      title: "低预算排行榜",
      seoTitle: "低预算机场排行榜：入门月付套餐价格与流量上限对比 - VPNDOG",
      desc: "按入门套餐起步价由低到高排列，帮助预算有限或需要备用梯子的用户快速对比入门门槛。",
      h1: "低预算机场排行榜：入门套餐与流量配额核验对比",
      quick: "¥4.9–¥20/月区间即可买到 60GB–200GB 的入门套餐。极低门槛可选飞V（¥4.9/月）、飞猫云（折算约 ¥7/月起）或微风网络 Breezenet（¥8/月起）。",
      rule: "排序依据：依据公开资料中的“入门起步价”由低到高排列，含年付折算口径的条目已在备注中说明。",
      list: [...AIRPORTS].sort((a, b) => (a.startingPrice ?? 999) - (b.startingPrice ?? 999))
    },
    stable: {
      title: "稳定性排行榜",
      seoTitle: "稳定性机场排行榜：线路架构、多入口冗余与核验状态 - VPNDOG",
      desc: "围绕 IPLC/IEPL 纯专线架构与客户端协议稳定性维度整理机场稳定性参考。",
      h1: "稳定性机场排行榜：基于线路冗余与公开核验维度的对比",
      quick: "从网络架构原理看，采用 IEPL/IPLC 纯专线架构（如隐形人、闪跃 FlashLeap、灵猫、微风网络、跨界、无忧等）在晚高峰的抗拥堵能力通常优于普通优化线路。但具体实时可用率仍标注为“尚未实测”。",
      rule: "排序依据：依据公开线路架构（IEPL/IPLC 纯专线 > 全专线/混合专线 > 优化中转 > 普通优化线路）整理，严禁将官方宣传直接等同于本站实测结果。",
      list: [...AIRPORTS].sort((a, b) => {
        const score = (x: Airport) => (x.lineType.includes("专线") || x.lineType.includes("IPLC") ? (x.categories.includes("stable") ? 1 : 2) : 3);
        return score(a) - score(b);
      })
    }
  };

  const c = configs[type];
  const body = `
  <section class="section">
    <div class="container">
      <h1>${esc(c.h1)}</h1>
      <p class="hero-lead">${esc(c.quick)}</p>
      <div class="callout">
        <div class="callout-title">排名依据与透明声明</div>
        <p style="margin-bottom:0;">${esc(c.rule)}</p>
      </div>

      <h2>榜单对比总表</h2>
      ${renderRankingTable(c.list, depth, true)}

      <h2>上榜品牌简介与适合人群</h2>
      <div class="grid grid-2">
        ${c.list.map((a) => renderAirportCard(a, depth)).join("")}
      </div>

      <div class="callout callout-warn" style="margin-top:2rem;">
        <div class="callout-title">更新与数据来源说明</div>
        <p style="margin-bottom:0;">最后核验更新：${TODAY} · 数据来源于各品牌公开资料及社区历史归档整理。若发现套餐价格变动，欢迎通过<a href="${prefix}contact/index.html">联系页面</a>反馈。</p>
      </div>
    </div>
  </section>`;

  return renderPage(
    {
      title: c.seoTitle,
      description: c.desc,
      canonicalPath: `/ranking/${type}/`,
      depth,
      activeNav: "ranking",
      breadcrumbs: [
        { label: "首页", href: "index.html" },
        { label: "机场排行", href: "ranking/overall/index.html" },
        { label: c.title }
      ],
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: c.h1,
          itemListElement: c.list.map((a, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: a.name,
            url: `${SITE_DOMAIN}/review/${a.slug}/`
          }))
        }
      ]
    },
    body
  );
}

export function buildAirportProfilePage(a: Airport): string {
  const depth = 2;
  const prefix = rootPrefix(depth);
  const perGb = getBestMonthlyPerGb(a);
  const priceLabel = typeof a.startingPrice === "number" ? `${a.currency || "¥"}${a.startingPrice}/月起` : "尚未核实";
  const trafficLabel = a.plans[0] ? `${a.plans[0].monthlyGb}GB/月` : "尚未核实";
  const perGbLabel = perGb !== null ? `约¥${perGb.toFixed(2)}/GB` : "尚未核实";
  const shortName = a.name.split("（")[0].split(" ")[0];

  const plansRows = a.plans
    .map(
      (p) => `
    <tr>
      <td><strong>${esc(p.name)}</strong></td>
      <td>${esc(p.currency)}${p.price}</td>
      <td>${esc(p.billingCycle)}</td>
      <td>${esc(p.trafficText)}</td>
      <td>${p.multiplier}x</td>
      <td>${p.verified ? "已核对公开信息" : "尚未核实"}</td>
    </tr>`
    )
    .join("");

  const body = `
  <section class="section">
    <div class="container">
      <div class="card-meta">
        <span class="tag tag-blue">${esc(a.lineType)}</span>
        <span class="tag tag-warn">${esc(getStatusLabel(a.testStatus))}</span>
        <span class="tag">最后核验：${esc(a.lastVerified || TODAY)}</span>
      </div>
      <h1>${esc(a.name)} 机场怎么样？套餐价格、流量配额、节点与测速信息档案</h1>
      <p class="hero-lead">${esc(a.description)}</p>

      <div class="kv-list" style="margin-bottom:1.5rem;">
        <div class="kv-item"><span>起步价格</span><strong>${esc(priceLabel)}</strong></div>
        <div class="kv-item"><span>入门流量</span><strong>${esc(trafficLabel)}</strong></div>
        <div class="kv-item"><span>每 GB 成本</span><strong>${esc(perGbLabel)}</strong></div>
        <div class="kv-item"><span>线路架构</span><strong>${esc(a.lineType)}</strong></div>
      </div>

      <h2>一、套餐价格与每 GB 流量核算</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>套餐名称</th><th>参考价格</th><th>计费周期</th><th>标称流量</th><th>倍率</th><th>核验状态</th></tr>
          </thead>
          <tbody>${plansRows}</tbody>
        </table>
      </div>
      <p>按公开月付档位折算，最优每 GB 单价为 <strong>${esc(perGbLabel)}</strong>（计费倍率默认按 1.0x 参考，下单请以官网实时页面为准）。</p>

      <h2>二、节点地区、协议与设备限制</h2>
      <div class="grid grid-2">
        <div class="card">
          <h3>节点与协议支持</h3>
          <ul>
            <li><strong>节点地区：</strong>${esc(a.regions.join("、"))}</li>
            <li><strong>支持协议：</strong>${esc(a.protocols.join(" / "))}</li>
            <li><strong>设备限制：</strong>${esc(a.deviceLimit || "尚未核实")}</li>
          </ul>
        </div>
        <div class="card">
          <h3>AI 与流媒体解锁（公开资料）</h3>
          <ul>
            <li><strong>AI 服务：</strong>${esc((a.aiSupport || ["尚未核实"]).join("、"))}</li>
            <li><strong>流媒体：</strong>${esc((a.streamingSupport || ["尚未核实"]).join("、"))}</li>
            <li><strong>适合人群：</strong>${esc(a.suitableFor.join("、"))}</li>
          </ul>
        </div>
      </div>

      <h2>三、节点测速与晚高峰连通性核验状态</h2>
      <div class="callout callout-warn">
        <div class="callout-title">测速与实测透明度声明</div>
        <p style="margin-bottom:0;"><strong>当前状态：${esc(getStatusLabel(a.testStatus))}。</strong>${esc(a.stabilityNote)} 本站暂未公布针对 ${esc(a.name)} 的可控环境连续晚高峰（20:00–23:00）测速跑分与丢包率采样，绝不虚构带宽数值。建议优先选择月付档位，结合本地电信/联通/移动宽带实际测试 YouTube 4K 起播与网页响应后再决定长期续费。</p>
      </div>

      <div style="margin-top:1.5rem;display:flex;flex-wrap:wrap;gap:0.75rem;">
        ${a.affiliateUrl ? `<a class="btn btn-primary" href="${esc(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow sponsored">前往 ${esc(a.name)} 官网</a>` : ""}
        <a class="btn btn-secondary" href="${prefix}review/${esc(a.slug)}/index.html">阅读完整独立评测</a>
        <a class="btn btn-secondary" href="${prefix}compare/index.html">加入横向对比工具</a>
      </div>
    </div>
  </section>`;

  return renderPage(
    {
      title: `${a.name}机场怎么样？${priceLabel}·${trafficLabel}套餐价格、节点与测速信息 - VPNDOG`,
      description: `${a.name}（${shortName}）机场全面参数档案：起步价${priceLabel}，包含${trafficLabel}月度流量（${perGbLabel}），采用${a.lineType}。查看完整套餐价格表、节点地区、协议支持及测速核验说明。`,
      keywords: `${a.name},${shortName}机场,${shortName}怎么样,${shortName}套餐价格,${shortName}流量,${shortName}测速,${a.lineType}`,
      canonicalPath: `/airport/${a.slug}/`,
      depth,
      activeNav: "review",
      breadcrumbs: [
        { label: "首页", href: "index.html" },
        { label: "机场资料", href: "ranking/overall/index.html" },
        { label: a.name }
      ]
    },
    body
  );
}

export function buildReviewPage(a: Airport): string {
  const depth = 2;
  const prefix = rootPrefix(depth);
  const perGb = getBestMonthlyPerGb(a);
  const priceLabel = typeof a.startingPrice === "number" ? `${a.currency || "¥"}${a.startingPrice}/月起` : "尚未核实";
  const trafficLabel = a.plans[0] ? `${a.plans[0].monthlyGb}GB/月` : "尚未核实";
  const perGbLabel = perGb !== null ? `约¥${perGb.toFixed(2)}/GB` : "尚未核实";
  const shortName = a.name.split("（")[0].split(" ")[0];
  const others = AIRPORTS.filter((x) => x.id !== a.id).slice(0, 3);

  const plansRows = a.plans
    .map(
      (p) => `
    <tr>
      <td>${esc(p.name)}</td>
      <td>${esc(p.currency)}${p.price}</td>
      <td>${esc(p.trafficText)}</td>
      <td>${p.multiplier}x</td>
      <td>${p.verified ? "公开资料" : "尚未核实"}</td>
    </tr>`
    )
    .join("");

  const body = `
  <div class="page-shell">
    <div class="container article-layout">
      <article class="article-main">
        <div class="article-meta">
          <span>状态：<strong>${esc(getStatusLabel(a.testStatus))}</strong></span>
          <span>最后核验日期：${esc(a.lastVerified || TODAY)}</span>
          <span>线路类型：${esc(a.lineType)}</span>
        </div>

        <h1>${esc(a.name)}如何？2026 套餐价格、流量、节点架构与测速核验评测</h1>

        <div class="callout">
          <div class="callout-title">核心评测结论</div>
          <p style="margin-bottom:0;">${esc(a.description)} <strong>核验说明：</strong>本文综合公开资费、线路定位与客户端生态进行客观拆解，起步价 <strong>${esc(priceLabel)}</strong>（入门 ${esc(trafficLabel)}，折算 <strong>${esc(perGbLabel)}</strong>）；本站尚未发布独立晚高峰测速采样，所有未核实维度均已明确标注。</p>
        </div>

        <h2>一、基础定位与资料分级说明</h2>
        <ul>
          <li><strong>官方公开资料：</strong>品牌线路定位（${esc(a.lineType)}）、入门套餐价格（${esc(priceLabel)}）与基础流量配额（${esc(trafficLabel)}）。</li>
          <li><strong>编辑整理资料：</strong>每 GB 单价折算（${esc(perGbLabel)}）及适用场景匹配。</li>
          <li><strong>节点测速结果：</strong>尚未完成（本站坚持不把第三方宣传截图或官方标称带宽当作独立实测结果）。</li>
          <li><strong>尚未核实维度：</strong>晚高峰 20:00–23:00 实时峰值速率、丢包率、全年可用率及并发设备数上限。</li>
        </ul>

        <h2>二、套餐价格与流量配额详情</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>套餐</th><th>价格</th><th>流量配额</th><th>倍率</th><th>来源性质</th></tr></thead>
            <tbody>${plansRows}</tbody>
          </table>
        </div>

        <h2>三、节点线路、测速与晚高峰稳定性解析</h2>
        <p><strong>线路架构：</strong>${esc(a.lineType)}。${esc(a.stabilityNote)}</p>
        <p><strong>覆盖地区：</strong>${esc(a.regions.join("、"))}。</p>
        <p><strong>测速与选线建议：</strong>由于不同城市电信、联通、移动宽带的国际出口路由存在差异，导入订阅后建议在晚间 20:00–23:00 高峰期对香港、日本、新加坡或美西节点进行实际连通性测试，观察 YouTube 4K 缓冲速度与网页首屏延迟。</p>

        <h2>四、客户端支持与协议兼容</h2>
        <p><strong>支持协议：</strong>${esc(a.protocols.join(" / "))}。<strong>设备限制：</strong>${esc(a.deviceLimit || "尚未核实")}。主流平台（Clash Verge Rev、Shadowrocket、v2rayNG、sing-box）配置步骤可查阅 <a href="${prefix}guides/index.html">全平台使用教程中心</a>。</p>

        <h2>五、AI 工具与流媒体解锁支持</h2>
        <ul>
          <li><strong>AI 服务支持：</strong>${esc((a.aiSupport || ["尚未核实"]).join("、"))}</li>
          <li><strong>流媒体支持：</strong>${esc((a.streamingSupport || ["尚未核实"]).join("、"))}</li>
        </ul>

        <h2>六、核心优势分析</h2>
        <ul>${a.advantages.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>

        <h2>七、局限性与购前注意事项</h2>
        <ul>${a.disadvantages.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <p>无论品牌口碑如何，首次下单均建议优先选择<strong>月付</strong>，先在个人宽带与移动网络下验证连通性；同时妥善保管订阅链接，切勿公开分享。</p>

        <h2>八、适合人群</h2>
        <ul>${a.suitableFor.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>

        <h2>九、常见问题（FAQ）</h2>
        <div class="faq-list">
          <details class="faq-item">
            <summary>${esc(a.name)} 的测速数据为什么标为“尚未实测”？</summary>
            <p>本站遵循严格的内容核验政策：未经本站可控环境连续采样的速度与丢包数据一律不予虚构，确保读者看到的每一项参数都真实可溯源。</p>
          </details>
          <details class="faq-item">
            <summary>${esc(a.name)} 适合首次直接购买长周期年付吗？</summary>
            <p>不建议首次直接购买长周期年付。建议先用小额月付体验 2–4 周，确认晚高峰稳定性与解锁情况符合预期后再决定续费周期。</p>
          </details>
        </div>

        <h2>十、同类机场横向比较与数据来源</h2>
        <p>你可以将 ${esc(a.name)} 与 ${others.map((o) => `<a href="${prefix}review/${esc(o.slug)}/index.html">${esc(o.name)}</a>`).join("、")} 一并加入 <a href="${prefix}compare/index.html">机场横向对比工具</a> 进行多维度对照。</p>
        <p><strong>数据来源：</strong>${esc(a.sources.join("；"))} · <strong>最后核验日期：</strong>${esc(a.lastVerified || TODAY)}</p>
      </article>

      <aside class="sidebar">
        <div class="sidebar-box">
          <h3>快速操作</h3>
          <ul class="sidebar-list">
            ${a.affiliateUrl ? `<li><a href="${esc(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow sponsored"><strong>前往 ${esc(a.name)} 官网 →</strong></a></li>` : ""}
            <li><a href="${prefix}airport/${esc(a.slug)}/index.html">查看精简参数档案</a></li>
            <li><a href="${prefix}compare/index.html">前往横向对比工具</a></li>
            <li><a href="${prefix}ranking/value/index.html">查看性价比每 GB 排行</a></li>
          </ul>
        </div>
        <div class="sidebar-box">
          <h3>其他品牌评测</h3>
          <ul class="sidebar-list">
            ${others.map((o) => `<li><a href="${prefix}review/${esc(o.slug)}/index.html">${esc(o.name)}</a></li>`).join("")}
          </ul>
        </div>
      </aside>
    </div>
  </div>`;

  return renderPage(
    {
      title: `${a.name}如何？套餐价格(${priceLabel})、${trafficLabel}流量、节点与测速核验评测 - VPNDOG`,
      description: `${a.name}（${shortName}）机场深度评测：起步价${priceLabel}含${trafficLabel}流量（${perGbLabel}），${a.lineType}。全面解析套餐性价比、节点地区、协议支持、测速核验状态与优缺点。`,
      keywords: `${shortName}如何,${shortName}怎么样,${a.name}评测,${shortName}套餐价格,${shortName}流量,${shortName}节点测速,${a.lineType}`,
      canonicalPath: `/review/${a.slug}/`,
      depth,
      ogType: "article",
      activeNav: "review",
      breadcrumbs: [
        { label: "首页", href: "index.html" },
        { label: "机场评测", href: "ranking/overall/index.html" },
        { label: a.name }
      ],
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: `${a.name}如何？2026 套餐价格、流量、节点架构与测速核验评测`,
          datePublished: TODAY,
          dateModified: a.lastVerified || TODAY,
          publisher: { "@type": "Organization", name: SITE_NAME }
        }
      ]
    },
    body
  );
}

export function buildComparePage(): string {
  const depth = 1;
  const body = `
  <section class="section">
    <div class="container">
      <h1>机场横向对比工具：支持 2–4 家品牌参数并排对照</h1>
      <p class="hero-lead">所有参数均直接读取自本站统一机场数据库，支持动态添加或移除候选品牌，移动端表格支持左右滑动查看。</p>
      <div id="compare-app">
        <div class="empty-state">正在加载机场数据库…</div>
      </div>
    </div>
  </section>`;

  return renderPage(
    {
      title: "机场横向对比工具：价格、每 GB 成本、节点与协议多维对比 - VPNDOG",
      description: "在线对比 2–4 家机场服务的起步价格、套餐流量、月付每 GB 成本、节点地区、协议、设备限制及 AI/流媒体支持。",
      canonicalPath: "/compare/",
      depth,
      activeNav: "compare",
      extraScripts: ["js/airports-data.js"],
      breadcrumbs: [
        { label: "首页", href: "index.html" },
        { label: "机场对比" }
      ]
    },
    body
  );
}

export function buildArticlePage(art: ArticleEntry): string {
  const depth = 2;
  const prefix = rootPrefix(depth);
  const navMap = { blog: "blog", guides: "guides", glossary: "blog" };
  const sectionLabel = { blog: "博客文章", guides: "使用教程", glossary: "知识百科" }[art.section];

  const body = `
  <div class="page-shell">
    <div class="container article-layout">
      <article class="article-main">
        <div class="article-meta">
          <span>分类：<strong>${esc(art.categoryLabel)}</strong></span>
          <span>发布日期：${esc(art.publishedAt)}</span>
          <span>更新日期：${esc(art.updatedAt)}</span>
        </div>
        <h1>${esc(art.h1)}</h1>
        <div class="callout">
          <div class="callout-title">核心结论</div>
          <p style="margin-bottom:0;">${esc(art.quickAnswer)}</p>
        </div>

        ${art.bodyHtml(prefix)}

        <div class="callout callout-warn" style="margin-top:2rem;">
          <div class="callout-title">相关延伸阅读</div>
          <ul style="margin-bottom:0;">
            ${art.relatedLinks.map((l) => `<li><a href="${prefix}${l.href}">${esc(l.label)}</a></li>`).join("")}
          </ul>
        </div>
      </article>

      <aside class="sidebar">
        <div class="sidebar-box">
          <h3>文章目录</h3>
          <ul class="sidebar-list">
            ${art.toc.map((t) => `<li><a href="#${esc(t.id)}">${esc(t.label)}</a></li>`).join("")}
          </ul>
        </div>
        <div class="sidebar-box">
          <h3>推荐专题入口</h3>
          <ul class="sidebar-list">
            <li><a href="${prefix}ranking/overall/index.html">机场综合排行榜</a></li>
            <li><a href="${prefix}ranking/value/index.html">性价比每 GB 排行榜</a></li>
            <li><a href="${prefix}compare/index.html">机场横向对比工具</a></li>
          </ul>
        </div>
      </aside>
    </div>
  </div>`;

  return renderPage(
    {
      title: art.seoTitle,
      description: art.description,
      canonicalPath: `/${art.section}/${art.slug}/`,
      depth,
      ogType: "article",
      activeNav: navMap[art.section],
      breadcrumbs: [
        { label: "首页", href: "index.html" },
        { label: sectionLabel, href: `${art.section}/${art.slug}/index.html` },
        { label: art.title }
      ],
      schemas: [
        {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: art.h1,
          description: art.description,
          datePublished: art.publishedAt,
          dateModified: art.updatedAt,
          publisher: { "@type": "Organization", name: SITE_NAME }
        }
      ]
    },
    body
  );
}

export function buildTrustPage(
  slug: "about" | "contact" | "editorial-policy" | "privacy-policy" | "disclaimer",
  title: string,
  seoTitle: string,
  description: string,
  h1: string,
  contentHtml: string
): string {
  const depth = 1;
  const body = `
  <section class="section">
    <div class="container">
      <div class="article-main" style="margin:0 auto;">
        <h1>${esc(h1)}</h1>
        ${contentHtml}
      </div>
    </div>
  </section>`;

  return renderPage(
    {
      title: seoTitle,
      description,
      canonicalPath: `/${slug}/`,
      depth,
      breadcrumbs: [
        { label: "首页", href: "index.html" },
        { label: title }
      ]
    },
    body
  );
}

export function buildSectionHubPage(section: "blog" | "guides"): string {
  const depth = 1;
  const prefix = rootPrefix(depth);
  const items = ARTICLES.filter((a) => a.section === section);
  const isBlog = section === "blog";
  const title = isBlog ? "博客文章专栏" : "客户端使用教程中心";
  const seoTitle = isBlog
    ? `博客文章专栏（${items.length} 篇）：机场节点、协议原理与品牌对比 - VPNDOG`
    : `客户端使用教程中心（${items.length} 篇）：全平台订阅配置与排障 - VPNDOG`;
  const desc = isBlog
    ? `汇总 VPNDOG 全部 ${items.length} 篇中文机场选购指南、地区节点解析、协议安全与品牌对比文章。`
    : `汇总 VPNDOG 全部 ${items.length} 篇 Windows、macOS、iOS、Android、Linux 与软路由教程。`;
  const h1 = isBlog ? `博客文章专栏（共 ${items.length} 篇）` : `客户端使用教程中心（共 ${items.length} 篇）`;

  const body = `
  <section class="section">
    <div class="container">
      <h1>${esc(h1)}</h1>
      <p class="hero-lead">${esc(desc)}</p>
      <div class="grid grid-3">
        ${items
          .map(
            (item) => `
          <article class="card">
            <div class="card-meta">
              <span class="tag tag-blue">${esc(item.categoryLabel)}</span>
              <span class="tag">${esc(item.updatedAt)}</span>
            </div>
            <h2 class="card-title" style="margin-top:0;"><a href="${prefix}${section}/${esc(item.slug)}/index.html">${esc(item.title)}</a></h2>
            <p>${esc(item.quickAnswer.slice(0, 82))}…</p>
            <div class="card-footer">
              <a href="${prefix}${section}/${esc(item.slug)}/index.html">阅读全文 →</a>
            </div>
          </article>`
          )
          .join("")}
      </div>
    </div>
  </section>`;

  return renderPage(
    {
      title: seoTitle,
      description: desc,
      canonicalPath: `/${section}/`,
      depth,
      activeNav: section,
      breadcrumbs: [
        { label: "首页", href: "index.html" },
        { label: title }
      ]
    },
    body
  );
}

export function build404Page(): string {
  const depth = 0;
  const prefix = rootPrefix(depth);
  const body = `
  <section class="section">
    <div class="container" style="text-align:center;padding:3rem 1rem;">
      <h1>404：页面未找到</h1>
      <p class="hero-lead" style="margin:0 auto 1.5rem;">你访问的页面可能已移动或不存在。请返回首页或使用站内导航继续浏览。</p>
      <a class="btn btn-primary" href="${prefix}index.html">返回 VPNDOG 首页</a>
    </div>
  </section>`;

  return renderPage(
    {
      title: "页面未找到 (404) - VPNDOG",
      description: "请求的页面不存在，请返回 VPNDOG 首页查看机场推荐、排行榜与使用教程。",
      canonicalPath: "/404.html",
      depth,
      robots: "noindex, nofollow"
    },
    body
  );
}
