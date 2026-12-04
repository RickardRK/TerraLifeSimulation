# 乌萨斯人生/战役样本审校报告（review-logs-2）

- 审校时间：2026-11-28
- 范围：docs/review-logs-2/life-ursus-*.json（14 份乌萨斯人生）+ campaigns/ 下乌萨斯战役样本（chernobog、zerograd*、chernobog_civil、tulin_camp、blade_camp、north_mine、bloodpeak、rebellion、peterheim、katorga_wall、uka_farm、capital_coup、hilda_march、coffin_lab、miner_camp、forward、new_ursus_order）
- 方法：逐份读 meta/final/trace/log；对疑点回查 src/engine、src/data 的 cond 与时间线，再用 corpus/text_data.json 的 act55side 原文核对 canon。只读审校，未改代码与日志。
- 引文约定：03_beg:39 = corpus/text_data.json 键 activities/act55side/level_act55side_03_beg 台词序号；log#59 = 该 JSON 的 log 数组下标。
- 结论：P0×2、P1×9、P2×8。集中在四处：① startCampaign 回写已写日志月份，造成选项与事件正文分属不同月份；② 士兵/学者预设地点与番号不匹配，边境与矿工事件缺地点条件；③ 后期事件窗口没有月份上限（tulin_after、tulin_zerograd、relkin_rumor）；④ 职业转换缺失或被静默吞掉。

# 一、P0（必须修）

## P0-1 战役入口月份改写：选项留在旧月、事件正文被搬到战役月
- 文件/行：life-ursus-noble-1101.json log#59（1101.10）「▸ 去卡托加」（事件 ursus_1101_trouble）→ log#60（1101.12）才是同一事件正文「这一年事情一桩接一桩……卡托加那边封了区」；camp_katorga 从 log#62（第1阶段）起全部记在 1101.12。life-ursus-worker-1101.json log#50（1101.11）「▸ 去卡托加」→ log#51（1101.12）正文；life-ursus-miner-strike-1101.json log#43（1101.04）「▸ 继续走」（miner_march）→ log#45（1101.10）正文「队伍沿着铁路往圣骏堡走……」，camp_miner_camp 全部 1101.10。
- 依据：src/engine/state.ts:371-397 的 startCampaign 只在同年把 s.month 改成战役月，并只回写最近一条 month 相同的 event 日志月份，不处理选项/结果，也不改 year，之后按 year*12+month 重排；战役定义 src/data/campaigns/ursus.ts:325-329（katorga=1101.12）、:474-479（miner_camp=1101.10）；入口事件时间窗过宽见 src/data/events/ursus/fall.ts:135-139、src/data/events/ursus/mine.ts:92-99。
- 为什么错：日志出现「10 月/4 月选了选项，正文记在 12 月/10 月」的断片；同一事件被拆成两个日期，年份顺序自相矛盾（详见 P1-1）。
- 建议：startCampaign 不再回写已写日志；入口时写一条「你动身/时间推进」并统一事件与选项时间戳；入口事件按 canon 月份收紧（katorga 1102.1、miner_march 1101.10）。
- 根因：状态机 / 战役时间。

## P0-2 士兵与学者：番号、驻地、任务三者错位
- 文件/行：life-ursus-soldier-7-1101（meta 第七集团军 @圣骏堡）log#39-41（1101.02）army_seventh_border「第七集团军守的这一段，对面不是军队，是整合运动……白天散在村子里」；life-ursus-soldier-1-1101（第一集团军 @圣骏堡）log#46-48（1101.08）ursus_border_patrol「巡逻队在雪线上发现了一串脚印，通向萨米那边」；life-ursus-scholar-1097（学者 @圣骏堡）log#32-35（1097.05）ursus_border_town「这边境小镇两边都管……」并选「去当兵」，log#62（1098.06）又触发边境巡逻；life-ursus-soldier-4-1101（第四集团军 @圣骏堡）1101.11 起在首都参与抓捕/火灾事件。
- 依据：canon 军队位置见 03_beg:1-27（第一、第二集团军滞留圣骏堡城外、女大公不许入城）、06_end:117-126（第二集团军与第四集团军站到一起、攻破圣骏堡大门，中央集团军几乎全军覆没）、03_beg:129 与 04_beg:14（圣骏堡防务是沃尔金娜公爵与首都卫戍军团）；项目设定 src/data/armies.ts:9-15（第一驻泽尔格勒一带、第四掌握远北矿区、第七边军）；事件缺地点条件见 src/data/events/ursus/army.ts:174-176、:254-255、src/data/events/ursus/society.ts:95-96、src/data/events/ursus/mine.ts:41-42。
- 为什么错：同一角色在首都驻防却执行边境/雪线/矿工任务，与 canon 集团军位置直接矛盾；三份 soldier 样本 meta 均为 place=圣骏堡且日志无换防/调令记录。
- 建议：预设状态按番号给驻地（第一→泽尔格勒一带、第四→远北矿区、第七→乌卡边境/边境），或补一条调令日志；给边境/矿工事件加 atPlace 条件。
- 根因：状态机 / 事件池。

