# 剧情源索引：乌萨斯 / 维多利亚 1097–1103

> 用途：为人生线与战役审校提供「章节 / SS / 外部原文」定位。只做索引，不引入未见于语料/PRTS 的剧情。
> 生成时间：2026-11-28。方法与来源见文末「四、外部来源」。

## 〇、语料结构速查

- `corpus/story_data.json`：数字 key → `{id, type, code, name, zone}`。`code` 为章节内节点号（如 `17-4`、`TL-1`、`PA-6`、`GO-3`、`EG-7`），`name` 为节点名（如「沉默众生」「来信」）。
- `corpus/text_data.json` 的 `zh_CN`：**2237 个数字 key**（对上 story_data）＋**5784 个路径 key**（由 `tools/update-corpus.mjs` 从 Kengxxiao 剧情 txt 合并，如 `obt/main/level_main_17-04_beg`、`activities/act55side/level/act55side_04_a`、`activities/act55side/guide/guide_act55side_newspaper`）。路径 key 无 code/name，检索时直接搜 key。
- 活动名取 `corpus/ArknightsGameData-master/zh_CN/gamedata/excel/activity_table.json`（本地与 GitHub 同源）。
- **注意：文件名尾部编号 ≠ 剧情节点编号**。例 `level_main_10-15_beg` 的 `code` 是 `10-17`（坚城高墙）；引用节点号一律以 `story_data.code` 为准。
- 检索：`node tools/corpus-search.mjs 关键词`，或按 id 前缀取整段文本。
- 时间锚以 PRTS《泰拉年表》为准（见第四节 section 号）；章节内不写日期的，本文只标「章内无显式日期」。

---

## 一、乌萨斯 1096–1102

