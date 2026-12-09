import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 乌萨斯职业链：军人（增量链，旧 events 不动） */

export const URSUS_SOLDIER_TIER1: EventDef[] = [
  {
    id: 'ursus_soldier_t1', careerEntry: true, w: 9, pri: 1, once: true,
    settlement: ['town', 'wild'],
    cond: s => s.country === '乌萨斯' && s.career === '军人' && s.age >= 18
      && atCareerPlace(s),
    text: s => '你分到新兵连。教官不看你的名字，只看你的编号；第一课不是开铳，是站在雪地里等一个迟到的命令。',
    choices: [
      { t: '站到命令来为止', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); if (s.chance(0.1)) s.flag('career_favored'); s.add({ will: 3, vit: 2 }); return '你站到天黑。命令最后没有来，教官让你回去时，腿已经不听使唤。'; } },
      { t: '先把队列练熟，别等命令', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); if (s.chance(0.1)) s.flag('career_favored'); s.add({ know: 2, vit: 2 }); return '你把队列练到闭着眼也不会错。教官没有夸你，只把你的编号从末位往前挪了一格。'; } },
      { t: '去问老兵，命令为什么总迟到', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); if (s.chance(0.1)) s.flag('career_favored'); s.add({ know: 3, fars: 2, will: 1 }); return '老兵说：命令不是给你下的，是给上面的人下的。你听懂了半句，剩下的半句后来才懂。'; } }
    ]
  }
];
