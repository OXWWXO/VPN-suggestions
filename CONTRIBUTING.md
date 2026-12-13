# 一起维护这份指南

感谢补充可复查的信息。可以通过 [Issue](https://github.com/OXWWXO/VPN-suggestions/issues/new/choose) 提交，也可以修改文档后发起 Pull Request。

## 接受哪些补充

| 内容 | 至少需要 |
| --- | --- |
| 价格与套餐变动 | 官方链接、查询日期、套餐名、流量周期、实际付款周期和总价 |
| 使用体验 | 日期与时区、运营商、客户端、节点地区、任务与成功/失败结果 |
| 官网与客户端入口 | 官方来源或可核对的迁移公告 |
| 异常与风险资料 | 原始证据、发生时间、观察现象，区分猜测与事实 |

新增商家请附套餐、限制与可追溯资料，并披露自己的推广或合作关系。只贴注册链接、无日期截图或无法核对的“全解锁”宣传不足以支持收录。

## 修改前后检查

1. 保留历史测试日期，新价格不应覆盖旧测速环境。
2. 对应更新目录、数量、导航卡片和相关表格。
3. 图片添加说明文字；新增锚点使用清楚稳定的名称。
4. 在仓库根目录执行 `python scripts/check_docs.py`（Python 3.9+），检查本地文档链接和 SVG。
5. 分别查看 GitHub 深浅主题与窄屏下的效果。

记录方法详见[测试标准](docs/testing.md)。本地检查不会验证外部商家是否可达、价格是否最新或线路是否好用。

## 公开前脱敏

不要提交订阅 URL、代理密码、API key、Cookie、邮箱、订单号或未脱敏日志。截图中的二维码也可能包含完整凭据。与问题无关的个人信息应裁掉。

<a id="review"></a>

## 如何复核异常与恢复

- 单次失败先按[使用体验](https://github.com/OXWWXO/VPN-suggestions/issues/new?template=experience.yml)记录。付款后没有收到订阅、长期无法联系、退款争议或恢复线索走[状态复核](https://github.com/OXWWXO/VPN-suggestions/issues/new?template=risk.yml)。
- 先区分公开入口、登录验证、付款交付、节点使用、售后这五个环节。记录首次发现、最后复查时间和来源。多次转发同一截图按一个来源计。
- 涉及资金或交付争议时，优先暂停相应购买建议，写清证据和缺口。单次超时不据以认定停运。旧域名失效与品牌停运分别记录。
- 恢复时复核原先失败的环节。能打开首页只更新入口记录。交付问题需要可复查的履约反馈或处理结果，保留原记录和恢复日期。无需为复查专门付款。

## 更新在线比价台

[比价台](https://oxwwxo.github.io/VPN-suggestions/)由 GitHub Pages 托管。合入 main 的比价工具变更通过检查后，发布流程会把 assets/sky/backup.webp 内嵌到 tools/compare.html，生成首页，并将 tools/art 复制到发布目录。更新方案数量时一并修改首页按钮 assets/sky/compare-banner.svg 和网页标题下的数字。

[比价台源码](tools/compare.html)中的 `catalog` 存放历史样本。每行是套餐名、额度、按月/季/半年/年排列的价格，以及可选的类型。缺失周期用 `null` 或省略末尾空位。`pack` 为不限时总量，`annual` 为年度总量，`home` 为住宅候选，`static` 为美国静态住宅。未指定单位时按 GB。

每个条目在 `characters` 中对应一位领航员，使用相同的服务商 ID。原画存放在 `tools/art/<id>.webp`，预览图存放在 `tools/art/thumb/<id>.webp`。暂停推荐时从 `catalog` 移除，并在角色资料中写明 `reason`。恢复时同步修改目录并移除该字段。

### 无声互动立绘

比价台和图鉴共用 [companion.js](tools/companion.js)。绫音沿用 Cubism 分件模型，网页通过 [Mochi2D](https://mochi2d.com/) 0.24.1 解析并驱动；授权见 [LICENSE.txt](tools/engine/LICENSE.txt) 和 [第三方声明](tools/engine/THIRD_PARTY_NOTICES.txt)。其余角色直接使用各自的原画做连续网格形变，暂停、等待加载和开启动态时保留相同构图。此前的分件模型保存在 `tools/models/<id>/`，但网页不再加载其贴图或 MOC3。

`illustrationRigs` 中以 920 × 1380 原画为基准标注肩颈、手臂支点、饰品、眼唇和织物动区。动区以椭圆包围，宽高填写半径；面部角度以画面顺时针为正。手臂支点要落在肘、肩或腕上，避免移动手时与袖口互相滑动。修改动区后同时检查点按位置和静、动切换。绫音仍使用模型配置中的 `Interactions` 和模型专属预览。

网页使用 [companion.js](tools/companion.js) 中的弹簧模拟驱动发梢、披风和挂坠。四个动作组按 `Tap`、`Pat`、`Magic`、`Encore` 排列，分别对应轻点、摸头、触碰道具或饰品、连点。每组对应一段角色动作和一句文字，使用线性关键帧。独立播放器还可使用 `Idle` 动作与物理配置。

NIVA 和 FlyBit 有额外的专属动作。节拍、转场和道具轨迹在 [gestures.js](tools/gestures.js)，手、袖、发梢等活动范围在各自的 `gesture.json` 中，使用同一套原画坐标。头颈和衣领在连续网格上变形；星盘与空邮信封是可独立运动的透明贴图。修改星盘补底时，务必保留原画手指的透明区，并在星盘升离指尖的关键帧检查。资源未加载时会回到原画网格动作。

本地预览时在仓库根目录运行 `python -m http.server 8000 --bind 127.0.0.1`，在浏览器访问 `http://127.0.0.1:8000/tools/compare.html`。直接打开 HTML 文件时只显示静态原画。发布前检查比价台与图鉴的动作、表情、暂停和滑动切换。


修改套餐或暂停状态时，同步核对 README、[算例](docs/comparison.md)和工具。调整报价后保留依据和日期。运行 `python scripts/check_docs.py` 检查目录与工具是否一致。用浏览器打开工具，试算 30 GB × 3 个月、2 倍率和单次预算不足的情况。
