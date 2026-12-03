/* 统一数据源：仅收录经官方公开资料核验的服务参数，未实测项明确标注“尚未核实” */
(function (root) {
  var SITE_AIRPORTS = [
    {
      id: "mullvad-vpn",
      name: "Mullvad VPN",
      slug: "mullvad-vpn",
      category: "隐私优先商业 VPN",
      description: "总部位于瑞典的开源隐私导向 VPN，主打固定月费 €5、无需邮箱注册（随机账号编号）与默认启用抗量子 WireGuard 加密。",
      officialUrl: "https://mullvad.net",
      affiliateUrl: "",
      startingPrice: 5,
      currency: "EUR",
      priceNote: "月付固定 €5/月（无长约折扣，加密货币支付享 10% 折扣）",
      trafficSummary: "不限流量（受合理使用与 5 台设备并发限制）",
      lineType: "商业 VPN 直连加密隧道（非 IEPL/IPLC 机场专线）",
      plans: [
        {
          name: "标准固定月付（Monthly Flat Rate）",
          billingCycle: "monthly",
          billingLabel: "月付",
          price: 5,
          currency: "EUR",
          dataGB: null,
          multiplier: 1,
          verified: true,
          note: "官方固定月费，月付与年付同价"
        }
      ],
      protocols: ["WireGuard（默认含抗量子密钥交换）", "OpenVPN"],
      regions: ["欧洲、北美、亚太等多国服务器（具体实时节点列表以官网为准）"],
      deviceLimit: "最多 5 台设备同时在线",
      aiSupport: ["尚未核实（未进行 ChatGPT / Claude 实机解锁测试）"],
      streamingSupport: ["尚未核实（官方未主打流媒体解锁，未进行实机测试）"],
      advantages: [
        "定价极度透明：月付固定 €5/月，无首年低价、次年高价续费套路",
        "支持匿名账号编号注册，支持现金邮寄与多种加密货币支付",
        "客户端开源且公开安全审计报告，WireGuard 默认支持抗量子特性"
      ],
      disadvantages: [
        "同时在线设备上限仅 5 台，多设备家庭共享较紧张",
        "非国内中转/IEPL 机场架构，跨境直连稳定性与晚高峰速率尚未核实",
        "无长期多月买赠优惠，对追求极低单月预算的用户门槛略高"
      ],
      suitableFor: [
        "看重固定月费、不想被长期订阅自动续费套牢的用户",
        "重视账号匿名性与开源协议透明度的技术/隐私用户",
        "需要短期按月灵活启用 VPN 的个人用户"
      ],
      sources: [
        "Mullvad VPN 官方定价与隐私说明 (mullvad.net)",
        "Mullvad 官方 WireGuard 与设备限制文档"
      ],
      lastVerified: "2026-12-03",
      testStatus: "official-data",
      testStatusLabel: "官方公开资料已核验 · 实测尚未核实"
    },
    {
      id: "proton-vpn",
      name: "Proton VPN",
      slug: "proton-vpn",
      category: "隐私与抗干扰商业 VPN",
      description: "由瑞士 Proton 团队运营的开源安全 VPN，提供免费基础档与 Plus 付费档，内置面向严格网络环境的 Stealth 混淆协议。",
      officialUrl: "https://protonvpn.com",
      affiliateUrl: "",
      startingPrice: 9.99,
      currency: "USD",
      priceNote: "月付约 $9.99/月；1–2 年长约首期促销折合约 $3.49–$4.49/月（到期按原价续费）",
      trafficSummary: "免费档不限流量（节点受限）；Plus 档不限流量",
      lineType: "商业 VPN 加密隧道 + Stealth 混淆协议（非机场专线）",
      plans: [
        {
          name: "Proton VPN Free（官方免费档）",
          billingCycle: "monthly",
          billingLabel: "免费",
          price: 0,
          currency: "USD",
          dataGB: null,
          multiplier: 1,
          verified: true,
          note: "官方提供基础免费接入，不支持自选节点与高级特性"
        },
        {
          name: "Proton VPN Plus（月付）",
          billingCycle: "monthly",
          billingLabel: "月付",
          price: 9.99,
          currency: "USD",
          dataGB: null,
          multiplier: 1,
          verified: true,
          note: "支持 10 台设备与 Stealth 协议，含 30 天退款保障"
        },
        {
          name: "Proton VPN Plus（长约促销参考）",
          billingCycle: "yearly",
          billingLabel: "年付/两年付",
          price: 41.88,
          currency: "USD",
          dataGB: null,
          multiplier: 1,
          verified: true,
          note: "首期促销约 $3.49–$4.49/月，注意到期自动续费价格差异"
        }
      ],
      protocols: ["WireGuard", "Stealth（抗 DPI 混淆）", "OpenVPN (UDP/TCP)", "IKEv2", "Smart Protocol"],
      regions: ["全球多国网络节点（免费档与 Plus 档覆盖范围不同）"],
      deviceLimit: "Plus 档支持最多 10 台设备同时连接",
      aiSupport: ["尚未核实（未进行实机 IP 纯净度与 AI 工具测试）"],
      streamingSupport: ["尚未核实（未进行 Netflix / Disney+ 实机解锁测试）"],
      advantages: [
        "总部位于瑞士，客户端开源并通过独立安全审计",
        "原生提供基于 WireGuard 封装的抗审查 Stealth 协议",
        "Plus 支持 10 台设备，且提供无流量上限的官方免费体验档"
      ],
      disadvantages: [
        "单月无绑定购买价格较高（约 $9.99/月）",
        "长约促销到期后通常会恢复标准原价自动续费",
        "中国大陆复杂网络环境下的真实连通率尚未核实"
      ],
      suitableFor: [
        "需要 10 台设备额度且重视开源审计的个人或家庭用户",
        "希望尝试抗 DPI 混淆协议（Stealth）的用户",
        "愿意在 30 天退款期内自行验证网络环境的长期用户"
      ],
      sources: [
        "Proton VPN 官方套餐与协议技术文档 (protonvpn.com)"
      ],
      lastVerified: "2026-12-03",
      testStatus: "official-data",
      testStatusLabel: "官方公开资料已核验 · 实测尚未核实"
    },
    {
      id: "surfshark",
      name: "Surfshark",
      slug: "surfshark",
      category: "多设备性价比商业 VPN",
      description: "主打不限同时在线设备数量的商业 VPN，提供 Starter / One / One+ 三档套餐，两年期入门促销均价较低，但单月订阅价格高昂。",
      officialUrl: "https://surfshark.com",
      affiliateUrl: "",
      startingPrice: 1.99,
      currency: "USD",
      priceNote: "2 年期 Starter 首期折合约 $1.99–$2.49/月；1 年期约 $3.39/月；单月付约 $16.45/月",
      trafficSummary: "不限流量（受个人合理使用条款约束）",
      lineType: "商业 VPN 隧道（WireGuard / OpenVPN / IKEv2）",
      plans: [
        {
          name: "Starter（单月付）",
          billingCycle: "monthly",
          billingLabel: "月付",
          price: 16.45,
          currency: "USD",
          dataGB: null,
          multiplier: 1,
          verified: true,
          note: "单月价格较高，仅适合极短期需求"
        },
        {
          name: "Starter（1 年期促销参考）",
          billingCycle: "yearly",
          billingLabel: "年付",
          price: 40.68,
          currency: "USD",
          dataGB: null,
          multiplier: 1,
          verified: true,
          note: "折合约 $3.39/月，实际以结账页实时促销为准"
        },
        {
          name: "Starter（2 年期促销参考）",
          billingCycle: "biennial",
          billingLabel: "两年付",
          price: 59.76,
          currency: "USD",
          dataGB: null,
          multiplier: 1,
          verified: true,
          note: "首期折合约 $1.99–$2.49/月（需一次性预付多月费用）"
        }
      ],
      protocols: ["WireGuard", "OpenVPN (UDP/TCP)", "IKEv2"],
      regions: ["全球多地区商业 VPN 服务器（具体数量以官网实时列表为准）"],
      deviceLimit: "不限同时连接设备数量（个人合理使用范围）",
      aiSupport: ["尚未核实（未进行实机 ChatGPT / Claude 解锁测试）"],
      streamingSupport: ["尚未核实（未进行实机流媒体解锁测试）"],
      advantages: [
        "不限制同时在线设备数量，适合手机、电脑、平板、电视多端共用",
        "两年期首期折算月均成本在主流商业 VPN 中较低",
        "提供 30 天退款保障与 CleanWeb 基础广告拦截"
      ],
      disadvantages: [
        "单月无长约价格（约 $16.45/月）明显偏高，不适合纯月付",
        "首期优惠结束后存在续费涨价机制，需手动关注取消自动续费",
        "国内直连稳定性与晚高峰丢包情况尚未核实"
      ],
      suitableFor: [
        "拥有超过 5–10 台设备需要同时在线的多端用户",
        "能接受一次性预付 1–2 年费用且熟悉退订流程的用户"
      ],
      sources: [
        "Surfshark 官方定价页与设备策略说明 (surfshark.com)"
      ],
      lastVerified: "2026-12-03",
      testStatus: "official-data",
      testStatusLabel: "官方公开资料已核验 · 实测尚未核实"
    },
    {
      id: "nordvpn",
      name: "NordVPN",
      slug: "nordvpn",
      category: "综合功能型商业 VPN",
      description: "成熟度较高的商业 VPN 服务商，自研基于 WireGuard 的 NordLynx 协议与面向受限网络的 NordWhisper 混淆协议，支持 10 台设备。",
      officialUrl: "https://nordvpn.com",
      affiliateUrl: "",
      startingPrice: 2.99,
      currency: "USD",
      priceNote: "2 年期 Basic 首期折合约 $2.99–$3.49/月；1 年期约 $4.59–$5.49/月；单月付约 $12.99–$14.99/月",
      trafficSummary: "不限流量（最多 10 台设备并发）",
      lineType: "商业 VPN 隧道（NordLynx / NordWhisper / OpenVPN）",
      plans: [
        {
          name: "Basic（单月付）",
          billingCycle: "monthly",
          billingLabel: "月付",
          price: 12.99,
          currency: "USD",
          dataGB: null,
          multiplier: 1,
          verified: true,
          note: "单月成本高，不含长期优惠"
        },
        {
          name: "Basic（1 年期促销参考）",
          billingCycle: "yearly",
          billingLabel: "年付",
          price: 59.88,
          currency: "USD",
          dataGB: null,
          multiplier: 1,
          verified: true,
          note: "折合约 $4.59–$5.49/月，需注意次年原价续费"
        },
        {
          name: "Basic（2 年期促销参考）",
          billingCycle: "biennial",
          billingLabel: "两年付",
          price: 83.76,
          currency: "USD",
          dataGB: null,
          multiplier: 1,
          verified: true,
          note: "折合约 $2.99–$3.49/月，含 30 天退款保障"
        }
      ],
      protocols: ["NordLynx（基于 WireGuard）", "NordWhisper（抗封锁混淆）", "OpenVPN (UDP/TCP)", "IKEv2/IPsec"],
      regions: ["全球多国商业节点网络"],
      deviceLimit: "最多 10 台设备同时在线",
      aiSupport: ["尚未核实（未进行实机 ChatGPT / Claude 访问测试）"],
      streamingSupport: ["尚未核实（未进行实机流媒体解锁测试）"],
      advantages: [
        "支持自研 NordLynx（兼顾 WireGuard 速率与双 NAT 隐私）",
        "新增 NordWhisper 协议用于应对高强度防火墙探测",
        "支持 10 台设备同时连接，提供 30 天退款期"
      ],
      disadvantages: [
        "单月订阅成本高（约 $12.99+/月），套餐梯度（Basic/Plus/Complete）较复杂",
        "首期低价仅限首个订阅周期，续费价格明显上浮",
        "针对中国内地特定运营商的晚高峰连通性尚未核实"
      ],
      suitableFor: [
        "海外办公、跨区出差或需要成熟商业客户端生态的用户",
        "关注多协议切换（NordLynx + NordWhisper）的用户"
      ],
      sources: [
        "NordVPN 官方协议说明与套餐页面 (nordvpn.com)"
      ],
      lastVerified: "2026-12-03",
      testStatus: "official-data",
      testStatusLabel: "官方公开资料已核验 · 实测尚未核实"
    },
    {
      id: "windscribe",
      name: "Windscribe",
      slug: "windscribe",
      category: "灵活计费与免费额度方案",
      description: "支持免费 10GB/月、定制选区（Build-A-Plan $1/地区，最低 $3 起）以及不限流量 Pro 档的 VPN 服务，协议涵盖 Stealth 与 Wstunnel。",
      officialUrl: "https://windscribe.com",
      affiliateUrl: "",
      startingPrice: 0,
      currency: "USD",
      priceNote: "免费档 10GB/月（需验证邮箱）；定制选区 $3/月起；Pro 月付 $9/月，年付约 $69/年",
      trafficSummary: "免费档 2GB/月（无邮箱）或 10GB/月（验证邮箱）；定制加无限流量需额外 $1/月；Pro 不限流量",
      lineType: "商业 VPN 隧道（含 Stealth Stunnel 与 WebSocket Wstunnel）",
      plans: [
        {
          name: "Free（验证邮箱版）",
          billingCycle: "monthly",
          billingLabel: "免费",
          price: 0,
          currency: "USD",
          dataGB: 10,
          multiplier: 1,
          verified: true,
          note: "每月 10GB 免费流量，开放 10 个国家/地区节点"
        },
        {
          name: "Build-A-Plan（定制选区起步）",
          billingCycle: "monthly",
          billingLabel: "月付定制",
          price: 3,
          currency: "USD",
          dataGB: 10,
          multiplier: 1,
          verified: true,
          note: "每个地区 $1/月，最低 $3 结账门槛；加 $1 可升级无限流量与 R.O.B.E.R.T."
        },
        {
          name: "Pro（月付无限流量）",
          billingCycle: "monthly",
          billingLabel: "月付",
          price: 9,
          currency: "USD",
          dataGB: null,
          multiplier: 1,
          verified: true,
          note: "月付 $9/月，支持全部 Pro 节点与无限流量"
        },
        {
          name: "Pro（年付）",
          billingCycle: "yearly",
          billingLabel: "年付",
          price: 69,
          currency: "USD",
          dataGB: null,
          multiplier: 1,
          verified: true,
          note: "年付 $69/年（折合约 $5.75/月）"
        }
      ],
      protocols: ["WireGuard", "Stealth（TLS 封装 OpenVPN）", "Wstunnel（WebSocket 封装）", "OpenVPN (UDP/TCP)", "IKEv2"],
      regions: ["免费档 10 个国家；Pro 档覆盖更多全球地区"],
      deviceLimit: "个人合理使用下不限设备数（严禁多人共享拼车）",
      aiSupport: ["尚未核实（未进行实机 ChatGPT / Claude 解锁测试）"],
      streamingSupport: ["尚未核实（未进行实机流媒体解锁测试）"],
      advantages: [
        "提供每月 10GB 免费试用额度，方便零成本先测本地网络可用性",
        "独创 Build-A-Plan 按需购买地区，低预算仅需 $3/月起",
        "内置 Stealth 与 Wstunnel 两种深度封装混淆协议"
      ],
      disadvantages: [
        "“不限设备”仅限个人名下设备，共享账号易触发风控封号",
        "免费节点与低价定制方案在高峰期的实际带宽表现尚未核实"
      ],
      suitableFor: [
        "想先通过官方免费 10GB 额度测试本地网络环境的新手用户",
        "只需要固定 2–3 个国家节点、预算控制在每月 $3–$4 的轻度用户"
      ],
      sources: [
        "Windscribe 官方定价、定制套餐与协议文档 (windscribe.com)"
      ],
      lastVerified: "2026-12-03",
      testStatus: "official-data",
      testStatusLabel: "官方公开资料已核验 · 实测尚未核实"
    }
  ];

  var SITE_SEARCH_INDEX = [
    { title: "首页：中文机场推荐与 VPN 节点选择指南", path: "index.html", type: "首页", desc: "快速答案、核验推荐、综合排行、场景专题与常见问题" },
    { title: "按需推荐专题中心", path: "recommend/index.html", type: "专题", desc: "按低预算、高端专线、新手入门、稳定性、AI 服务、流媒体选择" },
    { title: "低预算与性价比机场推荐", path: "recommend/budget/index.html", type: "专题", desc: "如何计算每 GB 真实单价与避免长约续费陷阱" },
    { title: "高端专线与高隐私方案推荐", path: "recommend/premium/index.html", type: "专题", desc: "IEPL/IPLC 专线原理、隐私 VPN 对比与适用场景" },
    { title: "新手入门梯子推荐", path: "recommend/beginner/index.html", type: "专题", desc: "低门槛月付试错原则与多平台客户端入门" },
    { title: "高稳定性 VPN 与节点评估", path: "recommend/stable/index.html", type: "专题", desc: "混淆协议、多线冗余与晚高峰可用性判断方法" },
    { title: "AI 服务专用节点选择指南", path: "recommend/ai/index.html", type: "专题", desc: "ChatGPT / Claude 对 IP 纯净度与地区合规的要求" },
    { title: "流媒体解锁节点指南", path: "recommend/streaming/index.html", type: "专题", desc: "原生 IP、解锁机制说明与实机核验状态披露" },
    { title: "2026 综合排行榜", path: "ranking/overall/index.html", type: "排行榜", desc: "基于官方公开可核验维度的透明排名" },
    { title: "2026 性价比排行榜", path: "ranking/value/index.html", type: "排行榜", desc: "区分月付与年付、流量倍率折算规则说明" },
    { title: "2026 低预算排行榜", path: "ranking/budget/index.html", type: "排行榜", desc: "免费额度、月付门槛与按需选区对比" },
    { title: "2026 稳定性排行榜", path: "ranking/stable/index.html", type: "排行榜", desc: "抗封锁协议（Stealth/NordWhisper/WireGuard）对比" },
    { title: "VPN 与机场横向对比工具", path: "compare/index.html", type: "工具", desc: "支持 2–4 家服务同屏对比价格、协议、设备数与优缺点" },
    { title: "Mullvad VPN 资料与深度评测", path: "review/mullvad-vpn/index.html", type: "评测", desc: "€5 固定月费、5 设备上限、WireGuard 抗量子分析" },
    { title: "Proton VPN 资料与深度评测", path: "review/proton-vpn/index.html", type: "评测", desc: "Stealth 抗审查协议、10 设备与瑞士隐私架构" },
    { title: "Surfshark 资料与深度评测", path: "review/surfshark/index.html", type: "评测", desc: "不限设备数、两年期低价与单月价差分析" },
    { title: "NordVPN 资料与深度评测", path: "review/nordvpn/index.html", type: "评测", desc: "NordLynx、NordWhisper 与 10 设备连接评估" },
    { title: "Windscribe 资料与深度评测", path: "review/windscribe/index.html", type: "评测", desc: "免费 10GB、$3 定制选区与 Stealth/Wstunnel" },
    { title: "Windows 使用教程", path: "guides/windows/index.html", type: "教程", desc: "Windows 客户端选型、订阅导入与系统代理/TUN 模式" },
    { title: "Android 安卓使用教程", path: "guides/android/index.html", type: "教程", desc: "安卓客户端安装、分应用代理与后台保活设置" },
    { title: "iOS iPhone/iPad 使用教程", path: "guides/ios/index.html", type: "教程", desc: "外区 Apple ID 注意事项与客户端配置流程" },
    { title: "macOS 使用教程", path: "guides/macos/index.html", type: "教程", desc: "Mac 系统代理、TUN 接管与命令行终端代理配置" },
    { title: "Clash / Mihomo 分流规则教程", path: "guides/clash-rules/index.html", type: "教程", desc: "Rule 模式配置、避免国内流量绕路与倍率浪费" },
    { title: "性价比机场怎么选：每 GB 成本核算", path: "blog/how-to-choose-cost-effective-airport/index.html", type: "指南", desc: "拆解流量倍率、限速条款与长期续费价格陷阱" },
    { title: "机场测速指标怎么看", path: "blog/how-to-read-speed-test-metrics/index.html", type: "指南", desc: "延迟、抖动、丢包率与晚高峰实测的真实意义" },
    { title: "月付套餐 vs 不限时流量包怎么选", path: "blog/monthly-vs-unlimited-time-plans/index.html", type: "指南", desc: "低频备份用户与高频日常用户的计费选择模型" },
    { title: "ChatGPT 与 Claude 节点要求", path: "blog/ai-node-requirements-chatgpt-claude/index.html", type: "指南", desc: "为何共享机房 IP 易触发验证与地区限制解析" },
    { title: "买梯子避坑与防跑路检查清单", path: "blog/avoid-exit-scam-checklist/index.html", type: "指南", desc: "购买前必查的 7 项风险信号与理性月付原则" },
    { title: "IEPL/IPLC 专线与中转线路解析", path: "glossary/iepl-iplc-vs-relay/index.html", type: "百科", desc: "公网直连、中转隧道与专线架构差异" },
    { title: "主流代理与 VPN 协议解析", path: "glossary/proxy-protocols-ss-trojan-vless-wireguard/index.html", type: "百科", desc: "WireGuard、Shadowsocks、Trojan、VLESS 原理对比" },
    { title: "流量倍率是什么意思", path: "glossary/traffic-multiplier/index.html", type: "百科", desc: "1x/2x/5x 倍率如何折算真实可用 GB 数" },
    { title: "DNS 泄漏与 WebRTC 泄漏防护", path: "glossary/dns-leak-and-webrtc/index.html", type: "百科", desc: "跨境网络隐私泄漏原理与基础排查方法" },
    { title: "规则分流与全局代理的区别", path: "glossary/split-tunneling-routing-rules/index.html", type: "百科", desc: "为何日常应优先开启 Rule 规则模式" }
  ];

  root.SITE_AIRPORTS = SITE_AIRPORTS;
  root.SITE_SEARCH_INDEX = SITE_SEARCH_INDEX;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      SITE_AIRPORTS: SITE_AIRPORTS,
      SITE_SEARCH_INDEX: SITE_SEARCH_INDEX
    };
  }
})(typeof window !== "undefined" ? window : globalThis);
