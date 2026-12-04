# 人情网 NPC 立绘候选

数据来源：PRTS 剧情资源库 + 本地剧情脚本里的 `Character/charslot name` 与 `[name="..."]` 使用记录。
所有文件名是建议值，下载透明 PNG 后放到 `assets/portraits/`。

## 必选：先做三国通用骨架

| 槽位 | 国家 | PRTS 资源 ID | 剧情中显示名 | 建议文件名 |
|---|---|---|---|---|
| 家人/平民 | 谢拉格 | `avg_npc_279_1` | 谢拉格平民A/B、谢拉格老人、贵族A/B | `kj-civilian.png` |
| 引路人 | 谢拉格 | `avg_npc_268` | 修士、谢拉格医生、蔓珠院修士 | `kj-mentor.png` |
| 战友 | 谢拉格 | `avg_npc_624_1` | 征战骑士A/B | `kj-comrade.png` |
| 对头 | 谢拉格 | `avg_npc_270_1` | 布朗陶家贵族 | `kj-rival.png` |
| 旧债/女性 | 谢拉格 | `avg_npc_281_1` | 佩尔罗契家平民B、谢拉格平民B、急躁的母亲、好奇的女性 | `kj-woman.png` |
| 家人/农民 | 乌萨斯 | `avg_npc_078` | 乌萨斯农民、感染者、感染者战士 | `us-civilian.png` |
| 引路人 | 乌萨斯 | `avg_npc_1977_1` | 严肃的乌萨斯军官、军官 | `us-mentor.png` |
| 战友 | 乌萨斯 | `avg_npc_080` | 感染者战士、整合运动士兵 | `us-comrade.png` |
| 对头 | 乌萨斯 | `avg_npc_082` | 感染者纠察队、乌萨斯军官、卫兵 | `us-rival.png` |
| 家人/工人 | 维多利亚 | `avg_npc_660_1` | 伦蒂尼姆工人、难民 | `vic-civilian.png` |
| 战友 | 维多利亚 | `avg_npc_241` | 维多利亚士兵、联军士兵、特别行动队 | `vic-comrade.png` |
| 对头 | 维多利亚 | `avg_npc_408_1` | 维多利亚军官、高级军官、商人 | `vic-rival.png` |
| 引路人/贵族 | 维多利亚 | `avg_npc_176` | 贵族男士、贵族女士、贪婪的商人 | `vic-mentor.png` |
| 学生 | 通用 | `avg_npc_2178_1` | 失望的学生、轻蔑的学生、谨慎的学生 | `common-student.png` |
| 罗德岛 | 通用 | `avg_npc_012` | 罗德岛干员、近卫干员、医疗干员 | `common-rhodes.png` |
| 医疗 | 通用 | `avg_npc_501_1` | 医疗部干员、医疗干员、李医生 | `common-medic.png` |

## 可选：补充层次

| 用途 | PRTS 资源 ID | 剧情中显示名 |
|---|---|---|
| 谢拉格商人/平民男性 | `avg_npc_278_1` | 谢拉格商人、特产商人、平民男性/女性 |
| 谢拉格平民女性 | `avg_npc_280_1` | 谢拉格平民男性/女性 |
| 谢拉格少年 | `avg_npc_2002_1` | 年幼/年长的谢拉格孩子 |
| 乌萨斯矿工 | `avg_npc_1969_1` | 愤怒/冷静/犹豫的矿工 |
| 乌萨斯医生 | `avg_npc_033` | 医生 |
| 乌萨斯纠察队 | `avg_npc_082` | 感染者纠察队、卫兵 |
| 维多利亚工人 | `avg_npc_659_1` | 伦蒂尼姆工人A/B/C |
| 维多利亚贵族 | `avg_npc_176` | 贵族男士/女士 |
| 学生变体 | `avg_npc_2186_1` | 紧张的学生 |
| 学生变体 | `avg_npc_797_1` | 慌张的学生 |
| 罗德岛信使 | `avg_npc_972_1` | 罗德岛信使、货物管理员 |

## 下载方式

1. 打开 [PRTS 剧情资源概览](https://prts.wiki/w/%E5%89%A7%E6%83%85%E8%B5%84%E6%BA%90%E6%A6%82%E8%A7%88)。
2. 在搜索框输入资源 ID，例如 `avg_npc_279_1`。
3. 打开详情，点「原图」或「下载」。
4. 保存为透明 PNG，放入 `assets/portraits/`。
5. 不需要抠图；我会统一裁成方形头像/半身像，并处理透明背景和尺寸。

## 注意

- PRTS 的立绘是官方游戏资源，正式发布时最好在 README/游戏内加来源说明。
- 一个 NPC 会在多个剧本里承担不同身份，所以人情网只按「国家 + 关系类型」复用，不做具体角色绑定。
- 如果只先做谢拉格，下载前 5 张即可；其余国家可以后补。

## 已接入（谢拉格）

| 人情网节点 | 资源 ID | 本地文件 |
|---|---|---|
| 家人 | `avg_npc_281_1` | `assets/portraits/kjerag-family.png` |
| 引路人 | `avg_npc_268` | `assets/portraits/kjerag-mentor.png` |
| 战友 | `avg_npc_285_1` | `assets/portraits/kjerag-comrade.png` |
| 对头 | `avg_npc_284_1` | `assets/portraits/kjerag-rival.png` |
| 旧债 | `avg_npc_282_1` | `assets/portraits/kjerag-servant.png` |

**通用节点（学生 / 罗德岛 / 路上认识的人 / 旧贵族）不接地域立绘**，继续用字母徽章。以下素材先留在 `assets/portraits/`，等找到无地域特征的通用头像再启用：

- `kjerag-student.png`（`avg_npc_277_1`）
- `kjerag-merchant.png`（`avg_npc_278_1`）
- `kjerag-noble.png`（`avg_npc_272_1`）
- `kjerag-conductor.png`（`avg_npc_276_1`）

图片已裁成 256×256 透明 PNG，并内联进单文件构建；源文件保留在 `assets/portraits/`。
