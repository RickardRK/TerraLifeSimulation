# 迁移/征兵样本核对报告（Playtest Migration Review）

> 对象：docs/playtest-migration/ 的 6 份样本：u-to-v-miner、u-to-v-worker、v-to-u-worker、v-levy、u-born-v-move、v-to-u-infected。
> 口径：以当前源码（src，快照 2026-11-28 11:11；dist 同版构建）为准；样本生成于 11:17。只读，未改任何源码/日志/manifest；唯一写入为本文件。

## 0. 六个问题的结论

| 问题 | 结论 | 级别 |
|---|---|---|
| 1. 当前国家、出生国家、地点、职业是否说清楚 | UI 说清楚了：顶栏 h-country 显示「birthCountry → country · place」（不同国时），h-estate/h-race/h-career（careerName + army）齐全；结算页 e-span 显示「birthYear — year · birthCountry」。但日志层面的跨国变化并不总是说清楚：通用 exile 交换国家时没有任何边境/国家文案，玩家只能从下一个外国事件反推 | P2（UI/日志一致性） |
| 2. 乌萨斯人为什么会看到维多利亚公爵征兵？vic_duke_levy / vic_duke_choice 的 country 条件是否够 | 条件本身是够的：vic_duke_levy cond = country==='维多利亚' && age16-30 && year1070-1097（misc.ts:89）；vic_duke_choice cond = country==='维多利亚' && career==='军人' && age>=18 && !army（dukes.ts:58）。逻辑上仍在乌萨斯的人看不到它们。样本 u-to-v-worker 看到征兵，是因为他在 1071.3 被「萨卡兹被排挤→搬走」事件里的 s.exile() 静默把 country 从乌萨斯换成维多利亚（state.ts:359-366），之后维多利亚事件（victoria_floor，cond country==='维多利亚'，misc.ts:29）连续触发；所以这是「国家已变成维多利亚」而非 country 条件错误 | P0（静默跨国）；P2（新移民无公民/义务兵身份处理） |
| 3. 跨国迁徙后 careerCountry、district、place、军籍是否断链 | 显式迁移（ursus_move / victoria_move）：country/district/place/settlement/moved 都落账，日志有「你过了边境，去了…」；careerCountry 不更新（只有 setCareer 时更新），district 在跨國时清空、国内搬家不清。隐式 exile：country 50% 互换、place/district 清空、写 exiled 旗标，但无边境日志；若当前是军人，下一 tick 的「换国→军人→佣兵」规则（tick.ts:141-151）会清空军籍并改职业，日志只有「离开了维多利亚，你的军人身份不再作数」。地方名会由 tick 统一归一化（tick.ts:204-213） | P0（隐式 exile）/P2（careerCountry、district） |
| 4. ursus_move / victoria_move 的迁徙选择有没有日志和状态落账 | 有。ursus_move（season.ts:9-25）的出国选项设置 country=维多利亚、district=''、place=伦蒂尼姆、settlement='town'、moved、exiled；victoria_move（misc.ts:98-108）的过境选项设置 country=乌萨斯、district=''、place=乌卡边境、settlement='wild'、moved（不写 exiled）。样本日志均可见「你过了边境，去了维多利亚/乌卡边境」（u-to-v-miner L[144-145]、v-levy L[50-51]/L[178-179]、u-born-v-move L[181-182]/L[188-189]、v-to-u-worker L[154-155]、v-to-u-infected L[33-34]）。但不更新 careerCountry；国内搬家（ursus_move 的 a/b 选项）不改 district；ursus_move 出国写入 exiled 而 victoria_move 不写，语义不对称（P2） | P2 |
| 5. 征兵后长期无番号、军人被平民事件触发是否仍存在 | 仍存在。① v-to-u-worker：1070.7 征兵→1073.2 才有「威灵顿公爵领」，约 29 个月无番号；② u-to-v-worker：第一次 1079.11 征兵→1080.7 写威灵顿（8 个月）；第二次 1089.9 旧甲胄征集重新成为军人→1091.10 辞职，约 23 个月无番号且不可能再拿到番号（vic_duke_choice 已 once:true 用过；tick.ts:370-376 的 21 岁兜底只对乌萨斯；setCareer 不再给默认番号；victoria_steamknight 只给 career 不给 army）。③ 军人被平民事件触发：u-to-v-worker 作为威灵顿军人遇到 plague（1082.5）、fire（1082.12）、catastrophe（1083.4）、quarantine（1083.6）；quarantine 的 cond 不排除军人，且选择「不登记，往城外走」调用 exile，直接导致军人→佣兵、维多利亚→乌萨斯（见 P0-1）。vic_glasgow_join 已在 misc.ts:144 排除军人（此项已修） | P1 |
| 6. 截图里的「国家 乌萨斯 → 维多利亚」是 UI 历史出生显示，还是逻辑上人物仍在乌萨斯？ | 是 UI 的历史出生显示：app.ts:81-83 当 life.birthCountry !== life.country 时，顶栏显示 birthCountry + ' → ' + country + ' · ' + place；所以左边「乌萨斯」=出生国，右边「维多利亚」=当前逻辑国家；人物逻辑上已在维多利亚（否则不会出现箭头，维多利亚事件 cond 也不会过）。但要注意：「复制回放 JSON」里的 country 字段填的是 life.birthCountry（app.ts:315），若截图来自回放数据，则「国家 乌萨斯」只是出生国，并不代表当前逻辑国；当前国需要看日志/内部 state | 答案：UI 显示，逻辑当前为维多利亚；P2（回放 JSON 字段含义歧义） |