| 时间 | 章节 / SS | corpus key | 外部原文 | 能佐证的设定点 / 对应 src |
|---|---|---|---|---|
| 1096.12.23–1097.1 | **第八章 怒号光明**（切城/龙门，28 文件＋ST 6） | `obt/main/level_main_08-01_beg` … `08-17_end`；`level_st_08-01`…`08-06`（END8-1 尾声） | PRTS 剧情一览 https://prts.wiki/w/剧情一览 （「怒号光明」在 PRTS 重定向到「感谢庆典2020」） | 切城天灾/整合运动攻城；塔露拉与黑蛇；爱国者之死；**塔露拉被罗德岛俘**（END8-1「这艘羁押着塔露拉的罗德岛」）。对应 `chernobog`、`chernobog_civil`、`reunion_join/recruit/chernobog/longmen/patriot/black_snake` |
| 1096.12.23 起 | **乌萨斯的孩子们**（SV，7 文件） | `activities/act10d5/level_act10d5_st01`…`st07` | PRTS https://prts.wiki/w/乌萨斯的孩子们 | 切尔诺伯格**彼得海姆中学**（SV-ST3「在梦中相遇」；SV-ST7「在春天之前」）；自治团/凛冬/真理/早露前史。对应 `ursus_peterheim` 的年份/地点校正 |
| 1096–1097 | **生于黑夜**（DM，13 文件） | `activities/act9d0/level_act9d0_*`（DM-ST-1…DM-8、DM-ST-2） | PRTS https://prts.wiki/w/生于黑夜 | 整合运动早期（霜星/爱国者/塔露拉）与切城前史；补 `reunion_camp/oath_early` 背景 |
| 1097 | **战地秘闻**（SW，7 文件） | `activities/act4d0/level_act4d0_st01`…`st07` | PRTS https://prts.wiki/w/战地秘闻 | 切城—龙门之间：赫拉格与爱国者再会、凯尔希与乌萨斯使者交涉（SW-ST1/SW-ST7，见 PRTS 1097 节）；对应 `ursus_border_*`/军人线背景 |
| 1098（塔露拉/九离开乌萨斯前后） | **我们明日见**（SE，6 文件） | `activities/act18mini/level_act18mini_st01`…`st06` | PRTS https://prts.wiki/w/我们明日见 | SE-ST2「到乌萨斯去」塔露拉「我会回到乌萨斯……面对真正属于我的审判」；SE-ST4/ST6 = 1098.10 萨卡兹撤军与《生命脊椎》。对应 `reunion_return`、`sarkaz_retreat` |
| 1099 秋 | **第十六章附属 16-1 / 16-13**（圣愚受审） | `obt/main/level_st_16-01`（16-1「庸人的救济」，头标「乌萨斯帝国议会 1099年秋」）；`level_main_16-13_beg` | PRTS 泰拉年表 1099 节（圣愚「迦弗里伊尔」受审烧死，引 16-1/16-13）；https://prts.wiki/w/泰拉年表 | 旧圣愚之死/圣愚之力；补 `blade_*`、`ursus_yurodstvo`、`ursus_saint_enters` 背景 |
| 1101.7–10 | **第十六章 反常光谱**（19 文件＋ST 2＋EG-7…10） | `level_main_16-01_beg`…`16-18_end`；`level_st_16-01`（16-1）、`level_st_16-02`（16-19）；`level_spst_16-01`（EG-7 来信）、`-02`（EG-8 往事）、`-03`（EG-9 归乡）、`-04`（EG-10 无前） | PRTS https://prts.wiki/w/反常光谱 ；EG 页：https://prts.wiki/w/EG-7_来信 、/EG-8_往事 、/EG-9_归乡 、/EG-10_无前 | 远北中心矿区矿脉枯竭、矿工出逃、内卫之死、圣愚、Raidian 小队、第四集团军陈兵圣骏堡（PRTS 1101 年 10 月）。对应 `north_mine`、`miner_camp`、`miner_*`、`ursus_mine_1101`、`ursus_north_mine`、`hilda_join`（EG-10 希尔达在远北边界） |
| 1101.10 | 同上（矿工线） | `level_main_16-03_beg`（雷尔金/拆芯片）、`16-07_beg`（矿脉真相）、`16-10_beg`、`16-14_beg`（去乌卡边境农庄） | PRTS 1101 年 10 月节 | 雷尔金、矿工出逃方向、霍里放火；对应 `miner_uprising/relkin_rumor/miner_march/miner_last` |
| 1101.12.24 | **人们，我们**（PA，18 文件；冬季舞会→卡托加事件，1101.12.24–1102.1.3） | `activities/act51side/level_act51side_st01`（PA-ST-1 群氓）、`level_act51side_01_beg`…`08_end`、`st02` | PRTS https://prts.wiki/w/人们，我们 ；泰拉年表 1101 年 12 月 24–31 日节 | 圣骏堡冬季舞会、皇帝失踪被送卡托加、学生联合大会/索尼娅/无缚者同盟/巴普洛维奇/16 勇士；对应 `katorga`、`student_dance`、`student_katorga`、`place_capital_*`、`ursus_katorga_wall` |
| 1101.12 | EG-9「归乡」 | `obt/main/level_spst_16-03` | PRTS https://prts.wiki/w/EG-9_归乡 | 圣骏堡急电停火、第二师/军需官、拱卫圣骏堡的说辞；PRTS 1101.12 节「卡西安号哗变」条目引 EG-9 与 17-9。对应军人线 `army_*`、`blade_1102` 前史 |
| 1102.1.20–23 | **第十七章 相变临界**（18 文件＋ST 4＋EG-11） | `level_main_17-01_beg`…`17-17_end`；`level_st_17-01`（17-1 大地的呼吸）、`st_17-02`（17-19 面向旷野呼号）、`st_17-03`（17-20 罪与罚的先声）、`st_17-04`（17-21 在暗夜中燃烧）；`level_spst_17-01`（EG-11 时间之后）；`level_main_tr28_end`（TR-28 无权责问） | PRTS https://prts.wiki/w/相变临界 ；EG-11 https://prts.wiki/w/EG-11_时间之后 ；泰拉年表 1102 年 1 月 20–23 日节 | 泽尔格勒接驳区（1.20 12:08）、集体住宅（17:40）、主城区夜（1.21 01:25）、地下层会面（1.22 01:46）、炮轰与撤离（1.22 14:45–16:49）、冬法通过（1.23 10:00）。对应 `zerograd_joint`、`zerograd`、`zerograd_taint`、`tulin_camp`、`soldier_zerograd`、`army_zerograd_1102`、`zerograd_truth/offer/reckoning` |
| 1102.2–4 | **《时间啊，向前！》**（TL，25 文件＋ST 4） | `activities/act55side/level_act55side_st01`（TL-ST-1 复生的奇迹）、`level_act55side_01_beg`…`10_end`、`st02`…`st04`；另有 path key `activities/act55side/guide/guide_act55side_newspaper`、`activities/act55side/level/act55side_04_a` 等分支文本 | PRTS https://prts.wiki/w/时间啊，向前！ （**泰拉年表 1102 节尚未收录本活动**，只用正文；事件时间按正文+项目 timeline.ts 1102.2/1102.4） | 乌卡边境农庄被捣毁、九被围、塔露拉回援；圣骏堡城门开/圣愚（纳斯塔霞）/沃尔金娜公爵；卡托加区拆除；皇宫/帝国终结；新乌萨斯成立（TL-ST-4）。对应 `forward`、`time_forward`、`chain_ursus_coup`、`ursus_saint_enters`、`ursus_capital_falls`、`new_ursus_1102/settle/purge`、`reunion_merged_force/exodus` |
| 1102（农庄线） | EG-7「来信」＋16 章＋TL-1/2 | `level_spst_16-01`；`level_main_16-03_beg/16-10_beg/16-14_beg`；`level_act55side_01_beg/01_end/02_beg/02_end`；`level_st_17-04` | PRTS https://prts.wiki/w/EG-7_来信 | 乌卡边境荒地农庄（整合运动据点）；远北矿工来投；农庄被集团军炮击/捣毁；九与幸存者被围西边山林。对应 `reunion_merge/merged_force`、`hilda_*` |
| 1098–1111?（内卫计划/旧军背景） | **遗尘漫步**（WD，14 文件） | `activities/act18d0/level_act18d0_*`（WD-1…WD-8、WD-ST-2） | PRTS https://prts.wiki/w/遗尘漫步 | 乌萨斯内卫计划/温迪戈与战争术师/旧帝国军队（PRTS 00–70 年代节引 WD-8）；年代跨度大，逐条核年代请回原文头标。对应 `blade_select/trial/drill/shadow/watch/ledger` 背景 |
| 1103 | —（**未找到**） | — | PRTS 泰拉年表 1103 节仅「行箸/回家」干员密录 | 语料无 1103 乌萨斯主线；项目 1103 内容属外推，审校时勿当史实 |

