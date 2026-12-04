import type { EventDef } from "../../types";
import { careerIn } from "../cond";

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
  }
];
