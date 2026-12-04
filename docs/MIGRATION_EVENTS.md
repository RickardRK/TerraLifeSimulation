# 迁移事件统一写法

所有国家共用 `src/data/migrationEvent.ts` 的 `makeMigrationEvent`。

## 为什么

原来乌萨斯/维多利亚各写一份：

- 维多利亚选项固定（搬去伦蒂尼姆/小丘郡/过境）；
- 乌萨斯随机两个国内目的地；
- 跨国旗标、地点、定居类型不一致。

现在统一为：

- 国内随机两个**不重复**目的地；
- 固定“留在原地”；
- 可选跨国；
- 统一设置 `place`、`country`、`settlement`、`moved`；
- 统一文本格式“你在 X 住了很久……”。

## 用法

```ts
import { makeMigrationEvent } from "../../migrationEvent";

makeMigrationEvent({
  id: 'kjerag_move',
  country: '谢拉格',
  age: 18,
  abroad: {
    country: '乌萨斯',
    place: '乌卡边境',
    settlement: 'wild',
    label: '乌萨斯',
    text: '你过了边境，去了乌卡边境。'
  }
})
```

可选：

- `destinations`: 显式目的地池；不传则用 `placesAt(country, year)`；
- `excludeCareers`: 默认 `['军人','内卫']`；
- `placeFallback`: 当前地点是池子里唯一地点时的兜底。

## 国家接入清单

1. 在 `countries.ts` 注册国家与 `places`；
2. 确认 `placesAt(country, year)` 能返回该国的地点；
3. 在事件文件里调用 `makeMigrationEvent`；
4. 如允许跨国，配置 `abroad`，同时设置国家/地点/定居类型；
5. 给迁移事件加测试：至少验证随机选项、搬家改 `place`、跨国改 `country`。

## 测试

`tests/migration-options.test.mjs` 已覆盖乌萨斯/维多利亚：

- 25 个种子内出现多个随机搬家选项；
- 搬家后 `place` 改变；
- 跨国选项存在且能改 `country`。

新增国家时复制这个测试结构即可。
