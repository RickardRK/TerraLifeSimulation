# 第二轮审校修复记录

## 输入

- 24 份人生日志 + 33 场战役专项样本：docs/review-logs-2/
- 乌萨斯报告：ursus-review.md
- 维多利亚报告：victoria-review.md
- 章节/SS/GitHub 索引：source-index.md

## 已修根因

1. 战役入口日志分裂
   - startCampaign 现在同时回写入口的 event/choice 条目；
   - 入口结果不再挂「第N阶段」，阶段从 1 开始；
   - 「战役结束了」移到最后一个结果之后；
   - 新增 trajectory-roots 回归。

2. 特殊职业锁吞转职
   - setCareer 从特殊职业转出时先清空旧职业；内卫仍保持唯一例外；
   - 学生加入深池/整合运动不再静默失败。

3. 兜底职业不看门槛/地点
   - no_career_fallback 改用 LOCAL_CAREERS：按 gate/places/estate 筛选；
   - 修复「首都农人」「无体魄矿工」「无学识学者」。

4. 事件窗口/地点
   - tulin_after / tulin_zerograd 收紧到 1102.1；
   - relkin_rumor 收紧到 1101；
   - army_seventh_border / ursus_border_town / ursus_miners_guerrilla 增加地点限制；
   - student_line 排除特殊职业；
   - 深池招募截止 1098.11；
   - 铁公爵观望事件截止 1098.9；
   - 维多利亚战报截止 1098.10；
   - 感染者复查推迟到 1100。

5. 战役日期
   - katorga 仍为 1101.12（避免日期审计回拨），阶段进入一月时自动跨年；
   - forward 入口限定 1102.2–3，晚到不启动。

6. 原文/状态细节
   - sarkaz_retreat 回城改为脱队流民；
   - 温德米尔战死不再写「女儿还在伦蒂尼姆」；
   - 明椒收尸改为无名萨卡兹姑娘；
   - 爱布拉娜 timeline 改为「带着死去的人离开，再没有回来」；
   - 商人进入 londinium_1099 改为 trade 视角，不再坐议会桌；
   - 撒卡兹撤军开场改为飞空艇阴影；
   - 塔拉/小丘郡地点与文本修正。

## 验证

`npm run check` 51 步 exit 0。

## 未完成 / 后续

- katorga 战役仍只有一个学生/工会混合文本，贵族视角只是入口被限制，未做完整 perspOf 分支；
- parliament_vote 阶段顺序、tara_rise 复用旧小丘郡文本、steam_armor 原创设定、royal_tomb 职业门槛；
- 部分 P2：初生文本/预设阶层、日常句职业池、转职日志命名、战役内「天/阶段」文案；
- 战役专项样本的 meta place/army 仍是构造数据，不是入口事件链。
