import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../core/cond";

export const KJ_EVENTS_POLITICS: EventDef[] = [
{
    id:'kjerag_assembly', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='谢拉格' && s.age>=18 && inYears(1096,1096)(s),
    text:s => '会还没开，三族的人已经在廊下站成了两排。希瓦艾什的人袖口是银灰的，摊着谷地的铁路图；布朗陶那边一片棕色，翻着今年的账本；佩尔罗契的人最后到，披风白得发冷，把斧头靠在柱子上。谁也没有先进讲经堂。',
    choices:[
      { t:'站在希瓦艾什那边', req:s => s.stats.fame>=12, reqText:'没人认得你，你站过去也没人接话。', r:s => { s.add({fame:2,wealth:1,will:-1}); return '你站了一整天。散会时，有人拍了拍你的肩，说：懂事的年轻人不多。'; } },
      { t:'站在布朗陶那边', r:s => { s.add({fame:1,will:2,know:1}); return '你站在了少数那边。回去的路上，没有人跟你说话。'; } },
      { t:'不站，去给两边倒茶', r:s => { s.add({fame:1,know:2,will:2}); return '你端了一下午的茶。两边说的话，你全听见了。'; } }
    ]
  },


{
    id:'kjerag_mazhu', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='谢拉格' && s.age>=15,
    text:s => '蔓珠院派人来收今年的供奉。来的人说这是圣山的规矩，不收，山会不高兴；今年的册子上还多了一笔临时加征，说是大典要修殿。',
    choices:[
      { t:'交了', cost:3, r:s => { s.add({wealth:-3,will:1}); return '你交了。收供奉的人在册子上画了个圈，说你家今年算是虔诚。'; } },
      { t:'问今年为什么多收三成', r:s => { s.add({know:2,will:2}); if (s.chance(0.3)) { s.add({fame:-2}); return '问话的人把册子合上，说：那就按去年的数，多的算你欠着。'; } return '他愣了一下，说：上面要修殿。'; } },
      { t:'把供奉藏进山里', r:s => { s.add({fars:2,wealth:1}); if (s.chance(0.25)) { s.flag('wanted'); return '雪化之后，藏供奉的地方被人发现了。蔓珠院的人第二次来，带了三个人。'; } return '你把供奉藏进了山洞。那个冬天，蔓珠院没再来。'; } }
    ]
  },


{
    id:'kjerag_festival', w:5, once:true, month:12, settlement:['town','wild'],
    cond:s => s.country==='谢拉格' && s.age>=12,
    text:s => '一年一度的大典。三族的人都上山，蔓珠院的人在最前面；山下的集市从早上开到夜里，卖热茶的、卖皮货的、看热闹的，都挤在一条雪路上。老人说，这一天上山的人，山都记着。',
    choices:[
      { t:'跟着上山', r:s => { s.add({will:2,fame:1,vit:-1}); return '你跟着走了两天。山顶的风把人的话都吹散了。'; } },
      { t:'留在村里看家', r:s => { s.add({wealth:1,know:1}); return '你留下了。整座村子空了一天，安静得不太习惯。'; } },
      { t:'去帮人背东西', cost:2, r:s => { s.add({vit:2,fame:2,wealth:-2}); return '你替年纪大的人背了半程。到了山上，他们把最好的位置让给你。'; } },
      { t:'去山下集市看热闹', r:s => { s.add({wealth:1,know:2,fars:1}); return '你在集市上转了一圈。有人在卖外来的铁器，有人把咸乳茶装在皮囊里卖；你第一次觉得，大典不只是山上的事。'; } }
    ]
  }
,

{
  id:'kjerag_assembly_entry', w:20, once:true, pri:5, must:1097, month:12,
  cond:s => s.country==='谢拉格' && s.age>=16,
  text:s => {
    const f = s.family || '';
    const who = f === '山民' ? '山里的猎户也来了几个，站在最外圈。' : f ? `${f}家的车队插着自家的旗子。` : '你不姓三家的姓，站在人群里，谁也不多看你一眼。';
    return `十二月的大典到了。三族、蔓珠院、喀兰贸易，还有从山口进来的外人，全都聚在圣山脚下。${who}有人说这是千年未有的大典，也有人说这是千年未有的麻烦。`;
  },
  choices:[
    { t:'去圣山，看看会发生什么', r:s => { s.flag('kj_assembly_origin=' + s.place); s.startCampaign('kjerag_assembly'); s.add({will:2}); return '你收好行囊，往圣山脚下的站台走。雪比往年深，路上的人比往年多。'; } },
    { t:'留在村里看家', r:s => { s.flag('skipped_assembly'); s.add({will:1,fars:1}); return '你留下了。大典的钟声从山上滚下来，全村都听见了。'; } },
    { t:'跟着喀兰贸易的车队上去', r:s => { s.flag('kj_assembly_origin=' + s.place); s.startCampaign('kjerag_assembly'); s.add({know:2,fame:1}); return '你坐上货车的后斗。车队先往圣山脚下的站台开，再换乘上山。一路上没人说话。'; } }
  ]
},
{
    id:'kjerag_conflict_grain_1093', w:7, once:true,
    cond:s => s.country==='谢拉格' && inYears(1092,1096)(s) && s.age>=16 && atPlace(['图里卡姆','布朗陶货栈','科林斯镇','圣山','蔓珠院'])(s),
    text:s => '今年的粮车比往年少。三族的账房都在图里卡姆等雪化，蔓珠院的人却先把仓门关了。管事把一张分粮单推给你：按旧例分，山民最后；按人数分，三家都不同意。你签哪一版，冬天就按哪一版过。',
    choices:[
      { t:'按旧例分，先保三族', r:s => { s.add({know:2,wealth:1,fame:-1}); return '你按旧例签了。山民的车队在仓外等到天黑，最后只拉走半车粮。'; } },
      { t:'按人数分，先保山民和工人', r:s => { s.add({will:3,fame:2,wealth:-1}); if (s.chance(0.25)) { s.add({fame:-2}); return '你按人数分了。三族的账房当场没有发作，但第二天，你的名字被记在另一本册子上。'; } return '你按人数分了。山民的车队第一次在天黑前出了城。'; } },
      { t:'把单子退回蔓珠院，让他们定', r:s => { s.add({know:3,fars:1}); return '你把单子送进蔓珠院。三天后，仓门开了，分粮单上多了一行小字：先给没有存粮的人。'; } }
    ]
  },
  {
    id:'kjerag_conflict_path_1094', w:7, once:true,
    cond:s => s.country==='谢拉格' && inYears(1093,1096)(s) && s.age>=16 && atPlace(['山区','雪线猎村','猎场','佩尔罗契山麓','布朗陶林地','乡下','无名村庄'])(s),
    text:s => '三族要修一条新路，路线从圣山猎道旁边穿过。猎户说，路一修，雪兽就换道；修士说，猎道是旧誓的一部分；工头说，不修路，山里的皮子和药就运不出来。你被叫去带路，三条路都摆在雪地上。',
    choices:[
      { t:'带他们走旧猎道', r:s => { s.add({will:3,fars:2,fame:1}); return '你带他们走了旧猎道。路修得慢，猎户没有搬，雪兽也没有换道。'; } },
      { t:'带他们走新线，绕开圣地', r:s => { s.add({know:3,wealth:2,fame:-1}); return '你带他们绕开了圣地。工头多花了钱，修士没有说什么，只在岔口立了一块没有字的石头。'; } },
      { t:'不接这趟，让三族自己吵', r:s => { s.add({will:2,fars:2,fame:-1}); return '你没有接。那年冬天，新路没有修成，旧猎道上却多了几道车辙。'; } }
    ]
  },
  {
    id:'kjerag_conflict_oath_1095', w:6, once:true,
    cond:s => s.country==='谢拉格' && inYears(1094,1096)(s) && s.age>=16 && ['希瓦艾什','佩尔罗契','布朗陶'].includes(s.family || '') && atPlace(['图里卡姆','希瓦艾什领地','佩尔罗契领地','布朗陶领地','布朗陶货栈','科林斯镇'])(s),
    text:s => '三族议会前，家里让你在一份族内推荐名单上署名，支持一位族老进议会旁听。名单不厚，前面已经签满了名字；轮到你时，管事把笔递过来，说署了名，族里就当你站在这位族老这边；不签，旁听名额就换人。你看见窗外，另一家的车队正往圣山去。',
    choices:[
      { t:'署名，支持这位族老', r:s => { s.add({know:2,fame:2,will:-1}); return '你署了名。旁听席上，你第一次听见三族怎么分一条路、一座矿和一场雪。'; } },
      { t:'不署名，留在自家做事', r:s => { s.add({will:4,fame:1}); return '你没有署名。管事把名单合上，没有为难你；但议会旁听的名额换了人。'; } },
      { t:'把名单上的名字记下来，交给蔓珠院', r:s => { s.add({fars:3,know:2,will:1}); if (s.chance(0.3)) { s.add({fame:-2}); return '你把名单抄了一份。蔓珠院收下了，但议会的门从此对你关着。'; } return '你把名字记在心里，没有交出去。散会后，你发现自己记住了每一个签名。'; } }
    ]
  }
];
