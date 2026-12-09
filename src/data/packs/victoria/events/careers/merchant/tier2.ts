import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 维多利亚职业：商人 / vic_merchant_t2（T2 进出口商；旧 events.ts 保留，不并入本文件） */

export const VIC_MERCHANT_TIER2: EventDef[] = [
  {
    id: 'vic_merchant_t2', w: 7, pri: 1, once: true, after: ['E:vic_merchant_t1'],
    cond: s => s.country === '维多利亚' && s.career === '商人' && s.careerTier >= 1 && s.age >= 20
      && atCareerPlace(s),
    text: s => s.estate === '贵族'
      ? '家里把一条进出口的线交到你手上，你以家里的名义跑：在港口接货，走铁路进内地。铁路公司换了新的运费算法，按重量和风险两栏收钱，货单已经报上去了。'
      : '你成了进出口商，自己跑一条线：在港口接货，走铁路进内地。铁路公司换了新的运费算法，按重量和风险两栏收钱，货单已经报上去了。',
    choices: [
      { t: '认下新价，把运费摊到货价里', r: s => { s.flag('vic_merchant_t2'); s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ wealth: 2, know: 1, fame: -1 }); return '货价涨了一截，买的人少了，但这一趟没有赔。铁路公司的财务说，下个月还要涨。'; } },
      { t: '改走旧道，慢三天但省一半', r: s => { s.flag('vic_merchant_t2'); s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ wealth: 1, fars: 2 }); if (s.chance(0.25)) { s.add({ wealth: -2, vit: -1 }); return '旧道上有段路塌了，车皮陷了半车，货损赔出去的钱比省下的运费还多。'; } return '旧道走了四天，路上只有一个收过路钱的棚子。你回来时，新价的告示已经贴满货场。'; } },
      { t: '把两栏价目算一遍，找出重复收的那一栏，去跟铁路公司对账', r: s => { s.flag('vic_merchant_t2'); s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ know: 3, fame: 2 }); if (s.chance(0.2)) { s.add({ wealth: -1 }); return '对账对到第三回，铁路公司的人把单子推回来，说算法没变。你的车皮从此排在最末一批。'; } return '你找出重复收的那一栏，铁路公司退了一笔钱，也记住了你的名字。以后你的车皮先装。'; } }
    ]
  }
];
