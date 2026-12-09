import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';
import { victoriaEra } from '../../../../../world/victoria';

/* 维多利亚职业：农人 / vic_farmer_t3（T3 地主；旧 events.ts 保留，不并入本文件） */

export const VIC_FARMER_TIER3: EventDef[] = [
  {
    id: 'vic_farmer_t3', w: 6, pri: 1, once: true, after: ['E:vic_farmer_t2'],
    settlement: ['town', 'wild'],
    cond: s => s.country === '维多利亚' && s.career === '农人' && s.careerTier >= 2 && s.has('vic_farmer_t2') && s.age >= 26
      && atCareerPlace(s),
    text: s => {
      if ((victoriaEra(s) === 'crown' || victoriaEra(s) === 'interregnum')) return s.estate === '贵族'
        ? '家里的地亩册交到你手上，公爵领那本上也添了你的名字。村里有几户去年绝了收，地还挂在册子上；收税的人让你先签。'
        : '你手里有了自己的地，公爵领的地亩册上添了你的名字。村里有几户去年绝了收，地还挂在册子上；收税的人让你先签。';
      if (victoriaEra(s) === 'republic') return s.estate === '贵族'
        ? '家里的地归到你手上管，新议会的税单按地亩收了。村里有几户去年绝了收，地还挂在册子上；收税的人让你先签。'
        : '你手里有了自己的地，新议会的税单按地亩收了。村里有几户去年绝了收，地还挂在册子上；收税的人让你先签。';
      return s.estate === '贵族'
        ? '家里的地归到你手上管，村社里的地亩册子也归你管了。村里有几户去年绝了收，地还挂在册子上；收税的人让你先签。'
        : '你手里有了自己的地，村社里的地亩册子也归你管了。村里有几户去年绝了收，地还挂在册子上；收税的人让你先签。';
    },
    choices: [
      { t: '签，照册收，绝收的户自己想办法', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ wealth: 2, know: 1, fame: -2, will: -1 }); return '你把字签了。税照册收齐，那几户把地押给了镇上的人，开春就搬走了，听说去了城里的工厂。'; } },
      { t: '不签，带着几户人去城里上诉', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ fame: 3, will: 2, wealth: -2 }); if (s.chance(0.25)) { s.add({ fame: -1, wealth: -1 }); return '投诉信递上去，等了一周，退回来的时候多了一行字：先补去年的。你们回来时，路上的钱花光了。'; } return '投诉信递进去了。税官后来下到村里，把绝收的那几亩从册子上划掉，别的照旧。'; } },
      { t: '把绝收的地先划出来，只交能交的部分', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ know: 2, will: 2, fame: 1, wealth: -1 }); if (s.chance(0.2)) { s.add({ wealth: -2 }); return '税官说这算抗税，罚了一笔。你把这笔罚记在村社的账上，第二年还给那几户，谁也没提。'; } return '你把能交的收齐，剩下的写了一张单子压在税单下面。税官收走了，没有当场发作。'; } }
    ]
  }
];