# 二、P1（建议修）

## P1-1 卡托加战役日期与正文自相矛盾（1101.12 vs 「一月三日」/1102.1）
- life-ursus-noble-1101 log#78（1101.12）「（第5阶段）新的一年，一月三日……」、log#82（1101.12）「（第6阶段）一月三日天亮……」；life-ursus-worker-1101 log#69/#72 同样。战役定义 src/data/campaigns/ursus.ts:325-329（year 1101, month 12），阶段正文 :356/:364 写「新的一年，一月三日」，katorga_wall 样本 :744/:752 也写「一月三日」。
- canon 时间：src/data/timeline.ts:126-127（1102 年 1 月 卡托加事件/听证会）；日志 log#80-82（1102.01 worldSelf）也把卡托加事件放在 1102.1——玩家却先在 1101.12「经历」了它。
- 建议：战役改为 1102.1（或 12 月舞会作引子、1 月 3 日作为跨月第二段）；世界线刷新放到战役之后。
- 根因：战役时间 / 数据。

## P1-2 tulin_after 缺月份窗口，炮轰泽尔格勒被写成 3–12 月的「正在发生」
- 同一句「第一集团军炮轰泽尔格勒的时候，你们正在往外撤」出现在：miner-strike log#78（1102.03）、miner-1097 log#136（1102.05）、tulin-1102 log#53（1102.08）、soldier-1 log#97（1102.09）、border-1101 log#92（1102.10）、soldier-7 log#89（1102.12）、worker-1101 log#139（1102.10）。
- 依据：src/data/events/ursus/tulin.ts:20-27 的 cond 仅 year===1102 且地点列表，无月份；canon 泽尔格勒被轰是 1102.1（src/data/timeline.ts:128；日志 worldSelf 1102.01 也写「城被自己的军队轰了一遍」）。
- 建议：cond 加 month<=2，或文案改过去时以兼容延迟触发。
- 根因：事件池 / 战役时间。

## P1-3 tulin_zerograd 缺月份窗口，1102.10/11 还在「装成感染者混进泽尔格勒」
- life-ursus-tulin-1102 log#59（1102.11）、life-ursus-miner-strike-1101 log#88（1102.10）「你们装成感染者混进泽尔格勒……袖标是橙色的」。
- 依据：src/data/events/ursus/tulin.ts:9-17 的 cond 仅 year===1102 且未走联合战役入口；该场景对应 1102.1 泽尔格勒之围（timeline.ts:128-130；campaign zerograd 阶段文本「一月二十日」「一月二十二日」）。
- 建议：加 month<=2，或过 1102.2 后改为回忆/补记事件。
- 根因：事件池 / 战役时间。

## P1-4 relkin_rumor 在新乌萨斯成立后仍触发
- life-ursus-merchant-1098 log#126-128（1102.12）：矿上传话「远北那边有个叫雷尔金的，带着人往边境走」→「跟着去」→ final career=起义矿工、place=乌卡边境。life-ursus-soldier-4-1101 log#83-85（1102.07）同一事件同样结果。
- 依据：src/data/events/ursus/mine.ts:112-120 的 cond 为 year 1101–1102，无月份/无帝国已亡 flag；canon 矿工行军 1101.10（timeline.ts:122），帝国 1102.3 结束、新乌萨斯 1102.4（timeline.ts:136）。
- 建议：cond 收紧到 year===1102 && month<=2（或加 !s.has('new_ursus')），1102.4 后关闭雷尔金线。
- 根因：事件池 / 战役时间。

