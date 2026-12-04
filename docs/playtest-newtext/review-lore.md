# 泰拉一生 · 新文本审查报告（只读）

> 审查对象：本轮新增的 12 个 echo_* 后续事件、11 个 B 类退休/禁档结局、统一迁移事件（migrationEvent）、伦敦入伍修复、随机迁移选项，以及 `docs/playtest-newtext/*.json` 与 `docs/countries/乌萨斯.md`、`docs/countries/维多利亚.md`。
> 方法：通读 `src/data/events/echoes.ts`、`src/data/migrationEvent.ts`、`src/engine/ending.ts`、`src/engine/events.ts`、`src/engine/state.ts`、`src/engine/tick.ts`、各 flag 来源事件、两份国家文档与全部 playtest 日志；用 `dist/` 引擎做 60 局/组定向模拟；用 `corpus/text_data.json` 核对专名。
> 本审查未改动任何源文件；仅新增本报告。
> **结论：不能直接交付。** 至少 3 个 echo 在真实职业路径下被引擎白名单静默过滤（死内容），随机迁移有 settlement 记账 bug，伦敦入伍修复只覆盖 7 月，另有若干 echo 前提与来源选择不符。

---

## P0 — 阻塞项（内容不可达或自相矛盾，必须修）

### P0-1. `echo_hilda` / `echo_new_ursus` / `echo_selfsave` 被职业白名单过滤，真实路径下不可触发
- 位置：`src/engine/events.ts:229`（希尔达追随者只放行 `HILDA_EVENTS`）与 `:231`（`SPECIAL_JOBS` 只放行 `FACTION_EVENT` / `PERSONAL_OK`）。`echo_*` 既不在 `HILDA_EVENTS`（`events.ts:147-148`）里，也不匹配 `FACTION_EVENT`（`/^(reunion_|tulin_|tara_|deep_pool|hilda_|...)/`，`events.ts:151`）。
- 受影响事件与来源：
  - `echo_hilda`（`echoes.ts:75-84`）的 flag `hilda_north`/`hilda_stay` 只能由 `hilda_move`（`hilda.ts:27-28`）或 `hilda_leave`（`hilda.ts:57-60`）产生，而这两个事件都要求 `career==='希尔达追随者'`。也就是玩家拿 flag 时必然在职，而引擎只给该职业放行 `hilda_*` 事件 → echo 永远不出现。
  - `echo_new_ursus`（`echoes.ts:64-73`）的 `new_ursus_join` 来自 `reunion_exodus` 选项「去新政府做事」（`ursus/reunion.ts:207`），该选项**不脱职**（详见 P0-2）；职业仍是整合运动 → 被 `SPECIAL_JOBS` 过滤。
  - `echo_selfsave`（`echoes.ts:95-104`）的 `ss_radio` 来自 `vic_selfsave_radio`（`selfsave.ts:43-46`，仅 `career==='自救军'`），拿 flag 时在职 → 同样被过滤；只有玩家先离开自救军（`selfsave.ts:74/83`）才可能轮到，窗口很窄。
- 引擎模拟证据（`dist`，每组 60 局，起点与 fixture 一致）：
  - 希尔达追随者 + `hilda_north`，1102.6 乌卡边境 → `echo_hilda` **0/60**；同状态改成流民（对照）→ **13/60**。
  - 整合运动 + `new_ursus_join`，1102.6 圣骏堡 → `echo_new_ursus` **0/60**；流民对照 → **21/60**。
  - 自救军 + `ss_radio`，1099.1 伦蒂尼姆 → `echo_selfsave` **0/60**；流民对照 → **58/60**。
- `docs/playtest-newtext` 未能暴露此问题的原因：夹具用 `s.flag(...)` 直接种 flag、且把职业改成流民（`_tmp_newtext.mjs:14-24`、`_tmp_echo_direct.mjs:6-17`），绕过了「flag 只能在特殊职业任上获得」这一事实；`tests/flag-echo.test.mjs:6` 也只检查 cond 字符串里出现过 `has('flag')`，不检查可达性。

