import type { EventDef } from "../../../../../../types";
import { atPlace, inYears } from "../../../../../cond";

/* 谢拉格职业：hunter / tier3 */

export const HUNTER_TIER3: EventDef[] = [
{
  id:'kjerag_hunter_tier3', w:5, once:true,
  cond:s => s.country==='谢拉格' && s.career==='猎人' && s.careerTier>=2 && s.age>=26 && inYears(1092,1103)(s) && atPlace(['雪线猎村','猎场','山区','弗根山','布朗陶林地'])(s),
  after:['E:kjerag_hunter_tier2'],
  text:s => {
    const remembered = s.year >= 1097
      ? '老猎人把信放下时说过一句：当年茱安娜在雪里救过圣女，圣山记得她。可你不是茱安娜。'
      : '';
    return '你被推成猎队长。旧猎道通向圣典猎场，圣山要你封掉，山下的猎户要留着过冬。两封信同时放在你面前，一封盖着蔓珠院的印，一封按着整个猎队的手印；布朗陶那边没有信，只有一句含糊的口信，说圣猎的规矩不该由猎户定。' + remembered + '封错一边，你这个猎队长也当到头了。';
  },
  choices:[
    { t:'封旧猎道，按圣山说的办', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({will:3,know:2,fame:1}); if (s.chance(0.3)) { s.setCareerTier(1); return '你封了旧猎道。猎队长位置丢了，人还是猎户；圣山只送来一句口信，说山会记得。'; } return '你封了旧猎道。猎户骂了你一个冬天，但没有人再在旧猎道上出事。'; } },
    { t:'留着猎道，但按耶拉冈德的规矩限定取用', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({fame:3,will:2,wealth:-1}); if (s.chance(0.3)) { s.add({fame:-3}); return '你留了猎道，也给每户定了数：只取需要的，多打一头就收回猎牌。猎户过了冬，圣山那边却把你记进了另一本册子。'; } return '你留了猎道，也给每户定了数。猎户过了冬，开春时有人把第一头猎物挂在你门口；多打的那几户，没有再来。'; } },
    { t:'带人巡旧猎道，两边都不封', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({fars:3,will:1,vit:-1}); return '你带人巡了旧猎道。圣山没有撤印，猎户也没有散；但今年冬天你得多巡两遍，靴底磨穿了一双。雪地上多了一排新的脚印，不知道是谁的。'; } },
    { t:'看出旧猎道上的脚印不是今年的', req:s => s.stats.fars>=40, reqText:'远见不足（需 40）', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({fars:2,know:1,fame:1}); return '你摸了摸脚印边缘的冰壳，又看了看两侧的雪脊：这串脚印比今年的雪早，不是活人留下的。你没有追，只让人把旧猎道封到开春。'; } }
  ]
}
];
