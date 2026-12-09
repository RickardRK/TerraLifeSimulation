import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 乌萨斯职业：学者 / ursus_scholar_t1（T1 入行；学院线） */

export const URSUS_SCHOLAR_TIER1: EventDef[] = [
  {
    id: 'ursus_scholar_t1', careerEntry: true, w: 9, pri: 1, once: true,
    cond: s => s.country === '乌萨斯' && s.career === '学者' && s.age >= 18
      && atCareerPlace(s),
    text: s => (s.estate === '贵族' ? '家里替你递了话，学院收下了你的名字。' : '你考进了学院。')
      + '第一堂课在旧楼三层，窗子关不严，风把讲义吹得哗哗响；先生念到一半停下来，问：这一段，你们信吗？',
    choices: [
      { t: '照着讲义讲完，先把课站住', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); s.flag('ursus_scholar_lecture'); s.add({ know: 2, will: 1, fame: 1 }); return '你把课讲完了。下课时没有人提问，但也没有人走。'; } },
      { t: '把讲义改掉，讲自己查到的版本', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); s.flag('ursus_scholar_revised'); s.add({ know: 3, fars: 2, will: 1 }); return '你改了两页。先生听完，把粉笔放回盒里，说：下次别在课上讲。'; } },
      { t: '先不讲课，去档案室把旧册子翻一遍', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); s.flag('ursus_scholar_archive'); s.add({ know: 3, fame: -1 }); return '你在档案室待到锁门。旧册子上有几页被裁掉了，切口很齐。'; } }
    ]
  }
];
