# 新文本逻辑审查：echo_* / B 类结局 / 统一迁移 / 伦敦入伍

- 审查日期：2026-11-28
- 范围：`src/data/events/echoes.ts`、`src/data/migrationEvent.ts`、`src/engine/ending.ts`、`src/engine/state.ts`、`src/data/events/victoria/misc.ts`、`src/data/events/ursus/reunion.ts`，以及 `docs/playtest-newtext/*.json` 和四个新回归测试
- 方式：只读源码 + 导入 `dist/` 用 `createLife/pickEvent/resolveChoices/choose/makeEnding` 构造状态复现；未修改任何源文件
- 基线：`ending-flags` / `flag-echo` / `migration-options` / `londinium-enlist` 四个测试均 exit 0；`audit-flags --all`、`audit-narrative-state`、`audit-choice-effects` 也均 exit 0。**这些检查全部通过，但通过本身不代表逻辑正确，下面问题都能在 check 绿的情况下发生。**

## 结论

未发现 P0（崩溃/不可恢复存档）。发现 8 个 P1、若干 P2：

1. 迁移在 1101 年会把玩家搬到「泽尔格勒」，随后被 tick 静默打回「乡下」，68/68 复现；
2. 伦敦入伍在 1098 年 8–10 月**不进战役**，却照样写「守了四个月城墙」的战功文本；
3. B 类退休结局之间优先级与选择发生的先后顺序不一致：45 岁选的地点永远压过 48/55 岁的选择，但「回出生地」又反向压过 45 岁选择；
4. 退休/禁档结局会压过阵亡、意外和更具体的禁档结局（退休后参战阵亡仍显示「城里的余生」）；
5. `echo_mutiny` 的自然路径不可读：设置 flag 的选项把职业转成矿工，echo 却要求职业军人；
6. `echo_dp_kept` 的唯一 setter 只有 1099 年 1 月一个 tick 窗口，且深池职业被特殊职业过滤器屏蔽；
7. `echo_hilda`/`echo_new_ursus` 的 1103 年窗口被 `lateOnly` 实际封死，且持有 flag 的职业（希尔达追随者/整合运动）被 `SPECIAL_JOBS` 过滤；
8. 统一跨国的迁移让维多利亚的 `to_capital` flag 污染乌萨斯线：普通维多利亚移民 1102 年会误触 `reunion_exodus`（图林/整合运动文本）。

另外：20 个 C 类 flag 每个只被一个 echo 读取，echo 选项只加属性、不写/清任何 flag，所以「flag 影响后续分支」实际上只到「多出这一个事件」为止；B 类实际读了 14 个 flag，但测试/文档只覆盖 11 个（`legacy_taught`/`legacy_written`/`last_home` 漏测）。

---

## P0

无。

---

## P1

### P1-1 迁移：1101 年「搬到泽尔格勒」会被下一 tick 静默打回乡下

- 位置：`src/data/migrationEvent.ts:34`（`placesAt(opts.country, s.year)`）、`src/data/misc.ts:159-173`（`placesAt` 里 `泽尔格勒: year >= 1101`）、`src/engine/tick.ts:168-172`（`year < 1102` 且无 `zerograd/tulin` 的普通人被改回 `乡下`）。
- 复现：乌萨斯、1101.6、25 岁、圣骏堡、农人；`ursus_move.choices(s)` 出现「搬到泽尔格勒」，执行该选项后 `s.place==='泽尔格勒'`；下一次 `tick(s)` 后 `s.place==='乡下'`，且日志没有「你又搬走了」。300 个种子中抽到该选项 68 次，**68/68 全部被打回**。
- 后果：随机目的地池和 tick 的年份口径不一致（1101 vs 1102），玩家看到「你搬到了泽尔格勒」，实际下一条日常已在乡下。这是统一迁移后仍存在的合法性漏洞。
- 建议：把 `placesAt` 的泽尔格勒门槛改成和 tick 一致的 1102，或给 migrationEvent 增加按国家/年份过滤（推荐在 `placesAt` 单一事实来源里改）。

### P1-2 伦敦入伍：1098 年 8–10 月选「去当兵」不进 `londinium_joint`，但文本照写战功

