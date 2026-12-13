# 机场怎么选，先算自己的账

[返回首页](../README.md) · [九家限制对照](#matrix) · [价格分歧](#conflicts) · [三网样本](#network) · [故障判断](#triage)

**[打开在线比价台](https://oxwwxo.github.io/VPN-suggestions/)**　[角色图鉴](https://oxwwxo.github.io/VPN-suggestions/#gallery)

[三个月轻用](https://oxwwxo.github.io/VPN-suggestions/?preset=light) · [固定住宅](https://oxwwxo.github.io/VPN-suggestions/?preset=home) · [全年备用](https://oxwwxo.github.io/VPN-suggestions/?preset=backup) · [双倍率视频](https://oxwwxo.github.io/VPN-suggestions/?preset=video)

<details>
<summary>9 家服务商、79 种方案，费用怎么算？</summary>

填写用量、预算和使用月数。每家先显示一档，点开报价选「只看这家」可比较其他周期。倍率、服务商和套餐类型在「更多筛选」中。 没有结果时，比价台会提示是筛选、额度还是单次预算卡住了；提示只根据已录入的历史方案计算。

点头像可切换领航员，点「查看方案」再按这家筛选。图鉴中的「带入比价」会保留已有的预算和用量。暂停推荐的服务单独展示，不参与比价。角色为原创形象，不代表服务评级。

同一档的月付和季付分别计算。不含优惠、手续费、重置费用和额外 IP 费用。价格来自历史记录，库存与售价请以结算页为准。用量和预算仅在浏览器中计算。

</details>

<a id="cases"></a>

## 五笔值得先算的账

### 只偶尔用 ChatGPT，什么时候买总量包？

[FlyBit](../README.md#flybit) 的 11 月 29 日记录里，128 GiB 月付 15 元，季付 42 元，不限时总量包 36 元。假设每月实际使用 30 GB，倍率为 1。

| 连续使用 | 按月付 | 一次买总量包 |
| --- | --- | --- |
| 1 个月 | 15 元 | 36 元，还剩约 107.44 GB |
| 2 个月 | 30 元 | 36 元，还剩约 77.44 GB |
| 3 个月 | 45 元，季付则为 42 元 | 36 元，还剩约 47.44 GB |

**到第三个月，总量包才比连续月付便宜。** 前提是这三个月合计不超过 128 GiB，约等于 137.44 GB。若每月用 50 GB，三个月合计 150 GB，36 元包就不够。相同的 128 GiB 季付档每月重新给额度，42 元可覆盖这三个月。打开[三个月轻用](https://oxwwxo.github.io/VPN-suggestions/?preset=light)，把月用量从 30 改成 50，就能看到变化。

### 年费只差一元，选哪个？

- **每月都用 18 GB**。一年 216 GB，超出[悠兔](../README.md#youtu) 199 元全年共用包的 200 GB。[BoostNet](../README.md#boostnet) 200 元年付每月重置 20 GB，每个月都够用。
- **只在两次出差时各用 60 GB**。合计 120 GB，悠兔的总量够用。BoostNet 的每月 20 GB 无法覆盖出差月。若两次都只用一个月，还应比较单独两次月付的费用。

两个例子均假设 1 倍率，未计手续费。比价台按月均匀用量计算，集中出行时要单独检查最高用量月。

### 已经有主力，还要不要买备用？

主力每月 15 元，另买一份 36 元总量包，首笔合计 51 元。假定一年内这包流量足够，全年付 216 元。若只在两个月需要临时备用，且届时能开通一份 12 元月付，全年是 204 元。多花的 12 元买到的是提前备好的便利。若无法确认两条线路在故障时能独立工作，先做一次切换测试。

<a id="usage"></a>

### 300 GB 到底能用多久？

[iKuuu 的记录](../README.md#ikuuu)里同一付费套餐有多种倍率。在额度 300 GB、只使用单一倍率、不考虑额外计费的假设下，0.8 倍能传 375 GB，1.5 倍能传 200 GB，2 倍只能传 150 GB。

混合使用时分别乘再相加。例如 80 GB × 0.8 加上 60 GB × 2，实际传输 140 GB，扣量 184 GB，还剩 116 GB。可以在比价台用 **184 GB、1 倍** 比较，避免重复乘倍率。以商家后台的计量方向和结算单位为准。

### 只用四个月，季付就划算吗？

[守候 Lite](../README.md#sntp) 月付 18 元，季付 49 元。连买两季是 98 元，连续四个月月付是 72 元。如果允许到期换周期，一季加一个月只需 67 元。比价台按同一周期续费，**混合周期要另算**，先问清切换套餐时剩余额度如何处理。

<a id="matrix"></a>

## 九家服务的使用限制与证据

点服务商名称查看原始评测和日期。下表只写有记录的内容。没有证据的功能先试用，不能按已支持或已失败处理。

| 服务与资料日期 | 现有记录能说明什么 | 付款前要确认什么 |
| --- | --- | --- |
| [FlyBit](../README.md#flybit) · 11 月 | 128 GiB 月付档有 30 台设备共享流量的记录。日美 ChatGPT 对话样本早于 11 月 29 日换节点 | 新节点的长回复、文件上传和晚间表现，设备上限与同时在线限制分开问 |
| [守候](../README.md#sntp) · 5 月 | 有多次晚高峰及视频测试，部分节点标 0.2 倍 | 低倍率节点所在地区、档位权限、实际扣量 |
| [苏菲家宽](../README.md#sufe) · 5 月 | 文章记录最多 5 台设备，9.9 元为普通机房档 | 20 元档是否固定、是否独享、维护换 IP 条款 |
| [NIVA](../README.md#niva) · 7 月 | 有 100 GB 和 300 GB 两档价格资料 | 入门档覆盖的国家、住宅属性及设备上限，缺少同环境长期测试 |
| [iKuuu](../README.md#ikuuu) · 9 月 | 免费档有 5 台、50 Mbps 的记录，付费有 1 元日包 | 免费档限制不能套用到付费档。确认目标地区和节点倍率 |
| [悠兔](../README.md#youtu) · 7 至 12 月 | 有移动网络样本，存在年度总量和月度重置两类产品 | 用完能否提前重置，150 GB 档能否月付 |
| [BoostNet](../README.md#boostnet) · 9 至 12 月 | 有官方客户端、第三方订阅及传统邮件协议限制记录 | 用自己的客户端和工作软件测试，确认支付手续费 |
| [白月光](../README.md#byg) · 7 至 12 月 | 旧样本里 108 个节点有 25 个零速，12 月小包标价为季付 99 元 | 核对目标地区是否有替代节点，重新确认退款条件 |
| [WgetCloud](../README.md#wgetcloud) · 8 至 10 月 | 基础档记录为 3 个公网 IP、300 并发 | 家庭 Wi-Fi 和手机移动数据分开算公网 IP，会员中心核对实付金额 |

<a id="residential"></a>

### 需要家宽时，把这四个问题发给客服

> 这个档位包含我需要的地区和运营商吗？出口 IP 固定多久，是否与别人共用？维护换 IP 时会提前通知吗？保留原 IP 是否需要另付月费，基础套餐到期后还能否独立续费？

如果答复只确认了“住宅”，把静态、独享、续费条件分别标为待核实。需要长期保留同一出口时，再看[静态 ISP 配套指南](https://github.com/OXWWXO/static-isp-guide)。

<a id="conflicts"></a>

## 同一档位为什么有不同报价？

12 月 12 日对照的是公开文档，没有登录结算页。下表把不同口径放在一起，避免把一家的最低价格和另一份资料中最大的额度拼成一个套餐。

| 档位 | 资料差异和本页处理 |
| --- | --- |
| BoostNet 200 GB | [9 月文章](https://jichangtuijian.com/boostnet)记月付 49 元，[另一份推荐](https://github.com/lynkco01/jichangtuijian/tree/596d38797dd6f0b9c880d839af71d0b25193df4a)写 39 元。[12 月 4 日清单](https://github.com/hwanz/SSR-V2ray-Trojan/tree/c1ecb5fe98232ec5938fe69ebf2e336d259241e4)仅列半年 260 元和年付 500 元。工具只计后两种，月付状态待核。 |
| 悠兔 150 GB | [旧评测](https://gptvpnhelper.com/youtu/)列过月付 39 元，[12 月 4 日清单](https://github.com/hwanz/SSR-V2ray-Trojan/tree/c1ecb5fe98232ec5938fe69ebf2e336d259241e4)列半年 210 元和年付 400 元。工具保留后两种，旧月价只作历史对照。 |
| WgetCloud 基础档 | [第三方报价](https://gptvpnhelper.com/wgetcloud/)为季付 237 元起，[另一份资料](https://github.com/lynkco01/jichangtuijian/tree/596d38797dd6f0b9c880d839af71d0b25193df4a)写 225 元。[12 月 4 日清单](https://github.com/hwanz/SSR-V2ray-Trojan/tree/c1ecb5fe98232ec5938fe69ebf2e336d259241e4)列 177 元一季，但配的是每月 200 GB，不能直接与 230 GB 档比价。[官方说明与引用日期](../README.md#wgetcloud)提供规格。工具沿用原参考季价，单独标为估算。 |
| 白月光小包 | [8 月资料](https://jichangnote.com/reviews/baiyueguang/)为季付 66 元，[12 月 8 日首页记录](../README.md#byg)为 99 元。都写每月 100 GB，计算采用较晚的首页标价。 |

<a id="network"></a>

## 按运营商查测试

| 你的接入环境 | 先找哪组样本 | 重点看什么 |
| --- | --- | --- |
| 电信 | [长沙电信的苏菲样本](https://t.me/s/sstrojan/3648) · [BoostNet 三网记录](https://jichangtuijian.com/boostnet) | 对比同一地区和时段。出口属性与前段线路质量分开记录 |
| 联通 | [广东联通的苏菲样本](https://t.me/s/sstrojan/3648) · [白月光三网记录](https://t.me/sstrojan/3659?single=) | 同一区域有几个可用节点，失败样本有没有被遗漏 |
| 移动 | [广西移动的悠兔记录](https://gptvpnhelper.com/youtu/) · [BoostNet 9 月移动记录](https://jichangtuijian.com/boostnet) | 对比倍率、线程和时间，不能用多线程峰值推断视频起播时间 |
| 校园网或公司网络 | 用[自己的测试表](testing.md#记录模板)分别记现场网络和手机热点 | 固定设备、服务和任务，每次只换一个条件 |

使用 AI 时分别记登录、发送、完整响应和文件上传。视频记起播等待、清晰度和十分钟内卡顿次数。没有实测的服务保留“未测”。例如 [FlyBit 8 月样本](../README.md#flybit)里香港节点测速较快，同次 ChatGPT 却不可用，不能据测速推断实际功能。

<a id="triage"></a>

## 突然不能用，先查哪里？

| 现象 | 先做的一次对照 | 反馈入口 |
| --- | --- | --- |
| 客户端没有节点 | 查看套餐有效期、剩余额度和订阅格式。分清服务商自带应用与第三方客户端的导入方式 | [新手入门](getting-started.md) |
| 普通网页正常，只有一个应用失败 | 同设备、同网络对比网页版和应用端，记录具体失败步骤与报错 | [使用体验](https://github.com/OXWWXO/VPN-suggestions/issues/new?template=experience.yml) |
| 白天正常，晚间经常断开 | 同一任务在另一个晚高峰重试，保留时间和运营商 | [测试模板](testing.md#记录模板) |
| 已扣款却没有订阅，或退款长期无响应 | 暂停重复付款，在本地保留订单和工单时间线，公开时只描述可复核现象 | [交付或恢复反馈](https://github.com/OXWWXO/VPN-suggestions/issues/new?template=risk.yml) |
| 入口恢复，想申请重新列入 | 分别说明公开页面、登录、订阅交付、实际使用恢复到了哪一步 | [风险记录](../README.md#risk) · [复核标准](../CONTRIBUTING.md#review) |

[回到 16 家目录](../README.md#providers) · [查看调研方法与来源](references.md)
