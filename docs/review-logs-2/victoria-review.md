# 维多利亚·第二轮人生/战役审阅（victoria-audit）

- 样本：`docs/review-logs-2/life-vic-*.json` 9 份（worker/soldier/student/scholar/noble/merchant/infected/deep/selfsave/tara=10 份，见下）；`campaigns/*.json` 中维多利亚专项 15 份。
- 版本对齐：样本导出 2026-11-28 04:32:26；相关 src 数据最新 04:29:02（事件/战役均早于导出）→ 条目对应**当前代码**，可复现。
- 依据优先级：corpus/text_data.json 原文 > PRTS 泰拉年表 > 项目内代码/数据；文末列引用键。
- 样本注意：定向样本在接续点预置状态；campaigns 专项「直接进入战役，不含入口事件」，地点/职业由构造给定——凡属“入口事件链”造成的地点错位单独标注。
- 覆盖：10 份 life 全部逐条还原轨迹；campaign 15 场逐阶段核对。未进专项样本的维多利亚战役：`reunion_londinium_camp`、`small_hill_deep`、`tara_coup`（前两场在 life 样本中出现，tara_coup 在 life-vic-deep 中出现）。

## P0

### P0-1 特殊职业锁吞掉转职：学生加入深池“无效”
- 文件/行：`life-vic-student-1098.json` 1098.12 及之后全程；源码 `src/data/events/victoria/tara.ts:53`、`src/engine/state.ts:95,300-310`。
- 问题原文：选择「去，加入他们」→结果「你去了。林子里点着火……」；但**没有**「转行」milestone，1099.1 仍是学生，直到 1104 结局 `career=学生`。
- 依据：`state.ts` 的 `SPECIAL_CAREERS` 含「学生」；`setCareer()` 在“当前为特殊职业”时直接 return（必须先 `leaveCareer()`）；该选项只调 `setCareer('深池',0)`。
- 根因：**状态机**。同类缺 `leaveCareer()` 的 join 选项至少还有 `src/data/events/multi.ts:146`、`src/data/events/ursus/infected.ts:13`、`ursus/reunion.ts:13,26,37`——学生/自救军/王庭军等特殊职业加入整合运动/深池都会静默失败。

### P0-2 兜底职业不看地点与门槛：伦蒂尼姆的农人、无体魄的矿工、无学识的学者
- 文件/行：`life-vic-soldier-1097.json` 1101.6；`life-vic-scholar-1098.json` 1099.8；`life-vic-infected-1098.json` 1099.3；源码 `src/data/events/generic.ts:656-671`。
- 问题原文：soldier 1101.6「你转行了：流民 → 农人」，此后 place=伦蒂尼姆（结局也在伦蒂尼姆）；scholar 1099.8「转行了：流民 → 矿工」（其体魄不满足矿工 vit>=40 的 gate）；infected 1099.3「去旁听生」→ 学者（学识不满足学者 know>=50 的 gate）。
- 依据：`no_career_fallback` 从 `COUNTRIES[country].careers` 随机取职业，直接 `setCareer`，**不检查** `LOCAL_CAREERS` 的 `gate/places`，也不搬家；维多利亚农人 places=`['小丘郡','乡下','无名村庄']`，不含伦蒂尼姆（因此出现“首都农人”）；矿工/学者则缺少属性门槛。
- 根因：**数据缺口 + 状态机**。建议：职业池改用 `LOCAL_CAREERS`，按 places 迁移 place，并按 gate 过滤。

## P1

### P1-1 选「去城防军新名册上找自己的名字」，状态却清成流民
- 文件/行：`campaigns/londinium_joint.json` 末 pick；`life-vic-scholar-1098.json` 1098.10、`life-vic-worker-1097.json` 1098.10；源码 `campaigns/victoria.ts:560`。
- 问题原文：「▸ 去城防军新名册上找自己的名字」→「你的名字在第二页……」；`final.career=流民`，后续军队身份消失。
- 依据：代码该选项直接 `leaveCareer(); setCareer('流民',0)`；选项文案与结果叙述都指向“留在城防军”。
- 根因：**战役结局状态机/文案**。建议：要么改文案为“销号/退伍”，要么保留军人职业。

