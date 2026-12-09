import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';
import { victoriaEra } from '../../../../../world/victoria';

/* 维多利亚职业：商人 / vic_merchant_t3（T3 董事；旧 events.ts 保留，不并入本文件） */

export const VIC_MERCHANT_TIER3: EventDef[] = [
  {
    id: 'vic_merchant_t3', w: 6, pri: 1, once: true, after: ['E:vic_merchant_t2'],
    cond: s => s.country === '维多利亚' && s.career === '商人' && s.careerTier >= 2 && s.has('vic_merchant_t2') && s.age >= 26
      && atCareerPlace(s),
    text: s => {
      if ((victoriaEra(s) === 'crown' || victoriaEra(s) === 'interregnum')) return s.estate === '贵族'
        ? '家里把商行的事交到你手上，你坐的是董事的位子。公爵领的账房来了，要查去年冬天一批军用物资的去向；那批货是公爵的管家订的，经你的手，账上写的是布匹。'
        : '你成了商行的董事。公爵领的账房来了，要查去年冬天一批军用物资的去向；那批货是公爵的管家订的，经你的手，账上写的是布匹。';
      return s.estate === '贵族'
        ? '家里把商行的事交到你手上，你坐的是董事的位子。议会的调查员来了，要查去年冬天一批军用物资的去向；那批货是公爵的管家订的，经你的手，账上写的是布匹。'
        : '你成了商行的董事。议会的调查员来了，要查去年冬天一批军用物资的去向；那批货是公爵的管家订的，经你的手，账上写的是布匹。';
    },
    choices: [
      { t: '把账本交出去，让他们自己看', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ will: 3, know: 2, wealth: -3 }); return ((victoriaEra(s) === 'crown' || victoriaEra(s) === 'interregnum') ? '账房把账本带走，' : '调查员把账本带走，') + '商行的几个账户当天就被冻了。你站在空了一半的货场上，反倒睡了个整觉。'; } },
      { t: '把布匹那一页换掉，先保住商行', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ wealth: 3, will: -3, know: 1 }); if (s.chance(0.3)) { s.add({ wealth: -4, fame: -2 }); return '换页的事被查出来了。罚金交了，商行的名字从港口的牌子上摘下来，换成了别人的。'; } return '账页换得干净，' + ((victoriaEra(s) === 'crown' || victoriaEra(s) === 'interregnum') ? '账房' : '调查员') + '看了三天，什么也没看出来。管家那边倒先托人送来一句话：你这个人，可以。'; } },
      { t: '先去找公爵的管家，问那批货到底是什么', roles:['civilian','noble'], r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ fars: 3, know: 2, fame: 1 }); if (s.chance(0.25)) { s.add({ fame: -1, wealth: -1 }); return '管家不认账，也不让你进门。你在宅子外面等到天黑，两边从此都开始查你。'; } return '管家请你喝了一杯，只说那批货是公子的私账。你回来把货单上的时间改了，账就这样平了。'; } }
    ]
  }
];
