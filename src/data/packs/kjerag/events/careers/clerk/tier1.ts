import type { EventDef } from "../../../../../../types";
import { atPlace, inYears } from "../../../../../cond";

/* 谢拉格职业：clerk / tier1 */

export const CLERK_TIER1: EventDef[] = [
{
  id:'kjerag_clerk_ledger', w:7, pri:1, once:true, jobs:['公司职员'],
  cond:s => s.country==='谢拉格' && s.career==='公司职员' && s.age>=18 && inYears(1090,1102)(s) && atPlace(['图里卡姆','图里卡姆工业区','图里卡姆关口','三号站台'])(s),
  text:s => (s.careerTier>=2 ? '你在这行已经有些年头，这次的事和刚入行时不一样。' : '') + '喀兰贸易财务部把大典供物的承运单交给你：神像护符、矿石锻刀、粮食酒、兽皮披肩各装一车。最后一辆车没有装箱单，只写了「圣山」两个字。主管把笔递给你：补单，还是先封车？',
  choices:[
    { t:'补单，按圣山发车', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.flag('kj_clerk_manifest_signed'); s.add({know:2,will:1}); return '你在单子上补了「圣山」。车出了关口，你才想起，圣山接货的人从来不签收。'; } },
    { t:'开箱核对，再封车', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.flag('kj_clerk_manifest_checked'); s.add({know:2,fars:2}); return '箱子里除了供物，还有一叠没有编号的兽皮。你把箱子重新封好，记住了那辆车的车号。'; } },
    { t:'去蔓珠院问清楚再发', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.flag('kj_clerk_temple_checked'); s.add({will:2,know:1}); return '蔓珠院的修士看了单子，说这辆车不是给圣山的。你回去时，主管已经换了另一张单子。'; } }
  ]
}
];