### P0-2. `reunion_exodus`「去新政府做事」不脱职，玩家顶着「整合运动」身份去新政府上班
- 位置：`src/data/events/ursus/reunion.ts:207`：
  ```ts
  { t:'去新政府做事', r:s => { s.place='圣骏堡'; s.flag('new_ursus_join'); s.add({fame:2,know:3}); return '你去了。登记的人看到你袖子上的旧颜色，什么也没问。'; } }
  ```
  同事件另外两个选项（`reunion.ts:208-209`）都写明了去向（种地/收袖标），唯独「去新政府做事」既没有 `leaveCareer()`、也没有转成文官之类；引擎模拟（乌萨斯 1102.4、圣骏堡、选项 1）返回 `career=整合运动 / new_ursus_join=true`。之后直到 1103.1 `tick` 强制「整合运动→流民」（`tick.ts:350-355`）才改变职业。
- 后果：① 与选项正文「去新政府做事」直接矛盾；② 玩家继续只刷整合运动事件；③ 是 P0-1 里 `echo_new_ursus` 死掉的直接原因之一。
- 建议：该分支至少 `leaveCareer(); setCareer('文官'|'流民', ...)`，并按 `new_ursus_join` 的语义把 echo 的年份窗放到 1102–1103。

### P0-3. `echo_mutiny` 的 career 条件与 flag 来源互斥：`mutiny` 只能通过「脱军装」拿到，echo 却要求「军人」
- 来源：`src/data/events/ursus/army.ts:200` 选项「跟着矿上的人一起闹」——文案「你把军装脱了……你没有去找整合运动，只留在矿上」，同时执行 `s.leaveCareer(); s.setCareer('矿工',0); s.flag('mutiny')`。全库只有这一处设置 `mutiny`。
- echo：`src/data/events/echoes.ts:16-24` 的 cond 是 `s.career==='军人' && s.has('mutiny')`。正常路径下拿到 flag 时玩家已是矿工，echo 不成立；只有「矿工后来又二次入伍成军人」才可能撞上（模拟里确实偶发：`ursus_army_fourth` → 矿工 → 1096.12 又被拉回军人，之后 echo 才可能出）。
- `docs/playtest-newtext/u-mutiny.json` 的做法是 meta 直接写 `career:'军人'` + 种 `mutiny`，这个组合在正常游戏里不存在，因此该夹具的「通过」是假阳性。建议要么把 echo 改成「`mutiny` 且不再是军人/或矿工」并改写正文的「名册折痕」指向，要么补一条真正能二次入伍的链并加测试。

---

## P1 — 高优先级（内容/逻辑错误，应在本轮修）

### P1-1. 随机迁移「搬到 X」不更新 `settlement`（也不更新 `district`），搬家后聚落类型错到死
- 位置：`src/data/migrationEvent.ts:44-50` 的 r 只做 `st.place = p` + `moved` flag，没有同步 `settlement`（跨国分支 `:58-63` 反而是对的，四元组齐了）。
- 影响：`state.ts:32-45` 的 `settlementOf` 在乌萨斯会因 `s.settlement==='mobile'` 直接返回 mobile（优先于地名字判断）；在维多利亚，非乡野地名直接返回 `s.settlement`（兜底值）。所以：
  - 模拟「乌萨斯·圣骏堡（settlement=mobile）→ 搬到苔原」：`place=苔原, settlement=mobile, settlementOf=mobile`。之后日常句会出现「城里在传，说这座城今年要往南挪一段」（`SETTLEMENT_DAILY.mobile`），且所有 `settlement:['town','wild']` 事件（矿难、荒野、季节等）不再触发。
  - 模拟「维多利亚·乡下（wild）→ 搬到小丘郡」：`settlementOf=wild`，轻工厂城市被当成荒地。