### P1-2 tara_home 战役全程在纳斯尔纱，人物地点却留在小丘郡
- 文件/行：`campaigns/tara_home.json` meta/final place=小丘郡；`life-vic-*` 中无此战役；源码 `src/data/events/victoria/tara.ts:59-68`、`campaigns/tara.ts:140-180`。
- 问题原文：入口事件 `tara_return` 选「回塔拉去」只设 `s.place='小丘郡'` 后 `startCampaign('tara_home')`；战役文本全在纳斯尔纱（红龙雕像、还火仪式、两条红龙），无 place 切换。
- 依据：纳斯尔纱=塔拉首府（`activities/act18mini/level_act18mini_st01`「塔拉的首府纳斯尔纱」）；EA 还火仪式在纳斯尔纱。
- 根因：**战役入口/地点状态机**。建议入口或战役第一阶段设 `s.place='纳斯尔纱'`，结束后按选择回小丘郡。

### P1-3 小丘郡战役：已选「翻墙出城」，下一阶段仍在城里“修房子”
- 文件/行：`campaigns/small_hill.json` 第3→4 pick；源码 `campaigns/victoria.ts:47,51-56`。
- 问题原文：第3阶段「▸ 翻墙出城」→「你从西边的矮墙翻出去」；第4阶段仍出「留下来清点/带人先修能住的房子」，样本选后者，结果「你们先修了两间」，`final.place=乡下`。
- 依据：阶段3已把 place 改为乡下，阶段4选项没有按 place 过滤/回城。
- 根因：**战役阶段/地点状态机**。

### P1-4 萨卡兹大撤军后，王庭军“回伦蒂尼姆”仍保留王庭军身份
- 文件/行：`campaigns/sarkaz_retreat.json` 末 pick；源码 `campaigns/other.ts:104-108`（只改 place）。
- 问题原文：「▸ 回伦蒂尼姆」→「你往回走。城里还有没走的人。」；`final.career=王庭军 @伦蒂尼姆`（1098.10）。
- 依据：GO-1「1098年10月8日…萨卡兹的队伍离开了」；撤离后伦蒂尼姆归维多利亚，王庭军不可能留城且身份不变。
- 根因：**状态机/角色视角**。建议回城选项改为流民/被俘/隐藏身份并 `leaveCareer`。

### P1-5 1099.8 仍播「铁公爵没表态、深池的人过路」——塔拉已独立、深池已解散
- 文件/行：`life-vic-tara-1098.json` 1099.8；源码 `src/data/events/victoria/dukes.ts:68-70`。
- 问题原文：「铁公爵还是没表态。你们守在领界上，看着深池的人在旁边的路上过……」
- 依据：PRTS 1098 年 9 月「威灵顿公爵借战争宣告塔拉独立」；PRTS 1098 年 11 月「深池完成目标解散」；项目自身 `deep_pool_after` 亦写「深池散了」。
- 根因：**事件池/战役时间**。建议窗口收紧到 `1098.1–1098.9`，或改为战后老兵视角新文案。

### P1-6 1098 年 11 月还在播“伦蒂尼姆被围了”的即时战报
- 文件/行：`life-vic-scholar-1098.json` 1098.11；源码 `src/data/events/victoria/misc.ts:161-163`。
- 问题原文：「战事传到了这边……伦蒂尼姆被围了，小丘郡出了事，卡拉顿的厂子停了。」
- 依据：PRTS 1098 年 10 月 2 日「伦蒂尼姆战争结束」、10 月 8 日萨卡兹撤军（GO-1）；该事件 cond 仅 `1097–1098` 无月份。
- 根因：**事件池/文案**。建议加 `month<=10` 或按月份拆成“战报/战后消息”。

