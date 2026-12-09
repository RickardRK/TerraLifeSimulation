import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 维多利亚职业：农人 / vic_farmer_t1（T1 入行；旧 events.ts 保留，不并入本文件） */

export const VIC_FARMER_TIER1: EventDef[] = [
  {
    id: 'vic_farmer_t1', careerEntry: true, w: 9, pri: 1, once: true,
    settlement: ['town', 'wild'],
    cond: s => s.country === '维多利亚' && s.career === '农人' && s.age >= 18
      && atCareerPlace(s),
    text: s => s.estate === '贵族'
      ? '家里让你到田庄上历练，头一年只给你最边上那几块地。契约还是照佃户的写：你四，家里六，种子自己出。开春前，邻户来问你借驮兽。'
      : '你佃下的地第一年，契约上写四六分：你四，地主六，种粮自己出。开春前，邻户来问你借驮兽。',
    choices: [
      { t: '按老法把地种满，先保住地租', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); s.add({ will: 2, vit: 2, wealth: 1 }); return s.estate === '贵族' ? '你把能种的地都种上了。秋天交了租，剩下的收成报回家里，家里没有多说什么。' : '你把能种的地都种上了。秋天交了租，仓里剩下的是过冬的数，你数了两遍。'; } },
      { t: '把一半地改种卖给城里人的菜', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); s.add({ wealth: 2, know: 1 }); if (s.chance(0.25)) { s.add({ wealth: -2, fame: -1 }); return '菜长得好，收的人却压了价，说不卖就烂在地里。你把一半推回田里做了肥。'; } return '菜卖出去的时候，价钱比粮高。你第一次手里有现钱，也第一次知道城里人吃什么菜。'; } },
      { t: '把驮兽借给邻户，换他家秋后帮工', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); s.add({ fame: 2, will: 1, wealth: -1 }); return '邻户牵着驮兽走的时候，你家的地还没翻。秋后他家来了两个人，帮你把最后一垄收完。'; } }
    ]
  }
];
