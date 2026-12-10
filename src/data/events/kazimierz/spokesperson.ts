import type { EventDef } from "../../../types";
import { careerIn } from "../../core/cond";

/* 卡西米尔：商业联合会/公司的发言人。T1 入行，T2 站到台前，T3 替联合会说话。 */
export const KZ_SPOKESPERSON: EventDef[] = [
  {
    id: 'kazimierz_spokesperson_t1', w: 6, once: true, pri: 2, careerEntry: true,
    cond: s => s.country === '卡西米尔' && s.age >= 18 && s.age <= 32 && !s.has('kz_spokesperson_t1') &&
      (careerIn(['公司职员','记者'])(s) && s.careerTier >= 1 || s.stats.fame >= 8),
    text: s => '商业联合会招发言人助理。报名处的人看了你一眼，说这活不难：把公司想说的话说得好听一点，把不想说的话咽回去。',
    choices: [
      { t: '去试试', r: s => { s.flag('kz_spokesperson_t1'); s.setCareer('发言人',0); s.migrateTo('卡西米尔','卡瓦莱利亚基','town','去商业联合会应聘'); s.add({fame:2,know:2,will:1}); return '你被留下了。第一份工作是替一位董事改发言稿，改到第七版，他还没说行。'; } },
      { t: '不替人说话', r: s => { s.flag('kz_spokesperson_declined'); s.add({will:2,fars:1}); return '你走了。报名处的人没有留你，只说：想好了再来。'; } }
    ]
  },
  {
    id: 'kazimierz_spokesperson_t2', w: 6, once: true, pri: 2,
    cond: s => s.country === '卡西米尔' && s.career === '发言人' && s.careerTier <= 1 && s.has('kz_spokesperson_t1') && s.year - (s.careerSince || s.year) >= 2,
    text: s => '特锦赛前的发布会上，原本的发言人临时“身体不适”。台上空着一支话筒，台下坐满了记者和赞助商。',
    choices: [
      { t: '上去，把场子接住', r: s => { s.flag('kz_spokesperson_t2'); s.setCareerTier(1); s.add({fame:4,know:2,will:-1}); return '你说了十二分钟。第二天，报纸把你的名字和“临危受命”放在一起。'; } },
      { t: '把稿子让给同事', r: s => { s.flag('kz_spokesperson_t2'); s.setCareerTier(1); s.add({fame:1,know:3,will:2}); return '同事上了台。稿子是你写的，掌声归他；董事记住了你。'; } }
    ]
  },
  {
    id: 'kazimierz_spokesperson_t3', w: 6, once: true, pri: 2,
    cond: s => s.country === '卡西米尔' && s.career === '发言人' && s.careerTier >= 1 && s.has('kz_spokesperson_t2') && s.year - (s.careerSince || s.year) >= 4,
    text: s => '联合会的董事们要你在一份声明上签字：把一场“工业事故”说成意外，把死者的名字从名单上拿掉。签完，你会进联合会的常务董事名单。',
    choices: [
      { t: '签，替联合会把话说完', r: s => { s.flag('kz_spokesperson_t3'); s.setCareerTier(2); s.add({fame:5,wealth:3,will:-2}); return '你签了。第二天的头版没有死者，只有“事故已妥善处理”。'; } },
      { t: '不签，要求公开名单', r: s => { s.flag('kz_spokesperson_refused'); s.add({fame:2,will:4,wealth:-2}); return '你把笔放下。会议室安静了很久，然后有人把声明收走了。'; } },
      { t: '把声明副本交给报社', r: s => { s.flag('kz_spokesperson_leak'); s.add({fars:3,fame:1,will:2}); return '你把副本塞进报社的信箱。三天后，头版换了一个标题。'; } }
    ]
  }
];