## P1-5 student_line 对非学生触发，职业写入被静默吞掉，学生后续事件仍触发
- life-ursus-tulin-1102 log#56-58（1102.09，career=图林追随者/贫民）触发 student_line「学校停了课，人没散……」，选「去，坐第一排」；log#59（1102.11）tulin_zerograd 仍以图林追随者触发；log#72（1103.02）又触发 student_aftermath2「运动散了之后，宿舍里安静得不像话……」。
- 依据：src/data/events/ursus/student.ts:29-36 cond 只排除军人与整合运动，「去，坐第一排」调用 s.setCareer('学生',0)；但 src/engine/state.ts:95 把「图林追随者」列为 SPECIAL_CAREERS，:298-299 规定特殊职业不能直接普通转职——setCareer 静默返回、没有转行日志，而 student_movement flag 已设置，student_aftermath2（student.ts:66-67）据此触发。
- 后果：日志里玩家一会儿是图林追随者（安置点/名单），一会儿是「宿舍里的学生」，状态与身份断裂。
- 建议：student_line cond 限制为 career==='学生' || !career（或允许时先 leaveCareer）；特殊职业被拒绝时明确写「你没有去成」；student_aftermath2 需同时要求 career==='学生' 或 flag 与 career 一致。
- 根因：状态机 / 角色视角 / 事件池。

## P1-6 ursus_miners_guerrilla 在圣骏堡触发
- life-ursus-infected-1101 log#37-40（1101.05，meta 流民 @圣骏堡）「矿上把人分成了两拨……留下的人把矿灯改成了信号灯」→ 转行游击队员。
- 依据：src/data/events/ursus/mine.ts:41-48 cond 只有国家/年份/职业，无地点；圣骏堡是首都，没有「矿上」。
- 建议：加 atPlace(['远北矿区','乌卡边境','新城','无名小镇','布列斯克'])。
- 根因：事件池 / 地点。

## P1-7 卡托加战役的角色视角越权：贵族文官/工人拿到学生运动文本
- life-ursus-noble-1101（meta 文官/贵族，30 岁）log#69（1101.12）「集会那天，礼堂里站了三十几个人。名单上写着谁负责印、谁负责传、谁喊第一句。你是第三个」，log#74「第二天，那三个人没有来上课」；life-ursus-worker-1101（meta 工人）log#60 同段「你是第三个」、log#74 同样「没有来上课」。
- 依据：src/data/campaigns/ursus.ts:325-370 的 katorga 没有 perspOf/职业分支，正文默认「你是学生/学生运动成员」；canon 卡托加事件主体是学生与工会（timeline.ts:126「学生推倒雕像」；03_end:234 学生联合大会）。工人作旁观者尚可，但「你是第三个/没来上课」与文官/贵族身份冲突。
- 建议：给 katorga 加 perspOf（学生/工会用现文本；文官/贵族改为被传唤官员/被搜府贵族；工人改为被叫去帮忙的厂工），或限制入口只给学生/工人/矿工/流民。
- 根因：角色视角 / 文案。

## P1-8 战役阶段编号错位与收尾顺序（普遍）
- 例：noble katorga log#62「（第1阶段）你去了卡托加」（入口选项结果）→ log#69「（第2阶段）集会那天……」才是战役第 1 阶段；log#84「战役结束了」→ log#85 才是最后选项结果。worker log#90 第1阶段（入口结果）/log#91 第2阶段（战役第1段）；infected log#59 第1阶段（入口结果）/log#65 第2阶段；border log#72 第5阶段；campaigns/katorga_wall 样本同样以入口结果占第 1 阶段。
- 依据：入口选项结果在 startCampaign 之后写日志，被阶段标签计入；结束 milestone 又早于最后结果（src/engine/tick.ts 战役日推进与 logYear 顺序、src/engine/state.ts:398-400 OPENERS 记为 milestone）。
- 建议：入口结果不挂「（第N阶段）」；阶段计数只按 campaign stage 递增；「战役结束了」放到最后一条结果之后。
- 根因：战役时间 / 状态机（日志装配）。

