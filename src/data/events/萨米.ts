import type { EventDef } from "../../types";
import { MESSENGER_ENABLED } from "../core/features";

export const EVENTS: EventDef[] = [

{
    id:'demon_low', w:5, once:true,
    cond:s => s.country==='萨米' && s.age>=12,
    text:s => '夜里守夜的人回来了，只回来一个。他说北边有东西在雪里走，走得不快，但一直在走。',
    choices:[
      { t:'点起火，整夜不睡', r:s => { s.add({will:4,vit:-2}); return '火一直烧到天亮。雪地上没有脚印。'; } },
      { t:'带着人去看', r:s => { s.add({will:3,fame:3}); if (s.chance(0.4)) { s.add({vit:-6}); s.flag('demon_touched'); return '你们找到了他们。他们还站着，但已经不能算还活着。'; } return '你们走了很久，什么也没找到。回来的时候雪把来路盖住了。'; } },
      { t:'往南走，离开这里', r:s => { s.exile(); s.add({wealth:-2}); return '你举家南迁。老人不肯走，留在了原地。'; } }
    ]
  },

{
    id:'sami_letter', w:8, once:true, pri:1,
    cond:s => MESSENGER_ENABLED && s.country==='萨米' && s.career==='信使' && s.age>=15,
    text:s => '这趟信要送到雪线以北的第三个哨所。排班表上，上一个人的名字被划掉了，没人说是怎么划的。',
    choices:[
      { t:'去', r:s => { s.add({wealth:2,fame:3,will:2}); if (s.chance(0.2)) { s.die('冻死在雪线以北的第三个哨所外'); return '你没有走到。'; } return '你走到了。哨所的人接过信，先给了你一碗热的。'; } },
      { t:'拒了这趟', r:s => { s.add({fame:-2,will:1}); return '你把排班表推回去。队长看了你很久，然后在上面写了别人的名字。'; } },
      { t:'花钱雇个人替', r:s => { if (s.stats.wealth>=3) { s.add({wealth:-3,will:-2}); return '你雇了个外地人。他去了，回来了，一句话也没说。'; } s.add({will:2}); return '你雇不起。最后你自己去了。'; } },
      { t:'把信拆开看看', r:s => { s.add({know:3}); if (s.chance(0.2)) { s.add({fame:-2,will:-1}); return '信里写的是他母亲死了。你把信重新封好，送到的时候，自己先低了头。'; } return '信里只是报平安。你把纸塞回去，一路上心情很好。'; } }
    ]
  },

{
    id:'collapsal_call', w:6, once:true,
    cond:s => s.country==='萨米' && s.age>=12,
    text:s => '雪地里有人在叫你的名字，是你死去亲人的声音，语气和你记得的一模一样。老萨满说过：夜里听见有人叫你，别应，也别回头。',
    choices:[
      { t:'不出声，继续走', r:s => { s.add({will:5}); return '你咬着牙往前走。声音跟了一段就停了，雪地上没有脚印。'; } },
      { t:'应一声', r:s => { s.add({will:-2}); if (s.chance(0.4)) { s.add({vit:-7}); s.flag('collapsal'); return '你应了。然后你发现自己站在离家相反的方向，天已经亮了，手上全是自己的指甲印。'; } return '你应了一声。什么都没有发生，可你从此不太敢在夜里出门。'; } },
      { t:'点起火，把名字喊回去', r:s => { s.add({will:4,arts:3,fame:2}); return '你点起火，对着雪地大声喊了自己的名字。声音停了。老人后来问你昨晚干了什么，你说没什么。'; } }
    ]
  }
  ,

  /* ───────── 雪祀选人 ───────── */
  {
    id:'sami_shaman', w:6, once:true, settlement:['wild'],
    cond:s => s.country==='萨米' && s.age>=13,
    text:s => '雪祀在火堆边看了你很久，然后把一根树枝递过来，让你握住，等到它自己动。',
    choices:[
      { t:'握着，等', r:s => { s.add({will:3,arts:2}); if (s.chance(0.4)) { s.setCareer('萨满',0); return '树枝在你手里转了一下。雪祀没说话，只是把火拨旺了。'; } return '你握到天亮，树枝没有动。雪祀说：明年再来。'; } },
      { t:'问：它凭什么会动', r:s => { s.add({know:3,will:1}); return '雪祀说：它不动也没关系。重要的是你等不等。'; } },
      { t:'把树枝放下', r:s => { s.add({will:1}); return '你把树枝放回去。雪祀没有生气，只是说：那你去干别的。'; } }
    ]
  },

  /* ───────── 边境的夜 ───────── */
  {
    id:'sami_ursus_raid', w:8, once:true, settlement:['wild','town'],
    cond:s => s.country==='萨米' && s.age>=15,
    text:s => '乌萨斯那边的队伍越过了雪线。部族里的人开始往林子里搬，老人不肯走，说这块地埋着他父亲。',
    choices:[
      { t:'留下来，跟他们一起守', r:s => { s.add({vit:2,will:4,fame:2}); if (s.chance(0.3)) { s.add({vit:-8}); s.expose(8); return '你们守住了半个营地。你被抬进林子的时候，还在数还剩几个人。'; } return '他们退了。那年冬天，林子里多了七座新坟。'; } },
      { t:'带着老人和孩子走', r:s => { s.add({fame:3,will:2,vit:-2}); return '你背着一个老人走了两天。他不说话，只是时不时回头看。'; } },
      { t:'去找别的部族求援', r:s => { s.add({fars:3,know:2,will:2}); if (s.chance(0.35)) { s.add({vit:-5}); return '你跑了三天，回来时营地已经空了。'; } return '你带回了两家的人。他们来得不算晚。'; } }
    ]
  },

  /* ───────── 树枝托住的包裹 ───────── */
  {
    id:'sami_omen', w:6, once:true, settlement:['wild'],
    cond:s => s.country==='萨米' && s.age>=16,
    text:s => '早上，门口的树枝上挂着一个包裹，是昨天风刮来的，可它挂得很稳。部族里的人说这是神的意思。',
    choices:[
      { t:'按老规矩，把它供起来', r:s => { s.add({will:2,arts:1,fame:1}); return '你们把包裹供了三天，然后打开——里面是一把旧钥匙。'; } },
      { t:'直接打开看', r:s => { s.add({know:2}); if (s.chance(0.3)) { s.add({fame:-3}); return '老人看见你把东西拿下来，脸一下子沉了。那之后的半个月，没人跟你说话。'; } return '里面是一块干粮和一张看不懂的纸。'; } },
      { t:'把它交给雪祀', r:s => { s.add({will:2,know:1,fame:1}); return '雪祀看了很久，说：这是给走远路的人的。你就收着吧。'; } }
    ]
  }
  ,

  /* ───────── 萨米的冬：极夜 ───────── */
  {
    id:'season_sami_polar', w:6, once:true, season:[3],
    cond:s => s.country==='萨米' && s.age>=12,
    text:s => '太阳一整天没有升起来。雪祀说，这一段日子里不要走远，林子里会有东西出来。',
    choices:[
      { t:'听老人的，不出林子', r:s => { s.add({will:2,know:1}); return '你待了半个月。每天点一次火，每天数一次剩下的柴。'; } },
      { t:'跟着猎人出去一趟', r:s => { s.add({fars:2,vit:2,fame:1}); if (s.chance(0.25)) { s.add({vit:-5}); s.flag('hunted'); return '你们在雪地里撞见了不该撞见的东西。回来之后，你一直觉得有什么在跟着。'; } return '你们打到了两只。回来的路上，天边亮了一条很细的线。'; } },
      { t:'去给独居的人送柴', r:s => { s.add({fame:3,will:2,wealth:-1}); return '你送了三趟。最后一家的老人拉着你的手说你像他儿子，然后自己笑了。'; } }
    ]
  }
];
