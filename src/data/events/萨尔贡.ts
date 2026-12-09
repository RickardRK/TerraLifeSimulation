import type { EventDef } from "../../types";
import { careerIn } from "../core/cond";

export const EVENTS: EventDef[] = [

{
    id:'sargon_pasha', w:7, once:true, pri:1,
    cond:s => s.country==='萨尔贡' && careerIn(['商人','农人','工匠','猎人'])(s) && s.age>=14,
    text:s => '帕夏的税官来了，带着一本账和两个拿刀的人。他先问收成，再问家里有几口人。',
    choices:[
      { t:'照账交', r:s => { s.add({wealth:-3,will:1}); return '你交了。税官在本子上划了一道，说了句「明年见」。'; } },
      { t:'把粮藏进地窖', r:s => { s.add({fars:2}); if (s.chance(0.35)) { s.add({wealth:-5,vit:-3}); return '他们翻出来了。地窖被砸开，粮被拉走，你被打了一顿。'; } return '他们没找到。那年冬天你家里有粮，隔壁没有。'; } },
      { t:'送点别的', r:s => { s.add({wealth:-2,know:2}); if (s.chance(0.15)) { s.add({fame:3}); return '你送的东西正合他意。税官记住了你的名字，这既是好事也是坏事。'; } return '你送了一坛酒和两张兽皮。他收下了，账上少记了两成。'; } }
    ]
  },

{
    id:'sargon_rain', w:7, once:true, pri:1,
    cond:s => s.country==='萨尔贡' && careerIn(['猎人','农人','流民'])(s) && s.age>=13,
    text:s => '雨林深处有一块空地，草长得太整齐了，像有人割过，但地上没有任何脚印。',
    choices:[
      { t:'进去看', r:s => { s.add({know:4}); if (s.chance(0.3)) { s.add({vit:-5}); return '你走进去，然后什么都不记得了。醒来时天已经黑了，人躺在空地边上。'; } return '空地中央有一块石台，上面什么也没有。你在本子上画了下来。'; } },
      { t:'绕开', r:s => { s.add({will:3}); return '你绕了半里地。走出雨林时，你觉得背后一直有人在看。'; } },
      { t:'在边上点一堆火', r:s => { s.add({fame:2,will:2}); if (s.chance(0.25)) { s.add({vit:-6}); return '火点着了。林子安静下来，然后又响起来，声音不太对。你跑了一夜。'; } return '你点了火，守到天亮。什么都没有来。'; } }
    ]
  },

{
    id:'sargon_sand', w:8, once:true, pri:1,
    cond:s => s.country==='萨尔贡' && s.career==='沙民' && s.age>=15,
    text:s => '商队要去沙海那头。老向导说这个季节不该走，价钱开到三倍，没人接。你接了。',
    choices:[
      { t:'白天休息，夜里赶路', r:s => { s.add({know:4,fars:3,wealth:3}); if (s.chance(0.2)) { s.add({vit:-5}); return '你们走了六夜，最后一夜遇上风。丢了两头驮兽，人都在。'; } return '你们按星位走，一夜没偏。商队老板说，下次还找你。'; } },
      { t:'贴着老路走，慢一点', r:s => { s.add({wealth:1,will:2}); return '慢了三倍，也平安到了。老板嫌耽误，扣了一半钱。'; } },
      { t:'半路改道去绿洲', r:s => { s.add({know:2,will:2}); if (s.chance(0.3)) { s.add({vit:-6,wealth:-2}); return '绿洲干了。你们靠带的水撑到下一个井，商队里死了两个人。'; } return '绿洲还在。你们补了水，还坐下喝了茶。'; } }
    ]
  }
  ,

  /* ───────── 王酋的税 ───────── */
  {
    id:'sargon_chief_tax', w:7, once:true, settlement:['wild','town'],
    cond:s => s.country==='萨尔贡' && s.age>=15,
    text:s => '王酋的人骑着牲口来了，身后跟着两个记账的。他们说今年的水税加了一成，理由是「渠修了」。',
    choices:[
      { t:'交了', r:s => { s.add({wealth:-2,will:1}); return '你交了。收据写在兽皮上，字歪得很。'; } },
      { t:'说渠没修', r:s => { s.add({will:3,know:1}); if (s.chance(0.35)) { s.add({wealth:-3,vit:-3}); return '记账的人当场把数改成加两成，说是「顶撞的份」。'; } return '他翻了翻册子，说：那就按旧例。'; } },
      { t:'凑钱挖一口自己的井', r:s => { if (s.stats.wealth>=4) { s.add({wealth:-4,fame:3,know:2}); return '井挖了半个月，出水那天全村都来了。王酋的人第二年没再来收水税。'; } s.add({will:1}); return '你算了一下，这个钱凑不出来。'; } }
    ]
  },

  /* ───────── 王酋的私兵 ───────── */
  {
    id:'sargon_levy', w:6, once:true, pri:1, settlement:['wild'],
    cond:s => s.country==='萨尔贡' && s.age>=16 && (!s.career || s.career==='流民'),
    text:s => '王酋要人。不是征兵，是「挑人」——挑上的跟着走，跟着走的能不能回来，看各自的本事。',
    choices:[
      { t:'去', r:s => { s.setCareer('军人',0); s.flags.delete('deserter'); s.add({vit:3,fame:1,wealth:1}); return '你跟着走了。王酋的旗子很旧，但管饭，也不问从前。'; } },
      { t:'不去，躲进沙里', roles:['civilian','student','noble','infected','retired'], r:s => { s.add({fars:2,will:2}); if (s.chance(0.3)) { s.add({vit:-5,wealth:-2}); return '他们搜了三天，把你从藏身处拖出来，打了一顿，人还是留下了。'; } return '你躲了半个月。等他们走了，你家的井被人占了。'; } },
      { t:'替弟弟去', r:s => { s.setCareer('军人',0); s.add({vit:2,will:3,fame:2}); return '你替弟弟去了。他站在门口，一直没有抬头。'; } }
    ]
  },

  /* ───────── 绿洲的水 ───────── */
  {
    id:'sargon_oasis', w:6, once:true, settlement:['wild'],
    cond:s => s.country==='萨尔贡' && s.age>=14,
    text:s => '两支商队同时到了绿洲。水位比去年低，井绳要放得更长才够得着。',
    choices:[
      { t:'按先来后到分', r:s => { s.add({will:2,fame:1}); return '你站在井边把顺序排了出来。有人不服，但没有人动手。'; } },
      { t:'帮后来的那队说话', r:s => { s.add({fame:2,will:1}); if (s.chance(0.3)) { s.add({vit:-4}); return '先来的那队觉得你多事。晚上有人掀了你的帐篷。'; } return '两边各让了一步。队伍走的时候，后来的那队给你留了一袋枣。'; } },
      { t:'先把自家的桶打满', r:s => { s.add({wealth:1,will:-1,fame:-1}); return '你先打了自己的。这天晚上，绿洲上的气氛很沉。'; } }
    ]
  }
  ,

  /* ───────── 萨尔贡的夏：沙暴 ───────── */
  {
    id:'season_sargon_storm', w:6, once:true, season:[1],
    cond:s => s.country==='萨尔贡' && s.age>=12,
    text:s => '天边起了一道黄线，越推越近。老人开始收摊，说这风能刮三天。',
    choices:[
      { t:'把水先备足', r:s => { s.add({know:2,will:2}); return '你把所有能装水的都装满了。风来的时候，屋里静得能听见沙打在门板上。'; } },
      { t:'去帮人把牲口赶进圈', r:s => { s.add({vit:2,fame:2,will:1}); if (s.chance(0.3)) { s.add({vit:-4}); return '你被风掀倒了一次，爬起来接着赶。牲口赶进去了，你少了一只鞋。'; } return '最后一只赶进去的时候，黄线已经到村口了。'; } },
      { t:'躲进地窖，等它过去', roles:['civilian','student','noble','infected','retired'], r:s => { s.add({will:1,wealth:-1}); return '你在地窖里待了两天半。出来的时候，院子里多了一层沙，少了半面篱笆。'; } }
    ]
  }
];
