import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 乌萨斯职业链：农人（增量链，旧 events 不动） */

export const URSUS_FARMER_TIER2: EventDef[] = [
  {
    id: 'ursus_farmer_t2', w: 7, pri: 1, once: true,
    settlement: ['wild'],
    cond: s => s.country === '乌萨斯' && s.career === '农人' && s.careerTier >= 1
      && s.age >= (s.has('career_favored') ? 19 : 20) && atCareerPlace(s)
      && s.fired.has('ursus_farmer_t1'),
    text: s => (s.has('career_favored') ? '上面有人点了你的名字，你比同批人早一步。' : '') + '村社要选一个人管水渠。上游的人想先灌，下游的人说再等就误了农时；头人把两家的名字都写在纸上，让你去谈。',
    choices: [
      { t: '按老规矩轮水，谁也不多占', r: s => { s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ will: 3, know: 2, fame: 1 }); return '你按旧例排了水。上游和下游都不满意，但那年没有哪块地干死。'; } },
      { t: '先保下游的春苗，上游等两天', r: s => { s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ wealth: 2, fame: -1, will: 2 }); return '你先放了下游的水。上游的人骂你偏心，可秋天交租时，下游多送了你一袋粮。'; } },
      { t: '把水渠的事报给头人和村社', r: s => { s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ know: 3, will: 1 }); return '你把两家的账都报了上去。头人没有立刻裁，只让你继续管渠；从此两边都来找你说话。'; } }
    ]
  }
];
