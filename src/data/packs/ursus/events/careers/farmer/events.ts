import { atCareerPlace } from "../../../../../core/cond";
import type { EventDef } from '../../../../../../types';
import { atPlace, inYears } from '../../../../../core/cond';

/* 乌萨斯职业生活：农人（非晋升，不动 tier/after） */

export const URSUS_FARMER_EVENTS: EventDef[] = [
  {
    id: 'ursus_farmer_harvest_quota', w: 6, once: true, pri: 1,
    settlement: ['wild'],
    cond: s => s.country === '乌萨斯' && s.career === '农人' && s.age >= 18
      && inYears(1090, 1103)(s) && atCareerPlace(s),
    text: s => '麦子刚割完，征粮的册子就下来了。册子上写的是丰年，你地里实际收的只够交租和留种；村社头人让你先按册子报。',
    choices: [
      { t: '按实数报，留够种粮', r: s => { s.add({ will: 3, know: 2, wealth: -1 }); return '你报了实数，也把种粮单列了一页。征粮的人把册子翻了两遍，最后没有全收。'; } },
      { t: '按册子报，先过这一关', r: s => { s.add({ wealth: 2, will: -2 }); return '你按册子报了。粮车走远以后，你才想起明年开春要拿什么下地。'; } },
      { t: '把村里的实数一起收上来', r: s => { s.add({ know: 3, fame: 2, will: 1 }); return '你挨家问了实数，把各家的种粮都写进附页。头人没有骂你，征粮的人却记住了你的名字。'; } }
    ]
  },
  {
    id: 'ursus_farmer_collective_1102', w: 6, once: true, pri: 1, lateOnly: true,
    settlement: ['wild'],
    cond: s => s.country === '乌萨斯' && s.career === '农人' && s.age >= 18
      && inYears(1102, 1103)(s) && atCareerPlace(s),
    text: s => '新乌萨斯的告示贴到了村口：土地要重新登记，愿意合种的可以领新的种子和农具。老人说地是祖辈的，年轻人说再不换种，明年还是荒。',
    choices: [
      { t: '把自家的地登记进去，领新种子', r: s => { s.add({ know: 2, wealth: 2, will: 1 }); return '你登了记，领回一袋新种子。老人没有跟你说话，但开春时还是来帮你扶了犁。'; } },
      { t: '不登记，继续种自家的地', r: s => { s.add({ will: 3, fame: 1, wealth: -1 }); return '你没有登记。村里别家领了新种子，你的地还是老种；秋天收成少了一成。'; } },
      { t: '把两家的地合起来试一年', r: s => { s.add({ know: 3, fame: 2, wealth: 1 }); if (s.risk(0.2)) { s.add({ wealth: -2 }); return '你们把地合在一起。第一年就遇上旱，种子赔了一半，但两家的牛总算没有闲着。'; } return '你们把地合在一起。秋收时，两家的粮仓第一次都装满了。'; } }
    ]
  }
];
