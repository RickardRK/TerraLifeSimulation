# 新文字审查修复记录

依据：
- [review-player.md](review-player.md)
- [review-lore.md](review-lore.md)
- [review-logic.md](review-logic.md)
- [echo-direct.json](echo-direct.json) 与本轮 playtest 日志

## 已修
- P0：死亡不再落到职业/身份结局；死亡结局按阵亡/清算/病伤/天灾分类，史书之外只做收束。
- P1：迁移地点补 settlement/district、跨国文本去掉“直接接壤”；伦敦入伍限定 16 岁；感染清查排除军人/内卫/干员；调令/回出生地同步地点与聚落。

- P0：echo_hilda / echo_selfsave 被职业白名单过滤；echo_ 加入 FACTION_EVENT，echo_hilda 加入 HILDA_EVENTS；
- P0：reunion_exodus「去新政府做事」现在脱职转文官；
- P0：echo_mutiny 去掉“必须军人”条件，矿工也能读；
- P1：迁移国内搬家同步 settlement/district；目的地按年份裁剪；随机改为稳定哈希；
- P1：伦敦 8–10 月入伍改写为“补进守城队”，不启动已过去的战役；
- P1：deep_pool_ledger 窗口前移到 1098.11–12；
- P1：希尔达方向统一为北；hilda_stay/hilda_followed 拆分；
- P1：echo 文本按来源 flag 分支；echo_new_ursus 地点改为圣骏堡；
- P1：B 结局按禁档 > 最后一件事 > 遗产 > 住哪 > 普通退休排序，死亡不被覆盖；
- P1：blade_1102 普通军人只在 1102.2 触发；
- P1：退休/遗产结局文本去掉“铺子账本”的身份错位。

## 仍待处理（P2）

- echo_glasgow / echo_fire_returned 等地点闸门可再收窄；
- B 结局有部分文本仍与选项返回句重复；
- 部分 playtest 夹具仍是手动注入 flag；
- 迁移跨国去乌卡边境的地理过渡需改写；
- 低语料报告 105 条仍需逐条抽审。

## 验证

- npm run check 73 步 exit 0
- echo 可达性、迁移 settlement、9 月入伍、结局死亡优先级均有新回归
