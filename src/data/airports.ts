export interface Plan {
  id: string;
  name: string;
  price: number;
  currency: string;
  billingCycle: "monthly" | "quarterly" | "yearly" | "one-time";
  monthlyGb: number;
  trafficText: string;
  multiplier: number;
  verified: boolean;
  notes?: string;
}

export interface Airport {
  id: string;
  name: string;
  slug: string;
  description: string;
  lineType: string;
  officialUrl?: string;
  affiliateUrl?: string;
  startingPrice?: number;
  currency?: string;
  plans: Plan[];
  protocols: string[];
  regions: string[];
  deviceLimit?: string;
  aiSupport?: string[];
  streamingSupport?: string[];
  advantages: string[];
  disadvantages: string[];
  suitableFor: string[];
  categories: Array<"budget" | "premium" | "beginner" | "stable" | "ai" | "streaming">;
  sources: string[];
  lastVerified?: string;
  testStatus: "tested" | "official-data" | "unverified";
  stabilityNote: string;
}

export const AIRPORTS: Airport[] = [
  {
    id: "qingyunti",
    name: "青云梯 (QingYunTi)",
    slug: "qingyunti",
    description:
      "运营多年的老牌专线机场，公开资料显示其全面采用 IPLC/IEPL 内网专线架构，支持多端设备并发且主打 1.0x 倍率计费。",
    lineType: "IPLC / IEPL 内网专线",
    startingPrice: 25,
    currency: "¥",
    plans: [
      {
        id: "qyt-vip1",
        name: "VIP1 月付套餐",
        price: 25,
        currency: "¥",
        billingCycle: "monthly",
        monthlyGb: 150,
        trafficText: "150GB / 月（1.0x 倍率）",
        multiplier: 1,
        verified: true
      },
      {
        id: "qyt-vip2",
        name: "VIP2 月付套餐",
        price: 45,
        currency: "¥",
        billingCycle: "monthly",
        monthlyGb: 300,
        trafficText: "300GB / 月（1.0x 倍率）",
        multiplier: 1,
        verified: true
      },
      {
        id: "qyt-year-lite",
        name: "青云·诀（限量年付）",
        price: 96,
        currency: "¥",
        billingCycle: "yearly",
        monthlyGb: 80,
        trafficText: "80GB / 月（年付约 ¥96，限量）",
        multiplier: 1,
        verified: true,
        notes: "年付套餐不参与月付每 GB 榜直接横向排序"
      }
    ],
    protocols: ["Shadowsocks", "Trojan（具体节点协议以订阅为准）"],
    regions: ["香港", "日本", "新加坡", "美国", "台湾"],
    deviceLimit: "公开资料显示不限制同时在线设备数（以官方最新条款为准）",
    aiSupport: ["ChatGPT", "Claude（具体解锁节点以实时状态为准）"],
    streamingSupport: ["Netflix", "Disney+", "YouTube"],
    advantages: [
      "采用 IPLC/IEPL 内网专线架构，公开资料口碑偏向稳定",
      "常规套餐按 1.0x 倍率计费，流量换算直观",
      "支持主流 Clash、Shadowrocket、sing-box 客户端订阅"
    ],
    disadvantages: [
      "本站尚未完成独立晚高峰实测，实际峰值速率尚未核实",
      "官方域名可能随网络环境动态轮换，需注意防伪"
    ],
    suitableFor: ["追求专线稳定性的日常用户", "需要多设备同时在线的用户", "AI 与流媒体常规使用者"],
    categories: ["premium", "stable", "ai", "streaming"],
    sources: [
      "公开社区评测与历史套餐整理（2025–2026）",
      "第三方机场导航公开归档资料"
    ],
    lastVerified: "2026-12-01",
    testStatus: "official-data",
    stabilityNote: "专线架构冗余度较高，但本站尚未执行长期连续可用率实测。"
  },
  {
    id: "fatcat",
    name: "肥猫云 (FatCAT)",
    slug: "fatcat",
    description:
      "由中转升级为全 IEPL 专线的机场品牌，节点覆盖地区较广，入门月付价格与流量配额较为均衡。",
    lineType: "IEPL 专线",
    startingPrice: 20,
    currency: "¥",
    plans: [
      {
        id: "fc-basic",
        name: "基础月付套餐",
        price: 20,
        currency: "¥",
        billingCycle: "monthly",
        monthlyGb: 120,
        trafficText: "120GB / 月（1.0x 倍率参考）",
        multiplier: 1,
        verified: true
      },
      {
        id: "fc-std",
        name: "标准月付套餐",
        price: 40,
        currency: "¥",
        billingCycle: "monthly",
        monthlyGb: 300,
        trafficText: "300GB / 月（1.0x 倍率参考）",
        multiplier: 1,
        verified: true
      },
      {
        id: "fc-year",
        name: "年付加强版",
        price: 96,
        currency: "¥",
        billingCycle: "yearly",
        monthlyGb: 60,
        trafficText: "60GB / 月（年付约 ¥96）",
        multiplier: 1,
        verified: true,
        notes: "年付周期，折合月均约 ¥8"
      }
    ],
    protocols: ["Shadowsocks", "Trojan（具体以订阅下发为准）"],
    regions: ["香港", "日本", "台湾", "新加坡", "美国", "韩国", "英国", "德国", "法国"],
    deviceLimit: "尚未核实（部分公开资料提及支持多设备，建议购前查看官网）",
    aiSupport: ["ChatGPT", "Gemini（以实际落地 IP 状态为准）"],
    streamingSupport: ["Netflix", "Disney+", "YouTube"],
    advantages: [
      "覆盖地区包含亚洲主力与欧美多国节点，选择面较广",
      "¥20/月 120GB 的月付门槛适合先短期试用再决定",
      "已升级 IEPL 专线架构，晚高峰理论抗拥堵能力优于普通公网直连"
    ],
    disadvantages: [
      "设备并发限制与部分冷门地区倍率细节尚未核实",
      "本站尚未完成独立测速验证"
    ],
    suitableFor: ["需要多国冷门地区节点的用户", "希望月付 ¥20 档位体验专线的用户", "新手入门尝试"],
    categories: ["budget", "beginner", "ai", "streaming"],
    sources: [
      "公开社区评测与套餐价格整理（2025–2026）"
    ],
    lastVerified: "2026-12-01",
    testStatus: "official-data",
    stabilityNote: "公开资料显示其已全面切换 IEPL 专线，具体晚高峰丢包率尚未核实。"
  },
  {
    id: "flyingbird",
    name: "FlyingBird (飞鸟机场)",
    slug: "flyingbird",
    description:
      "成名于 2022 年底的中高端 IPLC 专线机场（注意与低价直连的“飞鸟云”区分），主打轻量入门到重度流量的阶梯月付套餐。",
    lineType: "IPLC 专线",
    startingPrice: 15,
    currency: "¥",
    plans: [
      {
        id: "fb-bronze",
        name: "青铜月付套餐",
        price: 15,
        currency: "¥",
        billingCycle: "monthly",
        monthlyGb: 100,
        trafficText: "100GB / 月",
        multiplier: 1,
        verified: true
      },
      {
        id: "fb-silver",
        name: "白银月付套餐",
        price: 30,
        currency: "¥",
        billingCycle: "monthly",
        monthlyGb: 200,
        trafficText: "200GB / 月",
        multiplier: 1,
        verified: true
      },
      {
        id: "fb-gold",
        name: "黄金月付套餐",
        price: 75,
        currency: "¥",
        billingCycle: "monthly",
        monthlyGb: 500,
        trafficText: "500GB / 月",
        multiplier: 1,
        verified: true
      }
    ],
    protocols: ["Shadowsocks", "VLESS（专属客户端或通用订阅）"],
    regions: ["香港", "日本", "新加坡", "美国", "台湾"],
    deviceLimit: "公开资料显示不限制同时在线设备数",
    aiSupport: ["ChatGPT", "Claude"],
    streamingSupport: ["Netflix", "Disney+", "YouTube"],
    advantages: [
      "月付起步 ¥15（100GB），是专线机场中较低的月付试错门槛",
      "支持季付/半年付/年付阶梯折扣，灵活性高",
      "公开资料显示流媒体与 AI 解锁支持度较好"
    ],
    disadvantages: [
      "名称容易与“飞鸟云（一元机场）”混淆，购买前需核对官网",
      "本站尚未完成独立节点测速与长期稳定性采样"
    ],
    suitableFor: ["预算 ¥15–30/月想体验 IPLC 专线的用户", "Clash / Shadowrocket 新手", "流媒体与 AI 轻中度用户"],
    categories: ["budget", "beginner", "stable", "streaming", "ai"],
    sources: [
      "公开社区整理与历史定价记录（2025–2026）"
    ],
    lastVerified: "2026-12-01",
    testStatus: "official-data",
    stabilityNote: "IPLC 专线定位，实际连通率与峰值带宽尚未经过本站实测。"
  },
  {
    id: "cyberguard",
    name: "CyberGuard",
    slug: "cyberguard",
    description:
      "海外团队运营的多线路混合专线机场，公开资料显示其采用深港、广港 IEPL 及沪日 IPLC 多入口冗余，适合大流量月付需求。",
    lineType: "多入口 IEPL / IPLC 混合专线",
    startingPrice: 32,
    currency: "¥",
    plans: [
      {
        id: "cg-std",
        name: "标准月付套餐",
        price: 32,
        currency: "¥",
        billingCycle: "monthly",
        monthlyGb: 350,
        trafficText: "350GB / 月（约 ¥0.09/GB）",
        multiplier: 1,
        verified: true
      },
      {
        id: "cg-pro",
        name: "高速 / 企业月付套餐",
        price: 55,
        currency: "¥",
        billingCycle: "monthly",
        monthlyGb: 500,
        trafficText: "500GB / 月起（具体以官网档位为准）",
        multiplier: 1,
        verified: false,
        notes: "更高档位流量配额尚未核实，不参与自动性价比排序"
      }
    ],
    protocols: ["Shadowsocks", "Trojan（具体以订阅为准）"],
    regions: ["香港", "日本", "新加坡", "美国", "台湾"],
    deviceLimit: "公开资料显示不限制同时在线设备数",
    aiSupport: ["ChatGPT", "Claude（以实际落地状态为准）"],
    streamingSupport: ["Netflix", "YouTube", "Disney+"],
    advantages: [
      "标准月付 ¥32 给到 350GB 流量，大流量月付单价在专线中较具竞争力",
      "多入口（深港/广港/沪日）设计理论上有助于单入口故障时切换",
      "不限制同时在线设备数，适合多设备用户"
    ],
    disadvantages: [
      "高阶套餐流量与峰值速率限制细节尚未核实",
      "起步月付 ¥32，对极轻度用户而言门槛略高"
    ],
    suitableFor: ["每月流量需求 250GB 以上的中重度用户", "需要多入口专线冗余的远程办公者", "高性价比大流量专线需求"],
    categories: ["premium", "stable", "ai"],
    sources: [
      "公开评测文章与套餐价格整理（2025–2026）"
    ],
    lastVerified: "2026-12-01",
    testStatus: "official-data",
    stabilityNote: "多入口 IEPL/IPLC 架构在公开资料中评价偏稳，但本站尚未进行实测。"
  },
  {
    id: "feiniaoyun",
    name: "飞鸟云（公有云直连参考）",
    slug: "feiniaoyun",
    description:
      "定位极致低价的公有云直连机场代表（常被归类为一元机场类型），适合作为备用节点或低成本测试，不建议作为主力稳定梯子。",
    lineType: "公有云直连（AWS 等）",
    startingPrice: 10,
    currency: "¥",
    plans: [
      {
        id: "fny-m1",
        name: "月付 200GB 套餐",
        price: 10,
        currency: "¥",
        billingCycle: "monthly",
        monthlyGb: 200,
        trafficText: "200GB / 月（直连）",
        multiplier: 1,
        verified: true
      },
      {
        id: "fny-y1",
        name: "年付 50GB/月 档",
        price: 12,
        currency: "¥",
        billingCycle: "yearly",
        monthlyGb: 50,
        trafficText: "50GB / 月（年付约 ¥12）",
        multiplier: 1,
        verified: true,
        notes: "超低价年付仅建议作备用"
      },
      {
        id: "fny-once",
        name: "不限时 600GB 流量包",
        price: 20,
        currency: "¥",
        billingCycle: "one-time",
        monthlyGb: 600,
        trafficText: "600GB 总量（一次性不限时）",
        multiplier: 1,
        verified: true,
        notes: "一次性流量包，不计入月付性价比排行"
      }
    ],
    protocols: ["Hysteria2", "VLESS"],
    regions: ["日本", "美国", "新加坡", "香港（直连节点变动较频繁）"],
    deviceLimit: "公开资料显示不限设备数",
    aiSupport: ["部分直连 IP 可能触发人机验证，稳定性尚未核实"],
    streamingSupport: ["YouTube（Netflix 原生解锁稳定性尚未核实）"],
    advantages: [
      "价格极低，月付 ¥10 / 200GB 或年付 ¥12 试错成本极小",
      "支持 Hysteria2、VLESS 等较新传输协议",
      "提供一次性不限时流量包，适合极低频备用场景"
    ],
    disadvantages: [
      "直连线路在晚高峰及敏感时期易受波动或 IP 封锁影响",
      "需经常手动更新订阅或切换节点，对纯新手不够省心"
    ],
    suitableFor: ["寻找低成本备用梯子的老手", "预算极有限的轻量测试用户", "熟悉 Hysteria2/VLESS 客户端的折腾玩家"],
    categories: ["budget"],
    sources: [
      "公开社区归档与 GitHub 发布页信息整理（2025–2026）"
    ],
    lastVerified: "2026-12-01",
    testStatus: "official-data",
    stabilityNote: "直连公有云节点稳定性明显弱于 IEPL 专线，仅建议作备用。"
  }
];

export function getBestMonthlyPerGb(airport: Airport): number | null {
  const valid = airport.plans.filter(
    (p) => p.billingCycle === "monthly" && p.verified && p.monthlyGb > 0 && p.price > 0
  );
  if (valid.length === 0) return null;
  let best = Infinity;
  for (const p of valid) {
    const effectiveGb = p.monthlyGb / (p.multiplier || 1);
    const unit = p.price / effectiveGb;
    if (unit < best) best = unit;
  }
  return Number.isFinite(best) ? best : null;
}

export function getStatusLabel(status: Airport["testStatus"]): string {
  switch (status) {
    case "tested":
      return "已完成实测";
    case "official-data":
      return "公开资料整理（未实测）";
    default:
      return "尚未核实";
  }
}
