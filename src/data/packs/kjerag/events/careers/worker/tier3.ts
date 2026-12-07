import type { EventDef } from "../../../../../../types";
import { atPlace, inYears } from "../../../../../cond";

/* 谢拉格职业：worker / tier3 */

export const WORKER_TIER3: EventDef[] = [
{
  id:'kjerag_worker_tier3', w:5, once:true,
  cond:s => s.country==='谢拉格' && s.career==='工人' && s.careerTier>=2 && s.age>=26 && inYears(1092,1103)(s) && atPlace(['图里卡姆','图里卡姆工业区','矿区','谷地','银心湖','三号站台','科林斯镇'])(s),
  after:['E:kjerag_worker_tier2'],
  text:s => {
    const phase = s.year <= 1093
      ? '铁路要在通车前把最后一段铺完；往更深的矿区的新线也已经在测量。'
      : '铁路已经通车，现在要往更深的矿区铺支线，还要修一条没人说得清用途的新线。';
    const rumor = '工人们私下说，那条新线要修到圣山方向；佩尔罗契的人骂铁路把铜臭味带上山。';
    return '你成了工段长。' + phase + rumor + '诺希斯带着图纸到了工地。他没有问工期，只把轨距标准指给你看：比段里现行的严一倍。他说：按这个标准铺，铺不完的段，他来想办法；但铺歪了的，他一个都不会签收。工头说，冻伤的工人家属那边由他去谈。签字的位置在你手里，签错这一回，段里以后就没有你的位置。';
  },
  choices:[
    { t:'先停工检查，按诺希斯的标准重铺', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({will:4,know:2,fame:2,wealth:-2}); if (s.chance(0.3)) { s.setCareerTier(1); return '你停了工。工期误了，段里撤了你的管事名分；但那年冬天，冻土上没有死人。'; } return '你停了工。工期误了半个月，检查队从轨道里挖出一段空心的枕木。诺希斯没有道谢，但第二天，段里收到一批新枕木，签收人是他。'; } },
    { t:'按段里的进度先铺，别让工段停', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({wealth:3,know:2,will:-2}); if (s.chance(0.35)) { s.add({fame:-3}); return '你赶完了工期。通车那天，段里没有开庆功会；有一节车皮在冻土上停了下来，再没动过。诺希斯来看了那段轨道，没有骂人，只说了一句：这段我重算，你们先回去。'; } return '你赶完了工期。段里给你记了一功，工头在酒桌上说你能扛事。'; } },
    { t:'把冻土和伤情写进报告，送到族里', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({know:3,will:2,fame:1}); if (s.chance(0.25)) { s.setCareerTier(1); return '你把报告送到族里。报告被压了下来，你的名字也从段里的名册上消失了。'; } return '你把报告送到族里。没有人回信，但下一批工人上工时，领到了新的手套。'; } },
    { t:'听出枕木下面的空响', req:s => s.stats.fars>=35, reqText:'远见不足（需 35）', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({fars:3,know:2,will:2,fame:1}); return '你趴下去听了听：枕木下面的冻土是空的。你让这一段全部重铺，工期多拖了半个月，但没有人在冬天被埋在轨道下面。'; } }
  ]
}
];
