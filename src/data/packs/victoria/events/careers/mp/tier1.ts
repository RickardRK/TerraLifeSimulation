import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 维多利亚职业：议员 / vic_mp_t1（T1 入行；旧 events.ts 保留，不并入本文件） */

export const VIC_MP_TIER1: EventDef[] = [
  {
    id: 'vic_mp_t1', careerEntry: true, w: 9, pri: 1, once: true,
    cond: s => s.country === '维多利亚' && s.career === '议员' && s.age >= 18
      && atCareerPlace(s),
    text: s => s.estate === '贵族'
      ? '家里替你谋了个候补议员的位子。你头一回坐在大厅的后排，前面的人为一笔修铁路的钱吵到中午；你手里的文件上写着：本席无表决权，可列席。散会时，一个老议员把一叠名单塞给你，说这是你选区的人。'
      : '你第一次坐在大厅的后排。前面的人为一笔修铁路的钱吵到中午，你手里的文件上写着：本席无表决权，可列席。散会时，一个老议员把一叠名单塞给你，说这是你选区的人。',
    choices: [
      { t: '把名单从头到尾读一遍，记住上面的人', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); s.add({ know: 2, fame: 1, will: 1 }); return '名册上有些名字后面画了圈，有些没有。你读完抬头，大厅里的人已经走了大半。'; } },
      { t: '先去和后排的人吃一顿饭', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); s.add({ fame: 2, know: 1, wealth: -1 }); return '一顿饭吃到天黑。你记住了谁跟谁坐一桌，也记住了谁结的账。'; } },
      { t: '在会上提一个小问题，让记录员写下你的名字', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); s.add({ fame: 2, will: 1 }); if (s.chance(0.2)) { s.add({ fame: -1, will: -1 }); return '问题问到一半被人打断。记录员没有写下你的名字，只在页边划了一道。'; } return '你把问题问完，记录员写下了你的名字。散会时有人回头看了看后排。'; } }
    ]
  }
];
