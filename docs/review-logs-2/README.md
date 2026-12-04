# 第二轮人生/战役审阅样本

## 目录

- `life-*.json`：24 份乌萨斯/维多利亚定向人生接续样本（从 1097–1102 某月接续，覆盖职业/阶层/军队/感染）。
- `campaigns/*.json`：33 场战役专项样本（直接进入战役，检查阶段/视角/选项）。
- `manifest.json`：24 人生样本的覆盖统计与缺口。
- `campaigns/manifest.json`：33 战役样本清单。

## 注意

- 定向样本在接续点被预置状态，出生到接续点之间没有个人事件。
- 不是所有日志都自然从出生跑到死亡；审阅时先看 meta.notes。
- 任务目标是找「一生轨迹逻辑」问题，不只是年份。

## 原始语料

- `corpus/text_data.json`，优先 `activities/act55side/*`、`activities/act18mini/*`、`activities/act51side/*` 等乌萨斯/维多利亚条目。
- 不确定时先定位章节/SS，再查 GitHub 上的剧情文本项目；引用来源写清。