## 1. P0

### P0-1 state.exile() 静默把国家在乌萨斯/维多利亚之间互换，被大量「本地搬走/跑路/去城外」事件复用
- 代码：state.ts:359-366：s.flags.add('exiled')；50% country = 乌萨斯↔维多利亚互换（注释「首批测试只开放乌萨斯/维多利亚：迁徙不落到第三国」）；国家变了才清 place/district；settlement 重 roll。
- 使用该函数的典型事件（都不是跨国迁移事件）：
  - ursus_sarkaz_hate（ethnic.ts:30-36，cond country==='乌萨斯' && race==='萨卡兹'）选项「搬走，往萨卡兹多的地方去」→ s.exile()；
  - generic quarantine（generic.ts:369-378，cond infected && age>=16 && 登记制国家列表含维多利亚）选项「不登记，往城外走」→ s.exile()；
  - debt 的「跑」、wanted_knock 的「搬家，换个名字」、其它治安/搬家/逃债事件同押。
- 证据（u-to-v-worker）：
  - 出生 L[0] 1052「你出生在乌萨斯的切尔诺伯格」；
  - L[30] 1071.3 萨卡兹排挤事件；L[31] 选择「搬走，往萨卡兹多的地方去」；L[32] 结果只写「你们搬走了。新地方也不太平……」；L[33] 只写「换了地方，工人这行的资历得重新攒」——没有「过了边境」「去了维多利亚」；
  - 但 T[5] 1071.5 的下一事件是 victoria_floor（cond country==='维多利亚'，misc.ts:29），证明 country 已经是维多利亚；随后 1077-1079 的维多利亚事件、L[105] 1079.11 公爵征兵、L[106-107] 报名、T[22] 1079.11 vic_duke_levy 全部成立——这正是「乌萨斯人看到维多利亚征兵」的真实原因；
  - L[138-141] 1083.6 又是 generic quarantine「不登记，往城外走」→ L[141]「离开了维多利亚，你的军人身份不再作数」；T[32] 1083.7 career 佣兵、place 乡下；随后乌萨斯事件（ursus_tavern 等，cond country 乌萨斯）证明 country 已变回乌萨斯。结果文本只说「你去了城外」。
- 影响：
  - 玩家的国家在本地事件（被排挤搬家、不去登记、跑路）中静默改到另一个国家，日志无边境/目的地，UI 的 birthCountry→country 箭头是唯一提示；
  - 若当时是军人，tick 的换国规则把 career 改佣兵/流民并清空 army，旧日志/成就里的番号链条断裂；
  - Q2 的「乌萨斯人看到维多利亚征兵」和 Q6 的截图箭头都可由它解释；这不是 vic_duke_levy 的 country 条件错误，而是跨国的入口事件没有用显式迁移事件。
- 修复方向：不要用 exile() 处理「本地搬走/去城外」；本地搬迁只改 place/settlement；要跨国必须走像 ursus_move/victoria_move 的显式迁移（设置 country+destination+日志），或在 exile 内部记录旧国/新国并写日志、且排除军人或给出军籍处理。
- 级别：P0（国家/身份核心状态被静默修改，且被多个高频事件复用）。

## 2. P1

