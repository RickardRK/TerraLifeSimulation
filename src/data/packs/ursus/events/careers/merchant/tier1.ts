import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 乌萨斯职业链：商人（增量链，旧 events 不动） */

export const URSUS_MERCHANT_TIER1: EventDef[] = [
  {
    id: 'ursus_merchant_t1', careerEntry: true, w: 9, pri: 1, once: true,
    settlement: ['town'],
    cond: s => s.country === '乌萨斯' && s.career === '商人' && s.age >= 18
      && atCareerPlace(s),
    text: s => '你在市场边支起第一个摊子。管市场的办事员来收“地皮钱”，说这条街的摊子都挂在某个贵族名下；没有名字的摊子，今天收明天就换地方。',
    choices: [
      { t: '交钱，先占住这个位置', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); if (s.chance(0.1)) s.flag('career_favored'); s.add({ wealth: 2, know: 1, will: -1 }); return '你交了钱。办事员在册子上写了你的摊号，没有写你的名字。'; } },
      { t: '去打听挂靠要多少', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); if (s.chance(0.1)) s.flag('career_favored'); s.add({ know: 3, fars: 2 }); return '你问了三家铺子。挂靠的价不一样，最便宜的那家要你每月把一成利交上去。'; } },
      { t: '把摊子挪到街角，不交这笔钱', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); if (s.chance(0.1)) s.flag('career_favored'); s.add({ fars: 3, wealth: 1, fame: -1, will: 1 }); return '你把摊子挪到街角。生意少了一些，但没有人再来收地皮钱。'; } }
    ]
  }
];
