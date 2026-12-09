import type { EventDef } from "../../types";
import { careerIn, inYears } from "../core/cond";

export const EVENTS: EventDef[] = [

{
    id:'laterano_trial', w:6, once:true, pri:1,
    cond:s => s.country==='拉特兰' && s.age>=14,
    text:s => '公证所的钟敲了三下。你被叫进去，桌上摆着一把没上膛的铳，和一张写着你名字的纸。',
    choices:[
      { t:'如实说', r:s => { s.add({will:2,know:3}); return '你说完，记录的人抬头看了你一眼，把纸翻过去写了几个字。'; } },
      { t:'什么都不说', r:s => { s.add({will:4,fame:-1}); return '你沉默了十一分钟。最后他们说「可以了」，语气听不出结论。'; } },
      { t:'反问一句教义', r:s => { s.add({fame:2,arts:2}); if (s.chance(0.3)) { s.add({fame:-3}); return '你问的那句话被记进了档案。之后的三年，你每次出境都要多等两天。'; } return '对面的人愣了一下，然后笑了：这个问题他们也答不上来。'; } },
      { t:'要求见一位公证人', r:s => { s.add({know:3}); if (s.chance(0.25)) { s.flag('registered'); return '公证人来了，问的话比里面那位细十倍。你的名字被写进了一份更长的档案。'; } return '公证人听了半小时，最后说：你可以走了。'; } }
    ]
  },

{
    id:'laterano_gun', w:7, once:true, pri:1,
    cond:s => s.country==='拉特兰' && s.career==='工匠' && s.age>=16,
    text:s => '有人出很高的价，要一把没有编号的铳。他说只是收藏，说完把手套往上拉了拉。',
    choices:[
      { t:'接', r:s => { s.add({wealth:5,fame:-2}); if (s.chance(0.3)) { s.add({vit:-4,wealth:-3}); return '活做完了，钱也收了。半年后有人上门，你的工具全被收走，人被打了一顿。'; } return '你做了。此后每听到街上的铳声，你都会停顿半秒。'; } },
      { t:'拒绝', r:s => { s.add({will:3,wealth:-1}); return '你说这活做不了。他没再劝，只是记住了你的脸。'; } },
      { t:'报给公证所', r:s => { s.add({fame:3,wealth:-1}); return '第二天那人就消失了。公证所给了你一张收据，上面没写事由。'; } }
    ]
  },

{
    id:'laterano_gunner', w:8, once:true, pri:1,
    cond:s => s.country==='拉特兰' && s.career==='铳骑' && s.age>=16,
    text:s => '守护铳发下来那天，你被要求对着靶子射三发。第三发之前，教官问你：你知道这一发打的是什么吗。',
    choices:[
      { t:'「打的是敌人。」', r:s => { s.add({vit:3,will:2}); return '教官点点头，让你开火。三发全中。'; } },
      { t:'「打的是我自己答应过的事。」', r:s => { s.add({will:4,arts:2}); return '教官看了你很久，说：记住这句话，别在能开火的时候忘了它。'; } },
      { t:'不答，直接开火', r:s => { s.add({fars:2,fame:-1}); return '三发全中。教官在记录上写：手感好，态度不明。'; } }
    ]
  },

{
    id:'laterano_try_gun', w:9, once:true, pri:1,
    cond:s => s.country==='拉特兰' && s.age>=14 && s.age<=24 && s.career!=='铳骑' &&
              (s.career==='' || careerIn(['公证人','修士','卫士'])(s)),
    text:s => '铳骑的选拔在圣城后山。管事的人把一支空的守护铳放在桌上，说：先别碰它，先说说你为什么想拿。',
    choices:[
      { t:'「因为总得有人站在前面。」', r:s => {
          /* 非萨科塔不是不可能，只是极罕见——菲亚梅塔那样的例外 */
          if (s.race.n !== '萨科塔' && !s.chance(0.12)) {
            s.add({ will:2, fame:-1 });
            return '管事的人听完，把铳收了回去。他说：这句话很好，但你不是萨科塔。你没有争辩。';
          }
          s.setCareer('铳骑',0); s.add({vit:4,will:4,fame:3});
          return s.race.n === '萨科塔'
            ? '他点点头，把铳推过来。你成了见习铳骑，第一课是学怎么在开火之前先说清楚话。'
            : '他看了你很久，最后把铳推了过来。这一批里只有你一个不是萨科塔——他让你记住这一点。'; } },
      { t:'「因为家里需要一份稳定的差事。」', r:s => { s.add({will:2,know:2}); if (s.chance(0.4)) { s.add({fame:1}); return '他笑了一下，说：这话实在。'; } return '他摇了摇头，说：这里不是找差事的地方。'; } },
      { t:'不答，直接伸手拿铳', r:s => { s.add({fars:2,fame:-2}); return '他的手比你快。铳没被拿走，但那张纸上的名字也没写上你。'; } }
    ]
  }
  ,

  /* ───────── 甜品铺 ───────── */
  {
    id:'laterano_sweets', w:5, once:true, settlement:['mobile','town'],
    cond:s => s.country==='拉特兰' && s.age>=12,
    text:s => '甜品铺子出了新口味，排队的人拐了个弯。前面两个公证所的人也在排队，制服外套搭在胳膊上。',
    choices:[
      { t:'排队买一份', r:s => { s.add({wealth:-1,will:1}); return '你买到了最后几份之一。甜得有点过分，但你吃完了。'; } },
      { t:'让给后面那个孩子', r:s => { s.add({fame:2,will:2}); return '孩子拿着纸盒跑了。他母亲追上来道谢，说这孩子一年没吃过这个。'; } },
      { t:'问公证所的人，今天怎么有空', r:s => { s.add({know:2,fame:1}); if (s.chance(0.25)) { s.add({fame:-1}); return '他们笑了笑，没答。你的名字大概被记了一笔。'; } return '其中一个说：今天不办业务。说完咬了一口。'; } }
    ]
  },

  /* ───────── 遗嘱 ───────── */
  {
    id:'laterano_will', w:5, once:true, settlement:['mobile','town'],
    cond:s => s.country==='拉特兰' && s.age>=25,
    text:s => '公证所的人来找你，说有位不相识的人把一笔钱留给了「名字最像的那个人」。你恰好是。',
    choices:[
      { t:'收下', r:s => { s.add({wealth:4,fame:-1}); return '钱不多。你签了字，公证人把笔收了回去。'; } },
      { t:'问那个人是谁', r:s => { s.add({know:3,will:1}); return '公证人翻了册子，说：一个在城外开过铺子的人。剩下的，档案里没有。'; } },
      { t:'让公证所转交给更需要的人', r:s => { s.add({fame:3,will:2}); return '公证人看了你一眼，说：这在拉特兰也算一种遗嘱的履行方式。'; } }
    ]
  }
  ,

  /* ───────── 押送 ───────── */
  {
    id:'laterano_escort', w:6, once:true, settlement:['mobile','town'],
    cond:s => s.country==='拉特兰' && s.age>=20 && careerIn(['公证人','铳骑','修士','卫士'])(s),
    text:s => '公证所派你押一个人出城。档案上写着「萨卡兹」，别的什么都没写。他一路没说话，手上有茧。',
    choices:[
      { t:'照章送到', r:s => { s.add({fame:2,will:-2}); return '你把人交到了界碑外。他走之前回头看了一眼，没说什么。'; } },
      { t:'半路放他走', r:s => { s.add({will:4,fame:-3}); if (s.chance(0.35)) { s.flag('registered'); return '少了一个人，档案上要有人担。你被记了一笔，往后三年没再接到外差。'; } return '你解开了绳子。他走了，脚步不快，也没有回头。'; } },
      { t:'问他到底做了什么', r:s => { s.add({know:3,will:1}); return '他说：我是萨卡兹。就这样。'; } }
    ]
  },

  /* ───────── 堕天使 ───────── */
  {
    id:'laterano_fallen', w:5, once:true, settlement:['mobile','town'],
    cond:s => s.country==='拉特兰' && s.age>=16,
    text:s => '街上的人都绕开某个人走。她还有光环，但已经不再亮了——那是堕天。公证所仍然让她挂着职。',
    choices:[
      { t:'绕开', r:s => { s.add({will:1,know:1}); return '你绕了过去。之后很长一段时间，你都会想起那个背影。'; } },
      { t:'照常跟她打招呼', r:s => { s.add({fame:-1,will:3,know:1}); return '她愣了一下，然后回了一句「早」。第二天，她主动跟你说了第二句话。'; } },
      { t:'去问公证所，为什么还留着她', r:s => { s.add({know:3,will:2}); return '办事的人说：教宗允许他们选。他说这话时，声音很平。'; } }
    ]
  },

  /* ───────── 万国峰会 ───────── */
  {
    id:'laterano_council', w:5, once:true, settlement:['mobile','town'],
    cond:s => s.country==='拉特兰' && s.year===1099,
    text:s => '城里的旅馆全住满了。各国来的人穿着不一样的衣服，在同一张桌子上说话——这是第一次。',
    choices:[
      { t:'去当差，端茶递水', r:s => { s.add({know:3,fame:1,wealth:1}); return '你端了三天茶。桌上说的话，你听懂了一半。'; } },
      { t:'在门口听', r:s => { s.add({know:2,will:1}); return '你站在门外，听里面的人为一个词争了半小时。'; } },
      { t:'不凑这个热闹', r:s => { s.add({will:1}); return '你没去。那几天城里很吵，你也照旧过。'; } }
    ]
  },

  /* ───────── 日常：钟声与街道 ───────── */
  {
    id:'laterano_bell', w:4, once:false, settlement:['mobile','town'],
    cond:s => s.country==='拉特兰' && s.age>=14,
    text:s => '晨祷的钟敲过第三下，街上才陆续有人开门。一个送奶工把车停在路边，也跟着低头站了一会儿，然后接着送。',
    choices:[
      { t:'跟着站一会儿', r:s => { s.add({will:1,know:1}); return '钟声停下来，你才发现自己刚才什么也没想。'; } },
      { t:'趁人少去办事', r:s => { s.add({fars:1,wealth:1}); return '你赶在公证所开门前到了。前面已经排了七个人。'; } },
      { t:'回去再睡一觉', r:s => { s.add({vit:2,will:-1}); return '你睡到日头升高。街上已经热闹起来，像什么都没发生过。'; } }
    ]
  },

  /* ───────── 日常：公证所排队 ───────── */
  {
    id:'laterano_notary_queue', w:4, once:false, settlement:['mobile','town'],
    cond:s => s.country==='拉特兰' && s.age>=16,
    text:s => '公证所门口的队伍拐了弯。一个老人攥着一叠发黄的纸，反复问前面的人：遗嘱上少一个见证人，还算不算数。',
    choices:[
      { t:'帮他看一眼', r:s => { s.add({know:2,will:1}); if (s.chance(0.35)) { s.add({fame:2}); return '你指出缺的那一栏。老人连声道谢，公证员多看了你一眼。'; } return '你看了半天，发现自己也说不准。老人把纸收回去，继续排队。'; } },
      { t:'让他去问公证员', r:s => { s.add({know:1}); return '公证员只说：缺见证人就补。老人问补谁，对方已经叫了下一个号。'; } },
      { t:'不插手', r:s => { s.add({will:1}); return '你办完自己的事就走了。出门时老人还在队伍里。'; } }
    ]
  },

  /* ───────── 日常：没有光环的孩子 ───────── */
  {
    id:'laterano_liberi_halo', w:4, once:false, settlement:['mobile','town'],
    cond:s => s.country==='拉特兰' && s.age>=12,
    text:s => '邻居家的黎博利孩子趴在窗边看教堂的灯。她问你：如果我也去祷告，光环会掉下来吗。',
    choices:[
      { t:'告诉她不会，但不必为此难过', r:s => { s.add({will:2,know:1}); return '她点点头，像是听懂了，又像是没有。第二天她还是在窗边看灯。'; } },
      { t:'带她去甜品铺', r:s => { s.add({wealth:-1,fame:1,will:1}); return '她吃得满嘴糖霜，暂时忘了光环的事。你也没再提。'; } },
      { t:'说这是律法决定的', r:s => { s.add({know:2,will:-1}); return '她安静了很久，说：那律法真奇怪。你没有接话。'; } }
    ]
  },

  /* ───────── 灾变后：空掉的甜品铺 ───────── */
  {
    id:'laterano_empty_shop', w:5, once:true, settlement:['mobile','town'],
    cond:s => s.country==='拉特兰' && inYears(1102,1104)(s) && s.age>=16,
    text:s => '那家老甜品铺还开着，但柜台后面只剩老板娘一个人。以前挂在墙上的教宗画像被取下来了，钉子还留在墙上。',
    choices:[
      { t:'买一份，坐一会儿', r:s => { s.add({wealth:-1,will:2}); return '她端上来的时候说：现在没人排队了。你吃完了，她也没再说话。'; } },
      { t:'问她需不需要帮忙', r:s => { s.add({will:2,fame:1}); if (s.chance(0.4)) { s.add({wealth:-1}); return '你帮她搬了一下午的糖袋。她坚持不收钱，塞给你一盒卖不出去的甜点。'; } return '她说不用，你能来坐坐就够了。'; } },
      { t:'看一眼就走', r:s => { s.add({know:1,will:-1}); return '你走出去很远，才想起自己没买任何东西。'; } }
    ]
  },

  /* ───────── 灾变后：同源的梦 ───────── */
  {
    id:'laterano_after_dream', w:5, once:true, settlement:['mobile','town'],
    cond:s => s.country==='拉特兰' && inYears(1101,1104)(s) && s.age>=16,
    text:s => '半夜有人敲你的门，说他又做了那个梦：梦里所有人都有光环，包括他自己。他问你，梦里的那个拉特兰，和现在这个，哪个才是真的。',
    choices:[
      { t:'陪他坐到天亮', r:s => { s.add({will:3,fame:1}); return '他说到后来不说了，只是坐着。天亮时他说：谢谢你没劝我。'; } },
      { t:'告诉他梦只是梦', r:s => { s.add({know:2,will:-1}); return '他看了你一眼，说：你以前不是这样说话的。然后走了。'; } },
      { t:'关上门', r:s => { s.add({will:1}); return '门外安静了一会儿，脚步声才慢慢远了。'; } }
    ]
  },

  /* ───────── 灾变后：戍卫队巡逻 ───────── */
  {
    id:'laterano_guard_patrol', w:5, once:false, settlement:['mobile','town'],
    cond:s => s.country==='拉特兰' && inYears(1102,1104)(s) && s.age>=18 && careerIn(['卫士','铳骑','公证人','修士'])(s),
    text:s => '拉特兰戍卫队重新上街巡逻。最近城里失踪和闹事的人多，队长把一张巡查名单递给你，说：先去看看，别一上来就砸门。',
    choices:[
      { t:'照名单去问', r:s => { s.add({know:2,fame:1}); if (s.chance(0.25)) { s.add({will:-2}); return '有一户人家把门开了一条缝，说他们不再信教廷了。你登记完，手有点冷。'; } return '你走完名单，没人被带走。队长说：今天算好的。'; } },
      { t:'把最难的那户划掉', r:s => { s.add({will:3,fame:-1}); if (s.chance(0.3)) { s.add({fame:-2}); return '队长发现了，什么也没说，只把你的名字记在了另一张纸上。'; } return '你划掉了那一户。名单交上去，没人追问。'; } },
      { t:'先去找公证所确认手续', r:s => { s.add({know:3,fame:1}); return '公证所的人翻了半天，说这份名单确实少了一道手续。巡逻推迟了两天，那两户人家搬走了。'; } }
    ]
  },

  /* ───────── 1102 后：无差别共感消失 ───────── */
  {
    id:'laterano_empathy_gap', w:5, once:true, settlement:['mobile','town'],
    cond:s => s.country==='拉特兰' && inYears(1102,1104)(s) && s.age>=16 && s.race.n==='萨科塔',
    text:s => '你和一个从小认识的朋友坐在同一张长椅上。以前在街上，你不用说话也能感觉到周围人的情绪；现在那种感觉没了。你试着去猜他在想什么，猜不准。',
    choices:[
      { t:'直接问他现在是什么感觉', r:s => { s.add({will:2,know:1}); if (s.chance(0.4)) { s.add({fame:1}); return '他说：我不知道。然后他笑了一下，那个笑和以前不太一样。'; } return '他想了很久，说：像隔着一层玻璃。你点点头，因为你也一样。'; } },
      { t:'假装什么都没变', r:s => { s.add({will:-1,know:1}); return '你们聊了天气、工作、晚饭吃什么。回家之后，你觉得比一个人待着还累。'; } },
      { t:'告诉他，你也摸不准了', r:s => { s.add({will:3,fame:-1}); return '他沉默了一会儿，说：原来不是只有我这样。你们又坐了很久，这次没那么难受。'; } }
    ]
  },

  /* ───────── 1102 后：葬礼 ───────── */
  {
    id:'laterano_funeral', w:5, once:true, settlement:['mobile','town'],
    cond:s => s.country==='拉特兰' && inYears(1102,1104)(s) && s.age>=16,
    text:s => '安魂殡仪堂的葬礼拖了三天。殡仪堂正在推行火葬改革，逝者却留下话，要大家笑着送她；她的妹妹坚持要一场安静的弥撒。殡仪堂的人夹在中间，问你来不来。',
    choices:[
      { t:'按逝者的遗嘱办', r:s => { s.add({will:2,know:1}); return '葬礼上真的有人笑了，也有人中途离席。妹妹坐在最后一排，一直没有走。'; } },
      { t:'去劝妹妹让步', r:s => { s.add({will:1,fame:1}); if (s.chance(0.35)) { s.add({fame:-1}); return '妹妹问你：你凭什么替她决定怎么被记住。你没答上来。'; } return '妹妹最后同意在弥撒后加一段她姐姐喜欢的曲子。殡仪堂的人松了口气。'; } },
      { t:'只去鞠躬，不掺和', r:s => { s.add({will:1}); return '你排在队伍里，鞠了躬，听见前面的人在争论葬礼该怎么办。你走出来时，天已经黑了。'; } }
    ]
  },

  /* ───────── 1102 后：无人应门 ───────── */
  {
    id:'laterano_silent_door', w:4, once:true, settlement:['mobile','town'],
    cond:s => s.country==='拉特兰' && inYears(1102,1104)(s) && s.age>=16,
    text:s => '隔壁的门两天没开。牛奶还放在门口，报纸也还在。你记得他以前每天都会出来喂鸽子。',
    choices:[
      { t:'敲门，问问情况', r:s => { s.add({will:2,fame:1}); if (s.chance(0.3)) { s.add({will:-2}); return '他开了门，说自己只是忘了。你看见屋里没开灯。你陪他坐了一会儿。'; } return '他开了门，说没事。第二天他又出来喂鸽子了。'; } },
      { t:'去找他的家人或邻居', roles:['civilian','student','noble','infected','retired'], r:s => { s.add({know:2,will:1}); if (s.chance(0.2)) { s.add({will:-1}); return '他的妹妹来了，在门口站了很久。后来她向你道谢，声音很轻。'; } return '邻居说会去看看。你不知道后来怎么样了。'; } },
      { t:'不打扰，继续过自己的日子', r:s => { s.add({will:1,know:1}); return '第三天，门开了。他看起来瘦了些，但还活着。你没有问。'; } }
    ]
  },
];