### P1-7 parliament_vote 阶段顺序与原文日期倒置
- 文件/行：`campaigns/parliament_vote.json` 阶段2→4；源码 `campaigns/victoria.ts:317-348`。
- 问题原文：阶段2「王冠在演说时被人拿走了」→阶段3「黛安被带上来…坚持按议会的判决办」→阶段4「晚饭宣言那天…废除君主制」。
- 依据：PRTS 1098 年 12 月：12 月 22 日「晚饭宣言」（王冠在演说时被窃）、12 月 24 日黛安被抓、12 月 26 日判处死刑；GO-6/GO-7/GO-9 同日。
- 根因：**战役时间**。建议顺序：晚饭宣言/王冠失窃 → 黛安被捕 → 宣判/废除君主制。

### P1-8 tara_rise（1098.9 塔拉独立）第3阶段复制 1097 小丘郡“驻军搜名单”
- 文件/行：`campaigns/tara_rise.json` 第3阶段；源码 `campaigns/tara.ts:39`。
- 问题原文：「驻军进了街区，说要搜人。名单上都是塔拉人的名字。有人开始往城外送孩子。」
- 依据：PRTS 1097 年秋季「小丘郡事件：鬼魂部队现身…驻军使用脏弹炮轰塔拉社区」；1098 年 9 月塔拉独立时小丘郡战事已过去一年。该段与 `campaigns/small_hill` 第1阶段同文。
- 根因：**战役时间/事件池**（旧文本复用）。

### P1-9 爱布拉娜结局三套口径互相矛盾
- 文件/行：所有 life 样本 1098.12 worldSelf；源码 `src/data/timeline.ts:95` vs `src/data/events/victoria/tara.ts:242`。
- 问题原文：世界线「爱布拉娜死了，拉芙希妮被守灵人和市民推举为新的领袖」；事件层 `deep_pool_after`「深池散了。有人说爱布拉娜走了，也有人说她在很远的地方」。
- 依据：EA-ST-3（`activities/act41side/level_act41side_st03`）「爱布拉娜带着死去的人离开，再也没有回来」——原文是离开/下落不明，不是已死。
- 根因：**文案/数据缺口**。建议世界线改成“离开纳斯尔纱，下落不明”，与事件层统一。

### P1-10 「商人」在 londinium_1099 开场即“坐在新议会的桌后”
- 文件/行：`campaigns/londinium_1099.json` meta 商人；源码 `campaigns/victoria.ts:731-735`、`src/data/perspective.ts:288`。
- 问题原文：opener「你坐在新议会的桌后。文件比人先到。」；职业为商人。
- 依据：`londinium_1099` 的 `perspOf` 把商人/学者与议员/文官一并归入 `council`；入口事件 `vic_1099_entry` 又允许全部职业进本战役。
- 根因：**角色视角/战役入口**。建议 `council` 只给议员/文官，商人/学者用旁听/顾问视角文案。

### P1-11 人在乡下也能参加新议会改选并“只在关键的一条上说话”
- 文件/行：`life-vic-noble-1098.json` 1099.3；源码 `src/data/events/victoria/after.ts:157-165`。
- 问题原文：「新议会的第一次改选在夏天……▸ 只在关键的一条上说话——你只说了药。说完，会场上安静了一会儿。」
- 依据：cond 只要求职业 `议员/文官/商人/学者`，无 place 限制；样本 place=乡下（1098.10 已回乡下），职业为文官。
- 根因：**事件池/角色视角**。建议加 `place==='伦蒂尼姆'`，或把文官/商人选项限制为“旁听/递话”。

### P1-12 “林奇的备用蒸汽甲胄”被一天修好、穿上决战——无原文依据的设定发明
- 文件/行：`campaigns/steam_armor.json` 全程；源码 `src/data/events/victoria/war.ts:155-161`、`campaigns/victoria.ts:580-620`。
- 问题原文：入口事件「老工匠说，这是查尔斯·林奇爵士的备用甲……议会把这副甲胄算作旧军产，一直封在这里」；战役中「老工匠把阀门拧开，蒸汽喷出来，甲胄站起来了」，玩家穿上它去大堂前、把林奇拖回来。
- 依据：11-2/11-16（`obt/main/level_main_11-02_end`、`11-14_end`）只写林奇是“陛下选中的最后一名蒸汽骑士、二十多年没有新的”，11-16 写「所有的蒸汽骑士都在这里」；原文没有任何“备用甲/可快速修复”的设定。入口 cond 也只要求“伦蒂尼姆+1098.10+16岁”，不要求工匠/骑士身份。
- 根因：**文案/角色视角**（原创设定 + 职业门槛缺失）。建议降级为“修零件/送甲胄”的支援视角，不穿甲参战；入口加职业限制。

