import { atCareerPlace } from "../../../../../core/cond";
import type { EventDef } from '../../../../../../types';
import { atPlace, inYears } from '../../../../../core/cond';

/* 谢拉格职业生活：猎人（非晋升，不动 tier/after） */

export const HUNTER_EVENTS: EventDef[] = [
  {
    id: 'kjerag_hunter_sealed_trail', w: 7, once: true, pri: 1,
    settlement: ['town', 'wild'],
    cond: s => s.country === '谢拉格' && s.career === '猎人' && s.age >= 16
      && inYears(1098, 1103)(s)
      && atCareerPlace(s),
    text: s => '佩尔罗契封了旧猎道，说是圣山的意思。封条贴了三天，村里的肉价就涨了。夜里有人来敲你的门，问你还认不认那条路。',
    choices: [
      { t: '不认，封条就是封条', r: s => { s.add({ will: 3, fame: 1, wealth: -1 }); return '你把来人挡在门外。第二天，村里有人说你胆小，也有人说你守规矩。'; } },
      { t: '带他们走一趟，只此一次', r: s => { s.add({ fars: 3, wealth: 2, fame: -1 }); if (s.risk(0.2)) { s.add({ vit: -3 }); return '你们夜里进了猎道。回来时，封条还在，你的靴子却湿透了。'; } return '你们走了一趟。肉分了，封条还在；没有人再提是谁带的路。'; } },
      { t: '把路指给他们，自己不去', r: s => { s.add({ fars: 2, know: 1, will: 1 }); return '你在地上画了路。他们走后，你把门口雪扫干净了。'; } }
    ]
  },
  {
    id: 'kjerag_hunter_old_road_1102', w: 6, once: true, pri: 1, lateOnly: true,
    settlement: ['wild'],
    cond: s => s.country === '谢拉格' && s.career === '猎人' && s.age >= 18
      && inYears(1102, 1103)(s)
      && atCareerPlace(s),
    text: s => '雪崩之后，旧猎道被雪压断了一截。族里说这条路以后不走了；可你在断口另一边看见了新的蹄印。',
    choices: [
      { t: '沿旧路走到断口，看看另一边', r: s => { s.add({ fars: 3, will: 2 }); return '你走到断口。另一边是新的雪，蹄印一直往山里去了；你没有跟。'; } },
      { t: '把断口标出来，免得别人误入', r: s => { s.add({ know: 2, fame: 2, will: 1 }); return '你把断口用石头和旧布标了出来。后来有人绕开那里，也有人骂你多事。'; } },
      { t: '回去告诉族里，旧路不能废', r: s => { s.add({ will: 3, fame: 1, wealth: -1 }); return '你回去说了。族里没有立刻回答，只让你明天再去看一眼。'; } }
    ]
  }
];
