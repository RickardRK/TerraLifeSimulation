import type { EventDef } from "../../types";
import { atPlace } from "../core/cond";

/* 学生日常与三年校园线：只对有学校的 U/V 开放，career = 学生。 */

const SCHOOL_PLACES = ['圣骏堡', '切尔诺伯格', '伦蒂尼姆'];

function schoolWhere(s: any): string {
  if (s.country === '乌萨斯') return s.place === '切尔诺伯格' ? '切尔诺伯格的学校' : '圣骏堡的学校';
  return '伦蒂尼姆的学校';
}

export const STUDENT_LIFE: EventDef[] = [
  {
    id: 'student_first_year', w: 8, once: true, pri: 2,
    cond: s => (s.country === '乌萨斯' || s.country === '维多利亚') && s.career === '学生'
      && atPlace(SCHOOL_PLACES)(s) && s.year - (s.careerSince || s.year) === 0 && s.age >= 16,
    text: s => '开学第一周，' + schoolWhere(s) + '的走廊里还贴着旧课表。先生把一摞讲义放在桌上，说这学期先学怎么提问，再学怎么回答。',
    choices: [
      { t: '每天去图书馆，先把底子补上', roles: ['student'], r: s => { s.flag('student_life_library'); s.add({ know: 3, will: 1 }); return '你在图书馆待到闭馆。管理员后来给你留了一把靠窗的椅子。'; } },
      { t: '和同班的人混熟，先站住脚', roles: ['student'], r: s => { s.flag('student_life_friends'); s.add({ fame: 2, will: 2 }); return '你记住了半个班的名字。有人开始把笔记借给你。'; } },
      { t: '去听高年级的课，看看后面学什么', roles: ['student'], r: s => { s.flag('student_life_advanced'); s.add({ know: 2, fars: 2 }); return '你坐在最后一排听了一节高年级的课。大部分没听懂，但你记住了几个词。'; } }
    ]
  },
  {
    id: 'student_second_year', w: 8, once: true, pri: 2,
    cond: s => (s.country === '乌萨斯' || s.country === '维多利亚') && s.career === '学生'
      && atPlace(SCHOOL_PLACES)(s) && s.year - (s.careerSince || s.year) === 1 && s.age >= 17,
    text: s => '第二年，课程开始分岔。有人准备考试，有人开始找门路；先生在课上提了一句：你们这些人里，最后能留下来读书的不会太多。',
    choices: [
      { t: '准备考试，争取继续读', roles: ['student'], r: s => { s.flag('student_life_exam'); s.add({ know: 3, will: 2 }); return '你把旧讲义翻了三遍。考试那天，窗外下了很久的雨。'; } },
      { t: '和同学办一份小报，写学校里的事', roles: ['student'], r: s => { s.flag('student_life_paper'); s.add({ fame: 3, know: 2, will: 1 }); return '第一期只印了五十份。贴在布告栏上，第二天就被人撕走了一半。'; } },
      { t: '去城里找活，先攒点钱', roles: ['student'], r: s => { s.flag('student_life_work'); s.add({ wealth: 2, fars: 2 }); return '你在放学后去铺子里帮忙。工钱不多，但够买纸和墨水。'; } }
    ]
  },
  {
    id: 'student_third_year', w: 8, once: true, pri: 2,
    cond: s => (s.country === '乌萨斯' || s.country === '维多利亚') && s.career === '学生'
      && atPlace(SCHOOL_PLACES)(s) && s.year - (s.careerSince || s.year) >= 2 && s.age >= 18,
    text: s => '第三年，大家都在说毕业以后的事。有人继续读，有人去官署，有人回家；先生把一张表放在你面前，表上列着几条路，没有一条写着“容易”。',
    choices: [
      { t: '继续读，准备进学院', roles: ['student'], r: s => { s.flag('student_life_scholar'); s.add({ know: 3, fame: 1, will: 2 }); return '你把毕业之后要读的书先借了出来。书很重，抱回宿舍时胳膊发酸。'; } },
      { t: '去商行或官署找事做', roles: ['student'], r: s => { s.flag('student_life_office'); s.add({ know: 2, fame: 2, wealth: 1 }); return '你去了几趟商行和官署。有人收下你的名字，有人让你回去等消息。'; } },
      { t: '先回家，帮家里撑过这一年', roles: ['student'], r: s => { s.flag('student_life_home'); s.add({ will: 2, wealth: 1 }); return '你收拾行李回了家。学校的事没有断，只是暂时放在一边。'; } }
    ]
  },
  {
    id: 'student_campus_day', w: 4, once: false, pri: 0, cooldown: 1,
    cond: s => (s.country === '乌萨斯' || s.country === '维多利亚') && s.career === '学生'
      && atPlace(SCHOOL_PLACES)(s) && s.age >= 16 && s.age <= 22,
    text: s => '没课的下午，' + schoolWhere(s) + '的院子里晒着被单。有人在树下背书，有人在墙根抽烟，也有人在等一封信。',
    choices: [
      { t: '去图书馆坐一下午', roles: ['student'], r: s => { s.add({ know: 2 }); return '你翻了几页书，抄下一段话。天黑前，管理员来关窗。'; } },
      { t: '和同学在院子里聊到天黑', roles: ['student'], r: s => { s.add({ fame: 1, will: 1 }); return '你们聊了课、聊了家里、聊了毕业以后。谁也没说自己最怕什么。'; } },
      { t: '回宿舍睡一觉', roles: ['student'], r: s => { s.add({ vit: 1, will: 1 }); return '你睡到傍晚。醒来时，走廊里有人在喊开饭。'; } }
    ]
  }
];

export const EVENTS = STUDENT_LIFE;