### P1-13 萨卡兹撤军开场“天上没有飞空艇”与原文相反
- 文件/行：`campaigns/sarkaz_retreat.json` opener；源码 `src/data/perspective.ts:375`。
- 问题原文：「你在队伍里。天上没有飞空艇，只有风。」
- 依据：GO-1（`activities/act37side/level_act37side_01_beg`）「飞空艇的阴影落在肃杀且有序的队伍中，“生命脊椎”荡起的波纹撕开了城外废墟之上的阴云」。
- 根因：**文案**。

### P1-14 温德米尔战死时“她女儿还在伦蒂尼姆”
- 文件/行：`life-vic-tara-1098.json` 1098.7；源码 `src/data/events/victoria/dukes.ts:9`。
- 问题原文：「消息是从前线传回来的：温德米尔公爵战死了……她的女儿还在伦蒂尼姆，军队没了主帅。」
- 依据：13-2/13-3（`obt/main/level_main_13-02_beg` 等）戴菲恩与母亲同舰（「戴菲恩，你在看什么出神？」「没什么，妈妈」），母亲战死时女儿就在旗舰上；7 月时她尚在诺伯特区，8 月后此句不成立（事件窗 7–9 月）。
- 根因：**文案**。建议改为“女儿还在城里/行踪不明”或收窄月份。

### P1-15 深池解散后仍在招人
- 文件/行：`life-vic-student-1098.json` 1098.12；源码 `src/data/events/victoria/tara.ts:48-56`（cond `year<=1098`，无月份）。
- 问题原文：「有人带话给你……他们自称深池」→「去，加入他们」（1098.12，即 PRTS 记「深池完成目标解散」的 11 月之后）。
- 依据：PRTS 1098 年 11 月「深池完成目标解散，爱布拉娜清洗内部极端分子」；项目 `deep_pool_after` 亦写 1098.12「深池散了」。
- 根因：**事件池**。建议窗口到 `1098.11`。

### P1-16 军人在和平年份做民用散工、且以“商人/农人”身份收尾
- 文件/行：`life-vic-soldier-1097.json` 1100.3「去工地找活干」、1101.5 `career_transfer` 辞职、1101.6 变农人；源码 `events/victoria/misc.ts` 的 `vic_after_rebuild` 无职业限制。
- 问题原文：1100.3「▸ 去工地找活干——你在工地干了两个月」；此时 career=军人、army=温德米尔公爵领。
- 依据：温德米尔公爵 1098.8 已死；其军队在 14-7 已“退出这场战争”，但“服役军人长期以平民方式谋生且不转业”不合理；plus P0-2 的农人地点错误。
- 根因：**角色视角/事件池**。建议军人在和平期走“退伍/转业”事件链，或给军用视角专属选项。

### P1-17 明椒在撤军河边收尸——无原文依据
- 文件/行：`campaigns/sarkaz_retreat.json` 第4阶段；源码 `campaigns/other.ts:96`。
- 问题原文：「河边有人在收尸，是一个年轻的萨卡兹姑娘……旁边的人说：她叫明椒。」
- 依据：corpus 中明椒最后明确出场在伦蒂尼姆（11-9/13 章，与凯瑟琳/雇佣兵部队线），原文无“撤军途中河边收尸”情节；她随曼弗雷德部，撤军主力去向另有叙述。
- 根因：**文案/数据缺口**。建议改成无名萨卡兹姑娘，或删名。

