import type { EventDef } from "../../../../../../types";
import { atCareerPlace } from "../../../../../core/cond";

/* 谢拉格职业：monk / tier1 */

export const MONK_TIER1: EventDef[] = [
{
  id:'kjerag_monk_ritual', w:8, once:true,
  cond:s => s.country==='谢拉格' && s.career==='修士' && s.age>=18 && s.year<=1103 && atCareerPlace(s),
  text:s => {
    const vet = ((s.careerTier>=2 || s.age>=30) ? '你在这行已经有些年头，这次的事和刚入行时不一样。' : '');
    return vet + (s.estate==='贵族' ? '家里把你送进蔓珠院，说是替家里在圣山留个人，也让你学着念经。蔓珠院的晨祷比山下的天亮得更早。你跪在讲经堂里，闭眼，低头，右手平展在胸前，默颂神名；膝盖下的石板还是冷的。领经的修士说，今天要念的是「山会记得」。' : '蔓珠院的晨祷比山下的天亮得更早。你跪在讲经堂里，闭眼，低头，右手平展在胸前，默颂神名；膝盖下的石板还是冷的。领经的修士说，今天要念的是「山会记得」。');
  },
  choices:[
    { t:'把整段念完', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({will:3,know:2}); return '你念到最后一个字。殿外的雪停了；钟声早就响过了，你只是没听见。'; } },
    { t:'问一句：记住以后要做什么', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({know:3,fars:1}); if (s.chance(0.25)) { s.add({fame:-1}); return '长老看了你很久，说：记住，不等于说出来。'; } return '长老说：记住以后，替没记住的人活。'; } },
    { t:'去扫阶前的雪', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({will:1,fame:1}); return '你把阶前的雪扫开一条路。第一个上来的人没有道谢，只把帽檐压低了一点。'; } }
  ]
},

{
  id:'kjerag_monk_guest', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.career==='修士' && s.age>=20 && atCareerPlace(s),
  text:s => s.estate==='贵族' ? '山外来了一个人，说要见能做主的人。引路的修士都不在，只剩你一个坐在门边——家里送你来蔓珠院时说过，山门里的事，能少沾就少沾。' : '山外来了一个人，说要见能做主的人。引路的修士都不在，只剩你一个坐在门边。',
  choices:[
    { t:'让他进来，先听他说', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({know:2,fars:2}); if (s.chance(0.2)) { s.add({fame:-2}); return '你听他说完，才发现他把山门里的事问了个遍。引路的修士回来时，客人的茶已经凉了；那之后，你被派去扫了一个月的阶前雪。'; } return '你让他在门房坐下，只听了半炷香。他讲山外的路和海，也问你山里的雪什么时候化；你答得不多，但他走时记住了你的名字。'; } },
    { t:'按规矩，让他在门外等', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({will:2,know:1}); return '你给他搬了一条长凳，没让进门。他等到天黑，把一封信放在门槛上就走了；信上没有名字，只画了一条路。'; } },
    { t:'去请引路的修士，不自己拿主意', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({will:1,know:1}); return '你让外乡人在门房等，自己去请人。引路的修士回来时，外乡人已经走了，只留下一张写了一半的纸；修士看完，把它折好，说：这门以后你看紧些。'; } }
  ]
},

{
  id:'kjerag_monk_wander', w:7, once:true, settlement:['town','wild'],
  cond:s => s.country==='谢拉格' && s.career==='修士' && s.age>=18 && s.year<=1103 && atCareerPlace(s),
  text:s => s.estate==='贵族' ? '家里送你来蔓珠院，你却在经堂里坐不住，便沿着山道走了几天。村里的孩子围过来看你的袍子，老人问你今年还回不回去。' : '你离开蔓珠院，沿着山道走了几天。村里的孩子围过来看你的袍子，老人问你今年还回不回去。',
  choices:[
    { t:'在村里住几天，替人念经', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({will:2,fame:2,know:1}); return '你念了三天。没有人捐钱，走的时候门口多了两袋干粮。'; } },
    { t:'继续往下一个村子走', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({fars:2,will:2}); return '你走到天黑，借宿在一间空屋里。屋顶漏风，但比雪线好。'; } },
    { t:'回蔓珠院去', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.flag('transferred'); s.place='蔓珠院'; s.district='佩尔罗契领地'; s.add({will:2,know:2}); return '你回到蔓珠院。长老没问你去了哪里，只让你把阶前的雪扫了。'; } }
  ]
}
];
