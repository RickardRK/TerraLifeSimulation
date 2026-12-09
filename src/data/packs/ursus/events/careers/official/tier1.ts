import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 乌萨斯职业链：文官（增量链，旧 events 不动） */

export const URSUS_OFFICIAL_TIER1: EventDef[] = [
  {
    id: 'ursus_official_t1', careerEntry: true, w: 9, pri: 1, once: true,
    settlement: ['town'],
    cond: s => s.country === '乌萨斯' && s.career === '文官' && s.age >= 18
      && atCareerPlace(s),
    text: s => '你被分到部里抄公文。桌上压着一叠乡下送来的纸，最上面那张写着“请缓征”，墨迹被雨洇开了。官员说，先抄不急的，急的等他看完再说。',
    choices: [
      { t: '按规矩登记，等官员批', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); if (s.chance(0.1)) s.flag('career_favored'); s.add({ know: 2, will: 2 }); return '你把每张公文都登了记。官员后来抽走三张，剩下的压在柜底。'; } },
      { t: '先挑出最急的几张递上去', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); if (s.chance(0.1)) s.flag('career_favored'); s.add({ know: 3, fars: 2, fame: 1 }); return '你把最急的几张挑出来，放在官员每日必看的那一摞上。第二天，部里派人下了乡。'; } },
      { t: '收下办事人的钱，把顺序挪一挪', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); if (s.chance(0.1)) s.flag('career_favored'); s.add({ wealth: 2, fame: -1, know: 1 }); return '你把那几张挪到了后面。钱不多，但足够你换一双不漏水的靴子。'; } }
    ]
  }
];
