import type { EventDef } from "../../../../../../types";
import { atCareerPlace } from "../../../../../core/cond";

/* 谢拉格职业：hunter / tier1 */

export const HUNTER_TIER1: EventDef[] = [
{
  id:'kjerag_hunter_tracks', w:7, once:true,
  settlement:['wild','town'],
  cond:s => s.country==='谢拉格' && s.career==='猎人' && s.age>=18 && s.year<=1103 && atCareerPlace(s),
  text:s => {
    const who = s.family==='佩尔罗契'
      ? '你是佩尔罗契家迁进山里的旁支。'
      : s.family==='布朗陶'
        ? '你出身布朗陶，却在佩尔罗契的雪线猎村讨生活；村里人仍把你当外人。布朗陶的林地里不缺猎人，缺的是肯听话的人；你父亲那一支早被从猎户名册上划掉了。'
        : '雪线猎村的人多半是佩尔罗契家迁进山里的旁支。';
    const vet = (s.careerTier>=2 || s.age>=30) ? '你在这行已经有些年头。' : '';
    const common = (tail: string) => vet + who + '猎户给主家交皮子，也替圣山看旧猎道。雪停之后，猎场上的脚印比往年多。老猎人说，不是兽多了，是' + tail + '把山里的东西赶下来了。';
    if (s.year < 1090) return s.estate==='贵族' ? vet + '家里让你跟着猎队进山，说是让你认认家里的旧猎道。猎户给主家交皮子，也替圣山看旧猎道。雪停之后，猎场上的脚印比往年多。老猎人说，不是兽多了，是山下的牧群和货队把山里的东西赶下来了。' : common('山下的牧群和货队');
    return s.estate==='贵族' ? vet + '家里让你跟着猎队进山，说是让你认认家里的旧猎道。猎户给主家交皮子，也替圣山看旧猎道。雪停之后，猎场上的脚印比往年多。老猎人说，不是兽多了，是南边的铁路和工地把山里的东西赶下来了。' : common('南边的铁路和工地');
  },
  choices:[
    { t:'顺着脚印追下去', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({fars:3,vit:2}); if (s.chance(0.25)) { s.add({vit:-4}); return '你追到一处背阴的坡，脚印突然断了；回程时你一直觉得有什么在后面。'; } return '你追到了一头瘦兽。肉不多，但够分给两户人家。'; } },
    { t:'先回村报信', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({will:2,fame:2}); return '村里把猎队叫了回来。那天没有人上山，也没有人出事。'; } },
    { t:'在雪线边上守一夜', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({will:2,fars:2}); return '你在雪里守到天亮。什么也没看见，只听见风把树上的雪吹下来。'; } }
  ]
}
];
