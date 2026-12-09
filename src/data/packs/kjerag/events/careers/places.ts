import type { EventDef } from "../../../../../types";
import { atPlace, inYears } from "../../../../core/cond";

/* 谢拉格职业事件：KJ_EVENTS_CAREER_PLACES。按层级拆分，事件 id 与顺序由 index.ts 统一维护。 */

export const KJ_EVENTS_CAREER_PLACES: EventDef[] = [
{
  id:'kjerag_gate_check', w:6, once:false,
  cond:s => s.country==='谢拉格' && s.age>=16 && inYears(1090,1103)(s) && atPlace(['图里卡姆关口'])(s),
  text:s => '雪停之后，图里卡姆关口的车队排到了坡下。守关的人换班还没回来，管事把登记簿推给你：一车皮货、一车药材、一车没写货名，你放哪一辆先过？',
  choices:[
    { t:'按报关顺序放', r:s => { s.add({will:2,know:2}); return '你按顺序放行。没写货名的那辆车排在最后，车帘一直没拉开。'; } },
    { t:'先放药材，救人要紧', r:s => { s.add({fame:2,will:2,wealth:-1}); return '你先放了药材。货主连声道谢；后面那辆没写货名的车，在坡下等了很久。'; } },
    { t:'收钱，先放没写货名的那辆', r:s => { s.add({wealth:2,will:-2}); if (s.chance(0.25)) { s.add({fame:-3}); return '你收了钱。第二个月，喀兰贸易的账目课下来查了一轮，关口顺势换了管事，新管事第一件事就是查旧账。'; } return '你收了钱。那辆车过得很安静，车帘后的眼睛没有看你。'; } }
  ]
}
];