### P1-1 维多利亚军人长期无番号仍存在；第二次入伍在结构上不可能再获得番号
- 现状：
  - vic_duke_choice（dukes.ts:57-66，once:true）cond = country V && career 军人 && age>=18 && !army；只有在第一次抽中并选择时给番号。
  - tick.ts:370-376 的「军人不能没有番号：21 岁还没分到就自动分配」只对 s.country==='乌萨斯'；维多利亚没有兜底。
  - state.setCareer（state.ts:301-338）不再给军人默认番号；victoria_steamknight（misc.ts:58-66）的「去试」只 setCareer('军人',1)，不设置 army。
  - 因此：第一次抽不中→长期无番号；第二次入伍（离职后再当兵）→ vic_duke_choice 已 once 用过，永远无番号。
- 样本证据：
  - v-to-u-worker：L[19-22] 1070.7 征兵报名→军人；L[48-50] 1072.6 才出现 vic_duke_choice（写威灵顿）；trace T[9] 1073.2 才有 army=威灵顿公爵领。从征兵到番号约 29 个月；这期间 header 会显示「军人」而无番号。
  - u-to-v-worker：第一次 1079.11 征兵（L[105-107]）→1080.7 vic_duke_choice（L[113-115]）→army 威灵顿（8 个月，短）；但 1083.6 quarantine 把军人变佣兵（L[138-141]）；1089.9 又通过 victoria_steamknight 变成军人（L[194-196]），army 仍空；1090.3-1092.2（约 23 个月）一直是「军人/无番号」，直到 1091.10 career_transfer 辞职。由于 vic_duke_choice 在 1080.7 已 once 使用，这一段不可能拿到番号（且乌萨斯 21 岁兜底不适用于 V）。
- 影响：玩家会问「我已经是军人（甚至打过仗），为什么没有番号/不能选公爵」；重复服役的军人永远缺少 army，与战役条件（很多按 army 过滤）和 UI 不一致。
- 修复：给维多利亚加 21 岁/重复入伍兜底（城防军或按所在地默认番号）；vic_duke_choice 从 once:true 改为「每次无 army 的军人可再触发一次」或拆出单独的「重选番号」事件；victoria_steamknight/其他征兵事件应同时给默认番号或触发选择。
- 级别：P1。

### P1-2 军人被平民/疫情事件触发，且 quarantine 可导致跨国+改职业
- 事件条件：
  - generic quarantine（generic.ts:369-378）：cond = infected && age>=16 && country ∈（含维多利亚）登记制国家，没有 career/army 过滤；「不登记，往城外走」→ s.exile()。
  - plague（generic.ts:423-430）：cond = danger()>=3 && age>=8，没有职业过滤；选项「去帮忙抬人」。
  - victoria_quarantine（misc.ts:38-45）：cond = country V && infected && age>=16，没有职业过滤。
- 样本：u-to-v-worker 在 1082.5-1083.6 是威灵顿公爵领军人：T[27] plague、T[29] fire、T[30] catastrophe、T[31] quarantine；其中 quarantine 选项「不登记，往城外走」触发 exile（P0-1）后，T[32] 变为佣兵、place 乡下，L[141]「离开了维多利亚，你的军人身份不再作数」。
- 影响：在役军人被按平民处理（疫情登记、逃离城市），且可被无军事处置地改国籍/改职业；vic_glasgow_join 已在 misc.ts:144 排除军人，说明这类军事身份过滤是可行的，但 quarantine/plague/victoria_quarantine 未做。
- 修复：军人在这些事件里给军职分支（部队医务/军法处置/驻军命令），或至少禁止「连夜/往城外」导致跨国的选项；不要把军人交给 civilian exile。
- 级别：P1。

## 3. P2

### P2-1 迁移旗标/语义不对称：ursus_move 出国写 exiled，victoria_move 过境不写
- ursus_move（season.ts:24）出国选项：country 维多利亚、district=''、place 伦蒂尼姆、settlement='town'、flags.add('exiled')、flag('moved')；
- victoria_move（misc.ts:107）过境选项：country 乌萨斯、district=''、place 乌卡边境、settlement='wild'、flag('moved')，没有 exiled。
- 结局规则 ending.ts:38：drift = has('exiled') && country !== birthCountry && age>40 && careerTier<=1 →「荒地上的人」（「你没有国籍」）。因此：
  - 乌萨斯出生、自愿搬去维多利亚、年老贫困的人会得到「没有国籍」结局，即使他已是维多利亚国民；
  - 维多利亚出生、自愿搬去乌萨斯的人不会（因为未写 exiled）；
  - 逻辑不对称，且把「自愿移民」写成「无国籍」。
