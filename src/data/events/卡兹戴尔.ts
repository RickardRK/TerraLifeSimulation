import type { EventDef } from "../../types";
import { careerIn, inYears } from "../core/cond";

export const EVENTS: EventDef[] = [

{
    id:'mercenary_road', w:5, once:true,
    cond:s => s.country==='卡兹戴尔' && s.age>=15,
    text:s => '城里来了一队人，说管饭，说按人头分钱，说死了一定有人收尸。他们说话的时候在笑。',
    choices:[
      { t:'跟着走', r:s => { s.setCareer('佣兵',0); s.add({vit:3,fame:2}); return '你跟着他们走了。第一仗你只是搬弹药，但晚上吐了很久。'; } },
      { t:'留下来学手艺', r:s => { s.setCareer('工匠',0); s.add({know:3}); return '你留在城里修东西。修着修着，你开始修一些不该修的东西。'; } },
      { t:'带着家人离开', r:s => { s.exile(); s.add({wealth:-3,will:3}); return '你们走了。城门口没人拦，也没人送。'; } }
    ]
  },

{
    id:'kazdel_1094', w:8, once:true,
    cond:s => s.country==='卡兹戴尔' && inYears(1094, 1096)(s) && s.age>=14,
    text:s => '特蕾西娅死了。消息在城里传了一夜，第二天早上，街上的人照常开门做买卖，只是没人抬头看天。',
    choices:[
      { t:'去罗德岛那边看看', r:s => { s.setCareer('干员',0); s.add({fame:3,know:2}); return '你在城外的队伍里排了半天。那人问你叫什么，你说了一个假名，他没多问。'; } },
      { t:'留下，跟着军事委员会', r:s => { s.setCareer('佣兵',1); s.add({fame:2,vit:2,will:-2}); return '你留下了。发下来的臂章是新的，布还硬。'; } },
      { t:'收拾东西走人', r:s => { s.exile(); s.add({will:3,wealth:-2}); return '你走了。城门口没人拦，也没人送。'; } }
    ]
  },

{
    id:'kazdel_court', w:8, once:true, pri:1,
    cond:s => s.country==='卡兹戴尔' && s.career==='王庭侍从' && s.age>=15,
    text:s => '王庭摆宴。座上的人换了一半，另外一半你从来没见过。有人让你去把西边那扇门锁上。',
    choices:[
      { t:'去锁门', r:s => { s.add({will:3,fame:2}); return '你锁了门。宴席散后，那扇门一直没人再开。'; } },
      { t:'先去门前看一眼', r:s => { s.add({know:4,will:2}); if (s.chance(0.3)) { s.add({vit:-6}); return '门后有人，还活着。你被后头的人拽走，之后的事你被要求忘掉。'; } return '门后是空的，只有一张摆好的椅子。你锁了门，什么也没说。'; } },
      { t:'把钥匙「弄丢」', r:s => { s.add({fars:3,will:2,fame:-2}); if (s.chance(0.25)) { s.add({vit:-5}); return '找不到钥匙，宴会停了半个时辰。有人记住了你。'; } return '钥匙没找到。门最后是从外面撞开的，里面的人跑了。'; } }
    ]
  },

{
    id:'babel_recruit', w:8, once:true,
    cond:s => s.country==='卡兹戴尔' && inYears(1086, 1094)(s) && s.age>=15,
    text:s => '城外停着一艘船，很大，比这座城见过的任何东西都大。船上的人下来招人，说管饭、管药、不问出身。',
    choices:[
      { t:'上船', r:s => { s.setCareer('干员',0); s.flag('babel'); s.add({know:3,fame:2}); return '你上了船。船上的人讲话都很快，走路也很快，像是怕来不及。'; } },
      { t:'留在城里', r:s => { s.add({will:2,fame:-1}); return '你没上船。后来那艘船的名字，你在很多地方又听到过。'; } },
      { t:'去军委会那边报个信', r:s => { s.add({wealth:2,fame:-4,will:-2}); s.flag('informer'); return '你报了个信。第二天城门口多了几具尸体，脸朝下。'; } }
    ]
  },

{
    id:'kazdel_try_court', w:9, once:true, pri:1,
    cond:s => s.country==='卡兹戴尔' && s.race.n==='萨卡兹' && s.age>=12 && s.age<=20 && s.career!=='王庭侍从' &&
              (s.career==='' || careerIn(['流民','工匠','佣兵','匪徒'])(s)),
    text:s => '王庭要人。来挑人的那位没穿甲，只在袖口有一道旧金线。他看了看你的手，说：跟王庭做事，做得再好也不会有名字。',
    choices:[
      { t:'去', r:s => { s.setCareer('王庭侍从',0); s.add({will:4,fame:1}); return '你跟着他进了那道门。里面的人说话都很轻，脚步也轻。'; } },
      { t:'不去，我要留名字', r:s => { s.add({fame:3,will:3}); return '他看了你一会儿，说：那你会很辛苦。然后走了。'; } },
      { t:'问一句：王庭现在是谁的王庭', r:s => { s.add({know:3,arts:2}); if (s.chance(0.35)) { s.setCareer('王庭侍从',0); return '他停了一下，说：问得好。跟我来，这个问题以后有的是机会问。'; } return '他没答，转身走了。你后来才知道，这个问题在当时不能问。'; } }
    ]
  }
  ,

  /* ───────── 拔营 ───────── */
  {
    id:'kazdel_move_out', w:7, once:true, month:7, settlement:['town','wild'],
    cond:s => s.country==='卡兹戴尔' && s.age>=16 && s.year===1098 && s.month===7 && !careerIn(['军人','内卫'])(s),
    text:s => '军事委员会要拔营了。营地里的人都在收东西，也有人在问，这一趟是去打仗，还是去「驻防」。',
    choices:[
      { t:'跟着走', r:s => { s.setCareer('佣兵',0); s.add({vit:2,fame:2,will:1}); return '你跟着队伍走了很远。到地方才知道，那座城叫伦蒂尼姆。'; } },
      { t:'留下，看着营地', r:s => { s.add({will:2,know:1}); return '你留下了。营地空下来以后，风把帐篷吹得响了一整夜。'; } },
      { t:'问长官，我们要去多久', r:s => { s.add({know:2,will:1}); return '长官说：不知道。他说这两个字的时候，没有看你。'; } }
    ]
  },

  /* ───────── 王庭的清算 ───────── */
  {
    id:'kazdel_purge', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='卡兹戴尔' && s.age>=18,
    text:s => '有人来查旧账。名单上的人，都是当年站在另一边的。你认识其中两个。',
    choices:[
      { t:'说自己什么都不知道', r:s => { s.add({will:1,know:1}); return '他们问了三遍。你答了三遍一样的话。'; } },
      { t:'替其中一个作保', r:s => { s.add({will:4,fame:2}); if (s.chance(0.35)) { s.add({vit:-6,fame:-3}); return '作保的话刚说完，你自己也被写进了名单。'; } return '那个人被放了出来。他后来再没提过这件事。'; } },
      { t:'把知道的都说出来', r:s => { s.add({wealth:1,fame:-4}); s.flag('informer'); return '你说了。名单上少了一个人，那之后没有人再跟你一起喝酒。'; } }
    ]
  },

  /* ───────── 雇佣兵的价 ───────── */
  {
    id:'kazdel_price', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='卡兹戴尔' && careerIn(['佣兵','军人'])(s) && s.age>=20,
    text:s => '雇主开出价码，比市面高两成。他没说要去打谁，只说要「能站到最后的人」。',
    choices:[
      { t:'接', r:s => { s.add({wealth:3,fame:1,vit:-1}); if (s.chance(0.3)) { s.add({vit:-7}); return '这一趟回来的人不到一半。你活着，钱也拿到了。'; } return '你站到了最后。雇主付钱的时候没有多说一句。'; } },
      { t:'先问清楚打谁', r:s => { s.add({know:2,will:2}); if (s.chance(0.3)) { s.add({wealth:-1}); return '他听完就把价压回市面价，说「想太多的人不值那个钱」。'; } return '他说了实话。你听完，拒绝了。'; } },
      { t:'不接，推荐别人', r:s => { s.add({fame:1,will:1}); return '你把活推给了一队新人。后来听说，他们没回来几个。'; } }
    ]
  }
];
