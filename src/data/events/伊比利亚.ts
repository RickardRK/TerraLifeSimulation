import type { EventDef } from "../../types";
import { careerIn } from "../core/cond";

export const EVENTS: EventDef[] = [

{
    id:'inquisition', w:4, once:true,
    cond:s => s.country==='伊比利亚' && s.age>=15,
    text:s => '审判庭的人来了，说有人看见你半夜在海边。他们不问你做了什么，只问你想清楚了没有。',
    choices:[
      { t:'什么都没说', r:s => { s.add({will:4}); if (s.chance(0.3)) { s.add({vit:-5}); return '他们在你说"没有"之后还是动了手。理由写在笔录最后一行。'; } return '他们走了。你跪在地上，过了很久才站起来。'; } },
      { t:'指认别人', r:s => { s.add({fame:-4,wealth:1}); return '你说了一个名字。那个人你只见过一面。'; } },
      { t:'跑', r:s => { s.add({fars:2,will:2,fame:-3}); s.exile(); return '你连夜上了船。船主没问你去哪，只问了价钱。'; } }
    ]
  },

{
    id:'iberia_net', w:8, once:true, pri:1,
    cond:s => s.country==='伊比利亚' && s.career==='渔民' && s.age>=14,
    text:s => '这一网比平时沉。拉上来的时候，你看见网眼里卡着一截很白的手，指甲还在。',
    choices:[
      { t:'连网一起扔回去', r:s => { s.add({will:3}); return '你把网割了。回家的路上，你一直觉得那只手在网里跟着你。'; } },
      { t:'交给审判庭', r:s => { s.add({fame:3,know:2}); if (s.chance(0.25)) { s.add({vit:-4}); return '他们收了东西，也把你留下问了三天。出来时，你学会了不再多看一眼海。'; } return '他们收了东西，给了你一张收据和一句「不要声张」。'; } },
      { t:'自己烧掉', r:s => { s.add({will:4}); if (s.chance(0.25)) { s.add({vit:-4}); return '烧的时候风突然转了。你咳了半个月，肺里像有盐。'; } return '你烧到天亮。灰倒进了海里，海没有反应。'; } }
    ]
  }
  ,

  /* ───────── 审判庭来问话 ───────── */
  {
    id:'iberia_tribunal', w:8, once:true, settlement:['town','wild'],
    cond:s => s.country==='伊比利亚' && s.age>=16,
    text:s => '审判庭的人进了镇子，说海边有人「带回了不该带的东西」。名单上有三个名字，其中一个住你隔壁。',
    choices:[
      { t:'把人交出去', r:s => { s.add({fame:-3,wealth:1,will:-2}); s.flag('informer'); return '你指了门。他们进去的时候，那个女人一直在看你。'; } },
      { t:'说他出海了', r:s => { s.add({will:3,fame:1}); if (s.chance(0.3)) { s.flag('wanted'); s.add({vit:-4}); return '他们查了港口的记录，回头把你带走了。你被问了三天。'; } return '他们记了一笔就走了。那天夜里，隔壁的人从后窗走了。'; } },
      { t:'去问他们凭什么', r:s => { s.add({will:4,know:2,fame:-1}); if (s.chance(0.35)) { s.add({vit:-5}); return '你说得太直了。他们让你跪下，你跪了。'; } return '你问了。领头的人愣了一下，说：凭我们还记得上一次。'; } }
    ]
  },

  /* ───────── 学剑 ───────── */
  {
    id:'iberia_sword', w:6, once:true, settlement:['town'],
    cond:s => s.country==='伊比利亚' && s.age>=12,
    text:s => '镇上的老剑手在空地上教几个孩子。审判庭的人站在边上看，没有说话。',
    choices:[
      { t:'跟着学', r:s => { s.add({vit:2,fars:2,will:2}); return '你学了三年基本功。老剑手说，剑不是用来赢的，是用来拖时间的。'; } },
      { t:'只在边上看', r:s => { s.add({know:2}); return '你看了很多天。后来你能看出谁的手腕在抖。'; } },
      { t:'问老剑手，为什么现在人人都要学', r:s => { s.add({know:3,will:1}); return '他说：因为上一次，我们只能站在岸上看。'; } }
    ]
  },

  /* ───────── 大静谧之后的海 ───────── */
  {
    id:'iberia_shore', w:7, once:true, settlement:['town','wild'],
    cond:s => s.country==='伊比利亚' && s.age>=18,
    text:s => '海边又冲上来一些东西。老人不让靠近，说那不是鱼。潮水退下去之后，滩上留下了一层亮闪闪的壳。',
    choices:[
      { t:'跟着去收，能卖钱', r:s => { s.add({wealth:2}); if (s.chance(0.35)) { s.add({vit:-4}); s.expose(5); return '你收了一筐。晚上开始发烧，手上起了细小的硬块。'; } return '你收了一筐，卖给了收海货的人。他数钱的时候没抬头。'; } },
      { t:'去帮人把滩上的东西烧掉', r:s => { s.add({fame:2,will:2,vit:-1}); return '你们烧了一整天。烟很黑，风向一变就呛得睁不开眼。'; } },
      { t:'劝大家别下海', r:s => { s.add({will:3,fame:1}); if (s.chance(0.3)) { s.add({fame:-2}); return '有人说你被吓破了胆。第二天，他们照旧出海。'; } return '有几家听了。那年冬天，出海的人少了三成。'; } }
    ]
  }
  ,

  /* ───────── 审判庭的新人 ───────── */
  {
    id:'iberia_novice', w:6, once:true, settlement:['town'],
    cond:s => s.country==='伊比利亚' && s.age>=18 && careerIn(['公证人','修士','军人'])(s),
    text:s => '审判庭分给你一个新人。他什么都要问，问得最多的是：那些被带走的人，后来怎么了。',
    choices:[
      { t:'照实告诉他', r:s => { s.add({will:3,know:2}); if (s.chance(0.3)) { s.add({fame:-2}); return '他听完沉默了很久，第二天就调走了。有人问你跟他说了什么。'; } return '他听完，点了点头。之后他问的问题少了一些，做事却更稳。'; } },
      { t:'告诉他该知道的', r:s => { s.add({know:1,will:1}); return '你挑着说了一些。他听得很认真，也听出了你没说的那部分。'; } },
      { t:'让他自己去看看', r:s => { s.add({will:2,know:2}); if (s.chance(0.25)) { s.add({vit:-3}); return '他去了，回来时脸色很差，手上有伤。你问他看到了什么，他说：没什么。'; } return '他去了三天，回来后把腰间的剑重新系了一遍。'; } }
    ]
  }
];
