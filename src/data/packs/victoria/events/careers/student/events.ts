import type { EventDef } from '../../../../../../types';

export const VIC_CAREER_STUDENT: EventDef[] = [
{
    id:'student_after_school', w:6, once:true, pri:1, month:12,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.career==='学生' && s.year===1098 && s.age>=12,
    text:s => '学校停了大半年的课。有老师说下学期可能复课，也有人说校舍已经改成了收容点。城西的孩子们在废墟里上课，黑板是从墙上扒下来的。',
    choices:[
      { t:'去帮忙登记复课的名字', r:s => { s.add({know:3,fame:2,will:2}); return '你记了满满两页名字。有些名字后面画了圈，老师说那是不来了的。'; } },
      { t:'去收容点帮忙', r:s => { s.add({fame:2,will:3,vit:-1}); return '你在收容点待了一下午。孩子们不问你从哪来，只问你明天还来不来。'; } },
      { t:'离开伦蒂尼姆，去别的城读书', r:s => { s.place='乡下'; s.add({fars:3,know:2,wealth:-2}); return '你走了。走之前，你把课本留给了邻居家的孩子。'; } },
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
    text:s => '1099 年，学校还没有完全复课。城里的同龄人有的在工地，有的在收容点，也有的准备去别的城读书。',
    choices:[
      { t:'去城里看看', r:s => { s.add({will:2,know:1}); s.startCampaign('londinium_1099'); return '你出了门。街上的人比战前少，也比战前沉默。'; } },
      { t:'留下来等复课', r:s => { s.add({know:2,will:1}); return '你留了下来。旧课本翻到卷边。'; } },
      { t:'去别的城读书', r:s => { s.place='乡下'; s.add({fars:3,know:2,wealth:-2}); return '你走了。走之前把课本留给了邻居家的孩子。'; } },
    ]
  }
];
