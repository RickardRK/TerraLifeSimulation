import type { EventDef } from "../../../../../../types";
import { atCareerPlace } from "../../../../../core/cond";

/* 谢拉格职业：clerk / tier1。1090 前是族中管事的账房，1090 后是喀兰贸易的财务房。 */

export const CLERK_TIER1: EventDef[] = [
{
  id:'kjerag_clerk_ledger', w:7, pri:1, once:true, jobs:['公司职员'],
  cond:s => s.country==='谢拉格' && s.career==='公司职员' && s.age>=18 && s.year>=1090 && s.year<=1102 && atCareerPlace(s),
  text:s => {
    const vet = ((s.careerTier>=2 || s.age>=30) ? '你在这行已经有些年头，这次的事和刚入行时不一样。' : '');
    if (s.year < 1090) return vet + (s.estate==='贵族' ? '家里把入冬前最后一批货单交到你手上，让你替家里看着账房这一摊：蔓珠院的灯油和供物、希瓦艾什的矿石、佩尔罗契的粮、布朗陶的毛皮，各装一队驮兽。最后一队没有装箱单，只在木牌上写了「圣山」两个字。管事把笔递给你：补单，还是先扣下？' : '族中管事的账房把入冬前最后一批货单交给你：蔓珠院的灯油和供物、希瓦艾什的矿石、佩尔罗契的粮、布朗陶的毛皮，各装一队驮兽。最后一队没有装箱单，只在木牌上写了「圣山」两个字。管事把笔递给你：补单，还是先扣下？');
    return vet + (s.estate==='贵族' ? '家里把你安排进公司的财务房，说是历练：大典供物的承运单交到你手上——神像护符、矿石锻刀、粮食酒、兽皮披肩各装一车。最后一辆车没有装箱单，只写了「圣山」两个字。主管把笔递给你：补单，还是先封车？' : '公司的财务房把大典供物的承运单交给你：神像护符、矿石锻刀、粮食酒、兽皮披肩各装一车。最后一辆车没有装箱单，只写了「圣山」两个字。主管把笔递给你：补单，还是先封车？');
  },
  choices:[
    { t:'补单，按圣山发车', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.flag('kj_clerk_manifest_signed'); s.add({know:2,will:1}); return (s.year < 1090 ? '你在单子上补了「圣山」。驮兽队出了关口，你才想起，圣山接货的人从来不签收。' : '你在单子上补了「圣山」。车出了关口，你才想起，圣山接货的人从来不签收。'); } },
    { t:'开箱核对，再封车', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.flag('kj_clerk_manifest_checked'); s.add({know:2,fars:2}); return '箱子里除了供物，还有一叠没有编号的兽皮。你把箱子重新封好，记住了那队货的号牌。'; } },
    { t:'去蔓珠院问清楚再发', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.flag('kj_clerk_temple_checked'); s.add({will:2,know:1}); return '蔓珠院的修士看了单子，说这队货不是给圣山的。你回去时，管事已经换了另一张单子。'; } }
  ]
}
];
