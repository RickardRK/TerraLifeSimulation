# 审查清单（当前）

## 已在 `npm run check`

- 基础：build / bundle / UI / 成就 / 引擎 / 系统
- 一致性：事件 id、条件、必然事件
- 战役：重叠、阶段时间、时间守卫、日期、覆盖目标
- 状态：地点、聚落、canon、时间文本、角色矩阵、编年史因果
- 条件写法：atPlace / inYears / careerIn
- 叙事-状态契约：上车/参军/进城/出国/退役/报名/战场
- 选择效果：合法地点/国家/定居类型、跨国成套更新、**地点在当年是否有效**（audit-choice-effects）
- 迁移：乌萨斯/维多利亚随机迁移
- 专项：切城征召、伦蒂尼姆入伍、骑士退役、第一集团军试爆
- 日常分类：幼儿不读城市标签（daily-age）
- 回放：固定 seed + 选择回放

## 已通过但刚接入

- `audit-career`：职业与事件匹配
- `audit-campaigns`：战役时间线/重复触发
- `audit-perspective`：战役视角
- `audit-choice-effects`：选择效果合法性（已接入）

## 仍未接入 / 待处理

- 跨国更新只检查同一条 effect 内是否有 country/place/settlement/district，不检查顺序和条件分支。

- `audit-coverage`：9 场缺口已用目标状态补测；随机覆盖仍只有 306/522 事件，属正常内容缺口；
- `audit-flags`：44 个只设置未读取的 flag（B/C 已补读取，剩内卫/占位）；分类见 `FLAG_AUDIT.md`，明细见 `FLAG_DETAILS.md`；
- `audit-distribution`：整合运动 95.3% 空月（需补事件或调阈值）；
- `audit-fabrication`：105 条低语料重合事件；完整清单见 `FABRICATION_REPORT.md`，适合代理抽审。

## 下一步优先级

1. 战役覆盖 9 场：先标“互斥视角/背景”，再补真缺口；
2. flag 生命周期：删真悬空、读结局用、加战后 reset；
3. 整合运动空月；
4. 低语料重合事件代理抽审。
