# 自然轨迹复跑（选择驱动，不注入 flag）

目标：用真实选项走到目标分支，记录职业/地点/目标事件/结局。

结果：

- `hilda.json`：hilda_join → hilda_move → echo_hilda；
- `selfsave.json`：vic_selfsave_radio → echo_selfsave；
- `deep.json`：tara_deep_pool → deep_pool_ledger → echo_dp_kept；
- `move.json`：ursus_move 随机搬家；
- `retire`：800 个种子未自然抽到 `retire`，本轮仍需定向接续；这是事件概率/池子问题，不是注入 flag。

结论：4 条关键链已用自然选择跑通；下一轮补退休链的自然可达性（给 retire 更高 pri 或专门入口），并检查自然日志中的状态 diff。