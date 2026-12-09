import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 乌萨斯职业链：商人（增量链，旧 events 不动） */

export const URSUS_MERCHANT_TIER2: EventDef[] = [
  {
    id: 'ursus_merchant_t2', w: 7, pri: 1, once: true,
    settlement: ['town'],
    cond: s => s.country === '乌萨斯' && s.career === '商人' && s.careerTier >= 1
      && s.age >= (s.has('career_favored') ? 19 : 20)
      && atCareerPlace(s)
      && s.fired.has('ursus_merchant_t1'),
    text: s => (s.has('career_favored') ? '上面有人点了你的名字，你比同批人早一步。' : '') + '军需处要一批冬粮，价钱压得很低，付款要等下一批军费下来。中间人是你认识的贵族管事；他说，接下这单，以后军需处的门就对你开着。',
    choices: [
      { t: '接单，按军需价走', r: s => { s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ wealth: 2, fame: 2, will: 1 }); return '你接了单。粮食装车那天，军需处的人第一次叫了你的姓。'; } },
      { t: '不接，把粮卖给城里铺子', r: s => { s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ wealth: 3, know: 1, fame: -1 }); return '你把粮卖给了铺子。军需处的门没有关，只是以后再有单子，中间人先去找了别人。'; } },
      { t: '接单，但要把付款日期写进契约', r: s => { s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ know: 3, will: 2, wealth: -1 }); return '你把付款日期写进了契约。军需处的人骂你麻烦，可下一批军费下来时，你的钱是第一批结的。'; } }
    ]
  }
];
