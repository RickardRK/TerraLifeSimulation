import type { EventDef } from '../../../../../../types';

export const VIC_CAREER_STUDENT: EventDef[] = [
  {
    id: 'vic_student_school', w: 9, once: true, pri: 2, careerEntry: true,
    cond: s => s.country === '维多利亚' && s.age >= 16 && s.age <= 18 && !s.career && s.estate !== '贵族',
    text: s => '十六岁这年，家里开始商量要不要送你去上学。伦蒂尼姆的学校要交一笔学费；也有人说，不如先进厂做学徒。',
    choices: s => [
      { t: '去伦蒂尼姆上学（学费 3）', req: (st: any) => st.stats.wealth >= 3, reqText: '家里出不起（需财富 3）', r: (st: any) => { st.migrateTo('维多利亚', '伦蒂尼姆', 'town', '去伦蒂尼姆上学'); st.setCareer('学生', 0); st.flag('student_school_londinium'); st.add({ wealth: -3, know: 1, fame: 1 }); return '你进了伦蒂尼姆的学校。教室的窗户正对着工厂，上课时能听见汽笛。'; } },
      { t: '不去学校，先找活干', r: (st: any) => { st.flag('student_no_school'); st.add({ know: 1, will: 1 }); return '你没有去学校。第二天，家里给你找了个铺子当学徒。'; } }
    ]
  },
{
    id:'student_after_school', w:6, once:true, pri:1, month:11,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.career==='学生' && s.year===1098 && s.month===11 && s.age>=12,
    text:s => '十一月，天冷下来，学校还是没有复课。城里开始为过冬做准备，收容点的队伍一天比一天长。',
    choices:[
      { t:'去帮忙登记复课的名字', r:s => { s.add({know:3,fame:2,will:2}); return '你记了满满两页名字。有些名字后面画了圈，老师说那是不来了的。'; } },
      { t:'去收容点帮忙', r:s => { s.add({fame:2,will:3,vit:-1}); return '你在收容点待了一下午。孩子们不问你从哪来，只问你明天还来不来。'; } },
      { t:'离开伦蒂尼姆，去别的城读书', r:s => { s.place='小丘郡'; s.add({fars:3,know:2,wealth:-2}); return '你走了。走之前，你把课本留给了邻居家的孩子。'; } },
    ]
  },
{
    id:'student_after_entry', w:14, once:true, pri:3, month:12, must:1098,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.career==='学生' && s.year===1098 && s.age>=12,
    text:s => '十二月，学校还没有复课。城里的同龄人有的在工地搬东西，有的在收容点帮忙。仗打完了，可日子还是乱的。',
    choices:[
      { t:'去城里看看', r:s => { s.add({will:2,know:1}); s.startCampaign('londinium_after'); return '你出了门。街上的人比战前少，也比战前沉默。'; } },
      { t:'去收容点帮忙', r:s => { s.add({fame:2,will:2,vit:-1}); return '你在收容点待了一下午。孩子们围着你问外面的事。'; } },
      { t:'留在家里念书', r:s => { s.add({know:2,will:1}); return '你把旧课本翻出来。有些页被撕掉了。'; } }
    ]
  },
{
    id:'student_1099_entry', w:14, once:true, pri:3, month:1, must:1099,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.career==='学生' && s.year===1099 && s.age>=12,
    text:s => '1099 年，伦蒂尼姆的学校重新开了门。教室的玻璃是新换的，同学少了一些；下课后，有人去工地，有人去收容点，也有人准备离开这座城。',
    choices:[
      { t:'去城里看看', r:s => { s.add({will:2,know:1}); s.startCampaign('londinium_1099'); return '你出了门。街上的人比战前少，也比战前沉默。'; } },
      { t:'留下来等复课', r:s => { s.add({know:2,will:1}); return '你留了下来。旧课本翻到卷边。'; } },
      { t:'去别的城读书', r:s => { s.place='小丘郡'; s.add({fars:3,know:2,wealth:-2}); return '你走了。走之前把课本留给了邻居家的孩子。'; } },
    ]
  }
];