- 建议：抽取一个「地点→settlement」分类函数（或复用 `settlementOf` 语义），搬家时同时写 `place`、`district`、`settlement`；并给 `tests/migration-options.test.mjs` 加断言（目前它只验证 `s.place` 变了，见该文件 13 行）。

### P1-2. `echo_dp_kept` 的 flag 来源 `deep_pool_ledger` 实际只存在一个月窗口
- `echo_dp_kept`（`echoes.ts:35-42`）唯一来源是 `deep_pool_ledger` 的「留一手」（`victoria/tara.ts:195-206`，flag 在 `:205`）。该事件 `lifecycle:{from:[1099,1],to:[1100,12]}` 且 `cond` 要求 `career==='深池'`。
- 但 `src/engine/tick.ts:160-166` 在 `year>=1099` 的第一个 tick 就把深池/王庭军强制转流民。也就是说只有「1098.12→1099.1 那一次跨年 tick」可能抽到该事件；定向模拟 40 局（1098.1 起步、深池、留一手）只有 **1/40** 拿到 `dp_kept`。
- 后果：`echo_dp_kept` 对应的人生分支几乎不存在；夹具又是直接种 flag（`v-dp.json` meta `flags:['dp_kept']`），同样假阳性。建议把 `deep_pool_ledger` 的 lifecycle 前移到 1098.11–1098.12，或按 1099+ 的流民身份重写。

### P1-3. `echo_hilda` 的 `hilda_stay` 被两条互斥选择共用，正文会与玩家实际选择打架
- `hilda_move`「留下，但送他们一程」设 `hilda_stay`（`hilda.ts:28`，语义正确：送走队伍后留下）；但 `hilda_leave`「跟着」也设 `hilda_stay`（`hilda.ts:59`，语义是继续跟队）。同一 flag 两种相反事实。
- `echo_hilda` 的 stay 分支文本是「你送走队伍之后回到原来的地方。营地空了，火堆还是热的。」（`echoes.ts:79`）。从 `hilda_leave` 选「跟着」的玩家会读到与自己刚做的选择相反的追述。
- 另外 north 分支「队伍往南走之后，你在新的落脚点又听见了希尔达的名字」对已经跟着队伍走的追随者略重复（人就在队里）。建议拆 flag（如 `hilda_left` / `hilda_followed`）。

### P1-4. `echo_duke_ledger` 的正文前提在 2/3 个来源 flag 上不成立
- cond 读取 `ks_copy || ks_ledger2 || wl_names`（`echoes.ts:107`），文本却写「你抄过的那几页账」（`:108`）。
- `ks_copy`：`kastrel_ledger`「把账本抄一份」→ 成立。
- `ks_ledger2`：`duke_kastrel_port`「去查他们的货单」→ `货单`≠账，可勉强算「页」。
- `wl_names`：`duke_wellington_watch`「把看到的名字记下来」→ 记的是**人名**，不是账（`victoria/dukes.ts:74`）。玩家会读到「你抄过的那几页账，后来成了别人手里的东西」——他抄的是名字。
- 建议按 flag 分支写三种前置文本（与 `echo_new_ursus` 的多分支写法一致）。

### P1-5. `echo_council` 对「只在门外旁听」和「工人领袖」两种前置都硬套「两边都记得你、下一次投票站哪边」
- cond 读取 `cv_listen || mp_reform || union_lead`（`echoes.ts:116`）。
  - `cv_listen` 来自 `vic_council_vote`「去旁听」（`victoria/misc.ts:164`），正文明确「你站在门外听」——不存在「议会和工厂两边都记得你」。
  - `union_lead` 是工人停工领袖（`misc.ts:83`），被问「下一次投票打算站哪边」也不像工人会被问的话。
  - 只有 `mp_reform`（议员投给工人）贴合。
- 建议同样按 flag 分支，或把 cond 收窄到议员线。

