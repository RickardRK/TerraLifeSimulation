import type { EventDef } from "../../types";
import { careerIn } from "../core/cond";

export const EVENTS: EventDef[] = [

{
    id:'higashi_dojo', w:7, once:true, pri:1,
    cond:s => s.country==='东' && careerIn(['浪人','卫士','佣兵'])(s) && s.age>=14,
    text:s => '道场里来了个外地人，说要「讨教」。师父看了你一眼，把手里的木刀递给你。',
    choices:[
      { t:'上', r:s => { s.add({fame:4,will:3}); if (s.chance(0.3)) { s.add({vit:-7}); return '你输了，输得很干净。他走的时候冲你行了个礼，你连还礼的力气都没有。'; } return '你赢了。师父什么也没说，晚上多给了你一碗饭。'; } },
      { t:'认输，把刀还回去', r:s => { s.add({will:2,fame:-2}); return '你说打不过。外地人笑了一下，师父的脸沉了一整天。'; } },
      { t:'请师父上', r:s => { s.add({will:1,know:1}); return '师父上了。三招之内，你才看清什么叫作「练过」。'; } }
    ]
  },

{
    id:'higashi_retainer', w:8, once:true, pri:1,
    cond:s => s.country==='东' && s.career==='藩士' && s.age>=15,
    text:s => '藩里的账对不上，差了三十石米。家老把你叫去，说这事总得有人担。',
    choices:[
      { t:'担下来', r:s => { s.add({fame:3,will:4,wealth:-2}); return '你认了，被罚了一年俸禄。家老临走前看了你一眼，那一眼你记了很久。'; } },
      { t:'说实话，指向管仓的人', r:s => { s.add({know:3,fame:-1}); if (s.chance(0.3)) { s.add({vit:-5}); return '管仓的人夜里找上门来。第二天，你的名字出现在了调职名单上。'; } return '查下去，确实是管仓的。你没事了，但从此没人请你喝酒。'; } },
      { t:'把账本烧了', r:s => { s.add({fars:2,will:-2,fame:-3}); if (s.chance(0.3)) { s.die('因为一册账本，被处置在城外的河滩上'); return '火烧到一半，人来了。'; } return '灰撒进了河里。三十石米的账，从此变成了「损耗」。'; } }
    ]
  }
  ,

  /* ───────── 浪人 ───────── */
  {
    id:'higashi_ronin', w:7, once:true, settlement:['town'],
    cond:s => s.country==='东' && s.age>=18,
    text:s => '藩国裁了武士。你的名字在一张纸上，纸被贴在城门，风一吹就卷起来。从那天起，你叫浪人。',
    choices:[
      { t:'接活，谁给钱给谁干', r:s => { s.setCareer('佣兵',0); s.add({fars:2,will:-1,wealth:2}); return '你开始接活。第一单是替人看仓库，第二单是替人赶人。'; } },
      { t:'去投别家', r:s => { s.add({will:2,know:1}); if (s.chance(0.35)) { s.add({fame:-3}); return '你去投了，人家问你上一个主君是怎么没的。你答不上来。'; } return '你被收下了，排在名册最后一行。'; } },
      { t:'不干了，开间铺子', r:s => { s.setCareer('商人',0); s.add({wealth:-2,know:2,will:2}); return '你把刀卖了，盘了个小铺面。有旧同僚来喝酒，你不谈从前。'; } }
    ]
  },

  /* ───────── 鬼族 ───────── */
  {
    id:'higashi_oni', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='东' && s.age>=14 && s.race.n==='鬼',
    text:s => '邻村的人不肯让你过桥。他们说这条河上的桥不渡带角的，说完把绳子收了回去。',
    choices:[
      { t:'绕远路，不争', r:s => { s.add({will:2,vit:-1}); return '你绕了三十里。到地方时天已经亮了，事情也误了。'; } },
      { t:'把话说清楚', r:s => { s.add({will:3,know:1}); if (s.chance(0.3)) { s.add({vit:-4}); return '你说到一半，有人先动了手。你没有还手，只是站着挨。'; } return '他们听了，最后还是把绳子放了下来。没有人道歉。'; } },
      { t:'动手，把桥夺过来', r:s => { s.add({vit:4,fame:-2,will:-1}); if (s.chance(0.3)) { s.flag('wanted'); return '你过去了。第二天，村里报了官，说有个带角的抢了桥。'; } return '你过去了。身后没有人敢拦。'; } }
    ]
  },

  /* ───────── 刀匠 ───────── */
  {
    id:'higashi_forge', w:6, once:true, settlement:['town'],
    cond:s => s.country==='东' && s.age>=14,
    text:s => '打铁的老人正在淬火。他看了一会儿你的手，说：想学就留下，先拉三个月的风箱。',
    choices:[
      { t:'留下学', r:s => { s.setCareer('工匠',0); s.add({vit:2,know:3,will:2}); return '你拉了三个月风箱。第四个月，老人让你自己打一把出来。'; } },
      { t:'只拉风箱，不学别的', r:s => { s.add({vit:2,wealth:1}); return '你拉了半年风箱，拿工钱，不多问。老人没再提学的事。'; } },
      { t:'问：现在还有人要刀吗', r:s => { s.add({know:2,will:1}); return '老人说：有。只是要刀的人，跟以前不一样了。'; } }
    ]
  }
];
