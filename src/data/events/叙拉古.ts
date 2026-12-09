import type { EventDef } from "../../types";
import { careerIn } from "../core/cond";

export const EVENTS: EventDef[] = [

{
    id:'family_war', w:5, once:true,
    cond:s => s.country==='叙拉古' && s.age>=16,
    text:s => '有人在你家门口放了一颗糖。叙拉古的人都懂这个意思：事情轮到你表态了。',
    choices:[
      { t:'去站队', r:s => { s.setCareer('匪徒',1); s.add({fame:4,wealth:2,will:-2}); return '你去了。他们给你一把弩，说以后就是自己人了。'; } },
      { t:'把糖还回去', r:s => { s.add({will:5,fame:3}); if (s.chance(0.3)) { s.add({vit:-6}); return '他们把糖塞回了你嘴里。第二天，你家门框上多了一个弹孔。'; } return '你把糖放在桌上，等他们来拿。他们没来。'; } },
      { t:'连夜搬走', r:s => { s.exile(); s.add({wealth:-3,fars:2}); return '你们搬到了另一个区。家具没带，照片带了。'; } }
    ]
  },

{
    id:'siracusa_cleaner', w:8, once:true, pri:1,
    cond:s => s.country==='叙拉古' && s.career==='清道夫' && s.age>=16,
    text:s => '凌晨三点，一辆车停在桥上。后座的东西不该在这里，电话里那位说得很清楚：处理干净，别多问。',
    choices:[
      { t:'按规矩处理', r:s => { s.add({wealth:3,will:-2}); return '你处理干净了。回家洗了三遍手，还是觉得有味道。'; } },
      { t:'打开看看是谁', r:s => { s.add({know:3,will:2}); if (s.chance(0.35)) { s.add({vit:-5,fame:-2}); return '你认出了那张脸。第二天有人来问你「看清楚了没有」。你说是自己看错了。'; } return '是个不认识的中年人。你记住了他的鞋，很旧，擦得很干净。'; } },
      { t:'把车开去别家地盘', r:s => { s.add({fars:3,fame:-3}); if (s.chance(0.3)) { s.add({vit:-6}); return '你想把麻烦推给别人，结果两边都来找你。你被打断了两根手指。'; } return '车停在了别人的街上。第二天那条街换了个管事的。'; } },
      { t:'把车开去教堂门口', r:s => { s.add({fame:2,will:3}); if (s.chance(0.4)) { s.add({vit:-6}); return '教堂的神父报了警。你被打了一顿，车也被拖走了。'; } return '你把车停在教堂门口就走了。第二天整条街都在传这件事。'; } }
    ]
  }
  ,

  /* ───────── 家族的法则 ───────── */
  {
    id:'siracusa_code', w:7, once:true, settlement:['town'],
    cond:s => s.country==='叙拉古' && s.age>=18,
    text:s => '家族的老人把一张纸推过来。上面写着一个人的名字和一个地址，还有一句「按法则办」。',
    choices:[
      { t:'照办', r:s => { s.setCareer('匪徒',1); s.add({fame:3,will:-3,wealth:2}); return '你办完了。回来的时候，老人只说了一句：你现在是自己人了。'; } },
      { t:'把纸退回去', r:s => { s.add({will:4,fame:-2}); if (s.chance(0.3)) { s.add({vit:-5}); return '老人没有生气。三天后，你在巷子里被人堵了一次。'; } return '老人收回了纸，说：你父亲当年也这么干过。'; } },
      { t:'先去问那个人', r:s => { s.add({know:3,will:2}); if (s.chance(0.4)) { s.flag('siracusa_marked'); s.add({fame:-3}); return '那个人说了很多。你回去复命的时候，老人看你的眼神变了。从那天起，你被记在了另一本册子上。'; } return '你去了，又回来了。你把听到的话原样说了。老人沉默了很久。'; } }
    ]
  },

  /* ───────── 街口的两家人 ───────── */
  {
    id:'siracusa_standoff', w:6, once:true, settlement:['town'],
    cond:s => s.country==='叙拉古' && s.age>=14,
    text:s => '街口停着两辆车，谁也没熄火。两边的人都靠在车边说话，声音很轻。沿街的店一家家关上了门。',
    choices:[
      { t:'也把门关上', r:s => { s.add({know:1,will:1}); return '你关了门，从窗缝里看。天黑之前，两边都走了。'; } },
      { t:'给站着的人送水', r:s => { s.add({fame:2,will:1}); if (s.chance(0.25)) { s.add({vit:-3}); return '一个人接过水，看了你一眼，把杯子还回来的时候手很重。'; } return '两边的都接了水。有个年轻人说了句谢谢，被边上的人瞪了一眼。'; } },
      { t:'让巷子里的孩子进屋躲着', r:s => { s.add({fame:3,will:2,wealth:-1}); return '你把四个孩子塞进了后屋。他们蹲在地上，一直没出声。'; } }
    ]
  },

  /* ───────── 脱离家族 ───────── */
  {
    id:'siracusa_leave', w:6, once:true, settlement:['town'],
    cond:s => s.country==='叙拉古' && s.age>=20 && careerIn(['匪徒','佣兵'])(s),
    text:s => '家主问你，还认不认这个姓。他说得很平静，像是在问天气。',
    choices:[
      { t:'认', r:s => { s.add({fame:2,will:-1}); s.setCareer('匪徒',2); return '你留下了。第二天，你的名字被写进了家族的名册，排得比较靠后。'; } },
      { t:'不认，走', r:s => { s.exile(); s.leaveToRefugee(); s.add({will:5,fame:-3}); return '你走了。没有人拦你，也没有人送你。走出城门的时候，你听见身后有人在关门。'; } },
      { t:'不认，但要把话说清楚', r:s => { s.add({will:4,know:2,fame:1}); if (s.chance(0.35)) { s.add({vit:-5}); return '你把话说完，家主听完，抬手让人把门关上。你是被抬出去的。'; } return '你说完了。家主没有回答，只是摆了摆手。你走出去的时候，没有人跟上来。'; } }
    ]
  }
];
