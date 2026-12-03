/* 统一数据源：收录 14 个机场品牌价格与流量（来源：jiediantuijian.shop，含专属链接） */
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
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实"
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
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实"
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
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实"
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
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实"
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
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实"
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
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实"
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
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实"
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
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实"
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
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实"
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
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实"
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
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实"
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
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实"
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
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实"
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
    "testStatusLabel": "资料已收录（含价格/流量）· 本站实测尚未核实"
  }
];

  var SITE_SEARCH_INDEX = [
  {
    "title": "首页：中文机场推荐与 VPN 节点选择指南",
    "path": "index.html",
    "type": "首页",
    "desc": "14 家机场推荐、快速答案、综合排行、场景专题与常见问题"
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
    "title": "2026 综合排行榜",
    "path": "ranking/overall/index.html",
    "type": "排行榜",
    "desc": "14 家机场透明参数汇总与多维度参考顺位"
  },
  {
    "title": "2026 性价比排行榜",
    "path": "ranking/value/index.html",
    "type": "排行榜",
    "desc": "按每 GB 成本排序，明确区分月付、年付折算与不限时套餐"
  },
  {
    "title": "2026 低预算排行榜",
    "path": "ranking/budget/index.html",
    "type": "排行榜",
    "desc": "¥4.9/月起飞V、¥7/月起飞猫云、¥8/月起微风/萤火虫等低门槛对比"
  },
  {
    "title": "2026 稳定性排行榜",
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
    "title": "Windows 使用教程",
    "path": "guides/windows/index.html",
    "type": "教程",
    "desc": "Windows 客户端选型、订阅导入与系统代理/TUN 模式"
  },
  {
    "title": "Android 安卓使用教程",
    "path": "guides/android/index.html",
    "type": "教程",
    "desc": "安卓客户端安装、分应用代理与后台保活设置"
  },
  {
    "title": "iOS iPhone/iPad 使用教程",
    "path": "guides/ios/index.html",
    "type": "教程",
    "desc": "外区 Apple ID 注意事项与客户端配置流程"
  },
  {
    "title": "macOS 使用教程",
    "path": "guides/macos/index.html",
    "type": "教程",
    "desc": "Mac 系统代理、TUN 接管与命令行终端代理配置"
  },
  {
    "title": "Clash / Mihomo 分流规则教程",
    "path": "guides/clash-rules/index.html",
    "type": "教程",
    "desc": "Rule 模式配置、避免国内流量绕路与倍率浪费"
  },
  {
    "title": "性价比机场怎么选：每 GB 成本核算",
    "path": "blog/how-to-choose-cost-effective-airport/index.html",
    "type": "指南",
    "desc": "拆解流量倍率、限速条款与年付/不限时价格差异"
  },
  {
    "title": "机场测速指标怎么看",
    "path": "blog/how-to-read-speed-test-metrics/index.html",
    "type": "指南",
    "desc": "延迟、抖动、丢包率与晚高峰实测的真实意义"
  },
  {
    "title": "月付套餐 vs 不限时流量包怎么选",
    "path": "blog/monthly-vs-unlimited-time-plans/index.html",
    "type": "指南",
    "desc": "低频备份用户与高频日常用户的计费选择模型"
  },
  {
    "title": "ChatGPT 与 Claude 节点要求",
    "path": "blog/ai-node-requirements-chatgpt-claude/index.html",
    "type": "指南",
    "desc": "为何共享机房 IP 易触发验证与地区限制解析"
  },
  {
    "title": "买梯子避坑与防跑路检查清单",
    "path": "blog/avoid-exit-scam-checklist/index.html",
    "type": "指南",
    "desc": "购买前必查的 7 项风险信号与理性月付原则"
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
