import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../cond";

export const KJ_EVENTS_FACTIONS: EventDef[] = [
{
    id:'kjerag_ratatos_fake_death_1101', w:6, once:true,
    cond:s => s.country==='谢拉格' && inYears(1101,1102)(s) && s.age>=16 &&
      (s.family==='布朗陶' || atPlace(['布朗陶货栈','布朗陶领地','布朗陶林地','布朗陶湖畔','科林斯镇'])(s)),
    text:s => '布朗陶的货栈挂了白。传话的是休露丝身边的人：菈塔托丝死了，死因没有写，丧礼也不让人靠近。可你在账房看见一笔新账，字迹像是她的；管事把账本合上，说：这几天，别问，也别往外说。',
    choices:[
      { t:'按家里说的守口', r:s => { s.add({know:3,will:2,fame:1}); return '你没有问。白布挂了七天，货栈照常开门；第八天，账房那页新账被人撕走了。'; } },
      { t:'去后门找管事问清楚', r:s => { s.add({fars:3,know:2,will:1}); if (s.chance(0.3)) { s.add({fame:-2}); return '管事没有回答，只让你把一箱货送到科林斯镇。箱子里没有货，只有一张写着日期的纸。'; } return '管事看了你很久，说：家主没死，但这话你最好当没听过。'; } },
      { t:'把消息递给蔓珠院', r:s => { s.add({will:3,fame:2,wealth:-2}); if (s.chance(0.3)) { s.leaveCareer(); s.setCareer('流民',0); return '你把消息送了出去。蔓珠院收下了，布朗陶也很快知道了；第二天，货栈的名册上没有你的名字。'; } return '你把消息送了出去。蔓珠院没有公开，但从此对你客气了一层。'; } }
    ]
  }
];
