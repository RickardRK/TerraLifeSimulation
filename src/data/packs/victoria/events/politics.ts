import type { EventDef } from "../../../../types";
import { careerIn, inYears } from "../../../cond";

/* 维多利亚政治线：议员入口。原先议员只有本地职业表和两个议员事件，却没有入职入口。 */
export const VIC_EVENTS_POLITICS: EventDef[] = [
{
  id:'vic_mp_entry', careerEntry:true, w:10, once:true, pri:2,
  cond:s => s.country==='维多利亚' && inYears(1098,1103)(s) && s.age>=26 && s.stats.fame>=18 && careerIn(['文官','学者','商人','军人','工人'])(s),
  text:s => { const where = s.career==='军人' ? '军中' : s.career==='学者' ? '学院' : s.career==='商人' ? '商行' : '工厂'; return '新议会补选，有人提起你的名字。推荐人说，你在' + where + '里有人认得，票不一定多，但至少不是空白。'; },
  choices:[
    { t:'接受提名，进议会', r:s => { s.setCareer('议员',0); s.add({fame:4,know:2,wealth:-1}); return '你进了议会。第一次坐在那张长桌前，你发现自己代表的不是自己。'; } },
    { t:'先替别人做幕僚', r:s => { s.setCareer('文官',0); s.add({know:2,fame:1}); return '你没接提名，去给一位议员做幕僚。议会里的路，你从侧门先走一遍。'; } },
    { t:'拒绝，继续做原来的事', r:s => { s.add({will:2,fame:-1}); return '你拒绝了。推荐人没再劝，只说：下一次未必还有位置。'; } }
  ]
}
];