- 位置：`src/data/events/victoria/misc.ts:19-27`。事件 cond 是 `s.month>=7 && s.month<=10`（第 20 行），选项里却写成 `if (s.month<=7 && !s.has('fought_'+s.year)) s.startCampaign('londinium_joint')`（第 23 行）；8–10 月该条件为假，`startCampaign` 不执行，但选项仍设置 `s.place='伦蒂尼姆'` 并返回「你守了四个月的城墙。城没破，你也没破。」
- 复现：维多利亚、1098 年 7/8/9/10 月、20 岁、乡下、无职业，执行「去当兵」：
  - 7 月：`campaign='londinium_joint'`，`fought_1098=true`；
  - 8/9/10 月：`campaign=undefined`，`fought_1098=false`，但日志显示「你守了四个月的城墙」。
- 相关：`src/data/events/victoria/war.ts:133-152` 的 `vic_joint_1098` 要求 7 月且职业在白名单内；被排除的职业（如矿工）在 7 月可以通过 `londinium_1098` 入伍，但 8 月后就没有补救路径。
- 建议：8–10 月隐藏「去当兵」，或用单独的「晚到」入口/文本，绝不继续宣称参战；`londinium-enlist` 测试目前只测 7 月（`tests/londinium-enlist.test.mjs:6`），所以抓不到。

### P1-3 B 类结局组合：优先级和选择时序不一致

- 位置：`src/engine/ending.ts:11-26`。数组顺序是：
  - `retired_taught`(11)/`retired_written`(12)/`retired_home`(13) → `forbidden_*`(15-17) → `retired_city/country/friend`(18-20) → `last_person/work/stay`(21-23) → `legacy_given/none`(24-25) → `retired`(26)。
- 复现（`makeEnding` 构造状态，均为 `s.has('retired')`）：
  - `retire_city + last_work` → **城里的余生**（45 岁的选择压过 55 岁）
  - `retire_city + last_stay` → **城里的余生**
  - `retire_city + legacy_given` → **城里的余生**（45 岁压过 48 岁）
  - `retire_country + legacy_taught` → **教出来的人**
  - `retire_country + legacy_given` → **乡下的地**（同一事件两个选项，结局优先级相反）
  - 若 `retire_city + last_home` → **回到起点**（55 岁的 `last_home` 又压过 45 岁）
- 后果：`retire_morning`(45)、`retire_legacy`(48)、`retire_last`(55) 都是 `once:true` 且高 pri，长命玩家三个都会触发；最终结局却由其中「碰巧数组位置更靠前」的那个决定，玩家最后一次选择可能完全无效。
- 建议：为退休选项建立明确优先级（或只保留一个「最终安排」flag，在设置时覆盖/清除其它 B flag），不要依赖数组顺序；测试要覆盖组合。

### P1-4 退休/禁档结局压过死亡与更具体结局

- 位置：同上 `ending.ts:11-27` vs `ending.ts:56-57`（`fallen`/`accident`）、`ending.ts:53`（`postcanon`）、`ending.ts:27`（`elite`）。B 类规则全部排在死亡原因与 `elite` 前面。
- 复现：
  - `retired + retire_city`，`deathCause='阵亡于维多利亚的战事'` → **城里的余生**（文本说「你留在城里，替人看账……」）；
  - `retired` 无 B flag，`deathCause='一场意外'` → **收了手的人**（文本「你活到了不用再赶路的时候」）；
  - `retired + elite + retire_city` → **城里的余生**，而不是更具体的「精英干员」（`elite` 在 27 行）；`retired + elite` 无 B flag → **收了手的人**；
  - `forbidden_seeking + legacy_taught` → **教出来的人**（`ending.ts:11` 压过 15-17 的禁档结局）；`forbidden_burned + last_home` → **回到起点**。
- 这些状态不是单纯构造：`actorOf` 给 retired 且 `war.ts:142-151` 的 `vic_joint_1098` 三个选项都没有 roles 限制，`londinium_joint` 六个阶段里多处致命选项（`campaigns/victoria.ts` stage 3/4/5/6 的「去救火/冲大堂/守街口」等）也没有 roles，退休玩家可以参战并真正 `die('阵亡…')`。
- 建议：死亡原因类结局应优先于退休/禁档（或 B 类只在「寿终/活到 1104」时生效）；`forbidden_*` 应排在所有 B 类退休安排之前；明确 `elite` 与退休的优先关系。

### P1-5 `echo_mutiny`：setter 把职业改成矿工，echo 却要求军人，自然路径基本读不到

