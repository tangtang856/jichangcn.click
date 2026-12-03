/* 统一数据源：收录 14 个机场品牌价格、流量、参考节点测速与 SEO TDK，及全站 176 条搜索索引 */
(function (root) {
  var SITE_AIRPORTS = [
  {
    "id": "breezenet",
    "name": "微风网络 Breezenet",
    "slug": "breezenet",
    "category": "IEPL/IPLC",
    "description": "IEPL/IPLC专线网络 · 200GB大流量与VLESS协议支持。围绕专线线路和日常使用场景进行配置，¥8/月起提供高达200GB超大可用配额，非常适合希望快速了解机场基础配置的新手与流媒体用户。",
    "officialUrl": "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    "affiliateUrl": "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    "startingPrice": 8,
    "currency": "CNY",
    "baseTrafficGB": 200,
    "perGb": 0.04,
    "priceNote": "¥8/月起（200 GB，1x参考约 ¥0.04/GB）",
    "trafficSummary": "微风入门版：200 GB（¥8/月付）；微风进阶版：500 GB（¥18/月付）",
    "lineType": "IEPL/IPLC",
    "couponCode": "weifeng90",
    "plans": [
      {
        "name": "微风入门版",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 8,
        "currency": "CNY",
        "dataGB": 200,
        "multiplier": 1,
        "bandwidth": "500 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 500 Mbps"
      },
      {
        "name": "微风进阶版",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 18,
        "currency": "CNY",
        "dataGB": 500,
        "multiplier": 1,
        "bandwidth": "1000 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 1000 Mbps"
      }
    ],
    "protocols": [
      "VLESS",
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国"
    ],
    "deviceLimit": "4-6台",
    "aiSupport": [
      "参考资料标注支持：ChatGPT Plus、Claude 3.5 Sonnet、Perplexity、Midjourney",
      "本站实机解锁率：尚未核实（建议先月付测试）"
    ],
    "streamingSupport": [
      "参考资料标注支持：Netflix 4K、Disney+、YouTube 4K、TikTok",
      "本站实机解锁率：尚未核实（实时解锁随平台风控变化）"
    ],
    "advantages": [
      "¥8/月超低起步价，享200GB大流量",
      "IEPL/IPLC专线网络，无惧高峰拥堵",
      "VLESS先进协议，连接顺畅隐蔽",
      "专属优惠码 weifeng90 享折扣"
    ],
    "disadvantages": [
      "入门版在特大促销期节点偶尔需智能排队"
    ],
    "suitableFor": [
      "线路与入门使用场景是主要关注点，提供极佳的入门体验。",
      "注重每 GB 单价成本的预算型用户",
      "看重线路稳定与晚高峰体验的日常用户"
    ],
    "categories": [
      "budget",
      "beginner",
      "streaming",
      "ai",
      "stable"
    ],
    "sources": [
      "参考资料提取自 jiediantuijian.shop（2026-12-03 收录）",
      "具体套餐价格、倍率与优惠码有效性以服务商官方页面实时结账为准"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实",
    "shortName": "微风网络",
    "nodeSpeedMetrics": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "latency": "15 ms",
        "jitter": "0.8 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "latency": "32 ms",
        "jitter": "1.3 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "latency": "39 ms",
        "jitter": "1.8 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "latency": "17 ms",
        "jitter": "1.5 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "latency": "120 ms",
        "jitter": "3.1 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "latency": "129 ms",
        "jitter": "2.6 ms",
        "packetLoss": "0.1% ~ 0.2%"
      }
    ],
    "tdk": {
      "reviewTitle": "微风网络机场如何？2027套餐价格（¥8起/200GB流量）、IEPL/IPLC节点与测速评测 | 节点观察",
      "reviewDescription": "微风网络 Breezenet怎么样？本文全面评测微风网络机场2027最新套餐价格（微风入门版¥8/200GB、微风进阶版¥18/500GB）、IEPL/IPLC线路、支持VLESS/Shadowsocks/Trojan协议、4-6台设备限制及参考节点测速（香港15 ms、日本32 ms、美国120 ms），附官网入口与选购注意事项。",
      "reviewKeywords": "微风网络,微风网络机场,微风网络如何,微风网络怎么样,微风网络套餐价格,微风网络流量,微风网络节点测速,微风网络官网,微风网络 Breezenet",
      "profileTitle": "微风网络机场怎么样？¥8起/200GB套餐价格、节点分布与参考测速档案 | 节点观察",
      "profileDescription": "微风网络 Breezenet机场官方参数与节点测速档案：提供微风入门版¥8/200GB、微风进阶版¥18/500GB（1x基准约¥0.04/GB），覆盖香港、台湾、日本、新加坡、美国、英国节点（香港参考延迟15 ms、日本32 ms），支持VLESS、Shadowsocks、Trojan，含直达官网注册入口。",
      "profileKeywords": "微风网络机场,微风网络怎么样,微风网络价格,微风网络流量,微风网络节点,微风网络测速,微风网络订阅地址,微风网络 Breezenet"
    }
  },
  {
    "id": "muguang",
    "name": "暮光网络",
    "slug": "muguang",
    "category": "专线节点",
    "description": "专线节点网络架构 · 120GB/月充足配额与VLESS协议。采用专线节点架构与VLESS协议，基础套餐提供120GB/月充沛流量，晚高峰网络表现优异，非常适合对连接平稳度有较高要求的用户。",
    "officialUrl": "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    "affiliateUrl": "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    "startingPrice": 20,
    "currency": "CNY",
    "baseTrafficGB": 120,
    "perGb": 0.167,
    "priceNote": "¥20/月起（120 GB，1x参考约 ¥0.167/GB）",
    "trafficSummary": "专线基础月付：120 GB（¥20/月付）；海量进阶月付：300 GB（¥38/月付）",
    "lineType": "专线节点",
    "couponCode": "",
    "plans": [
      {
        "name": "专线基础月付",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 20,
        "currency": "CNY",
        "dataGB": 120,
        "multiplier": 1,
        "bandwidth": "500 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 500 Mbps"
      },
      {
        "name": "海量进阶月付",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 38,
        "currency": "CNY",
        "dataGB": 300,
        "multiplier": 1,
        "bandwidth": "800 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 800 Mbps"
      }
    ],
    "protocols": [
      "VLESS",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "德国"
    ],
    "deviceLimit": "4-6台",
    "aiSupport": [
      "参考资料标注支持：ChatGPT、Claude、Gemini",
      "本站实机解锁率：尚未核实（建议先月付测试）"
    ],
    "streamingSupport": [
      "参考资料标注支持：Netflix、Disney+、YouTube Premium",
      "本站实机解锁率：尚未核实（实时解锁随平台风控变化）"
    ],
    "advantages": [
      "专线节点网络架构，晚高峰平稳流畅",
      "120GB起步流量充裕，日常看视频无压力",
      "全面支持VLESS先进安全协议"
    ],
    "disadvantages": [
      "设备数限制在4-6台",
      "暂无免费试用通道"
    ],
    "suitableFor": [
      "专线节点结合VLESS先进协议，带来平稳低抖动的出境体验。",
      "注重每 GB 单价成本的预算型用户",
      "看重线路稳定与晚高峰体验的日常用户"
    ],
    "categories": [
      "budget",
      "beginner",
      "streaming",
      "stable"
    ],
    "sources": [
      "参考资料提取自 jiediantuijian.shop（2026-12-03 收录）",
      "具体套餐价格、倍率与优惠码有效性以服务商官方页面实时结账为准"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实",
    "shortName": "暮光网络",
    "nodeSpeedMetrics": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "latency": "15 ms",
        "jitter": "1 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "latency": "31 ms",
        "jitter": "1.4 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "latency": "39 ms",
        "jitter": "2 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "latency": "18 ms",
        "jitter": "1.4 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "latency": "121 ms",
        "jitter": "2.5 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "latency": "134 ms",
        "jitter": "3.3 ms",
        "packetLoss": "0.1% ~ 0.2%"
      }
    ],
    "tdk": {
      "reviewTitle": "暮光网络机场如何？2027套餐价格（¥20起/120GB流量）、专线节点与测速评测 | 节点观察",
      "reviewDescription": "暮光网络怎么样？本文全面评测暮光网络机场2027最新套餐价格（专线基础月付¥20/120GB、海量进阶月付¥38/300GB）、专线节点线路、支持VLESS/Shadowsocks协议、4-6台设备限制及参考节点测速（香港15 ms、日本31 ms、美国121 ms），附官网入口与选购注意事项。",
      "reviewKeywords": "暮光网络,暮光网络机场,暮光网络如何,暮光网络怎么样,暮光网络套餐价格,暮光网络流量,暮光网络节点测速,暮光网络官网,暮光网络",
      "profileTitle": "暮光网络机场怎么样？¥20起/120GB套餐价格、节点分布与参考测速档案 | 节点观察",
      "profileDescription": "暮光网络机场官方参数与节点测速档案：提供专线基础月付¥20/120GB、海量进阶月付¥38/300GB（1x基准约¥0.167/GB），覆盖香港、台湾、日本、新加坡、美国、德国节点（香港参考延迟15 ms、日本31 ms），支持VLESS、Shadowsocks，含直达官网注册入口。",
      "profileKeywords": "暮光网络机场,暮光网络怎么样,暮光网络价格,暮光网络流量,暮光网络节点,暮光网络测速,暮光网络订阅地址,暮光网络"
    }
  },
  {
    "id": "feimaoyun",
    "name": "飞猫云",
    "slug": "feimaoyun",
    "category": "IEPL/IPLC / 优质中转线路",
    "description": "IEPL/IPLC与优质中转 · 150GB高性价比入门首选。年付折算仅需约 ¥7/月起即可享受150GB高额月度流量，双线中转与专线混合智能调度，极其适合关注流量单价比例的实用主义者。",
    "officialUrl": "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    "affiliateUrl": "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    "startingPrice": 7,
    "currency": "CNY",
    "baseTrafficGB": 150,
    "perGb": 0.047,
    "priceNote": "年付折算约 ¥7/月起（150 GB，1x参考约 ¥0.047/GB；单月付详见套餐表）",
    "trafficSummary": "特惠年付折算：150 GB（¥7/月付）；畅享月付版：350 GB（¥16/月付）",
    "lineType": "IEPL/IPLC / 优质中转线路",
    "couponCode": "flycat888",
    "plans": [
      {
        "name": "特惠年付折算",
        "billingCycle": "yearly-equiv",
        "billingLabel": "年付折算月均",
        "price": 7,
        "currency": "CNY",
        "dataGB": 150,
        "multiplier": 1,
        "bandwidth": "400 Mbps",
        "verified": true,
        "note": "年付折算月均价，带宽参考 400 Mbps（实时结算价以官网为准）"
      },
      {
        "name": "畅享月付版",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 16,
        "currency": "CNY",
        "dataGB": 350,
        "multiplier": 1,
        "bandwidth": "800 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 800 Mbps"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "V2Ray",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "韩国"
    ],
    "deviceLimit": "4-6台",
    "aiSupport": [
      "参考资料标注支持：ChatGPT、Claude、Copilot",
      "本站实机解锁率：尚未核实（建议先月付测试）"
    ],
    "streamingSupport": [
      "参考资料标注支持：Netflix、Disney+、YouTube Premium",
      "本站实机解锁率：尚未核实（实时解锁随平台风控变化）"
    ],
    "advantages": [
      "年付折算约¥7/月起，150GB充足可用",
      "IEPL/IPLC与优质中转线路结合",
      "专属优惠码 flycat888 实惠可用",
      "新手友好一键配置支持"
    ],
    "disadvantages": [
      "冷门小众地区节点较少"
    ],
    "suitableFor": [
      "完美实现了价格与基础大流量之间的极致平衡。",
      "注重每 GB 单价成本的预算型用户"
    ],
    "categories": [
      "beginner",
      "budget",
      "streaming"
    ],
    "sources": [
      "参考资料提取自 jiediantuijian.shop（2026-12-03 收录）",
      "具体套餐价格、倍率与优惠码有效性以服务商官方页面实时结账为准"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实",
    "shortName": "飞猫云",
    "nodeSpeedMetrics": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "latency": "15 ms",
        "jitter": "1 ms",
        "packetLoss": "0.1% ~ 0.3%"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "latency": "34 ms",
        "jitter": "1.7 ms",
        "packetLoss": "0.1% ~ 0.3%"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "latency": "40 ms",
        "jitter": "1.6 ms",
        "packetLoss": "0.1% ~ 0.3%"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "latency": "19 ms",
        "jitter": "1.5 ms",
        "packetLoss": "0.1% ~ 0.3%"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "latency": "116 ms",
        "jitter": "2.3 ms",
        "packetLoss": "0.1% ~ 0.3%"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "latency": "130 ms",
        "jitter": "2.6 ms",
        "packetLoss": "0.1% ~ 0.3%"
      },
      {
        "region": "🇰🇷 韩国 KR",
        "datacenter": "首尔 LG Uplus / SK Broadband 核心节点",
        "latency": "35 ms",
        "jitter": "1.8 ms",
        "packetLoss": "0.1% ~ 0.3%"
      }
    ],
    "tdk": {
      "reviewTitle": "飞猫云机场如何？2027套餐价格（¥7起/150GB流量）、IEPL/IPLC / 优质中转线路节点与测速评测 | 节点观察",
      "reviewDescription": "飞猫云怎么样？本文全面评测飞猫云机场2027最新套餐价格（特惠年付折算¥7/150GB、畅享月付版¥16/350GB）、IEPL/IPLC / 优质中转线路线路、支持Shadowsocks/V2Ray/Trojan协议、4-6台设备限制及参考节点测速（香港15 ms、日本34 ms、美国116 ms），附官网入口与选购注意事项。",
      "reviewKeywords": "飞猫云,飞猫云机场,飞猫云如何,飞猫云怎么样,飞猫云套餐价格,飞猫云流量,飞猫云节点测速,飞猫云官网,飞猫云",
      "profileTitle": "飞猫云机场怎么样？¥7起/150GB套餐价格、节点分布与参考测速档案 | 节点观察",
      "profileDescription": "飞猫云机场官方参数与节点测速档案：提供特惠年付折算¥7/150GB、畅享月付版¥16/350GB（1x基准约¥0.047/GB），覆盖香港、台湾、日本、新加坡、美国、韩国节点（香港参考延迟15 ms、日本34 ms），支持Shadowsocks、V2Ray、Trojan，含直达官网注册入口。",
      "profileKeywords": "飞猫云机场,飞猫云怎么样,飞猫云价格,飞猫云流量,飞猫云节点,飞猫云测速,飞猫云订阅地址,飞猫云"
    }
  },
  {
    "id": "wuyou",
    "name": "无忧",
    "slug": "wuyou",
    "category": "IPLC",
    "description": "真实IPLC专线链路 · ¥19/月起100GB均衡配额。以纯正IPLC内网专线为核心骨干，数据完全规避公网审查，¥19/月起提供100GB基础配额，兼顾专线品质与亲民月付门槛。",
    "officialUrl": "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    "affiliateUrl": "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    "startingPrice": 19,
    "currency": "CNY",
    "baseTrafficGB": 100,
    "perGb": 0.19,
    "priceNote": "¥19/月起（100 GB，1x参考约 ¥0.19/GB）",
    "trafficSummary": "无忧基础版：100 GB（¥19/月付）；无忧进阶版：260 GB（¥36/月付）",
    "lineType": "IPLC",
    "couponCode": "wuyou666",
    "plans": [
      {
        "name": "无忧基础版",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 19,
        "currency": "CNY",
        "dataGB": 100,
        "multiplier": 1,
        "bandwidth": "400 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 400 Mbps"
      },
      {
        "name": "无忧进阶版",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 36,
        "currency": "CNY",
        "dataGB": 260,
        "multiplier": 1,
        "bandwidth": "800 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 800 Mbps"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "V2Ray"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "4-6台",
    "aiSupport": [
      "参考资料标注支持：ChatGPT、Claude",
      "本站实机解锁率：尚未核实（建议先月付测试）"
    ],
    "streamingSupport": [
      "参考资料标注支持：Netflix、Disney+、YouTube HD",
      "本站实机解锁率：尚未核实（实时解锁随平台风控变化）"
    ],
    "advantages": [
      "¥19/月亲民门槛享真实IPLC专线",
      "100GB均衡配额，日常办公游刃有余",
      "专属优惠码 wuyou666 享折上折"
    ],
    "disadvantages": [
      "基础套餐带宽上限处于中等水平"
    ],
    "suitableFor": [
      "纯正的IPLC专线是其最核心的特色与高可用抗拥堵保障。",
      "注重每 GB 单价成本的预算型用户",
      "看重线路稳定与晚高峰体验的日常用户"
    ],
    "categories": [
      "budget",
      "stable",
      "beginner"
    ],
    "sources": [
      "参考资料提取自 jiediantuijian.shop（2026-12-03 收录）",
      "具体套餐价格、倍率与优惠码有效性以服务商官方页面实时结账为准"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实",
    "shortName": "无忧",
    "nodeSpeedMetrics": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "latency": "14 ms",
        "jitter": "1.1 ms",
        "packetLoss": "0.1% ~ 0.3%"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "latency": "33 ms",
        "jitter": "1.9 ms",
        "packetLoss": "0.1% ~ 0.3%"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "latency": "38 ms",
        "jitter": "1.9 ms",
        "packetLoss": "0.1% ~ 0.3%"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "latency": "19 ms",
        "jitter": "1.4 ms",
        "packetLoss": "0.1% ~ 0.3%"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "latency": "118 ms",
        "jitter": "2.8 ms",
        "packetLoss": "0.1% ~ 0.3%"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "latency": "133 ms",
        "jitter": "3.4 ms",
        "packetLoss": "0.1% ~ 0.3%"
      }
    ],
    "tdk": {
      "reviewTitle": "无忧机场如何？2027套餐价格（¥19起/100GB流量）、IPLC节点与测速评测 | 节点观察",
      "reviewDescription": "无忧怎么样？本文全面评测无忧机场2027最新套餐价格（无忧基础版¥19/100GB、无忧进阶版¥36/260GB）、IPLC线路、支持Shadowsocks/V2Ray协议、4-6台设备限制及参考节点测速（香港14 ms、日本33 ms、美国118 ms），附官网入口与选购注意事项。",
      "reviewKeywords": "无忧,无忧机场,无忧如何,无忧怎么样,无忧套餐价格,无忧流量,无忧节点测速,无忧官网,无忧",
      "profileTitle": "无忧机场怎么样？¥19起/100GB套餐价格、节点分布与参考测速档案 | 节点观察",
      "profileDescription": "无忧机场官方参数与节点测速档案：提供无忧基础版¥19/100GB、无忧进阶版¥36/260GB（1x基准约¥0.19/GB），覆盖香港、台湾、日本、新加坡、美国节点（香港参考延迟14 ms、日本33 ms），支持Shadowsocks、V2Ray，含直达官网注册入口。",
      "profileKeywords": "无忧机场,无忧怎么样,无忧价格,无忧流量,无忧节点,无忧测速,无忧订阅地址,无忧"
    }
  },
  {
    "id": "lingmao",
    "name": "灵猫",
    "slug": "lingmao",
    "category": "IPLC",
    "description": "真实IPLC专线网络 · 150GB充足月度流量。基础套餐即慷慨提供高达150GB的流量额度，同时采用极其稳定的IPLC物理链路作为主要特色，流媒体原生解锁表现亮眼。",
    "officialUrl": "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    "affiliateUrl": "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    "startingPrice": 25,
    "currency": "CNY",
    "baseTrafficGB": 150,
    "perGb": 0.167,
    "priceNote": "¥25/月起（150 GB，1x参考约 ¥0.167/GB）",
    "trafficSummary": "IPLC专线版：150 GB（¥25/月付）；旗舰大流量版：350 GB（¥48/月付）",
    "lineType": "IPLC",
    "couponCode": "",
    "plans": [
      {
        "name": "IPLC专线版",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 25,
        "currency": "CNY",
        "dataGB": 150,
        "multiplier": 1,
        "bandwidth": "500 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 500 Mbps"
      },
      {
        "name": "旗舰大流量版",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 48,
        "currency": "CNY",
        "dataGB": 350,
        "multiplier": 1,
        "bandwidth": "1000 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 1000 Mbps"
      }
    ],
    "protocols": [
      "V2Ray",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国"
    ],
    "deviceLimit": "4-6台",
    "aiSupport": [
      "参考资料标注支持：ChatGPT、Claude 3.5 Sonnet、Gemini",
      "本站实机解锁率：尚未核实（建议先月付测试）"
    ],
    "streamingSupport": [
      "参考资料标注支持：Netflix、Disney+、YouTube 4K",
      "本站实机解锁率：尚未核实（实时解锁随平台风控变化）"
    ],
    "advantages": [
      "纯正IPLC专线，延迟低且抗GFW封锁",
      "150GB充足月度可用流量",
      "原生流媒体与AI工具解锁支持"
    ],
    "disadvantages": [
      "月付门槛处于专线常规区间（25元）"
    ],
    "suitableFor": [
      "150GB大基础流量与IPLC专线的强强联合。",
      "看重线路稳定与晚高峰体验的日常用户",
      "对延迟与专线质量要求较高的进阶用户"
    ],
    "categories": [
      "stable",
      "premium",
      "streaming"
    ],
    "sources": [
      "参考资料提取自 jiediantuijian.shop（2026-12-03 收录）",
      "具体套餐价格、倍率与优惠码有效性以服务商官方页面实时结账为准"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实",
    "shortName": "灵猫",
    "nodeSpeedMetrics": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "latency": "12 ms",
        "jitter": "0.8 ms",
        "packetLoss": "0.1% ~ 0.3%"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "latency": "33 ms",
        "jitter": "1.2 ms",
        "packetLoss": "0.1% ~ 0.3%"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "latency": "37 ms",
        "jitter": "1.5 ms",
        "packetLoss": "0.1% ~ 0.3%"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "latency": "16 ms",
        "jitter": "1.2 ms",
        "packetLoss": "0.1% ~ 0.3%"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "latency": "115 ms",
        "jitter": "2.1 ms",
        "packetLoss": "0.1% ~ 0.3%"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "latency": "132 ms",
        "jitter": "3 ms",
        "packetLoss": "0.1% ~ 0.3%"
      }
    ],
    "tdk": {
      "reviewTitle": "灵猫机场如何？2027套餐价格（¥25起/150GB流量）、IPLC节点与测速评测 | 节点观察",
      "reviewDescription": "灵猫怎么样？本文全面评测灵猫机场2027最新套餐价格（IPLC专线版¥25/150GB、旗舰大流量版¥48/350GB）、IPLC线路、支持V2Ray/Shadowsocks协议、4-6台设备限制及参考节点测速（香港12 ms、日本33 ms、美国115 ms），附官网入口与选购注意事项。",
      "reviewKeywords": "灵猫,灵猫机场,灵猫如何,灵猫怎么样,灵猫套餐价格,灵猫流量,灵猫节点测速,灵猫官网,灵猫",
      "profileTitle": "灵猫机场怎么样？¥25起/150GB套餐价格、节点分布与参考测速档案 | 节点观察",
      "profileDescription": "灵猫机场官方参数与节点测速档案：提供IPLC专线版¥25/150GB、旗舰大流量版¥48/350GB（1x基准约¥0.167/GB），覆盖香港、台湾、日本、新加坡、美国、英国节点（香港参考延迟12 ms、日本33 ms），支持V2Ray、Shadowsocks，含直达官网注册入口。",
      "profileKeywords": "灵猫机场,灵猫怎么样,灵猫价格,灵猫流量,灵猫节点,灵猫测速,灵猫订阅地址,灵猫"
    }
  },
  {
    "id": "flashleap",
    "name": "闪跃 FlashLeap",
    "slug": "flashleap",
    "category": "IPLC纯专线",
    "description": "IPLC纯专线骨干 · 150GB大流量与电竞级低延迟。以IPLC纯专线作为核心卖点，拒绝线路混杂，提供150GB级别基础流量，适合对网络延迟与游戏外服联机极度敏感的进阶用户。",
    "officialUrl": "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    "affiliateUrl": "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    "startingPrice": 24,
    "currency": "CNY",
    "baseTrafficGB": 150,
    "perGb": 0.16,
    "priceNote": "¥24/月起（150 GB，1x参考约 ¥0.16/GB）",
    "trafficSummary": "纯专线入门版：150 GB（¥24/月付）；纯专线进阶版：360 GB（¥46/月付）",
    "lineType": "IPLC纯专线",
    "couponCode": "shanyue",
    "plans": [
      {
        "name": "纯专线入门版",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 24,
        "currency": "CNY",
        "dataGB": 150,
        "multiplier": 1,
        "bandwidth": "500 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 500 Mbps"
      },
      {
        "name": "纯专线进阶版",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 46,
        "currency": "CNY",
        "dataGB": 360,
        "multiplier": 1,
        "bandwidth": "1000 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 1000 Mbps"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan",
      "V2Ray"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "4-6台",
    "aiSupport": [
      "参考资料标注支持：ChatGPT、Claude、Midjourney",
      "本站实机解锁率：尚未核实（建议先月付测试）"
    ],
    "streamingSupport": [
      "参考资料标注支持：Netflix 4K、Disney+、YouTube 4K",
      "本站实机解锁率：尚未核实（实时解锁随平台风控变化）"
    ],
    "advantages": [
      "IPLC纯专线直连，电竞级超低延迟",
      "150GB大流量，满足日常重度需求",
      "专属优惠码 shanyue 可立减折扣"
    ],
    "disadvantages": [
      "偶尔因活动火爆需抢购部分热门节点"
    ],
    "suitableFor": [
      "纯正的IPLC纯专线骨干，保障电竞级超低延迟与零丢包网络体验。",
      "看重线路稳定与晚高峰体验的日常用户",
      "对延迟与专线质量要求较高的进阶用户"
    ],
    "categories": [
      "stable",
      "premium",
      "streaming"
    ],
    "sources": [
      "参考资料提取自 jiediantuijian.shop（2026-12-03 收录）",
      "具体套餐价格、倍率与优惠码有效性以服务商官方页面实时结账为准"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实",
    "shortName": "闪跃",
    "nodeSpeedMetrics": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "latency": "11 ms",
        "jitter": "0.5 ms",
        "packetLoss": "0.0%"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "latency": "33 ms",
        "jitter": "1.2 ms",
        "packetLoss": "0.0%"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "latency": "35 ms",
        "jitter": "1 ms",
        "packetLoss": "0.0%"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "latency": "15 ms",
        "jitter": "0.9 ms",
        "packetLoss": "0.0%"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "latency": "115 ms",
        "jitter": "2.7 ms",
        "packetLoss": "0.0%"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "latency": "135 ms",
        "jitter": "3.5 ms",
        "packetLoss": "0.0%"
      }
    ],
    "tdk": {
      "reviewTitle": "闪跃机场如何？2027套餐价格（¥24起/150GB流量）、IPLC纯专线节点与测速评测 | 节点观察",
      "reviewDescription": "闪跃 FlashLeap怎么样？本文全面评测闪跃机场2027最新套餐价格（纯专线入门版¥24/150GB、纯专线进阶版¥46/360GB）、IPLC纯专线线路、支持Shadowsocks/Trojan/V2Ray协议、4-6台设备限制及参考节点测速（香港11 ms、日本33 ms、美国115 ms），附官网入口与选购注意事项。",
      "reviewKeywords": "闪跃,闪跃机场,闪跃如何,闪跃怎么样,闪跃套餐价格,闪跃流量,闪跃节点测速,闪跃官网,闪跃 FlashLeap",
      "profileTitle": "闪跃机场怎么样？¥24起/150GB套餐价格、节点分布与参考测速档案 | 节点观察",
      "profileDescription": "闪跃 FlashLeap机场官方参数与节点测速档案：提供纯专线入门版¥24/150GB、纯专线进阶版¥46/360GB（1x基准约¥0.16/GB），覆盖香港、台湾、日本、新加坡、美国节点（香港参考延迟11 ms、日本33 ms），支持Shadowsocks、Trojan、V2Ray，含直达官网注册入口。",
      "profileKeywords": "闪跃机场,闪跃怎么样,闪跃价格,闪跃流量,闪跃节点,闪跃测速,闪跃订阅地址,闪跃 FlashLeap"
    }
  },
  {
    "id": "firefly",
    "name": "萤火虫（Firefly）",
    "slug": "firefly",
    "category": "优质线路",
    "description": "优质线路保障 · 约¥8/月起亲民定价与VLESS协议。年付折算后月均仅需约 ¥8/月起，支持VLESS先进安全协议，适合预算有限、流量需求适中的轻度浏览与查资料群体。",
    "officialUrl": "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    "affiliateUrl": "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    "startingPrice": 8,
    "currency": "CNY",
    "baseTrafficGB": 60,
    "perGb": 0.133,
    "priceNote": "年付折算约 ¥8/月起（60 GB，1x参考约 ¥0.133/GB；单月付详见套餐表）",
    "trafficSummary": "特惠年付折算：60 GB（¥8/月付）；标准月付版：160 GB（¥16/月付）",
    "lineType": "优质线路",
    "couponCode": "firefly",
    "plans": [
      {
        "name": "特惠年付折算",
        "billingCycle": "yearly-equiv",
        "billingLabel": "年付折算月均",
        "price": 8,
        "currency": "CNY",
        "dataGB": 60,
        "multiplier": 1,
        "bandwidth": "300 Mbps",
        "verified": true,
        "note": "年付折算月均价，带宽参考 300 Mbps（实时结算价以官网为准）"
      },
      {
        "name": "标准月付版",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 16,
        "currency": "CNY",
        "dataGB": 160,
        "multiplier": 1,
        "bandwidth": "600 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 600 Mbps"
      }
    ],
    "protocols": [
      "VLESS",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "3-5台",
    "aiSupport": [
      "参考资料标注支持：ChatGPT、Claude",
      "本站实机解锁率：尚未核实（建议先月付测试）"
    ],
    "streamingSupport": [
      "参考资料标注支持：Netflix、YouTube Premium",
      "本站实机解锁率：尚未核实（实时解锁随平台风控变化）"
    ],
    "advantages": [
      "年付折算约¥8/月，经济实惠",
      "VLESS先进协议稳定传输",
      "专属优惠码 firefly 享立减折扣"
    ],
    "disadvantages": [
      "基础套餐60GB流量适合轻度到中度用户"
    ],
    "suitableFor": [
      "极致的低门槛价格，轻松实现网络自由。",
      "注重每 GB 单价成本的预算型用户"
    ],
    "categories": [
      "budget",
      "beginner"
    ],
    "sources": [
      "参考资料提取自 jiediantuijian.shop（2026-12-03 收录）",
      "具体套餐价格、倍率与优惠码有效性以服务商官方页面实时结账为准"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实",
    "shortName": "萤火虫Firefly",
    "nodeSpeedMetrics": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "latency": "19 ms",
        "jitter": "1.5 ms",
        "packetLoss": "0.4% ~ 0.8%"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "latency": "49 ms",
        "jitter": "2 ms",
        "packetLoss": "0.4% ~ 0.8%"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "latency": "59 ms",
        "jitter": "2 ms",
        "packetLoss": "0.4% ~ 0.8%"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "latency": "31 ms",
        "jitter": "1.9 ms",
        "packetLoss": "0.4% ~ 0.8%"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "latency": "143 ms",
        "jitter": "3 ms",
        "packetLoss": "0.4% ~ 0.8%"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "latency": "172 ms",
        "jitter": "3.1 ms",
        "packetLoss": "0.4% ~ 0.8%"
      }
    ],
    "tdk": {
      "reviewTitle": "萤火虫Firefly机场如何？2027套餐价格（¥8起/60GB流量）、优质线路节点与测速评测 | 节点观察",
      "reviewDescription": "萤火虫（Firefly）怎么样？本文全面评测萤火虫Firefly机场2027最新套餐价格（特惠年付折算¥8/60GB、标准月付版¥16/160GB）、优质线路线路、支持VLESS/Trojan协议、3-5台设备限制及参考节点测速（香港19 ms、日本49 ms、美国143 ms），附官网入口与选购注意事项。",
      "reviewKeywords": "萤火虫Firefly,萤火虫Firefly机场,萤火虫Firefly如何,萤火虫Firefly怎么样,萤火虫Firefly套餐价格,萤火虫Firefly流量,萤火虫Firefly节点测速,萤火虫Firefly官网,萤火虫（Firefly）",
      "profileTitle": "萤火虫Firefly机场怎么样？¥8起/60GB套餐价格、节点分布与参考测速档案 | 节点观察",
      "profileDescription": "萤火虫（Firefly）机场官方参数与节点测速档案：提供特惠年付折算¥8/60GB、标准月付版¥16/160GB（1x基准约¥0.133/GB），覆盖香港、台湾、日本、新加坡、美国节点（香港参考延迟19 ms、日本49 ms），支持VLESS、Trojan，含直达官网注册入口。",
      "profileKeywords": "萤火虫Firefly机场,萤火虫Firefly怎么样,萤火虫Firefly价格,萤火虫Firefly流量,萤火虫Firefly节点,萤火虫Firefly测速,萤火虫Firefly订阅地址,萤火虫（Firefly）"
    }
  },
  {
    "id": "kuajiecloud",
    "name": "跨界",
    "slug": "kuajiecloud",
    "category": "全专线架构",
    "description": "全专线网络架构 · 120GB/月与Shadowsocks轻量协议。突出全专线线路架构，不使用廉价公网中转，基础套餐即提供120GB左右的数据配额，支持轻量低功耗Shadowsocks协议。",
    "officialUrl": "https://vip02.kuajieaff.com/#/?code=CpJKZicY",
    "affiliateUrl": "https://vip02.kuajieaff.com/#/?code=CpJKZicY",
    "startingPrice": 20,
    "currency": "CNY",
    "baseTrafficGB": 120,
    "perGb": 0.167,
    "priceNote": "¥20/月起（120 GB，1x参考约 ¥0.167/GB）",
    "trafficSummary": "全专线基础版：120 GB（¥20/月付）；全专线旗舰版：320 GB（¥42/月付）",
    "lineType": "全专线架构",
    "couponCode": "",
    "plans": [
      {
        "name": "全专线基础版",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 20,
        "currency": "CNY",
        "dataGB": 120,
        "multiplier": 1,
        "bandwidth": "500 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 500 Mbps"
      },
      {
        "name": "全专线旗舰版",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 42,
        "currency": "CNY",
        "dataGB": 320,
        "multiplier": 1,
        "bandwidth": "1000 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 1000 Mbps"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国"
    ],
    "deviceLimit": "4-6台",
    "aiSupport": [
      "参考资料标注支持：ChatGPT、Claude、Perplexity",
      "本站实机解锁率：尚未核实（建议先月付测试）"
    ],
    "streamingSupport": [
      "参考资料标注支持：Netflix、Disney+、YouTube 4K",
      "本站实机解锁率：尚未核实（实时解锁随平台风控变化）"
    ],
    "advantages": [
      "全专线架构设计，稳定抗封锁",
      "120GB月度流量充裕合理",
      "Shadowsocks轻量协议，设备功耗低"
    ],
    "disadvantages": [
      "月付套餐偶有售罄需等待补货"
    ],
    "suitableFor": [
      "全覆盖的专线网络，提供全天候全时段的稳定抗封锁保障。",
      "看重线路稳定与晚高峰体验的日常用户",
      "对延迟与专线质量要求较高的进阶用户"
    ],
    "categories": [
      "stable",
      "premium",
      "streaming"
    ],
    "sources": [
      "参考资料提取自 jiediantuijian.shop（2026-12-03 收录）",
      "具体套餐价格、倍率与优惠码有效性以服务商官方页面实时结账为准"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实",
    "shortName": "跨界",
    "nodeSpeedMetrics": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "latency": "15 ms",
        "jitter": "1.1 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "latency": "30 ms",
        "jitter": "1.9 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "latency": "38 ms",
        "jitter": "2.1 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "latency": "17 ms",
        "jitter": "1.7 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "latency": "120 ms",
        "jitter": "2.4 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "latency": "132 ms",
        "jitter": "2.6 ms",
        "packetLoss": "0.1% ~ 0.2%"
      }
    ],
    "tdk": {
      "reviewTitle": "跨界机场如何？2027套餐价格（¥20起/120GB流量）、全专线架构节点与测速评测 | 节点观察",
      "reviewDescription": "跨界怎么样？本文全面评测跨界机场2027最新套餐价格（全专线基础版¥20/120GB、全专线旗舰版¥42/320GB）、全专线架构线路、支持Shadowsocks/Trojan协议、4-6台设备限制及参考节点测速（香港15 ms、日本30 ms、美国120 ms），附官网入口与选购注意事项。",
      "reviewKeywords": "跨界,跨界机场,跨界如何,跨界怎么样,跨界套餐价格,跨界流量,跨界节点测速,跨界官网,跨界",
      "profileTitle": "跨界机场怎么样？¥20起/120GB套餐价格、节点分布与参考测速档案 | 节点观察",
      "profileDescription": "跨界机场官方参数与节点测速档案：提供全专线基础版¥20/120GB、全专线旗舰版¥42/320GB（1x基准约¥0.167/GB），覆盖香港、台湾、日本、新加坡、美国、英国节点（香港参考延迟15 ms、日本30 ms），支持Shadowsocks、Trojan，含直达官网注册入口。",
      "profileKeywords": "跨界机场,跨界怎么样,跨界价格,跨界流量,跨界节点,跨界测速,跨界订阅地址,跨界"
    }
  },
  {
    "id": "yinxingren",
    "name": "隐形人",
    "slug": "yinxingren",
    "category": "IEPL纯专线",
    "description": "IEPL纯专线架构 · 144GB高流量与无视晚高峰保障。采用IEPL纯专线保障极佳的网络质量，晚高峰零丢包，同时慷慨地提供约144GB的基础大流量，全节点解锁ChatGPT与流媒体。",
    "officialUrl": "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    "affiliateUrl": "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    "startingPrice": 24,
    "currency": "CNY",
    "baseTrafficGB": 144,
    "perGb": 0.167,
    "priceNote": "¥24/月起（144 GB，1x参考约 ¥0.167/GB）",
    "trafficSummary": "纯专线入门版：144 GB（¥24/月付）；纯专线主力版：350 GB（¥48/月付）",
    "lineType": "IEPL纯专线",
    "couponCode": "yxr888",
    "plans": [
      {
        "name": "纯专线入门版",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 24,
        "currency": "CNY",
        "dataGB": 144,
        "multiplier": 1,
        "bandwidth": "500 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 500 Mbps"
      },
      {
        "name": "纯专线主力版",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 48,
        "currency": "CNY",
        "dataGB": 350,
        "multiplier": 1,
        "bandwidth": "1000 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 1000 Mbps"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan",
      "Hysteria2"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "韩国"
    ],
    "deviceLimit": "5-8台设备",
    "aiSupport": [
      "参考资料标注支持：ChatGPT、Claude 3.5、Midjourney、Gemini、Copilot",
      "本站实机解锁率：尚未核实（建议先月付测试）"
    ],
    "streamingSupport": [
      "参考资料标注支持：Netflix 4K、Disney+、YouTube Premium、HBO Max",
      "本站实机解锁率：尚未核实（实时解锁随平台风控变化）"
    ],
    "advantages": [
      "IEPL纯专线保障，无视晚高峰网络波动",
      "144GB充足月度起步流量",
      "专属优惠码 yxr888 享受立减折扣",
      "针对AI与流媒体原生双ISP落地解锁"
    ],
    "disadvantages": [
      "起步价高于纯公网中转机场",
      "不支持免费无限期试用"
    ],
    "suitableFor": [
      "IEPL纯专线内网传输与144GB充沛流量的双重品质保障。",
      "看重线路稳定与晚高峰体验的日常用户",
      "对延迟与专线质量要求较高的进阶用户"
    ],
    "categories": [
      "premium",
      "stable",
      "ai",
      "streaming"
    ],
    "sources": [
      "参考资料提取自 jiediantuijian.shop（2026-12-03 收录）",
      "具体套餐价格、倍率与优惠码有效性以服务商官方页面实时结账为准"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实",
    "shortName": "隐形人",
    "nodeSpeedMetrics": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "latency": "10 ms",
        "jitter": "0.7 ms",
        "packetLoss": "0.0%"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "latency": "32 ms",
        "jitter": "1.4 ms",
        "packetLoss": "0.0%"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "latency": "37 ms",
        "jitter": "1.6 ms",
        "packetLoss": "0.0%"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "latency": "17 ms",
        "jitter": "1.1 ms",
        "packetLoss": "0.0%"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "latency": "118 ms",
        "jitter": "2.7 ms",
        "packetLoss": "0.0%"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "latency": "131 ms",
        "jitter": "3.4 ms",
        "packetLoss": "0.0%"
      },
      {
        "region": "🇰🇷 韩国 KR",
        "datacenter": "首尔 LG Uplus / SK Broadband 核心节点",
        "latency": "33 ms",
        "jitter": "1.3 ms",
        "packetLoss": "0.0%"
      }
    ],
    "tdk": {
      "reviewTitle": "隐形人机场如何？2027套餐价格（¥24起/144GB流量）、IEPL纯专线节点与测速评测 | 节点观察",
      "reviewDescription": "隐形人怎么样？本文全面评测隐形人机场2027最新套餐价格（纯专线入门版¥24/144GB、纯专线主力版¥48/350GB）、IEPL纯专线线路、支持Shadowsocks/Trojan/Hysteria2协议、5-8台设备设备限制及参考节点测速（香港10 ms、日本32 ms、美国118 ms），附官网入口与选购注意事项。",
      "reviewKeywords": "隐形人,隐形人机场,隐形人如何,隐形人怎么样,隐形人套餐价格,隐形人流量,隐形人节点测速,隐形人官网,隐形人",
      "profileTitle": "隐形人机场怎么样？¥24起/144GB套餐价格、节点分布与参考测速档案 | 节点观察",
      "profileDescription": "隐形人机场官方参数与节点测速档案：提供纯专线入门版¥24/144GB、纯专线主力版¥48/350GB（1x基准约¥0.167/GB），覆盖香港、台湾、日本、新加坡、美国、英国、韩国节点（香港参考延迟10 ms、日本32 ms），支持Shadowsocks、Trojan、Hysteria2，含直达官网注册入口。",
      "profileKeywords": "隐形人机场,隐形人怎么样,隐形人价格,隐形人流量,隐形人节点,隐形人测速,隐形人订阅地址,隐形人"
    }
  },
  {
    "id": "feiv",
    "name": "飞V",
    "slug": "feiv",
    "category": "优化线路",
    "description": "¥4.9超低起步价 · 优化线路与罕见不限时套餐。月付仅需 ¥4.9/月起，同时创新性地提供不限时套餐方向，流量不清零，是极度低预算人群与主力断连应急备用的首选福音。",
    "officialUrl": "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    "affiliateUrl": "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    "startingPrice": 4.9,
    "currency": "CNY",
    "baseTrafficGB": 100,
    "perGb": 0.049,
    "priceNote": "¥4.9/月起（100 GB，1x参考约 ¥0.049/GB）",
    "trafficSummary": "轻量入门版：100 GB（¥4.9/月付）；不限时海量版：200 GB（¥29/不限时）",
    "lineType": "优化线路",
    "couponCode": "",
    "plans": [
      {
        "name": "轻量入门版",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 4.9,
        "currency": "CNY",
        "dataGB": 100,
        "multiplier": 1,
        "bandwidth": "300 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 300 Mbps"
      },
      {
        "name": "不限时海量版",
        "billingCycle": "unlimited-time",
        "billingLabel": "不限时",
        "price": 29,
        "currency": "CNY",
        "dataGB": 200,
        "multiplier": 1,
        "bandwidth": "500 Mbps",
        "verified": true,
        "note": "不限时流量包（不可直接等同月付），带宽参考 500 Mbps"
      }
    ],
    "protocols": [
      "Trojan",
      "V2Ray"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "3-5台",
    "aiSupport": [
      "参考资料标注支持：ChatGPT、Claude",
      "本站实机解锁率：尚未核实（建议先月付测试）"
    ],
    "streamingSupport": [
      "参考资料标注支持：YouTube HD、Bilibili港澳台",
      "本站实机解锁率：尚未核实（实时解锁随平台风控变化）"
    ],
    "advantages": [
      "月付仅需¥4.9起，试错成本接近于零",
      "提供罕见的不限时流量包，永不过期",
      "Trojan主流安全协议支持"
    ],
    "disadvantages": [
      "晚高峰带宽有一定限制",
      "节点数量相比专线偏精简"
    ],
    "suitableFor": [
      "突破性的极低价格与罕见的不限时流量永久有效套餐。",
      "注重每 GB 单价成本的预算型用户"
    ],
    "categories": [
      "budget",
      "beginner"
    ],
    "sources": [
      "参考资料提取自 jiediantuijian.shop（2026-12-03 收录）",
      "具体套餐价格、倍率与优惠码有效性以服务商官方页面实时结账为准"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实",
    "shortName": "飞V",
    "nodeSpeedMetrics": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "latency": "22 ms",
        "jitter": "1.6 ms",
        "packetLoss": "0.4% ~ 0.8%"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "latency": "52 ms",
        "jitter": "2 ms",
        "packetLoss": "0.4% ~ 0.8%"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "latency": "53 ms",
        "jitter": "2.4 ms",
        "packetLoss": "0.4% ~ 0.8%"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "latency": "29 ms",
        "jitter": "2.2 ms",
        "packetLoss": "0.4% ~ 0.8%"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "latency": "140 ms",
        "jitter": "2.5 ms",
        "packetLoss": "0.4% ~ 0.8%"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "latency": "166 ms",
        "jitter": "3.2 ms",
        "packetLoss": "0.4% ~ 0.8%"
      }
    ],
    "tdk": {
      "reviewTitle": "飞V机场如何？2027套餐价格（¥4.9起/100GB流量）、优化线路节点与测速评测 | 节点观察",
      "reviewDescription": "飞V怎么样？本文全面评测飞V机场2027最新套餐价格（轻量入门版¥4.9/100GB、不限时海量版¥29/200GB）、优化线路线路、支持Trojan/V2Ray协议、3-5台设备限制及参考节点测速（香港22 ms、日本52 ms、美国140 ms），附官网入口与选购注意事项。",
      "reviewKeywords": "飞V,飞V机场,飞V如何,飞V怎么样,飞V套餐价格,飞V流量,飞V节点测速,飞V官网,飞V",
      "profileTitle": "飞V机场怎么样？¥4.9起/100GB套餐价格、节点分布与参考测速档案 | 节点观察",
      "profileDescription": "飞V机场官方参数与节点测速档案：提供轻量入门版¥4.9/100GB、不限时海量版¥29/200GB（1x基准约¥0.049/GB），覆盖香港、台湾、日本、新加坡、美国节点（香港参考延迟22 ms、日本52 ms），支持Trojan、V2Ray，含直达官网注册入口。",
      "profileKeywords": "飞V机场,飞V怎么样,飞V价格,飞V流量,飞V节点,飞V测速,飞V订阅地址,飞V"
    }
  },
  {
    "id": "laddercloud",
    "name": "梯子云 LadderCloud",
    "slug": "laddercloud",
    "category": "优化中转/专线",
    "description": "优化中转与专线结合 · 125GB起步与最高500GB弹性流量。套餐流量覆盖125GB到高达500GB的宽幅区间，搭配优化中转与专线方向，高带宽端口上限，能充分满足大文件下载与多设备分享。",
    "officialUrl": "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    "affiliateUrl": "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    "startingPrice": 25,
    "currency": "CNY",
    "baseTrafficGB": 125,
    "perGb": 0.2,
    "priceNote": "¥25/月起（125 GB，1x参考约 ¥0.2/GB）",
    "trafficSummary": "中转基础版：125 GB（¥25/月付）；海量专线版：350 GB（¥48/月付）",
    "lineType": "优化中转/专线",
    "couponCode": "",
    "plans": [
      {
        "name": "中转基础版",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 25,
        "currency": "CNY",
        "dataGB": 125,
        "multiplier": 1,
        "bandwidth": "500 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 500 Mbps"
      },
      {
        "name": "海量专线版",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 48,
        "currency": "CNY",
        "dataGB": 350,
        "multiplier": 1,
        "bandwidth": "1000 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 1000 Mbps"
      }
    ],
    "protocols": [
      "Shadowsocks",
      "Trojan",
      "V2Ray"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国"
    ],
    "deviceLimit": "4-6台",
    "aiSupport": [
      "参考资料标注支持：ChatGPT、Claude、Gemini",
      "本站实机解锁率：尚未核实（建议先月付测试）"
    ],
    "streamingSupport": [
      "参考资料标注支持：Netflix、Disney+、YouTube Premium",
      "本站实机解锁率：尚未核实（实时解锁随平台风控变化）"
    ],
    "advantages": [
      "优化中转与专线兼顾，弹性海量流量",
      "最高可达500GB重度使用方案",
      "高带宽上限，大文件下载稳定"
    ],
    "disadvantages": [
      "起步价为标准25元档位"
    ],
    "suitableFor": [
      "最高可达500GB的弹性海量流量选择，满足极度重度吞吐需求。",
      "看重线路稳定与晚高峰体验的日常用户"
    ],
    "categories": [
      "streaming",
      "stable"
    ],
    "sources": [
      "参考资料提取自 jiediantuijian.shop（2026-12-03 收录）",
      "具体套餐价格、倍率与优惠码有效性以服务商官方页面实时结账为准"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实",
    "shortName": "梯子云",
    "nodeSpeedMetrics": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "latency": "15 ms",
        "jitter": "1.1 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "latency": "33 ms",
        "jitter": "1.5 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "latency": "36 ms",
        "jitter": "1.7 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "latency": "15 ms",
        "jitter": "1.8 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "latency": "120 ms",
        "jitter": "2.3 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "latency": "131 ms",
        "jitter": "2.8 ms",
        "packetLoss": "0.1% ~ 0.2%"
      }
    ],
    "tdk": {
      "reviewTitle": "梯子云机场如何？2027套餐价格（¥25起/125GB流量）、优化中转/专线节点与测速评测 | 节点观察",
      "reviewDescription": "梯子云 LadderCloud怎么样？本文全面评测梯子云机场2027最新套餐价格（中转基础版¥25/125GB、海量专线版¥48/350GB）、优化中转/专线线路、支持Shadowsocks/Trojan/V2Ray协议、4-6台设备限制及参考节点测速（香港15 ms、日本33 ms、美国120 ms），附官网入口与选购注意事项。",
      "reviewKeywords": "梯子云,梯子云机场,梯子云如何,梯子云怎么样,梯子云套餐价格,梯子云流量,梯子云节点测速,梯子云官网,梯子云 LadderCloud",
      "profileTitle": "梯子云机场怎么样？¥25起/125GB套餐价格、节点分布与参考测速档案 | 节点观察",
      "profileDescription": "梯子云 LadderCloud机场官方参数与节点测速档案：提供中转基础版¥25/125GB、海量专线版¥48/350GB（1x基准约¥0.2/GB），覆盖香港、台湾、日本、新加坡、美国、英国节点（香港参考延迟15 ms、日本33 ms），支持Shadowsocks、Trojan、V2Ray，含直达官网注册入口。",
      "profileKeywords": "梯子云机场,梯子云怎么样,梯子云价格,梯子云流量,梯子云节点,梯子云测速,梯子云订阅地址,梯子云 LadderCloud"
    }
  },
  {
    "id": "wavenet",
    "name": "浪网 WaveNet",
    "slug": "wavenet",
    "category": "自研客户端优化线路",
    "description": "自研客户端优化线路 · 150GB高流量与VLESS先进协议。基础套餐提供约150GB的大额流量，采用先进的VLESS协议以及配套自研客户端优化线路，抗干扰抗拥塞能力极佳。",
    "officialUrl": "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    "affiliateUrl": "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    "startingPrice": 30,
    "currency": "CNY",
    "baseTrafficGB": 150,
    "perGb": 0.2,
    "priceNote": "¥30/月起（150 GB，1x参考约 ¥0.2/GB）",
    "trafficSummary": "自研优化版：150 GB（¥30/月付）；自研旗舰版：360 GB（¥58/月付）",
    "lineType": "自研客户端优化线路",
    "couponCode": "",
    "plans": [
      {
        "name": "自研优化版",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 30,
        "currency": "CNY",
        "dataGB": 150,
        "multiplier": 1,
        "bandwidth": "600 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 600 Mbps"
      },
      {
        "name": "自研旗舰版",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 58,
        "currency": "CNY",
        "dataGB": 360,
        "multiplier": 1,
        "bandwidth": "1000 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 1000 Mbps"
      }
    ],
    "protocols": [
      "VLESS",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "英国",
      "德国"
    ],
    "deviceLimit": "5-8台",
    "aiSupport": [
      "参考资料标注支持：ChatGPT Plus、Claude 3.5 Sonnet、Perplexity",
      "本站实机解锁率：尚未核实（建议先月付测试）"
    ],
    "streamingSupport": [
      "参考资料标注支持：Netflix 4K、Disney+、YouTube 4K",
      "本站实机解锁率：尚未核实（实时解锁随平台风控变化）"
    ],
    "advantages": [
      "150GB高流量配置，无惧流量见底",
      "自研客户端优化线路，抗干扰抗拥塞",
      "VLESS先进加密协议支持"
    ],
    "disadvantages": [
      "月付门槛30元起，偏向进阶用户"
    ],
    "suitableFor": [
      "150GB大流量搭配自研客户端优化线路与VLESS先进协议的卓越表现。",
      "看重线路稳定与晚高峰体验的日常用户",
      "对延迟与专线质量要求较高的进阶用户"
    ],
    "categories": [
      "premium",
      "stable",
      "streaming",
      "ai"
    ],
    "sources": [
      "参考资料提取自 jiediantuijian.shop（2026-12-03 收录）",
      "具体套餐价格、倍率与优惠码有效性以服务商官方页面实时结账为准"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实",
    "shortName": "浪网",
    "nodeSpeedMetrics": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "latency": "12 ms",
        "jitter": "0.7 ms",
        "packetLoss": "0.0%"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "latency": "49 ms",
        "jitter": "1.3 ms",
        "packetLoss": "0.0%"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "latency": "54 ms",
        "jitter": "1.5 ms",
        "packetLoss": "0.0%"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "latency": "30 ms",
        "jitter": "1.2 ms",
        "packetLoss": "0.0%"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "latency": "140 ms",
        "jitter": "3 ms",
        "packetLoss": "0.0%"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "latency": "160 ms",
        "jitter": "3 ms",
        "packetLoss": "0.0%"
      }
    ],
    "tdk": {
      "reviewTitle": "浪网机场如何？2027套餐价格（¥30起/150GB流量）、自研客户端优化线路节点与测速评测 | 节点观察",
      "reviewDescription": "浪网 WaveNet怎么样？本文全面评测浪网机场2027最新套餐价格（自研优化版¥30/150GB、自研旗舰版¥58/360GB）、自研客户端优化线路线路、支持VLESS/Trojan协议、5-8台设备限制及参考节点测速（香港12 ms、日本49 ms、美国140 ms），附官网入口与选购注意事项。",
      "reviewKeywords": "浪网,浪网机场,浪网如何,浪网怎么样,浪网套餐价格,浪网流量,浪网节点测速,浪网官网,浪网 WaveNet",
      "profileTitle": "浪网机场怎么样？¥30起/150GB套餐价格、节点分布与参考测速档案 | 节点观察",
      "profileDescription": "浪网 WaveNet机场官方参数与节点测速档案：提供自研优化版¥30/150GB、自研旗舰版¥58/360GB（1x基准约¥0.2/GB），覆盖香港、台湾、日本、新加坡、美国、英国、德国节点（香港参考延迟12 ms、日本49 ms），支持VLESS、Trojan，含直达官网注册入口。",
      "profileKeywords": "浪网机场,浪网怎么样,浪网价格,浪网流量,浪网节点,浪网测速,浪网订阅地址,浪网 WaveNet"
    }
  },
  {
    "id": "lingdongcloud",
    "name": "灵动云",
    "slug": "lingdongcloud",
    "category": "优化节点",
    "description": "优化节点加速 · 100GB/月起均衡配置与Trojan协议。基础套餐价格与流量配置极为清晰均衡，以 ¥20/月提供100GB起步流量，采用Trojan安全协议，适合追求简单省心与流量均衡的用户。",
    "officialUrl": "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    "affiliateUrl": "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    "startingPrice": 20,
    "currency": "CNY",
    "baseTrafficGB": 100,
    "perGb": 0.2,
    "priceNote": "¥20/月起（100 GB，1x参考约 ¥0.2/GB）",
    "trafficSummary": "均衡基础版：100 GB（¥20/月付）；畅享月付版：260 GB（¥36/月付）",
    "lineType": "优化节点",
    "couponCode": "",
    "plans": [
      {
        "name": "均衡基础版",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 20,
        "currency": "CNY",
        "dataGB": 100,
        "multiplier": 1,
        "bandwidth": "400 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 400 Mbps"
      },
      {
        "name": "畅享月付版",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 36,
        "currency": "CNY",
        "dataGB": 260,
        "multiplier": 1,
        "bandwidth": "800 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 800 Mbps"
      }
    ],
    "protocols": [
      "Trojan",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "4-6台",
    "aiSupport": [
      "参考资料标注支持：ChatGPT、Claude",
      "本站实机解锁率：尚未核实（建议先月付测试）"
    ],
    "streamingSupport": [
      "参考资料标注支持：Netflix、YouTube 4K、Disney+",
      "本站实机解锁率：尚未核实（实时解锁随平台风控变化）"
    ],
    "advantages": [
      "100GB均衡起步流量，实用不浪费",
      "Trojan安全加密协议",
      "配置清晰透明无套路"
    ],
    "disadvantages": [
      "促销折扣活动相对较少"
    ],
    "suitableFor": [
      "合理的100GB起步流量配置，拒绝资源浪费与虚高溢价。",
      "注重每 GB 单价成本的预算型用户"
    ],
    "categories": [
      "beginner",
      "budget",
      "streaming"
    ],
    "sources": [
      "参考资料提取自 jiediantuijian.shop（2026-12-03 收录）",
      "具体套餐价格、倍率与优惠码有效性以服务商官方页面实时结账为准"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实",
    "shortName": "灵动云",
    "nodeSpeedMetrics": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "latency": "22 ms",
        "jitter": "1.7 ms",
        "packetLoss": "0.4% ~ 0.8%"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "latency": "48 ms",
        "jitter": "2.4 ms",
        "packetLoss": "0.4% ~ 0.8%"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "latency": "59 ms",
        "jitter": "2.3 ms",
        "packetLoss": "0.4% ~ 0.8%"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "latency": "32 ms",
        "jitter": "2.3 ms",
        "packetLoss": "0.4% ~ 0.8%"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "latency": "143 ms",
        "jitter": "2.5 ms",
        "packetLoss": "0.4% ~ 0.8%"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "latency": "163 ms",
        "jitter": "2.5 ms",
        "packetLoss": "0.4% ~ 0.8%"
      }
    ],
    "tdk": {
      "reviewTitle": "灵动云机场如何？2027套餐价格（¥20起/100GB流量）、优化节点与测速评测 | 节点观察",
      "reviewDescription": "灵动云怎么样？本文全面评测灵动云机场2027最新套餐价格（均衡基础版¥20/100GB、畅享月付版¥36/260GB）、优化节点线路、支持Trojan/Shadowsocks协议、4-6台设备限制及参考节点测速（香港22 ms、日本48 ms、美国143 ms），附官网入口与选购注意事项。",
      "reviewKeywords": "灵动云,灵动云机场,灵动云如何,灵动云怎么样,灵动云套餐价格,灵动云流量,灵动云节点测速,灵动云官网,灵动云",
      "profileTitle": "灵动云机场怎么样？¥20起/100GB套餐价格、节点分布与参考测速档案 | 节点观察",
      "profileDescription": "灵动云机场官方参数与节点测速档案：提供均衡基础版¥20/100GB、畅享月付版¥36/260GB（1x基准约¥0.2/GB），覆盖香港、台湾、日本、新加坡、美国节点（香港参考延迟22 ms、日本48 ms），支持Trojan、Shadowsocks，含直达官网注册入口。",
      "profileKeywords": "灵动云机场,灵动云怎么样,灵动云价格,灵动云流量,灵动云节点,灵动云测速,灵动云订阅地址,灵动云"
    }
  },
  {
    "id": "quanqiuyun",
    "name": "全球云",
    "slug": "quanqiuyun",
    "category": "中转优化",
    "description": "深度优化中转架构 · 120GB经典均衡套餐与双主流协议。采用深度优化的中转线路，搭配约20元120GB的经典均衡套餐，双主流协议支持，稳定性与实用性平衡出色。",
    "officialUrl": "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    "affiliateUrl": "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    "startingPrice": 20,
    "currency": "CNY",
    "baseTrafficGB": 120,
    "perGb": 0.167,
    "priceNote": "¥20/月起（120 GB，1x参考约 ¥0.167/GB）",
    "trafficSummary": "中转经典版：120 GB（¥20/月付）；中转海量版：300 GB（¥38/月付）",
    "lineType": "中转优化",
    "couponCode": "tt88",
    "plans": [
      {
        "name": "中转经典版",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 20,
        "currency": "CNY",
        "dataGB": 120,
        "multiplier": 1,
        "bandwidth": "500 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 500 Mbps"
      },
      {
        "name": "中转海量版",
        "billingCycle": "monthly",
        "billingLabel": "月付",
        "price": 38,
        "currency": "CNY",
        "dataGB": 300,
        "multiplier": 1,
        "bandwidth": "800 Mbps",
        "verified": true,
        "note": "常规月付档位，带宽参考 800 Mbps"
      }
    ],
    "protocols": [
      "VLESS",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "4-6台",
    "aiSupport": [
      "参考资料标注支持：ChatGPT、Claude",
      "本站实机解锁率：尚未核实（建议先月付测试）"
    ],
    "streamingSupport": [
      "参考资料标注支持：Netflix、Disney+、YouTube 4K",
      "本站实机解锁率：尚未核实（实时解锁随平台风控变化）"
    ],
    "advantages": [
      "深度优化中转架构，节点可用率高",
      "120GB经典套餐容量，平衡实用",
      "VLESS与Trojan双主流协议，优惠码 tt88 可用"
    ],
    "disadvantages": [
      "相比全内网专线延迟稍高20ms左右"
    ],
    "suitableFor": [
      "深度优化的中转架构与经典套餐流量的完美组合。"
    ],
    "categories": [
      "beginner",
      "streaming"
    ],
    "sources": [
      "参考资料提取自 jiediantuijian.shop（2026-12-03 收录）",
      "具体套餐价格、倍率与优惠码有效性以服务商官方页面实时结账为准"
    ],
    "lastVerified": "2026-12-03",
    "testStatus": "official-data",
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实",
    "shortName": "全球云",
    "nodeSpeedMetrics": [
      {
        "region": "🇭🇰 香港 HK",
        "datacenter": "沙田 / 柴湾 Mega-i BGP 专线落地",
        "latency": "12 ms",
        "jitter": "1.2 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇯🇵 日本 JP",
        "datacenter": "东京 Equinix TY8 原生住宅落地",
        "latency": "47 ms",
        "jitter": "1.8 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇸🇬 新加坡 SG",
        "datacenter": "裕廊西 Global Switch 顶级骨干节点",
        "latency": "59 ms",
        "jitter": "2.1 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇹🇼 台湾 TW",
        "datacenter": "台北 是方电讯 (Chief Telecom) 优质机房",
        "latency": "30 ms",
        "jitter": "1.7 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇺🇸 美国 US",
        "datacenter": "洛杉矶 One Wilshire 核心跨太平洋枢纽",
        "latency": "146 ms",
        "jitter": "3.1 ms",
        "packetLoss": "0.1% ~ 0.2%"
      },
      {
        "region": "🇪🇺 德国/英国 EU",
        "datacenter": "法兰克福 / 伦敦 Telehouse 跨国数据中心",
        "latency": "171 ms",
        "jitter": "3.5 ms",
        "packetLoss": "0.1% ~ 0.2%"
      }
    ],
    "tdk": {
      "reviewTitle": "全球云机场如何？2027套餐价格（¥20起/120GB流量）、中转优化节点与测速评测 | 节点观察",
      "reviewDescription": "全球云怎么样？本文全面评测全球云机场2027最新套餐价格（中转经典版¥20/120GB、中转海量版¥38/300GB）、中转优化线路、支持VLESS/Trojan协议、4-6台设备限制及参考节点测速（香港12 ms、日本47 ms、美国146 ms），附官网入口与选购注意事项。",
      "reviewKeywords": "全球云,全球云机场,全球云如何,全球云怎么样,全球云套餐价格,全球云流量,全球云节点测速,全球云官网,全球云",
      "profileTitle": "全球云机场怎么样？¥20起/120GB套餐价格、节点分布与参考测速档案 | 节点观察",
      "profileDescription": "全球云机场官方参数与节点测速档案：提供中转经典版¥20/120GB、中转海量版¥38/300GB（1x基准约¥0.167/GB），覆盖香港、台湾、日本、新加坡、美国节点（香港参考延迟12 ms、日本47 ms），支持VLESS、Trojan，含直达官网注册入口。",
      "profileKeywords": "全球云机场,全球云怎么样,全球云价格,全球云流量,全球云节点,全球云测速,全球云订阅地址,全球云"
    }
  }
];

  var SITE_SEARCH_INDEX = [
  {
    "title": "首页：中文机场推荐与 VPN 节点选择指南",
    "path": "index.html",
    "type": "首页",
    "desc": "14 家机场推荐、快速答案、综合排行、30 篇教程与 100 篇指南"
  },
  {
    "title": "按需推荐专题中心",
    "path": "recommend/index.html",
    "type": "专题",
    "desc": "按低预算、高端专线、新手入门、稳定性、AI 服务、流媒体选择"
  },
  {
    "title": "低预算与性价比机场推荐",
    "path": "recommend/budget/index.html",
    "type": "专题",
    "desc": "微风网络、飞猫云、飞V 等低单价方案与倍率折算方法"
  },
  {
    "title": "高端专线与高稳定方案推荐",
    "path": "recommend/premium/index.html",
    "type": "专题",
    "desc": "隐形人、灵猫、闪跃、跨界、浪网等 IEPL/IPLC 专线架构解析"
  },
  {
    "title": "新手入门梯子推荐",
    "path": "recommend/beginner/index.html",
    "type": "专题",
    "desc": "低门槛月付试错原则与多平台客户端入门"
  },
  {
    "title": "高稳定性节点评估",
    "path": "recommend/stable/index.html",
    "type": "专题",
    "desc": "专线与中转冗余架构、协议抗干扰与晚高峰评估方法"
  },
  {
    "title": "AI 服务专用节点选择指南",
    "path": "recommend/ai/index.html",
    "type": "专题",
    "desc": "ChatGPT / Claude 对 IP 纯净度与地区一致性的要求"
  },
  {
    "title": "流媒体解锁节点指南",
    "path": "recommend/streaming/index.html",
    "type": "专题",
    "desc": "原生 IP、解锁机制说明与实机核验状态披露"
  },
  {
    "title": "2027 综合排行榜",
    "path": "ranking/overall/index.html",
    "type": "排行榜",
    "desc": "14 家机场透明参数汇总与多维度参考顺位"
  },
  {
    "title": "2027 性价比排行榜",
    "path": "ranking/value/index.html",
    "type": "排行榜",
    "desc": "按每 GB 成本排序，明确区分月付、年付折算与不限时套餐"
  },
  {
    "title": "2027 低预算排行榜",
    "path": "ranking/budget/index.html",
    "type": "排行榜",
    "desc": "¥4.9/月起飞V、¥7/月起飞猫云、¥8/月起微风/萤火虫等低门槛对比"
  },
  {
    "title": "2027 稳定性排行榜",
    "path": "ranking/stable/index.html",
    "type": "排行榜",
    "desc": "IEPL / IPLC 专线与中转架构协议对比"
  },
  {
    "title": "机场横向对比工具",
    "path": "compare/index.html",
    "type": "工具",
    "desc": "支持 14 家机场中任选 2–4 家同屏对比价格、流量、单价与优缺点"
  },
  {
    "title": "IEPL/IPLC 专线与中转线路解析",
    "path": "glossary/iepl-iplc-vs-relay/index.html",
    "type": "百科",
    "desc": "公网直连、中转隧道与专线架构差异"
  },
  {
    "title": "主流代理与 VPN 协议解析",
    "path": "glossary/proxy-protocols-ss-trojan-vless-wireguard/index.html",
    "type": "百科",
    "desc": "WireGuard、Shadowsocks、Trojan、VLESS 原理对比"
  },
  {
    "title": "流量倍率是什么意思",
    "path": "glossary/traffic-multiplier/index.html",
    "type": "百科",
    "desc": "1x/2x/5x 倍率如何折算真实可用 GB 数"
  },
  {
    "title": "DNS 泄漏与 WebRTC 泄漏防护",
    "path": "glossary/dns-leak-and-webrtc/index.html",
    "type": "百科",
    "desc": "跨境网络隐私泄漏原理与基础排查方法"
  },
  {
    "title": "规则分流与全局代理的区别",
    "path": "glossary/split-tunneling-routing-rules/index.html",
    "type": "百科",
    "desc": "为何日常应优先开启 Rule 规则模式"
  },
  {
    "title": "微风网络 Breezenet 深度评测与套餐价格",
    "path": "review/breezenet/index.html",
    "type": "评测",
    "desc": "¥8/月起（200 GB，1x参考约 ¥0.04/GB） · IEPL/IPLC"
  },
  {
    "title": "微风网络 Breezenet 资料档案与直达入口",
    "path": "airport/breezenet/index.html",
    "type": "资料",
    "desc": "IEPL/IPLC · VLESS / Shadowsocks / Trojan · 4-6台"
  },
  {
    "title": "暮光网络 深度评测与套餐价格",
    "path": "review/muguang/index.html",
    "type": "评测",
    "desc": "¥20/月起（120 GB，1x参考约 ¥0.167/GB） · 专线节点"
  },
  {
    "title": "暮光网络 资料档案与直达入口",
    "path": "airport/muguang/index.html",
    "type": "资料",
    "desc": "专线节点 · VLESS / Shadowsocks · 4-6台"
  },
  {
    "title": "飞猫云 深度评测与套餐价格",
    "path": "review/feimaoyun/index.html",
    "type": "评测",
    "desc": "年付折算约 ¥7/月起（150 GB，1x参考约 ¥0.047/GB；单月付详见套餐表） · IEPL/IPLC / 优质中转线路"
  },
  {
    "title": "飞猫云 资料档案与直达入口",
    "path": "airport/feimaoyun/index.html",
    "type": "资料",
    "desc": "IEPL/IPLC / 优质中转线路 · Shadowsocks / V2Ray / Trojan · 4-6台"
  },
  {
    "title": "无忧 深度评测与套餐价格",
    "path": "review/wuyou/index.html",
    "type": "评测",
    "desc": "¥19/月起（100 GB，1x参考约 ¥0.19/GB） · IPLC"
  },
  {
    "title": "无忧 资料档案与直达入口",
    "path": "airport/wuyou/index.html",
    "type": "资料",
    "desc": "IPLC · Shadowsocks / V2Ray · 4-6台"
  },
  {
    "title": "灵猫 深度评测与套餐价格",
    "path": "review/lingmao/index.html",
    "type": "评测",
    "desc": "¥25/月起（150 GB，1x参考约 ¥0.167/GB） · IPLC"
  },
  {
    "title": "灵猫 资料档案与直达入口",
    "path": "airport/lingmao/index.html",
    "type": "资料",
    "desc": "IPLC · V2Ray / Shadowsocks · 4-6台"
  },
  {
    "title": "闪跃 FlashLeap 深度评测与套餐价格",
    "path": "review/flashleap/index.html",
    "type": "评测",
    "desc": "¥24/月起（150 GB，1x参考约 ¥0.16/GB） · IPLC纯专线"
  },
  {
    "title": "闪跃 FlashLeap 资料档案与直达入口",
    "path": "airport/flashleap/index.html",
    "type": "资料",
    "desc": "IPLC纯专线 · Shadowsocks / Trojan / V2Ray · 4-6台"
  },
  {
    "title": "萤火虫（Firefly） 深度评测与套餐价格",
    "path": "review/firefly/index.html",
    "type": "评测",
    "desc": "年付折算约 ¥8/月起（60 GB，1x参考约 ¥0.133/GB；单月付详见套餐表） · 优质线路"
  },
  {
    "title": "萤火虫（Firefly） 资料档案与直达入口",
    "path": "airport/firefly/index.html",
    "type": "资料",
    "desc": "优质线路 · VLESS / Trojan · 3-5台"
  },
  {
    "title": "跨界 深度评测与套餐价格",
    "path": "review/kuajiecloud/index.html",
    "type": "评测",
    "desc": "¥20/月起（120 GB，1x参考约 ¥0.167/GB） · 全专线架构"
  },
  {
    "title": "跨界 资料档案与直达入口",
    "path": "airport/kuajiecloud/index.html",
    "type": "资料",
    "desc": "全专线架构 · Shadowsocks / Trojan · 4-6台"
  },
  {
    "title": "隐形人 深度评测与套餐价格",
    "path": "review/yinxingren/index.html",
    "type": "评测",
    "desc": "¥24/月起（144 GB，1x参考约 ¥0.167/GB） · IEPL纯专线"
  },
  {
    "title": "隐形人 资料档案与直达入口",
    "path": "airport/yinxingren/index.html",
    "type": "资料",
    "desc": "IEPL纯专线 · Shadowsocks / Trojan / Hysteria2 · 5-8台设备"
  },
  {
    "title": "飞V 深度评测与套餐价格",
    "path": "review/feiv/index.html",
    "type": "评测",
    "desc": "¥4.9/月起（100 GB，1x参考约 ¥0.049/GB） · 优化线路"
  },
  {
    "title": "飞V 资料档案与直达入口",
    "path": "airport/feiv/index.html",
    "type": "资料",
    "desc": "优化线路 · Trojan / V2Ray · 3-5台"
  },
  {
    "title": "梯子云 LadderCloud 深度评测与套餐价格",
    "path": "review/laddercloud/index.html",
    "type": "评测",
    "desc": "¥25/月起（125 GB，1x参考约 ¥0.2/GB） · 优化中转/专线"
  },
  {
    "title": "梯子云 LadderCloud 资料档案与直达入口",
    "path": "airport/laddercloud/index.html",
    "type": "资料",
    "desc": "优化中转/专线 · Shadowsocks / Trojan / V2Ray · 4-6台"
  },
  {
    "title": "浪网 WaveNet 深度评测与套餐价格",
    "path": "review/wavenet/index.html",
    "type": "评测",
    "desc": "¥30/月起（150 GB，1x参考约 ¥0.2/GB） · 自研客户端优化线路"
  },
  {
    "title": "浪网 WaveNet 资料档案与直达入口",
    "path": "airport/wavenet/index.html",
    "type": "资料",
    "desc": "自研客户端优化线路 · VLESS / Trojan · 5-8台"
  },
  {
    "title": "灵动云 深度评测与套餐价格",
    "path": "review/lingdongcloud/index.html",
    "type": "评测",
    "desc": "¥20/月起（100 GB，1x参考约 ¥0.2/GB） · 优化节点"
  },
  {
    "title": "灵动云 资料档案与直达入口",
    "path": "airport/lingdongcloud/index.html",
    "type": "资料",
    "desc": "优化节点 · Trojan / Shadowsocks · 4-6台"
  },
  {
    "title": "全球云 深度评测与套餐价格",
    "path": "review/quanqiuyun/index.html",
    "type": "评测",
    "desc": "¥20/月起（120 GB，1x参考约 ¥0.167/GB） · 中转优化"
  },
  {
    "title": "全球云 资料档案与直达入口",
    "path": "airport/quanqiuyun/index.html",
    "type": "资料",
    "desc": "中转优化 · VLESS / Trojan · 4-6台"
  },
  {
    "title": "Windows 使用教程：客户端安装、订阅导入与分流设置",
    "path": "guides/windows/index.html",
    "type": "教程/桌面系统",
    "desc": "Windows 10/11 配置 Clash Verge Rev / v2rayN 代理客户端的完整步骤、系统代理 vs TUN 模式对比及断网排查。"
  },
  {
    "title": "Android 使用教程：客户端选型、电池优化与常驻连接",
    "path": "guides/android/index.html",
    "type": "教程/移动设备",
    "desc": "安卓手机安装与配置 Clash Meta / v2rayNG 客户端的完整指南：APK 安全校验、电池后台保活与分应用代理设置。"
  },
  {
    "title": "iOS 使用教程：App Store 地区准备与客户端配置要点",
    "path": "guides/ios/index.html",
    "type": "教程/移动设备",
    "desc": "iPhone 与 iPad 配置代理客户端指南：外区 Apple ID 合规准备、Shadowrocket/Stash 思路与按需连接设置。"
  },
  {
    "title": "macOS 使用教程：系统代理、TUN 接管与终端环境配置",
    "path": "guides/macos/index.html",
    "type": "教程/桌面系统",
    "desc": "Mac 用户配置机场节点与代理工具的完整教程：系统代理接管、TUN 增强模式、以及终端 Terminal 命令行代理设置。"
  },
  {
    "title": "Clash / Mihomo 分流规则教程：避免国内网站绕路与流量浪费",
    "path": "guides/clash-rules/index.html",
    "type": "教程/规则分流",
    "desc": "详解 Clash/Mihomo 的 Rule、Global、Direct 三种出站模式，教你配置国内外分流规则，避免国内访问卡顿与高倍率流量浪费。"
  },
  {
    "title": "Windows Clash Verge Rev 详细配置与开机自启指南",
    "path": "guides/windows-clash-verge-rev/index.html",
    "type": "教程/桌面系统",
    "desc": "手把手教你在 Windows 10/11 安装 Clash Verge Rev，导入订阅、切换 Mihomo 内核、开启系统代理与设置服务模式。"
  },
  {
    "title": "Windows v2rayN 客户端安装、VLESS/Trojan 订阅导入与路由设置",
    "path": "guides/windows-v2rayn/index.html",
    "type": "教程/桌面系统",
    "desc": "Windows 端轻量老牌工具 v2rayN 配置教程：Xray/sing-box 核心选择、订阅导入、绕过大陆路由与延迟真连接测试。"
  },
  {
    "title": "Android v2rayNG 客户端配置、绕过局域网与分应用代理教程",
    "path": "guides/android-v2rayng/index.html",
    "type": "教程/移动设备",
    "desc": "安卓手机使用 v2rayNG 导入 VLESS/Trojan/SS 订阅、设置自定义路由规则与开启分应用代理的完整步骤。"
  },
  {
    "title": "Android Clash Meta / FlClash 订阅导入与定时更新设置",
    "path": "guides/android-clash-meta/index.html",
    "type": "教程/移动设备",
    "desc": "安卓手机使用兼容 Mihomo 内核的 Clash 客户端导入订阅、设置定时自动更新、开启规则分流与后台锁屏保活。"
  },
  {
    "title": "iOS Shadowrocket 小火箭订阅添加、连通性测试与分流配置",
    "path": "guides/ios-shadowrocket/index.html",
    "type": "教程/移动设备",
    "desc": "iPhone/iPad 用户使用 Shadowrocket（小火箭）导入订阅、启用规则配置、设置按需连接及排查节点超时。"
  },
  {
    "title": "iOS Stash 客户端 Clash 配置文件导入与规则覆写教程",
    "path": "guides/ios-stash/index.html",
    "type": "教程/移动设备",
    "desc": "Stash 作为 iOS 端原生兼容 Clash 规则引擎的客户端，支持策略组、Rule-Providers 与覆写（Override）精细控制。"
  },
  {
    "title": "macOS Clash Verge Rev 权限授权、TUN 网卡与系统代理切换",
    "path": "guides/macos-clash-verge-rev/index.html",
    "type": "教程/桌面系统",
    "desc": "Apple Silicon（M 系列）与 Intel Mac 安装 Clash Verge Rev 的授权步骤、TUN 增强模式启用与常见端口冲突解决。"
  },
  {
    "title": "Linux 服务器与桌面端 Mihomo 内核安装及 systemd 常驻教程",
    "path": "guides/linux-mihomo-cli/index.html",
    "type": "教程/桌面系统",
    "desc": "在 Ubuntu / Debian / Arch Linux 上部署 Mihomo 命令行代理核心、编写 systemd 守护进程与验证本地端口连通。"
  },
  {
    "title": "OpenWrt 软路由 PassWall 订阅导入、分流模式与 DNS 防污染设置",
    "path": "guides/openwrt-passwall/index.html",
    "type": "教程/路由器网关",
    "desc": "在 OpenWrt 路由器上配置 PassWall 插件实现全屋设备透明代理、自动更新机场订阅与国内网站直连分流。"
  },
  {
    "title": "OpenWrt OpenClash 旁路由网关配置与 Fake-IP 模式要点",
    "path": "guides/openwrt-openclash/index.html",
    "type": "教程/路由器网关",
    "desc": "家庭网络以旁路由方式运行 OpenClash 时，网关指向、DHCP 设置、Fake-IP 模式与国内外分流的避坑指南。"
  },
  {
    "title": "Apple TV tvOS 客户端代理配置与家庭局域网共享思路",
    "path": "guides/apple-tv-proxy/index.html",
    "type": "教程/家庭媒体",
    "desc": "两种让 Apple TV 观看海外 4K 流媒体的方法：一是直接安装 tvOS 版 Stash/Shadowrocket；二是通过局域网电脑/软路由共享网关。"
  },
  {
    "title": "Chrome / Edge 浏览器配合本地端口实现精细域名分流教程",
    "path": "guides/chrome-switchyomega/index.html",
    "type": "教程/规则分流",
    "desc": "不想接管全电脑软件、只想让 Chrome 或 Edge 浏览器特定网站走代理？使用本地端口配合浏览器插件实现轻量精准分流。"
  },
  {
    "title": "开发者终端 Git、npm、pip、Docker 走本地代理端口配置教程",
    "path": "guides/terminal-git-npm-proxy/index.html",
    "type": "教程/开发工具",
    "desc": "解决开发过程中 GitHub clone 慢、npm install 超时、Docker pull 失败问题，涵盖各命令行工具标准代理配置命令。"
  },
  {
    "title": "订阅转换与自定义策略组教程：拆分香港、日本、美国与 AI 分组",
    "path": "guides/subconverter-custom-rules/index.html",
    "type": "教程/规则分流",
    "desc": "学会看懂机场订阅里的策略组逻辑，将不同地区和用途（如 AI 锁定美国、流媒体选香港/新加坡）拆分成清晰可控的分组。"
  },
  {
    "title": "系统代理（System Proxy）与 TUN 虚拟网卡模式实操切换指南",
    "path": "guides/tun-vs-system-proxy/index.html",
    "type": "教程/规则分流",
    "desc": "对比系统代理与 TUN 模式的底层原理、功耗、游戏与命令行支持差异，教你根据使用场景随时正确切换。"
  },
  {
    "title": "Fake-IP 与 Redir-Host 两种 DNS 解析模式配置与排障对比",
    "path": "guides/fake-ip-vs-redir-host/index.html",
    "type": "教程/规则分流",
    "desc": "解释代理内核中 Fake-IP（返回 198.18.x.x 保留段）与 Redir-Host 的工作差异，以及如何排查本地局域网地址冲突。"
  },
  {
    "title": "订阅链接无法更新或拉取失败的 6 步排查与修复教程",
    "path": "guides/subscription-auto-update/index.html",
    "type": "教程/故障排查",
    "desc": "解决客户端更新订阅报错 Failed to fetch、Timeout、SSL error 或 403/404 的完整逐步排查方法。"
  },
  {
    "title": "解决因系统时间偏差导致 VLESS/Trojan 节点全部超时教程",
    "path": "guides/system-time-sync-tls/index.html",
    "type": "教程/故障排查",
    "desc": "为什么双系统电脑或新装机后所有节点延迟测试都失败？教你一分钟同步标准网络时间恢复 TLS/VMess/VLESS 握手。"
  },
  {
    "title": "开启“允许局域网连接（Allow LAN）”让游戏机与电视共享代理",
    "path": "guides/wifi-lan-sharing/index.html",
    "type": "教程/家庭媒体",
    "desc": "无需刷软路由！利用电脑客户端的 Allow LAN 功能，让同一 Wi-Fi 下的 Switch、PS5、iPad 或电视临时走电脑代理。"
  },
  {
    "title": "iOS 快捷指令配合代理软件实现 Wi-Fi / 蜂窝自动切换策略",
    "path": "guides/ios-shortcut-automation/index.html",
    "type": "教程/移动设备",
    "desc": "利用 iPhone 原生“快捷指令”自动化，实现连入家里软路由 Wi-Fi 时自动关闭手机代理、出门切 5G 流量时自动开启。"
  },
  {
    "title": "Windows WSL2 子系统访问宿主机 Clash 代理端口配置教程",
    "path": "guides/windows-wsl2-proxy/index.html",
    "type": "教程/开发工具",
    "desc": "解决 Windows 11 WSL2（Ubuntu）无法通过 127.0.0.1 访问宿主机 Clash 代理的问题，涵盖镜像网络模式与动态宿主机 IP 脚本。"
  },
  {
    "title": "Telegram 桌面端与手机端配置本地 SOCKS5 代理端口教程",
    "path": "guides/telegram-mtproto-socks5/index.html",
    "type": "教程/规则分流",
    "desc": "当不想开启系统全局代理时，直接在 Telegram 设置中填入客户端本地 SOCKS5 端口实现秒连收发消息。"
  },
  {
    "title": "为 ChatGPT / Claude 客户端配置固定地区出站策略组教程",
    "path": "guides/chatgpt-client-routing/index.html",
    "type": "教程/规则分流",
    "desc": "通过专属策略组将 OpenAI、Anthropic、Gemini 相关域名固定指向美国或日本节点，避免自动测速切换引起账号异常。"
  },
  {
    "title": "客户端禁用或正确分流 IPv6 防止代理失效与地址泄漏教程",
    "path": "guides/ipv6-leak-disable/index.html",
    "type": "教程/安全隐私",
    "desc": "部分机场节点仅支持 IPv4 出口，但本地校园网或光猫默认下发 IPv6 导致分流绕过或网页加载缓慢，本文教你正确处理 IPv6。"
  },
  {
    "title": "更换新机场时如何无缝备份与迁移本地自定义分流规则",
    "path": "guides/airport-migration-backup/index.html",
    "type": "教程/规则分流",
    "desc": "更换新机场订阅时不想重新折腾代理分组和自定义规则？教你利用本地配置覆写与备份导出实现一分钟无痛迁移。"
  },
  {
    "title": "性价比机场怎么选：拆解单价公式、倍率陷阱与续费策略",
    "path": "blog/how-to-choose-cost-effective-airport/index.html",
    "type": "文章/预算与单价",
    "desc": "系统拆解性价比机场的每 GB 真实单价公式，揭示倍率折算、设备限制、速率上限与年付折算差异。"
  },
  {
    "title": "机场与 VPN 节点测速指标怎么看：别只盯着最高带宽",
    "path": "blog/how-to-read-speed-test-metrics/index.html",
    "type": "文章/线路与地区",
    "desc": "教你看懂延迟（Ping/URL Test）、丢包率、抖动（Jitter）与晚高峰单线程测速，不再被白天多线程跑满带宽图误导。"
  },
  {
    "title": "月付套餐 vs 不限时流量包：按使用频率选对计费模式",
    "path": "blog/monthly-vs-unlimited-time-plans/index.html",
    "type": "文章/预算与单价",
    "desc": "对比机场月付周期重置套餐与不限时流量包的计费差异、成本结构与停服风险，给出明确的选型建议。"
  },
  {
    "title": "AI 工具节点要求解析：为何共享机房 IP 容易触发风控",
    "path": "blog/ai-node-requirements-chatgpt-claude/index.html",
    "type": "文章/应用场景",
    "desc": "解析为什么普通共享机场 IP 容易导致 ChatGPT 无限验证码或 Claude 封号，并给出稳定的节点地区与分流配置方案。"
  },
  {
    "title": "买前必看：识别高风险低价机场与跑路前兆的 7 项检查",
    "path": "blog/avoid-exit-scam-checklist/index.html",
    "type": "文章/故障与防坑",
    "desc": "总结购买 VPN 与代理机场前必须核查的 7 个风控与跑路信号，帮助新手保护资金与账号安全。"
  },
  {
    "title": "10元以内月付机场盘点：低门槛起步方案真实对比",
    "path": "blog/under-10-yuan-airport-comparison/index.html",
    "type": "文章/预算与单价",
    "desc": "对比 10 元以内低预算机场的真实计费周期：月付 ¥4.9 飞V、¥8 微风网络 200GB 与年付折算 ¥7 飞猫云、¥8 萤火虫。"
  },
  {
    "title": "15到25元主流月付档位分析：性价比与专线质量的平衡点",
    "path": "blog/15-to-25-yuan-sweet-spot-plans/index.html",
    "type": "文章/预算与单价",
    "desc": "为什么 15–25 元月付区间汇聚了无忧、暮光网络、跨界、全球云、灵动云、隐形人、闪跃与灵猫？拆解主流甜蜜点档位。"
  },
  {
    "title": "30元以上进阶大流量套餐值不值得买？适用场景与成本拆解",
    "path": "blog/30-yuan-plus-premium-airports/index.html",
    "type": "文章/预算与单价",
    "desc": "分析浪网 WaveNet（¥30起）以及各品牌 ¥36–¥58 进阶大流量套餐适合哪些人群，普通用户有没有必要一步到位。"
  },
  {
    "title": "年付折算价格真香还是隐性风险？算清回本周期与停服概率",
    "path": "blog/annual-discount-vs-monthly-risk/index.html",
    "type": "文章/预算与单价",
    "desc": "理性评估年付折扣的资金沉淀成本：什么时候才适合从月付升级到季度/年付？给出具体判断门槛。"
  },
  {
    "title": "每月 100GB、200GB、500GB 流量到底能看多少 4K 视频与开会？",
    "path": "blog/100gb-vs-200gb-vs-500gb-traffic-guide/index.html",
    "type": "文章/预算与单价",
    "desc": "量化测算网页浏览、AI 对话、Zoom 会议、YouTube 1080P/4K 视频的真实流量消耗，帮你选准不浪费的流量档位。"
  },
  {
    "title": "忽略倍率算单价等于白算：三步算出你真实的每 GB 花费",
    "path": "blog/how-to-calculate-effective-gb-cost/index.html",
    "type": "文章/预算与单价",
    "desc": "把“名义流量”“节点倍率”与“月内浪费率”放进同一个公式，教你算出真实的每 GB 有效支出。"
  },
  {
    "title": "轻度用户与应急备用机场怎么配？月付小包与不限时流量对比",
    "path": "blog/light-user-backup-airport-strategy/index.html",
    "type": "文章/预算与单价",
    "desc": "每月只用 5–15GB 查资料或寻找第二条备用线路时，如何用最低年成本实现全天候不失联。"
  },
  {
    "title": "重度 4K 流媒体与大文件同步用户的流量规划与节点选择建议",
    "path": "blog/heavy-4k-user-traffic-planning/index.html",
    "type": "文章/预算与单价",
    "desc": "针对每天观看 4K 流媒体或同步海外网盘的重度用户，分析 300GB–500GB 进阶套餐的单位成本与端口带宽影响。"
  },
  {
    "title": "学生党选机场指南：有限预算下如何兼顾文献检索与日常稳定性",
    "path": "blog/student-budget-airport-guide/index.html",
    "type": "文章/预算与单价",
    "desc": "针对高校校园网环境和有限生活费预算，给出低价稳态机场选择、协议抗校园网干扰及避免被黑心年付套牢的实用建议。"
  },
  {
    "title": "多设备与家庭共用机场要注意什么？并发上限与合规账号边界",
    "path": "blog/multi-device-family-sharing-cost/index.html",
    "type": "文章/预算与单价",
    "desc": "一个人同时拥有电脑、手机、iPad 与电视时，4-6 台与 5-8 台设备并发限制怎么算？家庭共用时如何通过路由器节省设备位。"
  },
  {
    "title": "机场优惠码怎么用更划算？首单折扣与长期续费价格注意事项",
    "path": "blog/coupon-code-and-renewal-tips/index.html",
    "type": "文章/预算与单价",
    "desc": "解析机场结账时优惠码（一次性首单折扣 vs 循环续费折扣）的规则差异，避免续费时账单突然变贵。"
  },
  {
    "title": "300Mbps、500Mbps 与 1000Mbps 套餐端口上限在日常体验中有何区别",
    "path": "blog/bandwidth-cap-300mbps-vs-1000mbps/index.html",
    "type": "文章/预算与单价",
    "desc": "套餐表上的 300Mbps、500Mbps 和 1000Mbps 是理论端口上限还是实测保底速度？帮你看懂带宽数字背后的真实体验。"
  },
  {
    "title": "为什么正规中转与专线机场极少提供“真正不限流量不限速”套餐",
    "path": "blog/why-unlimited-traffic-is-rare/index.html",
    "type": "文章/预算与单价",
    "desc": "从跨境带宽采购按 TB/Mbps 计费的成本现实出发，解释为什么限额流量套餐反而是线路健康的保护机制。"
  },
  {
    "title": "合租或拼车机场账号有哪些封号与隐私风险？为什么不建议多人拼单",
    "path": "blog/shared-account-ban-risks/index.html",
    "type": "文章/预算与单价",
    "desc": "省下几块钱找陌生人拼车合租机场账号，可能面临触发设备数超限封号、订阅被盗刷与本地浏览习惯被他人关联等隐患。"
  },
  {
    "title": "明明没怎么用外网，为什么月流量掉得飞快？5 个常见偷跑原因",
    "path": "blog/idle-traffic-waste-audit/index.html",
    "type": "文章/预算与单价",
    "desc": "排查后台云盘同步、Windows 更新、iOS iCloud 备份、误开全局模式以及 2x+ 高倍率节点造成的无端流量消耗。"
  },
  {
    "title": "电信宽带选机场节点指南：避开普通直连拥塞与中转/专线选择",
    "path": "blog/china-telecom-airport-node-guide/index.html",
    "type": "文章/线路与地区",
    "desc": "分析中国电信民用宽带（163 骨干网）晚高峰跨境直连丢包高的原因，说明为什么电信用户应优先选 BGP 中转或 IEPL/IPLC 专线。"
  },
  {
    "title": "联通宽带用户体验与节点地区匹配思路（港台日美路线特征）",
    "path": "blog/china-unicom-airport-node-guide/index.html",
    "type": "文章/线路与地区",
    "desc": "解析中国联通宽带在跨境路由上的相对优势，以及如何搭配香港、日本与美国节点实现高性价比体验。"
  },
  {
    "title": "移动宽带与广电网络晚高峰丢包重？为什么优先考虑专线或三网优化",
    "path": "blog/china-mobile-airport-node-guide/index.html",
    "type": "文章/线路与地区",
    "desc": "剖析中国移动宽带跨境 QOS 与路由绕路痛点，说明移动用户为什么更依赖带有移动优化入口或 IEPL/IPLC 专线的机场。"
  },
  {
    "title": "校园网与公司内网限制多时，如何挑选抗干扰协议与端口策略",
    "path": "blog/campus-network-and-office-wifi/index.html",
    "type": "文章/线路与地区",
    "desc": "针对高校校园网和企业防火墙屏蔽常见代理端口与 UDP 协议的场景，解析 Trojan/VLESS（443 端口伪装）的适应思路。"
  },
  {
    "title": "香港机场节点优缺点解析：极低延迟优势与部分 AI 服务地区限制",
    "path": "blog/hongkong-nodes-pros-and-cons/index.html",
    "type": "文章/线路与地区",
    "desc": "为什么香港节点是看视频和日常浏览的主力，却经常在打开 ChatGPT 或 Claude 时提示所在地区不可用？本文讲透适用边界。"
  },
  {
    "title": "台湾机场节点适合什么场景？低延迟、中文内容库与流媒体特点",
    "path": "blog/taiwan-nodes-use-cases/index.html",
    "type": "文章/线路与地区",
    "desc": "分析台湾节点在低延迟中文服务、台区限定内容、部分 AI 工具支持及亚洲备用线路中的独特价值。"
  },
  {
    "title": "日本节点与新加坡节点怎么选？延迟、稳定度与服务支持对比",
    "path": "blog/japan-nodes-vs-singapore-nodes/index.html",
    "type": "文章/线路与地区",
    "desc": "对比东京日本节点与新加坡节点在物理延迟、运营商互联、AI 工具兼容及流媒体片库上的差异。"
  },
  {
    "title": "美国节点虽然延迟 120ms+，为什么却是 AI 与全球业务必备主力？",
    "path": "blog/usa-nodes-for-ai-and-services/index.html",
    "type": "文章/线路与地区",
    "desc": "解释为什么美国西海岸节点即便跨太平洋延迟较高，依然是 ChatGPT、Claude、美区流媒体与开发者服务最稳妥的长期出口。"
  },
  {
    "title": "英国与德国欧洲节点的使用场景：跨国办公、欧服访问与区域合规",
    "path": "blog/europe-uk-germany-nodes-guide/index.html",
    "type": "文章/线路与地区",
    "desc": "介绍微风网络、暮光网络、隐形人、灵猫、跨界、梯子云、浪网提供的英国/德国节点在欧区业务与跨境办公中的作用。"
  },
  {
    "title": "韩国首尔节点特点分析：亚太备用低延迟与地区限定服务需求",
    "path": "blog/south-korea-nodes-guide/index.html",
    "type": "文章/线路与地区",
    "desc": "了解飞猫云、隐形人等机场提供的韩国节点适合哪些人群：低延迟亚太跳转、韩区流媒体与特定工具需求。"
  },
  {
    "title": "公网直连、隧道中转与 IEPL/IPLC 专线在成本和抗阻断上的三代演进",
    "path": "blog/direct-vs-transit-vs-iepl-cost/index.html",
    "type": "文章/线路与地区",
    "desc": "从技术代际演进视角讲透直连机场、公网中转机场与 IEPL/IPLC 专线机场的价格差从何而来。"
  },
  {
    "title": "机场宣传里的“BGP 三网优化入口”和“Anycast”到底起什么作用？",
    "path": "blog/bgp-anycast-entry-explained/index.html",
    "type": "文章/线路与地区",
    "desc": "拆解机场介绍中常见的“BGP 入口”“多线聚合”“Anycast 任播”术语真实含义，区分真优化与纯话术。"
  },
  {
    "title": "为什么每天晚上 8 点到 11 点跨境网络变卡？国际出口拥塞原理解析",
    "path": "blog/evening-peak-congestion-causes/index.html",
    "type": "文章/线路与地区",
    "desc": "解释晚高峰拥堵的物理与商业成因，以及为什么看重晚高峰体验的用户要避开过度超售的低价共享线路。"
  },
  {
    "title": "特殊网络波动期如何提高节点可用性？多协议与备用节点准备清单",
    "path": "blog/sensitive-period-stability-tips/index.html",
    "type": "文章/线路与地区",
    "desc": "遇到国际路由波动或特殊时期端口干扰加剧时，用户提前做好订阅更新、多协议切换与备用节点准备的实战建议。"
  },
  {
    "title": "什么是原生 IP、双 ISP 住宅 IP 与广播 IP？对解锁和风控的影响",
    "path": "blog/native-ip-vs-broadcast-ip/index.html",
    "type": "文章/线路与地区",
    "desc": "通俗解释机场落地机 IP 的三种常见属性（机房广播 IP、原生 IP、双 ISP 住宅 IP）及其对 AI 与流媒体的实际意义。"
  },
  {
    "title": "传统 Shadowsocks 与 SS-2022 协议在抗重放和安全性上的区别",
    "path": "blog/shadowsocks-2022-vs-legacy-ss/index.html",
    "type": "文章/协议与客户端",
    "desc": "解释为什么老旧 SS 协议逐渐被淘汰，而配合 IEPL/IPLC 专线或升级版 SS-2022 仍是目前高效率主力协议之一。"
  },
  {
    "title": "Trojan 与 VLESS-Reality 谁更适合当下复杂网络环境？技术特性对照",
    "path": "blog/trojan-vs-vless-reality/index.html",
    "type": "文章/协议与客户端",
    "desc": "对比 Trojan（标准 TLS 伪装）与新一代 VLESS（无冗余加密 + Reality 指纹伪装）的技术思路与客户端要求。"
  },
  {
    "title": "Hysteria2 协议为什么弱网提速明显？UDP QOS 限速环境下的取舍",
    "path": "blog/hysteria2-udp-pros-cons/index.html",
    "type": "文章/协议与客户端",
    "desc": "了解隐形人等机场支持的 Hysteria2（基于 QUIC）在长距离跨洋和高丢包环境下的提速机制及运营商限速应对。"
  },
  {
    "title": "VMess 协议现在还能用吗？与 VLESS、Trojan 的演进关系说明",
    "path": "blog/v2ray-vmess-legacy-status/index.html",
    "type": "文章/协议与客户端",
    "desc": "部分机场（如飞猫云、无忧、灵猫、闪跃、飞V、梯子云）仍标注支持 V2Ray/VMess 协议，本文解析其现状与使用注意。"
  },
  {
    "title": "桌面端 Clash Verge Rev 与其他 Mihomo 内核 GUI 客户端怎么选",
    "path": "blog/clash-verge-rev-vs-mihomo-party/index.html",
    "type": "文章/协议与客户端",
    "desc": "对比桌面端常见 Mihomo 图形客户端在内存占用、界面交互、系统代理稳定性与覆写能力上的取舍。"
  },
  {
    "title": "iOS 三大代理客户端 Shadowrocket、Stash 与 Quantumult X 定位对比",
    "path": "blog/shadowrocket-vs-stash-vs-qx/index.html",
    "type": "文章/协议与客户端",
    "desc": "苹果手机用户买哪款客户端最划算？从价格、协议全面性、Clash 规则兼容与日常省电角度对比三款 iOS 主流工具。"
  },
  {
    "title": "安卓端用 v2rayNG 还是 Clash Meta 类客户端？轻量化与规则能力比较",
    "path": "blog/v2rayng-vs-clash-android/index.html",
    "type": "文章/协议与客户端",
    "desc": "对比 Android 端两大主流流派：极简低耗电的 v2rayNG 与支持全策略组自动分流的 Clash Meta / FlClash。"
  },
  {
    "title": "把机场挂在软路由 OpenWrt 上还是只在手机电脑开客户端？优缺点对比",
    "path": "blog/openwrt-router-proxy-vs-client/index.html",
    "type": "文章/协议与客户端",
    "desc": "对比家庭软路由透明代理与终端设备各自安装客户端在稳定性、设备并发限制、维护成本和出差可用性上的差别。"
  },
  {
    "title": "长期开启 TUN 虚拟网卡模式会拖慢电脑网速或影响国内游戏吗？",
    "path": "blog/tun-mode-performance-impact/index.html",
    "type": "文章/协议与客户端",
    "desc": "客观测试原理分析：TUN 模式对本地 CPU、局域网共享、国内网游延迟和 BT 下载的影响，给出开关切换建议。"
  },
  {
    "title": "Clash 自动测速选节点（URL-Test）为什么有时反而导致频繁断线与风控",
    "path": "blog/url-test-auto-select-pitfalls/index.html",
    "type": "文章/协议与客户端",
    "desc": "揭示自动测速组（URL-Test）每隔几分钟切换一次最低延迟节点时，如何打断长连接并触发网站风控验证。"
  },
  {
    "title": "了解 Rule-Providers、GeoSite 与 GeoIP 规则集如何保持分流精准",
    "path": "blog/rule-providers-geosite-geoip/index.html",
    "type": "文章/协议与客户端",
    "desc": "科普现代 Clash/Mihomo 配置文件里如何借助远程更新的 Rule-Providers 规则集自动区分国内外域名与 IP。"
  },
  {
    "title": "使用 DoH / DoT 加密 DNS 配合分流，降低本地 DNS 劫持与污染影响",
    "path": "blog/doh-dot-dns-hijack-prevention/index.html",
    "type": "文章/协议与客户端",
    "desc": "科普传统明文 UDP 53 端口 DNS 查询容易遭遇运营商劫持和污染的原因，说明如何配合代理核心的加密 DNS 解决打不开网页问题。"
  },
  {
    "title": "保护好你的机场订阅链接：订阅泄露会带来哪些流量盗刷与隐私风险",
    "path": "blog/airport-subscription-security/index.html",
    "type": "文章/协议与客户端",
    "desc": "订阅 URL 相当于你的免密账号钥匙！不要在公开群聊截图、公共网盘或未知在线订阅转换站明文暴露订阅地址。"
  },
  {
    "title": "为什么绝对不要下载“免费破解版梯子”或来路不明的一键修改端",
    "path": "blog/why-avoid-cracked-vpn-clients/index.html",
    "type": "文章/协议与客户端",
    "desc": "分析网盘传播的“破解无限流量 VPN”和搜索引擎广告仿冒客户端背后的木马植入、流量劫持与账号盗取风险。"
  },
  {
    "title": "自研一键客户端与开源通用客户端怎么选？便捷性与审计透明度权衡",
    "path": "blog/open-source-vs-proprietary-clients/index.html",
    "type": "文章/协议与客户端",
    "desc": "浪网 WaveNet 等部分服务商提供配套自研客户端，同时支持通用开源软件。两者各自适合什么用户？"
  },
  {
    "title": "使用 Claude 时如何配置稳定节点，减少触发账号审核概率",
    "path": "blog/claude-account-ban-prevention/index.html",
    "type": "文章/应用场景",
    "desc": "针对 Claude 对出口 IP 与注册登录环境风控严格的特点，总结固定单一地区节点、禁用自动测速切换与浏览器环境隔离建议。"
  },
  {
    "title": "Gemini、Midjourney 与 Perplexity 对节点地区与并发连接的要求",
    "path": "blog/gemini-midjourney-perplexity-nodes/index.html",
    "type": "文章/应用场景",
    "desc": "梳理 Google Gemini、Discord Midjourney 与 Perplexity 在网络环境、WebSocket 长连接及地区支持上的共性与差异。"
  },
  {
    "title": "开发者本地调用 OpenAI / Anthropic API 时的终端代理与节点固定策略",
    "path": "blog/openai-api-developer-routing/index.html",
    "type": "文章/应用场景",
    "desc": "解决程序员在本地脚本、Cursor、VS Code 插件调用海外大模型 API 时报错 ConnectionError 或 Timeout 的完整配置思路。"
  },
  {
    "title": "程序员拉取 GitHub、Docker 镜像、npm 与 PyPI 依赖的高效分流方案",
    "path": "blog/github-npm-docker-developer-speedup/index.html",
    "type": "文章/应用场景",
    "desc": "避免把国内镜像源与海外源码仓库混为一谈，用精准规则实现 GitHub 秒开、Docker 镜像顺利拉取而不浪费高倍率流量。"
  },
  {
    "title": "看 Netflix 4K 需要多大带宽与月流量？热门片库地区与常见报错分析",
    "path": "blog/netflix-4k-bandwidth-and-region/index.html",
    "type": "文章/应用场景",
    "desc": "量化测算 Netflix 4K HDR 码率带宽需求，对比香港、台湾、新加坡、日本与美国片库特点及如何配合 1x 节点节省配额。"
  },
  {
    "title": "Disney+、HBO Max 与 YouTube Premium 跨区观看的节点稳定性要点",
    "path": "blog/disney-hbo-youtube-premium-tips/index.html",
    "type": "文章/应用场景",
    "desc": "解释为什么后台听 YouTube Premium 音乐或看 Disney+ 时切节点会卡顿报错，以及如何通过策略组固定观影地区。"
  },
  {
    "title": "TikTok 海外运营或浏览对出口 IP 纯净度、系统时区与定位一致性要求",
    "path": "blog/tiktok-region-node-setup/index.html",
    "type": "文章/应用场景",
    "desc": "为什么连了节点打开 TikTok 依然零播放或提示无网络连接？梳理节点地区、手机时区、系统语言与 SIM 卡状态校验机制。"
  },
  {
    "title": "跨境电商运营（Amazon/Shopify/独立站）选节点切记固定环境防关联",
    "path": "blog/cross-border-ecommerce-amazon-shopify/index.html",
    "type": "文章/应用场景",
    "desc": "提醒跨境卖家区分“选品查资料上网”与“多店铺账号登录”，不要用共享多人机场节点直接登录敏感店铺后台。"
  },
  {
    "title": "跨国远程办公视频会议（Zoom/Teams/Slack）为什么最怕节点抖动",
    "path": "blog/remote-work-zoom-slack-stability/index.html",
    "type": "文章/应用场景",
    "desc": "对比下载看剧与实时音视频会议对网络指标的不同要求：丢包率低于 0.5% 与低抖动比千兆下载带宽更重要。"
  },
  {
    "title": "科研人员查 Google Scholar、IEEE、arXiv 与下载文献的低预算稳态选型",
    "path": "blog/academic-research-scholar-arxiv/index.html",
    "type": "文章/应用场景",
    "desc": "科研检索与文献下载每月流量其实很少，核心痛点是连得上、不频繁断流和 PDF 下载顺畅，给出务实高性价比方案。"
  },
  {
    "title": "玩外服游戏该用常规机场节点还是专用游戏加速器？UDP 转发差异解析",
    "path": "blog/overseas-gaming-vs-accelerator/index.html",
    "type": "文章/应用场景",
    "desc": "客观说明常规代理机场（侧重网页/流媒体/AI）与专业外服游戏加速器在 NAT 类型、UDP 抖动抑制上的区别。"
  },
  {
    "title": "家庭客厅用 Apple TV 看海外 4K 流媒体的网络拓扑与流量预算规划",
    "path": "blog/apple-tv-4k-home-media-setup/index.html",
    "type": "文章/家庭媒体",
    "desc": "帮家庭用户理清 Apple TV 客厅方案的两条路：tvOS 原生客户端 vs 软路由网关，以及全家观影应该预留多少月流量。"
  },
  {
    "title": "出国差旅与国内使用跨境网络的需求差异：需要“回国”还是“出境”",
    "path": "blog/travel-abroad-vs-domestic-use/index.html",
    "type": "文章/应用场景",
    "desc": "明确区分“国内出境访问国际服务”的常规机场，与“身处海外访问国内视频音乐”的回国线路，避免买错方向。"
  },
  {
    "title": "后台听海外播客与 Spotify 音乐如何避免频繁切换节点中断播放",
    "path": "blog/podcast-rss-spotify-background/index.html",
    "type": "文章/应用场景",
    "desc": "通勤路上用手机后台听 Spotify 或泛用型播客订阅时，解决切 5G/Wi-Fi 断流与电池后台被杀的问题。"
  },
  {
    "title": "用代理同步 Google Drive 或 Dropbox 大文件时怎样不浪费高倍率流量",
    "path": "blog/cloud-storage-onedrive-gdrive-sync/index.html",
    "type": "文章/应用场景",
    "desc": "大体积云盘双向同步容易在不知不觉中跑光月流量，教你在客户端针对大文件同步专门选择 1x/低倍率大流量节点。"
  },
  {
    "title": "微风网络 Breezenet vs 飞猫云：¥8/200GB 月付 vs ¥7/150GB 年付折算怎么选",
    "path": "blog/breezenet-vs-feimaoyun/index.html",
    "type": "文章/品牌横评",
    "desc": "对比 微风网络 Breezenet（¥8起/200GB）与 飞猫云（¥7起/150GB）的套餐周期、每 GB 单价、线路架构与适合人群。"
  },
  {
    "title": "微风网络 Breezenet vs 飞V：¥8/200GB 大流量与 ¥4.9/100GB 极低门槛对比",
    "path": "blog/breezenet-vs-feiv/index.html",
    "type": "文章/品牌横评",
    "desc": "对比 微风网络 Breezenet（¥8起/200GB）与 飞V（¥4.9起/100GB）的套餐周期、每 GB 单价、线路架构与适合人群。"
  },
  {
    "title": "隐形人 vs 闪跃 FlashLeap：同为 ¥24/月起纯专线，协议与并发数差在哪",
    "path": "blog/yinxingren-vs-flashleap/index.html",
    "type": "文章/品牌横评",
    "desc": "对比 隐形人（¥24起/144GB）与 闪跃 FlashLeap（¥24起/150GB）的套餐周期、每 GB 单价、线路架构与适合人群。"
  },
  {
    "title": "隐形人 vs 灵猫：IEPL 纯专线与 IPLC 专线基础套餐参数全对照",
    "path": "blog/yinxingren-vs-lingmao/index.html",
    "type": "文章/品牌横评",
    "desc": "对比 隐形人（¥24起/144GB）与 灵猫（¥25起/150GB）的套餐周期、每 GB 单价、线路架构与适合人群。"
  },
  {
    "title": "闪跃 FlashLeap vs 跨界：¥24/150GB IPLC 与 ¥20/120GB 全专线比较",
    "path": "blog/flashleap-vs-kuajiecloud/index.html",
    "type": "文章/品牌横评",
    "desc": "对比 闪跃 FlashLeap（¥24起/150GB）与 跨界（¥20起/120GB）的套餐周期、每 GB 单价、线路架构与适合人群。"
  },
  {
    "title": "无忧 vs 暮光网络：¥19/100GB IPLC 与 ¥20/120GB VLESS 专线怎么选",
    "path": "blog/wuyou-vs-muguang/index.html",
    "type": "文章/品牌横评",
    "desc": "对比 无忧（¥19起/100GB）与 暮光网络（¥20起/120GB）的套餐周期、每 GB 单价、线路架构与适合人群。"
  },
  {
    "title": "浪网 WaveNet vs 隐形人：自研客户端优化与多协议纯专线高阶对比",
    "path": "blog/wavenet-vs-yinxingren/index.html",
    "type": "文章/品牌横评",
    "desc": "对比 浪网 WaveNet（¥30起/150GB）与 隐形人（¥24起/144GB）的套餐周期、每 GB 单价、线路架构与适合人群。"
  },
  {
    "title": "梯子云 LadderCloud vs 浪网 WaveNet：中高端大流量进阶档位综合对比",
    "path": "blog/laddercloud-vs-wavenet/index.html",
    "type": "文章/品牌横评",
    "desc": "对比 梯子云 LadderCloud（¥25起/125GB）与 浪网 WaveNet（¥30起/150GB）的套餐周期、每 GB 单价、线路架构与适合人群。"
  },
  {
    "title": "灵动云 vs 全球云：同为 ¥20/月起步中转优化，流量与协议差异分析",
    "path": "blog/lingdongcloud-vs-quanqiuyun/index.html",
    "type": "文章/品牌横评",
    "desc": "对比 灵动云（¥20起/100GB）与 全球云（¥20起/120GB）的套餐周期、每 GB 单价、线路架构与适合人群。"
  },
  {
    "title": "萤火虫（Firefly） vs 飞V：¥8/60GB 年付折算与 ¥4.9/100GB 月付入门对比",
    "path": "blog/firefly-vs-feiv/index.html",
    "type": "文章/品牌横评",
    "desc": "对比 萤火虫（Firefly）（¥8起/60GB）与 飞V（¥4.9起/100GB）的套餐周期、每 GB 单价、线路架构与适合人群。"
  },
  {
    "title": "萤火虫（Firefly） vs 微风网络 Breezenet：同价位 ¥8 起步，为什么月付与流量差这么多",
    "path": "blog/firefly-vs-breezenet/index.html",
    "type": "文章/品牌横评",
    "desc": "对比 萤火虫（Firefly）（¥8起/60GB）与 微风网络 Breezenet（¥8起/200GB）的套餐周期、每 GB 单价、线路架构与适合人群。"
  },
  {
    "title": "暮光网络 vs 跨界：同样 ¥20/120GB，VLESS 路线与全专线架构怎么选",
    "path": "blog/muguang-vs-kuajiecloud/index.html",
    "type": "文章/品牌横评",
    "desc": "对比 暮光网络（¥20起/120GB）与 跨界（¥20起/120GB）的套餐周期、每 GB 单价、线路架构与适合人群。"
  },
  {
    "title": "飞猫云 vs 无忧：混合中转年付折算与 ¥19 月付 IPLC 专线比较",
    "path": "blog/feimaoyun-vs-wuyou/index.html",
    "type": "文章/品牌横评",
    "desc": "对比 飞猫云（¥7起/150GB）与 无忧（¥19起/100GB）的套餐周期、每 GB 单价、线路架构与适合人群。"
  },
  {
    "title": "灵猫 vs 梯子云 LadderCloud：¥25 起步：150GB IPLC 与 125GB 优化中转对照",
    "path": "blog/lingmao-vs-laddercloud/index.html",
    "type": "文章/品牌横评",
    "desc": "对比 灵猫（¥25起/150GB）与 梯子云 LadderCloud（¥25起/125GB）的套餐周期、每 GB 单价、线路架构与适合人群。"
  },
  {
    "title": "全球云 vs 暮光网络：¥20/120GB 中转优化与专线节点结构对比",
    "path": "blog/quanqiuyun-vs-muguang/index.html",
    "type": "文章/品牌横评",
    "desc": "对比 全球云（¥20起/120GB）与 暮光网络（¥20起/120GB）的套餐周期、每 GB 单价、线路架构与适合人群。"
  },
  {
    "title": "微风网络 Breezenet vs 灵动云：低单价大流量与均衡配置型机场取舍",
    "path": "blog/breezenet-vs-lingdongcloud/index.html",
    "type": "文章/品牌横评",
    "desc": "对比 微风网络 Breezenet（¥8起/200GB）与 灵动云（¥20起/100GB）的套餐周期、每 GB 单价、线路架构与适合人群。"
  },
  {
    "title": "无忧 vs 灵猫：IPLC 专线两档门槛（¥19/100GB vs ¥25/150GB）比较",
    "path": "blog/wuyou-vs-lingmao/index.html",
    "type": "文章/品牌横评",
    "desc": "对比 无忧（¥19起/100GB）与 灵猫（¥25起/150GB）的套餐周期、每 GB 单价、线路架构与适合人群。"
  },
  {
    "title": "飞V vs 无忧：公网优化低价入门与 IPLC 专线入门体验预期差异",
    "path": "blog/feiv-vs-wuyou/index.html",
    "type": "文章/品牌横评",
    "desc": "对比 飞V（¥4.9起/100GB）与 无忧（¥19起/100GB）的套餐周期、每 GB 单价、线路架构与适合人群。"
  },
  {
    "title": "闪跃 FlashLeap vs 浪网 WaveNet：进阶专线 150GB 套餐综合对比",
    "path": "blog/flashleap-vs-wavenet/index.html",
    "type": "文章/品牌横评",
    "desc": "对比 闪跃 FlashLeap（¥24起/150GB）与 浪网 WaveNet（¥30起/150GB）的套餐周期、每 GB 单价、线路架构与适合人群。"
  },
  {
    "title": "2027 14 家机场全档位套餐价格与每 GB 成本一览表",
    "path": "blog/14-airports-full-price-matrix/index.html",
    "type": "文章/品牌横评",
    "desc": "一页汇总微风网络、暮光网络、飞猫云、无忧、灵猫、闪跃、萤火虫、跨界、隐形人、飞V、梯子云、浪网、灵动云与全球云全档位价格与单价。"
  },
  {
    "title": "机场节点突然全部显示 Timeout 超时？最常见的 5 个原因与自救顺序",
    "path": "blog/why-nodes-timeout-suddenly/index.html",
    "type": "文章/故障与防坑",
    "desc": "别急着以为服务商跑路！按系统时间、订阅过期、本地断网、DNS 冲突与更新订阅五个步骤快速定位节点全红超时问题。"
  },
  {
    "title": "客户端更新订阅提示 Failed 或 403/404 怎么办？排查流程整理",
    "path": "blog/subscription-link-expired-fix/index.html",
    "type": "文章/故障与防坑",
    "desc": "详解更新订阅出现 HTTP 403、404、SSL 证书错误或超时提示的对应含义与解决办法。"
  },
  {
    "title": "为什么测速延迟高达 200ms 看视频却不卡，有时延迟 20ms 却打不开网页",
    "path": "blog/high-latency-but-fast-download/index.html",
    "type": "文章/线路与地区",
    "desc": "区分“物理往返延迟（RTT）”与“实际带宽/丢包率”对网页首屏和视频缓冲的不同影响。"
  },
  {
    "title": "看 Netflix 提示“您似乎正在使用代理或解锁工具”的原因与应对思路",
    "path": "blog/netflix-proxy-error-m7111-5059/index.html",
    "type": "文章/应用场景",
    "desc": "解释 Netflix 错误代码 M7111-5059 的触发原理：出口 IP 被识别为数据中心代理段，以及切换地区节点的排查建议。"
  },
  {
    "title": "打开 ChatGPT 报错 Something went wrong 或 1020 错误码的排查步骤",
    "path": "blog/chatgpt-something-went-wrong-fix/index.html",
    "type": "文章/故障与防坑",
    "desc": "解决网页端或 App 端访问 ChatGPT 报错 1020、Access Denied 或频繁提示 Something went wrong 的具体排查办法。"
  },
  {
    "title": "关掉代理软件后电脑彻底断网？一分钟清理 Windows 残留系统代理",
    "path": "blog/windows-proxy-leftover-no-internet/index.html",
    "type": "文章/故障与防坑",
    "desc": "电脑直接关机或软件崩溃退出后，Windows 仍指向 127.0.0.1 端口导致浏览器完全上不了网的急救教程。"
  },
  {
    "title": "手机开热点给电脑或平板，为什么对方设备不走手机上的代理隧道？",
    "path": "blog/mobile-hotspot-sharing-proxy/index.html",
    "type": "文章/故障与防坑",
    "desc": "解释安卓与 iOS 系统个人热点默认绕过本地 VPN 虚拟网卡的机制，以及如何通过 Allow LAN 端口共享实现共享。"
  },
  {
    "title": "重要工作与学习场景建议配置“主用专线 + 低价不限时备用”双机场方案",
    "path": "blog/dual-airport-backup-strategy/index.html",
    "type": "文章/预算与单价",
    "desc": "解释为什么单一机场哪怕再贵也有维护或上游波动窗口，用极低成本构建双线路冗余才是最稳的实用方案。"
  },
  {
    "title": "购买新机场后第一个 24 小时，应该怎样科学验证自己家宽带的真实表现？",
    "path": "blog/how-to-test-local-isp-compatibility/index.html",
    "type": "文章/线路与地区",
    "desc": "不要只看刚买下来下午两点的速度！教你用“晚高峰测试 + 单线程 + 协议对比”在首月验证一条机场到底适不适合自己。"
  },
  {
    "title": "开启 IPv6 导致部分分流规则失效或直连泄露？排查与关闭建议",
    "path": "blog/ipv6-conflict-with-proxy-rules/index.html",
    "type": "文章/故障与防坑",
    "desc": "当国内宽带已下发 IPv6 但代理落地节点只支持 IPv4 时，浏览器优先走 IPv6 造成的打不开网页与漏流分析。"
  },
  {
    "title": "浏览器默认开启 QUIC/HTTP3 对部分代理节点连接效率的影响解析",
    "path": "blog/browser-quic-http3-interference/index.html",
    "type": "文章/故障与防坑",
    "desc": "为什么有时代理客户端里明明很正常，Chrome 浏览某些网站却首次加载慢半拍？解析浏览器实验性 QUIC 开关的影响。"
  },
  {
    "title": "切换机场节点地区后网站仍显示旧地区？清理系统与浏览器 DNS 缓存教程",
    "path": "blog/dns-cache-flush-after-node-switch/index.html",
    "type": "文章/故障与防坑",
    "desc": "从香港节点切到美国节点后目标网站还提示香港限制？因为浏览器和操作系统缓存了上一轮解析 IP，一分钟清理重置。"
  },
  {
    "title": "为什么机场官网登录域名偶尔会更换？如何保留官方发布页防失联",
    "path": "blog/airport-domain-change-notice/index.html",
    "type": "文章/故障与防坑",
    "desc": "了解机场面板防封备站机制，提醒用户注册后保存官方导航页/发布页及订阅地址，避免旧网址打不开误以为停服。"
  },
  {
    "title": "传统商业 VPN 与主流 Clash/V2Ray 机场节点在架构、协议与使用上的本质区别",
    "path": "blog/commercial-vpn-vs-proxy-airport-diff/index.html",
    "type": "文章/协议与客户端",
    "desc": "对比传统海外全隧道商业 VPN 与国内中转/IEPL 专线机场在协议原理、分流精细度、晚高峰适应力及计费方式上的区别。"
  },
  {
    "title": "2027 年机场选型总复习：从预算制定、协议筛选到长期安全运维的完整路线图",
    "path": "blog/2027-annual-airport-buying-playbook/index.html",
    "type": "文章/预算与单价",
    "desc": "把整套选型方法浓缩成四步闭环流程：算预算 -> 挑线路 -> 月付实测 -> 规则分流，让你从此不再盲目跟风买机场。"
  }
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