### P1-18 学生/商人随阿勒黛进入诸王长眠之所
- 文件/行：`campaigns/royal_tomb.json` meta 学生；源码 `events/victoria/war.ts:47-55`（入口职业=学者/学生/文官/商人）。
- 问题原文：「阿勒黛把地图摊在桌上：诸王长眠之所就在城里，国剑也在下面。她说：要去，就趁现在。」→「跟着下去」。
- 依据：11-16/11-19 的墓道行动参与者为维娜、阿勒黛、达格达、摩根与自救军；原文没有向学生/商人开放的情节。
- 根因：**角色视角**（可解释为“随自救军行动”，但建议在文案中补一句身份说明）。

## P2

### P2-1 首都居民触发“大公的管事量地/挪界石”
- `life-vic-selfsave-1098.json` 1102.6（place=伦蒂尼姆）；源码 `events/victoria/misc.ts:48-50`：cond 只按 `settlement:['town','wild']`，伦蒂尼姆被算成 town。根因：**事件池/地点**。建议改为 `atPlace(['小丘郡','乡下','无名村庄','无名小镇','斯塔福德...'])`。

### P2-2 乡下触发“城里开始有人病倒”
- `life-vic-infected-1098.json` 1100.6（place=乡下）；源码 `events/generic.ts:421-423`（`plague` cond 仅 `danger>=3`）。根因：**文案/事件池**。建议按 settlement 分文本。

### P2-3 deep_pool_nasrsha 文案与地点状态不符
- `life-vic-deep-1098.json` 1098.11（place=小丘郡）；源码 `events/victoria/tara.ts:232`「你从伦蒂尼姆被叫了回去」。根因：**文案**。建议改成“你从塔拉各处被叫回去”。

### P2-4 “戴菲恩接过了那把剑”与同月世界线“接手公爵领和军队”两套说法
- 所有 life 1098.8（campaigns 第5阶段 vs worldSelf）；源码 `campaigns/victoria.ts:458` vs `timeline.ts` 1098.8 条目。依据：13-5 希勒称她为“温德米尔公爵爵位继承人”，14-1 提及“她的军队”；国剑诸王之息归维娜。根因：**文案**。建议统一为“接过爵位与军队”。

### P2-5 年末 worldSelf 倾倒：把年中事件一次性排在 1098.12
- 所有 life 1098.12 可见「公爵们的军队把伦蒂尼姆围住」「九带人进了伦蒂尼姆」「罗德岛的人进了伦蒂尼姆」等无月份条目，排在“十二月二十六日判决”之后；源码 `timeline.ts` 中 1098 无 m 的条目 + 月度 `logWorld`。根因：**数据缺口/呈现**。建议给年条目补月份或单独“年度回顾”标记。

### P2-6 auto 事件在样本 picks 中记为 `choice: undefined`
- `bad_debt` / `good_inheritance` / `good_contract`（`generic.ts:1163-1196`，`choices:[] + auto`）；样本 `life-vic-noble` 1102.3、`life-vic-tara` 1100.8、`life-vic-selfsave` 1100.6。不是玩法 bug，但会误导审阅/统计，建议导出器跳过 auto 事件或在 picks 里记 `auto`。根因：**数据缺口（导出）**。

### P2-7 灰礼帽入口允许“乡下/移动城市”，战役却全程在城内
- 源码 `events/victoria/war.ts:58-59` 的 `atPlace([...'乡下','无名小镇','某座移动城市'])`；campaign `ghost_hat` 文本「信要送到城外。城门口的盘查换了一批人」「城里的风向就变了」。根因：**战役入口/地点**。建议入口只留伦蒂尼姆及周边城市。

### P2-8 `londinium_1098` 无月份，1098 年任意月份都会“打起来了”
- 源码 `events/victoria/misc.ts:18-19`：cond `year===1098`，text「伦蒂尼姆那边打起来了」。1098.1–6 与 PRTS（7 月罗德岛入城、9 月银石崖）不符。根因：**事件池**。

### P2-9 商人 1098.7 感染缺少来源叙述
- `life-vic-merchant-1098.json` 1098.7：选「先把家里人送出城」后紧接 milestone「你开始咳嗽，手背上出现第一颗结晶」；若为月度随机感染，日志未给暴露来源，读者会误以为是该选项导致。根因：**日志/文案**（建议记录“在废墟/污染区暴露”）。

