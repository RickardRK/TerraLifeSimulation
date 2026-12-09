import type { EventDef } from "../../types";
import { MESSENGER_ENABLED } from "../core/features";

export const EVENTS: EventDef[] = [

{
    id:'rim_company', w:10, once:true, pri:1,
    cond:s => s.career==='矿工' && s.country==='雷姆必拓' && s.age>=13,
    text:s => '公司来人检查安全。他戴着白手套，在扶手上摸了一下，看了一眼表，说「很好」。',
    choices:[
      { t:'在表上签字', r:s => { s.add({wealth:1,will:-1}); return '你签了。白手套走的时候，把那张表留给了工头。'; } },
      { t:'说不合格，要求整改', r:s => { s.add({fame:2,wealth:-2}); if (s.chance(0.25)) { s.add({vit:-4}); s.expose(10); return '你被调去了最深的那条巷道。他们说那里「更合适你」。'; } return '支架后来真的换了。换的时候你已经不在那个班上了。'; } },
      { t:'把真正的隐患写进报告', r:s => { s.add({will:3,know:2}); if (s.chance(0.2)) { s.add({fame:-1}); return '报告递上去，第二周一模一样地发回来了，只是盖了别人的章。'; } return '报告被抄送了三份。第三份落到了一个不该看的人手里，也救了几个人。'; } }
    ]
  },

{
    id:'rimbilliton_clerk', w:8, once:true, pri:1,
    cond:s => s.country==='雷姆必拓' && s.career==='公司职员' && s.age>=16,
    text:s => '月度报表上，事故一栏是空的。你知道不是空的——上个班次下去的人，少回来了两个。',
    choices:[
      { t:'按上面说的写零', r:s => { s.add({wealth:3,will:-3}); return '你填了零。报表交上去，奖金批下来了。那个月你一次也没下过井。'; } },
      { t:'照实填', r:s => { s.add({will:4,fame:2,wealth:-2}); if (s.chance(0.3)) { s.add({fame:-2}); return '报表被打回来三次。第四次，你的名字被调到了别的部门。'; } return '报表照实交上去。总部的检查队来了，赔了钱，也换了支架。'; } },
      { t:'把数字改成「设备故障」', r:s => { s.add({know:3,will:1}); return '事故不算人身，算设备。数字好看，家属拿到的钱少了一半。'; } }
    ]
  }
  ,

  /* ───────── 矿队招人 ───────── */
  {
    id:'rim_mine_crew', w:8, once:true, settlement:['town'],
    cond:s => s.country==='雷姆必拓' && s.age>=16 && !s.career,
    text:s => '矿队在招人。管事的是个卡特斯，说话很快，把工钱、班次和「出事怎么算」一口气讲完了。',
    choices:[
      { t:'下井', r:s => { s.setCareer('矿工',0); s.add({vit:3,wealth:2}); return '你下了井。第一天下来，耳朵里一直响到半夜。'; } },
      { t:'在地面做工', r:s => { s.setCareer('工匠',0); s.add({vit:2,know:2}); return '你留在地面，修轨道、看绞车。井下的声音传上来的时候，你总是先抬头。'; } },
      { t:'不干，去别处看看', r:s => { s.add({fars:2,will:1,wealth:-1}); return '你没签。走出矿场的时候，身后有人在喊另一批人的名字。'; } }
    ]
  },

  /* ───────── 猎人的下场 ───────── */
  {
    id:'rim_hunter', w:7, once:true, settlement:['wild','town'], jobs:['猎人'],
    cond:s => s.country==='雷姆必拓' && s.age>=18 && s.infected,
    text:s => '你原来是猎人。矿区的卫生所给你出了一张单子，从那天起，没有人再雇你。',
    choices:[
      { t:'瞒着，接私活', r:s => { s.add({fars:3,wealth:1,will:-2}); if (s.chance(0.3)) { s.add({fame:-3,wealth:-2}); return '雇主认出了你手上的结晶。他把订金要了回去，还报了官。'; } return '你接了几趟私活，白天不出门，夜里走。'; } },
      { t:'离开矿区，往内陆走', r:s => { s.exile(); s.add({will:3,vit:-1}); return '你走了。路上没人问你手上是什么，也没人问你叫什么。'; } },
      { t:'去问哪里能治', r:s => { if (s.year < 1094) { s.add({will:1}); return '你打听了一圈，没有人听说过这个名字。'; } s.flag('rhodes'); s.add({will:2,know:1}); return '办事处的人给你做了登记，说药不便宜，但能先欠着。'; } }
    ]
  },

  /* ───────── 天灾信使 ───────── */
  {
    id:'rim_catastrophe_scout', w:6, once:true, settlement:['town','wild'], jobs:['矿工','信使','工匠','研究员'],
    cond:s => MESSENGER_ENABLED && s.country==='雷姆必拓' && s.age>=15,
    text:s => '矿队随行的天灾信使要换人。老信使说这活得有人愿意学，学会之前得先跟着跑三年。',
    choices:[
      { t:'跟着学看天', r:s => { s.add({know:4,will:2}); s.setCareer('信使',0); return '你学会了看云底的颜色，也学会了在别人都不信的时候坚持改道。'; } },
      { t:'不去，矿上更实在', r:s => { s.add({vit:2,wealth:1}); return '你留在了矿上。老信使第二年就没再来。'; } },
      { t:'问他，这活值不值', r:s => { s.add({know:2,will:1}); return '他说：不值。但总得有人看天，不然死的是几十号人。'; } }
    ]
  }
];
