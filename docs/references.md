# 这份指南抄了谁的作业、又改了啥

[回选购指南](../README.md) · [去看看算账对比](comparison.md)

2026 年 12 月 12 日，我在 GitHub 搜了一圈中文 VPN 和机场选购指南，按当天的 Star 数排了个表，链接也锁死在了当时读的那个版本。先说清楚，Star 高只代表拿来当学习样本，**本仓库的排序、打分和避雷状态完全不看 Star 数。**

| 排名与项目 | 参考的做法 | 本仓库的改动 |
| --- | --- | --- |
| 01 · [hwanz/SSR-V2ray-Trojan](https://github.com/hwanz/SSR-V2ray-Trojan/tree/c1ecb5fe98232ec5938fe69ebf2e336d259241e4)<br>★ 23,998 | 对照同档付款周期、运营商和历史测试 | [分开记报价差异和网络样本](comparison.md#conflicts)，保留原始日期 |
| 02 · [DiningFactory/panda-vpn-pro](https://github.com/DiningFactory/panda-vpn-pro/tree/d2a8bab7c4a94eee7226d87713eab85168dbe523)<br>★ 18,829 | 低预算、月付和按量备用的搭配 | [按真实使用月份算成本](comparison.md#cases)，先判断是否需要第二家 |
| 03 · [githubvpn007/v2rayNvpn](https://github.com/githubvpn007/v2rayNvpn/tree/e2fadc2fe6d4f4d6867066cbe0c59855a7886760)<br>★ 7,328 | 区分一体式客户端和订阅方式，列出各自短板 | [按故障范围决定下一步](comparison.md#triage)，区分客户端、账号、线路与交付 |
| 04 · [lynkco01/jichangtuijian](https://github.com/lynkco01/jichangtuijian/tree/596d38797dd6f0b9c880d839af71d0b25193df4a)<br>★ 3,837 | 把产品档位、周期和优惠放在一起看 | [列出相互矛盾的标价](comparison.md#conflicts)，优惠与手续费不预先抵扣 |
| 05 · [029danio/fly](https://github.com/029danio/fly/tree/5e128d74e9205d97ddbde02cddb32abe8c0cdd74)<br>★ 3,669 | 单列不限时流量和适用人群 | [比较月付与总量包](comparison.md#cases)，算出三个月的具体分界点 |
| 06 · [OverTheWallNode/SSV2RayTrojanSSRClash](https://github.com/OverTheWallNode/SSV2RayTrojanSSRClash/tree/a4206d756eac7acedb993d0837fe550724136b0d)<br>★ 2,923 | 分别展示地区、设备与试用限制 | [逐家列出使用限制](comparison.md#matrix)，缺证据的项目明确留空或标待核 |
| 07 · [everett7623/airport-recommendations-2026](https://github.com/everett7623/airport-recommendations-2026/tree/1d1da5da065417e2212c3329ad925fd7419a85de)<br>★ 1,956 | 提供筛选入口，分开记录故障与下架 | [在线比价台](https://oxwwxo.github.io/VPN-suggestions/)只列候选项，另设[交付与恢复反馈](https://github.com/OXWWXO/VPN-suggestions/issues/new?template=risk.yml) |
| 08 · [Ghost-Clocker/V2raySSSSRShare](https://github.com/Ghost-Clocker/V2raySSSSRShare/tree/b3b74ffc8a1d34d0fe8f388cdb786fe5e602a6e0)<br>★ 1,917 | 解释倍率对扣量的影响，提醒关注售后 | [倍率换算](comparison.md#usage)同时处理 GB 与 GiB，按用量过滤套餐 |
| 09 · [Abao130/jichangtizi-tuijian](https://github.com/Abao130/jichangtizi-tuijian/tree/178a9412af98a6882ac0da33f1829b44335c55d3)<br>★ 1,449 | 单独讨论固定 IP 的费用和续费条件 | [家宽检查项](comparison.md#residential)分开核对静态、独享和附加费 |
| 10 · [myikuns/jichangtz-tuijian](https://github.com/myikuns/jichangtz-tuijian/tree/240c122ba87c3b0425d76f0529d751bd00a6d5da)<br>★ 1,334 | 按电信、移动和联通整理晚高峰图 | [运营商索引](comparison.md#network)让读者先找环境相近的测试，再看结果 |

## 如何复查这个样本

1. 在 GitHub 的 Repositories 搜索中分别查询下列关键词，范围为仓库名称和描述。可从[机场推荐](https://github.com/search?q=%E6%9C%BA%E5%9C%BA%E6%8E%A8%E8%8D%90+in%3Aname%2Cdescription+stars%3A%3E1200&type=repositories&s=stars&o=desc)或 [VPN 推荐](https://github.com/search?q=VPN+%E6%8E%A8%E8%8D%90+in%3Aname%2Cdescription+stars%3A%3E1200&type=repositories&s=stars&o=desc)开始。每次加上 `in:name,description stars:>1200`，按 Stars 降序排列。部分检索最初用了更低门槛，合并时统一截取超过 1,200 星的结果。
2. 13 个查询按仓库全名去重后有 38 个候选。保留以选购为主题、中文 README 正文直接介绍至少两家付费 VPN 或机场，并比较了价格、限制或使用体验的项目。排除客户端、自建教程、免费节点汇总、单一品牌发布页、以其他资源为主的仓库和仅跳转到其他页面的索引。
3. 例如 [Share-SSR-V2ray](https://github.com/selierlin/Share-SSR-V2ray/tree/b2a4ac46ead00b6deb4bca2b7b8608e1e451eb12) 主要提供客户端与教程导航，购买信息另页展示，因此未计入。表格只代表指定查询和筛选口径下的前十。仅在正文提到推荐、描述使用其他语言或未被搜索索引收录的项目可能遗漏。

检索词为 `机场推荐`、`VPN推荐`、`梯子推荐`、`机场评测`、`机场测评`、`翻墙推荐`、`科学上网推荐`、`机场 推荐`、`VPN 推荐`、`翻墙 VPN`、`付费机场`、`翻墙软件`、`翻墙 梯子`。

说白了，我就借鉴了大家“怎么整理、怎么对比”的思路，压根没把别人文章里的推广链接、优惠、打分或者“全平台可用”当成本站实测照搬。遇到几家写的报价打架的地方，也都老老实实单列出来给你自己对账。
