import type { EventDef } from "../../types";
import { careerIn } from "../core/cond";

export const EVENTS: EventDef[] = [

{
    id:'aegir_dive', w:8, once:true, pri:1,
    /* 名单上得先有自己的名字：只有深潜员才触发 */
    cond:s => s.country==='阿戈尔' && s.career==='深潜员' && s.age>=16,
    text:s => '深潜名单贴出来了。你的名字在第三行，后面跟着一个数字：预计下潜七十二小时。',
    choices:[
      { t:'去', r:s => { s.add({know:4,fame:3}); if (s.chance(0.3)) { s.add({vit:-6}); return '你上来了，但有两个人的名字被划掉了。你记得他们的脸。'; } return '你们按时回来了。带回的样本比计划多一倍。'; } },
      { t:'花钱换人', r:s => { if (s.stats.wealth>=3) { s.add({wealth:-4,will:-2}); return '名单改了。顶你位置的那个人，你只见过一次，是在码头上。'; } s.add({will:2}); return '你凑不出那笔钱。你去了。'; } },
      { t:'装病', r:s => { s.add({fame:-3,will:-1}); return '医务官看了你两眼，写了「不适合深潜」。这四个字跟了你很多年。'; } }
    ]
  },

{
    id:'aegir_dome', w:6, once:true, pri:1,
    cond:s => s.country==='阿戈尔' && s.age>=14,
    text:s => '穹顶的光又暗了一格。通告说能源要先保证研究所，居民区排在后面，请大家理解。',
    choices:[
      { t:'忍', r:s => { s.add({will:2}); return '你把作息改成了跟着光走。灯亮的时候干活，暗下来就睡。'; } },
      { t:'联名请愿', r:s => { s.add({fame:3,will:2}); if (s.chance(0.25)) { s.add({fame:-3}); return '名单被收走了。第三周，你被调去了一个没有窗的岗位。'; } return '签名凑了两千个。光照时长后来加回了半格。'; } },
      { t:'偷接线路', r:s => { s.add({fars:3,wealth:1}); if (s.chance(0.25)) { s.add({vit:-4}); return '线路短路，你被电了一下，半边脸麻了半个月。'; } return '你接上了。家里的灯比整层楼都亮，你不太敢开太久。'; } },
      { t:'去研究所门口坐着', r:s => { s.add({fame:2,will:2}); if (s.chance(0.25)) { s.add({fame:-2}); return '你坐了一整天，最后被请去了保卫处，问了三个小时话。'; } return '你坐了一整天。第二天，居民区多亮了半格灯。'; } }
    ]
  },

{
    id:'aegir_try_dive', w:9, once:true, pri:1,
    cond:s => s.country==='阿戈尔' && s.age>=16 && s.age<=26 && s.career!=='深潜员' &&
              (s.career==='' || careerIn(['学者','医者','军人','工匠'])(s)),
    text:s => '深潜队的考核在三号闸门。测的是三样：憋气、读数、以及在一间没有光的屋子里待满十分钟。',
    choices:[
      { t:'全做完', r:s => { s.setCareer('深潜员',0); s.add({know:4,vit:2,will:2}); return '你出来了，计时器显示十分钟零四秒。教官在名单上画了个圈。'; } },
      { t:'只做前两项', r:s => { s.add({know:2,will:1}); return '你说第三项你不行。教官说，实话比硬撑好，明年再来。'; } },
      { t:'偷偷带一盏灯进去', r:s => { s.add({fars:2,fame:-2}); if (s.chance(0.5)) { s.setCareer('深潜员',1); return '你带了灯，也被发现了。教官盯着你看了很久，说：你至少懂得给自己留活路。留下。'; } return '灯被收走了。名单上没有你。'; } }
    ]
  }
  ,

  /* ───────── 拒斥者 ───────── */
  {
    id:'aegir_outcast', w:7, once:true, settlement:['mobile','town'],
    cond:s => s.country==='阿戈尔' && s.age>=16,
    text:s => '城里的议会把你叫去问话。他们问得很细：你在深海待过多久，有没有听见「那个声音」。',
    choices:[
      { t:'如实说', r:s => { s.add({know:2,will:2}); if (s.chance(0.3)) { s.flag('rejected'); s.add({fame:-3}); return '他们记下了你的回答，然后请你暂时不要去深层区。'; } return '他们听完，点了点头，让你回去了。'; } },
      { t:'说没听见', r:s => { s.add({will:1,fars:1}); return '他们看着你的眼睛，看了很久，最后说：可以了。'; } },
      { t:'反问他们，那个声音是什么', r:s => { s.add({know:4,will:3,fame:-1}); if (s.chance(0.35)) { s.add({vit:-4}); return '问话的人变了脸色，让你马上离开。那天晚上，有人在你门口站到天亮。'; } return '沉默了很久，有人说：等你该知道的时候会知道。'; } }
    ]
  },

  /* ───────── 深海猎人的征募 ───────── */
  {
    id:'aegir_hunter_draft', w:6, once:true, settlement:['mobile'],
    cond:s => s.country==='阿戈尔' && s.age>=18 && s.stats.vit>=45 && s.career!=='深海猎人',
    text:s => '征募的人只看了一眼你的肩宽，就在册子上写了一行。他说，这一趟下去，回来的可能不到一半。',
    choices:[
      { t:'签', r:s => { s.setCareer('深海猎人',0); s.add({vit:3,will:3,fame:2}); return '你签了。发下来的猎具上有一道旧刻痕，不知道是谁留下的。'; } },
      { t:'问能不能不去', r:s => { s.add({will:1,know:1}); return '他说：可以。然后他把册子合上了。'; } },
      { t:'签，但要求带上自己的同伴', r:s => { s.setCareer('深海猎人',0); s.add({fame:3,will:2,vit:1}); if (s.chance(0.3)) { s.add({will:-2}); return '你们一起下去了。回来的只有你一个。'; } return '你们一起下去了，也一起回来了。这种事在阿戈尔不常见。'; } }
    ]
  },

  /* ───────── 深海教会 ───────── */
  {
    id:'aegir_church', w:5, once:true, settlement:['mobile','town'],
    cond:s => s.country==='阿戈尔' && s.age>=16,
    text:s => '有人在暗处递给你一张纸，上面画着一片海。他说，只要愿意听，什么时候都可以来。',
    choices:[
      { t:'去听一次', r:s => { s.add({know:3,will:-1}); s.flag('sea_touched'); return '他们讲的东西很慢，很安静。出来的时候，你发现自己记住了那个调子。'; } },
      { t:'把纸烧了', r:s => { s.add({will:3}); return '你烧了。灰烬冲进了下水道。'; } },
      { t:'把这件事报上去', r:s => { s.add({fame:2,will:1}); if (s.chance(0.3)) { s.add({vit:-4}); return '报上去的第三天，有人在巷子里拦住你，问你为什么要多事。'; } return '议会的人来了一趟，那间屋子第二天就空了。'; } }
    ]
  }
  ,

  /* ───────── 深海猎人的旧部 ───────── */
  {
    id:'aegir_old_hunters', w:6, once:true, settlement:['mobile','town'],
    cond:s => s.country==='阿戈尔' && s.age>=30 && careerIn(['深海猎人','深潜员'])(s),
    text:s => '有人在一间旧酒馆里认出了你，说当年跟你一起下去的那批人，还剩三个。他问你要不要去坐坐。',
    choices:[
      { t:'去', r:s => { s.add({will:3,fame:1,know:2}); if (s.chance(0.3)) { s.add({will:-2}); return '你们坐了一整夜。三个人里，有一个已经不太说话了。第二天，谁也没留联系方式。'; } return '你们说了很多年前的事，谁都没提后来。散场的时候天快亮了。'; } },
      { t:'不去，腿疼', r:s => { s.add({will:1}); return '你说腿疼，下不了楼。他点点头，走了。'; } },
      { t:'去，把这几年欠的名字念一遍', r:s => { s.add({will:4,fame:2}); return '你念了九个名字。念到最后一个的时候，酒馆里没有一个人说话。'; } }
    ]
  }
];
