import { atCareerPlace } from "../../../../../core/cond";
import type { EventDef } from '../../../../../../types';
import { atPlace, inYears } from '../../../../../core/cond';

/* 谢拉格职业生活：卫士（非晋升，不动 tier/after） */

export const GUARD_EVENTS: EventDef[] = [
  {
    id: 'kjerag_guard_gate_list', w: 6, once: true, pri: 1,
    settlement: ['town', 'wild'],
    cond: s => s.country === '谢拉格' && s.career === '卫士' && s.age >= 18
      && inYears(1092, 1103)(s)
      && atCareerPlace(s),
    text: s => '山门换防，名册上多出三辆车，口信里却只提了两辆。第三辆是图里卡姆来的，车帘压得很低，赶车的人说：你查名册，名册上没有我。',
    choices: [
      { t: '按名册拦下，等上面补文', r: s => { s.add({ will: 3, fame: 2, vit: -1 }); return '你把车拦在门外。上面补文到天亮才来，车里坐的是三族的信使；你挨了一顿骂，但名册上多了一行。'; } },
      { t: '看口信放行，记下车号', r: s => { s.add({ fars: 2, know: 2, will: 1 }); return '你放了车，把车号和赶车人的脸记了下来。后来那辆车在关口被查，你记的那一页成了凭证。'; } },
      { t: '把两辆车拦下，第三辆跟着走', r: s => { s.add({ fars: 3, will: 2, fame: -1 }); return '你拦了两辆，第三辆跟着它们一起进了山门。第二天，名册上多了一行，写着「随行车，待查」。'; } }
    ]
  },
  {
    id: 'kjerag_guard_rebuild_watch_1102', w: 6, once: true, pri: 1, lateOnly: true,
    settlement: ['town', 'wild'],
    cond: s => s.country === '谢拉格' && s.career === '卫士' && s.age >= 18
      && inYears(1102, 1103)(s)
      && atCareerPlace(s),
    text: s => '雪崩之后，山门的墙塌了一截，三族的救援队和喀兰贸易的车队都要从缺口过。上面让你守缺口，却没有说先放谁。',
    choices: [
      { t: '先放救援队，车队等一等', r: s => { s.add({ will: 3, fame: 3, wealth: -1 }); return '你先放了救援队。喀兰贸易的管事在山下等了两天，后来没有找你；三族的人却记住了你的名字。'; } },
      { t: '按先来后到，谁也别插队', r: s => { s.add({ know: 2, will: 2, fame: 1 }); return '你按先来后到放行。救援队和车队都骂你死板，但缺口前没有打起来。'; } },
      { t: '把缺口封死，只留一条小路', r: s => { s.add({ fars: 3, will: 2, vit: -1 }); return '你把大缺口封死，只留一条小路。车队绕了远路，救援队却从雪里抢回了几个人。'; } }
    ]
  }
];
