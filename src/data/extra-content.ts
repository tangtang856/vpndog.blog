import type { ArticleEntry } from "./content.js";

const TODAY = "2026-12-05";

interface GuideSeed {
  slug: string;
  title: string;
  categoryLabel: string;
  keywords: string;
  quickAnswer: string;
  sections: Array<{ heading: string; paragraphs: string[] }>;
}

const EXTRA_GUIDE_SEEDS: GuideSeed[] = [
  {
    slug: "clash-nyanpasu-windows",
    title: "Windows 端 Clash Nyanpasu 安装与机场订阅导入教程",
    categoryLabel: "Windows 教程",
    keywords: "Clash Nyanpasu,Windows机场教程,Mihomo内核",
    quickAnswer: "Clash Nyanpasu 是基于 Mihomo 内核的开源桌面客户端，支持多内核切换与规则分流，导入订阅后开启系统代理即可使用。",
    sections: [
      { heading: "一、安装与内核选择", paragraphs: ["从 GitHub 官方 Release 下载对应 Windows x64 安装包，安装后可在内核管理中确认已启用 Mihomo 核心以兼容 VLESS 与 Hysteria2 协议。"] },
      { heading: "二、导入订阅与开启代理", paragraphs: ["在“订阅”页面粘贴机场提供的 Clash 订阅链接并点击导入，随后进入“代理”页选择地区节点并测试延迟，最后在主页开启系统代理开关。"] },
      { heading: "三、常见问题排查", paragraphs: ["若出现无法更新订阅，可检查系统时间是否准确，或先临时切换直连/代理更新模式重试。"] }
    ]
  },
  {
    slug: "v2rayn-windows-guide",
    title: "Windows 端 v2rayN 使用教程：VLESS 与机场订阅配置",
    categoryLabel: "Windows 教程",
    keywords: "v2rayN教程,Windows VLESS,机场客户端",
    quickAnswer: "v2rayN 是 Windows 上轻量稳定的老牌开源客户端，原生支持 Xray/sing-box 核心，适合导入 VLESS、Trojan 与 Shadowsocks 订阅。",
    sections: [
      { heading: "一、下载完整包（含核心）", paragraphs: ["下载 v2rayN 时建议选择带有 `With-Core` 字样的压缩包，解压到非中文路径即可运行，无需复杂安装步骤。"] },
      { heading: "二、添加订阅分组", paragraphs: ["点击顶部菜单“订阅分组 → 订阅分组设置 → 添加”，填入别名与机场订阅 URL，随后点击“更新全部订阅（不通过代理）”。"] },
      { heading: "三、启用自动配置系统代理", paragraphs: ["在底部状态栏将系统代理设为“自动配置系统代理”，路由模式选择“绕过大陆”，即可实现国内直连与海外分流。"] }
    ]
  },
  {
    slug: "sing-box-windows-guide",
    title: "Windows 端 sing-box 图形客户端与 JSON 配置入门",
    categoryLabel: "Windows 教程",
    keywords: "sing-box教程,Windows代理,TUN模式",
    quickAnswer: "sing-box 具有单核跨平台、内存占用低及全面支持 Hysteria2/VLESS-Reality 的特点，配合 GUI 前端或机场转换后的配置即可在 Windows 运行。",
    sections: [
      { heading: "一、获取 sing-box 配置文件", paragraphs: ["部分机场已直接提供 sing-box 格式订阅；若仅提供通用订阅，可使用本地或可信前端将节点转换为 sing-box JSON 配置。"] },
      { heading: "二、启用 TUN 虚拟网卡模式", paragraphs: ["sing-box 的 TUN 模式可以接管浏览器之外的命令行、终端与桌面软件流量，建议以管理员权限运行客户端。"] }
    ]
  },
  {
    slug: "clashx-meta-macos",
    title: "macOS 端 ClashX.Meta 使用教程：轻量化菜单栏代理配置",
    categoryLabel: "macOS 教程",
    keywords: "ClashX.Meta,macOS机场教程,Mac客户端",
    quickAnswer: "ClashX.Meta 保留了 macOS 菜单栏的极简交互体验，同时底层升级为 Mihomo 内核，兼容新版机场协议。",
    sections: [
      { heading: "一、安装与系统权限授予", paragraphs: ["将应用拖入“应用程序”文件夹后首次运行，按提示授予网络代理修改权限即可在顶部状态栏看到小猫图标。"] },
      { heading: "二、托管配置与出站模式", paragraphs: ["点击菜单栏图标 → 配置 → 托管配置 → 管理，添加机场订阅地址并更新；日常建议保持“规则判断”出站模式。"] }
    ]
  },
  {
    slug: "mihomo-party-macos",
    title: "macOS 端 Mihomo Party 客户端配置与 TUN 模式教程",
    categoryLabel: "macOS 教程",
    keywords: "Mihomo Party,macOS客户端,Clash配置",
    quickAnswer: "Mihomo Party 提供直观的图形界面与内置覆写功能，适合在 macOS 上快速管理多个机场订阅与自定义分流规则。",
    sections: [
      { heading: "一、导入订阅并切换内核模式", paragraphs: ["在“订阅管理”中粘贴 URL 导入后，可在“代理组”中按延迟测速挑选香港、日本或新加坡节点。"] },
      { heading: "二、终端与开发工具兼容", paragraphs: ["开启虚拟网卡（TUN）后，Mac 终端内的 `git`、`curl` 与 Homebrew 可自动走代理分流，无需额外导出环境变量。"] }
    ]
  },
  {
    slug: "linux-clash-verge-guide",
    title: "Linux 桌面端（Ubuntu/Debian）Clash Verge Rev 安装教程",
    categoryLabel: "Linux 教程",
    keywords: "Linux机场教程,Ubuntu Clash,Clash Verge",
    quickAnswer: "在 Ubuntu/Debian 桌面环境下，直接安装 `.deb` 或 `.AppImage` 版 Clash Verge Rev，即可与 Windows/macOS 保持一致的订阅体验。",
    sections: [
      { heading: "一、安装软件包", paragraphs: ["使用 `sudo apt install ./clash-verge_*.deb` 安装后启动应用，在桌面环境网络设置中可配合系统代理或 TUN 模式工作。"] },
      { heading: "二、命令行代理环境变量", paragraphs: ["若未开启 TUN 模式，可在 `~/.bashrc` 或 `~/.zshrc` 中设置 `http_proxy` 与 `https_proxy` 指向 `http://127.0.0.1:7897`。"] }
    ]
  },
  {
    slug: "ubuntu-sing-box-cli",
    title: "Ubuntu 服务器/无桌面环境 sing-box 命令行配置指南",
    categoryLabel: "Linux 教程",
    keywords: "Ubuntu代理,sing-box命令行,Linux梯子",
    quickAnswer: "无桌面 Linux 服务器可通过 `apt` 或官方二进制安装 `sing-box`，配合 `systemd` 守护进程长期稳定运行。",
    sections: [
      { heading: "一、放置配置文件", paragraphs: ["将转换好的 `config.json` 放入 `/etc/sing-box/config.json`，并使用 `sing-box check -c /etc/sing-box/config.json` 验证语法正确性。"] },
      { heading: "二、启动 systemd 服务", paragraphs: ["执行 `sudo systemctl enable --now sing-box` 即可开机自启，并通过 `journalctl -u sing-box -f` 查看实时日志。"] }
    ]
  },
  {
    slug: "openwrt-passwall-guide",
    title: "OpenWrt 软路由 PassWall 订阅导入与分流基础教程",
    categoryLabel: "路由器教程",
    keywords: "OpenWrt,PassWall教程,软路由机场",
    quickAnswer: "在 OpenWrt 路由器上安装 PassWall 后，只需在“节点订阅”填入机场链接并开启“中国列表以外”分流，即可实现全屋设备免配置上网。",
    sections: [
      { heading: "一、订阅节点拉取", paragraphs: ["进入 PassWall → 节点订阅 → 添加订阅，填入机场通用订阅链接并勾选自动更新，点击“手动订阅”拉取节点。"] },
      { heading: "二、DNS 与分流模式建议", paragraphs: ["日常家庭使用建议设为“大陆白名单”或“GFW 列表”模式，并保持路由器的系统时间与 NTP 服务器同步。"] }
    ]
  },
  {
    slug: "openwrt-openclash-guide",
    title: "OpenWrt OpenClash 配置指南：Meta 内核与规则集设置",
    categoryLabel: "路由器教程",
    keywords: "OpenClash教程,OpenWrt,软路由Clash",
    quickAnswer: "OpenClash 支持直接导入机场的 Clash YAML 订阅，配合 Meta 内核与 Fake-IP 模式可兼顾多协议兼容与低 DNS 解析延迟。",
    sections: [
      { heading: "一、切换 Meta 内核", paragraphs: ["在 OpenClash → 插件设置 → 版本更新中确保已下载并启用 Meta 内核，以支持 VLESS 与 Hysteria2 节点。"] },
      { heading: "二、配置订阅与更新", paragraphs: ["在“配置文件订阅”中添加机场 Clash 链接并启用“自动更新”，随后点击“启动 OpenClash”即可接管局域网设备流量。"] }
    ]
  },
  {
    slug: "ros-router-proxy-notes",
    title: "旁路由（网关模式）接入机场代理的网络拓扑与避坑要点",
    categoryLabel: "路由器教程",
    keywords: "旁路由代理,网关模式,家庭网络",
    quickAnswer: "旁路由适合不想改动主路由拨号的家庭网络：将需要代理设备的网关与 DNS 指向旁路由 IP，即可实现无感分流且不影响其他人使用。",
    sections: [
      { heading: "一、正确设置网关与 DNS", paragraphs: ["在单臂旁路由模式下，关闭旁路由 DHCP，仅在需要代理的手机/电视上手动将默认网关和 DNS 设为旁路由地址。"] },
      { heading: "二、防回环与性能检查", paragraphs: ["注意开启旁路由防火墙的 IP 动态伪装（Masquerade），避免部分设备无法访问国内网站或出现异步路由丢包。"] }
    ]
  },
  {
    slug: "v2rayng-android-guide",
    title: "Android 端 v2rayNG 使用教程：订阅更新与路由分流设置",
    categoryLabel: "Android 教程",
    keywords: "v2rayNG教程,安卓VPN,VLESS",
    quickAnswer: "v2rayNG 界面极简、省电且协议支持全面，在安卓手机导入订阅后开启“绕过局域网及中国大陆地址”即可日常使用。",
    sections: [
      { heading: "一、添加订阅", paragraphs: ["点击左上角菜单 → 订阅分组设置 → 右上角 `+`，输入备注和机场通用订阅链接，返回主界面点击右上角“更新订阅”。"] },
      { heading: "二、测试真连接延迟", paragraphs: ["点击右上角三点菜单中的“测试全部配置真连接”，优先选择有数值返回且延迟较低的节点点击底部启动。"] }
    ]
  },
  {
    slug: "nekobox-android-guide",
    title: "Android 端 NekoBox for Android 安装与多协议节点配置",
    categoryLabel: "Android 教程",
    keywords: "NekoBox教程,安卓代理,sing-box",
    quickAnswer: "NekoBox 基于 sing-box 内核，对 Hysteria2、TUIC 与 VLESS-Reality 支持良好，适合追求新协议与稳定性的安卓用户。",
    sections: [
      { heading: "一、导入订阅分组", paragraphs: ["在分组页点击右上角新建分组，类型选择“订阅”，填入链接并开启自动更新即可同步节点。"] },
      { heading: "二、规则集分流", paragraphs: ["在路由设置中启用默认绕过大陆规则，即可保证国内 App 正常直连不耗费机场流量。"] }
    ]
  },
  {
    slug: "surfboard-android-guide",
    title: "Android 端 Surfboard 冲浪板客户端订阅导入教程",
    categoryLabel: "Android 教程",
    keywords: "Surfboard教程,安卓梯子,冲浪板",
    quickAnswer: "Surfboard 兼容类 Surge 托管配置格式，界面简洁稳定，适合机场直接提供 Surfboard 专属订阅链接的用户。",
    sections: [
      { heading: "一、导入托管配置", paragraphs: ["在机场后台复制 Surfboard 格式链接，打开 App 进入“配置 → 从 URL 导入”，下载完成后选中即可启动。"] },
      { heading: "二、策略组切换", paragraphs: ["在“代理”页可针对不同节点组分别测速并切换香港、日本或美国落地节点。"] }
    ]
  },
  {
    slug: "sing-box-android-guide",
    title: "Android 端 sing-box 官方客户端基础配置指南",
    categoryLabel: "Android 教程",
    keywords: "sing-box安卓,安卓代理教程,SFA",
    quickAnswer: "sing-box for Android（SFA）是官方原版客户端，内存占用极低，适合导入标准 sing-box JSON 配置文件。",
    sections: [
      { heading: "一、添加远程 Profile", paragraphs: ["在 Profiles 页面点击 New，选择 Remote 并填入机场提供的 sing-box 订阅链接，开启 Auto Update。"] },
      { heading: "二、启动与查看日志", paragraphs: ["回到 Dashboard 点击 Enable 授权 VPN 权限，可通过 Logs 页实时确认分流规则命中情况。"] }
    ]
  },
  {
    slug: "stash-ios-guide",
    title: "iOS 端 Stash 客户端使用教程：Clash 规则无缝迁移苹果设备",
    categoryLabel: "iOS 教程",
    keywords: "Stash教程,iOS Clash,苹果代理",
    quickAnswer: "Stash 是 iOS 上兼容 Clash Meta 规则体系的客户端，可以直接使用你为 Windows/Mac 准备的 Clash 订阅链接。",
    sections: [
      { heading: "一、从 URL 下载配置", paragraphs: ["在 Stash 首页点击当前配置 → 从 URL 下载，粘贴机场 Clash 订阅链接即可完成规则与节点同步。"] },
      { heading: "二、开启按需连接与分流", paragraphs: ["建议在设置中开启“覆写”或保持默认 Rule 模式，让国内流量直连、海外与 AI 流量按策略组自动分流。"] }
    ]
  },
  {
    slug: "quantumult-x-ios-guide",
    title: "iOS 端 Quantumult X（圈 X）订阅与分流基础教程",
    categoryLabel: "iOS 教程",
    keywords: "Quantumult X教程,圈X,iOS梯子",
    quickAnswer: "Quantumult X（圈 X）适合进阶 iOS 用户，通过配置远程节点订阅（server_remote）与分流规则（filter_remote）实现精细化控制。",
    sections: [
      { heading: "一、添加节点资源", paragraphs: ["点击右下角风车图标 → 节点 → 引用（资源），点击右上角 `+` 粘贴机场提供的圈 X 订阅链接并启用。"] },
      { heading: "二、运行模式选择", paragraphs: ["日常使用将右下角主按钮长按切换为“分流模式（Rule-based）”，避免全部流量走代理导致国内应用变慢。"] }
    ]
  },
  {
    slug: "loon-ios-guide",
    title: "iOS 端 Loon 客户端订阅导入与策略组配置入门",
    categoryLabel: "iOS 教程",
    keywords: "Loon教程,iOS代理,苹果客户端",
    quickAnswer: "Loon 是一款界面直观、性能稳定的 iOS 网络工具，支持直接导入机场托管配置或手动添加节点订阅。",
    sections: [
      { heading: "一、导入订阅", paragraphs: ["打开 Loon → 配置 → 订阅 → 添加节点订阅，粘贴机场链接后即可自动拉取节点列表。"] },
      { heading: "二、插件与分流", paragraphs: ["日常只需开启默认分流规则，将出站模式设为“自动分流”即可满足流媒体与 AI 访问需求。"] }
    ]
  },
  {
    slug: "sing-box-ios-guide",
    title: "iOS 端 sing-box (SFI) 官方客户端免费安装与导入教程",
    categoryLabel: "iOS 教程",
    keywords: "sing-box iOS,SFI教程,免费苹果代理",
    quickAnswer: "sing-box 官方在非国区 App Store 提供免费客户端（SFI），只要机场支持 sing-box 格式订阅，即可零客户端费用在 iPhone 上使用。",
    sections: [
      { heading: "一、下载与导入配置", paragraphs: ["使用非大陆 Apple ID 在 App Store 搜索 `sing-box VT` 安装后，在 Profiles 中添加 Remote 订阅 URL。"] },
      { heading: "二、开启服务", paragraphs: ["在 Dashboard 开启连接并允许添加 VPN 配置，即可在 iPhone 上使用 VLESS/Hysteria2 等协议。"] }
    ]
  },
  {
    slug: "telegram-proxy-setup",
    title: "Telegram 电报客户端无法连接？代理与系统分流设置教程",
    categoryLabel: "应用教程",
    keywords: "Telegram代理,电报连不上,SOCKS5",
    quickAnswer: "开启 Clash/Shadowrocket 等客户端的“系统代理”或“TUN 模式”通常即可让 Telegram 正常连接；若桌面端仍转圈，可在 Telegram 设置中手动填写本地 SOCKS5 端口。",
    sections: [
      { heading: "一、桌面端手动指定本地代理", paragraphs: ["打开 Telegram Desktop → Settings → Advanced → Connection type → Use custom proxy → 选择 SOCKS5，主机填 `127.0.0.1`，端口填客户端本地端口（如 Clash Verge 默认 `7897`）。"] },
      { heading: "二、移动端排查", paragraphs: ["iOS/Android 若已开启 VPN 图标仍无法连接，请检查分流规则中是否包含 Telegram 的 IP 段（如 `91.108.0.0/16` 与 `149.154.0.0/16`）。"] }
    ]
  },
  {
    slug: "discord-voice-proxy",
    title: "Discord 语音频道卡顿与 UDP 转发（TUN 模式）设置教程",
    categoryLabel: "应用教程",
    keywords: "Discord语音代理,UDP转发,TUN模式",
    quickAnswer: "Discord 语音通话依赖 UDP 协议，普通浏览器系统代理仅转发 HTTP/TCP 流量，必须开启客户端的 TUN 虚拟网卡模式并确保节点支持 UDP。",
    sections: [
      { heading: "一、开启 TUN 模式", paragraphs: ["在 Clash Verge Rev 或 Mihomo Party 中开启 TUN 模式，使 Discord 桌面客户端的 UDP 语音包能够进入代理隧道。"] },
      { heading: "二、选择低延迟节点", paragraphs: ["语音通话对抖动敏感，建议优先选择香港、日本或新加坡的 IEPL/IPLC 专线节点，而非跨洲高延迟节点。"] }
    ]
  },
  {
    slug: "github-git-ssh-proxy",
    title: "GitHub 克隆与 git push 走机场代理设置教程（HTTPS 与 SSH）",
    categoryLabel: "开发教程",
    keywords: "Git代理设置,GitHub加速,SSH走代理",
    quickAnswer: "在终端配置 `git config --global http.https://github.com.proxy` 即可让 HTTPS 仓库走本地代理端口；SSH 协议则可通过 `~/.ssh/config` 配合 `ProxyCommand` 转发。",
    sections: [
      { heading: "一、HTTPS 方式设置 Git 代理", paragraphs: ["执行 `git config --global http.https://github.com.proxy http://127.0.0.1:7897`（端口按你客户端实际端口调整），只针对 GitHub 生效，不影响国内 Gitee/GitLab。"] },
      { heading: "二、SSH 方式设置代理", paragraphs: ["在 `~/.ssh/config` 中为 `Host github.com` 添加 `ProxyCommand connect -S 127.0.0.1:7897 %h %p`（Windows Git Bash 自带 `connect` 工具）。"] }
    ]
  },
  {
    slug: "steam-store-region-proxy",
    title: "Steam 商店与社区无法访问？规则分流与节点地区注意事项",
    categoryLabel: "应用教程",
    keywords: "Steam社区代理,Steam商店,游戏分流",
    quickAnswer: "访问 Steam 社区建议开启规则分流，同时将下载服务器保持直连；切勿在短时间内频繁跨区切换节点登录商店或购买，以免触发账号红信风控。",
    sections: [
      { heading: "一、社区访问与下载分流", paragraphs: ["多数标准 Clash 规则集已将 `steamcommunity.com` 纳入代理、将游戏下载 CDN 保持直连，这样既能打开创意工坊又不浪费机场流量。"] },
      { heading: "二、账号地区锁定提醒", paragraphs: ["登录与钱包地区需与节点归属地保持一致，建议固定使用对应地区节点。"] }
    ]
  },
  {
    slug: "chatgpt-app-proxy-rules",
    title: "ChatGPT 网页端与桌面客户端节点分流及地区解锁设置",
    categoryLabel: "AI 教程",
    keywords: "ChatGPT节点设置,OpenAI分流,AI代理",
    quickAnswer: "使用 ChatGPT 需避开香港节点并关闭浏览器残留缓存；建议在客户端策略组中为 OpenAI 单独指定日本、新加坡或美国可用节点。",
    sections: [
      { heading: "一、单独指定 AI 策略组", paragraphs: ["在 Clash/Shadowrocket 中将 `OpenAI` / `AI` 策略组手动固定为美区或日区可用节点，避免自动测速切到香港节点导致报错。"] },
      { heading: "二、桌面客户端注意开启 TUN", paragraphs: ["macOS/Windows 版 ChatGPT 官方桌面应用有时不完全遵循系统代理，开启 TUN 模式可确保正常连接。"] }
    ]
  },
  {
    slug: "netflix-4k-dns-settings",
    title: "Netflix 4K 缓冲慢或仅看自制剧？节点与 DNS 分流排查",
    categoryLabel: "流媒体教程",
    keywords: "Netflix 4K,流媒体解锁,DNS设置",
    quickAnswer: "若只能搜到 Netflix 自制剧（如《怪奇物语》），说明当前节点 IP 已被识别为机房 IP；请切换支持原生或 DNS 解锁的日本、新加坡或美国节点。",
    sections: [
      { heading: "一、检查客户端 DNS 模式", paragraphs: ["使用 Clash/Shadowrocket 时尽量保持内置 Fake-IP 或规则自带 DNS，不要在系统网卡强行写死不支持海外解锁的公共 DNS。"] },
      { heading: "二、码率与流量提醒", paragraphs: ["Netflix 4K 码率约每小时消耗 5–7GB 流量，观看前请确认套餐流量与节点倍率（优选 1.0x）。"] }
    ]
  },
  {
    slug: "lan-sharing-proxy-setup",
    title: "电脑开启“允许局域网连接”让手机/Switch/PS5 共享机场代理",
    categoryLabel: "进阶教程",
    keywords: "允许局域网连接,Switch代理,PS5代理",
    quickAnswer: "在 Clash Verge 等桌面客户端开启“允许局域网连接（Allow LAN）”，然后把手机或游戏机的 HTTP 代理指向电脑局域网 IP 和端口即可共享网络。",
    sections: [
      { heading: "一、电脑端开启允许局域网", paragraphs: ["打开客户端设置，勾选“允许局域网连接”，记录电脑在当前 Wi-Fi 下的内网 IP（如 `192.168.1.105`）与混合端口（如 `7897`）。"] },
      { heading: "二、移动设备或游戏机配置", paragraphs: ["在手机 Wi-Fi 或 Switch 网络设置中将代理设为“手动”，服务器填电脑 IP，端口填 `7897`，同时确保电脑防火墙放行该端口。"] }
    ]
  }
];

