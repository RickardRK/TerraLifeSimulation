import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 乌萨斯职业：矿工 / ursus_miner_t1（增量链，旧 events.ts 保留） */

export const URSUS_MINER_TIER1: EventDef[] = [
{
    id: 'ursus_miner_t1', careerEntry: true, w: 9, pri: 1, once: true,
    settlement: ['town', 'wild'],
    cond: s => s.country === '乌萨斯' && s.career === '矿工' && s.age >= 18
      && atCareerPlace(s),
    text: s => '你第一次以正式矿工的身份下井。工头把一盏旧灯塞给你，灯罩上有一道裂；他说：下面没人会等你，跟不上就自己上来。',
    choices: [
      { t: '跟着老矿工走一遍巷道', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); if (s.chance(0.1)) s.flag('career_favored'); s.add({ vit: 2, fars: 2 }); return '你跟在老矿工身后，把每个岔口和风门都记了一遍。上来时，灯还亮着。'; } },
      { t: '抢着去最深的掌子面', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); if (s.chance(0.1)) s.flag('career_favored'); s.add({ vit: 2, wealth: 2, will: 1 }); s.expose(6); if (s.risk(0.2)) { s.add({ vit: -4 }); return '你抢到了最深的那一班。钱多，热也重；上来时你吐了很久。'; } return '你抢到了最深的那一班。钱多，人也累得说不出话。'; } },
      { t: '先在井口把工牌和名字认全', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); if (s.chance(0.1)) s.flag('career_favored'); s.add({ know: 2, will: 1 }); return '你没有急着下去，先把井口的名字和班次认了一遍。后来有人走丢时，你是第一个说出他该在哪的人。'; } }
    ]
  }
];
