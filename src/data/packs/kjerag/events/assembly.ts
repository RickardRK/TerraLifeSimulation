import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../cond";

/* 谢拉格·assembly */
export const KJ_EVENTS_ASSEMBLY: EventDef[] = [

{
    id:'kjerag_assembly', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='谢拉格' && s.age>=18 && s.year<1097,
    text:s => '会还没开，三族的人已经在廊下站成了两排。希瓦艾什的人摊着谷地的铁路图，布朗陶的人翻今年的账本，佩尔罗契的人最后到，把斧头靠在柱子上。谁也没有先进讲经堂。',
    choices:[
      { t:'站在希瓦艾什那边', r:s => { s.add({fame:2,wealth:1,will:-1}); return '你站了一整天。散会时，有人拍了拍你的肩，说：懂事的年轻人不多。'; } },
      { t:'站在布朗陶那边', r:s => { s.add({fame:1,will:2,know:1}); return '你站在了少数那边。回去的路上，没有人跟你说话。'; } },
      { t:'不站，去给两边倒茶', r:s => { s.add({fame:1,know:2,will:2}); return '你端了一下午的茶。两边说的话，你全听见了。'; } }
    ]
  },


{
    id:'kjerag_mazhu', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='谢拉格' && s.age>=15,
    text:s => '蔓珠院派人来收今年的供奉。来的人说这是圣山的规矩，不收，山会不高兴。',
    choices:[
      { t:'交了', r:s => { s.add({wealth:-2,will:1}); return '你交了。收供奉的人在册子上画了个圈，说你家今年算是虔诚。'; } },
      { t:'问今年为什么多收三成', r:s => { s.add({know:2,will:2}); if (s.chance(0.3)) { s.add({fame:-2}); return '问话的人把册子合上，说：那就按去年的数，多的算你欠着。'; } return '他愣了一下，说：上面要修殿。'; } },
      { t:'把供奉藏进山里', r:s => { s.add({fars:2,wealth:1}); if (s.chance(0.25)) { s.flag('wanted'); return '雪化之后，藏供奉的地方被人发现了。蔓珠院的人第二次来，带了三个人。'; } return '你把供奉藏进了山洞。那个冬天，蔓珠院没再来。'; } }
    ]
  },


{
    id:'kjerag_festival', w:5, once:true, month:12, settlement:['town','wild'],
    cond:s => s.country==='谢拉格' && s.age>=12,
    text:s => '一年一度的大典。三族的人都上山，蔓珠院的人在最前面。老人说，这一天上山的人，山都记着。',
    choices:[
      { t:'跟着上山', r:s => { s.add({will:2,fame:1,vit:-1}); return '你跟着走了两天。山顶的风把人的话都吹散了。'; } },
      { t:'留在村里看家', r:s => { s.add({wealth:1,know:1}); return '你留下了。整座村子空了一天，安静得不太习惯。'; } },
      { t:'去帮人背东西', r:s => { s.add({vit:2,fame:2,wealth:-1}); return '你替年纪大的人背了半程。到了山上，他们把最好的位置让给你。'; } }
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
    { t:'去圣山，看看会发生什么', r:s => { s.flag('kj_assembly_origin=' + s.place); s.startCampaign('kjerag_assembly'); s.add({will:2}); return '你收好行囊，往图里卡姆的站台走。雪比往年深，路上的人比往年多。'; } },
    { t:'留在村里看家', r:s => { s.flag('skipped_assembly'); s.add({will:1,fars:1}); return '你留下了。大典的钟声从山上滚下来，全村都听见了。'; } },
    { t:'跟着喀兰贸易的车队上去', r:s => { s.flag('kj_assembly_origin=' + s.place); s.startCampaign('kjerag_assembly'); s.add({know:2,fame:1}); return '你坐上货车的后斗。车队先往图里卡姆站台开，再换乘上山。一路上没人说话。'; } }
  ]
}

];