- 位置：`src/data/events/ursus/army.ts:194-202`（事件要求 `career==='军人'`，1095–1096，选项「跟着矿上的人一起闹」里 `s.leaveCareer(); s.setCareer('矿工',0); s.flag('mutiny')`）；`src/data/events/echoes.ts:17-23` 的 cond 要求 `s.career==='军人'`。
- 证据：同一状态（乌萨斯、1102 年、`mutiny` flag）直接扫 `pickEvent` 6000 次：矿工职业命中 0 次，军人职业命中 186 次。也就是说 flag 的自然持有人（矿工）永远看不到回声；要看到只能重新入伍（如 `new_ursus_1102` 的「去报名，进新军」，`ursus/fall.ts:24`），这与「哗变后离开军队」的叙事相冲突。
- 另：`docs/playtest-newtext/u-mutiny.json` 是手工把 `career='军人', flag='mutiny'` 注入到 1102.2 的，所以样本「验证通过」并不代表自然路径可达。
- 建议：把 echo 的 career 条件改为 `!'内卫'` 或同时允许矿工/流民，或让 `mutiny` 持有者在重新入伍时才有后续。

### P1-6 `echo_dp_kept`：唯一 setter 只有 1099 年 1 月一个 tick 窗口

- 位置：setter `src/data/events/victoria/tara.ts:195-207` 的 `deep_pool_ledger` 要求 `career==='深池'` 且 1099–1100；但 `src/engine/tick.ts:160-166` 规定 1099 年起深池/王庭军自动转流民（从 1099 年 2 月的 tick 起，1 月 tick 之前还保留深池）。`dp_kept` 只在 `tara.ts:205` 的「留一手」里设置。
- 证据：从 1098.12 深池状态自然跑 tick，300 个种子里只有 42 次能在 1 月拿到 `deep_pool_ledger`（其余月份职业已被转成流民，setter 不再满足）。拿到后还要躲过 `SPECIAL_JOBS` 对回声的过滤（`src/engine/events.ts:140,229-231`：深池不是 `FACTION_EVENT` 也不是 `PERSONAL_OK`），要等转成流民后 `echo_dp_kept` 才可能触发。
- 后果：`echo_dp_kept` 的实际可达性远低于其 `inYears(1099,1103)` 窗口暗示的水平，且大多数走深池线的玩家永远拿不到 `dp_kept`。
- 建议：`deep_pool_ledger` 要么提前到 1098.12 之前结算，要么 tick 的强制解散放到 1100 以后；回声 career 过滤加白名单。

### P1-7 `echo_hilda` / `echo_new_ursus`：1103 窗口被 `lateOnly` 封死，且 flag 自然持有人被特殊职业过滤

- 位置：
  - `echoes.ts:75-77`（`echo_hilda` 窗口 1102–1103，flag 由 `ursus/hilda.ts:27-28` 的 `hilda_move` 和 `hilda.ts:59` 的 `hilda_leave` 设置，设置时职业都是 `希尔达追随者`）；
  - `echoes.ts:64-65`（`echo_new_ursus` 窗口 1102–1103，`new_ursus_join` 可从 `ursus/reunion.ts:200-207` 的 `reunion_exodus` 获得，玩家常仍是整合运动）；
  - `src/engine/events.ts:132-135,254` 的 `lateOnly`：1103 年只放行 cond 含 1103 且**不含 1102** 的事件，这两个 echo 的 cond 同时含 1102/1103，因此 1103 永远被过滤；
  - `src/engine/events.ts:140,147-148,229-231`：希尔达追随者只刷 `HILDA_EVENTS`，整合运动只刷 `FACTION_EVENT`/`PERSONAL_OK`，echo 都不在白名单里。
- 证据：1103 年构造状态扫 `pickEvent` 6000 次，两个 echo 命中都是 0；职业为希尔达追随者/整合运动时在 1102 年命中也是 0。`docs/playtest-newtext/u-hilda-north.json` 和 `u-hilda-stay.json` 的 picks 里只有 `hilda_kingdom`，没有任何 echo，正是这个过滤的现场证据。
- 后果：两个窗口名存实亡；1102 年若未及时脱队，回声永远读不到（hilda 线没有 1099 的自动解散）。
- 建议：把 echo 加进 `HILDA_EVENTS`/`FACTION_EVENT`，或把 `lateOnly` 改成「cond 含 1103 即可」，二者至少改一个。

