import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 乌萨斯职业链：商人（增量链，旧 events 不动） */

export const URSUS_MERCHANT_TIER3: EventDef[] = [
  {
    id: 'ursus_merchant_t3', w: 6, pri: 1, once: true,
    settlement: ['town'],
    cond: s => s.country === '乌萨斯' && s.career === '商人' && s.careerTier >= 2
      && s.age >= (s.has('career_favored') ? 24 : 26)
      && atCareerPlace(s)
      && s.fired.has('ursus_merchant_t2'),
    text: s => (s.has('career_favored') ? '上面有人点了你的名字，你比同批人早一步。' : '') + '军需处把整年的冬粮单子交给你，条件是由你先垫钱收粮。单子上的数很大，大到你必须去求城里的银行；银行背后的人，恰好也是军需处背后的人。',
    choices: [
      { t: '接单，去银行借', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ wealth: 4, fame: 3, will: -1 }); return '你接了单，也借了钱。冬粮按时入库，你的名字第一次和军需处写在同一张纸上。'; } },
      { t: '只接一半，剩下的让给别人', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ wealth: 2, know: 2, fame: 1 }); return '你只接了一半。军需处没有翻脸，另一半的单子后来出了问题，你没有陷进去。'; } },
      { t: '不接，改做城里零粮', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ will: 3, wealth: 1, fame: -1 }); return '你没有接单，改做城里零粮。军需处的门从此对你关上了，但你的铺子还在。'; } }
    ]
  }
];
