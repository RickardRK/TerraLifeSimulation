import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../core/cond";

export const VIC_EVENTS_AFTERMATH: EventDef[] = [
{
    id:'vic_after_mae', w:7, once:true, pri:2, month:12,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1098 && s.age>=16,
    text:s => '十二月八日，广播里说临时公共卫生行政官梅杰女士去世了，死于矿石病急性发作。同一天，哥伦比亚赤心医疗的埃利西奥到了伦蒂尼姆，说是来谈药物合作。',
    choices:[
      { t:'去临时物资办公室看看', r:s => { s.add({know:2,will:1}); return '办公室门口排着长队。窗口说，梅杰女士的档案要重新归档。'; } },
      { t:'把广播听完', r:s => { s.add({know:2,fars:1}); return '广播里念了她最后一项日程：去诺曼底公爵领谈药物采买。'; } },
      { t:'去药房排队', r:s => { s.add({vit:-1,wealth:-2}); return '药房说今天没有抑制剂。你排到天黑，只买到一点止咳的药。'; } },
    ]
  },
{
    id:'vic_after_medicine', w:8, once:true, pri:2, month:12,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1098 && s.age>=16,
    text:s => '疗养院挤满了人，抑制剂还是不够。有人说赤心医疗带来了一批药，也有人说那批药只够登记在册的人。黑市的价钱一天翻一倍。',
    choices:[
      { t:'排队等药', r:s => { s.add({vit:-1,will:1}); if (s.chance(0.3)) { s.add({vit:2}); return '你领到了一小盒抑制剂。'; } return '你排了一天，只领到半张凭证。'; } },
      { t:'去黑市买', r:s => { s.add({wealth:-4,know:1,will:-1}); if (s.risk(0.15)) { s.add({vit:-2}); return '你买到药，回来路上被人跟了一段。'; } return '黑市的人没多问，收了钱就给了你一个小盒子。'; } },
      { t:'去诺伯特区的收容点帮忙', r:s => { s.add({fame:2,will:2,vit:-2}); s.expose(5); return '收容点里连坐的地方都没有。你帮着登记了一下午名字。'; } },
    ]
  },


{
    id:'vic_after_crown', w:7, once:true, pri:2, month:12,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1098 && s.age>=16,
    text:s => '王冠在演说的时候被人拿走了。议会通缉了铣痕，也抓了人。十二月二十六日，被指偷走王冠的黛安被判了死刑。街上有人说她是叛徒，也有人说她只是被推出来的。',
    choices:[
      { t:'去旁听判决', r:s => { s.add({know:3,will:1}); return '你站在门外。里面念判决的声音很平，念完，外面安静了一会儿。'; } },
      { t:'在人群里说一句', r:s => { s.add({will:2,fame:1,know:1}); if (s.risk(0.1)) { s.add({fame:-2}); return '你说完，有人回头看你。你没再说什么。'; } return '你说了几句。有人点头，有人走开。'; } },
      { t:'回家，不掺和', r:s => { s.add({fars:2,will:1}); return '你回家了。那天晚上，城里的灯亮到很晚。'; } },
    ]
  },

{
    id:'vic_after_glasgow', w:6, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && inYears(1099, 1103)(s) && s.age>=16,
    text:s => '格拉斯哥帮回到了诺伯特区。街口的墙上多了新的记号，旧的名字被人用炭笔描了一遍。城里的日子还在过，废墟清了一半，药还是紧。',
    choices:[
      { t:'去诺伯特区看看', r:s => { s.add({fars:3,know:2}); return '你去了。街口有人在分面包，也有人在墙上写字。'; } },
      { t:'去问格拉斯哥帮还收不收人', r:s => { s.add({fame:2,will:2,vit:-1}); return '门口的人看了你一眼，说：我们不是招人，是做事。'; } },
      { t:'留在自己那一片过日子', r:s => { s.add({will:2,wealth:1}); return '你留在自己那一片。日子慢，但还过得下去。'; } },
    ]
  },
{
    id:'vic_after_rebuild', w:8, once:true, pri:1, month:12,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1099 && s.month===12 && s.age>=16,
    text:s => '伦蒂尼姆开始清理废墟。新议会的办公地设在西涅塞德大堂，招工的牌子挂满了半条街。配给还在，药还是紧，但街上的人开始谈明年的事了。',
    choices: s => {
      const out = [
        { t:'去工地找活干', r: (st: any) => { st.add({wealth:2,vit:2,will:1}); return '你在工地干了两个月。手上磨出茧，房子也一层层往上长。'; } },
        { t:'去议会当临时文书', r: (st: any) => { st.add({know:3,wealth:1,fame:1}); return '你抄了一堆卷宗。抄到关于梅杰女士的那一份时，停了很久。'; } },
        { t:'离开这座城', r: (st: any) => { st.place='乡下'; st.add({fars:3,will:2}); return '你走了。走出很远，还能看见城墙上新刷的白灰。'; } }
      ];
      if (['工人'].includes(s.career)) out.unshift({ t:'回厂里看看，工友们还在不在', r: (st: any) => { st.flag('vic_postwar_worker'); st.add({fame:2,will:2,wealth:1}); return '你回了厂。机器只开了一半，留下的人看见你，先问的是伤，不是工钱。'; } });
      if (['农人'].includes(s.career)) out.unshift({ t:'回乡下去，把地重新翻一遍', r: (st: any) => { st.flag('vic_postwar_farmer'); st.migrateTo('维多利亚','乡下','wild','战后回乡'); st.add({will:2,vit:2}); return '你回了乡下。地荒了一年，犁下去的时候，土比记忆里硬。'; } });
      if (['学者'].includes(s.career)) out.unshift({ t:'回学院，把停掉的课接上', r: (st: any) => { st.flag('vic_postwar_scholar'); st.add({know:3,fame:2}); return '你回了学院。教室的窗还没装好，你就在风里讲完了第一节课。'; } });
      if (['商人'].includes(s.career)) out.unshift({ t:'去港口看看商路通没通', r: (st: any) => { st.flag('vic_postwar_merchant'); st.add({wealth:2,know:2,fars:1}); return '你去了港口。船不多，码头的人还在，账本却换成了新的。'; } });
      if (['议员','文官'].includes(s.career)) out.unshift({ t:'回议会，把这年的账对完', r: (st: any) => { st.flag('vic_postwar_office'); st.add({know:2,fame:2,will:1}); return '你回了议会。桌上堆着战前的卷宗，和战后的名单。'; } });
      if (['军人'].includes(s.career)) out.unshift({ t:'去退伍登记处，把军装交回去', r: (st: any) => { st.flag('vic_postwar_veteran'); st.leaveCareer(); st.leaveToRefugee(); st.add({will:3,fame:1,wealth:-1}); return '你把军装交了回去。登记的人问你要不要留个名字，你说不用。'; } });
      return out;
    }
  },

{
    id:'vic_after_infected', w:7, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.infected && inYears(1099, 1101)(s) && s.age>=16,
    text:s => '新议会的感染者名册开始复查。药物还是不够，名册上的人名却一次比一次长。有人说这是开始，也有人说名单只会让抓人更容易。',
    choices:[
      { t:'去复查，领药', r:s => { s.add({wealth:-2,vit:2,know:1}); return '复查的人问了你很多问题，然后给了你一小盒药和一张凭证。'; } },
      { t:'不复查，自己去买药', r:s => { s.add({wealth:-3,fars:2,will:1}); return '你没去复查。城里的药还是能买到，只要有钱。'; } },
      { t:'去帮别的感染者', r:s => { s.add({fame:3,will:3,vit:-2}); return '你把自己的药分了一半出去。分完，手上空空的。'; } },
    ]
  },







  /* ───────── 1098–1099 战后清算：贵族 / 深池与萨卡兹的复仇 ───────── */
  {
    id:'vic_noble_purge', w:7, once:true, pri:2,
    cond:s => s.country==='维多利亚' && inYears(1098, 1099)(s) && s.month>=12 && s.age>=20 && s.estate==='贵族',
    text:s => '战争结束后，议会开始清算旧公爵的账。你家在名单上：一笔军费、一份请柬、一个没有回来的名字。',
    choices:[
      { t:'交出领地，换一个位置', roles:['noble'], r:s => { s.estate='平民'; s.add({wealth:-4,fame:1,will:2}); return '你把领地交了出去。议会给了你一个顾问的空名，没有俸禄。'; } },
      { t:'投靠新议会', r:s => { s.add({wealth:-2,fame:2,will:-1}); if (s.risk(0.3)) { s.die('被旧公爵的残党刺杀'); return '你投了。几天后，你在回家的路上被人从背后叫住。'; } return '你投了。新议会收下了你的名字，也记住了你以前站在哪一边。'; } },
      { t:'买通名单上的人', r:s => { s.add({wealth:-5,fars:2}); if (s.risk(0.35)) { s.add({fame:-3}); return '钱送出去了，名单却没有改。来的人比原计划早了一天。'; } return '钱送出去了。名单上你的名字被挪到了最后，最后也没人再提。'; } },
      { t:'离开维多利亚', r:s => { s.leaveToRefugee(); s.migrateTo('乌萨斯','乌卡边境','wild','离开维多利亚'); s.flags.add('exiled'); s.add({wealth:-4,fars:3,will:2}); return '你过了边境。回头时，那边的烟还没有散。'; } }
    ]
  },
  

{
    id:'vic_selfsave_after_veterans', w:8, once:true, pri:2, month:1,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1099 && s.month===1 && (careerIn(['军人','自救军'])(s) || s.has('selfsave_member')),
    text:s => '亚历山德莉娜议长在酒馆里见了典范军的退役兵，拒绝了他们恢复建制的请求，但答应番号永久保留。有人拍了桌子，也有人只是坐着。同一天，她与替停工工厂请愿的工厂主马修争执，一拳打在他鼻梁上。',
    choices:[
      { t:'去酒馆听', r:s => { s.add({know:2,fars:2,will:1}); return '你站在门口。里面的人说：番号保住了，死的人也算有个交代。'; } },
      { t:'递一份名册过去', r:s => { s.add({fame:2,know:1,will:2}); return '你把记得的名字写下来递过去。接的人看了很久，说了声谢谢。'; } },
      { t:'不去', r:s => { s.add({will:1,fars:1}); return '你没去。酒馆的方向亮到很晚。'; } },
    ]
  },
{
    id:'vic_after_entry', w:14, once:true, pri:3, month:12, must:1098,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1098 && s.age>=16 && careerIn(['军人','工人','农人','学者','商人','文官','议员','流民','拾荒'])(s),
    text:s => '十二月，战争已经结束两个月了。城里的每一面墙都在说自己这几个月经历了什么。议会、商人、退役兵、工人、感染者，各自有一本账要算。',
    choices:[
      { t:'上街去，看看这座城现在是什么样', r:s => { s.add({will:2,fame:1}); s.startCampaign('londinium_after'); return '你出了门。街上的声音变了，炮声换成了锤子和叫卖。'; } },
      { t:'先回家，把门修好', r:s => { s.add({fars:2,will:2,wealth:-1}); return '你回去修门。修到一半，邻居来问你有没有多余的面粉。'; } },
            { t:'去城西的街区看看', r:s => { s.add({fars:3,know:1}); return '你往城西走。那边的房子塌得最多，人也最多。'; } },
      { t:'去城西找费斯特的人', when:s => !s.has('joint_selfsave') && !['军人','内卫','自救军'].includes(s.career), r:s => { s.flag('joint_selfsave'); s.add({fars:2,know:1}); return '你找到一处没有招牌的院子。里面的人问：名字，还是只做外围？'; } },
      { t:'去西涅塞德大堂开会', when:s => careerIn(['议员','文官'])(s), r:s => { s.startCampaign('parliament_vote'); s.add({will:2}); return '你往大堂走。门口已经站满了人，警察在维持秩序。'; } },
    ]
  },
{
    id:'vic_after_manhunt', w:7, once:true, pri:2, month:12,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1098 && careerIn(['议员','文官','商人','军人','流民','佣兵'])(s),
    text:s => '通缉令上多了一个名字：铣痕。有人说她偷了王冠，有人说她只是替人做事。议会厅里在查王冠的事，街上的人更关心药和配给。',
    choices:[
      { t:'去议会厅外等消息', r:s => { s.add({know:2,fars:2}); return '厅外的长椅上坐着人。有人低声说：黛安怕是要被推出来顶罪。'; } },
      { t:'把知道的线索交上去', r:s => { s.add({wealth:2,fame:-2,will:-1}); return '你把线索交了上去。当天晚上，城西的几条巷子被清了一遍。'; } },
      { t:'装作什么都不知道', r:s => { s.add({will:1,fars:2}); return '你把通缉令看了一遍，然后走开了。'; } },
    ]
  },
{
    id:'vic_after_strike', w:7, once:true, pri:2, month:12,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1098 && careerIn(['工人','农人'])(s),
    text:s => '厂里停工，工人要求把配给多分给重建街区。议会没给答复，亚历山德莉娜议长当街打了带头的人。消息传得很快，也传得很乱。',
    choices:[
      { t:'上街，站在工人这边', r:s => { s.add({fame:3,will:3,vit:-1}); if (s.risk(0.15)) { s.add({vit:-3}); return '你站到人群前。军警来得比想的快，你被按倒了一次。'; } return '你站在人群里。有人喊你的名字，你没应。'; } },
      { t:'去议会递一份请愿', r:s => { s.add({know:3,fame:1}); return '你把请愿递进去。收的人在纸上盖了个章，说：等通知。'; } },
      { t:'回厂里等消息', r:s => { s.add({wealth:1,will:-1}); return '你回厂里。机器没开，工友们坐在门口抽烟。'; } },
    ]
  },
{
    id:'vic_after_parliament', w:7, once:true, pri:1,
    cond:s => s.country==='维多利亚' && inYears(1099, 1103)(s) && careerIn(['议员','文官','商人','学者'])(s),
    text:s => '新议会把办公地设在西涅塞德大堂，公爵们的军队还驻在城外。王冠的事、番号的事、感染者的事，一桩桩压在桌上。没有人再提国王了。',
    choices:[
      { t:'站在议长这边', r:s => { s.add({fame:3,will:2,know:1}); return '你把名字签在一边。另一边的人见了你，话就少了。'; } },
      { t:'和公爵们走动', when:s => careerIn(['议员','文官'])(s), r:s => { s.add({wealth:3,know:2,fame:1}); return '你去了城外的营地。公爵的人说话客气，条件却很清楚。'; } },
      { t:'不站队，只做事', r:s => { s.add({know:3,will:1,fame:-1}); return '你把卷宗一份份理好。谁赢谁输，好像都得有人做这件事。'; } },
    ]
  },
{
    id:'vic_1099_entry', w:14, once:true, pri:3, month:1, must:1099,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1099 && s.age>=16 && careerIn(['军人','工人','工匠','农人','学者','商人','文官','议员','流民','拾荒'])(s),
    text:s => '1099 年，维多利亚王位空悬后的第二十七年，也是正式废除君主制后的第一个新年。城里没有烟花，只有清理废墟的声音；新议会开始做事，公爵们的军队还驻在城外。',
    choices:[
      { t:'上街去，看看这一年会怎么开始', r:s => { s.add({will:2,fame:1}); s.startCampaign('londinium_1099'); return '你出了门。街上的声音比去年小，也比去年稳。'; } },
      { t:'先回家，把日子安顿好', r:s => { s.add({fars:2,will:2,wealth:-1}); return '你把家里收拾了一遍。该修的修，该扔的扔。'; } },
      { t:'去城外卖点东西', r:s => { s.add({wealth:2,fars:1}); return '你往城外走。路上的车比去年多了一点。'; } },
    ]
  }
];