---

## 二、维多利亚 1097–1099

| 时间 | 章节 / SS | corpus key | 外部原文 | 能佐证的设定点 / 对应 src |
|---|---|---|---|---|
| 1097.9 | **第九章 风暴瞭望**（小丘郡事件） | `obt/main/level_main_09-01_beg`…`09-17_end`（16 文件）；`level_st_09-01`…`09-04` | PRTS https://prts.wiki/w/风暴瞭望 ；泰拉年表 1097 节（小丘郡事件＝第九章，脏弹炮轰塔拉社区/Outcast/号角被俘/风笛带出情报） | 小丘郡事件（驻军炮轰塔拉街区、官方称「演习事故」）；深池登场。对应 `small_hill`、`small_hill_siege`、`tara_rise` 前史 |
| 1097.11.16–27 | **阴云火花**（TB，6 文件；卡拉顿/感染者社区） | `activities/act10mini/level_act10mini_st01`（TB-ST1 或许有时）…`st06`（TB-ST6 叮咚作响） | PRTS https://prts.wiki/w/阴云火花 ；泰拉年表 1097 节（1097.11.16–27） | 卡拉顿城、感染者社区、夏栎的店与议会/感染者政策的前线视角；`level_main_12-12_beg`（12-14 捂住耳朵）亦提及卡拉顿。对应 `karatown`（1097.11） |
| 1098 | **第十章 破碎日冕**（伦蒂尼姆入城） | `level_main_10-01_beg`…`10-15_end`（文件号；24 文件，节点至 10-17「坚城高墙」）；`level_st_10-01`…`10-04` | PRTS https://prts.wiki/w/破碎日冕 ；泰拉年表 1098 节 | 罗德岛抵达伦蒂尼姆远郊、自救军、城防副炮控制中枢（10-17）。对应 `londinium`、`londinium_selfsave` 前段 |
| 1098 | **第十一章 淬火尘霾**（伦蒂尼姆/诺伯特区） | `level_main_11-01_beg`…`11-17_end`（24 文件）；`level_st_11-01`…`11-03` | PRTS https://prts.wiki/w/淬火尘霾 | 军工厂交接/费斯特入自救军（11-3）、特雷西斯现身/凯尔希挡刀（11-17）。对应 `londinium_selfsave`、`londinium_final` |
| 1098 | **第十二章 惊霆无声**（诺伯特区分离/飞空艇） | `level_main_12-01_beg`…`12-18_end`（24 文件）；`level_st_12-01`…`12-03` | PRTS https://prts.wiki/w/惊霆无声 | 诺伯特区被分离、开斯特/威灵顿/温德米尔争飞空艇；雷德等整合运动成员抵达。对应 `londinium`、`londinium_final`、`reunion_londinium_camp` |
| 1098 | **第十三章 恶兆湍流**（温德米尔之死/生命脊椎） | `level_main_13-01_beg`…`13-19_end`（文件号；24 文件，节点至 13-23）；`level_st_13-01`…`13-03` | PRTS https://prts.wiki/w/恶兆湍流 ；泰拉年表 1098 节（温德米尔被王庭斩首） | 温德米尔公爵之死、典范军重组、生命脊椎、血魔大君。对应 `londinium_final`、`sarkaz_court`、`sarkaz_retreat` 前段 |
| 1098.10 | **第十四章 慈悲灯塔**（塔拉独立/内化宇宙） | `level_main_14-01_beg`…`14-20_end`（文件号；37 文件，节点至 14-23）；`level_st_14-01`…`14-03`（14-23 良夜将死） | PRTS https://prts.wiki/w/慈悲灯塔 ；泰拉年表 1098 节 | 威灵顿宣布塔拉独立、飞空艇/死魂灵、特蕾西娅解放众魂。对应 `tara_rise`、`londinium_final` |
| 1098.9.25–12.26 | **追迹日落以西**（GO，19 文件；战后伦蒂尼姆/议会/诺伯特区） | `activities/act37side/level_act37side_st01`（GO-ST-1 历史的航向）…`GO-9`、`GO-ST-2`（童话的结局，诺伯特区街道 1098.12.26） | PRTS https://prts.wiki/w/追迹日落以西 | 新议会（维娜议长）、诺伯特区重建、感染者帮扶/临时法案、王冠由议会保管；对应 `londinium`、`londinium_final` 后日谈与维多利亚政治线 |
| 1098.10 | **我们明日见**（SE-ST4/ST6） | `activities/act18mini/level_act18mini_st04`（河畔航船，含 1098.10 伦蒂尼姆）、`st06`（未明启示，1098.10 萨卡兹大撤军） | PRTS https://prts.wiki/w/我们明日见 ；泰拉年表 1098 节 | 萨卡兹大撤军（生命脊椎/骸骨运人）；维什戴尔/阿米娅。对应 `sarkaz_retreat` |
| 1098 | **照我以火**（FC，18 文件；深池/塔拉） | `activities/act22side/level_act22side_st01`…`FC-8`、`FC-ST-1`（荒地钟声，含 1090/1098 两段）、`FC-ST-2`、`FC-ST-3` | PRTS https://prts.wiki/w/照我以火 ；泰拉年表 1098 节（苇草/爱布拉娜/加斯特里尔） | 塔拉/深池：古塔拉王城、爱布拉娜演说、深池入伦蒂尼姆。对应 `tara_rise`、`deep_pool_camp`、`tara_home` 前史 |
| 1098.11（PRTS 系于 1098 夏末节前守灵夜） | **挽歌燃烧殆尽**（EA，19 文件；纳斯尔纱/还火） | `activities/act41side/level_act41side_st01`…`EA-8`、`EA-ST-1`…`st03` | PRTS https://prts.wiki/w/挽歌燃烧殆尽 ；泰拉年表 1098 节（纳斯尔纱政变/拉芙希妮取代爱布拉娜） | 纳斯尔纱（塔拉之心/红龙巢穴）、还火仪式、拉芙希妮 vs 爱布拉娜。对应 `tara_home`、`tara_rise` 终段、`deep_pool_camp` |
| 1099.8? | 纳「还火/双红龙」在项目 timeline.ts 另有 1099.8 条目 | 语料未定位到独立的 1099.8 场景；最接近为 `act41side`（EA）与 `level_main_15-02_beg`（15-3「所谓奇迹」提及纳斯尔纱） | — | 审校若用「1099.8 还火仪式」需先回原文核；**暂标待核** |
| 1099 | **议会 / 感染者登记** | **未找到**（PRTS 泰拉年表 1099 节只有乌萨斯圣愚受审；语料中「感染者登记」仅见 `level_act51side_07_beg`（乌萨斯收治中心）与 `level_main_13-14_end`/`14-02_end`（伦蒂尼姆登记/登记感染者政策讨论） | — | 若指维多利亚新议会与感染者政策：用 1098.12 的 `act37side`（GO）＋`level_main_14-02_end`；若指独立 1099 场景，**未找到** |
| 1098.10–1101 | **第十五章 离解复合**（希尔达/凯尔希；含 1098.10 闪回） | `level_main_15-01_beg`…`15-18_end`（22 文件）；`level_st_15-01`（15-1 过去与现在的终点）、`st_15-02`（15-16）、`st_15-03`（15-21 大地与一隅的归宿） | PRTS https://prts.wiki/w/离解复合 ；泰拉年表 1098 节（希尔达在荣光号残骸/内化宇宙）、1101 年 6 月节（PRTS 异常/凯尔希） | 1098.10 希尔达之死与普瑞赛斯保存；1101 夏希尔达回到泰拉并获得消除痛苦之力（15-21）。对应 `hilda_join` 及其后全部 `hilda_*` 线 |

