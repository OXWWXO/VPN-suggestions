# 一起把这个指南养得更靠谱

谢啦！如果你手里有能查证的新情况，不管是在 [Issue](https://github.com/OXWWXO/VPN-suggestions/issues/new/choose) 留个言，还是直接改文档提 PR，我都特别欢迎。

## 接受哪些补充

| 内容 | 至少需要 |
| --- | --- |
| 价格与套餐变动 | 官方链接、查询日期、套餐名、流量周期、实际付款周期和总价 |
| 使用体验 | 日期与时区、运营商、客户端、节点地区、任务与成功/失败结果 |
| 官网与客户端入口 | 官方来源或可核对的迁移公告 |
| 异常与风险资料 | 原始证据、发生时间、观察现象，区分猜测与事实 |

想加新商家的话，麻烦顺手附上套餐、限制和能查证的出处，要是有推广或合作关系也坦荡说一声。光丢个注册链、一张没日期的截图，或者一句“全解锁”广告词，咱真没法往里收。

## 修改前后检查

1. 保留历史测试日期，新价格不应覆盖旧测速环境。
2. 对应更新目录、数量、导航卡片和相关表格。
3. 图片添加说明文字；新增锚点使用清楚稳定的名称。
4. 在仓库根目录执行 `python scripts/check_docs.py`（Python 3.9+），检查本地文档链接和 SVG。
5. 分别查看 GitHub 深浅主题与窄屏下的效果。

记录方法详见[测试标准](docs/testing.md)。本地检查不会验证外部商家是否可达、价格是否最新或线路是否好用。

## 发出来前记得打码

千万别把订阅 URL、代理密码、API key、Cookie、邮箱、订单号或者没脱敏的日志直接贴上来。**顺便提个醒，截图里的二维码往往就藏着完整订阅凭据**，跟问题没关系的个人信息一定记得裁掉。

<a id="review"></a>

## 如何复核异常与恢复

- 单次失败先按[使用体验](https://github.com/OXWWXO/VPN-suggestions/issues/new?template=experience.yml)记录。付款后没有收到订阅、长期无法联系、退款争议或恢复线索走[状态复核](https://github.com/OXWWXO/VPN-suggestions/issues/new?template=risk.yml)。
- 先区分公开入口、登录验证、付款交付、节点使用、售后这五个环节。记录首次发现、最后复查时间和来源。多次转发同一截图按一个来源计。
- 涉及资金或交付争议时，优先暂停相应购买建议，写清证据和缺口。单次超时不据以认定停运。旧域名失效与品牌停运分别记录。
- 恢复时复核原先失败的环节。能打开首页只更新入口记录。交付问题需要可复查的履约反馈或处理结果，保留原记录和恢复日期。无需为复查专门付款。

## 更新在线比价台

[比价台](https://oxwwxo.github.io/VPN-suggestions/)由 GitHub Pages 托管。合入 main 的比价工具变更通过检查后，发布流程会生成首页、头像和角色启动包，同时保留原始模型、贴图与画卷。更新方案数量时一并修改首页按钮 assets/sky/compare-banner.svg 和网页标题下的数字。

[比价台源码](tools/compare.html)中的 `catalog` 存放历史样本。每家服务商需注明价格日期 date、来源类型 source 和资料链接 url。价格与规格来源不同时，用 extraLabel 和 extraUrl 标出第二份资料。运行 `node scripts/check_quotes.cjs` 可检查预算边界、付款周期和场景范围。每行是套餐名、额度、按月/季/半年/年排列的价格，以及可选的类型。缺失周期用 `null` 或省略末尾空位。`pack` 为不限时总量，`annual` 为年度总量，`home` 为住宅候选，`static` 为美国静态住宅。未指定单位时按 GB。

每个条目在 `characters` 中对应一位领航员，使用相同的服务商 ID。原画存放在 `tools/art/<id>.webp`，预览图存放在 `tools/art/thumb/<id>.webp`。暂停推荐时从 `catalog` 移除，并在角色资料中写明 `reason`。恢复时同步修改目录并移除该字段。

### 角色加载与构建

发布时用 Node.js 22 和 `sharp@0.34.5` 运行 [build_portraits.cjs](scripts/build_portraits.cjs)。构建脚本在发布目录中生成 `index.html`、`companion.js` 和 `fast/`，文件复制步骤见 [pages.yml](.github/workflows/pages.yml)。直接打开源码仍使用原始资源。

每个角色的启动包包含动作、压缩后的网格与小尺寸贴图。构建时检查三角形索引和纹理坐标完全一致，并比较六组姿势下的顶点位置，任一坐标偏差达到 0.1 像素时停止发布。更换模型或升级 Mochi 时，需同时验证 [解码器](tools/portrait-codec.js) 与构建脚本对模型格式的假设。

动态首帧绘制后原位加载高清贴图。切换角色时取消尚未完成的请求，保留最近三个压缩包。启动包损坏或浏览器缺少解压支持时回退到原始模型。测试时分别记录角色预览、可交互动画首帧和高清贴图加载完成的耗时。

### 无声互动立绘

比价台和图鉴共用 [companion.js](tools/companion.js)。16 位领航员都通过 [Mochi2D](https://mochi2d.com/) 0.24.1 加载各自的 Cubism 分件模型。授权见 [LICENSE.txt](tools/engine/LICENSE.txt) 和 [第三方声明](tools/engine/THIRD_PARTY_NOTICES.txt)。

每位角色的 `tools/models/<id>/` 目录包含模型、动作、物理配置和贴图。五张图集会装入多个分件，数量与原画图层数不同。换模型时同步更新 `still.webp`，用于等待加载、关闭动态和浏览器不支持 WebGL 的情况。「看原画」始终打开 `tools/art/<id>.webp`。可以通过[角色直达链接](https://oxwwxo.github.io/VPN-suggestions/?character=sntp#gallery)检查单个角色。

`Interactions` 和 `illustrationRigs` 的坐标基于 920 × 1380 原画。头部和道具范围用中心坐标与椭圆半径标注。修改道具位置时要检查静态和动态两种点按区域，尤其要确认飞离手心的物件能被点中。NIVA 和 FlyBit 的额外光效和飞信轨迹由 [gestures.js](tools/gestures.js) 绘制。

网页用弹簧模拟驱动发梢、披风和挂坠。四个动作组 `Tap`、`Pat`、`Magic`、`Encore` 分别对应轻点、摸头、触碰道具或饰品、连点。每组对应一段动作和一句文字。独立播放器还可使用 `Idle` 动作与物理配置。

本地预览时在仓库根目录运行 `python -m http.server 8000 --bind 127.0.0.1`，在浏览器访问 `http://127.0.0.1:8000/tools/compare.html`。直接打开 HTML 文件时只显示静态原画。发布前检查比价台与图鉴的动作、表情、暂停和滑动切换。


修改套餐或暂停状态时，同步核对 README、[算例](docs/comparison.md)和工具。调整报价后保留依据和日期。运行 `python scripts/check_docs.py` 检查目录与工具是否一致。用浏览器打开工具，试算 30 GB × 3 个月、2 倍率和单次预算不足的情况。

## 贡献者

- **[@OXWWXO](https://github.com/OXWWXO)**：发起与维护、资料整理、入口核查及最终把关。
- **Antigravity**（AI 协作 · Google DeepMind，Gemini Helium）：2026-12-21 协助文档口语化润色及表达方式借鉴整理。

欢迎通过 Issue 或 PR 一起完善这份指南，完整名单见[首页贡献者栏](README.md#contributors)。
