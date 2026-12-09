import type { EventDef } from "../../../../../../types";
import { atCareerPlace } from "../../../../../core/cond";

/* 谢拉格职业：guard / tier1 */

export const GUARD_TIER1: EventDef[] = [
{
  id:'kjerag_guard_watch', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.career==='卫士' && s.age>=18 && s.year<=1103 && atCareerPlace(s),
  text:s => {
    const vet = ((s.careerTier>=2 || s.age>=30) ? '你在这行已经有些年头，这次的事和刚入行时不一样。' : '');
    return vet + (s.estate==='贵族' ? '家里把你送进山门当值，说是让你学着看夜。你值夜。圣山的阶前没有人，只有风从石缝里过。换班的人还要一个时辰才来。' : '你值夜。圣山的阶前没有人，只有风从石缝里过。换班的人还要一个时辰才来。');
  },
  choices:[
    { t:'按规矩走完这一圈', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({will:2,vit:1}); return '你走了三圈，最后一圈时，东边的天已经发白。'; } },
    { t:'靠在墙边歇一会儿', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({vit:1,will:-1}); if (s.chance(0.2)) { s.add({fame:-2}); return '你被巡夜的长老看见了。第二天，你的名字上了名单。'; } return '你没睡着，只是把眼睛闭了一会儿。'; } },
    { t:'去听一听阶下的动静', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({fars:2,know:1}); return '阶下有两个人在低声说话。你听不清内容，只记住了其中一个的声音。'; } }
  ]
}
];
