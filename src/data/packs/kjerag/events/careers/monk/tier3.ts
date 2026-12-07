import type { EventDef } from "../../../../../../types";
import { atPlace, inYears } from "../../../../../cond";

/* 谢拉格职业：monk / tier3 */

export const MONK_TIER3: EventDef[] = [
{
  id:'kjerag_monk_tier3', w:5, once:true,
  cond:s => s.country==='谢拉格' && s.career==='修士' && s.careerTier>=2 && s.age>=28 && inYears(1092,1103)(s) && atPlace(['蔓珠院','圣山'])(s),
  after:['E:kjerag_monk_tier2'],
  text:s => '你成了经师。大典前，正本、改写本和旧抄本同时摆在经堂；三族的人都来问，今年该念哪一版。你知道念错一页，经堂的钥匙就不再归你。',
  choices:[
    { t:'念正本，不改一字', req:s => s.stats.know>=35, reqText:'你读不出正本里被改过的那一页。', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({will:4,know:3,fame:1}); if (s.chance(0.25)) { s.setCareerTier(1); return '你念了正本。三族当场没有发作；大典之后，经堂换了掌钥的人。'; } return '你念了正本。大典很静，只有翻经页的声音。'; } },
    { t:'念改写本，先让大典过去', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({know:2,wealth:2,will:-2}); return '你念了改写本。大典顺利结束，三族的人都点了头；回经堂时，你把正本锁进了最下面的柜子。'; } },
    { t:'称病不出，让他们自己选', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({fars:3,will:2,fame:-2}); if (s.chance(0.3)) { s.setCareerTier(1); return '你称病没去。大典照常举行，经堂的钥匙却在那天换了一把。'; } return '你称病没去。大典照常举行，三族第一次自己念完了那一段。'; } },
    { t:'从灯火和风向看出大典要乱', req:s => s.stats.fars>=35, reqText:'远见不足（需 35）', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({fars:3,know:2,will:2,fame:1}); return '你看见经堂的灯焰朝同一个方向倒，风却不是那个方向。你提前把正本和旧抄本分开收好；大典那天，果然有人来翻经堂。'; } }
  ]
},

{
  id:'kjerag_monk_saint', w:5, once:true,
  cond:s => s.country==='谢拉格' && s.career==='修士' && s.careerTier>=2 && s.age>=28 && inYears(1098,1103)(s) && atPlace(['圣山','蔓珠院'])(s),
  after:['E:kjerag_monk_tier3'],
  text:s => '大典之后，经堂的侧门被人推开。恩雅没有穿圣女袍，只带了一盏灯，站在门边问你：经堂现在听谁的？你知道这句话问的不是灯，是她兄长和三族之间的那点余地。',
  choices:[
    { t:'照新例说：经堂只听圣山', r:s => { s.add({will:3,know:3,fame:2}); if (s.chance(0.3)) { s.leaveCareer(); s.setCareer('流民',0); return '你照新例答了。恩雅看了你很久，把灯留在经堂；第二天，长老收回了你的钥匙。'; } return '你照新例答了。恩雅把灯留在经堂，说以后大典前，她会先来听一遍。'; } },
    { t:'照旧例说：经堂不替任何人站边', r:s => { s.add({will:4,know:2,fame:1}); return '你照旧例答了。恩雅没有反驳，只把灯芯拨亮了一点，说：那就再撑一阵。'; } },
    { t:'反问她：圣女自己想听谁的', r:s => { s.add({fars:3,will:2,know:1}); if (s.chance(0.25)) { s.add({fame:-2}); return '你问完，恩雅沉默了一会儿，说她也不知道。她走的时候，灯还留在经堂。'; } return '你问完，恩雅笑了一下，说：至少你还敢问。她走的时候，灯留在了经堂。'; } }
  ]
}
];
