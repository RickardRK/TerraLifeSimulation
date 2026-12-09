import { atCareerPlace } from "../../../../../core/cond";
import type { EventDef } from '../../../../../../types';
import { atPlace, inYears } from '../../../../../core/cond';

/* 谢拉格职业生活：牧民（非晋升，不动 tier/after） */

export const HERDER_EVENTS: EventDef[] = [
  {
    id: 'kjerag_herder_lost_flock', w: 7, once: true, pri: 1,
    settlement: ['town', 'wild'],
    cond: s => s.country === '谢拉格' && s.career === '牧民' && s.age >= 16
      && inYears(1092, 1103)(s)
      && atCareerPlace(s),
    text: s => '入冬第一场雪后，牧群少了一只。雪把蹄印盖了一半，族里的人说，等雪停再找。',
    choices: [
      { t: '顺着半截蹄印去找', r: s => { s.add({ fars: 3, will: 2 }); if (s.risk(0.2)) { s.add({ vit: -4 }); return '你找到那只兽时，它已经冻硬了。回来的路上，你也差点没找到路。'; } return '你在背风坡找到了它。它还活着，只是不肯走；你把它背了回来。'; } },
      { t: '叫上族里的人一起找', r: s => { s.add({ fame: 2, will: 2, wealth: -1 }); return '你们沿着雪线找了一天。兽没找到，倒是在背风坡下发现一处雪薄草厚的地方；族里把明年轮牧的界往那边挪了半里。'; } },
      { t: '不找了，先把剩下的群赶回去', r: s => { s.add({ know: 2, wealth: 1, will: 1 }); return '你没有再找。剩下的群保住了，那只兽的名字后来没人再提。'; } }
    ]
  },
  {
    id: 'kjerag_herder_boundary_1100', w: 6, once: true, pri: 1,
    settlement: ['town', 'wild'],
    cond: s => s.country === '谢拉格' && s.career === '牧民' && s.age >= 18
      && inYears(1098, 1101)(s)
      && atCareerPlace(s),
    text: s => '大典之后，三族重新量了界。界牌往你家的牧场里挪了半步，量地的人说是旧尺，不是新尺。',
    choices: [
      { t: '把界牌拔出来，等族里来问', r: s => { s.add({ will: 3, fame: 2, wealth: -1 }); return '你把界牌拔了。族里来了两趟，最后把尺子重新量了一遍。'; } },
      { t: '认下这半步，先把冬牧场保住', r: s => { s.add({ fars: 2, will: 1, wealth: 1 }); return '你认了。界牌钉在新地方，只是每次赶群过界，你都得多走一段。'; } },
      { t: '把旧界和新界都记在册子上', r: s => { s.add({ know: 3, fars: 1 }); return '你把两套界都记了下来。后来族里再量地时，你的册子被借走了。'; } }
    ]
  }
];