### P1-6. B 类禁档结局忽略「当场死亡」：同一事件里死掉也能拿到「后来很多年」的结局
- `scholar_forbidden`（`generic.ts:1226-1234`）三个选项各有 `s.risk()` 死亡分支：交档案 25%（`被秘密处理`）、烧掉 35%（`在实验室里出了事故`）、查下去 45%（`被秘密处理`），但 flag 在死前就设置。
- `ending.ts:15-17` 的 `forbidden_burned/seeking/turned_in` 排在阵亡/意外规则之前，且文本是「后来很多年，你都记得……」「你的名字被写进了另一本册子」——玩家若在那一刻已死，结局按「活到后来」写，属于明显视角矛盾（尤其 `forbidden_burned` 的「后来很多年」）。
- 证据：`tests/ending-flags.test.mjs:11` 只造 flag、不模拟死亡；三个 `b-forbidden-*.json` 也只有 flag + 结局文本。建议给结局规则加 `!s.alive`/死因互斥，或让选项在死亡分支走另一条 flag。

### P1-7. B 类退休结局身份不符：军人/工人/矿工/农人也会读到「铺子、账本」
- `retire` 对所有职业开放（`generic.ts:488-494`，仅排除内卫），而 `retire_legacy` 的选项「把东西交给信得过的人」返回「你把**铺子和账本**交了出去」（`generic.ts:1254`），结局 `legacy_given` 原文照抄（`ending.ts:24`）；`retired_city` 也写「替人**看账**、跑腿、修东西」（`ending.ts:18`）。
- 对退役军人/矿工/农人/工人，这些物什与劳工身份不符；`retire_legacy` 事件本身还有「铺子、账本、手艺，或者只是几句做人的道理」的兜底（`:1251`），说明作者意识到要泛化，但两个退场文本没跟上。建议按 `retiredFrom` 分支（军人→旧军装/番号；矿工→矿灯；学者→笔记；商人→铺子账本）。

### P1-8. 伦敦入伍修复只覆盖 7 月；8–10 月选「去当兵」会得到无战役的军人和假台词
- 位置：`victoria/misc.ts:19-23`。事件 cond 是 `month 7..10`（`:20`），但选项只在 `s.month<=7` 时 `startCampaign('londinium_joint')`；`startCampaign` 对已过去的战役只会写「你到的时候，这件事已经过去了。」（`state.ts:398-401`）。
- 模拟：1098.9、乡下、无职业 → 选「去当兵」后 `career=军人, place=伦蒂尼姆, campaign=undefined`，而选项返回文本是「你上了前线……你守了**四个月**的城墙」。9/10 月入伍既无战役，也不可能有四个月。
- `tests/londinium-enlist.test.mjs` 只测 7 月（第 6 行 `s.month=7`），所以这个洞没被抓住。建议：把选项收窄到 `month===7`，或为 8–10 月设计「中途加入/留守」的替代文本与战役阶段跳转。

### P1-9. `blade_1102` 放行普通军人，触发时战役已过期，日志出现「已经过去了」+「你进了宫」矛盾
- `src/data/events/ursus/blade.ts:77-84` 的 cond 明确包含 `career==='军人' && place==='圣骏堡' && month>=2`；但 `blade_camp` 定义在 1102.2（`campaigns/ursus.ts:512-513`），1102.10 触发时 `startCampaign` 直接返回「你到的时候，这件事已经过去了。」
- `docs/playtest-newtext/u-mutiny.json` 里正好录到：1098?→1102.10 milestone「你到的时候，这件事已经过去了。」紧跟选项返回「你进了宫。阶前已经站满了人。」，而 final `campaign` 无。文案「刀不需要知道换的是谁」也是内卫口吻，放在普通军人身上跳。
- 建议：军人分支要么改月份窗（只在 1102.2 前后），要么改写为「赶到时已结束」的专属正文并且不调用 `startCampaign`。