---

## 三、缺口与「未找到」清单

1. **第十八章**：corpus `story_data` 无 `level_main_18-*`；PRTS 无「第十八章」页面；本地 Kengxxiao 剧情目录也无 `level_main_18`。→ 主线收录止于第十七章。
2. **1099 维多利亚「议会/感染者登记」**：PRTS 1099 节仅乌萨斯圣愚条目；语料无对应独立条目。最近的是 1098.12 `act37side`（GO 议会线）与 1098 `level_main_14-02_end`（登记感染者政策）。→ **未找到**。
3. **《乌萨斯近况报告》**：PRTS 泰拉记事（https://prts.wiki/w/泰拉记事 ）在 1101.11 条目引用「泰拉记事#反常光谱」；corpus 无同名条目。可用 16-16 的全域广播/16-18 的报纸口吻代替，但**不是同一条目**。
4. **泰拉年表 1102.2–4 的乌萨斯条目**：我抓到的 PRTS 年表 1102 节止于 1.23（冬法通过），**未收录《时间啊，向前！》**。TL 的时间线以 `act55side` 正文与项目 `timeline.ts`（1102.2 城门开 / 1102.4 新乌萨斯）为准。
5. **1103 乌萨斯/维多利亚**：PRTS 1103 节只有「行箸/回家」干员密录；corpus 亦无主线。项目 1103 内容为外推。
6. **EG-6「慈悲遗愿」**：`obt/main/level_spst_14-01`，内容是特蕾西娅/内化宇宙（维多利亚后续），与乌萨斯 1097–1103 主线无直接关系，列此备查。
7. **部分章节内无显式日期**：`level_main_09/10/11/12/13/14` 的正文头标多数无「年月日」（只有地点）；这些时间点全部取自 PRTS 泰拉年表，引用时请写「PRTS 年表」而非「章内原文」。

