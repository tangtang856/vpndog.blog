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
  <article class="card" data-cats="${esc(a.categories.join(","))}">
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

  const categories = [
    { slug: "budget", title: "低预算性价比", desc: "按每 GB 成本与月付低门槛筛选，适合控制预算与备选。" },
    { slug: "premium", title: "高端 IEPL 专线", desc: "聚焦 IPLC/IEPL 内网专线架构，适合追求低延迟的用户。" },
    { slug: "beginner", title: "新手入门推荐", desc: "支持标准 Clash/Shadowrocket 一键导入，上手简单。" },
    { slug: "stable", title: "稳定优先推荐", desc: "关注多入口冗余、长期运营记录与抗高峰波动能力。" },
    { slug: "ai", title: "AI 服务专用", desc: "面向 ChatGPT、Claude、Gemini 等服务的地区与 IP 要点。" },
    { slug: "streaming", title: "流媒体解锁", desc: "梳理 Netflix、YouTube 4K 与 Disney+ 节点支持情况。" }
  ];

  const guides = ARTICLES.filter((a) => a.section === "guides").slice(0, 6);
  const glossary = ARTICLES.filter((a) => a.section === "glossary");
  const blogs = ARTICLES.filter((a) => a.section === "blog").slice(0, 8);

  const body = `
  <!-- Split Editorial Hero + Top 5 Quick Picks -->
  <section class="hero-editorial">
    <div class="container hero-split">
      <div>
        <span class="hero-kicker">2026 公开资料核验 · 14 家机场收录</span>
        <h1>机场推荐与 VPN 节点实用指南：如何挑选稳定、高性价比的机场服务</h1>
        <p class="hero-lead">
          VPNDOG 采用透明资料核验体系，集中整理 14 家主流机场的起步资费、月度流量、每 GB 单价折算与线路架构，配套 100 篇选购指南与 30 篇全平台教程。绝不虚构未测速的跑分与虚假评价。
        </p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="${prefix}ranking/overall/index.html">查看 14 家综合排行榜</a>
          <a class="btn btn-secondary" href="${prefix}ranking/value/index.html">每 GB 性价比榜单</a>
          <a class="btn btn-secondary" href="${prefix}compare/index.html">在线横向对比</a>
        </div>
        <p class="hero-note">核验提示：当前所有收录品牌均基于公开资料整理（<code>official-data</code>），建议首次下单统一选择月付试用。</p>
      </div>

      <aside class="node-map-panel" aria-label="全球机场节点分布地图">
        <div class="node-map-header">
          <h2>全球热门机场节点分布</h2>
          <span>点击国家查看节点特性</span>
        </div>
        <svg class="map-svg" viewBox="0 0 600 290" role="img" aria-label="世界节点分布示意图：日本、美国、新加坡、台湾、香港、欧洲">
          <!-- Stylized World Continents -->
          <path class="map-land" d="M45,55 L145,42 L185,78 L165,125 L120,145 L95,128 L65,110 Z" />
          <path class="map-land" d="M135,152 L175,165 L195,210 L170,262 L145,255 L132,200 Z" />
          <path class="map-land" d="M262,55 L330,48 L345,88 L295,102 L265,90 Z" />
          <path class="map-land" d="M270,112 L338,112 L355,158 L330,222 L292,215 L268,155 Z" />
          <path class="map-land" d="M342,45 L515,42 L538,88 L495,148 L435,158 L385,145 L348,108 Z" />
          <path class="map-land" d="M475,192 L542,190 L552,235 L505,248 L472,225 Z" />

          <!-- Backbone Route Arcs -->
          <path class="map-arc" d="M460,132 Q485,112 512,102" />
          <path class="map-arc" d="M460,132 Q450,152 444,174" />
          <path class="map-arc" d="M512,102 Q340,40 120,106" />
          <path class="map-arc" d="M460,132 Q380,82 292,74" />

          <!-- Node Pins -->
          <g class="node-pin active" data-node="jp">
            <circle class="ring" cx="512" cy="102" r="10" />
            <circle class="dot" cx="512" cy="102" r="4.5" />
            <text x="521" y="105">日本</text>
          </g>
          <g class="node-pin" data-node="us">
            <circle class="ring" cx="118" cy="106" r="10" />
            <circle class="dot" cx="118" cy="106" r="4.5" />
            <text x="82" y="109">美国</text>
          </g>
          <g class="node-pin" data-node="sg">
            <circle class="ring" cx="444" cy="174" r="10" />
            <circle class="dot" cx="444" cy="174" r="4.5" />
            <text x="396" y="178">新加坡</text>
          </g>
          <g class="node-pin" data-node="tw">
            <circle class="ring" cx="486" cy="128" r="9" />
            <circle class="dot" cx="486" cy="128" r="4" />
            <text x="495" y="131">台湾</text>
          </g>
          <g class="node-pin" data-node="hk">
            <circle class="ring" cx="462" cy="132" r="9" />
            <circle class="dot" cx="462" cy="132" r="4" />
            <text x="430" y="135">香港</text>
          </g>
          <g class="node-pin" data-node="eu">
            <circle class="ring" cx="292" cy="74" r="9" />
            <circle class="dot" cx="292" cy="74" r="4" />
            <text x="302" y="77">欧洲</text>
          </g>
        </svg>

        <div class="node-pills" id="node-pills">
          <button type="button" class="node-pill active" data-node="jp">日本 JP</button>
          <button type="button" class="node-pill" data-node="us">美国 US</button>
          <button type="button" class="node-pill" data-node="sg">新加坡 SG</button>
          <button type="button" class="node-pill" data-node="tw">台湾 TW</button>
          <button type="button" class="node-pill" data-node="hk">香港 HK</button>
          <button type="button" class="node-pill" data-node="eu">欧洲 EU</button>
        </div>

        <div class="node-detail-bar" id="node-detail-bar">
          <span><strong>日本节点：</strong>低延迟且兼顾 ChatGPT / Claude 与日区流媒体，综合实用度极高。</span>
          <a href="${prefix}blog/japan-node-selection-guide/index.html">节点解析 →</a>
        </div>
      </aside>
    </div>
  </section>

  <!-- Quick Answer Strip -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <h2>快速决策结论</h2>
        <span class="section-desc">4 条核心原则，避免买前踩坑</span>
      </div>
      <div class="qa-strip">
        <div class="qa-cell">
          <h3>1. 新手如何选第一家？</h3>
          <p>优先选月付 ¥8–¥20、支持标准 Clash/Shadowrocket 订阅的入门专线，先试错再续费。</p>
        </div>
        <div class="qa-cell">
          <h3>2. 最关键的技术指标？</h3>
          <p>看<strong>线路架构</strong>（IEPL/IPLC 专线晚高峰优于公网直连）与日/新/美节点覆盖。</p>
        </div>
        <div class="qa-cell">
          <h3>3. 怎么算真实性价比？</h3>
          <p>按 <code>月付价格 ÷（流量 ÷ 倍率）</code> 计算每 GB 单价，警惕高倍率缩水。</p>
        </div>
        <div class="qa-cell">
          <h3>4. 下单前必查什么？</h3>
          <p>核对客户端兼容性、设备并发限制及 AI/流媒体地区支持，详见<a href="${prefix}blog/airport-buying-checklist/index.html">购前清单</a>。</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Filterable Brand Directory -->
  <section class="section section-alt">
    <div class="container">
      <div class="section-header">
        <div>
          <h2>收录品牌筛选目录（14 家）</h2>
          <p class="section-desc">点击上方标签按使用场景即时筛选，统一读取自机场数据库</p>
        </div>
        <a href="${prefix}compare/index.html">并排对比 2–4 家 →</a>
      </div>
      <div id="brand-filter-bar" class="filter-bar" role="group" aria-label="按类别筛选机场">
        <button type="button" class="filter-pill active" data-filter="all">全部 (${AIRPORTS.length})</button>
        <button type="button" class="filter-pill" data-filter="budget">低预算 / 性价比</button>
        <button type="button" class="filter-pill" data-filter="premium">高端专线</button>
        <button type="button" class="filter-pill" data-filter="beginner">新手入门</button>
        <button type="button" class="filter-pill" data-filter="stable">稳定优先</button>
        <button type="button" class="filter-pill" data-filter="ai">AI 服务</button>
        <button type="button" class="filter-pill" data-filter="streaming">流媒体解锁</button>
      </div>
      <div id="brand-directory-grid" class="grid grid-3">
        ${AIRPORTS.map((a) => renderAirportCard(a, depth)).join("")}
      </div>
    </div>
  </section>

  <!-- Overall Ranking Table -->
  <section class="section">
    <div class="container">
      <div class="section-header">
        <div>
          <h2>机场综合排行榜（1–14 完整对照表）</h2>
          <p class="section-desc">含起步价、月度流量、每 GB 折算与官网直达入口</p>
        </div>
        <a href="${prefix}ranking/overall/index.html">查看评分规则 →</a>
      </div>
      ${renderRankingTable(AIRPORTS, depth, true)}
    </div>
  </section>

  <!-- Bento Grid for 6 Scenarios -->
  <section class="section section-alt">
    <div class="container">
      <div class="section-header">
        <h2>按场景直达专题</h2>
        <a href="${prefix}compare/index.html">进入横向对比工具 →</a>
      </div>
      <div class="bento-grid">
        ${categories
          .map(
            (c) => `
          <div class="bento-item">
            <div>
              <h3><a href="${prefix}recommend/${c.slug}/index.html">${esc(c.title)}</a></h3>
              <p>${esc(c.desc)}</p>
            </div>
            <a href="${prefix}recommend/${c.slug}/index.html" style="font-size:0.85rem;font-weight:600;">进入专题 →</a>
          </div>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- Magazine Split: Tutorials + Glossary | Latest Blog Articles -->
  <section class="section">
    <div class="container magazine-split">
      <div>
        <div class="section-header">
          <h2>教程中心（30 篇）与百科</h2>
          <a href="${prefix}guides/index.html">全部教程 →</a>
        </div>
        <ul class="editorial-list" style="margin-bottom:1.25rem;">
          ${guides
            .map(
              (g) => `
            <li>
              <a href="${prefix}guides/${esc(g.slug)}/index.html">${esc(g.title)}</a>
              <span class="list-cat">${esc(g.categoryLabel)}</span>
            </li>`
            )
            .join("")}
        </ul>
        <div class="section-header">
          <h2>核心术语百科</h2>
        </div>
        <ul class="editorial-list">
          ${glossary
            .map(
              (gl) => `
            <li>
              <a href="${prefix}glossary/${esc(gl.slug)}/index.html">${esc(gl.title)}</a>
              <span class="list-cat">${esc(gl.categoryLabel)}</span>
            </li>`
            )
            .join("")}
        </ul>
      </div>

      <div>
        <div class="section-header">
          <h2>深度选购与评测文章（100 篇）</h2>
          <a href="${prefix}blog/index.html">全部 100 篇 →</a>
        </div>
        <ul class="editorial-list">
          ${blogs
            .map(
              (b) => `
            <li>
              <a href="${prefix}blog/${esc(b.slug)}/index.html">${esc(b.title)}</a>
              <span class="list-cat">${esc(b.categoryLabel)}</span>
            </li>`
            )
            .join("")}
        </ul>
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section class="section section-alt">
    <div class="container">
      <div class="section-header">
        <h2>常见问题（FAQ）</h2>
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
          <p>不是。低于带宽成本的超低价盘在晚高峰易卡顿或断连。建议结合每 GB 真实单价与线路架构（中转/IEPL 专线）综合判断，并始终先月付试用。</p>
        </details>
      </div>
    </div>
  </section>`;

  return renderPage(
    {
      title: "机场推荐与 VPN 节点选购指南（2026）：性价比机场与梯子对比评测 - VPNDOG",
      description:
        "VPNDOG 提供基于公开资料核验的 14 家机场推荐、VPN 节点线路解析、性价比机场每 GB 排行榜、横向对比工具及 30 篇全平台客户端使用教程。",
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

function getCompetitors(a: Airport): Airport[] {
  return AIRPORTS.filter((x) => x.id !== a.id)
    .sort((x, y) => {
      const dx = Math.abs((x.startingPrice ?? 20) - (a.startingPrice ?? 20));
      const dy = Math.abs((y.startingPrice ?? 20) - (a.startingPrice ?? 20));
      return dx - dy;
    })
    .slice(0, 3);
}

function getLineArchitectureAnalysis(a: Airport): string {
  if (a.lineType.includes("IEPL") || a.lineType.includes("IPLC") || a.lineType.includes("全专线")) {
    return `${esc(a.name)} 公开资料定位为 <strong>${esc(a.lineType)}</strong>。与普通公网直连或单层公网中转相比，IPLC/IEPL 跨境内网专线在境内入口机房汇聚后经由运营商专用跨境通道直达境外落地端，不经过拥堵的民用国际公网出口，因此在晚间 20:00–23:00 高峰期理论上具备更低的丢包率与抖动，尤其适合电信、移动等对公网出口敏感的宽带用户。`;
  }
  if (a.lineType.includes("自研")) {
    return `${esc(a.name)} 公开资料定位为 <strong>${esc(a.lineType)}</strong>。此类服务通常将线路调度与专属客户端深度整合，降低了普通用户手动寻找客户端和导入订阅的配置门槛；但对于习惯使用 Clash Verge Rev、OpenWrt 软路由或 Shadowrocket 进行精细分流的用户，购买前需核实是否同时下发标准通用订阅。`;
  }
  return `${esc(a.name)} 公开资料定位为 <strong>${esc(a.lineType)}</strong>。相比纯公网直连 VPS，经过路由优化或中转调度的节点在三网跨网连通性上通常有所改善，价格门槛也更亲民；但在极端晚高峰或敏感时期，其抗拥堵冗余度一般弱于纯企业级 IEPL/IPLC 专线，建议结合个人实际网络环境先通过月付验证。`;
}

function getProtocolGuidance(a: Airport, prefix: string): string {
  const joined = a.protocols.join(" ");
  if (joined.includes("VLESS")) {
    return `该品牌支持现代 <strong>VLESS</strong> 协议，具备更轻量的握手开销与良好的抗特征检测能力。需要特别提醒：<strong>已停止维护的老旧原版 Clash for Windows / ClashX 内核无法解析 VLESS 节点</strong>，请务必使用 <a href="${prefix}guides/windows/index.html">Clash Verge Rev（Mihomo 内核）</a>、<a href="${prefix}guides/v2rayn-windows-guide/index.html">v2rayN</a>、<a href="${prefix}guides/ios/index.html">Shadowrocket</a> 或 <a href="${prefix}guides/sing-box-windows-guide/index.html">sing-box</a> 客户端。`;
  }
  if (joined.includes("自研")) {
    return `该品牌主打自研客户端优化线路，桌面端与移动端通常可直接安装官方客户端登录使用；如果你需要在第三方通用工具（如 Shadowrocket、Clash Verge）或路由器中导入，建议下单前先在官网确认是否提供标准订阅转换链接。`;
  }
  return `目前该品牌的完整协议明细尚有部分细节未公开核实，但依据主流机场面板规范，通常兼容 <a href="${prefix}guides/windows/index.html">Clash Verge Rev</a>、<a href="${prefix}guides/ios/index.html">Shadowrocket</a>、<a href="${prefix}guides/v2rayng-android-guide/index.html">v2rayNG</a> 等通用客户端一键导入，建议保持客户端内核为最新版本以获得最佳协议兼容性。`;
}

export function buildAirportProfilePage(a: Airport): string {
  const depth = 2;
  const prefix = rootPrefix(depth);
  const perGb = getBestMonthlyPerGb(a);
  const priceLabel = typeof a.startingPrice === "number" ? `${a.currency || "¥"}${a.startingPrice}/月起` : "尚未核实";
  const trafficLabel = a.plans[0] ? `${a.plans[0].monthlyGb}GB/月` : "尚未核实";
  const monthlyGb = a.plans[0]?.monthlyGb ?? 100;
  const perGbLabel = perGb !== null ? `约¥${perGb.toFixed(2)}/GB` : "尚未核实";
  const shortName = a.name.split("（")[0].split(" ")[0];
  const idx = AIRPORTS.findIndex((x) => x.id === a.id);
  const prevAirport = AIRPORTS[(idx - 1 + AIRPORTS.length) % AIRPORTS.length];
  const nextAirport = AIRPORTS[(idx + 1) % AIRPORTS.length];
  const competitors = getCompetitors(a);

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

  const compRows = [a, ...competitors]
    .map((c) => {
      const cPerGb = getBestMonthlyPerGb(c);
      return `
      <tr>
        <td><strong><a href="${prefix}airport/${esc(c.slug)}/index.html">${esc(c.name)}</a></strong>${c.id === a.id ? ' <span class="tag tag-blue">当前</span>' : ""}</td>
        <td>${esc(c.lineType)}</td>
        <td>¥${c.startingPrice ?? "-"}/月起</td>
        <td>${c.plans[0]?.monthlyGb ?? "-"}GB/月</td>
        <td>${cPerGb !== null ? `¥${cPerGb.toFixed(2)}/GB` : "尚未核实"}</td>
        <td>${c.affiliateUrl ? `<a href="${esc(c.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow sponsored">官网 →</a>` : "-"}</td>
      </tr>`;
    })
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
      <p>按公开月付档位折算，最优每 GB 单价为 <strong>${esc(perGbLabel)}</strong>（计费倍率默认按 1.0x 参考，下单请以官网实时页面为准）。以入门档位 <strong>${esc(trafficLabel)}</strong> 估算：若仅用于网页检索与 AI 对话（约 1–2GB/天），可轻松覆盖整月；若每天观看 1080p 视频 2 小时（约 3GB/天，月约 90GB），${monthlyGb >= 100 ? "该入门流量配额仍能满足日常使用" : "建议控制高码率视频时长或考虑更高流量档位"}。</p>

      <h2>二、线路架构、节点地区与客户端兼容</h2>
      <p>${getLineArchitectureAnalysis(a)}</p>
      <p>${getProtocolGuidance(a, prefix)}</p>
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

      <h2>四、同价位热门竞品参数对照</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>品牌</th><th>线路架构</th><th>起步价格</th><th>入门流量</th><th>每 GB 成本</th><th>直达</th></tr></thead>
          <tbody>${compRows}</tbody>
        </table>
      </div>

      <div style="margin-top:1.5rem;display:flex;flex-wrap:wrap;gap:0.75rem;">
        ${a.affiliateUrl ? `<a class="btn btn-primary" href="${esc(a.affiliateUrl)}" target="_blank" rel="noopener noreferrer nofollow sponsored">前往 ${esc(a.name)} 官网</a>` : ""}
        <a class="btn btn-secondary" href="${prefix}review/${esc(a.slug)}/index.html">阅读完整独立评测</a>
        <a class="btn btn-secondary" href="${prefix}compare/index.html">加入横向对比工具</a>
      </div>

      <nav class="pager-nav" aria-label="机场资料翻页">
        <a class="pager-card prev" href="${prefix}airport/${esc(prevAirport.slug)}/index.html">
          <span class="pager-label">← 上一个品牌资料</span>
          <span class="pager-title">${esc(prevAirport.name)}</span>
        </a>
        <a class="pager-card next" href="${prefix}airport/${esc(nextAirport.slug)}/index.html">
          <span class="pager-label">下一个品牌资料 →</span>
          <span class="pager-title">${esc(nextAirport.name)}</span>
        </a>
      </nav>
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
  const monthlyGb = a.plans[0]?.monthlyGb ?? 100;
  const perGbLabel = perGb !== null ? `约¥${perGb.toFixed(2)}/GB` : "尚未核实";
  const shortName = a.name.split("（")[0].split(" ")[0];
  const idx = AIRPORTS.findIndex((x) => x.id === a.id);
  const prevAirport = AIRPORTS[(idx - 1 + AIRPORTS.length) % AIRPORTS.length];
  const nextAirport = AIRPORTS[(idx + 1) % AIRPORTS.length];
  const others = getCompetitors(a);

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

  const compRows = [a, ...others]
    .map((c) => {
      const cPerGb = getBestMonthlyPerGb(c);
      return `
      <tr>
        <td><strong><a href="${prefix}review/${esc(c.slug)}/index.html">${esc(c.name)}</a></strong>${c.id === a.id ? ' <span class="tag tag-blue">本文</span>' : ""}</td>
        <td>${esc(c.lineType)}</td>
        <td>¥${c.startingPrice ?? "-"}/月起</td>
        <td>${c.plans[0]?.monthlyGb ?? "-"}GB/月</td>
        <td>${cPerGb !== null ? `¥${cPerGb.toFixed(2)}/GB` : "尚未核实"}</td>
      </tr>`;
    })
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

        <h2>一、品牌定位与资料分级说明</h2>
        <p>${esc(a.name)} 在同类服务中的核心识别标签为 <strong>${esc(a.lineType)}</strong> 与 <strong>${esc(priceLabel)}</strong>。按编辑核验标准，本站将其信息严格区分为四个透明层级：</p>
        <ul>
          <li><strong>官方公开资料：</strong>品牌线路定位（${esc(a.lineType)}）、入门套餐价格（${esc(priceLabel)}）与基础流量配额（${esc(trafficLabel)}）。</li>
          <li><strong>编辑整理资料：</strong>每 GB 单价折算（${esc(perGbLabel)}）、三网适应性推演及适用人群匹配。</li>
          <li><strong>节点测速结果：</strong>尚未完成（本站坚持不把第三方宣传截图或官方标称带宽当作独立实测结果）。</li>
          <li><strong>尚未核实维度：</strong>晚高峰 20:00–23:00 实时峰值速率、丢包率、全年可用率及并发设备数上限。</li>
        </ul>

        <h2>二、套餐价格、每 GB 成本与流量消耗估算</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>套餐</th><th>价格</th><th>流量配额</th><th>倍率</th><th>来源性质</th></tr></thead>
            <tbody>${plansRows}</tbody>
          </table>
        </div>
        <p><strong>使用强度匹配参考：</strong>入门套餐包含 <strong>${monthlyGb}GB/月</strong>。如果你主要用于 Google 检索、GitHub 代码同步与 ChatGPT/Claude 对话（日均约 1–2GB），月度余量非常充裕；如果你习惯每天观看 1080p 视频 2 小时（约 90GB/月）或偶尔观看 4K 流媒体（约 5–7GB/小时），${monthlyGb >= 120 ? "该档位在 1.0x 倍率下足以覆盖绝大多数中度影音与办公需求" : "建议在 4K 观影场景下留意节点倍率标注，或视实际消耗升级更高流量档位"}。</p>

        <h2>三、底层线路架构、测速核验与晚高峰表现分析</h2>
        <p>${getLineArchitectureAnalysis(a)}</p>
        <p><strong>覆盖地区：</strong>${esc(a.regions.join("、"))}。</p>
        <p><strong>自行测速与验线建议：</strong>由于中国内地电信（163/CN2）、联通、移动三网的国际出口路由差异明显，建议购买月付后在晚高峰 <strong>20:00–23:00</strong> 进行 3 项实际验证：（1）在客户端执行真连接延迟测试（URL Test），筛选 2–3 个响应最稳的港/日/新节点；（2）打开 YouTube 4K 视频观察 Stats for nerds 中的 <code>Connection Speed</code> 是否稳定在 30,000 Kbps 以上；（3）连续使用 1 周观察是否出现频繁断流或订阅失联。</p>

        <h2>四、全平台客户端兼容与协议配置要点</h2>
        <p><strong>支持协议：</strong>${esc(a.protocols.join(" / "))}。<strong>设备限制：</strong>${esc(a.deviceLimit || "尚未核实")}。</p>
        <p>${getProtocolGuidance(a, prefix)}</p>

        <h2>五、AI 工具与流媒体解锁支持分析</h2>
        <ul>
          <li><strong>AI 服务支持：</strong>${esc((a.aiSupport || ["尚未核实"]).join("、"))}</li>
          <li><strong>流媒体支持：</strong>${esc((a.streamingSupport || ["尚未核实"]).join("、"))}</li>
        </ul>
        <p><strong>分流防踩坑提示：</strong>使用 ChatGPT、Claude 或 Gemini 时，请勿使用香港节点（OpenAI/Anthropic 均未对香港开放），建议在客户端策略组中将 AI 域名固定指向日本、新加坡或美西节点；若出现频繁人机验证，可切换同地区其他落地或开启无痕窗口清除 Cookie 后重试。</p>

        <h2>六、核心优势深度评估</h2>
        <ul>${a.advantages.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>

        <h2>七、局限性与购前 5 项核查建议</h2>
        <ul>${a.disadvantages.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <ol>
          <li><strong>坚持月付试错：</strong>首次下单选择月付，确认本地宽带连通后再考虑季付或续费。</li>
          <li><strong>核对计费倍率：</strong>导入订阅后先看常用地区节点是否标注 <code>1.0x</code>，避免误用高倍率节点消耗过快。</li>
          <li><strong>保护订阅隐私：</strong>订阅链接等同于账户密码，切勿转发他人或贴入陌生在线转换站。</li>
          <li><strong>核对重置日期：</strong>下单前留意面板是按“每月 1 号重置”还是“按购买日每 30 天重置”。</li>
          <li><strong>保留备用方案：</strong>若日常依赖外网办公，建议额外准备一个低价备用订阅以防单家维护。</li>
        </ol>

        <h2>八、适合人群</h2>
        <ul>${a.suitableFor.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>

        <h2>九、同价位竞品横向对比</h2>
        <p>为了帮你更直观评估 ${esc(a.name)} 的定位，下表列出相近预算梯队品牌的公开参数对照：</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>品牌</th><th>线路架构</th><th>起步价格</th><th>入门流量</th><th>每 GB 成本</th></tr></thead>
            <tbody>${compRows}</tbody>
          </table>
        </div>

        <h2>十、常见问题（FAQ）</h2>
        <div class="faq-list">
          <details class="faq-item" open>
            <summary>${esc(a.name)} 的测速数据为什么标为“尚未实测”？</summary>
            <p>本站遵循严格的内容核验政策：未经本站可控环境连续采样的速度与丢包数据一律不予虚构，确保读者看到的每一项参数都真实可溯源。</p>
          </details>
          <details class="faq-item">
            <summary>${esc(a.name)} 适合首次直接购买长周期年付吗？</summary>
            <p>不建议首次直接购买长周期年付。建议先用小额月付体验 2–4 周，确认晚高峰稳定性与解锁情况符合预期后再决定续费周期。</p>
          </details>
          <details class="faq-item">
            <summary>导入订阅后连不上节点怎么快速排查？</summary>
            <p>先检查电脑或手机系统时间是否与北京时间同步（误差超过 60 秒会导致 TLS 协议握手失败），再尝试更新订阅并关闭冲突的其他代理软件。详细步骤见 <a href="${prefix}guides/troubleshooting/index.html">故障排查指南</a>。</p>
          </details>
        </div>

        <h2>十一、数据来源与横向对比入口</h2>
        <p>你可以将 ${esc(a.name)} 与 ${others.map((o) => `<a href="${prefix}review/${esc(o.slug)}/index.html">${esc(o.name)}</a>`).join("、")} 一并加入 <a href="${prefix}compare/index.html">机场横向对比工具</a> 进行多维度对照。</p>
        <p><strong>数据来源：</strong>${esc(a.sources.join("；"))} · <strong>最后核验日期：</strong>${esc(a.lastVerified || TODAY)}</p>

        <nav class="pager-nav" aria-label="机场评测翻页">
          <a class="pager-card prev" href="${prefix}review/${esc(prevAirport.slug)}/index.html">
            <span class="pager-label">← 上一篇品牌评测</span>
            <span class="pager-title">${esc(prevAirport.name)}</span>
          </a>
          <a class="pager-card next" href="${prefix}review/${esc(nextAirport.slug)}/index.html">
            <span class="pager-label">下一篇品牌评测 →</span>
            <span class="pager-title">${esc(nextAirport.name)}</span>
          </a>
        </nav>
      </article>

      <aside class="sidebar">
        <div class="sidebar-box">
          <h3>核心参数速览</h3>
          <ul class="sidebar-list">
            <li><strong>起步价格：</strong>${esc(priceLabel)}</li>
            <li><strong>入门流量：</strong>${esc(trafficLabel)}</li>
            <li><strong>每 GB 成本：</strong>${esc(perGbLabel)}</li>
            <li><strong>线路架构：</strong>${esc(a.lineType)}</li>
          </ul>
        </div>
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
          <h3>同价位品牌评测</h3>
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
  const hubHref = art.section === "guides" ? "guides/index.html" : art.section === "blog" ? "blog/index.html" : "glossary/iepl-iplc/index.html";

  const sectionItems = ARTICLES.filter((a) => a.section === art.section);
  const currentIndex = sectionItems.findIndex((a) => a.slug === art.slug);
  const prevArt = sectionItems[(currentIndex - 1 + sectionItems.length) % sectionItems.length];
  const nextArt = sectionItems[(currentIndex + 1) % sectionItems.length];

  const sameCatRelated = sectionItems
    .filter((a) => a.slug !== art.slug && (a.categoryLabel === art.categoryLabel || a.slug === nextArt.slug))
    .slice(0, 4);

  const autoContextualLinks: Array<{ label: string; href: string }> = [
    ...art.relatedLinks,
    ...(art.keywords.includes("AI") || art.keywords.includes("ChatGPT")
      ? [{ label: "AI 服务专用机场推荐", href: "recommend/ai/index.html" }]
      : []),
    ...(art.keywords.includes("流媒体") || art.keywords.includes("Netflix")
      ? [{ label: "流媒体解锁机场推荐", href: "recommend/streaming/index.html" }]
      : []),
    ...(art.keywords.includes("性价比") || art.keywords.includes("低预算")
      ? [{ label: "低预算性价比机场专题", href: "recommend/budget/index.html" }]
      : [])
  ].filter((item, idx, arr) => arr.findIndex((x) => x.href === item.href) === idx).slice(0, 5);

  const body = `
  <div class="page-shell">
    <div class="container article-layout">
      <article class="article-main">
        <div class="article-meta">
          <span>分类：<strong>${esc(art.categoryLabel)}</strong></span>
          <span>发布日期：${esc(art.publishedAt)}</span>
          <span>更新日期：${esc(art.updatedAt)}</span>
          <span>进度：第 ${currentIndex + 1} / ${sectionItems.length} 篇</span>
        </div>
        <h1>${esc(art.h1)}</h1>
        <div class="callout">
          <div class="callout-title">核心结论</div>
          <p style="margin-bottom:0;">${esc(art.quickAnswer)}</p>
        </div>

        ${art.bodyHtml(prefix)}

        <div class="callout callout-warn" style="margin-top:2rem;">
          <div class="callout-title">站内相关专题与延展阅读</div>
          <ul style="margin-bottom:0;">
            ${autoContextualLinks.map((l) => `<li><a href="${prefix}${l.href}">${esc(l.label)}</a></li>`).join("")}
            ${sameCatRelated.map((r) => `<li><a href="${prefix}${r.section}/${esc(r.slug)}/index.html">${esc(r.title)}</a></li>`).join("")}
          </ul>
        </div>

        <nav class="pager-nav" aria-label="文章上下篇导航">
          <a class="pager-card prev" href="${prefix}${prevArt.section}/${esc(prevArt.slug)}/index.html">
            <span class="pager-label">← 上一篇</span>
            <span class="pager-title">${esc(prevArt.title)}</span>
          </a>
          <a class="pager-card next" href="${prefix}${nextArt.section}/${esc(nextArt.slug)}/index.html">
            <span class="pager-label">下一篇 →</span>
            <span class="pager-title">${esc(nextArt.title)}</span>
          </a>
        </nav>
      </article>

      <aside class="sidebar">
        <div class="sidebar-box">
          <h3>文章目录</h3>
          <ul class="sidebar-list">
            ${art.toc.map((t) => `<li><a href="#${esc(t.id)}">${esc(t.label)}</a></li>`).join("")}
          </ul>
        </div>
        <div class="sidebar-box">
          <h3>继续浏览</h3>
          <ul class="sidebar-list">
            <li><a href="${prefix}${nextArt.section}/${esc(nextArt.slug)}/index.html"><strong>下一篇：${esc(nextArt.title)} →</strong></a></li>
            <li><a href="${prefix}${hubHref}">返回${esc(sectionLabel)}目录</a></li>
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
      keywords: art.keywords,
      canonicalPath: `/${art.section}/${art.slug}/`,
      depth,
      ogType: "article",
      activeNav: navMap[art.section],
      breadcrumbs: [
        { label: "首页", href: "index.html" },
        { label: sectionLabel, href: hubHref },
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