### P1-10. 随机迁移目的地越过时代/国界：塔拉独立后仍可「搬到纳斯尔纱/威灵顿」，新乌萨斯仍可「搬到泽尔格勒」
- 维多利亚目的地直接用 `COUNTRIES['维多利亚'].places`（`countries.ts:21`），含 `纳斯尔纱`、`威灵顿`；`placesAt` 对维多利亚无年份过滤（`misc.ts:170-172`）。1098.11 后塔拉已独立（`docs/countries/维多利亚.md:33`），「搬到纳斯尔纱」实际是跨国，但 `migrationEvent.ts:44-50` 只改 `place`，国家仍是维多利亚。`docs/playtest-newtext/v-ss-radio.json` 已有 1102.10 从伦蒂尼姆「搬到纳斯尔纱」的实例。
- 乌萨斯：`placesAt` 对 `泽尔格勒` 只判 `year>=1101`（`misc.ts:166`），而泽尔格勒 1102 年即被炮轰废弃（`docs/countries/乌萨斯.md:81`、`canon.ts:26` 注明 to 1102.12）。1102 年 2 月后仍可能抽到「搬到泽尔格勒」。
- 建议：随年份裁剪目的地（塔拉城市 1098.11 后要么移除、要么走跨国分支并改 `country`；泽尔格勒 1102 后移除），并在 `migration-options` 测试里按年份断言。

### P1-11. 文档写希尔达「北上」，代码写「往南」，语料是「往北方去了」
- `docs/countries/乌萨斯.md:56,101,132` 三处写「北上」，`src/data/events/ursus/hilda.ts:6` 文件头也写「1101 北上」；但同文件正文 `hilda_move`（`hilda.ts:24,27`）、`hilda_march_1101`（`:111`）和 `campaigns/ursus.ts:892` 全写「往南」，新增的 `echo_hilda`（`echoes.ts:78`）也继承了「队伍往南走」。
- 语料里 `corpus/text_data.json` 键 360：「那伙感染者……大部队应该已经往**北方**去了」；文档的「北上」与语料一致，代码方向相反。这不是纯文档问题：`hilda_march` 战役第 4 段「到**南边**的时候」、过河等描写都建立在错误方向上，需要先定 canon 再统一改（若确认 canon 为南，则文档与文件头必须改，反之代码改）。

### P1-12. 迁移选项每次渲染都消耗生命 RNG，但没有 draws 记账，回放会错位
- `migrationEvent.ts:33-52` 的 `choices` 函数内部调用两次 `s.rng()`（`:37-40`）。`src/ui/app.ts:141` 与 `:149`（`choiceList`→`resolveChoices`）会在同一屏各调用一次，即一次展示消耗 4 个随机数；`tools/replay-life.mjs` 只解析一次且 `draws` 未记录（`:18,25`），跨过迁移事件后随机序列偏移。
- 若维持随机目的地，建议把抽签结果写进 `pending`/trace，或让 `draws` 记录到回放 JSON；否则改成静态候选（如按年份取两处）以保回放可用。

---

## P2 — 中低优先级（不影响主流程，但建议本轮或下轮修）

