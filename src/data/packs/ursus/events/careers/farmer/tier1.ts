import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 乌萨斯职业链：农人（增量链，旧 events 不动） */

export const URSUS_FARMER_TIER1: EventDef[] = [
  {
    id: 'ursus_farmer_t1', careerEntry: true, w: 9, pri: 1, once: true,
    settlement: ['wild'],
    cond: s => s.country === '乌萨斯' && s.career === '农人' && s.age >= 18 && atCareerPlace(s),
    text: s => '村里按户分地。你家那块在河湾，春天水先到，秋天粮也先烂。村社头人说，今年租子照旧，种不种由你。',
    choices: [
      { t: '按老法把地种满', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); if (s.chance(0.1)) s.flag('career_favored'); s.add({ will: 2, vit: 2, wealth: 1 }); return '你把地种满了。秋天粮下来，先交租，剩下的刚够过冬。'; } },
      { t: '去问头人能不能少交一点', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); if (s.chance(0.1)) s.flag('career_favored'); s.add({ know: 2, fame: 1 }); return '头人听完，说租子是上头定的；他给你指了条去新城找活的近路。'; } },
      { t: '把地转租，自己去城里找活', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); if (s.chance(0.1)) s.flag('career_favored'); s.add({ fars: 3, wealth: 1, will: -1 }); return '你把地转给邻户，背着包去了城里。城门口招工的人比地里的草还多。'; } }
    ]
  }
];
