import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 乌萨斯职业链：军人（增量链，旧 events 不动） */

export const URSUS_SOLDIER_TIER3: EventDef[] = [
  {
    id: 'ursus_soldier_t3', w: 6, pri: 1, once: true,
    settlement: ['town', 'wild'],
    cond: s => s.country === '乌萨斯' && s.career === '军人' && s.careerTier >= 2
      && s.age >= (s.has('career_favored') ? 24 : 26)
      && atCareerPlace(s)
      && s.fired.has('ursus_soldier_t2'),
    text: s => (s.has('career_favored') ? '上面有人点了你的名字，你比同批人早一步。' : '') + '你成了军士长。营里发下来的名册少了两个人，军需册上却还按满编领粮；上面让你在名册上补两个名字，说下个月就补人。',
    choices: [
      { t: '不补，把少的人照实报上去', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ will: 4, fame: 2, know: 1, wealth: -1 }); return '你把少的人照实报了上去。营里被扣了粮，但下个月补来的两个人，名字是真的。'; } },
      { t: '按上面说的补名字', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ wealth: 3, know: 2, will: -2 }); return '你补了两个名字。粮领足了，名册也干净了；点名时，没有人应那两声。'; } },
      { t: '把自己的粮分给剩下的人', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ fame: 3, will: 3, wealth: -2 }); return '你把自己的粮分给班里。上面没有再问名字的事，但冬天过完，你的军装松了一圈。'; } }
    ]
  }
];
