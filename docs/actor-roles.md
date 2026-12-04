# Actor 角色 schema

## 角色

- civilian
- soldier（军人/内卫）
- student
- noble（estate 贵族）
- infected
- retired

`actorOf(s)` 返回一个 Set；学生/贵族/感染者可以叠加。

## 选项

```ts
{ t: '回营，等集合号', roles: ['soldier'], r: ... }
```

不写 roles 的中性选项对所有人可见；角色化选项必须写，否则 `audit-role-matrix` 失败。

## 过滤

- 普通事件：`resolveChoices` 按 `Choice.roles` 过滤；
- 战役阶段：`pickEvent` 的战役分支同样过滤；
- `EventDef.roles` 可在事件级限制受众。

## 审计

`node tools/audit-role-matrix.mjs`：

- 静态扫描全部事件选项，抓漏写 roles 的角色化选项；
- 六类角色状态矩阵，抓越权选项和空选项。
