# 国家包架构：避免第三个屎山

## 现在为什么会成为屎山

1. **全球一张职业表**：`CAREERS` 54 个职业，国家列表、本地职业表、事件 setter 三套数据互相对不上；
2. **国家逻辑散在全局引擎**：`createLife`、`settlementOf` 里直接写 `if (country==='谢拉格')`；
3. **事件是跨国家的通用池**：`generic.ts` 里既写乌萨斯又写维多利亚，靠条件硬分流；
4. **flag 只是字符串**：没有命名空间，没有“设置者/读取者”声明；
5. **测试靠例外清单**：`ALLOW_*`、`ALLOW_JOB_WORD_*` 越来越长；
6. **新内容先加分支再补接口**：Kjerag 再按这个方式加，就会成为第三个。

## 目标：CountryPack

每个国家是一个包，引擎只认接口，不认国家名。

```text
src/data/packs/<slug>/
  index.ts        CountryPack 定义/注册
  identity.ts     家族/势力/出身/名字池
  geography.ts    地区/地点/年份/聚落
  careers.ts      本地职业/入口事件/晋升/结局
  events/
    identity.ts
    life.ts
    politics.ts
    after.ts
  campaign.ts     战役（可选）
  tokens.ts       命名空间 flag / arc 状态
```

### CountryPack 接口（草案）

```ts
interface CountryPack {
  id: string;
  name: string;
  playable: boolean;
  identity: {
    affiliations: AffiliationDef[];
    origins: OriginDef[];
    namePool: NamePool;
    birthText: (s: State) => string;
  };
  geography: {
    regions: RegionDef[];
    placesAt: (year: number) => PlaceDef[];
    settlementOf: (place: string) => Settlement;
  };
  careers: {
    defs: Record<string, LocalCareerDef>;
    entryEvents: string[];
    promotionTargets: Record<string, string[]>;
  };
  events: EventDef[];
  campaigns?: CampaignDef[];
  tokens?: TokenDef[];
}
```

## 四条硬规则

1. **引擎不写国家名**：`state.ts` / `tick.ts` / `events.ts` 不出现 `'乌萨斯'`/`'维多利亚'`/`'谢拉格'`，只通过 pack registry 取数据。
2. **职业必须有入口**：每个本地职业至少有 `entryEvents` 或 `legacy:true`；CI 里做 0 次抽样即失败。
3. **事件有归属**：每个事件属于一个 pack + 一个阶段（identity/life/politics/after），不准再往 generic 里塞国家级分支。
4. **token 有命名空间**：`kj.family.silverash`、`vic.arc.londinium`，声明 setter/reader；未读取的 token 只能显式 `record:true`。

## 迁移顺序（不要大爆炸）

### 阶段 0：冻结

- Kjerag 冻结在 22 个事件 + 1 战役，不再加临时分支；
- 所有新改动先加测试，后改数据。

### 阶段 1：先抽职业系统（收益最大）

- 把 `CAREERS` 拆成 `core` 通用职业 + `pack.careers` 本地职业；
- 把 `LOCAL_CAREERS`、国家 `careers`、事件 setter 统一成一张 `LocalCareerDef`；
- 加 `audit-careers`：入口/读取/结局/抽样四项，死职业为 error，不再 warn。

### 阶段 2：抽身份/地理

- `State.family` 改为通用 `identity { affiliation, origin }`；
- `createLife` 的国家分支移进 pack 的 `createIdentity()`；
- `settlementOf` / `placesAt` 从 pack 取。

### 阶段 3：事件迁移

- 先把 Kjerag 全部迁到一个 pack（它是新国家，最适合当样板）；
- 再把乌萨斯/维多利亚按 `identity → life → politics → after` 逐片迁；
- 每迁一片跑 golden replay + 400 局自然日志。

### 阶段 4：删旧层

- 删除 `generic.ts` 的国家分支、`ALLOW_*` 例外、国家硬编码；
- 删除全局 54 职业表，只保留 pack 注册表。

## 新国家验收门槛

```text
身份矩阵：势力 × 出身 × 阶层
地理：首都/领地/山区/边界，年份有效
职业：8–10 个，全部有入口
事件：20–30 个，分 4 片
战役：1 场，4 段
日志：50 份自然轨迹，无 P0/P1
死职业：0
```

## 立即可做的三件事

1. 写 `audit-careers`，把“死职业”从讨论变成 CI 错误；
2. 抽 `CountryPack` 接口，先只让 Kjerag 实现，U/V 暂不动；
3. 冻结 Kjerag 内容，先迁 `createLife`/`settlementOf` 的谢拉格分支。

## 落地状态（2026-11-29）

- ✅ Phase 0：新增 `tests/fixtures/phase0-baseline.json` + `tests/baseline.test.mjs`，固定 U/V 80 局轨迹；
- ✅ Phase 0：新增 `tools/audit-careers.mjs`，当前为报告模式（`--strict` 可阻断）；
- ✅ Phase 1：新增 `src/data/packs/types.ts`、`src/data/packs/index.ts`；
- ✅ Phase 1：Kjerag 为第一个 active pack（identity/geography 已接管）；
- ✅ Phase 1：U/V 为 legacy adapter，行为不变；
- ✅ `bundle.mjs` 已登记 pack 模块；
- ✅ Phase 2（部分）：新增职业池唯一来源、U/V 工匠合并、议员入口、strict 职业审计；
- ✅ 死职业：教官/顾问直接删除（无核心用途），保留 arc_instructor 军中事件；
- ✅ Phase 3：U/V identity/geography 已接 pack（出生、聚落、地点、日常、财富修正、流离、移动城市判定）；
- ✅ Phase 4a：U/V 历史/地理 tick 规则接 pack（泽尔格勒/切城、战争风险、军团分配、跨国地点归一化）；
- ✅ tick.ts 已无 U/V 业务分支；
- ✅ Phase 4d：forward / sarkaz_retreat / kjerag_assembly 全部拆入对应 pack；所有可玩国家均为 active pack，`legacy` 已删除；
- `perspective.ts` 保留为跨国家共享的「开场句内容层」，不再承担国家分支；
- ✅ Phase 4b：U/V 事件目录已迁入 `src/data/packs/ursus/events/` / `victoria/events/`；`events/index` 改接 pack；bundle 能发现 pack 事件目录；
- 下一阶段：内容扩充与审计；CountryPack 迁移已完成。
