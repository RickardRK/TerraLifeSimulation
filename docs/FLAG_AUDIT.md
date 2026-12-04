# Flag 审计（2026-11-28）

`node tools/audit-flags.mjs --all`：

- 设置 478 个 flag
- 读取 108 个
- 战役记录性 295 个
- 只设置、从未读取 44 个（B/C 已补读取）（明细/去留见 [FLAG_DETAILS.md](FLAG_DETAILS.md)）
- 只读取、从未设置 0 个

## 已处理

- B 类 11 个：已接入 `ending.ts`；
- C 类 20 个：已接入 `echo_*` 后续事件；
- 剩余 44 个：内卫记录 15 + 未分类/占位 29。

## 分类

### A. 内卫/主线记录 flag（15）

`blade_*` 系列主要是内卫线内部记录。后续要么在结局/UI 读取，要么删掉；不能留在事件里假装埋了伏笔。

### B. 通用结局/退休 flag（11）

`last_person` / `last_stay` / `last_work` / `legacy_*` / `retire_*` / `forbidden_*`：
像是为结局准备的，但 `ending.ts` 没读。需要决定：结局使用，或删除。

### C. 阵营/地点记录 flag（20）

`stay_vic` / `reunion_old` / `new_ursus_join` / `hilda_north` / `ss_outer` 等：
当前只是记录选择；如果没有后续条件读取，应改成日志文本或用于结局判定。

### D. 未分类/占位（29）

`registered` / `katorga` / `miners` / `mutiny` 等名字太泛，可能是早期占位；需要逐条确认是否还有后续事件应该读取。

## 建议

1. 先把 A/B 两类接到结局或明确删除；
2. C 类按战役/阵营补读取；
3. D 类逐条查历史用途；
4. 全部处理前不要把 `audit-flags` 设为 fail（只设置未读取有大量记录性误报）。