### P1-8 统一跨国迁移造成 `to_capital` flag 跨线污染，普通维多利亚移民会误触乌萨斯整合运动结局

- 位置：`src/data/events/victoria/misc.ts:130-131`（`vic_move` 的「去伦蒂尼姆」设置 `to_capital`）；新迁移 `src/data/migrationEvent.ts:53-67` 提供「干脆出国，去乌萨斯」；`src/data/events/ursus/reunion.ts:198-211` 的 `reunion_exodus` 把 `has('to_capital')` 当成「跟着图林去了圣骏堡」，并且事件对职业/阵营没有任何前置条件。
- 复现：维多利亚 16–23 岁（1070 年前后出生）拿到 `to_capital` → 成年后走 `victoria_move` 出国到乌萨斯 `乌卡边境` → 1102.4–6 时 `reunion_exodus.cond` 为真（实测构造状态 `pickEvent` 3000 次命中 164 次），文本是「新乌萨斯的牌子挂上去了。图林站到台前……整合运动的袖标还没收」，选项「去新政府做事」还会写入 `new_ursus_join`，随后 `echo_new_ursus` 可能再对这个从未加入整合运动的人触发。
- 这是 `to_capital` 在维多利亚和乌萨斯被重复用作不同含义（去伦蒂尼姆 vs 跟队伍去圣骏堡）导致的；`left_reunion` 也是两国共用（这个是有意的跨线），但 `to_capital` 不是。
- 建议：把维多利亚的 flag 改成 `vic_to_capital`（或给 reunion_exodus 加 `career==='整合运动' || has('reunion')` 前置），并加一条「跨国后禁止读取来源国 flag」的回归。

---

## P2

### P2-1 echo 的时间/地点/文本与 flag 来源不一致

- `echo_glasgow`（`echoes.ts:87`，1098–1100）文本「诺伯特区重建」，但 `vic_glasgow_join` 在 1097–1098 任意月份就能设置 flag（`victoria/misc.ts:139-145`）；1098 年 10 月前的诺伯特区还没进入重建阶段，1098 年初触发时文本超前。
- `echo_hid_tara`（`echoes.ts:45`）没有 place 条件，文本「柴房的门还留着」；玩家通过迁移/事件搬走后再触发，仍在说原来的柴房。`hid_tara` 的来源事件（`victoria/tara.ts:17-24`）也没有记录地点。
- `echo_new_ursus`（`echoes.ts:68`）hidden 分支说「留在旧城」，但 cond 只要求国家，来源 `new_ursus_purge` 要求圣骏堡（`ursus/fall.ts:170`），玩家可在此后离开圣骏堡，文本仍说「留在旧城」。
- `echo_hilda`（`echoes.ts:76-79`）的 `hilda_stay` 分支说「你送走队伍之后回到原来的地方」，但 `hilda_stay` 还被 `hilda_leave` 的「跟着」设置（`hilda.ts:59`，意思是继续跟随，不是留下），两个来源共用同一段文本。
- `echo_duke_ledger`（`echoes.ts:108`）文本「你抄过的那几页账」，但 `wl_names`（`dukes.ts:74`）是记名字、不是抄账；三个 flag 共用一段文本。
- `echo_reunion_split`（`echoes.ts:54-55`）文本「散在城里」，cond 不限制 place，乡下/荒野也会说「城里」。
- `echo_new_ursus` 的 1103 年窗口（见 P1-7）。

### P2-2 C 类 flag「读到」了，但没有真正改变后续分支

- 对 20 个 C flag 做了全事件扫描：每个 flag 只有唯一一个 `echo_*` 读取（`EVENTS` 里其他事件没有 `has('flag')`）；echo 的选项只 `add` 属性，不设置新 flag、不清除原 flag、不改地点/职业/国家（`echoes.ts:6-123` 全部如此）。因此整条链的后果是「多出一次事件 → 再选一次 → 只有属性变化」，并不存在后续条件分支；其中只有 `reunion_split/new_ursus/hilda/selfsave` 在 `text` 里按 flag 分了文案。
- `tests/flag-echo.test.mjs:6` 只做 `String(e.cond).includes("has('flag')")` 的字符串匹配，无法证明可达、无法证明读到的 flag 被真正消费；`B` 数组（第 4 行）定义了但从未使用。
- 如果验收标准是「C 类 flag 必须改变后续分支」，当前实现未达标；若接受「一次性回声」设计，也应至少让 echo 选择写入/清除一个记录 flag，以便日志/结局/UI 读得到。

