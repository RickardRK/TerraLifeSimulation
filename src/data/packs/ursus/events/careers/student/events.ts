import { atCareerPlace } from "../../../../../core/cond";
import type { EventDef } from '../../../../../../types';
import { atPlace, inYears } from '../../../../../core/cond';

/* 学生运动收束必须早于 1102.03 首都线。 */
const beforeForward = (s: { year: number; month: number }) => s.year < 1102 || (s.year === 1102 && s.month <= 2);

export const URSUS_CAREER_STUDENT: EventDef[] = [
  {
    id: 'ursus_student_school', w: 9, once: true, pri: 2, careerEntry: true,
    cond: s => s.country === '乌萨斯' && s.age >= 16 && s.age <= 18 && !s.career,
    text: s => s.estate === '贵族'
      ? '十六岁这年，家里请的教师已经教不动了。圣骏堡的学校、切尔诺伯格旧城的学校，都是可以去的；也有人说，贵族子弟不必和普通人挤一间教室。'
      : '十六岁这年，家里开始商量要不要送你去上学。圣骏堡的学费贵，切尔诺伯格旧城的学校便宜些；也有人说，不如早点进厂。',
    choices: s => {
      const out = [];
      out.push({ t: '去圣骏堡上学（学费 4）', req: (st: any) => st.stats.wealth >= 4, reqText: '家里出不起（需财富 4）', r: (st: any) => { st.migrateTo('乌萨斯', '圣骏堡', 'town', '去圣骏堡上学'); st.setCareer('学生', 0); st.flag('student_school_st'); st.add({ wealth: -4, know: 1, fame: 1 }); return '你进了圣骏堡的学校。宿舍很挤，讲义是旧的，但讲课的人确实有学问。'; } });
      if (s.year <= 1096) out.push({ t: '去切尔诺伯格上学（学费 2）', req: (st: any) => st.stats.wealth >= 2, reqText: '家里出不起（需财富 2）', r: (st: any) => { st.migrateTo('乌萨斯', '切尔诺伯格', 'town', '去切尔诺伯格上学'); st.setCareer('学生', 0); st.flag('student_school_chernobog'); st.add({ wealth: -2, know: 1 }); return '你进了切尔诺伯格的学校。校舍比圣骏堡的新，操场边就是工厂的烟囱。'; } });
      out.push({ t: '不去学校，先找活干', r: (st: any) => { st.flag('student_no_school'); st.add({ know: 1, will: 1 }); return '你没有去学校。第二天，家里给你找了个铺子当学徒。'; } });
      return out;
    }
  },
{
    id: 'ursus_student_transfer', w: 9, once: true, pri: 2,
    cond: s => s.country === '乌萨斯' && s.career === '学生' && s.place === '新城' && s.year >= 1097 && s.age >= 16 && s.has('student_school_chernobog'),
    text: s => '原来那座城的学校回不去了。你被安置到新城，校舍被划进了清理区；圣骏堡那边还有学校能收人，但要重新找住处。',
    choices: [
      { t: '转学去圣骏堡，把书念完', r: s => { s.migrateTo('乌萨斯', '圣骏堡', 'town', '从安置点转学'); s.flag('student_transferred'); s.add({ wealth: -2, know: 1, will: 1 }); return '你带着书和行李到了圣骏堡。新学校不问你从哪来，只问你还剩几年。'; } },
      { t: '不念了，留在本地找活', r: s => { s.leaveToRefugee(); s.flag('student_dropped_out'); s.add({ will: 2, fars: 1 }); return '你把书卖了。新城的活不多，但总能找到一件。'; } }
    ]
  },
{
    id: 'ursus_katorga_after_student', w: 8, once: true, pri: 2,
    cond: s => s.country === '乌萨斯' && s.career === '学生' && s.place === '圣骏堡' && s.year === 1102 && s.month <= 2 && (s.has('kt_first') || s.has('kt_second') || s.has('kt_hand') || s.has('student_arrested')),
    text: s => '卡托加的事过去没几天，学校还没有正式复课。有人在宿舍里收拾东西，有人在等通知；教务处门口贴了一张纸，写着“本学期暂缓注册”。',
    choices: [
      { t: '回学校复课，把书念完', roles: ['student'], r: s => { s.flag('student_back_school'); s.add({ know: 3, will: 2 }); return '你回了学校。教室少了一半人，先生点名时跳过了几个名字。'; } },
      { t: '去新城安置点找活，先不念了', r: s => { s.leaveToRefugee(); s.migrateTo('乌萨斯', '新城', 'town', '去新城安置点'); s.flag('student_transfer_other'); s.add({ fars: 2, will: 2, wealth: -1 }); return '你去了新城。安置点里没有学校，只有一排排等活的人。'; } },
      { t: '先躲一阵，等名单的事过去', r: s => { s.flag('student_hide'); s.add({ fars: 3, will: -1 }); return '你搬去城外住了一阵。再回来时，学校已经换了门卫。'; } }
    ]
  },
{
      id:'student_line', w:7, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='学生' && atCareerPlace(s) && inYears(1100, 1102)(s) && beforeForward(s) && s.age>=16 && s.age<=22 && s.stats.know>=42,
      text:s => '课照上，可礼堂里的人比教室里多。有人把印好的纸塞进你手里，说下周三在旧礼堂，来不来自己看。纸上的字很硬，写的是谁该为饿死的人负责。',
      choices:[
        { t:'去，坐第一排', r:s => { s.setCareer('学生',0); s.flag('student_movement'); s.add({know:3,will:3,fame:2}); return '你去了。礼堂里挤了三百人，站着的比坐着的多。散会时有人开始念名单。'; } },
        { t:'站门外听', r:s => { s.add({know:2,fars:2}); return '你在门外听了一个小时。散会的人从你身边过，没人看你。'; } },
        { t:'把纸交给纠察', r:s => { s.flag('informer'); s.add({wealth:2,fame:-5,will:-2}); return '你把纸交了出去。那个星期三，礼堂门口停了三辆车。'; } }
      ]
    },
{
      id:'student_leaflet', w:6, once:false, cooldown:1,
      cond:s => s.country==='乌萨斯' && s.career==='学生' && atCareerPlace(s) && beforeForward(s) && s.age>=16,
      text:s => '油印机在楼下响了一夜。天亮前要把传单发出去，可印刷所的人说纸只够印一半。',
      choices:[
        { t:'只印最要紧的那段', r:s => { s.add({know:3,will:2}); return '你把长文章删成半页。有人说太短，你说够用。'; } },
        { t:'去别的印刷所再要一点纸', r:s => { s.add({fars:2,fame:1}); return '你跑了三家。最后一家给了纸，也问了你的名字。'; } },
        { t:'不印了，改成口头传', r:s => { s.add({fame:2,will:1}); return '你把内容背下来，在食堂里讲了三遍。第三遍的时候有人在门口记笔记。'; } }
      ]
    },
{
      id:'student_missing', w:6, once:false, cooldown:1,
      cond:s => s.country==='乌萨斯' && s.career==='学生' && atCareerPlace(s) && beforeForward(s) && s.age>=16,
      text:s => '有人两天没来上课。宿舍里他的东西还在，被子叠得很整齐。同屋的人说：昨晚有几辆盖着篷布的车停在楼下。',
      choices:[
        { t:'去问教务处', r:s => { s.add({know:2,will:1}); return '教务处说他是「自愿退学」。问是谁办的，答：档案上没写。'; } },
        { t:'去他家里看看', r:s => { s.add({fars:3,fame:2}); if (s.risk(0.15)) { s.add({fame:-2}); return '你去了。门口有人等着，问了你的名字和学校。'; } return '他母亲说他没回来过。你留下地址，走了。'; } },
        { t:'把这件事写进下一期', r:s => { s.add({fame:3,know:2,will:2}); if (s.risk(0.2)) { s.die('被带走后下落不明'); return '你写了。第三天，来的人比预想的多。'; } return '你写了。传单发出去之后，他的名字开始被人念。'; } }
      ]
    },
{ id:'student_print', w:5, once:false, cooldown:1, cond:s => s.country==='乌萨斯' && s.career==='学生' && atCareerPlace(s) && beforeForward(s) && s.age>=16,
      text:s => '印刷所的纸用完了。有人提议用旧报纸的背面，也有人说那样一眼就会被认出来。',
      choices:[
        { t:'用背面', r:s => { s.add({know:2,fame:1}); return '你们印了一夜。发出去的时候，有人笑着念出声。'; } },
        { t:'换个地方印', r:s => { s.add({fars:2,vit:-1}); return '你们搬到城边一间空屋。机器响了半宿。'; } },
        { t:'这次算了', r:s => { s.add({will:1}); return '你们把蜡纸收起来。下一次用的时候，纸已经硬了。'; } }
      ] },
{
    id:'student_aftermath2', w:6, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && s.career==='学生' && atCareerPlace(s) && inYears(1101, 1102)(s) && beforeForward(s) && s.age>=16 && (s.has('student_council') || s.has('student_movement') || s.has('student_organizer')),
    text:s => s.has('student_organizer')
      ? '名单上有你的名字。来通知你的人是同学，他把通知放在桌上就走了，一句话也没说。'
      : s.has('student_movement')
        ? '运动散了之后，宿舍里安静得不像话。有人在墙上写了一句，第二天被刮掉了。'
        : '你在学生会待过。现在有人拿这份履历问你：当时是谁牵的头。',
    choices:[
      { t:'说清楚', r:s => { s.add({will:2,know:2}); return '你说清楚了。记录的人写完，抬头看了你一眼。'; } },
      { t:'把责任揽下来', r:s => { s.add({fame:3,will:3,fars:-1}); if (s.risk(0.3)) { s.flag('student_arrested'); s.add({wealth:-3}); return '你揽了下来。之后有几个月，没人见过你。'; } return '你揽了下来。名单上你的名字被圈了一圈。'; } },
      { t:'不承认', r:s => { s.add({fars:2,will:-1,fame:-1}); return '你说你只是旁听过。问的人没再说什么。'; } }
    ]
  },
{
      id:'student_dance', w:9, once:true, pri:1, month:12,
      cond:s => s.country==='乌萨斯' && s.career==='学生' && s.year===1101 && s.age>=16 && s.place==='圣骏堡',
      text:s => '十二月的舞会，他们打算在门口举牌。名单已经分好了，谁站哪一边、谁负责喊第一句。有人把校徽摘下来，放在桌上，说：从今天起我们不是学生了。',
      choices:[
        { t:'站到最前面去', r:s => { s.flag('student_arrested'); s.startCampaign('katorga'); s.add({fame:5,will:4,vit:-3}); s.place='圣骏堡'; return '你喊了第一句。军警来得比想象中快，你被按在地上的时候，看见牌子还在别人手里。'; } },
        { t:'在后面发牌子', r:s => { s.flag('student_organizer'); s.add({know:3,fame:2,will:2}); s.place='圣骏堡'; s.startCampaign('katorga'); return '你一张一张地发。发到最后一张，前面已经打起来了；军警从街两头包过来。'; } },
        { t:'那天晚上不去', r:s => { s.leaveToRefugee(); s.add({fars:4,will:-2}); return '你没去。第二天，学校的名单上有一半的名字被划掉了。'; } }
      ]
    }
];
