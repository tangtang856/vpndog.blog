import { EXTRA_ARTICLES } from "./extra-content.js";

export interface ArticleEntry {
  slug: string;
  section: "blog" | "guides" | "glossary";
  title: string;
  seoTitle: string;
  description: string;
  h1: string;
  publishedAt: string;
  updatedAt: string;
  categoryLabel: string;
  keywords: string;
  quickAnswer: string;
  toc: Array<{ id: string; label: string }>;
  bodyHtml: (prefix: string) => string;
  relatedLinks: Array<{ label: string; href: string }>;
  faqs?: Array<{ q: string; a: string }>;
}

export const BASE_ARTICLES: ArticleEntry[] = [
  // ==================== 5 BLOG GUIDES ====================
  {
    slug: "what-is-airport-node-and-multiplier",
    section: "blog",
    title: "什么是机场节点与流量倍率？节点地区选择指南",
    seoTitle: "什么是机场节点与流量倍率？香港/日本/美国节点选择指南 - VPNDOG",
    description: "深入解析机场节点与 VPN 节点的地区差异、延迟规律与流量倍率计费规则，帮助你在购买前看懂实际可用流量与线路质量。",
    h1: "机场节点与流量倍率完全解析：如何挑选合适的地区线路",
    publishedAt: "2027-12-05",
    updatedAt: "2027-12-05",
    categoryLabel: "选购指南",
    keywords: "机场节点,vpn节点,流量倍率,香港节点,日本节点,美国节点",
    quickAnswer:
      "“机场节点”指代部署在不同国家或地区的代理服务器入口/落地出口；而“流量倍率”决定了你每消耗 1GB 实际网络数据会从套餐中扣除多少配额（例如 2x 倍率下下载 1GB 文件会扣 2GB 套餐流量）。",
    toc: [
      { id: "node-meaning", label: "一、机场节点与 VPN 节点是什么" },
      { id: "region-choice", label: "二、香港、日本、新加坡与美国节点怎么选" },
      { id: "multiplier-rule", label: "三、流量倍率如何影响真实性价比" },
      { id: "next-steps", label: "四、延伸阅读与比价建议" }
    ],
    bodyHtml: (prefix) => `
      <h2 id="node-meaning">一、机场节点与 VPN 节点是什么</h2>
      <p>在中文代理服务语境中，用户常把基于 Shadowsocks、Trojan、VLESS 等协议的订阅服务称为“机场”，而其中的每一条服务器线路被称为<strong>机场节点</strong>（也常被泛称为 <strong>VPN 节点</strong>）。每个节点通常包含国内/中转入口与海外落地出口两部分。</p>
      <p>影响节点体验的核心指标不是数量多少，而是三个客观因素：<strong>物理距离与路由路径</strong>、<strong>晚高峰出口带宽冗余</strong>，以及<strong>落地 IP 的纯净度</strong>（是否被流媒体或 AI 平台风控）。</p>

      <h2 id="region-choice">二、香港、日本、新加坡与美国节点怎么选</h2>
      <ul>
        <li><strong>香港节点</strong>：物理距离近，华南及内地大部分地区延迟最低，适合网页浏览、即时通讯与日常办公，但部分 AI 服务（如 ChatGPT/Claude）不支持香港原生访问。</li>
        <li><strong>日本与新加坡节点</strong>：兼顾较低延迟与较好的 AI、流媒体支持，通常是兼顾速度与 AI 使用的主力地区。</li>
        <li><strong>美国节点</strong>：延迟相对较高，但美区 IP 对 AI 工具、美区流媒体及部分海外开发资源的兼容性通常最完整。</li>
      </ul>

      <h2 id="multiplier-rule">三、流量倍率如何影响真实性价比</h2>
      <p>很多新手在对比<a href="${prefix}recommend/budget/index.html">性价比机场</a>时只看“每月 200GB”的总标称额度，却忽略了节点名称旁标注的 <code>0.5x</code>、<code>1.0x</code> 或 <code>2.0x</code>。如果一个高价专线节点标为 <code>2.0x</code>，意味着实际可用流量只有标称的一半，每 GB 真实成本直接翻倍。</p>
      <p>你可以参考我们的<a href="${prefix}ranking/value/index.html">性价比机场排行榜</a>，该榜单已按公开倍率折算每 GB 真实成本，也可进一步阅读<a href="${prefix}glossary/traffic-multiplier/index.html">流量倍率术语百科</a>。</p>

      <h2 id="next-steps">四、延伸阅读与比价建议</h2>
      <p>选定目标地区后，建议结合你的客户端平台查看<a href="${prefix}guides/windows/index.html">Windows 教程</a>或<a href="${prefix}guides/ios/index.html">iOS Shadowrocket 教程</a>完成配置，并在<a href="${prefix}compare/index.html">机场横向对比工具</a>中核对不同品牌的地区覆盖。</p>
    `,
    relatedLinks: [
      { label: "性价比机场排行榜", href: "ranking/value/index.html" },
      { label: "术语百科：流量倍率", href: "glossary/traffic-multiplier/index.html" },
      { label: "AI 服务专用节点推荐", href: "recommend/ai/index.html" }
    ]
  },
  {
    slug: "vpn-vs-airport-proxy-guide",
    section: "blog",
    title: "VPN 与机场代理有什么区别？协议原理与适用场景对比",
    seoTitle: "VPN 与机场代理有什么区别？协议原理与适用场景对比 - VPNDOG",
    description: "客观对比传统商业 VPN 与中文机场代理在加密原理、分流能力、速度表现与客户端生态上的差异，帮你决定选哪一种方案。",
    h1: "VPN 与机场代理的核心区别：安全、速度与客户端生态对比",
    publishedAt: "2027-12-05",
    updatedAt: "2027-12-05",
    categoryLabel: "基础知识",
    keywords: "vpn,vpn机场,梯子推荐,代理协议,分流",
    quickAnswer:
      "传统商业 VPN（如基于 WireGuard/OpenVPN 的全局隧道）侧重设备级加密与隐私保护；而“机场”是基于规则分流的代理服务（Shadowsocks/Trojan/VLESS），更擅长精准分流国内直连与海外代理流量，且通常配合国内中转或专线降低延迟。",
    toc: [
      { id: "arch-diff", label: "一、底层架构与流量路径差异" },
      { id: "split-tunnel", label: "二、分流体验：为什么机场更适合日常访问" },
      { id: "security-diff", label: "三、隐私与安全边界" },
      { id: "how-to-choose", label: "四、如何根据场景做选择" }
    ],
    bodyHtml: (prefix) => `
      <h2 id="arch-diff">一、底层架构与流量路径差异</h2>
      <p>搜索 <strong>VPN</strong> 或 <strong>VPN 推荐</strong> 时，很多用户会同时看到传统海外商业 VPN 与中文圈常说的 <strong>VPN 机场</strong>。两者虽然都能改变出口 IP 并加密传输，但底层架构不同：传统 VPN 通常创建虚拟网卡（TUN）接管系统全部流量；而机场服务大多通过本地代理客户端监听端口，再由加密隧道转发至远端节点。</p>

      <h2 id="split-tunnel">二、分流体验：为什么机场更适合日常访问</h2>
      <p>机场生态（Clash Verge、Shadowrocket、sing-box）的核心优势是<strong>精细化规则分流</strong>（Rule-based Routing）：访问国内网站或局域网时直接走本地宽带，访问海外服务或特定 AI 域名时才走指定地区节点。这避免了“开全局后国内网页变慢”的问题。</p>

      <h2 id="security-diff">三、隐私与安全边界</h2>
      <p>需要客观看待的是：大多数机场运营方并非受大型司法辖区审计的商业 VPN 机构，部分中转节点还会经过第三方服务器转发。因此，对于高敏感度的企业内网或严格无日志审计需求，传统合规商业 VPN 更合适；而对于追求高性价比、流媒体与日常开发者工具加速，专线机场配合 HTTPS/TLS 加密已能满足常规传输安全。详细协议差异可查看<a href="${prefix}glossary/trojan-vless-protocols/index.html">Trojan 与 VLESS 协议百科</a>。</p>

      <h2 id="how-to-choose">四、如何根据场景做选择</h2>
      <p>如果你是首次接触代理工具，可以先阅读<a href="${prefix}recommend/beginner/index.html">新手入门机场推荐</a>，或者使用<a href="${prefix}compare/index.html">机场横向对比工具</a>对比主流品牌的参数。</p>
    `,
    relatedLinks: [
      { label: "新手入门机场推荐", href: "recommend/beginner/index.html" },
      { label: "购买机场前必查的 7 项清单", href: "blog/airport-buying-checklist/index.html" },
      { label: "Trojan 与 VLESS 协议解析", href: "glossary/trojan-vless-protocols/index.html" }
    ]
  },
  {
    slug: "how-to-evaluate-airport-pricing",
    section: "blog",
    title: "如何判断机场套餐是否划算？看懂月付、年付与倍率陷阱",
    seoTitle: "如何判断机场套餐是否划算？看懂月付、年付、不限时与倍率陷阱 - VPNDOG",
    description: "拆解机场套餐的 4 个核心核算指标：有效流量单价、计费周期风险、不限时流量包限制以及倍率折算，避免只看标价踩坑。",
    h1: "如何判断机场套餐是否划算：4 个核心核算指标",
    publishedAt: "2027-12-05",
    updatedAt: "2027-12-05",
    categoryLabel: "选购指南",
    keywords: "性价比机场,便宜机场,套餐价格,每GB单价",
    quickAnswer:
      "判断套餐是否划算，不能只看月费绝对值，而应核算：真实每 GB 单价 = 套餐价格 ÷（标称流量 ÷ 节点平均倍率），同时把“年付锁定风险”与“并发设备限制”纳入成本考量。",
    toc: [
      { id: "formula", label: "一、真实每 GB 单价怎么算" },
      { id: "billing-cycle", label: "二、月付、年付与不限时套餐的适用边界" },
      { id: "hidden-limits", label: "三、容易被忽略的隐性限制" }
    ],
    bodyHtml: (prefix) => `
      <h2 id="formula">一、真实每 GB 单价怎么算</h2>
      <p>在评估<a href="${prefix}recommend/budget/index.html">低预算与性价比机场</a>时，建议统一按 <code>套餐价格 ÷（月度可用流量 ÷ 常见节点倍率）</code> 来换算。以公开资料为例，部分专线机场月付 ¥20–¥32 提供 120GB–350GB（1.0x 倍率），折合每 GB 约 ¥0.09–¥0.17；而超低价直连虽然单价低至几分钱，但稳定性与维护成本完全不同。</p>

      <h2 id="billing-cycle">二、月付、年付与不限时套餐的适用边界</h2>
      <ul>
        <li><strong>月付</strong>：试错成本最低，强烈建议首次购买任何机场都从月付开始。</li>
        <li><strong>年付</strong>：虽然折合月均更便宜，但存在服务中途调整或停服的风险，不宜在未验证稳定性前直接长付。</li>
        <li><strong>不限时流量包</strong>：按总流量买断（如 600GB 用完为止），适合月均用量极低的备用场景，不应直接等同于“每月 600GB”去和月付套餐比价。</li>
      </ul>

      <h2 id="hidden-limits">三、容易被忽略的隐性限制</h2>
      <p>部分低价套餐会限制同时在线 IP 数（例如仅限 2 台设备）、限制峰值速率或对专线节点启用 2x–3x 倍率。购买前请对照我们的<a href="${prefix}ranking/value/index.html">性价比排行榜</a>与<a href="${prefix}blog/airport-buying-checklist/index.html">购前核查清单</a>逐项确认。</p>
    `,
    relatedLinks: [
      { label: "性价比排行榜", href: "ranking/value/index.html" },
      { label: "低预算机场排行榜", href: "ranking/budget/index.html" },
      { label: "购前 7 项核查清单", href: "blog/airport-buying-checklist/index.html" }
    ]
  },
  {
    slug: "airport-buying-checklist",
    section: "blog",
    title: "购买机场与 VPN 前必查的 7 项清单：避免踩坑与失效风险",
    seoTitle: "购买机场与 VPN 前必查的 7 项清单：避免踩坑与失效风险 - VPNDOG",
    description: "总结购买机场或梯子前最值得检查的 7 个客观维度，包括试错周期、线路类型、客户端兼容性、倍率规则与防失联渠道。",
    h1: "购买机场与 VPN 前的 7 项核查清单",
    publishedAt: "2027-12-05",
    updatedAt: "2027-12-05",
    categoryLabel: "避坑指南",
    keywords: "梯子推荐,机场推荐,vpn推荐,防跑路,避坑",
    quickAnswer:
      "下单前务必核对 7 件事：是否支持月付试用、线路是直连还是中转/专线、节点倍率说明、设备并发限制、客户端订阅格式、流媒体/AI 需求匹配度，以及是否提供清晰的售后/防失联渠道。",
    toc: [
      { id: "checklist", label: "一、7 项购前核查清单" },
      { id: "red-flags", label: "二、需要警惕的常见宣传话术" }
    ],
    bodyHtml: (prefix) => `
      <h2 id="checklist">一、7 项购前核查清单</h2>
      <ol>
        <li><strong>优先选择月付</strong>：任何未经过你所在本地宽带环境验证的服务，都不建议首单直接年付。</li>
        <li><strong>确认线路类型</strong>：公网直连成本低但易受国际出口波动影响；中转或 <a href="${prefix}glossary/iepl-iplc/index.html">IEPL/IPLC 专线</a>成本较高但晚高峰通常更稳。</li>
        <li><strong>核对流量倍率</strong>：确认主力地区节点是否为 1.0x，避免高倍率消耗过快。</li>
        <li><strong>检查设备数量限制</strong>：手机、电脑、平板多端同时在线时，确认是否限制在线 IP 数。</li>
        <li><strong>确认客户端兼容性</strong>：确保支持 Clash Meta / Mihomo、Shadowrocket 或 sing-box 通用订阅，而非强制使用来历不明的闭源客户端。</li>
        <li><strong>匹配解锁需求</strong>：如需使用 ChatGPT、Claude 或 Netflix，需确认目标服务是否有对应地区的<a href="${prefix}glossary/streaming-native-ip/index.html">原生或解锁节点</a>。</li>
        <li><strong>核对官方来源</strong>：警惕搜索引擎中的高仿钓鱼站，尽量通过可信渠道核对当前可用域名。</li>
      </ol>

      <h2 id="red-flags">二、需要警惕的常见宣传话术</h2>
      <p>诸如“永久免费”、“10 元年付无限高速专线”、“永不跑路”等宣传均违背带宽成本常识。建议结合<a href="${prefix}ranking/overall/index.html">综合排行榜</a>与<a href="${prefix}editorial-policy/index.html">编辑核验政策</a>理性筛选。</p>
    `,
    relatedLinks: [
      { label: "机场综合排行榜", href: "ranking/overall/index.html" },
      { label: "稳定优先机场推荐", href: "recommend/stable/index.html" },
      { label: "什么是 IEPL 与 IPLC 专线", href: "glossary/iepl-iplc/index.html" }
    ]
  },
  {
    slug: "clash-vs-shadowrocket-vs-singbox",
    section: "blog",
    title: "Clash Verge、Shadowrocket 与 sing-box 客户端如何选？",
    seoTitle: "Clash Verge、Shadowrocket 与 sing-box 客户端如何选？全平台对比 - VPNDOG",
    description: "对比 Windows、macOS、iOS 与 Android 平台主流代理客户端的优缺点、协议支持与上手难度，帮你选出最顺手的客户端。",
    h1: "主流代理客户端对比：Clash Verge、Shadowrocket 与 sing-box",
    publishedAt: "2027-12-05",
    updatedAt: "2027-12-05",
    categoryLabel: "客户端评测",
    keywords: "Clash Verge,Shadowrocket,sing-box,机场客户端",
    quickAnswer:
      "桌面端（Windows/macOS）首选开源的 Clash Verge Rev（基于 Mihomo 内核）；iOS 端最成熟的是 Shadowrocket（俗称小火箭）；而多平台追求轻量化与新协议（如 Hysteria2/VLESS）的进阶用户可关注 sing-box 生态。",
    toc: [
      { id: "desktop", label: "一、桌面端：Clash Verge Rev" },
      { id: "ios", label: "二、iOS 端：Shadowrocket" },
      { id: "singbox", label: "三、跨平台新内核：sing-box" }
    ],
    bodyHtml: (prefix) => `
      <h2 id="desktop">一、桌面端：Clash Verge Rev（Windows / macOS）</h2>
      <p>Clash Verge Rev 基于开源 Mihomo（原 Clash.Meta）内核，支持 Shadowsocks、Trojan、VLESS、Hysteria2 等几乎所有现代协议，提供图形化订阅管理、TUN 虚拟网卡模式与规则分流。具体安装与导入步骤可查看<a href="${prefix}guides/windows/index.html">Windows 使用教程</a>与<a href="${prefix}guides/macos/index.html">macOS 使用教程</a>。</p>

      <h2 id="ios">二、iOS 端：Shadowrocket</h2>
      <p>Shadowrocket（小火箭）是 iOS 生态中最常见的一体化代理工具，支持订阅链接一键导入、延迟测试与自定义分流规则，需在非国区 App Store 购买下载。详细步骤见<a href="${prefix}guides/ios/index.html">iOS 使用教程</a>。</p>

      <h2 id="singbox">三、跨平台新内核：sing-box</h2>
      <p>sing-box 以单核跨平台、内存占用低和协议支持新著称，适合有一定配置基础或使用多平台的进阶用户；若你是新手，建议优先选择机场直接提供标准订阅转换的 Clash / Shadowrocket 格式。</p>
    `,
    relatedLinks: [
      { label: "Windows 客户端教程", href: "guides/windows/index.html" },
      { label: "iOS Shadowrocket 教程", href: "guides/ios/index.html" },
      { label: "Android 客户端教程", href: "guides/android/index.html" }
    ]
  },

  // ==================== 5 TUTORIALS ====================
  {
    slug: "windows",
    section: "guides",
    title: "Windows 机场与 VPN 使用教程：Clash Verge Rev 订阅导入步骤",
    seoTitle: "Windows 机场与 VPN 使用教程：Clash Verge Rev 订阅导入步骤 - VPNDOG",
    description: "手把手教你在 Windows 10/11 上安装开源 Clash Verge Rev、导入机场订阅链接、开启系统代理与规则分流。",
    h1: "Windows 客户端使用教程：订阅导入与规则分流设置",
    publishedAt: "2027-12-05",
    updatedAt: "2027-12-05",
    categoryLabel: "Windows 教程",
    keywords: "Windows机场教程,Clash Verge教程,Windows VPN设置",
    quickAnswer:
      "在 Windows 上使用机场，只需 4 步：下载并安装 Clash Verge Rev → 从机场后台复制订阅链接 → 在客户端“订阅”页粘贴并下载配置 → 开启“系统代理”并选择规则模式（Rule）。",
    toc: [
      { id: "step1", label: "一、下载与安装注意事项" },
      { id: "step2", label: "二、导入机场订阅链接" },
      { id: "step3", label: "三、开启系统代理与 TUN 模式" },
      { id: "troubleshoot", label: "四、常见无法联网排查" }
    ],
    bodyHtml: (prefix) => `
      <h2 id="step1">一、下载与安装注意事项</h2>
      <p>请务必从 GitHub 官方开源仓库获取 Clash Verge Rev 安装包，切勿从来源不明的网盘或第三方广告站下载，以防植入恶意程序。</p>

      <h2 id="step2">二、导入机场订阅链接</h2>
      <ol>
        <li>登录你所选机场的用户面板，找到“一键导入”或“复制 Clash 订阅链接”。</li>
        <li>打开 Clash Verge Rev，进入左侧<strong>订阅（Profiles）</strong>页面，粘贴链接并点击<strong>导入</strong>。</li>
        <li>点击刚导入的配置文件使其高亮激活，并在<strong>代理（Proxies）</strong>页确认节点列表已加载。</li>
      </ol>

      <h2 id="step3">三、开启系统代理与 TUN 模式</h2>
      <p>在<strong>设置（Settings）</strong>中打开<strong>系统代理（System Proxy）</strong>开关即可让浏览器正常分流。如部分桌面软件或终端不走系统代理，可按需开启 <strong>TUN 模式</strong>（需管理员权限安装虚拟网卡）。</p>

      <h2 id="troubleshoot">四、常见无法联网排查</h2>
      <ul>
        <li>检查 Windows 系统时间是否与北京时间同步（误差超过 60 秒会导致 TLS/Trojan/VLESS 握手失败）。</li>
        <li>确认未同时开启其他 VPN、加速器或冲突的系统代理软件。</li>
        <li>更多订阅原理可查看<a href="${prefix}glossary/subscription-link/index.html">什么是机场订阅链接</a>。</li>
      </ul>
    `,
    relatedLinks: [
      { label: "macOS 客户端教程", href: "guides/macos/index.html" },
      { label: "新手入门机场推荐", href: "recommend/beginner/index.html" },
      { label: "什么是订阅链接", href: "glossary/subscription-link/index.html" }
    ]
  },
  {
    slug: "android",
    section: "guides",
    title: "Android 安卓机场与 VPN 使用教程：Clash Meta / v2rayNG 配置指南",
    seoTitle: "Android 安卓机场与 VPN 使用教程：Clash Meta / v2rayNG 配置指南 - VPNDOG",
    description: "详细介绍 Android 安卓手机如何通过 Clash Meta for Android 或 v2rayNG 导入机场订阅、选择节点并处理后台保活。",
    h1: "Android 客户端使用教程：安卓设备导入节点订阅指南",
    publishedAt: "2027-12-05",
    updatedAt: "2027-12-05",
    categoryLabel: "Android 教程",
    keywords: "Android机场教程,安卓梯子教程,Clash Meta,v2rayNG",
    quickAnswer:
      "安卓用户推荐使用开源的 Clash Meta for Android（支持规则分流与新协议），将机场订阅 URL 填入“配置”并更新后，回到首页点击启动开关并允许系统创建 VPN 连接即可。",
    toc: [
      { id: "client", label: "一、客户端选择（Clash Meta vs v2rayNG）" },
      { id: "import", label: "二、导入订阅与开启分流" },
      { id: "battery", label: "三、安卓后台断流优化" }
    ],
    bodyHtml: (prefix) => `
      <h2 id="client">一、客户端选择（Clash Meta vs v2rayNG）</h2>
      <p>如果机场提供标准 Clash 订阅，优先使用 <strong>Clash Meta for Android</strong>，分流规则完整；如果机场主打 VLESS/Hysteria2 通用订阅或只需要轻量工具，也可使用 <strong>v2rayNG</strong>。</p>

      <h2 id="import">二、导入订阅与开启分流</h2>
      <ol>
        <li>在机场网页端复制对应格式的订阅链接。</li>
        <li>打开 Clash Meta → 点击<strong>配置</strong> → 右上角 <strong>+</strong> → 选择<strong>从 URL 导入</strong>。</li>
        <li>填入名称与订阅链接，建议开启自动更新间隔（如 1440 分钟），保存后选中该配置。</li>
        <li>返回主界面点击“已停止”卡片启动代理，系统弹窗提示“连接请求”时点击确定。</li>
      </ol>

      <h2 id="battery">三、安卓后台断流优化</h2>
      <p>国产安卓系统常会清理后台 VPN 进程。建议在手机“电池优化”中将客户端设为<strong>不限制/允许后台高耗电</strong>，并在多任务视图中锁定应用卡片。若仍频繁断连，可参考<a href="${prefix}blog/what-is-airport-node-and-multiplier/index.html">节点地区选择指南</a>切换更稳定的中转或专线节点。</p>
    `,
    relatedLinks: [
      { label: "iOS Shadowrocket 教程", href: "guides/ios/index.html" },
      { label: "Windows 客户端教程", href: "guides/windows/index.html" },
      { label: "主流客户端对比", href: "blog/clash-vs-shadowrocket-vs-singbox/index.html" }
    ]
  },
  {
    slug: "ios",
    section: "guides",
    title: "iOS 苹果机场与 VPN 使用教程：Shadowrocket 订阅与分流设置",
    seoTitle: "iOS 苹果机场与 VPN 使用教程：Shadowrocket 订阅与分流设置 - VPNDOG",
    description: "完整讲解 iPhone / iPad 使用 Shadowrocket（小火箭）导入机场订阅、开启配置分流模式及解决无法更新订阅的常见方法。",
    h1: "iOS 客户端使用教程：Shadowrocket 节点导入与常见排查",
    publishedAt: "2027-12-05",
    updatedAt: "2027-12-05",
    categoryLabel: "iOS 教程",
    keywords: "iOS机场教程,Shadowrocket教程,小火箭教程,苹果梯子",
    quickAnswer:
      "iOS 端需使用海外区 Apple ID 下载 Shadowrocket（付费应用），随后在机场后台一键导入或手动添加订阅 URL，将“全局路由”设为“配置（Config）”即可实现国内外自动分流。",
    toc: [
      { id: "install", label: "一、安装 Shadowrocket 注意事项" },
      { id: "subscribe", label: "二、添加机场订阅与更新" },
      { id: "routing", label: "三、全局路由模式怎么选" }
    ],
    bodyHtml: (prefix) => `
      <h2 id="install">一、安装 Shadowrocket 注意事项</h2>
      <p>Shadowrocket 在中国大陆区 App Store 已下架，需切换至美区、港区或日区等非大陆 Apple ID 购买下载。请勿使用来源不明的共享账号登录 iCloud，仅在 App Store 商店内登录下载即可。</p>

      <h2 id="subscribe">二、添加机场订阅与更新</h2>
      <ol>
        <li>在机场官网复制通用订阅链接，或直接点击“导入到 Shadowrocket”。</li>
        <li>手动添加时：打开 Shadowrocket → 右上角 <strong>+</strong> → 类型选择 <strong>Subscribe</strong> → 粘贴 URL 并保存。</li>
        <li>在设置中开启“打开时更新订阅”，以便节点 IP 变化时自动同步。</li>
      </ol>

      <h2 id="routing">三、全局路由模式怎么选</h2>
      <p>在主界面下方将<strong>全局路由</strong>设置为<strong>配置（Config）</strong>，国内流量将直连，海外流量自动走所选节点；仅在排查特定应用无法代理时，再临时切换为“代理（Proxy）”测试。若需要了解解锁机制，可阅读<a href="${prefix}glossary/streaming-native-ip/index.html">原生 IP 与流媒体解锁百科</a>。</p>
    `,
    relatedLinks: [
      { label: "Android 客户端教程", href: "guides/android/index.html" },
      { label: "macOS 客户端教程", href: "guides/macos/index.html" },
      { label: "AI 服务节点推荐", href: "recommend/ai/index.html" }
    ]
  },
  {
    slug: "macos",
    section: "guides",
    title: "macOS 机场与 VPN 使用教程：Clash Verge / Mihomo 配置步骤",
    seoTitle: "macOS 机场与 VPN 使用教程：Clash Verge / Mihomo 配置步骤 - VPNDOG",
    description: "讲解 MacBook / iMac（Apple Silicon 与 Intel）使用 Clash Verge Rev 导入机场订阅、授权系统代理及终端代理环境变量设置。",
    h1: "macOS 客户端使用教程：桌面端节点配置与系统代理说明",
    publishedAt: "2027-12-05",
    updatedAt: "2027-12-05",
    categoryLabel: "macOS 教程",
    keywords: "macOS机场教程,Mac梯子教程,Clash Verge Mac",
    quickAnswer:
      "Mac 用户可根据芯片架构（Apple Silicon M 系列选 arm64，Intel 选 x64）下载 Clash Verge Rev，导入订阅后开启“系统代理”，命令行工具则可通过终端导出 http_proxy 或开启 TUN 模式接管。",
    toc: [
      { id: "arch", label: "一、区分 Apple Silicon 与 Intel 版本" },
      { id: "setup", label: "二、导入订阅与系统代理授权" },
      { id: "terminal", label: "三、终端与开发工具代理设置" }
    ],
    bodyHtml: (prefix) => `
      <h2 id="arch">一、区分 Apple Silicon 与 Intel 版本</h2>
      <p>M1/M2/M3/M4 芯片 Mac 请下载 <code>aarch64 / arm64</code> 安装包；老款 Intel Mac 请下载 <code>x64 / x86_64</code> 版本。首次打开若提示“无法验证开发者”，可在“系统设置 → 隐私与安全性”中允许打开。</p>

      <h2 id="setup">二、导入订阅与系统代理授权</h2>
      <p>导入订阅的步骤与 Windows 一致：复制机场 Clash 订阅链接 → 在“订阅”栏粘贴导入 → 开启“系统代理”。macOS 可能会弹出钥匙串或网络配置授权，输入开机密码即可。</p>

      <h2 id="terminal">三、终端与开发工具代理设置</h2>
      <p>默认系统代理主要作用于浏览器。若 <code>git</code>、<code>curl</code>、<code>npm</code> 等命令行工具也需要加速，可在 Clash Verge Rev 中点击“复制环境变量”并在终端粘贴运行，或直接启用增强模式（TUN）。更多客户端对比可参考<a href="${prefix}blog/clash-vs-shadowrocket-vs-singbox/index.html">主流客户端对比</a>。</p>
    `,
    relatedLinks: [
      { label: "Windows 客户端教程", href: "guides/windows/index.html" },
      { label: "主流客户端对比", href: "blog/clash-vs-shadowrocket-vs-singbox/index.html" },
      { label: "稳定优先机场推荐", href: "recommend/stable/index.html" }
    ]
  },
  {
    slug: "troubleshooting",
    section: "guides",
    title: "机场订阅无法更新与节点超时排查指南",
    seoTitle: "机场订阅无法更新与节点超时排查指南：常见 6 种故障解决 - VPNDOG",
    description: "当机场订阅拉取失败、节点全部超时或能上谷歌却打不开 ChatGPT 时，按这 6 个步骤快速定位原因。",
    h1: "机场订阅无法更新与节点超时：6 步快速排查指南",
    publishedAt: "2027-12-05",
    updatedAt: "2027-12-05",
    categoryLabel: "故障排查",
    keywords: "机场订阅更新失败,节点超时,梯子连不上",
    quickAnswer:
      "90% 的节点突然全部超时源自三个原因：本地系统时间偏差过大、订阅链接已失效未更新，或直连域名/入口被本地网络屏蔽。按先核对时间、再更新订阅、最后切换备用节点的顺序排查最快。",
    toc: [
      { id: "time-sync", label: "一、检查系统时间是否准确" },
      { id: "sub-fail", label: "二、订阅更新失败如何处理" },
      { id: "ai-block", label: "三、能连外网但 AI/流媒体报错" }
    ],
    bodyHtml: (prefix) => `
      <h2 id="time-sync">一、检查系统时间是否准确</h2>
      <p>Trojan、VLESS 等基于 TLS 的协议对客户端与服务器时间差非常敏感。若电脑双系统切换或电池耗尽导致时间偏差超过 1 分钟，所有节点都会握手失败。</p>

      <h2 id="sub-fail">二、订阅更新失败如何处理</h2>
      <p>若机场旧域名被屏蔽，直接拉取订阅会超时。可以尝试开启一个临时可用节点后在客户端勾选“通过代理更新订阅”，或者登录机场最新备用发布页重新复制订阅地址。</p>

      <h2 id="ai-block">三、能连外网但 AI/流媒体报错</h2>
      <p>这通常是当前节点落地 IP 被目标平台风控，而非线路断网。请切换至日本、新加坡或美国其他节点，或参考<a href="${prefix}recommend/ai/index.html">AI 服务节点推荐</a>与<a href="${prefix}glossary/streaming-native-ip/index.html">原生 IP 百科</a>。</p>
    `,
    relatedLinks: [
      { label: "Windows 客户端教程", href: "guides/windows/index.html" },
      { label: "iOS Shadowrocket 教程", href: "guides/ios/index.html" },
      { label: "什么是订阅链接", href: "glossary/subscription-link/index.html" }
    ]
  },

  // ==================== 5 GLOSSARY ENTRIES ====================
  {
    slug: "iepl-iplc",
    section: "glossary",
    title: "什么是 IEPL 与 IPLC 专线？中转与直连线路原理解析",
    seoTitle: "什么是 IEPL 与 IPLC 专线？中转与直连线路原理解析 - VPNDOG",
    description: "用通俗语言解释机场中常见的直连、公网中转、IPLC 与 IEPL 专线区别，以及为什么专线价格通常高于直连。",
    h1: "术语百科：IEPL 与 IPLC 内网专线解析",
    publishedAt: "2027-12-05",
    updatedAt: "2027-12-05",
    categoryLabel: "线路原理",
    keywords: "IEPL,IPLC,专线机场,中转线路,直连",
    quickAnswer:
      "IPLC（国际私有租用线路）与 IEPL（国际以太网专线）都是不经过公网国际出口的跨境点对点内网传输通道，因此在晚高峰拥堵与敏感时期抗干扰能力明显优于普通公网直连。",
    toc: [
      { id: "compare-lines", label: "一、直连、公网中转与专线的三层区别" },
      { id: "cost", label: "二、为什么专线套餐成本更高" }
    ],
    bodyHtml: (prefix) => `
      <h2 id="compare-lines">一、直连、公网中转与专线的三层区别</h2>
      <ul>
        <li><strong>公网直连</strong>：本地流量直接通过家用宽带国际出口连向海外 VPS，成本最低，但晚高峰极易丢包或被阻断。</li>
        <li><strong>公网中转</strong>：先连到国内商业机房（BGP 入口），再由国内机房转发至海外服务器，路由更优但仍受公网出口波动影响。</li>
        <li><strong>IPLC / IEPL 专线</strong>：入口与海外落地端之间通过运营商内网专线互联，绕开公网拥堵点，延迟更低、稳定性更强。</li>
      </ul>
      <h2 id="cost">二、为什么专线套餐成本更高</h2>
      <p>企业级跨境专线按 Mbps 带宽计费，采购成本远高于普通海外 VPS，因此正规专线机场通常设有明确的月度流量上限（如 100GB–300GB）。查看已收录的专线品牌，可访问<a href="${prefix}recommend/premium/index.html">高端专线机场推荐</a>。</p>
    `,
    relatedLinks: [
      { label: "高端专线机场推荐", href: "recommend/premium/index.html" },
      { label: "稳定性机场排行榜", href: "ranking/stable/index.html" }
    ]
  },
  {
    slug: "trojan-vless-protocols",
    section: "glossary",
    title: "Trojan、VLESS 与 Shadowsocks 协议区别与特点解析",
    seoTitle: "Trojan、VLESS 与 Shadowsocks 协议区别与特点解析 - VPNDOG",
    description: "梳理目前机场最常用的 Shadowsocks、Trojan、VLESS 与 Hysteria2 协议原理与客户端兼容情况。",
    h1: "术语百科：常见代理协议（Shadowsocks / Trojan / VLESS）",
    publishedAt: "2027-12-05",
    updatedAt: "2027-12-05",
    categoryLabel: "协议基础",
    keywords: "Trojan,VLESS,Shadowsocks,Hysteria2,代理协议",
    quickAnswer:
      "Shadowsocks (SS) 轻量高效，配合专线最常见；Trojan 与 VLESS 伪装成标准 HTTPS/TLS 流量，抗检测能力强；Hysteria2 基于 QUIC/UDP，适合弱网加速但部分运营商对 UDP 限速。",
    toc: [
      { id: "protocols", label: "一、四大主流协议特点" },
      { id: "compatibility", label: "二、客户端兼容性提醒" }
    ],
    bodyHtml: (prefix) => `
      <h2 id="protocols">一、四大主流协议特点</h2>
      <ul>
        <li><strong>Shadowsocks (SS)</strong>：加密开销极低，在内网专线（IEPL/IPLC）场景下依然是主流，速度快且省电。</li>
        <li><strong>Trojan</strong>：将代理流量伪装成正常的 HTTPS 网页访问（TLS 443 端口），适合公网中转或直连场景。</li>
        <li><strong>VLESS</strong>：Xray/sing-box 生态主力轻量协议，配合 Reality 等传输方式可免去传统证书配置。</li>
        <li><strong>Hysteria2</strong>：基于 UDP 的拥塞控制协议，在丢包率较高的直连线路上往往能跑出更高吞吐量。</li>
      </ul>
      <h2 id="compatibility">二、客户端兼容性提醒</h2>
      <p>部分老旧 Clash 客户端内核已停止维护，无法解析 VLESS 或 Hysteria2 节点。建议统一使用 Clash Verge Rev、Clash Meta、Shadowrocket 或 sing-box，详见<a href="${prefix}guides/windows/index.html">客户端使用教程</a>。</p>
    `,
    relatedLinks: [
      { label: "Windows 客户端教程", href: "guides/windows/index.html" },
      { label: "VPN 与机场代理的区别", href: "blog/vpn-vs-airport-proxy-guide/index.html" }
    ]
  },
  {
    slug: "subscription-link",
    section: "glossary",
    title: "什么是机场订阅链接？订阅更新与隐私安全注意事项",
    seoTitle: "什么是机场订阅链接？订阅更新与隐私安全注意事项 - VPNDOG",
    description: "解释机场订阅链接（Subscription URL）的工作机制、为什么不要泄露给他人，以及订阅失效时的处理办法。",
    h1: "术语百科：订阅链接（Subscription URL）工作原理",
    publishedAt: "2027-12-05",
    updatedAt: "2027-12-05",
    categoryLabel: "使用基础",
    keywords: "订阅链接,Clash订阅,节点更新",
    quickAnswer:
      "订阅链接是一串包含你个人身份 Token 的 URL 地址。客户端通过访问该地址自动拉取最新的服务器 IP、端口、加密密码与分流规则，避免手动逐条添加节点。",
    toc: [
      { id: "how-it-works", label: "一、订阅链接如何工作" },
      { id: "security", label: "二、为什么绝对不要公开或分享订阅链接" }
    ],
    bodyHtml: (prefix) => `
      <h2 id="how-it-works">一、订阅链接如何工作</h2>
      <p>机场节点 IP 或端口偶尔会因维护或网络波动而调整。通过订阅链接，你只需在客户端点击“更新订阅”，就能同步全部最新节点信息。</p>
      <h2 id="security">二、为什么绝对不要公开或分享订阅链接</h2>
      <p>订阅 URL 中通常带有你账户的唯一凭证（Token）。一旦泄露，其他人可以直接导入你的节点并消耗你的套餐流量，甚至触发设备数超限封禁。如不慎泄露，请立即前往机场后台点击“重置订阅地址”。更多新手问题可查看<a href="${prefix}guides/troubleshooting/index.html">故障排查指南</a>。</p>
    `,
    relatedLinks: [
      { label: "故障排查指南", href: "guides/troubleshooting/index.html" },
      { label: "新手入门机场推荐", href: "recommend/beginner/index.html" }
    ]
  },
  {
    slug: "traffic-multiplier",
    section: "glossary",
    title: "什么是机场流量倍率？0.5x、1x 与 2x 倍率计费规则说明",
    seoTitle: "什么是机场流量倍率？0.5x、1x 与 2x 倍率计费规则说明 - VPNDOG",
    description: "搞懂机场节点名称中的 0.5x、1.0x、2.0x 倍率含义，学会计算真实可用流量并避免在看 4K 视频时流量瞬间见底。",
    h1: "术语百科：节点流量倍率与实际可用流量折算",
    publishedAt: "2027-12-05",
    updatedAt: "2027-12-05",
    categoryLabel: "计费规则",
    keywords: "流量倍率,节点倍率,每GB单价",
    quickAnswer:
      "流量倍率是节点扣除账户流量的系数：使用 1.0x 节点消耗 1GB 扣除 1GB；使用 2.0x 节点消耗 1GB 扣除 2GB；使用 0.5x 节点消耗 1GB 仅扣除 0.5GB。",
    toc: [
      { id: "why", label: "一、为什么不同节点会有不同倍率" },
      { id: "calc", label: "二、倍率对套餐性价比的影响" }
    ],
    bodyHtml: (prefix) => `
      <h2 id="why">一、为什么不同节点会有不同倍率</h2>
      <p>冷门地区（如欧洲、南美）或高成本专线节点的带宽采购价格差异很大。机场运营方通过设置倍率来平衡不同线路的成本，也会将部分低成本下载节点设为 <code>0.2x</code> 或 <code>0.5x</code>。</p>
      <h2 id="calc">二、倍率对套餐性价比的影响</h2>
      <p>比较套餐时，一定要看<strong>主力常用地区（港/日/新/美）的倍率</strong>。若主力节点均为 1.0x，则账面流量等于真实流量。你可以在<a href="${prefix}ranking/value/index.html">性价比排行榜</a>中查看按倍率折算后的每 GB 成本。</p>
    `,
    relatedLinks: [
      { label: "性价比排行榜", href: "ranking/value/index.html" },
      { label: "如何判断套餐是否划算", href: "blog/how-to-evaluate-airport-pricing/index.html" }
    ]
  },
  {
    slug: "streaming-native-ip",
    section: "glossary",
    title: "什么是原生 IP 与 DNS 解锁？流媒体与 AI 访问限制原理",
    seoTitle: "什么是原生 IP 与 DNS 解锁？流媒体与 AI 访问限制原理 - VPNDOG",
    description: "解析机房 IP、原生住宅 IP 与 DNS 解锁的技术区别，说明为什么有时连上日本节点却依然打不开 Netflix 或 ChatGPT。",
    h1: "术语百科：原生 IP、广播 IP 与流媒体解锁机制",
    publishedAt: "2027-12-05",
    updatedAt: "2027-12-05",
    categoryLabel: "解锁机制",
    keywords: "原生IP,DNS解锁,流媒体解锁,ChatGPT节点",
    quickAnswer:
      "流媒体与 AI 平台会检测访问者 IP 所属的 ASN（数据中心还是宽带运营商）。机房 IP 容易被限制，而“原生 IP”或“DNS 解锁”能让节点以合规或本地宽带身份通过区域检测。",
    toc: [
      { id: "asn", label: "一、数据中心 IP 与原生 IP 的区别" },
      { id: "dns", label: "二、机场常用的 DNS 解锁是怎么回事" }
    ],
    bodyHtml: (prefix) => `
      <h2 id="asn">一、数据中心 IP 与原生 IP 的区别</h2>
      <p>绝大多数云服务器（AWS、GCP、Vultr 等）分配的都是数据中心 IP。Netflix、Disney+ 或 OpenAI 会针对常见数据中心段实施版权或风控拦截。而原生 IP（归属地与注册信息一致、或家宽 ASN）则更容易通过检测。</p>
      <h2 id="dns">二、机场常用的 DNS 解锁是怎么回事</h2>
      <p>由于原生家宽 IP 成本极高，许多机场会采用“专线落地 + 特定流媒体域名 DNS 劫持到解锁机”的方式，让用户无需更换节点即可观看对应地区流媒体。更多应用场景请查看<a href="${prefix}recommend/streaming/index.html">流媒体解锁机场推荐</a>与<a href="${prefix}recommend/ai/index.html">AI 服务节点推荐</a>。</p>
    `,
    relatedLinks: [
      { label: "流媒体解锁机场推荐", href: "recommend/streaming/index.html" },
      { label: "AI 服务专用机场推荐", href: "recommend/ai/index.html" }
    ]
  }
];

export const ARTICLES: ArticleEntry[] = [...BASE_ARTICLES, ...EXTRA_ARTICLES];