### P2-10 样本覆盖缺口
- 维多利亚 18 场战役中 3 场无专项样本：`reunion_londinium_camp`、`small_hill_deep`、`tara_coup`（后两场只在 life 轨迹中作为阶段出现）；`tara_coup` 是深池线关键战役，建议补专项样本。根因：**数据缺口**。

## 已核对通过（重点）

- **时间线**：小丘郡事件 1097.9（PRTS 1097 秋季；9-1/9-2 场景「中型移动城市，距离伦蒂尼姆不远不近，以农业与轻工业为支柱产业」）；卡拉顿 1097.11（`activities/act10mini/level_act10mini_st01`「1097年11月16日」）；伦蒂尼姆战役 1098.7–10.2（PRTS 7 月罗德岛入城、GO-8「1098年10月2日 战争结束日」）；银石崖 1098.9（PRTS「开斯特旗舰荣光号被击毁」）；塔拉独立 1098.9（PRTS/EA）；萨卡兹大撤军 1098.10（GO-1 10.8、SE-ST6「生命脊椎」）；纳斯尔纱政变/还火 1098.11（PRTS 推定；EA-8「夏末节前夜…还火仪式的中央」）；战后 1098.12（GO-1 12.8、GO-3 12.15、GO-6 12.22、GO-9 12.26）。
- **战役内容**：`small_hill_siege` 士兵视角（驻军近十年、深池巷战、演习事故）、`karatown`（夏栎店/换班/德鲁伊葬礼）、`londinium_joint` 公爵/城防军/自救军/深池/王庭五套视角、`royal_tomb`（阿勒黛/国剑/蒸汽甲胄）、`ghost_hat`（灰礼帽/开斯特）、`steam_knight`（林奇/食腐者之王/降旗）、`tara_home`（红龙雕像/守灵人/两条红龙/拉芙希妮）、`parliament_vote` 内容（王冠/黛安/晚饭宣言/废除君主制）均与原文一致——除上列条目指出的问题。
- **状态链**：`life-vic-worker` 深池→整合运动→战后返乡；`life-vic-deep` 深池→纳斯尔纱政变→商人→罗德岛干员；`life-vic-selfsave` 自救军→战后流民→伦蒂尼姆定居；感染/药荒/隔离/登记链（除 P0-2、P2-1/2）合理。
- **人物称谓**：温德米尔女公爵、戴菲恩、查尔斯·林奇（陛下选中的最后一名蒸汽骑士）、食腐者之王、开斯特/威灵顿/高多汀、阿勒黛·坎伯兰、梅杰/埃利西奥/黛安/铣痕、爱布拉娜/拉芙希妮/涅梅丝/库林均与 corpus 一致。

## 引用键

- corpus：`obt/main/level_main_09-01_beg`（小丘郡）、`obt/main/level_main_11-02_end`（林奇）、`obt/main/level_main_11-14_end`（「所有的蒸汽骑士都在这里」）、`obt/main/level_main_13-02_beg`（戴菲恩与母亲同舰）、`activities/act37side/level_act37side_01_beg`（GO-1 飞空艇/10.8 撤军）、`activities/act41side/level_act41side_08_end`（还火仪式）、`activities/act41side/level_act41side_st03`（爱布拉娜离开）、`activities/act18mini/level_act18mini_st06`（生命脊椎/10 月撤军）、`activities/act10mini/level_act10mini_st01`（卡拉顿 1097.11.16）。
- PRTS 泰拉年表：1097（市长被暗杀/特雷西斯控制伦蒂尼姆、秋季小丘郡事件）、1098（7 月罗德岛入城、7–9 月温德米尔被斩首、9 月银石崖/塔拉独立、10.2 决战结束、10.8 撤军、11 月深池解散与纳斯尔纱政变、12 月日记事）。
- 源码：`src/engine/state.ts`、`src/data/events/generic.ts`、`src/data/events/victoria/*.ts`、`src/data/campaigns/{victoria,tara,other}.ts`、`src/data/perspective.ts`、`src/data/timeline.ts`。
