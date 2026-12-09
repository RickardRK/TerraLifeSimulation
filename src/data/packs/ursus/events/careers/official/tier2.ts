import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

function securityBureau(s: any): string {
  if (s.year > 1102 || (s.year === 1102 && s.month >= 4)) return '新政府的人';
  if (s.year === 1102 && s.month >= 2) return '特辖局';
  return '第三局';
}

/* 乌萨斯职业链：文官（增量链，旧 events 不动） */

export const URSUS_OFFICIAL_TIER2: EventDef[] = [
  {
    id: 'ursus_official_t2', w: 7, pri: 1, once: true,
    settlement: ['mobile', 'town'],
    cond: s => s.country === '乌萨斯' && s.career === '文官' && s.careerTier >= 1
      && s.age >= (s.has('career_favored') ? 19 : 20)
      && atCareerPlace(s)
      && s.fired.has('ursus_official_t1'),
    text: s => (s.has('career_favored') ? '上面有人点了你的名字，你比同批人早一步。' : '') + '你升了官员。矿务处送来一份塌方报告：死三个人，册子上写的是“设备故障”，可附页的领料单显示支架半年前就该换。官员让你把附页抽掉，只留正文归档；' + securityBureau(s) + '的人也在场，他没有说话，只把名字记在本子上。',
    choices: [
      { t: '把附页留下，照原样归档', r: s => { s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ will: 3, know: 2, fame: 1 }); return '你把附页留在了卷宗里。官员翻到时看了你很久，最后什么也没说。'; } },
      { t: '按官员说的抽掉附页', r: s => { s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ wealth: 2, know: 2, will: -2 }); return '你抽掉了附页。卷宗送上去，矿务处的名字干干净净，你的手却一直没暖过来。'; } },
      { t: '把附页抄一份，另存到别处', r: s => { s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ fars: 3, know: 2, fame: -1 }); return '你抄了一份附页，夹在一本旧税册里。没人发现，但从此你每次进档案房都会先看一眼那本册子。'; } }
    ]
  }
];
