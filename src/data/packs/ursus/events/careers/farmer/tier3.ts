import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 乌萨斯职业链：农人（增量链，旧 events 不动） */

export const URSUS_FARMER_TIER3: EventDef[] = [
  {
    id: 'ursus_farmer_t3', w: 6, pri: 1, once: true,
    settlement: ['wild'],
    cond: s => s.country === '乌萨斯' && s.career === '农人' && s.careerTier >= 2
      && s.age >= (s.has('career_favored') ? 24 : 26) && atCareerPlace(s)
      && s.fired.has('ursus_farmer_t2'),
    text: s => (s.has('career_favored') ? '上面有人点了你的名字，你比同批人早一步。' : '') + '省里的征粮队进了村。册子上写的是丰年，仓里却只剩半仓；征粮官让你这个在村里说话的人先签，签了就从你家先装。',
    choices: [
      { t: '签，但把仓里的实数附在册子后面', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ know: 3, will: 3, fame: 2, wealth: -1 }); return '你签了字，也把实数和村里缺的种粮一并附上。征粮官看了很久，最后少装了两车。'; } },
      { t: '不签，带村里人把仓封了', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ will: 4, fame: 3, wealth: -2 }); if (s.risk(0.25)) { s.add({ vit: -3 }); return '你带人封了仓。征粮队砸开门，抓了两个人；粮最后还是装了，但册子上的数被村里人记住了。'; } return '你带人封了仓。征粮队没有动手，只把册子带走；那年冬天，村里人把最后一点种粮分着吃了。'; } },
      { t: '把自家那份先交出去，换村里缓一缓', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ fame: 3, will: 2, wealth: -3 }); return '你把自家那份先装了车。征粮官没有再逼别人；开春时，村里人凑钱替你补了种粮。'; } }
    ]
  }
];