interface BlogSeed {
  slug: string;
  title: string;
  categoryLabel: string;
  keywords: string;
  quickAnswer: string;
  s1Title: string;
  s1Body: string;
  s2Title: string;
  s2Body: string;
}

const EXTRA_BLOG_SEEDS: BlogSeed[] = [
  // A. 地区节点与线路深度解析 (20)
  {
    slug: "hongkong-node-pros-cons",
    title: "香港机场节点优缺点解析：低延迟主力与 AI 限制说明",
    categoryLabel: "节点解析",
    keywords: "香港节点,机场节点,低延迟",
    quickAnswer: "香港节点物理距离近、延迟最低，是日常网页与高清视频主力；但绝大多数香港 IP 不支持 ChatGPT 与 Claude 访问。",
    s1Title: "一、为什么香港节点延迟最低",
    s1Body: "对于内地大部分地区宽带，流量经深港或广港入口进入香港机房的物理光缆距离最短，配合 IEPL/IPLC 专线时延迟常可控制在极低水平，网页首屏加载非常迅速。",
    s2Title: "二、使用香港节点需要注意什么",
    s2Body: "由于 OpenAI、Anthropic 等 AI 平台未向香港地区开放服务，日常需在代理客户端中将 AI 域名分流至日本、新加坡或美国节点。"
  },
  {
    slug: "japan-node-selection-guide",
    title: "日本机场节点怎么选？东京、大阪与 AI/流媒体兼顾要点",
    categoryLabel: "节点解析",
    keywords: "日本节点,东京节点,ChatGPT节点",
    quickAnswer: "日本节点延迟仅次于香港，且同时支持 ChatGPT、Claude 与日区流媒体/游戏，是目前综合实用度最高的地区之一。",
    s1Title: "一、东京与大阪节点差异",
    s1Body: "东京机房带宽资源最集中，常见于各大专线机场的主力落地；大阪节点在部分运营商路由下偶尔表现更稳，适合作为东京节点的备份。",
    s2Title: "二、避坑提示",
    s2Body: "部分低价直连日本 VPS 在晚高峰容易出现国际出口拥堵，若需晚高峰稳定看 4K 视频，建议优先选择带 IEPL/IPLC 或沪日专线的服务。"
  },
  {
    slug: "singapore-node-routing-explained",
    title: "新加坡机场节点体验指南：为什么有时会“绕美国”？",
    categoryLabel: "节点解析",
    keywords: "新加坡节点,绕美问题,专线节点",
    quickAnswer: "新加坡适合东南亚办公、AI 与流媒体解锁；但部分未做优化的公网直连新加坡节点会出现路由先绕道美国再回新加坡的高延迟现象。",
    s1Title: "一、直连绕美与专线直达的区别",
    s1Body: "传统公网廉价机房常采用普通国际带宽，导致内地过去走绕美路径（延迟飙升至 250ms+）；而经过广港/深港中转或 IEPL 专线落地的新加坡节点则走亚洲直达路径。",
    s2Title: "二、适用场景",
    s2Body: "新加坡节点对 ChatGPT、Claude 及东南亚电商后台兼容性较好，适合作为香港与日本之外的第三主力地区。"
  },
  {
    slug: "usa-node-west-vs-east",
    title: "美国机场节点美西与美东区别：AI 稳定性与延迟对比",
    categoryLabel: "节点解析",
    keywords: "美国节点,美西节点,ChatGPT",
    quickAnswer: "美西（洛杉矶/圣何塞）延迟显著低于美东（纽约/阿什本），日常使用首选美西；美区节点对 OpenAI 与美区流媒体兼容性通常最好。",
    s1Title: "一、美西与美东的物理延迟差距",
    s1Body: "跨境海底光缆主要登陆美国西海岸，因此美西节点延迟通常比美东低 60–90ms，打开网页和终端拉取代码体感更轻快。",
    s2Title: "二、什么时候必须选美国节点",
    s2Body: "当你遇到亚洲节点被 AI 平台临时风控、或需要访问仅限美区 IP 的流媒体/海外开发者服务时，美国节点是最稳妥的兜底选择。"
  },
  {
    slug: "taiwan-node-streaming-guide",
    title: "台湾机场节点特点：繁中流媒体与原生 IP 需求解析",
    categoryLabel: "节点解析",
    keywords: "台湾节点,动画疯,原生IP",
    quickAnswer: "台湾节点主要服务于巴哈姆特动画疯、台区 Netflix/Disney+ 及繁体中文地区业务，优质台湾原生 IP 带宽成本较高。",
    s1Title: "一、台区节点为什么较少见大带宽低价盘",
    s1Body: "台湾本土商业宽带与原生段 IP 采购成本高于香港与美国，因此部分高性价比机场仅提供少量台区解锁节点，或对特定节点设置倍率。",
    s2Title: "二、使用建议",
    s2Body: "若非观看台区专属版权内容，日常浏览可优先使用香港或日本节点以节省带宽拥堵。"
  },
  {
    slug: "korea-node-gaming-guide",
    title: "韩国机场节点适合什么场景？韩服游戏与韩区服务解析",
    categoryLabel: "节点解析",
    keywords: "韩国节点,韩服节点,游戏加速",
    quickAnswer: "韩国节点主要用于韩服游戏、韩国本土购物或流媒体服务，首尔机房直连华北/华东路由较好，但并非所有机场都常备韩国线路。",
    s1Title: "一、首尔节点网络特点",
    s1Body: "部分经由海缆直达首尔的中转或专线节点延迟表现优秀，但面向通用大众的性价比机场往往只覆盖港、日、新、美四大主力地区。",
    s2Title: "二、游戏用户提醒",
    s2Body: "若主打外服联机游戏，除了地区外还需确认客户端开启 TUN 模式且节点支持 UDP 转发。"
  },
  {
    slug: "europe-uk-de-nl-nodes",
    title: "英国、德国与荷兰欧洲节点有什么用？跨境办公与欧区服务指南",
    categoryLabel: "节点解析",
    keywords: "欧洲节点,英国节点,德国节点",
    quickAnswer: "欧洲节点（英/德/荷）物理延迟较高，不适合作为日常刷视频主力，但对于欧洲跨境电商、BBC iPlayer 及欧洲学术资源不可或缺。",
    s1Title: "一、英德荷三大欧洲机房定位",
    s1Body: "英国伦敦适合英区流媒体与金融办公；德国法兰克福是欧洲互联中心，路由覆盖广；荷兰节点常用于欧洲业务与常规数据检索。",
    s2Title: "二、选购建议",
    s2Body: "欧洲节点带宽长途传输成本差异大，使用前记得查看节点名称旁是否有高倍率标识。"
  },
  {
    slug: "turkey-argentina-nodes-explained",
    title: "土耳其、阿根廷等小众地区节点有什么作用？",
    categoryLabel: "节点解析",
    keywords: "土耳其节点,阿根廷节点,小众节点",
    quickAnswer: "小众地区节点主要用于特定海外数字服务的区域定价验证、本地化内容测试及小语种站点访问，不适合作为日常高速主力。",
    s1Title: "一、为什么小众节点延迟高且不稳定",
    s1Body: "南美、中东等地距离中国大陆极远，且多为 DNS 解锁或二级中转落地，延迟常在 300ms 以上。",
    s2Title: "二、理性使用提示",
    s2Body: "小众节点随时可能因上游机房变动下线，切勿仅因为某机场标榜“覆盖 50 个国家”就作为主要购买依据。"
  },
  {
    slug: "bgp-entry-explained",
    title: "机场宣传的“BGP 多线入口”是什么意思？实际作用解析",
    categoryLabel: "线路技术",
    keywords: "BGP入口,多线中转,机场线路",
    quickAnswer: "BGP 多线入口能让电信、联通、移动不同运营商用户都能就近接入国内机房，减少跨网丢包，是中转与专线机场稳定性的重要基础。",
    s1Title: "一、单线入口与 BGP 多线的区别",
    s1Body: "如果某机场只有单线电信入口，移动或联通宽带用户在晚高峰跨网连入就会明显卡顿；BGP 入口会自动匹配三网最优路由。",
    s2Title: "二、如何判断多入口冗余",
    s2Body: "拥有华南（深/广）与华东（沪）多个 BGP 入口的专线机场，在单个城市机房维护时也能快速切换备用入口。"
  },
  {
    slug: "shenzhen-hk-vs-shanghai-jp",
    title: "深港/广港专线与沪日专线有什么区别？不同地区用户怎么选",
    categoryLabel: "线路技术",
    keywords: "深港专线,沪日专线,IEPL",
    quickAnswer: "华南及西南用户连深港/广港入口延迟最低；华东及华北用户连沪日入口或京/津周边入口往往体验更佳。",
    s1Title: "一、地理距离决定首跳延迟",
    s1Body: "上海用户先连广州入口再跳香港，会比直接走沪日专线多出一段国内长途骨干网延迟；反之广州用户走深港入口只需数毫秒即可出境。",
    s2Title: "二、客户端测速挑选原则",
    s2Body: "导入订阅后使用客户端延迟测试，在自己当前宽带环境下挑选实测延迟最低且稳定的入口组即可。"
  },
  {
    slug: "direct-vs-relay-packet-loss",
    title: "公网直连与中转线路在晚高峰为什么差距这么大？",
    categoryLabel: "线路技术",
    keywords: "公网直连,中转线路,晚高峰丢包",
    quickAnswer: "家用宽带的国际公网出口在晚间 20:00–23:00 面临严重拥堵与 QoS 限速，直连流量首当其冲；而商业中转与内网专线绕开了普通家用拥堵段。",
    s1Title: "一、晚高峰拥堵的物理本质",
    s1Body: "晚间海量跨国视频、游戏与商业流量集中涌向有限的公网国际出口带宽，普通民用带宽优先级较低，导致直连节点丢包率飙升。",
    s2Title: "二、预算有限时的折中方案",
    s2Body: "如果预算有限，至少应选择带国内优质中转或入门级 IEPL/IPLC 的服务（如月付 ¥8–¥20 档位），尽量避免纯公网直连作为主力。"
  },
  {
    slug: "peak-hour-20-23-explained",
    title: "为什么机场白天跑满宽带，晚上 8 点到 11 点就卡顿？",
    categoryLabel: "故障与优化",
    keywords: "晚高峰卡顿,掉速排查,带宽超卖",
    quickAnswer: "白天测速满速但晚高峰卡顿，通常只有两个原因：一是线路本身为公网直连受国际出口拥堵影响，二是机场该节点严重超卖带宽。",
    s1Title: "一、区分出口拥堵与机场超卖",
    s1Body: "如果同一机场的所有地区节点在晚间同时延迟暴涨、无法打开网页，多半是入口带宽不足或公网拥堵；若只有单一热门节点卡顿，通常是单机负载过高。",
    s2Title: "二、选购避坑方法",
    s2Body: "不要轻信白天闲时的单次测速截图，务必在晚间 21:00 左右亲自用月付套餐测试实际网页打开与视频起播速度。"
  },
  {
    slug: "china-telecom-unicom-cmcc-guide",
    title: "电信、联通、移动宽带分别适合什么类型的机场线路？",
    categoryLabel: "线路技术",
    keywords: "移动宽带梯子,电信机场,联通节点",
    quickAnswer: "电信国际出口晚高峰拥堵最明显，最依赖 IEPL/IPLC 专线；联通直连兼容性相对最好；移动用户需特别注意避开纯电信单线入口的中转。",
    s1Title: "一、三网用户的选线痛点",
    s1Body: "移动宽带拥有庞大的用户基数但部分地区对 UDP 协议（如 Hysteria2）存在 QoS 限速；电信普通 163 骨干网晚高峰对直连 VPS 极不友好。",
    s2Title: "二、通用稳妥方案",
    s2Body: "无论使用哪家运营商，选择具备 BGP 多线入口的 IEPL/IPLC 专线（TCP/SS/Trojan/VLESS）通常兼容性最稳。"
  },
  {
    slug: "campus-network-airport-tips",
    title: "校园网与公司内网环境下使用机场与 VPN 的注意事项",
    categoryLabel: "场景指南",
    keywords: "校园网梯子,公司内网代理,端口封锁",
    quickAnswer: "校园网或企业防火墙常会屏蔽非标准 UDP 端口，此时优先使用基于 TCP 443 端口的 Trojan / VLESS 协议，成功率远高于纯 UDP 协议。",
    s1Title: "一、避开校园网 UDP 限速",
    s1Body: "许多高校网关会对高并发 UDP 流量限流，导致 Hysteria2 或游戏类代理频繁断连，切换到 TLS 伪装的 VLESS/Trojan 节点往往能立竿见影。",
    s2Title: "二、校园网认证与代理冲突",
    s2Body: "连接校园网登录认证页时请先关闭系统代理或开启客户端“绕过局域网”规则，完成认证后再启用代理。"
  },
  {
    slug: "residential-ip-vs-datacenter-ip",
    title: "家宽住宅 IP 与机房 IDC IP 在实际使用中的 4 个核心区别",
    categoryLabel: "基础知识",
    keywords: "住宅IP,双ISP,机房IP",
    quickAnswer: "机房 IP 带宽大、价格低，但容易被 ChatGPT、Netflix 等平台风控拦截；住宅/双 ISP IP 风控权重高、解锁能力强，但带宽成本昂贵。",
    s1Title: "一、风控识别逻辑",
    s1Body: "海外风控库会根据 IP 的 ASN 属性区分“数据中心（Hosting）”与“宽带运营商（ISP）”。大量用户共用的廉价机房 IP 极易触发人机验证。",
    s2Title: "二、普通用户的性价比取舍",
    s2Body: "没必要追求全节点都是昂贵的真家宽，只要机场在主力日/美落地配置了稳定的解锁机或双 ISP 出口，即可满足绝大多数日常需求。"
  },
  {
    slug: "dedicated-ip-when-needed",
    title: "普通用户需要购买昂贵的“独享 IP”节点吗？",
    categoryLabel: "选购指南",
    keywords: "独享IP,共享节点,跨境电商",
    quickAnswer: "95% 的日常查资料、看视频与轻中度 AI 用户不需要独享 IP；仅在跨境电商多账号防关联（如 TikTok 矩阵、Amazon 店铺）时才需要独立固定 IP。",
    s1Title: "一、共享机场节点的优势",
    s1Body: "共享节点分摊了昂贵的专线带宽成本，让你只需 ¥15–¥30/月就能享受高速专线。",
    s2Title: "二、什么场景才需要独享",
    s2Body: "如果你需要固定 IP 白名单登录公司内网或进行严格的跨境电商店铺运营，建议搭配专门的静态住宅代理或指纹浏览器。"
  },
  {
    slug: "multi-hop-relay-explained",
    title: "什么是机场的“落地机”与“入口机”？链路转发原理",
    categoryLabel: "线路技术",
    keywords: "入口机,落地机,专线转发",
    quickAnswer: "一条完整的专线机场线路通常由“国内入口机 + 跨境专线通道 + 海外落地机”三部分组成，入口决定连通性，落地决定解锁与出口 IP。",
    s1Title: "一、入口与落地各司其职",
    s1Body: "入口机负责接收你的本地加密连接；中间专线负责高速稳定跨境传输；海外落地机则负责访问最终目标网站并承担解锁任务。",
    s2Title: "二、为什么换地区不需要换入口",
    s2Body: "很多机场的香港、日本、美国节点其实共享同一个国内优质入口，只是后端转发到了不同国家的落地机。"
  },
  {
    slug: "ipv6-airport-nodes-explained",
    title: "机场支持 IPv6 有什么用？开启或关闭 IPv6 的利弊",
    categoryLabel: "线路技术",
    keywords: "IPv6代理,机场IPv6,DNS解析",
    quickAnswer: "部分仅支持 IPv4 的本地宽带若错误开启了客户端 IPv6 解析，反而会导致网页加载变慢；除非明确需要访问纯 IPv6 资源，日常保持默认即可。",
    s1Title: "一、IPv6 在流媒体解锁中的作用",
    s1Body: "部分海外落地服务器通过 IPv6 出口访问特定流媒体服务，可以避开拥挤的 IPv4 段。",
    s2Title: "二、本地网络排查建议",
    s2Body: "若遇到某些网站加载转圈十秒后才突然打开，可尝试在客户端设置中关闭 IPv6 选项对比测试。"
  },
  {
    slug: "airport-bandwidth-limit-explained",
    title: "机场宣传的“不限速”可信吗？峰值带宽与公平使用原则",
    categoryLabel: "选购指南",
    keywords: "不限速机场,带宽限制,公平使用",
    quickAnswer: "“不限速”通常指不对单用户硬性限死 10Mbps/50Mbps，但所有共享节点仍受物理服务器总带宽和并发人数限制，不存在无限带宽。",
    s1Title: "一、为什么不同时段速率会波动",
    s1Body: "同一台 1Gbps 或 2.5Gbps 端口的节点，当同时有数十人拉取 4K 视频时，单人可用带宽自然会动态分配。",
    s2Title: "二、理性看待测速图",
    s2Body: "对于日常 4K 视频（约需 25–40Mbps）和办公开发来说，晚高峰稳定跑出 50–100Mbps 远比闲时截图跑 1000Mbps 更有意义。"
  },
  {
    slug: "backup-airport-strategy",
    title: "为什么老用户都建议“主力专线 + 低价备用”双机场容灾？",
    categoryLabel: "选购指南",
    keywords: "备用机场,双机场容灾,防失联",
    quickAnswer: "没有任何单一机场能保证 100% 永不维护或永不被封锁；用一份主力专线搭配一个 ¥5–¥10/月或按量计费的备用机场，是成本最低的防断网方案。",
    s1Title: "一、单机场的风险盲区",
    s1Body: "当遇到特定敏感时期、上游机房光缆检修或机场后台临时迁移时，手头如果没有备用订阅，你将无法拉取新公告或更新配置。",
    s2Title: "二、高性价比容灾搭配思路",
    s2Body: "例如主力选择 隐形人、闪跃 FlashLeap 或微风网络等专线，再搭配一个飞V（¥4.9/月）或萤火虫（¥8/月）作为应急备用。"
  },

  // B. 协议、安全与底层技术 (20)
  {
    slug: "shadowsocks-2022-explained",
    title: "Shadowsocks 与 SS-2022 协议演进：为什么专线依然爱用它？",
    categoryLabel: "协议技术",
    keywords: "Shadowsocks,SS-2022,专线协议",
    quickAnswer: "虽然早期原版 SS 在公网直连下易被特征识别，但在不经过公网防火墙的 IEPL/IPLC 内网专线中，SS 与 SS-2022 因极低的 CPU 开销和低延迟依然是主力。",
    s1Title: "一、SS-2022 解决了什么问题",
    s1Body: "新一代 Shadowsocks-2022 引入了更严格的防重放攻击机制与现代 AEAD 密码套件，消除了旧版协议的历史安全隐患。",
    s2Title: "二、客户端支持情况",
    s2Body: "Clash Verge Rev（Mihomo）、Shadowrocket 与 sing-box 均已完整支持 SS-2022。"
  },
  {
    slug: "trojan-protocol-deep-dive",
    title: "Trojan 协议为什么抗封锁？TLS 伪装机制通俗解释",
    categoryLabel: "协议技术",
    keywords: "Trojan协议,TLS伪装,代理原理",
    quickAnswer: "Trojan 直接使用标准 TLS 1.3 加密握手并在 443 端口运行，外部审查设备看到的特征与访问普通 HTTPS 网站几乎完全一致。",
    s1Title: "一、为什么系统时间错了 Trojan 就连不上",
    s1Body: "TLS 证书验证要求客户端与服务器时间差在允许范围内，因此电脑时间不准是导致 Trojan/VLESS 全线超时的头号原因。",
    s2Title: "二、适用场景",
    s2Body: "Trojan 在公网中转和校园网环境下穿透力极强，兼容几乎所有主流客户端。"
  },
  {
    slug: "vless-xtls-vision-explained",
    title: "VLESS-XTLS-Vision 是什么？告别双重 TLS 嵌套的性能优化",
    categoryLabel: "协议技术",
    keywords: "VLESS,XTLS Vision,代理协议",
    quickAnswer: "传统代理在访问 HTTPS 网站时会导致“外层 TLS 套内层 TLS”的冗余加密开销；XTLS Vision 通过智能流控消除冗余加密并防止流量特征暴露。",
    s1Title: "一、为什么越来越多新机场转向 VLESS",
    s1Body: "VLESS 去掉了早期 VMess 对时间同步和冗余加密头的依赖，配合 Vision 流控在高速下载时 CPU 占用更低。",
    s2Title: "二、客户端提醒",
    s2Body: "如微风网络 Breezenet、暮光网络等支持 VLESS 的机场，请务必使用支持 Mihomo/Xray/sing-box 内核的客户端。"
  },
  {
    slug: "vless-reality-anti-detection",
    title: "VLESS Reality 协议原理解析：免域名证书的抗探测方案",
    categoryLabel: "协议技术",
    keywords: "VLESS Reality,抗探测,直连协议",
    quickAnswer: "Reality 允许代理服务器在无需自行购买域名和 TLS 证书的前提下，借用真实大型网站的 TLS 指纹响应主动探测，大幅提升直连线路生存率。",
    s1Title: "一、Reality 如何应对主动探测",
    s1Body: "当未授权的探测流量访问服务器 443 端口时，Reality 会将其无缝转发给真实的伪装目标网站，使探测者无法分辨真伪。",
    s2Title: "二、与专线的关系",
    s2Body: "Reality 主要提升公网直连与公网中转的抗封锁能力；若本身已是 IEPL 内网专线，则普通协议同样稳定。"
  },
  {
    slug: "hysteria2-udp-qos-guide",
    title: "Hysteria2 协议优缺点：弱网提速利器与运营商 UDP 限速应对",
    categoryLabel: "协议技术",
    keywords: "Hysteria2,QUIC协议,UDP限速",
    quickAnswer: "Hysteria2 基于 QUIC/UDP 传输，能在高丢包直连线路上暴力跑满带宽；但部分地区宽带对 UDP 限速严重，此时需切回 TCP/TLS 协议。",
    s1Title: "一、为什么直连机场偏爱 Hysteria2",
    s1Body: "传统 TCP 协议一旦遇到轻微丢包就会触发拥塞退避导致速度暴跌，而 Hysteria2 主动控制发包速率，大幅提升弱网吞吐量。",
    s2Title: "二、发现断流怎么办",
    s2Body: "如果你在移动宽带或校园网下发现 Hysteria2 节点经常几分钟断一次，多半是 UDP QoS 导致，建议切换 Trojan 或 VLESS-TCP 节点。"
  },
  {
    slug: "tuic-v5-protocol-overview",
    title: "TUIC v5 协议简介：QUIC 生态下的低延迟轻量方案",
    categoryLabel: "协议技术",
    keywords: "TUIC协议,QUIC,sing-box",
    quickAnswer: "TUIC 同样基于 QUIC，相比 Hysteria2 更侧重 0-RTT 握手与多路复用低延迟体验，目前在 sing-box 与 Clash Meta 生态中逐步普及。",
    s1Title: "一、TUIC 与 Hysteria2 的定位差异",
    s1Body: "Hysteria2 偏重高丢包环境下的带宽榨取，TUIC 则更强调遵守标准拥塞控制下的低首包延迟。",
    s2Title: "二、兼容性要求",
    s2Body: "老旧客户端不支持 TUIC，使用前需确认客户端内核已更新至支持 TUIC v5 的版本。"
  },
  {
    slug: "tun-mode-vs-system-proxy",
    title: "代理客户端的“系统代理”与“TUN 虚拟网卡模式”有什么区别？",
    categoryLabel: "使用技巧",
    keywords: "TUN模式,系统代理,Clash教程",
    quickAnswer: "“系统代理”只接管浏览器等遵循系统设置的软件；“TUN 模式”在系统底层创建虚拟网卡，能接管终端、桌面 App、游戏等几乎全部网络流量。",
    s1Title: "一、什么时候只开系统代理就够了",
    s1Body: "如果你平时只是用 Chrome/Edge 浏览网页、查资料或看 YouTube，系统代理资源占用更低且无需管理员权限。",
    s2Title: "二、什么时候必须开 TUN 模式",
    s2Body: "当你需要使用 Discord 语音、ChatGPT 桌面客户端、终端 `curl/git`（未配环境变量）或联机游戏时，开启 TUN 模式最省心。"
  },
  {
    slug: "fake-ip-vs-redir-host",
    title: "Clash 中的 Fake-IP 与 Redir-Host 模式有什么区别？",
    categoryLabel: "进阶技术",
    keywords: "Fake-IP,Redir-Host,Clash DNS",
    quickAnswer: "Fake-IP 通过在本地直接返回虚拟保留 IP（198.18.0.0/16）省去远端 DNS 等待，响应极快；Redir-Host 则先完成真实 DNS 解析再匹配规则，兼容性更传统。",
    s1Title: "一、Fake-IP 的速度优势与小瑕疵",
    s1Body: "Fake-IP 几乎没有 DNS 解析延迟，但如果你在关闭代理后浏览器仍缓存了 198.18.x.x 的假 IP，可能导致短暂打不开网页（刷新即可）。",
    s2Title: "二、一般用户建议",
    s2Body: "绝大多数机场提供的 Clash 配置已预设好推荐模式，非排查特殊局域网设备冲突时保持默认即可。"
  },
  {
    slug: "dns-leak-check-and-fix",
    title: "什么是 DNS 泄露？如何检测并防止真实解析地址暴露",
    categoryLabel: "安全隐私",
    keywords: "DNS泄露,DoH,隐私保护",
    quickAnswer: "DNS 泄露指代理流量虽走了海外节点，但域名解析请求却发给了本地运营商 DNS，可能导致部分平台风控或解析结果不准确。",
    s1Title: "一、如何自查 DNS 泄露",
    s1Body: "连上代理后访问公开的 DNS Leak Test 网站，查看返回的 DNS 服务器归属地是否与你当前使用的代理节点地区一致（或为海外公共 DoH）。",
    s2Title: "二、客户端防泄露配置",
    s2Body: "保持 Clash/sing-box 内置的远程 DoH 解析配置并启用规则分流，不要在浏览器中开启与客户端冲突的第三方 DoH 设置。"
  },
  {
    slug: "webrtc-ip-leak-prevention",
    title: "浏览器 WebRTC 泄露真实 IP 怎么办？Chrome 与 Edge 防护方法",
    categoryLabel: "安全隐私",
    keywords: "WebRTC泄露,IP隐私,浏览器设置",
    quickAnswer: "部分网站会通过浏览器的 WebRTC 协议探测你本机的局域网或公网真实 IP，在 Chrome/Edge 的 flags 或扩展中限制 WebRTC 即可防范。",
    s1Title: "一、WebRTC 为什么会绕过 HTTP 系统代理",
    s1Body: "WebRTC 用于网页音视频实时通信，默认可能尝试通过 UDP 直连打洞获取本地网络接口地址。",
    s2Title: "二、简单防护方案",
    s2Body: "使用 TUN 模式配合防 WebRTC 泄露浏览器扩展（或 Firefox 设置 `media.peerconnection.enabled`），即可有效阻断探测。"
  },
  {
    slug: "utls-fingerprint-explained",
    title: "客户端配置中的 client-fingerprint（uTLS 指纹）有什么用？",
    categoryLabel: "协议技术",
    keywords: "uTLS指纹,TLS指纹,VLESS",
    quickAnswer: "uTLS 指纹用于让代理客户端的 TLS 握手特征模拟 Chrome、Safari 或 Firefox 浏览器，避免被识别为 Go/Python 程序发起的异常连接。",
    s1Title: "一、为什么不能随便留空",
    s1Body: "在 VLESS-Reality 或 Trojan 节点中，设置 `chrome` 或 `randomized` 指纹能显著提升握手隐蔽性。",
    s2Title: "二、一般无需手动修改",
    s2Body: "机场下发的订阅配置通常已自动填好适配的指纹参数，新手无需逐条改动。"
  },
  {
    slug: "sni-fragment-and-blocking",
    title: "什么是 SNI 阻断？为什么明文域名会暴露你访问的网站",
    categoryLabel: "安全隐私",
    keywords: "SNI阻断,HTTPS安全,ECH",
    quickAnswer: "在传统 TLS 握手中，客户端会以明文发送目标域名（SNI），这就是直连访问某些海外网站会被精准阻断的原因；经过机场加密隧道后 SNI 会被完整隐藏。",
    s1Title: "一、加密隧道的保护机制",
    s1Body: "使用机场代理后，本地只会向入口节点发起握手，所有目标网站的 SNI 信息都在加密隧道内部传输，外部无法窥探。",
    s2Title: "二、ECH（Encrypted Client Hello）趋势",
    s2Body: "虽然现代浏览器逐步引入 ECH 加密 SNI，但在跨境稳定访问与分流加速上仍需依赖可靠的代理节点。"
  },
  {
    slug: "clash-rule-engine-basics",
    title: "看懂 Clash 分流规则：DOMAIN-SUFFIX、IP-CIDR 与 MATCH 含义",
    categoryLabel: "进阶技术",
    keywords: "Clash规则,分流语法,Rule-Set",
    quickAnswer: "Clash 规则按从上到下顺序匹配：DOMAIN-SUFFIX 匹配域名后缀，IP-CIDR 匹配目标 IP 段，最后的 MATCH 兜底所有未命中流量。",
    s1Title: "一、常见规则类型速查",
    s1Body: "除了域名与 IP 匹配外，`GEOIP,CN,DIRECT` 表示中国大陆 IP 直连，`PROCESS-NAME` 则可指定特定应用程序走代理或直连。",
    s2Title: "二、自定义规则小技巧",
    s2Body: "若发现某个小众网站加载慢，可在客户端“覆写/规则”中为该域名添加一条 `DOMAIN-SUFFIX` 规则指向代理组。"
  },
  {
    slug: "rule-set-geoip-geosite-update",
    title: "为什么需要定期更新 GeoIP 和 GeoSite 规则数据库？",
    categoryLabel: "使用技巧",
    keywords: "GeoIP更新,GeoSite,分流准确度",
    quickAnswer: "国内外网站域名与 IP 段会动态变化，定期更新客户端的 GeoIP/GeoSite 数据库能防止国内网站误走代理浪费流量，或新海外站点无法命中代理。",
    s1Title: "一、规则过时的典型症状",
    s1Body: "例如部分国内云服务新分配了 IP 段，如果本地 GeoIP 库是两年前的版本，访问这些国内资源可能会误走海外节点导致变慢。",
    s2Title: "二、开启自动更新",
    s2Body: "在 Clash Verge Rev 或 Mihomo Party 设置中开启 GeoData 每周自动更新即可省心维护。"
  },
  {
    slug: "split-routing-pitfalls",
    title: "分流误判怎么解决？国内网站走代理、海外网站直连的排查",
    categoryLabel: "故障与优化",
    keywords: "分流误判,国内外分流,规则模式",
    quickAnswer: "遇到国内网盘或银行打不开时，首先检查客户端是否误开成了“全局（Global）”模式，确认切换回“规则（Rule）”模式即可恢复。",
    s1Title: "一、三大出站模式区别",
    s1Body: "Rule（规则）：按分流表智能判断；Global（全局）：所有流量强制走同一节点；Direct（直连）：全部不走代理。",
    s2Title: "二、特定软件异常排查",
    s2Body: "如果处于 Rule 模式依然异常，可打开客户端“连接（Connections）”面板，实时查看该域名究竟命中了哪条规则。"
  },
  {
    slug: "subconverter-privacy-risk",
    title: "第三方在线订阅转换安全吗？如何降低订阅泄露风险",
    categoryLabel: "安全隐私",
    keywords: "订阅转换安全,Subconverter,订阅隐私",
    quickAnswer: "使用陌生第三方在线订阅转换网站时，你的原始订阅链接与节点密码会经过对方服务器，存在泄露风险；尽量使用机场原生订阅或客户端直接支持的格式。",
    s1Title: "一、什么时候根本不需要订阅转换",
    s1Body: "目前主流机场（如微风网络、飞猫云、隐形人等）后台均已原生提供 Clash、Shadowrocket 等多种格式，直接复制对应链接即可。",
    s2Title: "二、进阶用户的安全替代",
    s2Body: "若确实需要合并多个机场订阅，建议在本地电脑或私人服务器自建开源转换服务，不要使用来历不明的公开转换站。"
  },
  {
    slug: "verify-client-sha256",
    title: "下载代理客户端前必做：核对 GitHub 官方来源与 SHA256 校验",
    categoryLabel: "安全隐私",
    keywords: "客户端安全,SHA256校验,防木马",
    quickAnswer: "搜索引擎前排常出现假冒的“Clash 中文官网”投放木马安装包；下载任何开源代理客户端务必认准 GitHub 官方仓库并核对文件校验值。",
    s1Title: "一、假冒客户端的常见特征",
    s1Body: "域名拼写故意接近官方名称、页面充斥诱导下载按钮、安装包被二次打包植入剪贴板劫持木马（专门篡改加密货币地址或窃取账号）。",
    s2Title: "二、Windows 快速校验命令",
    s2Body: "在 PowerShell 中运行 `Get-FileHash 安装包路径 -Algorithm SHA256`，并与 GitHub Release 页面公布的哈希值比对一致后再安装。"
  },
  {
    slug: "device-limit-and-concurrent-ip",
    title: "机场说的“限制设备数”是怎么统计的？多设备防封指南",
    categoryLabel: "计费规则",
    keywords: "设备限制,同时在线IP,机场规则",
    quickAnswer: "绝大多数机场并非检测你的手机硬件型号，而是统计同一时间内连入节点的不同公网出口 IP 数量；家庭 Wi-Fi 下多台设备通常共享 1 个公网 IP。",
    s1Title: "一、什么时候会触发设备数超限",
    s1Body: "例如你把订阅分享给不同城市的朋友，或者手机用 5G 流量、电脑连公司宽带同时使用，就会产生多个不同公网 IP。",
    s2Title: "二、选型建议",
    s2Body: "如果经常在手机、电脑、平板多地同时在线，建议优先选择明确标注不限设备数或允许较多并发 IP 的专线服务。"
  },
  {
    slug: "traffic-reset-cycle-explained",
    title: "机场月度流量何时重置？按自然月重置与按购买日重置的区别",
    categoryLabel: "计费规则",
    keywords: "流量重置,月付周期,计费说明",
    quickAnswer: "主流机场面板（如 V2Board/Xboard）通常支持“每月 1 号重置”或“按购买日期每 30 天重置”两种逻辑，购买前可在套餐说明页确认。",
    s1Title: "一、为什么刚买几天流量就重置了或没重置",
    s1Body: "若某机场采用固定每月 1 日重置且你在 25 日下单，可能当月只剩几天可用后即迎来 1 号刷新；而按购买日重置则完整计算 30 天。",
    s2Title: "二、避免流量浪费",
    s2Body: "月底临近时可根据个人用量决定是否先买小额入门套餐试水。"
  },
  {
    slug: "airport-panel-v2board-sspanel",
    title: "机场常用的 V2Board、Xboard 与 SSPanel 面板有什么区别？",
    categoryLabel: "基础知识",
    keywords: "V2Board,Xboard,SSPanel,机场面板",
    quickAnswer: "这是目前机场后端最常见的三套用户管理面板：V2Board/Xboard 界面现代、一键导入流畅；SSPanel 历史悠久、功能细节丰富。",
    s1Title: "一、对普通用户的直观影响",
    s1Body: "使用 V2Board 或 Xboard 面板的机场，通常在首页就能看到清晰的“一键导入 Clash/Shadowrocket”按钮及剩余流量进度条，对新手最友好。",
    s2Title: "二、安全提醒",
    s2Body: "部分机场为防域名屏蔽会更换面板前端域名，建议保存其官方发布页或只用邮箱注册。"
  },

  // C. AI 工具与海外生产力应用 (15)
  {
    slug: "chatgpt-node-requirements",
    title: "ChatGPT 访问报错 Access Denied 或降智？节点选择完整指南",
    categoryLabel: "AI 专题",
    keywords: "ChatGPT节点,Access Denied,AI机场",
    quickAnswer: "使用 ChatGPT 必须避开香港节点，优先选择日本、新加坡或美国节点；若出现 403 或人机验证频繁，说明当前节点出口 IP 已被风控。",
    s1Title: "一、排除本地浏览器缓存干扰",
    s1Body: "切换可用地区节点后，若页面依然提示地区不支持，请清除 `chatgpt.com` 的 Cookie 或使用无痕窗口重新登录。",
    s2Title: "二、推荐节点选择思路",
    s2Body: "可在支持 AI 解锁的专线机场（如隐形人、微风网络 Breezenet 等）中固定美西或日本解锁节点。"
  },
  {
    slug: "openai-api-proxy-setup",
    title: "开发者调用 OpenAI API 的本地代理与超时设置要点",
    categoryLabel: "AI 开发",
    keywords: "OpenAI API代理,开发者加速,Python代理",
    quickAnswer: "本地脚本调用 OpenAI API 时，需确保 Python/Node 运行环境读取了 `HTTPS_PROXY` 环境变量，或直接开启客户端 TUN 模式。",
    s1Title: "一、环境变量设置示例",
    s1Body: "在终端执行 `export HTTPS_PROXY=http://127.0.0.1:7897`（Windows PowerShell 使用 `$env:HTTPS_PROXY=\"http://127.0.0.1:7897\"`），再运行代码即可。",
    s2Title: "二、稳定性要求",
    s2Body: "流式输出（Streaming）接口对连接中断很敏感，建议选用专线节点而非频繁掉线的廉价直连。"
  },
  {
    slug: "claude-account-safety-nodes",
    title: "Claude 对节点 IP 有多严格？降低封号风险的 3 个习惯",
    categoryLabel: "AI 专题",
    keywords: "Claude节点,Anthropic风控,防封号",
    quickAnswer: "Claude（Anthropic）的风控比 ChatGPT 更严格，频繁在多国 IP 间反复横跳极易触发封号；建议固定使用单一国家（如美西或日本）的高纯净度节点。",
    s1Title: "一、固定地区比频繁切换更重要",
    s1Body: "不要上午用日本节点、下午切新加坡、晚上用英国节点登录同一个 Claude 账号，固定在客户端策略组绑定一个稳定节点最佳。",
    s2Title: "二、浏览器指纹环境",
    s2Body: "尽量保持时区、语言环境与常用登录地区一致，避免多人共用同一免费公共节点。"
  },
  {
    slug: "gemini-region-availability",
    title: "Google Gemini 提示所在地区不可用？节点与账号排查",
    categoryLabel: "AI 专题",
    keywords: "Google Gemini,Gemini节点,地区限制",
    quickAnswer: "Google Gemini 对香港和部分欧洲合规地区有限制，且同时会参考 Google 账号本身的归属地设置；切换美/日/新节点并检查账号地区即可解决。",
    s1Title: "一、同时检查 IP 与 Google 账号归属地",
    s1Body: "有时即使节点已经切换到美国，但你的 Google 账号关联地区仍停留在受限区域，可在 Google 账号地区表单申请调整或使用美区账号。",
    s2Title: "二、API 与网页端差异",
    s2Body: "Google AI Studio 与 Gemini 网页端共享类似的地区策略，建议均走日/美/新节点。"
  },
  {
    slug: "cursor-ide-proxy-guide",
    title: "Cursor AI 编辑器连不上模型？代理模式与 HTTP/2 兼容排查",
    categoryLabel: "AI 开发",
    keywords: "Cursor代理,AI编程,IDE加速",
    quickAnswer: "Cursor 编辑器默认走系统代理，但在部分网络环境下其底层 HTTP/2 流式连接会被拦截，可在 Cursor 设置中开启 HTTP/1.1 兼容或启用客户端 TUN 模式。",
    s1Title: "一、快速排查步骤",
    s1Body: "打开 Cursor 设置搜索 `proxy`，确认 `http.proxy` 填写正确，同时打开客户端 TUN 模式确保后台语言服务器进程全部走代理。",
    s2Title: "二、节点地区建议",
    s2Body: "Cursor 后端调用 Claude 与 OpenAI 模型，同样需要避开香港节点，选择日本或美西低延迟专线响应最快。"
  },
  {
    slug: "github-copilot-proxy-setup",
    title: "VS Code 与 JetBrains 中 GitHub Copilot 代理配置方法",
    categoryLabel: "AI 开发",
    keywords: "Copilot代理,VS Code设置,开发加速",
    quickAnswer: "在 VS Code 设置中填入 `http.proxy` 指向本地代理端口并关闭 `proxyStrictSSL`（仅在遇到自签证书报错时），即可顺畅使用 Copilot 代码补全。",
    s1Title: "一、低延迟决定代码补全体验",
    s1Body: "代码补全请求频次极高且单次数据包很小，选用港/日/新低延迟专线节点比大带宽美国节点体感更跟手。",
    s2Title: "二、JetBrains 系列设置",
    s2Body: "在 IntelliJ IDEA / PyCharm 的 `Appearance & Behavior -> System Settings -> HTTP Proxy` 中选择手动 HTTP 代理填入 `127.0.0.1` 和对应端口即可。"
  },
  {
    slug: "midjourney-discord-proxy",
    title: "Midjourney 与 Discord 绘图加速：网页端与客户端节点建议",
    categoryLabel: "AI 专题",
    keywords: "Midjourney代理,Discord节点,AI绘图",
    quickAnswer: "Midjourney 网页版和 Discord 客户端对地区限制相对宽松，香港、日本、新加坡与美国节点均可正常使用，优先选低延迟加载预览图的节点。",
    s1Title: "一、为什么预览图加载慢",
    s1Body: "Discord CDN 媒体域名有时会受带宽限制，确保分流规则将 `cdn.discordapp.com` 与 `media.discordapp.net` 正确纳入代理组。",
    s2Title: "二、语音讨论与绘图兼顾",
    s2Body: "如需同时使用 Discord 语音，记得在桌面客户端开启 TUN 模式。"
  },
  {
    slug: "perplexity-ai-access-guide",
    title: "Perplexity AI 搜索加速与客户端分流建议",
    categoryLabel: "AI 专题",
    keywords: "Perplexity AI,AI搜索,节点推荐",
    quickAnswer: "Perplexity AI 实时联网检索需要同时请求后端模型与网页摘要，选用日本、新加坡或美西专线节点可大幅缩短首字响应时间。",
    s1Title: "一、避开高人机验证 IP",
    s1Body: "部分被过度滥用的廉价公网节点访问 Perplexity 时会频繁弹出 Cloudflare 人机验证，更换专线节点通常可显著改善。",
    s2Title: "二、规则分流",
    s2Body: "确保 `perplexity.ai` 域名走 AI 策略组而非直连。"
  },
  {
    slug: "notion-figma-sync-acceleration",
    title: "Notion 与 Figma 海外协作软件访问慢？办公分流优化指南",
    categoryLabel: "办公协作",
    keywords: "Notion加速,Figma代理,远程办公",
    quickAnswer: "Notion 与 Figma 虽可部分直连，但图片、字体和实时协同 WebSocket 在晚高峰极易掉线，将其域名强制加入代理分流可明显提升同步速度。",
    s1Title: "一、WebSocket 长连接稳定性",
    s1Body: "协同设计软件依赖持续的 WebSocket 连接，稳定优先的 IPLC/IEPL 专线（如隐形人、闪跃 FlashLeap、跨界等）比频繁切 IP 的直连更适合。",
    s2Title: "二、桌面客户端代理",
    s2Body: "Figma 桌面端与 Notion 桌面端配合 TUN 模式使用最为稳定。"
  },
  {
    slug: "docker-pull-proxy-config",
    title: "Docker 拉取海外镜像超时？systemd 配置守护进程代理教程",
    categoryLabel: "开发教程",
    keywords: "Docker代理,Docker Pull加速,Linux",
    quickAnswer: "Docker 拉取镜像是由后台 `dockerd` 守护进程执行的，只设置终端环境变量无效，必须在 `/etc/systemd/system/docker.service.d/http-proxy.conf` 中配置代理。",
    s1Title: "一、配置 systemd 代理文件",
    s1Body: "添加 `Environment=\"HTTP_PROXY=http://127.0.0.1:7897\"` 与 `HTTPS_PROXY`，然后执行 `systemctl daemon-reload && systemctl restart docker`。",
    s2Title: "二、流量消耗提醒",
    s2Body: "大型基础镜像动辄数 GB，拉取前留意机场套餐剩余流量并优先选用 1.0x 倍率节点。"
  },
  {
    slug: "python-pip-conda-proxy",
    title: "Python pip 与 Conda 安装海外依赖走机场代理设置方法",
    categoryLabel: "开发教程",
    keywords: "pip代理,Conda代理,Python加速",
    quickAnswer: "使用 `pip install 包名 --proxy http://127.0.0.1:7897` 可临时走代理下载；Conda 则可在 `.condarc` 中设置 `proxy_servers`。",
    s1Title: "一、国内镜像与代理的取舍",
    s1Body: "常规 PyPI 包走国内镜像更快，但部分冷门刚发布的新包或 GitHub 源码依赖（`pip install git+https://...`）必须走机场代理。",
    s2Title: "二、SSL 证书报错处理",
    s2Body: "确认客户端未开启冲突的 HTTPS 解密功能，保证标准 TLS 透传。"
  },
  {
    slug: "npm-pnpm-node-proxy",
    title: "Node.js npm 与 pnpm 安装海外包走本地代理配置",
    categoryLabel: "开发教程",
    keywords: "npm代理,pnpm代理,前端开发",
    quickAnswer: "当需要安装 GitHub 仓库依赖或官方源最新包时，在终端设置 `HTTP_PROXY` / `HTTPS_PROXY` 或开启 TUN 模式即可自动走代理。",
    s1Title: "一、按需切换而非永久写死",
    s1Body: "如果永久将代理端口写入 `.npmrc`，在未开启代理软件时会导致所有 `npm install` 报错，建议使用终端会话级环境变量或 TUN 模式。",
    s2Title: "二、二进制下载加速",
    s2Body: "类似 Electron、Playwright 等内置浏览器二进制下载极慢时，走港/日高速节点通常能数秒完成。"
  },
  {
    slug: "homebrew-macos-proxy",
    title: "macOS Homebrew (brew) 更新与安装软件走代理教程",
    categoryLabel: "开发教程",
    keywords: "Homebrew代理,macOS开发,brew加速",
    quickAnswer: "在 macOS 终端先执行 `export ALL_PROXY=socks5://127.0.0.1:7897` 再运行 `brew install` 或 `brew upgrade`，即可高速拉取 GitHub Bottle。",
    s1Title: "一、快速验证代理是否生效",
    s1Body: "执行 `curl -I https://www.google.com` 若快速返回 `HTTP/2 200`，说明当前终端环境变量已正确连通代理。",
    s2Title: "二、搭配 Mihomo Party / Clash Verge",
    s2Body: "若经常使用命令行工具，建议直接开启桌面客户端的 TUN 增强模式，省去每次敲 `export` 的麻烦。"
  },
  {
    slug: "wsl2-windows-proxy-sharing",
    title: "Windows WSL2 子系统如何共享宿主机 Clash 代理网络？",
    categoryLabel: "开发教程",
    keywords: "WSL2代理,Windows开发,Linux子系统",
    quickAnswer: "Windows 11 开启 WSL2 的 `networkingMode=mirrored`（镜像网络模式）后，WSL2 内可直接通过 `127.0.0.1:7897` 访问宿主机代理；旧版需开启允许局域网连接并指向宿主机 IP。",
    s1Title: "一、推荐开启 WSL2 镜像模式",
    s1Body: "在 Windows 用户目录 `.wslconfig` 中添加 `[wsl2]` 与 `networkingMode=mirrored`，重启 WSL 后内外网络完全互通，配置最简单。",
    s2Title: "二、开启 TUN 模式更省事",
    s2Body: "宿主机 Clash Verge 开启 TUN 模式在镜像网络下通常可直接接管 WSL2 流量。"
  },
  {
    slug: "vscode-remote-ssh-proxy",
    title: "VS Code Remote-SSH 连接海外服务器卡顿？代理转发方案",
    categoryLabel: "开发教程",
    keywords: "Remote-SSH代理,VS Code海外服务器,SSH加速",
    quickAnswer: "VS Code Remote-SSH 首次连接海外 VPS 需要下载数百 MB 的 `vscode-server`，本地配置 SSH ProxyCommand 走专线节点可避免卡死在 Downloading。",
    s1Title: "一、配置本地 SSH 走 SOCKS5",
    s1Body: "在 `~/.ssh/config` 为海外主机添加 `ProxyCommand connect -S 127.0.0.1:7897 %h %p`，不仅下载服务组件飞快，日常敲代码输入回显延迟也大幅降低。",
    s2Title: "二、稳定性建议",
    s2Body: "远程 SSH 交互对掉线极其敏感，优先选用 IPLC/IEPL 专线节点维持长连接。"
  },

  // D. 流媒体、游戏与跨区消费 (15)
  {
    slug: "netflix-originals-vs-licensed",
    title: "Netflix 只能看自制剧怎么办？非自制剧解锁原理解析",
    categoryLabel: "流媒体",
    keywords: "Netflix解锁,奈飞非自制剧,流媒体机场",
    quickAnswer: "Netflix 对已知数据中心 IP 会隐藏第三方版权剧集，只保留自制剧；切换至机场标注的原生或 DNS 解锁节点即可恢复完整片库。",
    s1Title: "一、如何快速测试节点是否真解锁",
    s1Body: "在 Netflix 搜索经典第三方授权剧集（如《绝命毒师》或当地热播动漫），若能正常搜到并播放，说明解锁有效。",
    s2Title: "二、推荐片库地区",
    s2Body: "日区动漫资源最全，美区综合片库最大，新加坡与港区自带简体中文字幕比例高。"
  },
  {
    slug: "disney-plus-unlock-tips",
    title: "Disney+ 提示错误代码 83 或地区不可用？节点与客户端排查",
    categoryLabel: "流媒体",
    keywords: "Disney+解锁,错误代码83,流媒体节点",
    quickAnswer: "Disney+ 对机房 IP 与跨区检测非常敏感，出现地区拦截时请切换至新/日/美解锁节点并重启 App 清除残留会话。",
    s1Title: "一、Disney+ 地区支持范围",
    s1Body: "香港、台湾、日本、新加坡与美国均已上线 Disney+，不同机场对各地区的解锁稳定性存在差异。",
    s2Title: "二、移动端 App 提示",
    s2Body: "切换节点前务必彻底划掉 Disney+ 后台进程再重新打开，避免其沿用旧的网络状态缓存。"
  },
  {
    slug: "youtube-4k-8k-buffering-tips",
    title: "YouTube 看 4K/8K 视频卡顿？节点带宽、协议与浏览器设置",
    categoryLabel: "流媒体",
    keywords: "YouTube 4K,油管加速,流媒体",
    quickAnswer: "流畅观看 YouTube 4K 至少需要 25–40Mbps 持续带宽；若延迟低但视频仍缓冲，检查是否处于 2x 高倍率节点或晚高峰直连拥堵。",
    s1Title: "一、右键“详细统计信息”看真实瓶颈",
    s1Body: "在 YouTube 播放器右键打开 Stats for nerds，观察 `Connection Speed` 数值：稳定高于 30,000 Kbps 即可无缓冲拖动 4K 进度条。",
    s2Title: "二、节点选择建议",
    s2Body: "4K 视频流量消耗较大，优先选用 1.0x 倍率且月流量 120GB 以上的专线节点。"
  },
  {
    slug: "tiktok-node-isolation-guide",
    title: "TikTok 运营节点怎么选？IP 纯净度与设备环境隔离要点",
    categoryLabel: "跨境运营",
    keywords: "TikTok节点,原生IP,跨境运营",
    quickAnswer: "使用 TikTok 除需要对应目标国家的稳定节点外，还必须配合拔卡/外区 Apple ID、时区与系统语言一致，否则极易零播放或黑屏。",
    s1Title: "一、普通共享机场的局限性",
    s1Body: "普通机场适合日常刷视频娱乐；如果是严肃的跨境电商直播或矩阵养号，建议评估节点 IP 纯净度或使用专用静态住宅 IP。",
    s2Title: "二、规则分流检查",
    s2Body: "确保 TikTok 全部相关域名走目标国家同一节点，不要开启自动测速切换导致 IP 频繁跳变。"
  },
  {
    slug: "spotify-region-login-rules",
    title: "Spotify 跨区登录 14 天限制与节点地区匹配指南",
    categoryLabel: "流媒体",
    keywords: "Spotify代理,14天限制,跨区音乐",
    quickAnswer: "Spotify 免费版在海外注册地区之外仅允许漫游 14 天；若提示国家/地区不匹配，只需切回账号所属国家的节点登录一次即可续期。",
    s1Title: "一、家庭组与付费会员",
    s1Body: "已订阅付费会员的账号通常不受 14 天漫游限制，日常走任意稳定节点均可听歌。",
    s2Title: "二、极省流量的听歌场景",
    s2Body: "音频流媒体对流量消耗很小，即使是 60GB–100GB 的轻量入门套餐也完全够用。"
  },
  {
    slug: "hbo-max-hulu-us-only",
    title: "Max (HBO) 与 Hulu 等纯美区流媒体对节点的要求",
    categoryLabel: "流媒体",
    keywords: "Max流媒体,Hulu解锁,美区节点",
    quickAnswer: "Max 与 Hulu 严格仅限美国本土 IP 访问，且对常见机房段封锁较严，必须选用具备美区流媒体解锁能力的专线节点。",
    s1Title: "一、测试与切换",
    s1Body: "建议在客户端为美国流媒体单独建立策略组，避开亚洲节点自动分流。",
    s2Title: "二、字幕与画质",
    s2Body: "美区平台带宽需求较高，美西专线节点通常能兼顾延迟与吞吐。"
  },
  {
    slug: "twitch-live-low-latency",
    title: "Twitch 直播卡顿转圈？低延迟模式与节点选择",
    categoryLabel: "流媒体",
    keywords: "Twitch加速,直播卡顿,低延迟节点",
    quickAnswer: "观看 Twitch 1080p60 直播需要稳定持续的下行吞吐，建议选择香港、日本或新加坡专线节点，并在 Twitch 播放器关闭或按需开启低延迟模式。",
    s1Title: "一、为什么 Twitch 比 YouTube 更容易卡",
    s1Body: "直播流缺少长缓冲预加载机制，一旦线路在晚高峰出现几秒抖动就会立刻转圈。",
    s2Title: "二、推荐架构",
    s2Body: "IPLC/IEPL 纯专线（如隐形人、闪跃 FlashLeap、灵猫等）在直播抗抖动上优势明显。"
  },
  {
    slug: "overseas-gaming-latency-analysis",
    title: "外服游戏（日服/港服/亚服）用机场代理靠谱吗？延迟与丢包解析",
    categoryLabel: "游戏加速",
    keywords: "外服游戏机场,低延迟节点,IPLC游戏",
    quickAnswer: "对于外服轻中度联机或登录加速，支持 TUN 模式与 UDP 转发的 IPLC 纯专线（如闪跃 FlashLeap）表现良好；但硬核 FPS 竞技仍建议对比专用游戏加速器。",
    s1Title: "一、影响游戏体验的关键指标",
    s1Body: "游戏看重的不是 500Mbps 下载峰值，而是极低的 Ping 值抖动（Jitter）和 0% 丢包率。",
    s2Title: "二、客户端必要设置",
    s2Body: "务必开启桌面客户端的 TUN 虚拟网卡模式，并在规则中确保游戏进程走低延迟专线节点。"
  },
  {
    slug: "switch-ps5-proxy-guide",
    title: "Switch 与 PS5 主机下载慢/NAT 类型受限？局域网共享代理指南",
    categoryLabel: "游戏加速",
    keywords: "Switch代理,PS5下载加速,主机网络",
    quickAnswer: "游戏主机无法直接安装 Clash，可通过电脑开启“允许局域网连接”作为 HTTP 代理服务器，或通过 OpenWrt 软路由为游戏机提供高速下载通道。",
    s1Title: "一、电脑共享代理适合临时下载游戏",
    s1Body: "只在需要下载更新大作或访问 eShop 商店时开启代理，联机对局则视 NAT 需求决定是否通过软路由 UDP 转发。",
    s2Title: "二、流量估算",
    s2Body: "主机大型游戏动辄数十 GB，下载前请确认当前月度剩余流量充足。"
  },
  {
    slug: "steam-community-and-workshop",
    title: "Steam 创意工坊与个人资料页无法打开？安全分流方案",
    categoryLabel: "游戏应用",
    keywords: "Steam创意工坊,Steam分流,机场教程",
    quickAnswer: "使用规则分流模式让 Steam 网页、社区与创意工坊走代理，同时保持游戏本体下载走本地直连，是兼顾访问与省流量的最佳做法。",
    s1Title: "一、如何确认下载没走代理",
    s1Body: "在下载大型游戏时打开 Clash“连接”面板，确认大流量连接的目标为 `DIRECT`，避免几分钟耗光整个月套餐。",
    s2Title: "二、登录安全提醒",
    s2Body: "尽量固定使用港/日/新等单一地区节点访问社区，减少异地登录二次验证。"
  },
  {
    slug: "google-play-region-change",
    title: "Google Play 商店提示“此项目在您所在国家/地区不可用”排查",
    categoryLabel: "跨区消费",
    keywords: "Google Play跨区,锁区排查,安卓商店",
    quickAnswer: "Google Play 不仅看当前节点 IP，更强绑定账号付款资料国家；单纯切换节点但账号仍属受限区时，需配合新注册对应地区账号或修改付款地区。",
    s1Title: "一、日常更新已安装应用",
    s1Body: "保持稳定海外节点并清除 Google Play 缓存，通常即可正常下载与更新常见国际版应用。",
    s2Title: "二、跨区内购提醒",
    s2Body: "Google Play 风控严格，内购时要求节点 IP、账号地区与礼品卡/卡段归属地高度一致。"
  },
  {
    slug: "app-store-overseas-account",
    title: "使用美区/港区 Apple ID 下载海外 App 时需要开机场吗？",
    categoryLabel: "跨区消费",
    keywords: "美区Apple ID,App Store代理,Shadowrocket",
    quickAnswer: "下载或更新海外 App Store 免费应用通常无需开代理也能连上，但在网络拥堵或加载缓慢时开启稳定节点能显著加快下载速度。",
    s1Title: "一、账号安全底线",
    s1Body: "切勿在手机“系统设置顶部 iCloud”中登录陌生人分享的账号，仅在 App Store 商店右上角切换登录下载即可。",
    s2Title: "二、付费软件购买",
    s2Body: "购买 Shadowrocket、Stash 等工具建议自行注册专属海外 Apple ID 并使用正规礼品卡充值。"
  },
  {
    slug: "apple-tv-tvos-proxy-options",
    title: "Apple TV (tvOS) 看 4K 流媒体：客户端与旁路由两种接入方案",
    categoryLabel: "客厅影音",
    keywords: "Apple TV代理,tvOS Clash,Stash tvOS",
    quickAnswer: "新版 tvOS 已支持 Stash、Shadowrocket 等原生代理客户端直接运行；若家中已有 OpenWrt 软路由，也可直接将 Apple TV 网关指向软路由。",
    s1Title: "一、方案对比",
    s1Body: "原生 tvOS App 方案无需折腾路由器，安装后通过 iPhone 扫码或局域网同步订阅即可；软路由方案则适合多台电视共享。",
    s2Title: "二、带宽与流量建议",
    s2Body: "大屏电视 4K 观影码率高，建议搭配 150GB 以上月流量且具备流媒体解锁的专线机场。"
  },
  {
    slug: "nas-proxy-metadata-scraping",
    title: "群晖/威联通 NAS 挂代理刮削影视海报与更新 Docker 指南",
    categoryLabel: "进阶应用",
    keywords: "NAS代理,TMDB刮削,群晖代理",
    quickAnswer: "家用 NAS 连接 TMDB 刮削影视墙或拉取容器镜像常因网络超时失败，可在 NAS 网络设置中填入局域网内电脑或旁路由的 HTTP 代理端口。",
    s1Title: "一、安全边界提醒",
    s1Body: "仅在需要刮削或拉取镜像时启用代理，若 NAS 同时用于 PT 下载，务必做好分流以免 PT 上传下载耗尽机场流量。",
    s2Title: "二、端口放行",
    s2Body: "确保提供代理的主机已开启“允许局域网连接”。"
  },
  {
    slug: "android-tv-box-proxy-tips",
    title: "安卓电视盒子安装代理客户端看 YouTube 的遥控器适配要点",
    categoryLabel: "客厅影音",
    keywords: "安卓电视梯子,TV客户端,YouTube TV",
    quickAnswer: "电视盒子屏幕为横屏且无触控，建议安装适配 TV 遥控器的 Clash Meta / v2rayNG TV 版，或直接通过软路由网关免配置接管。",
    s1Title: "一、为什么软路由对电视更友好",
    s1Body: "电视端手动输入长串订阅链接非常麻烦，在路由器统一管理订阅后，电视开机即可直接流畅播放 4K 内容。",
    s2Title: "二、遥控器临时方案",
    s2Body: "若必须在电视安装 App，可通过手机局域网推送或 ADB 传包，并用手机版遥控输入订阅 URL。"
  },

  // E. 选购决策、账单管理与 14 家收录品牌专题对比 (25)
  {
    slug: "budget-under-10-yuan-guide",
    title: "10 元以下低预算机场怎么选？飞V、飞猫云与微风网络对比",
    categoryLabel: "选购对比",
    keywords: "10元以下机场,便宜机场推荐,性价比机场",
    quickAnswer: "在 10 元以下入门档位中，飞V（¥4.9/月 100GB）门槛最低；飞猫云（折算约 ¥7/月 150GB）与微风网络 Breezenet（¥8/月 200GB）则带有专线架构，综合性价比更突出。",
    s1Title: "一、低价不等于盲目买年付",
    s1Body: "低预算用户更应注意区分“单月付价格”和“年付折算月均价”，首次体验建议优先确认是否支持单月小额付款。",
    s2Title: "二、三者核心差异",
    s2Body: "微风网络支持 VLESS 协议且给到 200GB 流量（约 ¥0.04/GB），萤火虫（¥8/月 60GB）适合轻度查资料，飞V 则适合极低成本备用。"
  },
  {
    slug: "budget-10-to-20-yuan-guide",
    title: "15–20 元主流月付机场对比：无忧、暮光网络、跨界与全球云",
    categoryLabel: "选购对比",
    keywords: "20元机场推荐,性价比机场,专线月付",
    quickAnswer: "¥19–¥20/月是兼顾月付试错与稳定专线/中转体验的黄金预算区：无忧（¥19/100GB）主打 IPLC，暮光网络与跨界（¥20/120GB）分别侧重 VLESS 专线与多设备办公。",
    s1Title: "一、100GB 与 120GB 够用吗",
    s1Body: "对于日常网页浏览、AI 工具使用以及每天 1–2 小时 1080p 视频的用户，每月 100–120GB 流量非常充裕。",
    s2Title: "二、按侧重点挑选",
    s2Body: "需要 VLESS 协议与 4K 观影可看暮光网络；跨境多设备办公可看跨界；追求均衡中转可看全球云与灵动云。"
  },
  {
    slug: "budget-20-to-30-yuan-guide",
    title: "24–30 元进阶专线对比：隐形人、闪跃 FlashLeap、灵猫与浪网",
    categoryLabel: "选购对比",
    keywords: "高端专线机场,IEPL纯专线,IPLC机场",
    quickAnswer: "预算来到 ¥24–¥30/月即可步入纯专线梯队：隐形人（¥24/144GB）主打 IEPL 纯专线与 AI 解锁，闪跃 FlashLeap（¥24/150GB）侧重低延迟，灵猫（¥25/150GB）与浪网 WaveNet（¥30/150GB）适合高码率视频。",
    s1Title: "一、为什么这个价位更适合做主力",
    s1Body: "IEPL/IPLC 纯专线带宽采购成本客观存在，¥24–¥30/月 150GB 左右属于商业上可持续的健康定价区间。",
    s2Title: "二、选型建议",
    s2Body: "重度 ChatGPT/Claude 与跨境电商优先看隐形人；游戏低延迟敏感优先看闪跃 FlashLeap；不想折腾客户端可关注自带优化客户端的浪网。"
  },
  {
    slug: "invisible-vs-flashleap",
    title: "隐形人 vs 闪跃 FlashLeap 对比：IEPL 与 IPLC 纯专线怎么选？",
    categoryLabel: "品牌对比",
    keywords: "隐形人机场,闪跃 FlashLeap,专线对比",
    quickAnswer: "两家同为 ¥24/月起纯专线主力：隐形人（144GB/月）更偏重跨境电商与 ChatGPT/Claude 解锁；闪跃 FlashLeap（150GB/月）更偏重外服游戏与低延迟敏感场景。",
    s1Title: "一、核心参数对照",
    s1Body: "两者起步价均为 ¥24/月，每 GB 折算仅差 0.007 元（¥0.167 vs ¥0.16），主要区别在于适用场景侧重不同。",
    s2Title: "二、如何最终决定",
    s2Body: "以 AI 办公和流媒体为主选隐形人；以联机低延迟为主选闪跃 FlashLeap，也可以在对比工具中并排查看完整档案。"
  },
  {
    slug: "breezenet-vs-flycat",
    title: "微风网络 Breezenet vs 飞猫云对比：高性价比入门谁更划算？",
    categoryLabel: "品牌对比",
    keywords: "微风网络,飞猫云,性价比机场对比",
    quickAnswer: "微风网络 Breezenet（¥8/月起 200GB，VLESS 协议）单 GB 成本约 ¥0.04；飞猫云（年付折算约 ¥7/月起 150GB）支持一键导入客户端，两者均属高性价比入门选择。",
    s1Title: "一、计费口径提醒",
    s1Body: "微风网络标配 200GB 且支持现代 VLESS 协议；飞猫云 ¥7/月为年付折算口径，下单前建议核对单月付实际标价。",
    s2Title: "二、客户端门槛",
    s2Body: "微风网络使用 Clash Verge / Shadowrocket / sing-box 均可顺畅导入；纯小白也可对比飞猫云的一键客户端方案。"
  },
  {
    slug: "twilight-vs-kuajie",
    title: "暮光网络 vs 跨界对比：同为 ¥20/月 120GB 专线怎么选？",
    categoryLabel: "品牌对比",
    keywords: "暮光网络,跨界机场,¥20机场",
    quickAnswer: "暮光网络与跨界起步同为 ¥20/月 120GB（约 ¥0.167/GB）：暮光网络明确采用 VLESS 协议并侧重 4K 观影与学生党；跨界采用全专线架构，侧重跨境电商与多任务办公。",
    s1Title: "一、协议与场景差异",
    s1Body: "如果你偏好 VLESS 现代协议体系与日常 YouTube 4K 播放，暮光网络定位更契合；若偏重多设备轻办公，可对比跨界。",
    s2Title: "二、未核实项提醒",
    s2Body: "两家目前在本站均标注为“公开资料整理（未实测）”，建议先月付验证本地宽带延迟。"
  },
  {
    slug: "worryfree-vs-civet",
    title: "无忧 vs 灵猫对比：¥19 与 ¥25 IPLC 专线如何取舍？",
    categoryLabel: "品牌对比",
    keywords: "无忧机场,灵猫机场,IPLC对比",
    quickAnswer: "无忧（¥19/月 100GB）将 IPLC 专线门槛压到 20 元以内，适合轻中度办公；灵猫（¥25/月 150GB）流量多出 50%，单 GB 成本更低（¥0.167 vs ¥0.19），更适合 4K 剧迷。",
    s1Title: "一、预算与流量匹配",
    s1Body: "每月流量在 80GB 以内选无忧更省钱；若经常看高清视频超过 100GB，直接上灵猫 150GB 更划算。",
    s2Title: "二、共性特点",
    s2Body: "两者均采用 IPLC 专线架构，且均建议在购买前核对具体支持的客户端格式。"
  },
  {
    slug: "firefly-vs-flyv",
    title: "萤火虫 Firefly vs 飞V 对比：10 元以内轻量与备用机场怎么选？",
    categoryLabel: "品牌对比",
    keywords: "萤火虫机场,飞V机场,备用梯子",
    quickAnswer: "飞V（¥4.9/月 100GB）胜在价格极低且流量翻倍，非常适合作为备用梯子；萤火虫 Firefly（¥8/月 60GB）定位轻量优质线路，适合偶尔查阅文献与资料的学生。",
    s1Title: "一、为什么备用机场不建议放太多钱",
    s1Body: "备用机场的核心价值是在主力机场维护时能顶上查资料或重新拉取配置，控制月费在 ¥5–¥10 以内最理性。",
    s2Title: "二、实用建议",
    s2Body: "使用飞V 或萤火虫时，若遇到晚高峰偶尔波动，可通过切换地区节点缓解。"
  },
  {
    slug: "laddercloud-vs-wavenet",
    title: "梯子云 LadderCloud vs 浪网 WaveNet 对比：大流量与自研客户端之争",
    categoryLabel: "品牌对比",
    keywords: "梯子云,浪网 WaveNet,大流量机场",
    quickAnswer: "梯子云（¥25/月 125GB）主打优化中转/专线与多设备分享；浪网 WaveNet（¥30/月 150GB）主打自研客户端优化线路与高码率视频。",
    s1Title: "一、自研客户端 vs 通用订阅",
    s1Body: "自研客户端对不懂配置的新手很省心，但进阶用户和路由器用户通常更偏爱支持标准 Clash/Shadowrocket 订阅的服务。",
    s2Title: "二、每 GB 成本",
    s2Body: "两者入门档位折算每 GB 同为 ¥0.20，可根据自己是否需要自研客户端来决定。"
  },
  {
    slug: "lingdong-vs-globalcloud",
    title: "灵动云 vs 全球云对比：¥20/月档位日常办公与流媒体选谁？",
    categoryLabel: "品牌对比",
    keywords: "灵动云,全球云,¥20机场对比",
    quickAnswer: "同为 ¥20/月起步：全球云提供 120GB 流量（¥0.167/GB，中转优化），灵动云提供 100GB 流量（¥0.20/GB，优化节点）；仅从账面单价看全球云多出 20GB。",
    s1Title: "一、适合人群重合度",
    s1Body: "两者都面向日常办公、轻中度影音与中等流量上班族，属于省心均衡型定位。",
    s2Title: "二、购前核实建议",
    s2Body: "由于两家详细协议清单与设备并发限制尚未在本站完全核实，下单前建议先查看官网最新说明。"
  },
  {
    slug: "student-airport-selection-guide",
    title: "学生党与学术科研怎么选机场？高性价比查资料方案",
    categoryLabel: "场景指南",
    keywords: "学生党机场,学术科研梯子,Google Scholar",
    quickAnswer: "学生党查文献、用 AI 辅助写代码通常不需要每月 500GB 超大流量，优先选 ¥8–¥20/月、稳定且支持日/美 AI 节点的套餐最划算。",
    s1Title: "一、预算分配建议",
    s1Body: "入门高性价比可看微风网络 Breezenet（¥8/月 200GB）、暮光网络（¥20/月 120GB）或萤火虫（¥8/月 60GB）。",
    s2Title: "二、校园网协议提醒",
    s2Body: "在宿舍使用校园网时，优先使用 VLESS/Trojan 等走 TCP 443 端口的节点，避免被校园网 UDP 策略限流。"
  },
  {
    slug: "remote-work-stable-airport-guide",
    title: "远程办公与跨国团队怎么选梯子？稳定性优先评估清单",
    categoryLabel: "场景指南",
    keywords: "远程办公VPN,稳定机场推荐,跨境办公",
    quickAnswer: "远程办公最怕视频会议途中掉线或 Git/SSH 中断，应优先选择 IPLC/IEPL 纯专线架构（如隐形人、闪跃 FlashLeap、跨界、灵猫），并配备备用订阅。",
    s1Title: "一、会议与开发对线路的要求",
    s1Body: "视频会议与远程桌面要求极低抖动与高持续可用率，内网专线比普通公网中转更抗晚高峰波动。",
    s2Title: "二、客户端配置建议",
    s2Body: "办公电脑建议启用 TUN 模式，保证 Teams、Zoom、Slack 与终端工具全部稳定走专线。"
  },
  {
    slug: "cross-border-ecommerce-guide",
    title: "跨境电商（Amazon/Shopee/TikTok）网络环境选型避坑",
    categoryLabel: "场景指南",
    keywords: "跨境电商VPN,电商机场,防关联",
    quickAnswer: "运营日常查竞品、上货与后台操作可使用稳定专线机场（如隐形人、跨界）；但涉及多店铺核心资金账号时，务必配合固定独立 IP 或指纹浏览器隔离环境。",
    s1Title: "一、共享机场与独立环境的边界",
    s1Body: "共享机场节点 IP 会有其他用户共同使用，不要用同一共享节点同时登录多个需要严格防关联的卖家主账号。",
    s2Title: "二、常规选品调研",
    s2Body: "如果是日常浏览器选品调研、使用 AI 生成商品文案，专线机场的高速低延迟能极大提升工作效率。"
  },
  {
    slug: "heavy-downloader-traffic-planning",
    title: "重度下载与 4K 影音用户如何规划机场月流量？",
    categoryLabel: "选购指南",
    keywords: "大流量机场,4K流量消耗,每GB单价",
    quickAnswer: "重度用户应重点关注“月付每 GB 单价”与节点倍率：微风网络（¥0.04/GB）、飞猫云（折算约 ¥0.047/GB）和飞V（¥0.049/GB）在单位流量成本上优势明显。",
    s1Title: "一、估算自己的真实月用量",
    s1Body: "每天看 2 小时 1080p 视频约耗 3GB/天（约 90GB/月）；每天看 2 小时 4K 视频则需 300GB 以上。",
    s2Title: "二、省流量分流习惯",
    s2Body: "切勿开着全局代理挂 PT 或下载国内网盘文件，保持 Rule 规则分流可节省一半以上无效流量。"
  },
  {
    slug: "why-monthly-plan-first",
    title: "为什么老司机反复强调“买机场第一单一定要选月付”？",
    categoryLabel: "避坑指南",
    keywords: "机场月付,防跑路,试错成本",
    quickAnswer: "同一个机场在不同城市、不同运营商（电信/联通/移动）下的实际体验差异很大，只有先月付试用过晚高峰，才能确认它适不适合你。",
    s1Title: "一、年付折扣背后的隐性风险",
    s1Body: "部分机场年付虽然打 7–8 折，但一旦遇上上游线路调整或商家停服，剩余几个月的费用往往无法退还。",
    s2Title: "二、正确的加购节奏",
    s2Body: "先月付用满 2–4 周（尤其观察晚间 20:00–23:00 表现），确认稳定后再考虑季付或续费。"
  },
  {
    slug: "how-to-spot-fake-speedtest",
    title: "如何识破网上的虚假机场测速图？3 个一眼看穿的破绽",
    categoryLabel: "避坑指南",
    keywords: "虚假测速,机场评测避坑,真实测速",
    quickAnswer: "只展示凌晨 3 点测速截图、全部节点清一色跑满千兆却不注明测试地区与时间、或者隐藏节点倍率表的评测，通常具有误导性。",
    s1Title: "一、测速图容易造假的地方",
    s1Body: "本地直连测速（其实走的是本地 CDN）或使用多线程本地回环测速，都能轻易跑出“1000Mbps”的虚假截图。",
    s2Title: "二、VPNDOG 的透明原则",
    s2Body: "本站坚持未实测就明确标注“尚未实测”，绝不为了排版好看而虚构跑分。"
  },
  {
    slug: "unlimited-traffic-scam-warning",
    title: "“永久免费”或“9.9 元年付无限流量”的梯子能用吗？风险拆解",
    categoryLabel: "避坑指南",
    keywords: "免费梯子风险,无限流量机场,安全提醒",
    quickAnswer: "跨境带宽与服务器均有刚性硬件成本，完全免费或极低价无限流量的服务往往伴随极度拥堵、跑路风险，甚至存在流量劫持或隐私窃取隐患。",
    s1Title: "一、免费服务的真实代价",
    s1Body: "免费 VPN/机场要么通过限制极低速率逼你付费，要么在后台注入广告、收集访问日志转卖数据。",
    s2Title: "二、低成本安全替代",
    s2Body: "预算有限时选择 ¥4.9–¥8/月、明码标价透明计费的正规入门套餐（如飞V、微风网络、萤火虫）远比免费野鸡梯子安全。"
  },
  {
    slug: "phishing-airport-domains-warning",
    title: "警惕搜索引擎高仿钓鱼机场站！如何安全核对官网入口",
    categoryLabel: "安全隐私",
    keywords: "机场钓鱼网站,防假冒官网,安全访问",
    quickAnswer: "部分热门机场品牌会被恶意注册高仿域名投放广告，引导用户下载带毒客户端或充错钱；务必通过可信导航或核对跳转后的面板信息。",
    s1Title: "一、钓鱼站的常见套路",
    s1Body: "域名只差一个字母、页面要求先下载专属 `.exe` 安装包才能注册、或支付通道跳转异常个人二维码。",
    s2Title: "二、自我保护方法",
    s2Body: "注册机场尽量使用专门的备用邮箱，且不要与国内银行/支付宝共用同一套密码。"
  },
  {
    slug: "airport-disappeared-what-to-do",
    title: "遇到机场域名打不开或疑似失联时，按这 4 步冷静排查",
    categoryLabel: "故障与优化",
    keywords: "机场失联,域名打不开,备用地址",
    quickAnswer: "官网域名打不开不一定是跑路，很多时候只是旧域名被屏蔽而更换了新地址；先看客户端节点是否还能连上，再通过官方备用通道获取新域名。",
    s1Title: "一、区分“官网被墙”与“节点全挂”",
    s1Body: "很多机场的后台面板域名和节点转发入口是分开的，开着现有节点通常就能直接打开更新后的官网。",
    s2Title: "二、预防失联的最好习惯",
    s2Body: "平时顺手保留一个低价备用订阅，并收藏机场提供的防失联发布页。"
  },
  {
    slug: "annual-vs-onetime-data-pack",
    title: "年付套餐 vs 不限时按量流量包：低频用户买哪种更划算？",
    categoryLabel: "选购指南",
    keywords: "不限时流量包,年付套餐,按量计费",
    quickAnswer: "如果你每月只用 5–15GB 查资料，买按总流量计费的“不限时流量包”往往比包月更省；但前提是该机场长期稳定运营且不限时包倍率正常。",
    s1Title: "一、不限时包的隐性限制",
    s1Body: "部分机场的不限时流量包只开放普通节点、或限制较低的峰值带宽，购买前需看清说明。",
    s2Title: "二、月均 50GB 以上选包月",
    s2Body: "一旦月均消耗超过 50GB，常规月付套餐的每 GB 成本通常远低于一次性流量包。"
  },
  {
    slug: "why-apple-id-not-needed-for-mac",
    title: "Mac/Windows 用机场需要海外 Apple ID 吗？各平台门槛一览",
    categoryLabel: "新手科普",
    keywords: "新手门槛,Apple ID,全平台客户端",
    quickAnswer: "只有 iOS（iPhone/iPad）在 App Store 下载 Shadowrocket 等客户端时需要非大陆 Apple ID；Windows、macOS 与 Android 均直接安装开源客户端即可，无需海外账号。",
    s1Title: "一、零门槛平台：Win / Mac / Android",
    s1Body: "桌面端与安卓端客户端均为 GitHub 开源免费分发，导入机场订阅即可直接使用。",
    s2Title: "二、iOS 端替代思路",
    s2Body: "如果暂时没有付费购买 Shadowrocket 的海外支付方式，可先用非大陆 Apple ID 免费下载官方 `sing-box` 客户端。"
  },
  {
    slug: "speedtest-tools-accuracy-guide",
    title: "自己测试机场真实速度：Fast.com、Speedtest 与实际下载对比",
    categoryLabel: "进阶技巧",
    keywords: "机场测速方法,Fast.com,真实带宽测试",
    quickAnswer: "客户端内置的“延迟测试（URL Test）”只反映首包握手响应，不代表下载带宽；要测真实吞吐，建议结合 Fast.com 或 YouTube 4K 实际起播速度。",
    s1Title: "一、为什么延迟 30ms 的节点看视频反而卡",
    s1Body: "延迟（Ping）低只说明链路距离近，但如果该节点总带宽已被其他用户占满，实际下载速度依然可能只有几 Mbps。",
    s2Title: "二、正确的测速习惯",
    s2Body: "不要频繁全量测速浪费流量，挑选 2–3 个常用地区节点在晚高峰实际看一段高清视频最直观。"
  },
  {
    slug: "multi-device-home-network-plan",
    title: "一人拥有手机、电脑、平板、电视，怎么低成本全覆盖代理？",
    categoryLabel: "场景指南",
    keywords: "多设备代理,家庭覆盖,机场并发",
    quickAnswer: "同在一个家庭 Wi-Fi 下，多台设备共用同一个家庭宽带公网出口 IP，通常只计为 1 个在线 IP；外出时手机切 5G 才算第 2 个 IP。",
    s1Title: "一、最省心的全屋方案",
    s1Body: "如果在家里常用电脑或电视看流媒体，配一台百元级 OpenWrt 旁路由导入订阅，全屋设备连上 Wi-Fi 即可自动分流。",
    s2Title: "二、外出移动方案",
    s2Body: "手机与笔记本电脑各自安装 Shadowrocket / Clash Verge 导入同一份订阅，日常 2–3 台设备并发绝大多数机场都能正常支持。"
  },
  {
    slug: "how-to-read-airport-node-names",
    title: "节点名称里的 [IEPL]、[0.5x]、[原生]、[IPLC] 分别代表什么？",
    categoryLabel: "新手科普",
    keywords: "节点命名规则,IEPL标识,倍率标识",
    quickAnswer: "节点前缀通常标注线路类型（如 IEPL/IPLC 专线、中转），后缀方括号常标注流量倍率（如 `1.0x`、`2x`）以及解锁标签（如原生、AI、NF）。",
    s1Title: "一、一眼看懂节点质量",
    s1Body: "例如 `香港 01 | IEPL | 1.0x` 代表香港地区、走 IEPL 内网专线、按 1 倍正常扣除流量。",
    s2Title: "二、新手常踩的小坑",
    s2Body: "部分客户端启用“自动选择（Auto）”时可能会自动切到高倍率节点，建议手动检查常用节点组的倍率标注。"
  },
  {
    slug: "vpndog-data-verification-standard",
    title: "VPNDOG 是如何整理并核验 14 家机场品牌资料的？",
    categoryLabel: "站点透明",
    keywords: "资料核验标准,VPNDOG评测准则,真实数据",
    quickAnswer: "本站所有收录品牌的起步价格、月度流量与线路定位均来自可核查的公开收录来源，任何未实测项目均如实标注“尚未核实”，绝不编造虚假数据。",
    s1Title: "一、为什么要区分“公开资料”与“实测”",
    s1Body: "网络环境与机场线路随时在变化，把未经连续采样的宣传数据包装成实测是对读者的不负责。",
    s2Title: "二、如何参与勘误",
    s2Body: "如果你在使用微风网络、隐形人、闪跃 FlashLeap 等收录品牌时发现价格或规则变动，欢迎通过 GitHub 仓库提交勘误。"
  }
];