1. **echo 缺少地点/年份闸门导致的语境错位**：`echo_glasgow`（`echoes.ts:86-93`）cond 从 1098 开始，但「诺伯特区重建」在 1098.10 战后（1098.12 格拉斯哥帮才回诺伯特区）；1098.7 触发时正文早于事实。`echo_fire_returned`/`echo_dp_kept`（Tara 仪式）没有 `place`/国家里的塔拉限定，玩家搬到温德米尔/开斯特后仍会读到「街上的火盆」「守灵人」。`echo_reunion_split`（`:53-62`）无国家/地点闸门，且「九的人后来散在城里」与语料/技能锚点「1098.10 九带残部回乌萨斯」有张力。
2. **`echo_selfsave` 的「后来他们散了」早于项目自身设定**：自救军在 `vic_selfsave_1099`（1099.1）仍在活动（`selfsave.ts:78-85`），正文却把它当已解散；建议改成「换了个名字继续做」或把年份窗后移。
3. **`echo_new_ursus` 隐藏分支地点错**：来源 `new_ursus_purge` 在圣骏堡（`ursus/fall.ts:164-170`），echo 文本却写「留在旧城」（`echoes.ts:68`）；项目里的「旧城」特指切尔诺伯格旧城（`misc.ts:93`、`docs/countries/乌萨斯.md:79-80`）。应改为「留在圣骏堡」。
4. **`echo_registered` 覆盖不全**：`registered` 还会由拉特兰 `laterano_trial`/`laterano_escort`（`拉特兰.ts:14,94`）和跨国的 `quarantine`（`generic.ts:376`）设置，但 echo 只收乌萨斯/维多利亚（`echoes.ts:9`）。若是有意收窄可接受，否则应补国家或改 flag 名。
5. **迁移正文与 1099–1100 维多利亚重建期冲突**：`migrationEvent.ts:31` 写「这里的活越来越少，留下的人比走的人还少」，而项目自己的 1099 重建线写「工地缺人，工钱按天结」（`campaigns/victoria.ts:743`）。建议按国家/年份换劝迁理由。
6. **B 类结局与选项返回文本逐字重复**：`retired_city/retired_country/retired_friend/last_person/last_work/last_stay/legacy_given/legacy_none` 八条结局文本完全复制对应选项的 `return`（对照 `generic.ts:1243-1267` 与 `ending.ts:18-25`），玩家会在日志和结局页读到同一句，失去「结局收束」感。建议结局另写一句后日谈。
7. **`retire_last`「回出生地」可能跨国家且不改 `country`**：`generic.ts:1264` 只 `s.place=s.district||'乡下'`。一个从乌萨斯移民维多利亚的玩家会得到 `place='圣骏堡', country='维多利亚'`，之后被 `tick.ts:207-211` 静默改成「乡下」，与文本「你回了出生地。房子比记忆里小」矛盾；反向（维多利亚区名进乌萨斯）则不会被归一化。
8. **playtest 夹具的构造方式让结论偏乐观**：全部 12 个 C 类夹具都用 `s.flag()` 直接种 flag（`_tmp_newtext.mjs:28-37`），不演练前置选择，因此无法验证「echo 由前序选择自然导致」；B 类夹具只 `makeEnding`（`_tmp_newtext.mjs:40-46`），不演练 `retire_*` 事件；迁移夹具只测「出国」与「留在原地」（`_tmp_newtext.mjs:48-51`），恰好避开了本次新加的「搬到 X」路径。`_tmp_newtext.mjs`、`_tmp_echo_direct.mjs` 还留在仓库根目录，`echo-direct.json` 未进 `manifest.json`，`manifest.json` 的 b-* 条目也没有 `picks` 字段——建议把夹具生成固化成 `tools/` + 测试。
9. **测试覆盖不足以兜住上面 P0/P1**：`tests/flag-echo.test.mjs:6` 只 `String(e.cond).includes("has('flag')")`；`tests/migration-options.test.mjs:13` 只查 `place` 变化；`tests/londinium-enlist.test.mjs:6` 只测 7 月；`tests/ending-flags.test.mjs:11` 只造 flag 不跑事件。建议至少补：特殊职业内 echo 的定向可达测试、搬家后 `settlementOf` 断言、8–10 月入伍断言、死亡与 forbidden 结局互斥断言。
10. **随机迁移的跨国目的地地理牵强**：维多利亚→乌萨斯的唯一出国选项固定为「乌卡边境」（`victoria/misc.ts:99-104`）。`乌卡边境` 是乌萨斯—卡西米尔方向的边境（项目里整合运动农庄线，见 `docs/countries/乌萨斯.md:85`、技能 anchor 14），与维多利亚不接壤；写成「过了边境」会让人误以为维多利亚北边就是乌卡边境。建议改去「圣骏堡/新城」或改写为「辗转两个月到了乌卡边境」。
11. **`ursus_move` 的「搬到某座移动城市」与 `settlementOf` 的 mobile 判定**：这条本身没问题（目的地是 mobile），但和 P1-1 叠加时，「从乡野搬到某座移动城市」会把 `settlement` 留成 wild，导致移动城市被当荒野刷日常（同上，合并修）。