- 建议：统一迁移语义；如果只想要「跨过国境」的标记，用 moved/abroad 而不是 exiled；结局 drift 应要求真正无国籍/无定居点状态，不要只看 exiled。
- 级别：P2。

### P2-2 careerCountry、district 在迁移后不维护
- careerCountry：只在 setCareer（state.ts:326）设为当前 country；ursus_move/victoria_move/state.exile 都不更新。目前唯一消费点是 tick.ts:141-151 的「换国后军人/文官/骑士等身份作废」；对工人/矿工/商人/农人等非列表职业没有影响，但数据上仍是旧国（不可见）。
- district：跨國迁移会清空（ursus_move/victoria_move/state.exile），但国内搬家（ursus_move 的 a/b 选项）只改 place，不改 district；birthText 用 birthCountry+district（state.ts:90）只在出生时；achievement「见过世面」用 country!==birthCountry 或 place!==district（achievements.ts:17），所以国内搬家可能被算成「离开出生地」——语义可接受但字段不一致。
- 建议：迁移时统一维护 careerCountry/district；或明确把 district 定义为出生地区并停止在运行时用来判断 location。
- 级别：P2（数据一致性）。

### P2-3 维多利亚征兵对新移民没有公民/义务兵身份处理
- vic_duke_levy cond（misc.ts:89）只查 country==='维多利亚'、年龄、年份；文本说「这是义务，也说这是机会」，没有区分本地出生/新移民；u-to-v-worker 是乌萨斯出生、因 exile 成为维多利亚居民（L[30-33] 无边境叙事）后 1079.11 被征召。
- 结论：country 条件本身够（逻辑 V 才触发），但移民没有 citizenship/foreigner 概念；玩家会问「我一个乌萨斯人为什么被维多利亚公爵征兵」。建议加 birthCountry!==country 的移民分支（志愿兵/强制征召/交钱免役文案区分），或在 UI/日志明确 current country。
- 级别：P2。

### P2-4 quarantine 与 victoria_quarantine 重复
- generic quarantine（generic.ts:369，cond countries 含维多利亚）与 victoria_quarantine（misc.ts:38，cond country V infected）都是 once:true、主题都是感染者登记/隔离；同一维多利亚感染者可能先后抽到两个「登记/隔离」事件，叙事重复。
- 样本：u-to-v-worker 抽到 generic quarantine（T[31]）；u-born-v-move 抽到 victoria_quarantine（T[44]）；v-to-u-infected 抽到 victoria_quarantine（T[4]），没有同时出现，但条件允许两者都 fire。
- 建议：把维多利亚从 generic quarantine 的 country 列表移除，或让两者共用一个 fired 标记。
- 级别：P2。

### P2-5 样本覆盖标注与 vic_duke_levy 年龄窗口
- v-levy 并没有触发 vic_duke_levy：1033 出生，1058 过境去乌萨斯、1069.5 又回维多利亚，1070 年已 37 岁 > vic_duke_levy 的 age<=30；士兵身份来自 1070.12 的 victoria_steamknight（misc.ts:58-66，旧甲胄征集）而不是征兵（L[193-196]、T[51] 1071.1 才是 vic_duke_choice）。样本名 v-levy 与路径不符。
- 这意味着「维多利亚本地征兵」在 6 份里实际由 v-to-u-worker 覆盖（1070.7 levy，V 出生）；v-levy 只能说明「回国老兵不能被征召」（年龄窗口）。
- 建议：修正样本标签/补一份真正的 v-levy；若希望回国老兵也能被征召，放宽或分档 vic_duke_levy 年龄/年份窗口。
- 级别：P2（覆盖有效性）。

### P2-6 UI/回放中的「country」字段含义不同
- 游戏顶栏：app.ts:81-83 显示 birthCountry + ' → ' + country + ' · ' + place，所以「乌萨斯 → 维多利亚」= 出生→当前；逻辑当前 V。
- 结算页：app.ts:257 birthYear — year · birthCountry，只显示出生国（不是当前国）。
- 复制回放 JSON：app.ts:315 country: life.birthCountry，字段名 country 实际是出生国；若回放/截图展示这个字段，会看起来像「国家=乌萨斯」，但当前国可能已是维多利亚。
- 结论：截图若来自顶栏，就是 UI 历史出生显示（左=出生，右=当前），逻辑当前 V；若来自回放 JSON/结算，则 country/birthCountry 字段只表示出生国，不能据此判断当前国。
- 建议：导出/回放字段改名为 birthCountry（或加 currentCountry）；顶栏保持现状但可在 tooltip 说明。
- 级别：P2。

