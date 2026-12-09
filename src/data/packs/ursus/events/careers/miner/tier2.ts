import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 乌萨斯职业：矿工 / ursus_miner_t2（增量链，旧 events.ts 保留） */

export const URSUS_MINER_TIER2: EventDef[] = [
{
    id: 'ursus_miner_t2', w: 7, pri: 1, once: true,
    settlement: ['town', 'wild'],
    cond: s => s.country === '乌萨斯' && s.career === '矿工' && s.careerTier >= 1
      && s.age >= (s.has('career_favored') ? 19 : 20)
      && atCareerPlace(s)
      && s.fired.has('ursus_miner_t1'),
    text: s => (s.has('career_favored') ? '上面有人点了你的名字，你比同批人早一步。' : '') + '你开始带班。班前会上，工头把当天的定额写在木板上，字很重；支架的料单却还压在桌上。有人问你：今天下不下？',
    choices: [
      { t: '先查支架，再按定额下井', r: s => { s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ know: 2, will: 2, vit: -1 }); return '你把每根支架都敲了一遍，才让人下去。定额没有完成，但那一班没人被埋在下面。'; } },
      { t: '照定额干，班后再说', r: s => { s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ wealth: 3, vit: -2, fame: 1 }); if (s.risk(0.25)) { s.add({ vit: -5 }); return '定额完成了。收工时，有一段巷道在你身后塌了。'; } return '定额完成了。工头在本子上记了你一笔，没说是好是坏。'; } },
      { t: '把料单和定额一起送到矿务处', r: s => { s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ know: 3, will: 1, fame: 1 }); return '你把两张单子并排放在矿务处桌上。没有人当场回话，但第二天的支架料多了一车。'; } }
    ]
  }
];