export const EXTRA_ARTICLES: ArticleEntry[] = [
  ...EXTRA_GUIDE_SEEDS.map(
    (g): ArticleEntry => ({
      slug: g.slug,
      section: "guides",
      title: g.title,
      seoTitle: `${g.title} - VPNDOG`,
      description: `${g.quickAnswer} 查看完整图文步骤、客户端配置要点与常见问题排查。`,
      h1: g.title,
      publishedAt: TODAY,
      updatedAt: TODAY,
      categoryLabel: g.categoryLabel,
      keywords: g.keywords,
      quickAnswer: g.quickAnswer,
      toc: g.sections.map((s, idx) => ({ id: `sec-${idx + 1}`, label: s.heading })),
      bodyHtml: (prefix) =>
        g.sections
          .map(
            (s, idx) =>
              `<h2 id="sec-${idx + 1}">${s.heading}</h2>` +
              s.paragraphs.map((p) => `<p>${p}</p>`).join("")
          )
          .join("") +
        `<p>若尚未选定服务商，可前往 <a href="${prefix}ranking/overall/index.html">机场综合排行榜</a> 或 <a href="${prefix}compare/index.html">横向对比工具</a> 查看 14 家收录品牌参数。</p>`,
      relatedLinks: [
        { label: "全部使用教程索引", href: "guides/index.html" },
        { label: "机场综合排行榜", href: "ranking/overall/index.html" },
        { label: "机场横向对比工具", href: "compare/index.html" }
      ]
    })
  ),
  ...EXTRA_BLOG_SEEDS.map(
    (b): ArticleEntry => ({
      slug: b.slug,
      section: "blog",
      title: b.title,
      seoTitle: `${b.title} - VPNDOG`,
      description: `${b.quickAnswer} 结合公开资料与网络技术原理，提供客观可落地的选型参考。`,
      h1: b.title,
      publishedAt: TODAY,
      updatedAt: TODAY,
      categoryLabel: b.categoryLabel,
      keywords: b.keywords,
      quickAnswer: b.quickAnswer,
      toc: [
        { id: "part-1", label: b.s1Title },
        { id: "part-2", label: b.s2Title },
        { id: "part-3", label: "三、相关工具与延展阅读" }
      ],
      bodyHtml: (prefix) => `
        <h2 id="part-1">${b.s1Title}</h2>
        <p>${b.s1Body}</p>
        <h2 id="part-2">${b.s2Title}</h2>
        <p>${b.s2Body}</p>
        <h2 id="part-3">三、相关工具与延展阅读</h2>
        <p>你可以结合 <a href="${prefix}ranking/value/index.html">性价比每 GB 排行榜</a> 与 <a href="${prefix}compare/index.html">机场横向对比工具</a> 核对 14 家收录品牌的公开套餐与线路架构；初次配置可参考 <a href="${prefix}guides/index.html">全平台教程中心</a>。</p>
      `,
      relatedLinks: [
        { label: "全部博客文章目录", href: "blog/index.html" },
        { label: "性价比排行榜", href: "ranking/value/index.html" },
        { label: "购前 7 项核查清单", href: "blog/airport-buying-checklist/index.html" }
      ]
    })
  )
];
