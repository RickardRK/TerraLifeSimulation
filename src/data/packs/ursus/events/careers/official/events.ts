import type { EventDef } from '../../../../../../types';
import { inYears } from '../../../../../core/cond';

export const URSUS_CAREER_OFFICIAL: EventDef[] = [
{
      id:'chain_ursus_bureau', w:5, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='文官' && s.careerTier>=1 && s.stats.fame>=25 && inYears(1090, 1102)(s),
      text:s => '部里空出一个位置。有人替你说了话，也有人在背后说了另一套。你要走哪一条？',
      choices:[
        { t:'按规矩走，把履历摆出来', r:s => { s.add({fame:4,know:3,will:2}); s.careerTier = 3; s.flag('bureau_chief'); return '你的履历摆了一桌子。会开完，位置是你的。'; } },
        { t:'找人递话', r:s => { s.add({wealth:-3,fame:2}); if (s.chance(0.5)) { s.careerTier = 3; s.flag('bureau_chief'); return '话递到了。位置到手，你也欠了一份人情。'; } return '钱花了，话没递到。位置给了别人。'; } },
        { t:'不争，等下一次', r:s => { s.add({will:3,know:1}); return '你没争。下一次空位是两年后，那时候你已经不想走了。'; } }
      ]
    }
];
