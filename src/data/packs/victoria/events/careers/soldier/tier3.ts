import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';
import { victoriaEra } from '../../../../../world/victoria';

/* 维多利亚职业：军人 / vic_soldier_t3（T3 军士长；旧 events.ts 保留，不并入本文件） */

export const VIC_SOLDIER_TIER3: EventDef[] = [
  {
    id: 'vic_soldier_t3', w: 6, pri: 1, once: true, after: ['E:vic_soldier_t2'],
    cond: s => s.country === '维多利亚' && s.career === '军人' && s.careerTier >= 2 && s.has('vic_soldier_t2') && s.age >= 26
      && atCareerPlace(s),
    text: s => {
      if (victoriaEra(s) === 'crown') return s.estate === '贵族'
        ? '王廷的旧部名册上添了你的名字，你挂上了军士长。调令从王廷下来：带两个排进城，守住议会外的街口。议会里的人说，没有议会的令，谁也不能把兵带进街；可王廷的兵只认王廷的调令。'
        : '你成了王军军士长。王廷的调令下来：带两个排进城，守住议会外的街口。议会里的人说，没有议会的令，谁也不能把兵带进街；可王廷的兵只认王廷的调令。';
      if (victoriaEra(s) === 'republic') return s.estate === '贵族'
        ? '新军的册子上添了你的名字，你挂上了军士长。调令从议会下来：带两个排进城，守住大堂外的街口。街上的人说，这次不是公爵的兵了；可议会里的人还在争，谁该先签字。'
        : '你成了新军军士长。调令从议会下来：带两个排进城，守住大堂外的街口。街上的人说，这次不是公爵的兵了；可议会里的人还在争，谁该先签字。';
      if (s.year < 1090) return s.estate === '贵族'
        ? '家里在公爵的旧部名册上替你添了一行，你挂上了军士长。调令从领上下来：带两个排进城，守住议会外的街口。城里的议员说，没有议会的令，谁也不能把兵带进街；可领上的兵只认公爵的调令。'
        : '你成了军士长。公爵的旧部名册上添了你的名字，调令从领上下来：带两个排进城，守住议会外的街口。城里的议员说，没有议会的令，谁也不能把兵带进街；可领上的兵只认公爵的调令。';
      return s.estate === '贵族'
        ? '家里在营里替你说了话，你挂上了军士长。公爵的调令下来：带两个排进城，守住大堂外的街口。城里的议员说，没有议会的令，谁也不许带兵进街。'
        : '你成了军士长。公爵的调令下来：带两个排进城，守住大堂外的街口。城里的议员说，没有议会的令，谁也不许带兵进街。';
    },
    choices: [
      { t: '按调令进城', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ will: 1, vit: 2, fame: 2 }); if (s.chance(0.2)) { s.add({ fame: -1 }); return '队伍进了街口，站了九天。第九天议会通过了令，公爵的人撤了，你的番号却被议员们在会上念了一遍。'; } return '你把队伍带进街口，占了位置，没有动手。两边的人隔着一条街看了三天，谁也没先走。'; } },
      { t: '把队伍留在营里，自己回话：路上耽误了', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ know: 2, will: 2, fame: -1 }); if (s.chance(0.2)) { s.add({ wealth: -2 }); return '公爵的人没有追究，只把你的名字从下一批提拔的册子上划掉了。营里的粮照发，你的饷停了两个月。'; } return '你在营里等了三天，调令又来了第二次。这次来的人换了说法：守住营门就行。'; } },
      { t: '把调令抄一份，交给议会那边的人', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ fars: 3, know: 2 }); if (s.chance(0.3)) { s.add({ will: -1, fame: -2 }); return '两边都开始查你。营官把你调到后勤，议会那边的人也不再接你的信。'; } return '议会在会上念了那份调令。公爵的人没有否认，只说这是防务需要。街上最后没有进兵，你的名字也没有出现在任何报告上。'; } }
    ]
  }
];
