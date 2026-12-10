import type { EventDef } from "../../../types";
import { atPlace } from "../../core/cond";
import { kzUnionActive, kzUnionYear } from "../../world/kazimierz";

/* 大骑士领生命周期：赛期三座联合城并入，赛后一个月脱离。 */
export const KZ_UNION: EventDef[] = [
  {
    id: 'kazimierz_union_open', w: 7, once: false, cooldown: 3, lateOnly: true, climate: ['cold','temperate'],
    cond: s => s.country === '卡西米尔' && s.age >= 16 && kzUnionActive(s) && atPlace(['卡瓦莱利亚基'])(s),
    text: s => '特锦赛年，三座城市并进了大骑士领。卡瓦莱利亚基一夜之间多出几条街，街上全是外来的旗子和口音。',
    choices: [
      { t: '去联合城找活', r: s => { s.place='联合城'; s.settlement='mobile'; s.add({fars:2,know:1,wealth:1}); return '你去了联合城。这里的路是新的，连路牌都还没钉牢；到处在招人。'; } },
      { t: '留在核心城', r: s => { s.add({will:1,wealth:1}); return '你留在核心城。外面的热闹像隔着一层玻璃，看得见，挤不进去。'; } }
    ]
  },
  {
    id: 'kazimierz_union_close', w: 7, once: false, cooldown: 3, lateOnly: true, climate: ['cold','temperate'],
    cond: s => s.country === '卡西米尔' && s.place === '联合城' && !kzUnionYear(s.year),
    text: s => '特锦赛结束。联合城开始拆接，航线工程师的人上了塔。你住的那条街，下个月就要回到原来的航线上。',
    choices: [
      { t: '回核心城', r: s => { s.place='卡瓦莱利亚基'; s.settlement='town'; s.flag('transferred'); s.add({know:2,will:1}); return '你搬回核心城。回头时，联合城已经在动了。'; } },
      { t: '跟着城走', r: s => { s.place='某座移动城市'; s.settlement='mobile'; s.flag('transferred'); s.add({fars:3,will:2,wealth:-1}); return '你跟着城走了。新地方的名字你以前没听过。'; } }
    ]
  }
];
