import type { EventDef } from "../../types";
import { careerIn, inYears } from "../core/cond";

export const EVENTS: EventDef[] = [

{
    id:'famine', w:4, once:true,
    cond:s => s.age>=5 && s.age<=9 && s.estate!=='贵族' && ['乌萨斯','卡兹戴尔'].includes(s.country),
    climate:['cold','temperate'],
    text:s => '那年雪下得早，粮价一夜翻了三倍。母亲把最后半块黑面包掰成四份，说她不饿。你听见她的肚子在响。',
    choices:[
      { t:'去粮站外偷一袋薯', r:s => { s.add({fars:2}); if (s.chance(0.35)) { s.add({vit:-3}); return '你被逮住，挨了一顿打，薯也没偷到。'; } s.add({wealth:2}); return '你偷到了。回家路上手一直在抖。'; } },
      { t:'带着弟弟去讨', r:s => { s.add({will:2,fame:-1}); return '你们在富人区的门口站了半天，没人开门。后来有人从门缝里塞出两个铜板。'; } },
      { t:'去矿上捡废石', r:s => { s.add({wealth:1}); s.flag('child_labor'); return '你在矿场边上捡废石、搬小筐。工头看了看你的胳膊，说还差点岁数，只让你在地面上干。'; }, when:s => s.age<10 },
      { t:'去矿上找零活', r:s => { s.add({vit:2,wealth:1}); s.expose(8); s.flag('child_labor'); return '你被派去矿上搬石头。工头看了看你的胳膊，说还差点岁数，但还是收下了——搬石头不算下井。'; }, when:s => s.age>=10 }
    ]
  },

{
    id:'war_child', w:4, once:true,
    /* 炮声不是年年都有：只在真正打仗的年份出现 */
    cond:s => s.age>=4 && s.age<=14 && (
              s.country==='玻利瓦尔' ||
              (s.country==='卡兹戴尔' && inYears(1086, 1094)(s)) ||
              (s.country==='乌萨斯' && ((inYears(1072, 1076)(s)) ||
                                        (inYears(1096, 1098)(s)) ||
                                        (inYears(1101, 1102)(s))))
            ),
    text:s => '炮声从东边一路过来，越来越密。人们往西跑，有人抱孩子，有人只抱着锅。你被拽着跑，回头看见自家屋顶塌了下去。',
    choices:[
      { t:'跟着人群跑', r:s => { s.add({vit:2,will:3,wealth:-2}); s.exile(); return '你们跑了三天。到下一个镇子时，你发现自己的鞋底已经没了。'; } },
      { t:'躲进地窖', roles:['civilian','student','noble','infected','retired'], r:s => { s.add({fars:3,will:2}); if (s.chance(0.3)) { s.add({vit:-6}); return '地窖被翻过一遍。你活下来了，但耳朵有几个月听不见。'; } return '你在黑暗里数到第四天，外面才安静下来。'; } },
      { t:'回去找家里人', r:s => { s.add({will:5}); if (s.chance(0.45)) { s.die('在回到自家的那片废墟时，被流弹击中'); return '你没能走到。'; } return '你找到了。他们都还在。你第一次知道"腿软"是什么感觉。'; } }
    ]
  },

{
    id:'conscript', settlement:['town', 'wild'], w:6, once:true,
    cond:s => ['乌萨斯','玻利瓦尔'].includes(s.country) && s.age>=16 && s.age<=26 && !s.has('served') && !s.has('reunion') && !careerIn(['整合运动','游击队员','深池','自救军','学生','图林追随者'])(s)
              && !careerIn(['军人','佣兵'])(s)          /* 已经在役的人不会再被征一次 */
              && !s.has('deserter')                          /* 逃兵是通缉犯，不会再被“请”去当兵 */
              && !(s.country==='乌萨斯' && s.infected),        /* 乌萨斯：感染者不得应征 */
    text:s => '征兵的人在村口支了张桌子。他说这是义务，也说这是机会。后面那句话他说得比较轻。',
    choices:s => {
      const out = [
        { t:'去。至少管饭。', r:st => { st.setCareer('军人',0); st.add({vit:4,will:2}); st.flag('served'); return '你被编进了第七连。发的口粮确实管饱。'; } },
        { t:'逃。夜里就走。', r:st => { st.add({fars:3,will:2}); st.flag('deserter'); st.leaveToRefugee(); st.add({fame:-6}); return '你在野外走了两天两夜。第三天，通缉令上有了你的名字。'; } }
      ];
      if (s.stats.wealth >= 2) out.push({ t:'花钱买人替', r:st => { st.add({wealth:-3,will:-1}); return '你花了三年的积蓄买了个替身。那人的名字你再没听人提过。'; } });
      return out;
    }
  },

{
    id:'war_front', w:5, once:false,
    cond:s => s.career==='军人' && s.age>=17 && s.age<=45 && (
              s.country==='玻利瓦尔' ||
              (s.country==='卡兹戴尔' && inYears(1086, 1094)(s)) ||
              (s.country==='乌萨斯' && ((inYears(1074, 1076)(s)) ||
                                        (inYears(1096, 1098)(s)) ||
                                        (inYears(1101, 1102)(s))))
            ),
    text:s => '战线往西挪了十二公里。你的名字被写进了第一梯队的名单里。',
    choices:[
      { t:'上去', r:s => { s.add({vit:-3,will:3}); if (s.chance(0.3)) { s.die('在第一梯队的第三天'); return '你没有回来。'; } s.add({fame:5}); return '你回来了，带着一个排剩下的人。'; } },
      { t:'找关系调去后勤', r:s => { s.add({wealth:-3,will:-2,fame:-2}); return '你调去了后勤。管弹药，也管尸体袋。'; } },
      { t:'当逃兵', r:s => { s.add({will:2,fame:-8}); s.flag('deserter'); if (s.career === '军人') s.leaveToRefugee(); return '你半夜翻过了防线。后面的炮声你听了一路。军装埋进了土里，从今往后你就是个没有名字的人。'; } }
    ]
  },

{
    id:'sea', w:5, once:true,
    cond:s => ['伊比利亚','阿戈尔'].includes(s.country) && s.age>=12,
    text:s => s.country === '阿戈尔'
      ? '穹顶外的航道里漂来一层不该有的东西。它在缓慢地呼吸，边缘长着像睫毛一样的细须。'
      : '退潮之后，滩上留下了一层不该有的东西。它在缓慢地呼吸，边缘长着像睫毛一样的细须。',
    choices:[
      { t:'绕开，装作没看见', r:s => { s.add({will:2}); return '你绕了很远。回头看的时候，那东西已经不见了。'; } },
      { t:'走近看清楚', r:s => { s.add({know:4}); if (s.chance(0.35)) { s.add({vit:-5}); s.flag('sea_touched'); return '它转过头来。你想不起自己是怎么跑回家的。'; } return '你看了很久。它没有反应，像一块石头。'; } }
    ]
  },

{
    id:'smuggle', w:4, once:true,
    cond:s => ['叙拉古','玻利瓦尔','萨米','荒地','卡兹戴尔'].includes(s.country) && s.age>=16,
    text:s => '有人出钱让你带一批货过卡子，货是什么不问。他说这行做久了，人会变得很有用。',
    choices:[
      { t:'干', r:s => { s.add({wealth:3,fame:-2}); if (s.chance(0.3)) { s.add({vit:-5,wealth:-3}); s.flag('wanted'); return '卡子的人搜到了。你跑掉了，货没跑掉，账要你还。'; } return '你过去了。钱比想的少，但够用半年。'; } },
      { t:'不干', r:s => { s.add({will:2}); return '你拒绝了。那人点点头，说下次还找你——这话听着不像好事。'; } }
    ]
  },

{
    id:'columbia_claim', w:7, once:true, pri:1,
    cond:s => ['哥伦比亚','荒地'].includes(s.country) && careerIn(['农人','矿工','流民','拾荒'])(s) && s.age>=16,
    text:s => '你插在地界上的木桩被人拔了，换上了另一家的漆，颜色很新。',
    choices:[
      { t:'打官司', r:s => { s.add({wealth:-2,know:2}); if (s.chance(0.3)) { s.add({wealth:5}); return '你赢了。判决书下来那天，对方的律师还跟你握了手。'; } return '官司打了两年，地还在，钱没了。'; } },
      { t:'夜里把桩子插回去，守着', r:s => { s.add({vit:-3,fame:2,wealth:2}); if (s.chance(0.2)) { s.add({vit:-5}); return '两边动了手。你的地保住了，肋骨断了两根。'; } return '你把桩子插回去，在边上守了三夜。他们没再来。'; } },
      { t:'认了，再往里走二十里', r:s => { s.add({will:2,vit:-2,wealth:-1}); return '你收拾东西往里走。越往里，地越便宜，水也越难找。'; } }
    ]
  },

{
    id:'kjerag_herder', w:8, once:true, pri:1,
    cond:s => s.country==='谢拉格' && s.career==='牧民' && s.age>=12,
    text:s => '雪线又往上退了，牧场比去年多了两片坡。老牧人说这不是好事，可没人听他的。',
    choices:[
      { t:'往高处赶，草更好', r:s => { s.add({wealth:2,vit:-2}); if (s.chance(0.25)) { s.add({vit:-7}); return '一场白毛风。驮兽死了三分之一，你抱着最后一只下了山。'; } return '高处确实草好。这一年驮兽群大了一圈。'; } },
      { t:'守着老牧场，少放一点', r:s => { s.add({will:3,wealth:-1}); return '你少养了一部分。冬天过得紧，但没死人也没死驮兽。'; } },
      { t:'带驮兽去城里卖', r:s => { s.add({wealth:3,know:2}); return '价钱比牧场贩子高两成。回来路上你算了一夜账。'; } }
    ]
  },

{
    id:'rusthammer', w:6, once:true,
    cond:s => ['荒地','哥伦比亚','玻利瓦尔'].includes(s.country) && s.age>=16,
    text:s => '车辙被挖断了，前面横着一辆烧过的卡车。有人从车后站起来，穿着拼凑的甲，肩上是锈的锤子。',
    choices:[
      { t:'把货交出去', r:s => { s.add({wealth:-3,will:1}); return '他们只拿货，没动人。走的时候还替你修了车轴。'; } },
      { t:'拼了', r:s => { if (s.stats.vit+s.stats.fars>=80) { s.add({vit:-3,fame:3,wealth:1}); return '你放倒了两个。剩下的退了。你捡回一半的货。'; } s.add({vit:-8,wealth:-4}); return '你被打趴下，货没了，人也差点没回来。'; } },
      { t:'问他们缺不缺人', r:s => { s.setCareer('匪徒',1); s.add({fame:-3,wealth:1}); return '领头的看了你一眼，扔过来一副护腕。你就这么入了伙。'; } }
    ]
  },

{
    id:'blackflow', w:7, once:true,
    cond:s => ['玻利瓦尔','哥伦比亚'].includes(s.country) && careerIn(['农人','牧民','流民','猎人','拾荒'])(s) && s.year>=1101 && s.age>=14,
    text:s => '地里的作物一夜之间黑了，连根都是。牲口不肯靠近那片田，夜里能听见远处有牙兽在叫——但那边没有村子。',
    choices:[
      { t:'烧掉，然后搬家', r:s => { s.exile(); s.add({wealth:-3,will:3}); return '你烧了自己家的田，往北走了。走的时候回头看了一眼，黑的地方还在扩大。'; } },
      { t:'留下来看看是什么', r:s => { s.add({know:4,will:2}); if (s.chance(0.35)) { s.add({vit:-7}); return '你在田边站了一夜。第二天早上，你的手上多了一道不会愈合的黑线。'; } return '什么都没有。只是土变黑了，捏在手里像灰。'; } },
      { t:'去报告当官的', r:s => { s.add({fame:2,know:1}); if (s.chance(0.3)) { s.add({fame:-3}); return '他们记录了一下，说这是「局部源石污染」，然后让你别到处讲。'; } return '报告被收下了。半个月后有一队人带着仪器过来，把整片田围了起来。'; } }
    ]
  },

{
    id:'deep_church', w:6, once:true,
    cond:s => ['伊比利亚','阿戈尔'].includes(s.country) && s.age>=14,
    text:s => '码头上有人在讲道，说海不是敌人，海是归宿。听的人不多，但每个人手里都拿着一枚小小的贝壳。',
    choices:[
      { t:'听下去', r:s => { s.add({know:3,will:2}); if (s.chance(0.3)) { s.add({fame:-2}); return '你听完了，还收了那枚贝壳。回家路上，你一直觉得海在你身后走。'; } return '你听完了，什么也没收，也没留下。'; } },
      { t:'走开', r:s => { s.add({will:2}); return '你绕开了。第二天那个码头被封了，说是防疫。'; } },
      { t:'去审判庭报告', r:s => { s.add({fame:3,know:2}); if (s.chance(0.25)) { s.add({vit:-5}); return '他们带走了讲道的人，也带走了你，问了三天话。'; } return '审判庭来得很慢，但还是来了。你没再看那个码头。'; } }
    ]
  },

{
    id:'ursus_collective', w:6, once:true,
    cond:s => s.country==='乌萨斯' && s.year>=1102 && careerIn(['农人','流民','牧民'])(s) && s.age>=14,
    text:s => '集团军的人来了农庄，说这里窝藏过队伍。他们把粮仓烧了，把水井填了，把能带走的都带走了。',
    choices:[
      { t:'跟着队伍走', r:s => { s.setCareer('整合运动',0); s.flag('reunion'); s.place = (s.year >= 1102 ? '乌卡边境' : '乡下'); s.settlement = 'wild'; s.add({fame:4,will:3,wealth:-2}); return '你把家里最后一口锅背上，跟着队伍往边境走。'; } },
      { t:'留下来，重新种', r:s => { s.add({will:5,vit:-2,wealth:-2}); return '你留下来。第二年春天，你用手刨出第一垄地。'; } },
      { t:'去别的村子讨生活', r:s => { s.exile(); s.add({will:2,wealth:-1}); return '你走了。路过的人家都收留过你，也都没留你太久。'; } }
    ]
  }
  ,

  /* ───────── 童年：集市的货摊 ───────── */
  {
    id:'child_market', w:4, once:true,
    cond:s => s.age>=5 && s.age<=8,
    text:s => '集市上人很多。你松开了大人的手，去看一个摊子上会转的铁片。回头的时候，牵着的那只手不见了。',
    choices:[
      { t:'站在原地等', r:s => { s.add({ will:2, fars:1 }); return '你站在原地，看着人流。很久以后，大人才从人群里挤出来，脸是白的。'; } },
      { t:'自己往回走', r:s => { s.add({ fars:3, vit:-1 }); if (s.chance(0.3)) { s.add({ will:-2 }); return '你走了反方向，越走越陌生。最后是一个卖饼的人把你送回去的。'; } return '你顺着来路走，居然走回去了。大人正在街口喊你的名字。'; } },
      { t:'哭', r:s => { s.add({ fame:1, will:-1 }); return '你哭了。旁边的人把你抱起来，问你家在哪。你说不清，只是指。'; } }
    ]
  },

  /* ───────── 童年：从高处摔下来 ───────── */
  {
    id:'child_fall', w:4, once:true,
    cond:s => s.age>=5 && s.age<=9,
    text:s => '你和别的孩子爬上了草垛。最高的那一层踩下去是空的，你伸手去抓，抓住了一把草。',
    choices:[
      { t:'护住头，顺着滚下去', r:s => { s.add({ vit:-1, fars:2 }); return '你滚到地上，膝盖破了，人没事。别的孩子在上面笑得直不起腰。'; } },
      { t:'死抓着不松手', r:s => { s.add({ vit:1, will:2 }); return '你抓着草垛边缘，一直挂到有人来把你拉上去。手心磨掉一层皮。'; } },
      { t:'喊人', r:s => { s.add({ fame:1, will:1 }); return '你喊了。来了个大人，把你抱下来，顺手把草垛边上那几捆也搬走了。'; } }
    ]
  }
  ,

  /* ───────── 童年：街上有人被带走 ───────── */
  {
    id:'child_escort', w:4, once:true,
    cond:s => s.age>=5 && s.age<=10,
    text:s => '街上有人在推一个人走。那人手上绑着布条，走得很慢。推他的人说：看什么看，回去。',
    choices:[
      { t:'问一句他怎么了', r:s => { s.add({ know:2, will:1 }); s.add({ will:-1 }); return '没人回答你。推人的那个回头看了你一眼，你就没再问。'; } },
      { t:'跟着走一段', r:s => { s.add({ fars:2, know:2 }); return '你跟到街角。他们把人推进一扇门，门后面很黑。'; } },
      { t:'低头走开', r:s => { s.add({ fars:1, will:-1 }); return '你低头走开。那天晚上你听见大人在说「又带走一个」。'; } }
    ]
  },

  /* ───────── 童年：捡到一本书 ───────── */
  {
    id:'child_book', w:4, once:true,
    cond:s => s.age>=7 && s.age<=13,
    text:s => '你在废纸堆里翻到一本没头没尾的书。纸发黄，字认不全，但有一页画着地图。',
    choices:[
      { t:'自己慢慢啃', r:s => { s.add({ know:3, will:1 }); return '你一个字一个字地认。半年后，那本书你能念下来一半。'; } },
      { t:'拿去问识字的人', r:s => { s.add({ know:2, fame:1 }); return '识字的人看了很久，说这书很旧，让你别弄丢。'; } },
      { t:'拿去卖了', r:s => { s.add({ wealth:2 }); return '你卖了几个铜板。买的人翻了两页，摇了摇头。'; } }
    ]
  },

  /* ───────── 童年：街上的孩子 ───────── */
  {
    id:'child_crew', w:4, once:true,
    cond:s => s.age>=9 && s.age<=14 && !careerIn(['军人','整合运动','自救军','深池'])(s),
    text:s => '街上有几个比你大的孩子，喊你过去。他们说有条路能弄到吃的，问你敢不敢。',
    choices:[
      { t:'跟着去', r:s => { s.add({ fars:2, wealth:2, will:-1 }); if (s.chance(0.25)) { s.add({ vit:-2, fame:-1 }); return '你们被逮住了。你挨了两下，东西被收走了。'; } return '你们弄到了半袋干粮。分的时候，老大拿得最多。'; } },
      { t:'不去', r:s => { s.add({ will:2 }); return '你说不去。他们没说什么，以后也不再叫你。'; } },
      { t:'去告一声', r:s => { s.add({ fame:1, will:-1 }); return '你告诉了大人。后来那几个孩子被打了，也没人知道是谁说的。'; } }
    ]
  },

  /* ───────── 少年：被人喜欢 ───────── */
  {
    id:'teen_crush', w:4, once:true,
    cond:s => s.age>=13 && s.age<=17,
    text:s => '有人在你回家的路上等你。他没说几句话，只是把一样东西塞给你，然后转身走了。你打开看，是一枚磨得很亮的扣子。',
    choices:[
      { t:'第二天去找他', r:s => { s.add({ will:2, fame:1 }); if (s.chance(0.4)) { s.add({ will:-2 }); return '你去了。他不在。邻居说他家搬走了，前一天夜里走的。'; } return '你去了。你们在路口站了很久，谁也没说什么。'; } },
      { t:'把扣子收起来', r:s => { s.add({ will:1, know:1 }); return '你把扣子收进衣袋。很多年以后，你还记得那天回去的路。'; } },
      { t:'装作没收到', r:s => { s.add({ fars:2, will:-1 }); return '你把扣子放回原处。第二天，那枚扣子不在了。'; } }
    ]
  },

  /* ───────── 少年：第一份活 ───────── */
  {
    id:'teen_first_job', w:5, once:true,
    cond:s => s.age>=14 && s.age<=17 && !careerIn(['军人','学生','整合运动','自救军','深池','内卫','图林追随者','起义矿工'])(s),
    text:s => '有人介绍你去干活。工钱不高，但要干满一个月；管事的说，先干三天看看，不行就走。',
    choices:[
      { t:'去干', r:s => { s.add({ wealth:2, vit:2, will:1 }); return '你干了三天，被留下了。月底拿到工钱的时候，手有点抖。'; } },
      { t:'先问清楚工钱怎么算', r:s => { s.add({ know:2, wealth:1 }); return '你问得细。管事的人看了你一眼，说：你倒是会算。'; } },
      { t:'不去，再等等', r:s => { s.add({ fars:1, will:-1 }); return '你没去。后来听说那份活干了半个月就停了。'; } }
    ]
  },

  /* ───────── 少年：被盘问 ───────── */
  {
    id:'teen_stopped', w:5, once:true,
    cond:s => s.age>=12 && s.age<=17,
    text:s => '有人在路口拦下你，问你家在哪、家里几口人、昨天这个时候在干什么。他手里拿着册子，笔一直没落。',
    choices:[
      { t:'照实说', r:s => { s.add({ will:1, know:1 }); return '你说完，他在册子上写了一行，挥手让你走。'; } },
      { t:'说了个假名字', r:s => { s.add({ fars:3, will:1 }); if (s.chance(0.3)) { s.add({ fame:-2 }); return '他抬头看了你一眼，说：我记住你了。'; } return '他写下来，没核。你走出两条街才敢喘气。'; } },
      { t:'转身就跑', r:s => { s.add({ vit:2, fars:2, fame:-1 }); if (s.chance(0.2)) { s.add({ vit:-3 }); return '你跑了两条街，被人从后面按倒。'; } return '你跑掉了。那个路口后来再没去过。'; } }
    ]
  }
];
