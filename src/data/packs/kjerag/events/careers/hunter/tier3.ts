import type { EventDef } from "../../../../../../types";
import { atCareerPlace } from "../../../../../core/cond";

/* 谢拉格职业：hunter / tier3。1090 前旧猎道只对着三族与圣山，1090 后才接上茱安娜的旧事。 */

export const HUNTER_TIER3: EventDef[] = [
{
  id:'kjerag_hunter_tier3', w:5, once:true,
  cond:s => s.country==='谢拉格' && s.career==='猎人' && s.careerTier>=2 && s.age>=26 && s.year<=1103 && atCareerPlace(s),
  after:['E:kjerag_hunter_tier2','E:kjerag_hunter_aftermath'],
  text:s => {
    if (s.has('kj_hunter_stepped_down')) return '你把猎队长交了出去。族里没有找到更合适的人，开春后又来敲你的门；旧猎道还是那条旧猎道，只是这一次，名册上写不写你的名字，得由别人来定。';
    if (s.year < 1090) return s.estate==='贵族' ? '家里让你接下猎队长。旧猎道通向圣猎的猎场，圣山要你封掉，山下的猎户要留着过冬。两封信同时放在你面前，一封盖着蔓珠院的印，一封按着整个猎队的手印；布朗陶那边没有信，只有一句含糊的口信，说圣猎的规矩不该由猎户定。封错一边，家里在猎队里的名分和这个猎队长也当到头了。' : ('你被推成猎队长。旧猎道通向圣猎的猎场，圣山要你封掉，山下的猎户要留着过冬。两封信同时放在你面前，一封盖着蔓珠院的印，一封按着整个猎队的手印；布朗陶那边没有信，只有一句含糊的口信，说圣猎的规矩不该由猎户定。封错一边，你这个猎队长也当到头了。');
    const remembered = s.year >= 1102
      ? '老猎人把信放下时说过一句：当年茱安娜在雪里救过圣女，圣山记得她。可你不是茱安娜。'
      : '';
    return s.estate==='贵族' ? '家里让你接下猎队长。旧猎道通向圣猎的猎场，圣山要你封掉，山下的猎户要留着过冬。两封信同时放在你面前，一封盖着蔓珠院的印，一封按着整个猎队的手印；布朗陶那边没有信，只有一句含糊的口信，说圣猎的规矩不该由猎户定。' + remembered + '封错一边，家里在猎队里的名分和这个猎队长也当到头了。' : ('你被推成猎队长。旧猎道通向圣猎的猎场，圣山要你封掉，山下的猎户要留着过冬。两封信同时放在你面前，一封盖着蔓珠院的印，一封按着整个猎队的手印；布朗陶那边没有信，只有一句含糊的口信，说圣猎的规矩不该由猎户定。' + remembered + '封错一边，你这个猎队长也当到头了。');
  },
  choices:[
    { t:'封旧猎道，按圣山说的办', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({will:3,know:2,fame:1}); if (s.chance(0.3)) { s.setCareerTier(1); return '你封了旧猎道。猎队长位置丢了，人还是猎户；圣山只送来一句口信，说山会记得。'; } return '你封了旧猎道。猎户骂了你一个冬天，但没有人再在旧猎道上出事。'; } },
    { t:'留着猎道，但按耶拉冈德的规矩限定取用', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({fame:3,will:2,wealth:-1}); if (s.chance(0.3)) { s.add({fame:-3}); return '你留了猎道，也给每户定了数：只取需要的，多打一头就收回猎牌。猎户过了冬，圣山那边却把你记进了另一本册子。'; } return '你留了猎道，也给每户定了数。猎户过了冬，开春时有人把第一头猎物挂在你门口；多打的那几户，没有再来。'; } },
    { t:'带人巡旧猎道，两边都不封', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({fars:3,will:1,vit:-1}); return '你带人巡了旧猎道。圣山没有撤印，猎户也没有散；但今年冬天你得多巡两遍，靴底磨穿了一双。雪地上多了一排新的脚印，不知道是谁的。'; } },
    { t:'看出旧猎道上的脚印不是今年的', req:s => s.stats.fars>=40, reqText:'远见不足（需 40）', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({fars:2,know:1,fame:1}); return '你摸了摸脚印边缘的冰壳，又看了看两侧的雪脊：这串脚印比今年的雪早，不是活人留下的。你没有追，只让人把旧猎道封到开春。'; } }
  ]
}

  ,{
    id:'kjerag_hunter_late', w:8, once:true, pri:2,
    cond: s => s.country==='谢拉格' && s.career==='猎人' && s.year>=1102 && s.year<=1103 && s.age>=28 && atCareerPlace(s),
    text: s => '雪崩之后，旧猎道断了一截。猎队里的人少了一半，剩下的都在问：今年还开不开山。圣山没有新的口信，山下的人已经开始自己进林子。',
    choices: [
      { t:'按老规矩封山一年', r: s => { s.add({will:3,know:2,fame:1}); return '你把封山的牌子挂了出去。夜里有人翻过牌子进林子，你没去追。'; } },
      { t:'带猎队重开旧猎道', r: s => { s.add({fars:2,fame:2,wealth:1}); return '你们把断掉的猎道重新踩了出来。猎获不多，但山下的人没有再偷偷进山。'; } },
      { t:'去蔓珠院问圣山的意思', r: s => { s.add({know:3,will:1}); return '蔓珠院的人听完，只给你一句：山没有说话。你带着这句话回了猎村。'; } }
    ]
  }
];