---

## 四、外部来源与复用路径（已联网验证，2026-11-28）

### GitHub

| 项目 | 地址 | 默认分支 | 可复用路径 | 说明 |
|---|---|---|---|---|
| ArknightsSearch 资源仓（本地 `corpus/*.json` 的来源） | https://github.com/ArknightsSearch/ArknightsSearch-resource | `main` | `data/story/text_data.json`、`story_data.json`、`zone_index.json`、`zone_name.json`、`char_name2story.json`；raw 前缀 `https://raw.githubusercontent.com/ArknightsSearch/ArknightsSearch-resource/main/data/story/` | 本地 `tools/fetch-corpus.ps1` 即从此下载；`story_data` 提供 id/code/name |
| Kengxxiao 游戏数据仓 | https://github.com/Kengxxiao/ArknightsGameData | `master` | `zh_CN/gamedata/story/`（`obt/main`、`obt/memory`、`activities/<act>/…`）；`zh_CN/gamedata/excel/activity_table.json`、`story_review_table.json` | 本地快照：`corpus/ArknightsGameData-master/`；`tools/update-corpus.mjs` 把 txt 并进 `text_data.json` 的路径 key（新活动/分支文本比 ArknightsSearch 更新） |
| arknights-toolbox | https://github.com/arkntools/arknights-toolbox （站点 https://arkntools.app） | `master` | — | **是干员/公开招募/养成工具，不含剧情文本**；可查活动名/开放时间，不能当原文源 |

### PRTS

