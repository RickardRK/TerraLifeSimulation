import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 维多利亚职业：学者 / vic_scholar_t2（T2 讲师；旧 events.ts 保留，不并入本文件） */

export const VIC_SCHOLAR_TIER2: EventDef[] = [
  {
    id: 'vic_scholar_t2', w: 7, pri: 1, once: true, after: ['E:vic_scholar_t1'],
    cond: s => s.country === '维多利亚' && s.career === '学者' && s.careerTier >= 1 && s.age >= 20
      && atCareerPlace(s),
    text: s => s.estate === '贵族'
      ? '家里替你说了句话，学院把讲师的名分给了你。开课前收到一份书目，列着三十七册暂不借阅的书；其中三册是你课上要用的。档案员把封条贴在书柜上，等你的签名。'
      : '你升了讲师。学院收到一份书目，列着三十七册暂不借阅的书；其中三册是你课上要用的。档案员把封条贴在书柜上，等你的签名。',
    choices: [
      { t: '在封条上签字，把课改掉', r: s => { s.flag('vic_scholar_t2'); s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ know: 1, wealth: 1, will: -2 }); return '你把课改成了另一套讲义。那三册书在柜子里放了一整个冬天，封条没有动过，也没有人来查。'; } },
      { t: '夜里把三册的抄本带出来，课照旧', r: s => { s.flag('vic_scholar_t2'); s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ know: 3, fars: 2, will: 2 }); if (s.chance(0.3)) { s.add({ fame: -2, will: -1 }); return '第三册还没抄完，档案员就站在了门口。书被收走，你被叫去问了一次话，课停了一个月。'; } return '你在灯下抄了三个晚上。课上照旧用那三册，下课把抄本锁进自己的抽屉。'; } },
      { t: '把书目抄一份，托人递到议会那边', r: s => { s.flag('vic_scholar_t2'); s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ know: 2, fars: 3, fame: 1 }); if (s.chance(0.25)) { s.add({ fame: -2 }); return '递出去的东西先到了审查官桌上。学院查了一圈，没有人认，你的名字最后被写在报告的末尾。'; } return '两个月后，那份书目被退回来，上面多了几行批注。档案员把封条撕了，没有说是谁让撕的。'; } }
    ]
  }
];
