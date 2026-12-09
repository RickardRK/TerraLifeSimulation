import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

function securityBureau(s: any): string {
  if (s.year > 1102 || (s.year === 1102 && s.month >= 4)) return '新政府的人';
  if (s.year === 1102 && s.month >= 2) return '特辖局';
  return '第三局';
}

/* 乌萨斯职业链：文官（增量链，旧 events 不动） */

export const URSUS_OFFICIAL_TIER3: EventDef[] = [
  {
    id: 'ursus_official_t3', w: 6, pri: 1, once: true,
    settlement: ['mobile', 'town'],
    cond: s => s.country === '乌萨斯' && s.career === '文官' && s.careerTier >= 2
      && s.age >= (s.has('career_favored') ? 24 : 26)
      && atCareerPlace(s)
      && s.fired.has('ursus_official_t2'),
    text: s => (s.has('career_favored') ? '上面有人点了你的名字，你比同批人早一步。' : '') + '旧档清理的命令下来了：所有与旧贵族兵变有关的卷宗都要重新登记。你手里有一本名册，上面有些名字已经死了，有些名字现在坐在部里里。' + securityBureau(s) + '派人坐在你旁边，说这次登记要留一份副本。',
    choices: [
      { t: '按原名册登记，一个字不改', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ will: 4, know: 3, fame: 2 }); if (s.risk(0.2)) { s.add({ wealth: -2 }); return '你原名登记。上面退回两次，第三次收下了；你的名字也从升迁名单上退了下来。'; } return '你原名登记。没有人表扬你，但归档那天的部里比平时安静。'; } },
      { t: '把还活着的人先划掉', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ know: 2, wealth: 2, will: -2 }); return '你把还活着的人先划掉了。名册干净了，部里里有人向你点头，也有人不再看你。'; } },
      { t: '只交登记表，不交出名册', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ fars: 3, know: 2, fame: -1 }); return '你只交了登记表，把名册锁进自己的柜子。上面催了三次，最后换了个人来清档。'; } }
    ]
  }
];
