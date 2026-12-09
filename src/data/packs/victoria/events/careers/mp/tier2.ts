import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 维多利亚职业：议员 / vic_mp_t2（T2 资深议员；旧 events.ts 保留，不并入本文件） */

export const VIC_MP_TIER2: EventDef[] = [
  {
    id: 'vic_mp_t2', w: 7, pri: 1, once: true, after: ['E:vic_mp_t1'],
    cond: s => s.country === '维多利亚' && s.career === '议员' && s.careerTier >= 1 && s.age >= 20
      && atCareerPlace(s),
    text: s => {
      const who = s.year >= 1099 ? '新议会' : '议会';
      if (s.estate === '贵族') return '你在议会里的位子，是家里替你谋的。' + who + '要表决一份关于公爵领驻军费用的议案：投赞成，选区的人要多交一笔税；投反对，城外的军队不知道还能撑多久。';
      return who + '要表决一份关于公爵领驻军费用的议案：投赞成，选区的人要多交一笔税；投反对，城外的军队不知道还能撑多久。';
    },
    choices: [
      { t: '投赞成', r: s => { s.flag('vic_mp_t2'); s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ know: 2, wealth: 1, will: 1, fame: -2 }); return '议案通过了。散会时军队那边的人握着你的手说维多利亚感谢你的深明大义；你在回选区的路上被人问了三次税的事。'; } },
      { t: '投反对', r: s => { s.flag('vic_mp_t2'); s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ fame: 3, will: 2, wealth: -1 }); return '议案还是通过了。你的名字和反对票一起被登在报纸的第二版，地方上的人开始给你寄信。'; } },
      { t: '提议把表决押后，先派一个调查团', r: s => { s.flag('vic_mp_t2'); s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ know: 3, fars: 2, fame: 1 }); if (s.chance(0.25)) { s.add({ fame: -1 }); return '投票比调查团来得快。议案通过了，你的提议被记在会议记录的最后一行。'; } return '表决押后了一个月。调查团回来的时候带了一箱账册，议案被改得只剩原先的一半。'; } }
    ]
  }
];
