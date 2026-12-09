import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 乌萨斯职业：学者 / ursus_scholar_t3（T3 教授；学院线） */

export const URSUS_SCHOLAR_TIER3: EventDef[] = [
  {
    id: 'ursus_scholar_t3', w: 6, pri: 1, once: true, after: ['E:ursus_scholar_t2'],
    cond: s => s.country === '乌萨斯' && s.career === '学者' && s.careerTier >= 2 && s.age >= 26
      && atCareerPlace(s),
    text: s => {
      const stance = s.has('ursus_scholar_kept')
        ? '你留下的那份抄本还在讲义夹层里。'
        : s.has('ursus_scholar_reported')
          ? '你划掉的名字没有回来，但院系记得是你动的那支笔。'
          : s.has('ursus_scholar_refused')
            ? '停掉的课后来换了人开，你被调去管一间小阅览室。'
            : '你在这间学院待的年头，已经比大多数学生长。';
      return '你成了教授，手上带着研究院的项目。项目要结项，上面派来的人坐在后排听了一节；系主任把一份新目录推给你：上面有几组数据要删，有几份成果不能署你的名字。' + stance + '这一次，签字栏在你的名字旁边。';
    },
    choices: [
      { t: '按委托要求删观测记录，先把经费保下来', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ know: 3, fame: 1, will: -2 }); return '你删了观测记录。委托收尾，经费续了一年，成果署名里没有你。'; } },
      { t: '把原始观测记录另存一份，不交出去', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ know: 3, fars: 2, will: 2, fame: -1 }); if (s.chance(0.3)) { s.add({ fame: -2, wealth: -1 }); return '有人发现了你另存的副本。院里来查，你被调离了核心组，副本也被收走。'; } return '你把原始观测记录存了下来。来查的人没有发作，只在门口多站了一会儿。'; } },
      { t: '辞去教授，去档案馆做研究', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.leaveCareer(); s.setCareer('文官', 1); s.add({ know: 3, fars: 2, will: 1 }); return '你辞了教授，去了档案馆。窗外没有学生，只有一排排旧柜子。'; } }
    ]
  }
];
