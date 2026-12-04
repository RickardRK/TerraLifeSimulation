# 下一步计划（2026-11-29）

## 已完成 / 当前状态

- `npm run check` 73 步 exit 0；事件 534；站点 release/ 由 `npm run site` 生成。
- 乌萨斯/维多利亚国家大框、事件矩阵、条件写法规范、迁移工厂已建立。
- B 类 11 个退休/禁档 flag 已接入结局；C 类 20 个 flag 已接入 echo 事件；剩余 44 个 flag（15 内卫 + 29 占位）。
- 子代理 `newtext-lore` / `newtext-logic` / `player-pass` 已完成一轮审查；P0 与主要 P1 已修。

## 架构进度（2026-11-29）

- ✅ Phase 0：U/V 80 局基线、`audit-careers` 报告；
- ✅ Phase 1：CountryPack 接口/注册表、Kjerag active、U/V legacy adapter；
- ✅ Phase 2：职业池唯一来源 / 工匠合并 / 议员入口 / 教官顾问路线 / strict 职业审计；
- ✅ Phase 3：U/V identity/geography 接 pack；
- ✅ U/V identity/geography 已接 pack；
- ✅ U/V 历史/地理 tick 规则接 pack；
- ✅ U/V 事件目录迁入 pack；
- ✅ U/V/塔拉战役迁 pack；
- ✅ other.ts 已拆；legacy 已移除；
- 下一阶段：内容扩充与审计，不再是架构迁移。

## 原则

- 任何“加入/辞职/退役/迁移/参战/登记”都必须落 career/flag/place/settlement/army 中至少一项；
- 下游事件必须读取对应 token，不能只查旧职业；
- 文案不能只加属性；不可逆承诺要写状态。
- 审校代理必须按真实玩家六问走，不能只跑 check。

## 阶段 1：自然轨迹复跑（最高优先）

目标：不再用 `s.flag()` 注入状态，跑出 5 份真实人生，覆盖：
- 希尔达追随者 → echo_hilda；
- 整合运动 → reunion_exodus → 文官 → echo_new_ursus；
- 深池 → deep_pool_ledger → 流民 → echo_dp_kept；
- 自救军 → ss_radio → echo_selfsave；
- 退休 → retire_morning/legacy/last → B 结局。

验收：每份日志能回答“我是谁/上一条选择改了什么/下一事件为何认我/是否重复/哪里不对/应落什么状态”，且无 P0/P1。

## 阶段 2：44 个剩余 flag

- 15 个 blade_*：接内卫结局/战后记录，或删除；
- 29 个 D 类占位：逐条判断“有后续”则补读取，否则改日志/删除；
- 禁止新增只设置不读取的 flag；`audit-flags` 只设置未读取数必须继续下降。

## 阶段 3：文字与世界观

- 105 条低语料重合事件按国家/职业分批抽审；优先历史/主线；
- echo 选项要产生后续状态，不能只加属性；
- B 结局避免复读选项返回句；
- 迁移跨国地理、伦敦入伍、军队/衙门/工人措辞逐项复查。

## 阶段 4：内容缺口

- 整合运动 95.3% 空月：补 1097–1102 事件，或明确这是“组织低活跃期”并调阈值；
- 检查 `audit-coverage` 目标状态表，新战役必须补目标入口；
- 塔拉/纳斯尔纱等迁移目的地的年份与国界。

## 阶段 5：谢拉格（已开始）

- 已加 5 个身份事件 + 3 个家族工人事件（累计 22 个）+ 圣山大典战役，谢拉格进入可玩；
- 身份：64% 三大家族、36% 山民；家族是势力归属，不拼姓氏；
- 地理：图里卡姆（事实首都/唯一口岸）+ 希瓦艾什/佩尔罗契/布朗陶领地 + 山区；
- 职业：8 类；矿工并入工人，雪猎并入猎人；按家族分工人事件；
- 下一步补 20–30 事件、三族/蔓珠院分支、1100/1101 战役。

## 旧阶段：谢拉格

- 先做 1090–1097 普通人垂直切片：2–3 职业、20–30 事件、1 场圣山大典；
- 复用 `makeMigrationEvent`、条件 helper、choice-effects 契约；
- 跑 50 份日志后再扩战役；不要先铺 1101。

## 阶段 6：发布

- 每次源码改动：`npm run check` → `npm run site`；
- 上传 `release/index.html` + `release/assets/`；
- 构建戳写入交付说明，旧截图先核对构建时间。
