# 泰拉一生 · Born in Terra

一个《明日方舟》世界观下的文字人生模拟器：随机出生在泰拉，按年长大、择业、经历天灾与战争，最后得到一段被记下来的结局。
**更新计划：**谢拉格完善中。接下来做拉特兰/米诺斯等剧情相对独立的地方，卡兹戴尔可能要等到最后。同时罗德岛巴别塔事件链也没做

**English:** Terra Life Simulation — an Arknights-inspired text life simulator in TypeScript: born on Terra, grow up year by year, choose a career, live through disasters and wars, and leave behind a recorded life.

**在线版：** https://rickardrk.github.io/TerraLifeSimulation/  
**源码：** https://github.com/RickardRK/TerraLifeSimulation  
**当前可玩：** 乌萨斯 / 维多利亚 / 谢拉格

> 非官方同人作品，与《明日方舟》及鹰角网络无关。代码 MIT，原创文字 CC BY-NC-SA 4.0；官方素材权利归原权利人，详见 [NOTICE](NOTICE)。
> vibecoding占主要部分。 缓慢更新中

## 现在有什么

- 597 个事件，42 场战役，193 个战役阶段
- 乌萨斯、维多利亚、谢拉格三条可玩国家线
- 职业、阶层、种族、家庭与出身影响事件池
- 战役系统：切城、泽尔格勒、伦蒂尼姆、风雪过境、银心湖列车、雪山降临
- 世界线、人物活跃期、历史时间窗
- seed + 全部选择的回放
- 内容审计、重复统计、基线回归
- 单文件离线版 + 多文件静态站点
- 手机竖屏 / 横屏自适应，移动端有独立地图入口
- 结算页自动生成人生总结：出生、职业、真实选择、战役、亲历历史与身后事
- 选择框提供自动选择按钮；仍显示 ☠ 风险提示，但自动选择不规避死亡选项
- 字号 A− / A+ 三档适配，桌面和手机都可调

## 玩家操作

- 时间按年推进，重大选择会暂停
- 左侧是数值与职业进度，中间是人生日志
- 右下角是局部地图，可展开全屏观测图
- 死亡原因会写在结局页
- 相同 seed + 相同选择 = 相同一生

## 本地运行

要求 Node.js 24（构建使用 `node:module.stripTypeScriptTypes`）。

```bash
# 只构建 dist/
npm run build

# 构建并生成单文件版 泰拉一生.html
npm run bundle

# 构建发布目录 release/
npm run site
```

打开：

- `泰拉一生.html`：单文件离线版
- `release/index.html`：多文件站点

本地开发服务器：

```bash
npm run serve
```

## 检查

```bash
npm run check        # 全量回归 + 审计
npm run audit-content # 内容硬规则
npm run audit-repeat  # 全事件重复统计
```

`npm run check` 会构建、跑全部回归与审计工具，输出内容审计和覆盖率报告。

## 源码结构

```text
src/
  engine/      每月结算：state / tick / events / ending
  data/
    events/    按国家分片的事件
    packs/     CountryPack：ursus / victoria / kjerag
    campaigns/ 战役定义
    timeline.ts 年表
    careers.ts / countries.ts / careerTables.ts
  ui/          页面渲染与交互
build.mjs      TS → dist
bundle.mjs     dist → 单文件 HTML
tools/         构建、审计、文档生成
tests/         回归测试
docs/          国家设定、事件规范、审计报告
.github/       CI / GitHub Pages
```

### 加事件前先看

- [事件条件写法规范](docs/CONDITION_STYLE.md)
- [国家事件分片标准](docs/COUNTRY_EVENT_LAYOUT.md)
- [谢拉格事件规范](docs/countries/谢拉格事件规范.md)
- [国家大框：乌萨斯](docs/countries/乌萨斯.md) / [维多利亚](docs/countries/维多利亚.md) / [谢拉格](docs/countries/谢拉格.md)

## 部署

GitHub Pages 由 GitHub Actions 部署 `release/`：

1. 推送到 `main`
2. 仓库 Settings → Pages → Source 选择 **GitHub Actions**
3. 等 `Deploy Pages` workflow 完成

迁移说明见 [PUBLISHING.md](PUBLISHING.md)。

本地发布目录：

```text
release/
  index.html
  assets/styles.css
  assets/app.js
```

## 数据与语料

- 事件/战役/年表源码在 `src/`，是唯一事实来源
- `dist/`、`release/`、`泰拉一生.html` 都是构建产物，不要手改
- 剧情语料 `corpus/` 不随仓库分发，也不在开源授权内；本地由 `tools/fetch-corpus.ps1` 从 [ArknightsSearch-resource](https://github.com/ArknightsSearch/ArknightsSearch-resource) 下载
- 地图坐标是示意关系，不是精确国界；部分标志来自 PRTS，见 [NOTICE](NOTICE)

## 许可

- **代码**：MIT，见 [LICENSE](LICENSE)
- **原创事件文本/设定/文档**：CC BY-NC-SA 4.0，见 [LICENSE-CONTENT.md](LICENSE-CONTENT.md)
- **《明日方舟》官方素材/专名**：权利归原权利人；本项目不授予相关权利，见 [NOTICE](NOTICE)

欢迎 issue / PR。加事件、修国家线、补审计都欢迎，但请先读 [CONTRIBUTING.md](CONTRIBUTING.md)。
