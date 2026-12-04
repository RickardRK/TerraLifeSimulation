# 贡献指南

## 环境

- Node.js 24+
- 无需安装第三方依赖（项目只使用 Node 内置模块）
- 不要求本地有 `corpus/`；只有 `npm run audit-text` 等语料核查工具需要

## 开始

```bash
npm run check
npm run site
```

## 提交前

至少跑：

```bash
npm run check
```

新增事件或战役时，同时补一条对应回归，优先放在 `tests/` 下已有的同类测试里。

## 事件约定

- 地点用 `atPlace([...])`，年份用 `inYears(...)`，职业用 `careerIn([...])`
- 事件 id 用国家前缀，例如 `kjerag_` / `vic_` / `ursus_`
- 不要替代国家领袖、圣女、关键 NPC 的剧情位置
- 时间线拿不准时，宁可写成模糊时间，不要编一个精确日期
- 新增数据模块要登记到 `bundle.mjs` 的 ORDER 列表
- 文案要过“谁在说、对谁说、这个阶层知不知道”的检查

## 内容审计

`npm run audit-content` 会检查已知的军制、职级、时间窗、国家条件、重复触发等硬规则。  
`npm run audit-repeat` 会跑一批人生统计事件重复，输出到 `docs/event-repeat-report.md`。

审稿子代理只用于语义、语感和信息权限；能用规则判定的不要靠人眼。

## 许可

提交即表示你同意将代码按 MIT、原创文字按 CC BY-NC-SA 4.0 授权；不要提交无授权的第三方素材或剧情语料。
