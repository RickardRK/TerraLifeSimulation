import type { EventDef } from "../../../../types";
import { atPlace, inYears } from "../../../cond";
import { URSUS_DISTRICTS, placesAt } from "../../../misc";
import { ARMIES } from "../../../armies";

/* 乌萨斯事件：杂项（次长之路、清剿之后）（2 个事件） */
export const URSUS_EVENTS_MISC: EventDef[] = [
{
      id:'chain_ursus_bureau', w:5, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='文官' && s.careerTier>=1 && s.stats.fame>=25 && inYears(1090, 1102)(s),
      text:s => '部里空出一个位置。有人替你说了话，也有人在背后说了另一套。你要走哪一条？',
      choices:[
        { t:'按规矩走，把履历摆出来', r:s => { s.add({fame:4,know:3,will:2}); s.careerTier = 3; s.flag('bureau_chief'); return '你的履历摆了一桌子。会开完，位置是你的。'; } },
        { t:'找人递话', r:s => { s.add({wealth:-3,fame:2}); if (s.chance(0.5)) { s.careerTier = 3; s.flag('bureau_chief'); return '话递到了。位置到手，你也欠了一份人情。'; } return '钱花了，话没递到。位置给了别人。'; } },
        { t:'不争，等下一次', r:s => { s.add({will:3,know:1}); return '你没争。下一次空位是两年后，那时候你已经不想走了。'; } }
      ]
    },
{
      id:'ursus_after_purge', w:7, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.has('purged') && inYears(1094, 1103)(s) && s.age>=18,
      text:s => '那天清掉的「污染点」里，有一间屋子，桌上还摆着没吃完的饭。你回到营地，洗手洗了三遍，还是觉得有味道。',
      choices:[
        { t:'跟人去喝酒', r:s => { s.add({ will:-3, wealth:-1, vit:-1 }); return '你喝到半夜。有人开始说笑，你跟着笑，笑完更难受。'; } },
        { t:'找个人把过程说一遍', r:s => { s.add({ will:-2, know:2 }); return '你说了一遍。听的人没插话，最后只说：以后别说这些。'; } },
        { t:'什么也不说，照常睡', r:s => { s.add({ will:-4 }); return '你躺下，闭眼。那间屋子里的桌子，比什么都清楚。'; } }
      ]
    }
];
