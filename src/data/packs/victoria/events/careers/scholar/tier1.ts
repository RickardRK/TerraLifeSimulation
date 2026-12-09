import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 维多利亚职业：学者 / vic_scholar_t1（T1 入行；旧 events.ts 保留，不并入本文件） */

export const VIC_SCHOLAR_TIER1: EventDef[] = [
  {
    id: 'vic_scholar_t1', careerEntry: true, w: 9, pri: 1, once: true,
    cond: s => s.country === '维多利亚' && s.career === '学者' && s.age >= 18
      && atCareerPlace(s),
    text: s => s.estate === '贵族'
      ? '家里托人把你送进学院，先站上讲台下面的位置。主讲人病了，助教把讲义推给你：照着念，别自己加。'
      : '你第一次站上讲台下面的位置。主讲人病了，助教把讲义推给你：照着念，别自己加。',
    choices: [
      { t: '照讲义念完，一个字不多', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); s.add({ know: 2, will: 1 }); return '你念完了。台下的人各看各的书，只有最后一排有人抬头看了你一眼。'; } },
      { t: '加一段自己从旧抄本里读来的注', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); s.add({ know: 3, fame: 1 }); if (s.chance(0.2)) { s.add({ will: -1, fame: -1 }); return '讲到一半，门边的讲师咳了一声。你抬头，发现他的讲义上根本没有这一段。课后你被留了下来。'; } return '你加的那段注让台下第一次安静下来。助教在门口听完，什么也没说，把讲义的下一页翻给了你。'; } },
      { t: '让学生自己念，你在下面听他们怎么断句', roles:['civilian','student','noble','infected','retired'], r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); s.add({ fars: 2, know: 2, fame: 1 }); return '学生念得七零八落。你听出谁读过书、谁只是背过书；下课的时候，你把名字记在了讲义背面。'; } }
    ]
  }
];
