import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 乌萨斯职业链：工人（增量链，旧 events 不动） */

export const URSUS_WORKER_TIER1: EventDef[] = [
  {
    id: 'ursus_worker_t1', careerEntry: true, w: 9, pri: 1, once: true,
    settlement: ['town'],
    cond: s => s.country === '乌萨斯' && s.career === '工人' && s.age >= 18
      && atCareerPlace(s),
    text: s => '城里的厂子按钟点算人。你头一天上工，工头把一张工牌挂在你脖子上，说：迟到一次扣半天，机器不停人不停。',
    choices: [
      { t: '跟着班组干满一个整班', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); if (s.chance(0.1)) s.flag('career_favored'); s.add({ vit: 2, wealth: 2, will: -1 }); return '你干满了整班。下工时腿是木的，工牌还在脖子上。'; } },
      { t: '先看机器怎么转，再决定站哪', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); if (s.chance(0.1)) s.flag('career_favored'); s.add({ know: 2, fars: 2 }); return '你看了一整班。工头骂你偷懒，可第二天机器卡住时，是你先关的闸。'; } },
      { t: '跟老工人打听工钱和规矩', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); if (s.chance(0.1)) s.flag('career_favored'); s.add({ know: 2, fame: 1, will: 1 }); return '老工人把工钱、夜班和扣钱的规矩都讲了一遍。你记住的不是数字，是他说话时一直看着工头。'; } }
    ]
  }
];
