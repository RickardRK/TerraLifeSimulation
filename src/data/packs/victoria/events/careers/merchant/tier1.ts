import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 维多利亚职业：商人 / vic_merchant_t1（T1 入行；旧 events.ts 保留，不并入本文件） */

export const VIC_MERCHANT_TIER1: EventDef[] = [
  {
    id: 'vic_merchant_t1', careerEntry: true, w: 9, pri: 1, once: true,
    cond: s => s.country === '维多利亚' && s.career === '商人' && s.age >= 18
      && atCareerPlace(s),
    text: s => s.estate === '贵族'
      ? '家里让你跟自家的商队跑一趟，押车的事交给你一个人。货单上写的是三十箱源石制品，车夫却说装了三十四箱；多出来的四箱，是管事的私货。'
      : '你第一次一个人押车。货单上写的是三十箱源石制品，车夫却说装了三十四箱；多出来的四箱，是管事的私货。',
    choices: [
      { t: '按货单报，多出的四箱不认', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); s.add({ know: 2, will: 2, wealth: -1 }); return '你按单子报了关。多出的四箱留在货场，管事的什么也没说，只是下回押车的人换了。'; } },
      { t: '替管事瞒过去，路上打点', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); s.add({ wealth: 3, know: 1, will: -2 }); if (s.chance(0.25)) { s.add({ wealth: -3, fame: -2 }); return '关卡查车，四箱货被扣下。管事把罚金记在你名下，说这是你自己要瞒的。'; } return '车过了关口。多出的四箱在下一站卸给了一个不报名字的人。'; } },
      { t: '把车赶到岔路上，先看看箱子里装的是什么', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); s.add({ fars: 3, know: 2 }); if (s.chance(0.2)) { s.add({ fame: -1 }); return '箱子里是没报税的源石制品。你原样把箱盖钉回去，一路上没有再说一句话。'; } return '箱子里是两种制品，混在一起报税能省一半。你把货单改成实写，管事看了一眼，没拦。'; } }
    ]
  }
];
