# TerraLifeSimulation 当前待办

> 最后更新：2026-12-08
> 当前状态：2026-12-09 全量 `npm run check` 通过；749 事件 / 41 战役 / 189 阶段。
> 历史项与已完成项：见 [completed-backlog.md](docs/completed-backlog.md)。

---

## 0. 工作规则

1. 一批只做一个主题。
2. 行为改动后重录 baseline/replay。
3. 非必要不跑全量。
4. 不主动 commit。
5. 用户手动改过的文本，不覆盖。

---

## P0：现在做

### A1. stablePick + eventUses

- [x] `stablePick`：同 seed + 事件 + 年月 + 次数 → 同一文本
- [x] 不消耗主 RNG，不受 UI 重绘影响
- [x] State 增加 `eventUses: Record<string, number>`
- [x] 内卫日常按 `eventUses` 做磨损文本

### B1. 关系网具名 NPC

- [x] 塔露拉 / 图林 / 希尔达 / 爱国者
- [x] 由 flag 映射，不再一直显示“旧队里的人/同路的人”
- [x] 优先级高，避免被 `slice(0,8)` 切掉

## P1：下一批

### C1. 维多利亚政体分支

- [x] 学者 / 工人 / 农人 / 商人（接 victoriaEra）
- [x] 贵族由战后/政体事件覆盖
- [x] 只给“跟制度直接打交道”的文本加分支
- [x] 不重写全套 T123

### D23 Phase 3–6：职业系统收口

- [x] Phase 3：裸流民降级已切到 leaveToRefugee（46 文件）
- [x] Phase 4：U/K T123 已切 atCareerPlace（21 文件，裸调用 0）
- [x] V 感染者可参军，U 仍禁止（已定）
- [x] V 军中感染事件 vic_infected_service
- [x] Phase 5：U/V 感染者、学生政策已接 canEnterCareer / infected_review / vic_infected_service
- [x] Phase 6：731 事件注册元数据审计通过

### D25 Phase C–E / D26：跨国规则落地

- [x] Phase C：travel / assignment 事件 + 到期返回 + host 事件
- [x] Phase D：商人/学者 T3 合法转移事件
- [x] Phase E：路线详情已显示 familyStatus
- [x] D26：无学校国家留学实现（最小闭环）
- [x] D31：目录重构（含 shim）
- [x] typecheck：582 → 0

### D11/D12/D13：职业文案

- [x] K 1090 前工人名为铁路上/铁路工/工段长（已定）
- [x] herder/hunter 补晚年版，monk 不补（已定）
- [x] K herder/hunter 晚年版
- [x] K 工人阶段名已统一为铁路上/铁路工/技工/工段长
- [x] T3 强制回读 T2（已定）
- [x] 按已定口径改 V/K T3：T2 flag 门禁已补
- [x] V T3 失败不降档，只给同档负收益（已定）
- [x] V T3 失败/成功分支负收益同档，不降档

### D7：乌萨斯职业地点统一层

- [x] U T123 接 atCareerPlace
- [x] careerTables.places 与事件地点单一来源（U 表已补）

## P1：系统级剩余

### D33. 外派政治 + visitor 战役

- [x] assignment_briefing
- [x] visitor_mission 事件链三段
- [x] U/V visitor 事件与 assignment_briefing

### D34. visitor 事件池

- [x] visitor_daily 1 条
- [x] visitor_business 1 条
- [x] visitor_academy 1 条

### D35. U 学者/文官气质

- [ ] U 学者不新增职业/支线，只改写现有 T2/T3 语境
- [ ] 学术项目、数据、署名、用途审查，弱化教学
- [ ] U 文官不新增职业，现有 T2/T3 加第三局/特辖局借调风味
- [ ] 窗口：第三局至 1102.3；特辖局 1102.4 起

## P2：关系网（暂缓）

### B2/B3. 关系动态/档案

- [ ] 暂缓：用户还没想好
- [ ] 不做持久 trust，不做死亡变灰，等设计

## P2：V 军中感染

### D32. V 感染者参军

- [x] 保留 V 感染者参军入口
- [x] 新增 `vic_infected_service`：上报 / 隐瞒 / 转后勤
- [x] 不自动清退，只有明确被发现/选择才转流民
- [x] U 保持禁止

## P2：数据目录分类

### D31. src/data 分类重构

优先级：P2，排在当前 P0/P1 之后，清理旧债之前。

理由：

- 纯工程重构，玩家不可见。
- 牵动约 30 个文件、相对 import、bundle ORDER、tests/tools 路径。
- 不能和内容/职业规则批次混做。

步骤：

- [x] 搬 `career/` / `core/` / `world/` / `meta/`，保留 shim
- [ ] build / consistency / career-registry / baseline / replay
- [x] 搬 `core/`
- [x] 搬 `world/`
- [x] `eventMeta.ts` → `meta/`
- [ ] 全绿后删除 shim
- [x] 方案：docs/data-layout.md

## P2：清理

- [x] 维多利亚残留矿工引用
- [ ] K clerk 早期死代码
- [x] typecheck：582 → 0

---

## 阻塞 / 暂缓

- [ ] D18 谢拉格出国上学完整版（等 D4/D5/D6 收口）
- [ ] D19 军校生 pre（暂缓）

---

## 当前不要做

- 不要用 Math.random()
- 不要给内卫加辞职/撤职/转行入口
- 不要把所有 1090+ 事件提前
- 不要在同一批里同时改 RNG、身份和文案

- [ ] 卡西米尔/谢拉格跨国职业入口：高阶学者去谢拉格支教、高阶商人开分公司（商人已做卡西米尔分公司，学者待做）。
