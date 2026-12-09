import type { EventDef } from "../../types";
import { hasSchool } from "../career/education";

/* 13–15 岁：平民在读刷校园，贵族刷家学；没在学的人走 teen_work/零工。 */

export const EVENTS: EventDef[] = [
  {
    id: 'school_teen_day', w: 6, once: false, pri: 0, cooldown: 1,
    cond: s => hasSchool(s.country) && (s.country === '乌萨斯' || s.country === '维多利亚') && s.age >= 13 && s.age <= 15 && !s.career && s.has('school_enrolled'),
    text: s => s.country === '维多利亚'
      ? '下午的课是维多利亚史。先生在讲狮王，窗外的工地也在敲，两个声音混在一起。'
      : '下午的课是帝国史。先生在讲一位早年的皇帝，窗外的风把讲义吹得翻页。',
    choices: [
      { t: '把课听完，抄完笔记', roles: ['civilian','student','noble','infected','retired'], r: s => { s.add({ know: 2, will: 1 }); return '你抄到下课。笔记有几页被风吹乱了，你又重新排了一遍。'; } },
      { t: '和同学去操场，先认识人', roles: ['civilian','student','noble','infected','retired'], r: s => { s.add({ fame: 1, will: 1 }); return '你在操场待到铃响。有几个人记住了你的名字。'; } },
      { t: '逃课去街上看看', roles: ['civilian','student','noble','infected','retired'], r: s => { s.add({ fars: 2, know: -1 }); return '你从后门溜出去。街上比教室热闹，也比教室冷。'; } }
    ]
  },
  {
    id: 'noble_teen_home', w: 6, once: false, pri: 0, cooldown: 1,
    cond: s => s.age >= 13 && s.age <= 15 && !s.career && s.has('home_tutored') && s.estate === '贵族',
    text: s => '先生今天没有讲书，而是把家里的账本和一张领地地图摊在桌上。他说：这些以后总得有人看。',
    choices: [
      { t: '把账本看完', roles: ['civilian','student','noble','infected','retired'], r: s => { s.add({ know: 2, wealth: 1 }); return '你看了半本。有几笔账没有写去处，先生也没有解释。'; } },
      { t: '让先生讲家里的旧事', roles: ['civilian','student','noble','infected','retired'], r: s => { s.add({ know: 1, will: 1, fame: 1 }); return '先生讲了一个下午。有些名字你听过，有些没有。'; } },
      { t: '合上账本，去院子里走走', roles: ['civilian','student','noble','infected','retired'], r: s => { s.add({ will: 2, fars: 1 }); return '你在院子里站了一会儿。屋里的人还在等你回去。'; } }
    ]
  }
];