### P2-7 显式迁移的日志/状态基本完整，但仍有小缺口
- 好：ursus_move/victoria_move 的出国/过境选择有 result 文案、国家/地点/聚落/flags 都落账；样本日志清晰（L[144-145]、L[50-51]、L[178-179]、L[181-182]、L[188-189]、L[154-155]、L[33-34]）。
- 缺口：不更新 careerCountry；国内搬家不改 district；ursus_move 的 a/b 国内搬家只改 place，不改 settlement/regional；跨國后 place 由目标国决定（伦蒂尼姆/乌卡边境），但 careerCountry 仍旧国；若随后成为需要 careerCountry 的职业，靠 setCareer 会修，但迁移本身不闭环。
- 级别：P2/P3。

### P2-8 显式迁移的军人排除 vs 隐式 exile 的军人转换
- ursus_move/victoria_move cond 都排除 军人/内卫（season.ts:10、misc.ts:99），所以显式迁移不会带军籍；但 generic exile（quarantine/debt/wanted/hate）可以带着军人跨國，然后 tick 把军人→佣兵/流民并清空 army，日志「离开了X，你的军人身份不再作数」。
- 这导致：同样是「跨国」，显式迁移禁止军人、隐式 exile 允许并吞掉军籍；玩家无法预期。建议统一：要么军人在隐式 exile 时禁止/弹选项，要么给军人专门的退役/调防迁移事件。
- 级别：P2（与 P0-1/P1-2 同根，可合并）。

## 4. 逐样本核对表

| 样本 | 出生→最终国家 | 关键路径/问题 |
|---|---|---|
| u-to-v-miner | 乌萨斯→乌萨斯（中途 1079.8 乌→维，1099.12 维→乌） | 显式迁移：ursus_move 出国（L[144-145]），后经 vic_noble_purge「离开维多利亚」回乌（L[323-326]）；迁移日志/状态完整；中途 1073.9-1074.3 军人 6 个月无番号（正常等待）；无 P0/P1，P2-1（出国写了 exiled）潜在 |
| u-to-v-worker | 乌萨斯→乌萨斯（中途两度乌↔维） | P0-1：1071.3 萨卡兹排挤「搬走」→静默变维多利亚（L[30-33]，下一事件 victoria_floor）；1079.11 维征兵（L[105-107]）；1083.6 quarantine「往城外走」→静默变乌、军人→佣兵（L[138-141]）；1089.9 旧甲胄再入伍无番号 23 个月（P1-1）；1101.8 显式过境乌（L[379-381]） |
| v-to-u-worker | 维多利亚→乌萨斯 | 1070.7 维征兵（L[19-22]）→1072.6 才 vic_duke_choice（L[48-50]）→1073.2 番号，29 个月无番号（P1-1）；1087.11 显式过境乌（L[154-155]）；后续乌军第九兵团正常；无 P0 |
| v-levy | 维多利亚→维多利亚（中途 1058 乌、1069 回维） | 没有触发 vic_duke_levy（P2-5）：1070.12 旧甲胄征集成为军人（L[193-196]），1071.1 vic_duke_choice 温德米尔；样本名与路径不符；迁移本身显式（L[50-51]、L[178-179]） |
| u-born-v-move | 乌萨斯→乌萨斯（1077.2 乌→维，1077.5 维→乌） | 显式 ursus_move 出国（L[181-182]）、victoria_move 过境回乌（L[188-189]）；仅 2 个月维多利亚经历；victoria_quarantine 连夜搬走（T[44]）未改变最终国家；迁移日志完整；无 P0/P1，P2-4（quarantine 重复）潜在 |
| v-to-u-infected | 维多利亚→乌萨斯 | 1061.3 显式过境乌（L[33-34]）；乌边镇征兵（ursus_border_town）→军人→第一集团军；1065.7 转流民、1065.8 工匠；无 P0/P1；迁移日志完整 |

## 5. 前 10 条根因

