import type { EventDef } from "../../../../../../types";
import { atPlace, inYears } from "../../../../../cond";

/* 谢拉格职业：worker / tier1 */

export const WORKER_TIER1: EventDef[] = [
{
  id:'kjerag_worker_shift', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.career==='工人' && s.age>=18 && inYears(1090,1103)(s) && atPlace(['图里卡姆','图里卡姆工业区','矿区','谷地','希瓦艾什领地','银心湖','布朗陶货栈','科林斯镇','三号站台'])(s),
  text:s => (s.careerTier>=2 ? '你在这行已经有些年头，这次的事和刚入行时不一样。' : '') + '工头把班次表往墙上一贴：这个月夜班多一班，工钱按老样子。有人看完就把表撕了，也有人站着没动。',
  choices:[
    { t:'按表上夜班', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({vit:1,wealth:2,will:-1}); return '夜班的灯比白天亮。你下班时，图里卡姆的雾还没散。'; } },
    { t:'去找工头问工钱', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({will:2,fame:1}); if (s.chance(0.25)) { s.add({fame:-2,wealth:-1}); return '工头把表收了回去。下一班，最重的活分给了你。'; } return '工头沉默了一会儿，说这个月多给半成。'; } },
    { t:'和几个人一起不签', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({will:3,fame:2,wealth:-1}); return '你们没有签。第二天，表上换了一批名字，活还是那些活。'; } }
  ]
}
];