### P2-3 B 类 flag 实际 14 个，测试/文档只覆盖 11 个

- `ending.ts:11-13` 读取 `legacy_taught` / `legacy_written` / `last_home`；`tests/ending-flags.test.mjs:4-11` 只测 8 个 `retire_*/last_*/legacy_given/none` + 3 个 `forbidden_*`，没有这三个；`docs/FLAG_DETAILS.md:5,56` 也写「B 类 11 个」。这三个 flag 的 setter 在 `generic.ts:1253-1255,1264`。
- 建议补三个 case，并在 FLAG_DETAILS 里改口径（B 类 14 个）。

### P2-4 国内迁移不更新 settlement/district，与迁移文档不符

- `src/data/migrationEvent.ts:44-51` 的国内搬迁只改 `st.place`，没有改 `settlement`/`district`；只有跨国分支（53-67 行）改了 country/district/place/settlement。
- `docs/MIGRATION_EVENTS.md:18` 声称「统一设置 place、country、settlement、moved」，实现只对跨国成立。
- 具体后果：维多利亚出生时 `rollSettlement` 与地点无关（`state.ts:471-473`），一个 `settlement='wild'` 的玩家搬到港口城/伦蒂尼姆后，`settlementOf`（`state.ts:32-45`）对这类有名地点直接返回旧的 `s.settlement`，日常句/聚落条件继续按荒野算。实测：`乡下(wild)` 经 `victoria_move` 搬到伦蒂尼姆后 `settlement` 仍为 `wild`。
- 建议：国内搬迁也按目的地重算 `settlement`（至少 `乡下/荒野` 与城市名分开），必要时同步 `district`。

### P2-5 `moved` flag 成了新的悬空 flag，`audit-flags` 也扫不到新模块

- `migrationEvent.ts:47,62` 设置 `moved`，但全库没有 `has('moved')`；`tools/audit-flags.mjs:21-27` 的文件列表只包含 `dist/data/events`、`dist/engine`、`dist/data/campaigns` 等，**不包含 `dist/data/migrationEvent.js`**，所以 `audit-flags --all` 仍报 44 个悬空、看不到 `moved`。
- 建议：要么删 `moved`，要么接一个读取方；同时把 `migrationEvent.js` 加入 audit-flags 扫描列表（否则以后这个模块里的 flag 都不可见）。

### P2-6 新旧维多利亚迁移并存，且新迁移绕过了旧事件的时代/年龄窗

- 旧的 `vic_move` 仍在（`victoria/misc.ts:127-137`，`lifecycle:{maxAge:23,to:[1099,12]}`，16–23 岁、1099 年前），新的 `victoria_move`（`makeMigrationEvent`，默认 18 岁起、无 `lifecycle`、无年份上限）同时存在。两者都能给同一名 18–23 岁维多利亚玩家提供「搬家」节拍，且新迁移在 1100–1103 仍会出现。
- 这正好是项目规则 #46 提醒过的时代性分岔（「战争结束后不要再拿它当通用事件」）；建议给 `makeMigrationEvent` 增加可选 `lifecycle`/`toYear`，并让新维多利亚迁移和 `vic_move` 二选一。

### P2-7 伦敦入伍的其他状态缺口

- 年龄：`londinium_1098` 的 cond 只要求 `age>=14`（`misc.ts:20`），而 `vic_joint_1098` 要求 16；14–15 岁平民也能「去当兵」、进战役并可死亡（`roles` 里 civilian 通过，`actors.ts:7-16`）。建议入伍选项单独加 `age>=16`。
- 地点/聚落：第 23 行设置 `s.place='伦蒂尼姆'`，但没设 `s.settlement='town'`、没清/设 `district`，与 P2-4 相同的 settlement 漂移会出现在入伍场景。
- 同类的 `vic_war_1098`（`misc.ts:192-201`）的「去报名参军」只设置 `career='军人'`，没有 `place`、没有 `startCampaign`，文本却说「编队的时候，你被分到了守城的那一批」；如果这条也要承担「晚到入伍」入口，应像 `londinium_1098` 一样成套更新。
- 审计盲区：`tools/audit-narrative-state.mjs:9,17-19` 用 `String(c.r).includes('startCampaign')` 做源码级检查，`londinium_1098` 源码里确实有 `startCampaign`（虽然被 `if (s.month<=7)` 包着），所以审计通过；`tests/londinium-enlist.test.mjs:6` 也只测 7 月。建议加 8–10 月的状态测试（断言无战役就不得出现参战文本），并让审计对「带条件守卫的 startCampaign」至少手工登记。

