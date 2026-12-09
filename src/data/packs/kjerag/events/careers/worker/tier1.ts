import type { EventDef } from "../../../../../../types";
import { atCareerPlace } from "../../../../../core/cond";

/* 谢拉格职业：worker / tier1 */

export const WORKER_TIER1: EventDef[] = [
{
  id:'kjerag_worker_shift', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.career==='工人' && s.age>=18 && atCareerPlace(s),
  text:s => {
    const vet = ((s.careerTier>=2 || s.age>=30) ? '你在这行已经有些年头，这次的事和刚入行时不一样。' : '');
    if (s.year < 1090) return vet + (s.estate==='贵族' ? '家里把你送到图里卡姆的货栈，说是历练：不领长工的工钱，只让你跟着学看班次和货单。工头不打卡，按日头和货车的班次算工；从前在族里，你看的是牧场和雪时，如今要一整天站在同一个门口。这个月夜班多一班，工钱按老样子。班上的长工有人听完就把手里的草绳往地上一扔，也有人站着没动，还有人连货单上的记号都认不全。' : '你第一次在图里卡姆的货栈做长工。工头不打卡，按日头和货车的班次算工；从牧场下来的人，还不习惯一整天站在同一个门口。这个月夜班多一班，工钱按老样子。有人听完就把手里的草绳往地上一扔，也有人站着没动，还有人连货单上的记号都认不全。');
    return vet + (s.estate==='贵族' ? '家里把你安排进图里卡姆的工段，让你替家里看着这一摊。工头把班次表往墙上一贴。表上印着从维多利亚运来的打卡钟时刻，密密麻麻。从前在族里，什么时候出工看太阳和风雪；现在，得对着那个一响就吃人的铁壳子算时间。这个月夜班多一班，工钱按老样子。有人看完就把表撕了，也有人站着没动，还有人连表上的字都认不全。' : '工头把班次表往墙上一贴。表上印着从维多利亚运来的打卡钟时刻，密密麻麻。以前在牧场，你们看太阳和风雪决定什么时候歇；现在，得对着那个一响就吃人的铁壳子算时间。这个月夜班多一班，工钱按老样子。有人看完就把表撕了，也有人站着没动，还有人连表上的字都认不全。');
  },
  choices:[
    { t:'按表上夜班', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({vit:1,wealth:2,will:-1}); return '夜班的灯比白天亮。你下班时，图里卡姆的雾还没散。'; } },
    { t:'去找工头问工钱', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({will:2,fame:1}); if (s.chance(0.25)) { s.add({fame:-2,wealth:-1}); return '工头把表收了回去。下一班，最重的活分给了你。'; } return '工头沉默了一会儿，说这个月多给半成。'; } },
    { t:'和几个人一起不签', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({will:3,fame:2,wealth:-1}); return '你们没有签。第二天，表上换了一批名字，活还是那些活。'; } }
  ]
}
];
