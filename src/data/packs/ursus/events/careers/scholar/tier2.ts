import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 乌萨斯职业：学者 / ursus_scholar_t2（T2 助教；学院线） */

export const URSUS_SCHOLAR_TIER2: EventDef[] = [
  {
    id: 'ursus_scholar_t2', w: 7, pri: 1, once: true, after: ['E:ursus_scholar_t1'],
    cond: s => s.country === '乌萨斯' && s.career === '学者' && s.careerTier >= 1 && s.age >= 20
      && atCareerPlace(s),
    text: s => '学院接下了帝国能源科学研究院的一项委托，让你整理三年的观测记录和旧讲稿，列一份能送上去的名录。名单上有几个名字，前几年还在项目里；也有人已经不在学院的名册里。系主任把红笔放在你手边，说：先划掉不能公开的，剩下的再抄。',
    choices: [
      { t: '按红笔划，先保住课', r: s => { s.setCareerTier(Math.max(s.careerTier, 2)); s.flag('ursus_scholar_reported'); s.add({ know: 2, fame: 1, will: -1 }); return '你划掉了几个名字。名录送上去，委托继续，课照常开；那几个名字后来没有再出现在任何成果名单上。'; } },
      { t: '把删掉的页私下留一份', r: s => { s.setCareerTier(Math.max(s.careerTier, 2)); s.flag('ursus_scholar_kept'); s.add({ know: 3, fars: 2, will: 1 }); return '你把删掉的页抄了一份，夹在观测记录里。系主任没有发现，红笔还放在原处。'; } },
      { t: '把红笔放下，问这份目录给谁看', r: s => { s.setCareerTier(Math.max(s.careerTier, 2)); s.flag('ursus_scholar_refused'); s.add({ will: 3, know: 1, fame: -1 }); return '你把红笔放下了。系主任看了你一会儿，把目录收进抽屉，说：那这项委托先停一停。'; } }
    ]
  }
];