### P2-8 playtest 样本多为状态注入，验证的是渲染/结局而非可达性

- `_tmp_newtext.mjs` 直接 `s.setCareer(...)`、`s.flag(...)`、`s.year/month` 注入，再跑事件；`u-mutiny`（军人+mutiny@1102.2）、`u-hilda-*`（希尔达追随者职业 + echo 期望）、`b-*`（直接 set flag 后 makeEnding）都不是从真实事件链得到的。特别是 `u-hilda-north/stay` 的 picks 中 0 个 echo，恰好证明特殊职业过滤存在（见 P1-7）。
- 建议：这四类新内容（echo、B 结局、迁移、伦敦入伍）至少各补一条「从 setter 事件开始，经 tick 自然走到目标」的可达性测试，而不只是渲染快照。

---

## 已验证正常（避免误报）

- **echo 不会重复/覆盖旧状态**：12 个 `echo_*` 全部 `once:true`，`pickEvent` 用 `s.fired` 过滤（`events.ts:269`）；echo 只读 flag，不删除/改写已有 flag 或地点/职业。
- **国家/年份硬条件**：`echo_fire_returned/dp_kept/hid_tara/reunion_split/selfsave/glasgow/duke_ledger/council` 的维多利亚门、`echo_mutiny/new_ursus/hilda` 的乌萨斯门，均通过了直接构造状态检查；未发现纯年份/国家写错。
- **伦敦不会回拨时间**：`startCampaign`（`state.ts:390-407`）在当前时间晚于战役月时只写「已经过去了」并 return，不会倒拨；`londinium_1098` 也用了 `month<=7` 守卫避免把 1098.8 拨回 7 月。
- **不会重复开战役**：`startCampaign` 的 `campaign_<year>_<month>` 锁（`state.ts:410-411`）与 `fought_<year>` 一起阻止同一月/同年二次进入；7 月入伍后 `londinium_1098` 也会被 `events.ts:192,221` 的「会 startCampaign 的事件」过滤挡住。
- **迁移随机性本身**：乌萨斯/维多利亚各 600 次抽样，未出现两个同名目的地、未出现「搬到当前所在地」；`placesAt` 对切尔诺伯格（<=1096）/新城（>=1097）的年份门是生效的（除了 P1-1 的泽尔格勒口径冲突）。
- **跨国迁移基础字段**：`migrationEvent.ts:57-63` 确实同时改 `country/place/settlement/district`；tick 的军人/文官/议员/骑士等跨国转职（`tick.ts:141-151`）覆盖了 `migrationEvent` 默认排除的军人。

## 测试/审计缺口清单（本次未改源文件，仅备查）

| 项 | 现状 | 建议 |
|---|---|---|
| `tests/ending-flags.test.mjs` | 单 flag 构造，无组合、无 deathCause、无真实事件链；漏 3 个 B flag | 加组合矩阵（retire_morning+legacy+last）与死亡原因断言 |
| `tests/flag-echo.test.mjs` | 只查 cond 源码含 `has('flag')`；B 数组未使用 | 加 cond 求值 + `pickEvent` 可达性；断言特殊职业白名单 |
| `tests/migration-options.test.mjs` | 只看「搬家改 place」「跨国改 country」 | 加 settlement/district、1101 泽尔格勒、跨国 flag 串线 |
| `tests/londinium-enlist.test.mjs` | 只测 1098.7 | 加 8/9/10 月、age 14、settlement、已 `fought_1098` 的分支 |
| `tools/audit-flags.mjs` | 文件列表不含 `dist/data/migrationEvent.js` | 加入该文件（及未来的 data 根模块） |
| `tools/audit-narrative-state.mjs` | 源码级 `startCampaign` 匹配，条件守卫看不见 | 对 `if (s.month<=7)` 类守卫登记特例或改运行时测试 |