## P1-9 战役样本的地点/番号错误
- campaigns/peterheim.json：meta place=圣骏堡，但彼得海姆中学在切尔诺伯格（corpus 键 500「你不在彼得海姆」/「可我在切尔诺伯格」；键 1608「把那些学生全关在彼得海姆中学」；campaign 正文含凛冬、新城安置）。应改为切尔诺伯格，结束时到新城。
- campaigns/zerograd.json、campaigns/zerograd_mutation.json：meta army=中央集团军，但 canon 中央集团军 1102.1 在圣骏堡与叛军作战后被击溃，仅第九师团在扎莫列斯（06_end:117-126；corpus 键 361）；泽尔格勒的行动是「第一集团军的炮口」（campaign 自身 stage 文本）。
- campaigns/bloodpeak.json：meta place=乌卡边境，但血峰战役是乌萨斯东线（timeline.ts:30「血峰战役。乌萨斯往东打」；corpus 键 468/647 提御机与东线）。
- 建议：样本 meta 的 place/army 改为与战役入口条件一致（或提供合法入口事件快照）。
- 根因：战役入口 / 角色视角 / 数据。

# 三、P2

## P2-1 出生文本与预设阶层矛盾（5/14）
- life-ursus-miner-1097、life-ursus-reunion-1099、life-ursus-soldier-1-1101、life-ursus-tulin-1102 的 log#0 含「你的姓氏很旧，庄园在城外」（贵族专属句，src/engine/state.ts:91），但 meta estate 为贫民/平民；life-ursus-noble-1101 相反：meta estate=贵族，log#0 却「家里勉强糊口」且无庄园句。
- 根因：createLife 随机 estate 生成出生文本后，定向样本直接覆盖 estate，没有重算 birthText。
- 建议：预设状态在 createLife 参数内完成，或覆盖 estate 后重算出生文本（state.ts:82-92）。

## P2-2 学生样本「半截人生」
- life-ursus-student-1101 仅 5 个个人事件（最后一个 1102.02），log 68 条，此后到 1104.01 只有世界线/日常；final 学生 @圣骏堡。类似缺口：life-ursus-border-1101 从 1101.10 接续后到 1102.01 无个人事件（3 个月）；life-ursus-tulin-1102 在 1103.02 后到 1104 无事件。
- 根因：数据缺口（样本覆盖不足/事件池耗尽）。
- 建议：补学生 1102–1103 事件（复课、迁移、征兵告示、新大学线素材已有）。

## P2-3 转职日志缺失（leaveCareer → setCareer 静默）
- life-ursus-merchant-1098 log#126-128（1102.12 relkin_rumor 跟着去）后 final career=起义矿工/乌卡边境，日志无「你转行了」；life-ursus-soldier-4-1101 log#83-85 同样。life-ursus-noble-1101：career 文官→图林追随者（1102.01 taint 战役）→希尔达追随者（1102.03 hilda_join），整份 log 没有任何转行 milestone（hilda.ts:15 与 taint 回调都是 leaveCareer() 后 setCareer()）。
- 根因：src/engine/state.ts:277-284 leaveCareer 清空 career，:309-314 setCareer 只有 before 非空才写日志。
- 建议：leaveCareer 记录原职业并在下一次 setCareer 时补日志，或提供「离职→流民」专用日志。

## P2-4 转职日志的职业名混用（stage 名 vs 职业 id）
- life-ursus-infected-1101 log#39「你转行了：流民 → 游击队员」，log#47「你转行了：新兵 → 图林追随者」——同一职业（游击队员）第二次显示为 stage 名「新兵」（src/data/careers.ts:38 stages ['新兵','游击队员','小队长','指挥']；setCareer 用 careerName() 旧名 + raw key 新名）。
- 建议：两端口径统一。

## P2-5 miner_march 正文与战役第 1 阶段重复
- life-ursus-miner-strike-1101 log#45（事件正文「队伍沿着铁路往圣骏堡走……」）与 log#49（第2阶段战役 stage 0 同一句几乎逐字重复）。
- 根因：文案（入口事件与战役 stage 复用一段文本）。
- 建议：入口事件写「决定跟上队伍」，战役 stage 1 再写「队伍沿着铁路往圣骏堡走」。