- 泰拉年表：https://prts.wiki/w/泰拉年表 （API 取 section：5 = 00–70 年代、7 = 1096、8 = 1097、9 = 1098、10 = 1099、13 = 1100、14 = 1101、15 = 1102、16 = 1103。示例：`https://prts.wiki/api.php?action=parse&page=泰拉年表&prop=wikitext&section=15&format=json&formatversion=2`）
- 剧情一览：https://prts.wiki/w/剧情一览 ；情报处理室：https://prts.wiki/w/情报处理室
- 章节页：怒号光明（重定向）／风暴瞭望／破碎日冕／淬火尘霾／惊霆无声／恶兆湍流／慈悲灯塔／离解复合／反常光谱／相变临界（均写作 `https://prts.wiki/w/<章节名>`）
- SS 页：生于黑夜、战地秘闻、乌萨斯的孩子们、遗尘漫步、人们，我们、时间啊，向前！、追迹日落以西、照我以火、挽歌燃烧殆尽、我们明日见（同上 `/w/<名>`）
- EG 页：`https://prts.wiki/w/EG-1_燃烧的片段1` … `/EG-5_燃烧的片段5`、`/EG-6_慈悲遗愿`、`/EG-7_来信`、`/EG-8_往事`、`/EG-9_归乡`、`/EG-10_无前`、`/EG-11_时间之后`

### 本地可复用命令/路径

- `pwsh -File tools/fetch-corpus.ps1`（重建 corpus）；`node tools/update-corpus.mjs`（把 Kengxxiao 新 txt 并进 text_data，注意会先备份 `text_data.json.bak`）
- `node tools/corpus-search.mjs <关键词...>`；按 id 前缀取整段：读 `story_data.json` 找数字 key → `text_data.zh_CN[key]`
- `corpus/ArknightsGameData-master/zh_CN/gamedata/excel/activity_table.json`（活动名）、`story_review_table.json`（剧情代号）`

---

## 五、src 事件/战役 ↔ 章节速查

| src | 应引章节/SS |
|---|---|
| `chernobog`、`chernobog_civil`、`reunion_join/recruit/selfhelp/camp/chernobog/longmen/patriot/black_snake` | 第八章（main 08/ST 08）、生于黑夜、乌萨斯的孩子们 |
| `reunion_collapse/rescue/return/positions/what_you_saw` | 第八章 END8-1、PRTS 1097/1098、我们明日见 SE-ST2、第十章/第十五章（九/塔露拉） |
| `reunion_merge/merged_force/exodus` | 第十七章（17-11/17-12）、ST-17-04、act55side TL-1/2、EG-7 |
| `north_mine`、`miner_camp`、`miner_*`、`ursus_mine_1101` | 第十六章（16-01…16-18）、ST-16-01、EG-8 往事、PRTS 1101.10 |
| `katorga`、`student_dance`、`student_katorga`、`place_capital_*`、`ursus_katorga_wall` | 人们，我们（PA-1…PA-8、PA-ST-1/2）、PRTS 1101.12.24–1102.1.3 |
| `zerograd_joint`、`zerograd`、`zerograd_taint`、`tulin_camp`、`soldier_zerograd`、`army_zerograd_1102`、`zerograd_*` | 第十七章（main 17/ST 17）、EG-11 |
| `forward`、`time_forward`、`chain_ursus_coup`、`ursus_saint_enters`、`ursus_capital_falls`、`new_ursus_*` | act55side（TL-ST-1…TL-10、TL-ST-1…4）、项目 timeline.ts 1102.2/4 |
| `hilda_*` | 第十五章（15-1/15-3/15-21）＋第十七章（17-01/02/05/06/07/15）＋act55side（TL-1/TL-9/ST-4） |
| `blade_*`、`ursus_emperor_blade` | 第八章（皇帝的利刃）、ST-16-01（内卫计划/圣愚）、遗尘漫步（WD） |
| `small_hill`、`small_hill_siege` | 第九章 风暴瞭望（1097.9 小丘郡） |
| `karatown` | 阴云火花（TB，1097.11 卡拉顿） |
| `londinium`、`londinium_selfsave`、`londinium_final`、`sarkaz_court`、`sarkaz_retreat` | 第十–十四章（main 10–14/ST 10–14）、追迹日落以西（GO）、我们明日见（SE-ST4/6） |
| `tara_rise`、`deep_pool_camp`、`tara_home` | 照我以火（FC）、挽歌燃烧殆尽（EA）、第十四章/第十五章、我们明日见 SE-ST1 |

---

## 六、核对状态与限制

- 本索引的「章节—语料 key」对应关系来自 `story_data.json` 的 id/code/name，可直接复核。
- 时间点：能落到语料头标（如「1102年1月20日 12:08」）的已注明；其余取自 PRTS 泰拉年表，已注明 section。
- 未联网复核到原文的条目标了「未找到/待核」，不替代原文。
- EG-7/8/9/10 的 PRTS 页面标题是「EG-7 来信」这种带编号形式，链接时保留编号。