---

## 没有问题的类别（明确结论）

- **专名与人物身份**：`hilda_kingdom` 里的「希尔达 / 塔伊西亚 / 佐莱达 / 卡特斯」均能在 `corpus/text_data.json`（键 360、361、380、obt/main/level_main_17-*）找到对应人物与性格，佐莱达「笑了一声/真无聊的答案」符合语料中轻佻毒舌的定位；`hilda_kingdom` 的「天国」问句也对应语料「前往天国」。本轮 12 个 echo 与 B 类结局未发现新的、语料查不到的专名。
- **`echo_fire_returned` / `echo_hid_tara`**：前置（`tara.ts:94` 的还火、`tara.ts:21` 的藏人）与 echo 正文、选项一一对应，语气（守灵人、柴房、灰）符合项目既有文风，未发现专名或时间错误（仅 P2-1 的地点闸门偏宽）。
- **B 类禁档三条的标题与意象**：`烧掉的那一页/查到底的人/配合调查` 与 `scholar_forbidden` 的档案、无名房间、「三年前被宣布自愿退学的人」对得上，问题只在 P1-6 的死亡互斥。
- **7 月的伦敦入伍路径**：`londinium_1098`「去当兵」→ `career=军人 / place=伦蒂尼姆 / campaign=londinium_joint`，opener 走 `guard` 视角「你在城防军的名册上。名册很旧，人换了好几茬。」（`perspective.ts:260`、`campaigns/victoria.ts:358-365`），与 fixture 及 `tests/londinium-enlist.test.mjs` 一致，路径合理；问题只在 8–10 月分支（P1-8）。
- **迁移的跨国分支记账**：`migrationEvent.ts:58-63` 同时写 `country/district/place/settlement`，与技能规则 13 一致；问题只在 domestic 搬家（P1-1）。
- **两份国家文档的主体时间线**：`docs/countries/乌萨斯.md` 的 1072/1076/1096/1102 节点、`docs/countries/维多利亚.md` 的 1097–1099 节点与 `src/data/timeline.ts`、`canon.ts` 基本对齐（阿勒黛 1098.10、爱布拉娜 1098.11、梅杰 1098.12 等），未发现新的时间硬错；唯一硬矛盾是 P1-11 的希尔达方向。playtest 日志里除 P1-9 的 `blade_camp` 过期提示外，没有发现日期倒序或世界线跳变。

---

## 复现与证据（本轮实际执行）
- 引擎模拟脚本：`dist/engine` + `dist/data/events`，每组 60 局，起点/职业/flag 与 `docs/playtest-newtext` 对应夹具一致；输出见上文数字。
- 迁移记账：`createLife({country:'乌萨斯', place:'圣骏堡'})` → `ursus_move`「搬到苔原」→ `settlementOf()==='mobile'`。
- 入伍/战役：`londinium_1098` 1098.9 选「去当兵」→ `campaign===undefined`；`blade_1102` 1102.10 圣骏堡军人 → `campaign===undefined` + 「已经过去了」。
- 现有回归：`node tests/flag-echo.test.mjs`、`tests/ending-flags.test.mjs`、`tests/migration-options.test.mjs`、`tests/londinium-enlist.test.mjs`、`tools/audit-place.mjs` 均通过——说明这些检查确实没覆盖到 P0/P1 的可达性与记账问题。
