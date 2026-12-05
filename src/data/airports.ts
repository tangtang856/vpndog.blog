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
    id: "invisible",
    name: "隐形人",
    slug: "invisible",
    description:
      "主打 IEPL 纯专线网络架构，标配 144GB 月度入门流量，面向跨境电商、AI 工具与晚高峰稳定性要求较高的用户。",
    lineType: "IEPL 纯专线",
    affiliateUrl: "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    startingPrice: 24,
    currency: "¥",
    plans: [
      {
        id: "inv-entry",
        name: "入门月付套餐",
        price: 24,
        currency: "¥",
        billingCycle: "monthly",
        monthlyGb: 144,
        trafficText: "144GB / 月",
        multiplier: 1,
        verified: true
      }
    ],
    protocols: ["尚未核实（支持主流 Clash / Shadowrocket 订阅）"],
    regions: ["香港", "日本", "新加坡", "美国（具体节点清单以官网为准）"],
    deviceLimit: "尚未核实",
    aiSupport: ["ChatGPT", "Claude"],
    streamingSupport: ["Netflix", "YouTube", "主流流媒体"],
    advantages: [
      "IEPL 纯专线架构，晚高峰抗拥堵能力较强",
      "入门档位即提供 144GB 月度流量（约 ¥0.167/GB）",
      "支持 ChatGPT 与主流流媒体解锁"
    ],
    disadvantages: [
      "高阶多档位套餐与设备并发数上限尚未核实",
      "本站尚未完成独立节点测速采样"
    ],
    suitableFor: ["跨境电商与涉外办公团队", "ChatGPT 与 Claude 重度用户", "追求晚高峰稳定的影音用户"],
    categories: ["premium", "stable", "ai", "streaming"],
    sources: ["https://jiediantuijian.shop 公开收录价格与流量资料"],
    lastVerified: "2026-12-05",
    testStatus: "official-data",
    stabilityNote: "IEPL 纯专线架构，公开资料定位主打晚高峰低丢包。"
  },
  {
    id: "breezenet",
    name: "微风网络 Breezenet",
    slug: "breezenet",
    description:
      "以 ¥8/月起超低起步价提供 200GB 大流量的 IEPL/IPLC 专线服务，支持 VLESS 协议，兼具低门槛与高流量性价比。",
    lineType: "IEPL/IPLC 专线",
    affiliateUrl: "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    startingPrice: 8,
    currency: "¥",
    plans: [
      {
        id: "bn-entry",
        name: "入门套餐",
        price: 8,
        currency: "¥",
        billingCycle: "monthly",
        monthlyGb: 200,
        trafficText: "200GB / 月（约 ¥0.04/GB）",
        multiplier: 1,
        verified: true
      }
    ],
    protocols: ["VLESS"],
    regions: ["亚太及欧美常用地区（具体以订阅为准）"],
    deviceLimit: "尚未核实",
    aiSupport: ["AI 工具（具体以实时节点解锁状态为准）"],
    streamingSupport: ["高清流媒体"],
    advantages: [
      "¥8/月起即可获得 200GB 流量，每 GB 成本低至 ¥0.04",
      "采用 IEPL/IPLC 专线网络并支持 VLESS 协议",
      "新手试错门槛极低"
    ],
    disadvantages: [
      "部分老旧 Clash 内核不支持 VLESS，需使用 Clash Verge / Shadowrocket / sing-box",
      "高阶套餐与设备并发数细节尚未核实"
    ],
    suitableFor: ["新手小白入门第一站", "高性价比大流量需求用户", "日常高清流媒体与 AI 工具使用者"],
    categories: ["budget", "beginner", "ai", "streaming"],
    sources: ["https://jiediantuijian.shop 公开收录价格与流量资料"],
    lastVerified: "2026-12-05",
    testStatus: "official-data",
    stabilityNote: "IEPL/IPLC 主干线路架构，实际峰值速率尚未在本站实测。"
  },
  {
    id: "twilight",
    name: "暮光网络",
    slug: "twilight",
    description:
      "部署覆盖亚太及欧美的专线节点，采用 VLESS 协议体系，入门套餐提供 ¥20/月 120GB 流量，适合日常 4K 视频与多设备办公。",
    lineType: "专线节点",
    affiliateUrl: "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    startingPrice: 20,
    currency: "¥",
    plans: [
      {
        id: "tw-entry",
        name: "基础月付套餐",
        price: 20,
        currency: "¥",
        billingCycle: "monthly",
        monthlyGb: 120,
        trafficText: "120GB / 月（约 ¥0.167/GB）",
        multiplier: 1,
        verified: true
      }
    ],
    protocols: ["VLESS"],
    regions: ["亚太", "欧美（具体以节点列表为准）"],
    deviceLimit: "尚未核实",
    aiSupport: ["尚未核实"],
    streamingSupport: ["YouTube 4K 日常播放"],
    advantages: [
      "专线节点架构，120GB 起步流量满足日常办公与 4K 观影",
      "全面支持 VLESS 现代安全协议"
    ],
    disadvantages: [
      "详细套餐梯度与设备限制尚未核实",
      "本站尚未执行晚高峰实测"
    ],
    suitableFor: ["学生党与预算均衡用户", "YouTube 4K 日常播放与办公需求"],
    categories: ["budget", "beginner", "streaming"],
    sources: ["https://jiediantuijian.shop 公开收录价格与流量资料"],
    lastVerified: "2026-12-05",
    testStatus: "official-data",
    stabilityNote: "专线节点定位，晚高峰实际抖动数据尚未核实。"
  },
  {
    id: "flycat",
    name: "飞猫云",
    slug: "flycat",
    description:
      "采用 IEPL/IPLC 专线与优质中转混合调度链路，折合 ¥7/月起提供 150GB 流量，支持新手一键导入客户端。",
    lineType: "IEPL/IPLC / 优质中转线路",
    affiliateUrl: "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    startingPrice: 7,
    currency: "¥",
    plans: [
      {
        id: "fc-entry",
        name: "入门参考档（年付折算约 ¥7/月起）",
        price: 7,
        currency: "¥",
        billingCycle: "monthly",
        monthlyGb: 150,
        trafficText: "150GB / 月（年付折算约 ¥7/月，约 ¥0.047/GB）",
        multiplier: 1,
        verified: true,
        notes: "参考报价含年付折算口径，下单请以官网实时月付/年付标价为准"
      }
    ],
    protocols: ["尚未核实（支持主流一键导入客户端）"],
    regions: ["常用亚太与欧美节点（以官网为准）"],
    deviceLimit: "尚未核实",
    aiSupport: ["尚未核实"],
    streamingSupport: ["高清视频播放"],
    advantages: [
      "入门折算价格低（约 ¥7/月起），含 150GB 流量",
      "IEPL/IPLC 与优质中转混合调度，兼顾成本与体验",
      "提供一键导入订阅，新手友好"
    ],
    disadvantages: [
      "¥7/月为年付折算参考，单月付原价需在官网核对",
      "具体协议清单与设备并发限制尚未核实"
    ],
    suitableFor: ["预算有限的学生党与新手入门", "日常网络浏览与高清视频播放"],
    categories: ["budget", "beginner"],
    sources: ["https://jiediantuijian.shop 公开收录价格与流量资料"],
    lastVerified: "2026-12-05",
    testStatus: "official-data",
    stabilityNote: "专线与中转混合调度，具体晚高峰连通率尚未核实。"
  },
  {
    id: "worryfree",
    name: "无忧",
    slug: "worryfree",
    description:
      "主打 20 元以内 IPLC 专线体验的服务，起步 ¥19/月提供 100GB 月度流量，适合轻中度日常办公学习。",
    lineType: "IPLC",
    affiliateUrl: "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    startingPrice: 19,
    currency: "¥",
    plans: [
      {
        id: "wf-entry",
        name: "基础月付套餐",
        price: 19,
        currency: "¥",
        billingCycle: "monthly",
        monthlyGb: 100,
        trafficText: "100GB / 月（约 ¥0.19/GB）",
        multiplier: 1,
        verified: true
      }
    ],
    protocols: ["尚未核实"],
    regions: ["常用地区（具体以官网为准）"],
    deviceLimit: "尚未核实",
    aiSupport: ["尚未核实"],
    streamingSupport: ["尚未核实"],
    advantages: [
      "¥19/月即可体验 IPLC 专线架构",
      "100GB 月流量适合轻中度办公学习与网页查阅"
    ],
    disadvantages: [
      "协议明细、地区覆盖与设备限制尚未核实",
      "本站尚未完成实测"
    ],
    suitableFor: ["预算在 20 元以内且追求专线质量的用户", "轻中度日常办公学习"],
    categories: ["budget", "beginner", "stable"],
    sources: ["https://jiediantuijian.shop 公开收录价格与流量资料"],
    lastVerified: "2026-12-05",
    testStatus: "official-data",
    stabilityNote: "IPLC 专线定位，实际表现尚未在本站采样。"
  },
  {
    id: "civet",
    name: "灵猫",
    slug: "civet",
    description:
      "采用 IPLC 专线架构，起步 ¥25/月提供 150GB 月度流量，面向对稳定性有较高要求的办公人群与 4K 流媒体用户。",
    lineType: "IPLC",
    affiliateUrl: "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    startingPrice: 25,
    currency: "¥",
    plans: [
      {
        id: "cv-entry",
        name: "基础月付套餐",
        price: 25,
        currency: "¥",
        billingCycle: "monthly",
        monthlyGb: 150,
        trafficText: "150GB / 月（约 ¥0.167/GB）",
        multiplier: 1,
        verified: true
      }
    ],
    protocols: ["尚未核实"],
    regions: ["常用亚太与欧美节点（以官网为准）"],
    deviceLimit: "尚未核实",
    aiSupport: ["尚未核实"],
    streamingSupport: ["4K 流媒体"],
    advantages: [
      "IPLC 专线架构，150GB 起步流量充足",
      "适合白领日常办公与 4K 流媒体观看"
    ],
    disadvantages: [
      "支持协议、AI 解锁与多端限制细节尚未核实"
    ],
    suitableFor: ["对稳定性有较高要求的白领与办公人员", "4K 流媒体剧迷"],
    categories: ["premium", "stable", "streaming"],
    sources: ["https://jiediantuijian.shop 公开收录价格与流量资料"],
    lastVerified: "2026-12-05",
    testStatus: "official-data",
    stabilityNote: "IPLC 专线架构，长期稳定率尚未经本站实测。"
  },
  {
    id: "flashleap",
    name: "闪跃 FlashLeap",
    slug: "flashleap",
    description:
      "主打 IPLC 纯专线低延迟体验，起步 ¥24/月提供 150GB 月度流量，面向外服联机游戏与对晚高峰延迟敏感的用户。",
    lineType: "IPLC 纯专线",
    affiliateUrl: "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    startingPrice: 24,
    currency: "¥",
    plans: [
      {
        id: "fl-entry",
        name: "基础月付套餐",
        price: 24,
        currency: "¥",
        billingCycle: "monthly",
        monthlyGb: 150,
        trafficText: "150GB / 月（约 ¥0.16/GB）",
        multiplier: 1,
        verified: true
      }
    ],
    protocols: ["尚未核实"],
    regions: ["亚太低延迟及常用地区（以官网为准）"],
    deviceLimit: "尚未核实",
    aiSupport: ["尚未核实"],
    streamingSupport: ["尚未核实"],
    advantages: [
      "IPLC 纯专线定位，主打低延迟与晚高峰稳定性",
      "¥24/月 150GB（约 ¥0.16/GB）在纯专线中单价较合理"
    ],
    disadvantages: [
      "游戏加速实际丢包率与协议支持清单尚未核实"
    ],
    suitableFor: ["外服联机游戏玩家", "对延迟与晚高峰稳定性极度敏感者"],
    categories: ["premium", "stable"],
    sources: ["https://jiediantuijian.shop 公开收录价格与流量资料"],
    lastVerified: "2026-12-05",
    testStatus: "official-data",
    stabilityNote: "IPLC 纯专线架构，晚高峰延迟尚未经过本站实测。"
  },
  {
    id: "firefly",
    name: "萤火虫（Firefly）",
    slug: "firefly",
    description:
      "轻量级高性价比入门选择，采用优质线路架构，¥8/月起提供 60GB 月度流量，适合轻度查阅资料与学生群体。",
    lineType: "优质线路",
    affiliateUrl: "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    startingPrice: 8,
    currency: "¥",
    plans: [
      {
        id: "ff-entry",
        name: "轻量月付套餐",
        price: 8,
        currency: "¥",
        billingCycle: "monthly",
        monthlyGb: 60,
        trafficText: "60GB / 月（约 ¥0.133/GB）",
        multiplier: 1,
        verified: true
      }
    ],
    protocols: ["尚未核实"],
    regions: ["常用节点地区（以官网为准）"],
    deviceLimit: "尚未核实",
    aiSupport: ["尚未核实"],
    streamingSupport: ["尚未核实"],
    advantages: [
      "¥8/月极低月付门槛，适合轻度网页查阅与学术检索",
      "单 GB 折算约 ¥0.133，浪费少"
    ],
    disadvantages: [
      "60GB 流量不适合重度 4K 视频下载",
      "底层线路是否为 IEPL/IPLC 尚未核实"
    ],
    suitableFor: ["轻度上网、查阅资料与日常交流", "预算有限的学生群体"],
    categories: ["budget", "beginner"],
    sources: ["https://jiediantuijian.shop 公开收录价格与流量资料"],
    lastVerified: "2026-12-05",
    testStatus: "official-data",
    stabilityNote: "公开资料标注为优质线路，具体传输架构尚未核实。"
  },
  {
    id: "kuajie",
    name: "跨界",
    slug: "kuajie",
    description:
      "采用全专线架构，起步 ¥20/月提供 120GB 月度流量，适合跨境电商、多任务跨设备办公与追求简洁连接的用户。",
    lineType: "全专线架构",
    affiliateUrl: "https://vip02.kuajieaff.com/#/?code=gUdHVaoC",
    startingPrice: 20,
    currency: "¥",
    plans: [
      {
        id: "kj-entry",
        name: "基础月付套餐",
        price: 20,
        currency: "¥",
        billingCycle: "monthly",
        monthlyGb: 120,
        trafficText: "120GB / 月（约 ¥0.167/GB）",
        multiplier: 1,
        verified: true
      }
    ],
    protocols: ["尚未核实"],
    regions: ["常用地区（以官网为准）"],
    deviceLimit: "尚未核实（定位支持多任务跨设备办公）",
    aiSupport: ["尚未核实"],
    streamingSupport: ["尚未核实"],
    advantages: [
      "全专线架构，¥20/月 120GB 门槛适中",
      "定位兼顾跨境电商与多设备日常办公"
    ],
    disadvantages: [
      "协议细节、AI 与流媒体解锁清单尚未核实"
    ],
    suitableFor: ["跨境电商、多任务跨设备办公", "追求极简轻量连接的用户"],
    categories: ["premium", "stable"],
    sources: ["https://jiediantuijian.shop 公开收录价格与流量资料"],
    lastVerified: "2026-12-05",
    testStatus: "official-data",
    stabilityNote: "全专线架构定位，实际连通率尚未在本站实测。"
  },
  {
    id: "flyv",
    name: "飞V",
    slug: "flyv",
    description:
      "主打极致低预算入门，优化线路起步仅 ¥4.9/月即可获得 100GB 月度流量，适合学生党及作为主力机场的备用线路。",
    lineType: "优化线路",
    affiliateUrl: "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    startingPrice: 4.9,
    currency: "¥",
    plans: [
      {
        id: "fv-entry",
        name: "极简入门套餐",
        price: 4.9,
        currency: "¥",
        billingCycle: "monthly",
        monthlyGb: 100,
        trafficText: "100GB / 月（约 ¥0.049/GB）",
        multiplier: 1,
        verified: true
      }
    ],
    protocols: ["尚未核实"],
    regions: ["常用地区（以官网为准）"],
    deviceLimit: "尚未核实",
    aiSupport: ["尚未核实"],
    streamingSupport: ["尚未核实"],
    advantages: [
      "¥4.9/月 100GB，月付试错与备用成本极低",
      "每 GB 成本仅约 ¥0.049"
    ],
    disadvantages: [
      "优化线路在晚高峰的表现通常弱于 IEPL/IPLC 专线",
      "详细协议与设备限制尚未核实"
    ],
    suitableFor: ["学生与预算极低人群", "作为备用网络以防主力断连"],
    categories: ["budget"],
    sources: ["https://jiediantuijian.shop 公开收录价格与流量资料"],
    lastVerified: "2026-12-05",
    testStatus: "official-data",
    stabilityNote: "优化线路定位，建议优先作为低成本备用或轻量使用。"
  },
  {
    id: "laddercloud",
    name: "梯子云 LadderCloud",
    slug: "laddercloud",
    description:
      "采用优化中转/专线架构，起步 ¥25/月提供 125GB 月度流量，面向重度音视频播放、大流量下载与多设备分享场景。",
    lineType: "优化中转/专线",
    affiliateUrl: "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    startingPrice: 25,
    currency: "¥",
    plans: [
      {
        id: "lc-entry",
        name: "基础月付套餐",
        price: 25,
        currency: "¥",
        billingCycle: "monthly",
        monthlyGb: 125,
        trafficText: "125GB / 月（约 ¥0.20/GB）",
        multiplier: 1,
        verified: true
      }
    ],
    protocols: ["尚未核实"],
    regions: ["常用地区（以官网为准）"],
    deviceLimit: "尚未核实（定位支持多设备分享）",
    aiSupport: ["尚未核实"],
    streamingSupport: ["重度音视频平台"],
    advantages: [
      "优化中转/专线结合，适合大流量与多设备分享",
      "计费清晰（125GB / 月）"
    ],
    disadvantages: [
      "每 GB 折算 ¥0.20 略高于部分同价位专线，具体高阶套餐尚未核实"
    ],
    suitableFor: ["大流量下载与多设备分享", "日常重度音视频与社交平台"],
    categories: ["stable", "streaming"],
    sources: ["https://jiediantuijian.shop 公开收录价格与流量资料"],
    lastVerified: "2026-12-05",
    testStatus: "official-data",
    stabilityNote: "优化中转/专线架构，实际峰值速度尚未实测。"
  },
  {
    id: "wavenet",
    name: "浪网 WaveNet",
    slug: "wavenet",
    description:
      "提供自研客户端优化线路，起步 ¥30/月包含 150GB 月度流量，面向追求高品质自研客户端体验与高码率视频的用户。",
    lineType: "自研客户端优化线路",
    affiliateUrl: "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    startingPrice: 30,
    currency: "¥",
    plans: [
      {
        id: "wn-entry",
        name: "基础月付套餐",
        price: 30,
        currency: "¥",
        billingCycle: "monthly",
        monthlyGb: 150,
        trafficText: "150GB / 月（约 ¥0.20/GB）",
        multiplier: 1,
        verified: true
      }
    ],
    protocols: ["自研客户端优化线路（通用订阅兼容情况尚未核实）"],
    regions: ["常用地区（以官网为准）"],
    deviceLimit: "尚未核实",
    aiSupport: ["尚未核实"],
    streamingSupport: ["高码率视频"],
    advantages: [
      "配备自研客户端优化线路，降低新手手动配置门槛",
      "150GB 月度起步流量满足高码率视频需求"
    ],
    disadvantages: [
      "¥30/月起步价相对偏高，且第三方通用客户端兼容细节尚未核实"
    ],
    suitableFor: ["高码率视频与重度网络使用群体", "追求高品质自研线路与大流量者"],
    categories: ["premium", "beginner", "streaming"],
    sources: ["https://jiediantuijian.shop 公开收录价格与流量资料"],
    lastVerified: "2026-12-05",
    testStatus: "official-data",
    stabilityNote: "自研客户端优化线路，实际速率与跨平台兼容性尚未核实。"
  },
  {
    id: "lingdong",
    name: "灵动云",
    slug: "lingdong",
    description:
      "主打简单省心的优化节点服务，起步 ¥20/月提供 100GB 月度流量，适合日常办公与轻度影音娱乐。",
    lineType: "优化节点",
    affiliateUrl: "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    startingPrice: 20,
    currency: "¥",
    plans: [
      {
        id: "ld-entry",
        name: "基础月付套餐",
        price: 20,
        currency: "¥",
        billingCycle: "monthly",
        monthlyGb: 100,
        trafficText: "100GB / 月（约 ¥0.20/GB）",
        multiplier: 1,
        verified: true
      }
    ],
    protocols: ["尚未核实"],
    regions: ["常用地区（以官网为准）"],
    deviceLimit: "尚未核实",
    aiSupport: ["尚未核实"],
    streamingSupport: ["轻度影音娱乐"],
    advantages: [
      "¥20/月 100GB 套餐结构简单直观",
      "适合不想折腾复杂参数的日常办公用户"
    ],
    disadvantages: [
      "协议明细与是否包含内网专线尚未核实"
    ],
    suitableFor: ["追求简单省心与流量均衡的用户", "日常办公与影音轻度娱乐"],
    categories: ["beginner"],
    sources: ["https://jiediantuijian.shop 公开收录价格与流量资料"],
    lastVerified: "2026-12-05",
    testStatus: "official-data",
    stabilityNote: "优化节点定位，详细线路底层与实测数据尚未核实。"
  },
  {
    id: "globalcloud",
    name: "全球云",
    slug: "globalcloud",
    description:
      "采用中转优化架构，起步 ¥20/月提供 120GB 月度流量，定位日常网络浏览、音视频流媒体及中等流量办公。",
    lineType: "中转优化",
    affiliateUrl: "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    startingPrice: 20,
    currency: "¥",
    plans: [
      {
        id: "gc-entry",
        name: "基础月付套餐",
        price: 20,
        currency: "¥",
        billingCycle: "monthly",
        monthlyGb: 120,
        trafficText: "120GB / 月（约 ¥0.167/GB）",
        multiplier: 1,
        verified: true
      }
    ],
    protocols: ["尚未核实"],
    regions: ["常用地区（以官网为准）"],
    deviceLimit: "尚未核实",
    aiSupport: ["尚未核实"],
    streamingSupport: ["音视频流媒体"],
    advantages: [
      "¥20/月 120GB（约 ¥0.167/GB），流量与价格均衡",
      "中转优化线路满足日常浏览与流媒体需求"
    ],
    disadvantages: [
      "协议列表、设备限制与高阶套餐细节尚未核实"
    ],
    suitableFor: ["日常网络浏览与音视频流媒体", "中等流量使用需求的上班族与学生"],
    categories: ["budget", "streaming"],
    sources: ["https://jiediantuijian.shop 公开收录价格与流量资料"],
    lastVerified: "2026-12-05",
    testStatus: "official-data",
    stabilityNote: "中转优化线路，具体晚高峰表现尚未在本站实测。"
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
