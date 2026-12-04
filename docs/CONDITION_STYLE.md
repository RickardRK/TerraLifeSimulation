# 事件条件写法规范

事件 cond 只允许下面几种写法，避免同一个意思出现多种实现。

## 1. 地点

```ts
import { atPlace } from "../cond"; // 子目录用 ../../cond

atPlace(['圣骏堡', '切尔诺伯格'])(s)
```

- **必须柯里化**：`atPlace([...])(s)`；
- 不要写 `['圣骏堡'].includes(s.place)`；
- 单点精确匹配 `s.place === '圣骏堡'` 只在**明确不能匹配“圣骏堡·某座移动城市”**时使用；
- `s.place !== 'X'` 保持原样。

## 2. 年份

```ts
import { inYears } from "../cond";

inYears(1097, 1098)(s)   // 闭区间
```

- 范围一律 `inYears(a, b)(s)`；
- 单年可以 `s.year === 1096`；
- 不要写 `s.year >= 1097 && s.year <= 1098`。

## 3. 职业

```ts
import { careerIn } from "../cond";

careerIn(['军人', '内卫'])(s)
```

- 多职业一律 `careerIn([...])(s)`；
- 单职业可以 `s.career === '军人'`；
- 不要写 `['军人', '内卫'].includes(s.career)`；
- 不要写 `s.career === '军人' || s.career === '内卫'`。

## 4. 国家

```ts
s.country === '乌萨斯'
s.country === '维多利亚'
```

跨国家事件如需两边，用显式 `s.country === 'A' || s.country === 'B'`；不要用数组 `.includes(s.country)`。

## 5. 时间窗

- 史实事件用 `must: <年>`（可加 `month`）；
- 普通事件用 `inYears` / `s.year ===`；
- 战役入口用 `must + month`，月份必须和 CampaignDef 一致。

## 6. 视角与身份

- 职业身份用 `careerIn` / `s.career`；
- 玩家角色用事件 `roles`；
- 战役视角用 `perspectiveOf` / CampaignDef `perspOf`，不要临时在 cond 里重复一套；
- 组织身份用 `s.has('...')` 或专用 flag。

## 7. 审计

```bash
node tools/audit-cond-style.mjs
```

会报：

- 数组 `.includes(s.career)` / `.includes(s.place)`；
- `s.year >= ... && s.year <= ...`；
- 多职业 `||` 链；
- 裸调用 `atPlace([...])`。

已进 `npm run check`，不统一会直接失败。

## 8. 矩阵生成

矩阵工具同时支持 helper 和旧写法；但新代码必须用 helper，保证：

- 条件可读；
- 矩阵能解析；
- 审计能查；
- 不会因 `&&` / `||` 优先级出错。
