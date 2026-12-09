import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 维多利亚职业：农人 / vic_farmer_t2（T2 村社头人；旧 events.ts 保留，不并入本文件） */

export const VIC_FARMER_TIER2: EventDef[] = [
  {
    id: 'vic_farmer_t2', w: 7, pri: 1, once: true, after: ['E:vic_farmer_t1'],
    settlement: ['town', 'wild'],
    cond: s => s.country === '维多利亚' && s.career === '农人' && s.careerTier >= 1 && s.age >= 20
      && atCareerPlace(s),
    text: s => s.estate === '贵族'
      ? '家里把村社里的事交给你管，说先跟着学，别急着开口。水渠的规矩今年要重定：上游的人想先灌，下游的人说再等就误了农时。两家的名字都写在你手上那张纸上。'
      : '你成了村社里管事的头人。水渠的规矩今年要重定：上游的人想先灌，下游的人说再等就误了农时。两家的名字都写在你手上那张纸上。',
    choices: [
      { t: '按旧界分水，谁也别多占', r: s => { s.flag('vic_farmer_t2'); s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ will: 3, fame: 1, know: 1 }); if (s.chance(0.2)) { s.add({ fame: -2 }); return '你按旧界开了闸。上游的人家夜里又偷偷把口子扒开，第二天下游的田还是干了。'; } return '你按旧界开了闸。两家都不痛快，但水按次序流到了该去的地方。'; } },
      { t: '让最穷的下游先灌，上游等两天', r: s => { s.flag('vic_farmer_t2'); s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ fame: 3, will: 1, wealth: -1 }); if (s.chance(0.25)) { s.add({ fame: -2, will: -1 }); return '上游的人堵了水口，两家在渠边吵到天黑。你最后被叫去，替两边赔了不是。'; } return '下游的田灌上了。上游那家后来在村口遇见你，把话咽了回去。'; } },
      { t: '把两家的收成册子拿来，按亩数算', r: s => { s.flag('vic_farmer_t2'); s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ know: 3, fars: 2, fame: 1 }); return '你把两家去年的收成、亩数和人口排了一遍，算出一个谁都没话说的时候表。表贴在村口，没人再争。'; } }
    ]
  }
];