1. P0-1 state.exile() 静默跨国：U↔V 50% 互换，被「本地搬走/跑路/去城外」事件复用；无边境/目的地日志，解释 Q2/Q6 的「乌萨斯人→维多利亚」。
2. P1-1 维多利亚军人无 21 岁番号兜底 + vic_duke_choice once：第一次征兵到番号可拖 29 个月（v-to-u-worker），第二次入伍（u-to-v-worker 1089-1091）在结构上不可能再获得番号。
3. P1-2 军人被 civilian quarantine/plague 触发：generic quarantine 不排除军人且「往城外走」调 exile，导致跨国 + 军人→佣兵；plague/victoria_quarantine 同样无军职分支。
4. P2-1 迁移旗标不对称（exiled）：ursus_move 出国写 exiled、victoria_move 不写；ending drift 用 exiled+country!=birthCountry，导致自愿移民被写成「没有国籍」，且两个方向不公平。
5. P2-2 careerCountry/district 不维护：迁移/隐式 exile 不更新 careerCountry；国内搬家不改 district；数据链只在 setCareer/tick 局部可用。
6. P2-3 新移民无公民/义务兵身份处理：vic_duke_levy 只看 country，乌萨斯出生、静默成为维多利亚居民的人被按本地人征召，没有移民分支。
7. P2-4 quarantine 与 victoria_quarantine 重复：两个 once:true 事件主题相同、条件可同时满足，可能重复叙事。
8. P2-5 v-levy 样本并未触发 vic_duke_levy：年龄 37>30 且士兵来自 victoria_steamknight；样本名/覆盖目标不符，真正的本地征兵由 v-to-u-worker 覆盖；回国老兵因年龄窗口不会被征召。
9. P2-6 UI/回放 country 字段歧义：顶栏 arrow=出生→当前（逻辑当前 V），结算页/回放 JSON 的 country=birthCountry（app.ts:257/315），截图可能被误读成「逻辑仍在乌萨斯」。
10. P2-7 显式迁移日志/状态基本完整：但 careerCountry/district/国内搬家 settlement 等未闭环；与隐式 exile 的军人处理不一致（显式禁止军人，隐式允许并吞军籍）。

## 6. 复核方式与依据

- 样本：docs/playtest-migration/manifest.json + 6 份 json（trace/log 下标均按文件内数组引用）。
- 当前源码：src/engine/state.ts:207-236（birthCountry/country/district/place）、301-338（setCareer 不再给默认番号）、359-366（exile 50% 换国）；src/engine/tick.ts:141-151（换国后军职/官职作废，军人→佣兵）、174-213（SITE_BOUND 资历重置、地点归一化/空地点回落乡下）、370-376（21 岁番号兜底只对乌萨斯）；src/data/events/ursus/season.ts:9-25（ursus_move）；src/data/events/victoria/misc.ts:98-108（victoria_move）、88-95（vic_duke_levy）、38-45（victoria_quarantine）、58-66（victoria_steamknight）、29（victoria_floor cond country V）；src/data/events/victoria/dukes.ts:57-66（vic_duke_choice once/cond）；src/data/events/ursus/ethnic.ts:30-36（ursus_sarkaz_hate→exile）；src/data/events/generic.ts:369-378（quarantine）、423-430（plague）；src/data/events/victoria/after.ts:179-187（vic_noble_purge 离开维多利亚，显式设 country=乌萨斯）；src/engine/ending.ts:38（drift 用 exiled+country!=birthCountry）；src/ui/app.ts:76-88（顶栏 country 显示 birthCountry→country·place，career+army）、257（e-span birthCountry）、315（回放 JSON country=birthCountry）。
- 当前构建：泰拉一生.html/dist 构建于 2026-11-28 11:11:40；样本生成 11:17:14，与本轮源码一致。
- 关键日志索引：u-to-v-worker L[30-33]/L[105-107]/L[138-141]/L[188-190]/L[379-381]；v-to-u-worker L[19-22]/L[48-50]；u-to-v-miner L[144-145]/L[323-326]；v-levy L[50-51]/L[178-179]/L[193-196]；u-born-v-move L[181-182]/L[188-189]；v-to-u-infected L[33-34]。
- 本轮未调用外部语料；问题域（征兵/迁移/国籍/UI 字段）均由源码与样本日志直接核对。

## 7. 只读声明

只读取 docs/playtest-migration、src、dist；未改任何源码/事件数据/日志/manifest。唯一写入为本文件。
