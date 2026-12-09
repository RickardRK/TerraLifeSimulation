import type { EventDef } from "../../../../../../types";
import { atCareerPlace } from "../../../../../core/cond";

/* 谢拉格职业：herder / tier1 */

export const HERDER_TIER1: EventDef[] = [
{
  id:'kjerag_herder_snowline', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.career==='牧民' && s.age>=18 && s.year<=1103 && atCareerPlace(s),
  text:s => {
    const vet = ((s.careerTier>=2 || s.age>=30) ? '你在这行已经有些年头，这样的年份也见过几回。' : '');
    return vet + (s.estate==='贵族' ? '家里把你送到牧场上，说是历练，让你跟着老牧人学看草场。入冬第一场雪后，按旧例要先念一段经，再谈草场。雪线今年比去年低了一截。老牧人把草场画在木板上，说雪线本来就在动，每年都得重画一遍；佩尔罗契平原的牧群是农家的副业，真正的大牧户在布朗陶林地里。' : '入冬第一场雪后，按旧例要先念一段经，再谈草场。雪线今年比去年低了一截。老牧人把草场画在木板上，说雪线本来就在动，每年都得重画一遍；佩尔罗契平原的牧群是农家的副业，真正的大牧户在布朗陶林地里。');
  },
  choices:[
    { t:'今年就按老牧人画的走', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({fars:3,will:2}); return '你们赶着驮兽往上走。高处风大，雪存不住；雪比去年薄，风却更硬。'; } },
    { t:'去山下问牧民能不能换一片草场', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({know:2,wealth:-1}); return '山下的人把界线指给你看，说这一片已经许给了别家。'; } },
    { t:'自己往山里多走一天', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({fars:2,vit:1,will:1}); if (s.chance(0.2)) { s.add({vit:-3}); return '你在山里多走了一天，找到一片背风的坡，也丢了一头驮兽。'; } return '你找到一片背风的坡。草不算好，但够撑过这个冬天。'; } }
  ]
}
];
