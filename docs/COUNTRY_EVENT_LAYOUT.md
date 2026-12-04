# 国家事件分片标准

以后每个国家都按同一结构拆，不再写 `src/data/events/<国家>.ts` 单文件。
统一标准：所有带 CountryPack 的国家事件都放在 `src/data/packs/<slug>/events/`。

参考实现：

- `src/data/packs/ursus/events/`
- `src/data/packs/victoria/events/`
- `src/data/packs/kjerag/events/`

## 目录

```text
src/data/packs/<slug>/events/
  identity.ts   身份：家族/阶层/出身/地域身份
  life.ts       日常：职业、地点、天气、普通人生
  politics.ts   时代：议会/战争/阵营/战役入口
  after.ts      余波：战后、迁居、晚年、时代收束
  index.ts      汇总导出 EVENTS
```

- `<slug>` 用英文小写：`ursus` / `victoria` / `kjerag` / `kazimierz` …
- 国家小、内容少时可以先只有 `identity.ts` + `life.ts`，但 `index.ts` 必须有。
- 战役入口放 `politics.ts`；不要塞进 `life.ts`。

## 文件约定

```ts
import type { EventDef } from "../../../types";
import { atPlace, careerIn, inYears } from "../../cond";

// 只导出本片；名字用国家前缀 + 片名，避免重复
export const KJ_EVENTS_IDENTITY: EventDef[] = [
  // event objects
];
```

`index.ts`：

```ts
import type { EventDef } from "../../../types";
import { KJ_EVENTS_IDENTITY } from './identity';
import { KJ_EVENTS_LIFE } from './life';
import { KJ_EVENTS_POLITICS } from './politics';
import { KJ_EVENTS_AFTER } from './after';

export const EVENTS: EventDef[] = [
  ...KJ_EVENTS_IDENTITY,
  ...KJ_EVENTS_LIFE,
  ...KJ_EVENTS_POLITICS,
  ...KJ_EVENTS_AFTER
];
```

## 接入 steps

1. 在 `src/data/events/index.ts` 加一行 `import { EVENTS as MOD<N> } from "../packs/<slug>/events/index";`；
2. 把 `MOD<N>` 展开进 `EVENTS`；
3. 不要手动登记 `bundle.mjs`——事件子目录有 `index.js` 会自动发现；
4. `build.mjs` → `consistency` → `audit-cond-style` → 对应国家回归 → `npm run check`。

## 最容易踩的坑

- 子目录里的提示符：`types` 是 `../../../types`，`cond` 是 `../../cond`；
- 数组里不要留下只带逗号的区块注释（`/* ... */,`），会生成空元素；
- 片文件只导出自己的数组，汇总只在 `index.ts` 做；
- 新国家先在 `countries.ts` 里定 family/region/places，再写 identity 事件，不要反过来。