## P2-6 ursus_after_purge 缺前置清洗事件
- life-ursus-soldier-4-1101 首个个人事件（1101.11，log#41）即「那天清掉的『污染点』里……」，但日志里没有对应的清洗事件（ursus_purge_squad 未出现）。
- 根因：事件池（善后事件不检查前置 flag）。
- 建议：给 ursus_after_purge 加 fired.has('ursus_purge_squad')，或在样本接续点补一次清洗事件。

## P2-7 新乌萨斯之后的身份收束
- life-ursus-soldier-4-1101 在 1102.07 仍可加入「雷尔金」（见 P1-4）；life-ursus-merchant-1098 1102.12 同；life-ursus-scholar-1097 1102.05 触发 ursus_collective → 1102.08/09 成为整合运动 @新城（新乌萨斯 1102.4 之后）。需明确整合运动/起义矿工/雷尔金线在新乌萨斯后的状态。
- 根因：事件池 / 数据缺口。
- 建议：为这些职业/组织加 1102.4 后的退场或转化分支。

## P2-8 战役样本的次要问题
- campaigns/capital_coup.json meta army=中央集团军（1102.3）：中央集团军已在 1102.1 覆没，仅第九师团在扎莫列斯/随费奥多尔（06_end:117-126；corpus 键 361），样本发起的 1102.3 圣骏堡政变与之存续状态不符。
- campaigns/coffin_lab.json meta place=圣骏堡（1077.4 石棺研究所）：石棺 1070 年即被整列火车运进切尔诺伯格（timeline.ts:20），研究所位置需核对，至少样本 place 未说明依据。
- life-ursus-miner-1097 log#93（1100.07）触发 ursus_tulin（图林/米拉娜线）：canon 图林带北原矿工进泽尔格勒是 1102.1，1100.7 即加入图林追随者偏早（cond tulin.ts:71-72 允许 1100），无直接冲突文本，标 P2 待核。
- 根因：战役入口 / 数据缺口 / 事件池。

# 四、已核对为正常/已修复（避免误伤）

1. forward 战役第 3/4 阶段文本已是「整合运动从东侧城门入城，第一集团军随后从南侧压住城防」「罗德岛在安排感染者从卡托加出口出城」（worker-1101 log#97），与 09_beg:159 和 03_end:395 一致，不再报旧问题。
2. 战役阶段标签已从「第N天」改为「第N阶段」（katorga_wall 样本 tail 可见），旧 bug 已修；剩余问题是编号偏移（P1-8）。
3. ursus_capital_falls（1102.02）的「城门打开/皇女入琥珀宫/皇帝出逃」与世界线一致（timeline.ts 1102.2）；各士兵样本以此转流民合理。
4. hilda_join 要求 infected，noble-1101 在 1101.12 卡托加（expose）后咳嗽/结晶，1102.03 加入希尔达，状态链自洽（只是转职日志缺失，见 P2-3）。
5. zerograd/zerograd_taint 的 1102.1 日期与「一月二十日/一月二十二日」正文内部一致，未见时间错位。

# 五、根因汇总

1. 状态机：startCampaign 回写日志月份（P0-1/P1-8）；预设状态直接覆盖 career/place/army/estate 而不重算 careerSince/birthText/迁移（P0-2/P2-1/P2-3）；leaveCareer→setCareer 静默（P2-3）。
2. 事件池：边境/矿工/图林/雷尔金事件缺月份或地点条件（P0-2/P1-2/P1-3/P1-4/P1-6）。
3. 战役时间：katorga 1101.12 与「一月三日」/timeline 1102.1 冲突（P1-1）；阶段编号偏移与收尾顺序（P1-8）。
4. 角色视角：katorga 无职业分支（P1-7）；special career 与普通事件混用（P1-5）。
5. 文案：miner_march 与 stage 重复（P2-5）；转职名混用（P2-4）。
6. 数据缺口：学生/边界样本停更（P2-2）；善后事件无前置（P2-6）；campaign 样本 place/army 与入口不符（P1-9/P2-8）。

> 本报告只读审校，未修改任何代码与日志。
