/* 维多利亚事件：战后与 1099–1100。分片由原来的 events/维多利亚.ts 拆出。 */
import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../cond";

export const VIC_EVENTS_AFTER: EventDef[] = [
{
    id:'vic_after_entry', w:14, once:true, pri:3, month:12, must:1098,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1098 && s.age>=16 && careerIn(['军人','工人','矿工','农人','学者','商人','文官','议员','流民','拾荒',''])(s),
    text:s => '十二月，战争已经结束两个月了。城里的每一面墙都在说自己这几个月经历了什么。议会、商人、退役兵、工人、感染者，各自有一本账要算。',
    choices:[
      { t:'上街去，看看这座城现在是什么样', r:s => { s.add({will:2,fame:1}); s.startCampaign('londinium_after'); return '你出了门。街上的声音变了，炮声换成了锤子和叫卖。'; } },
      { t:'先回家，把门修好', r:s => { s.add({fars:2,will:2,wealth:-1}); return '你回去修门。修到一半，邻居来问你有没有多余的面粉。'; } },
      { t:'去城西的街区看看', r:s => { s.add({fars:3,know:1}); return '你往城西走。那边的房子塌得最多，人也最多。'; } },
    ]
  },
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
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1098 && careerIn(['工人','矿工','农人'])(s),
    text:s => '厂里停工，工人要求把配给多分给重建街区。议会没给答复，亚历山德莉娜议长当街打了带头的人。消息传得很快，也传得很乱。',
    choices:[
      { t:'上街，站在工人这边', r:s => { s.add({fame:3,will:3,vit:-1}); if (s.risk(0.15)) { s.add({vit:-3}); return '你站到人群前。军警来得比想的快，你被按倒了一次。'; } return '你站在人群里。有人喊你的名字，你没应。'; } },
      { t:'去议会递一份请愿', r:s => { s.add({know:3,fame:1}); return '你把请愿递进去。收的人在纸上盖了个章，说：等通知。'; } },
      { t:'回厂里等消息', r:s => { s.add({wealth:1,will:-1}); return '你回厂里。机器没开，工友们坐在门口抽烟。'; } },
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
    id:'student_after_school', w:6, once:true, pri:1, month:12,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.career==='学生' && s.year===1098 && s.age>=12,
    text:s => '学校停了大半年的课。有老师说下学期可能复课，也有人说校舍已经改成了收容点。城西的孩子们在废墟里上课，黑板是从墙上扒下来的。',
    choices:[
      { t:'去帮忙登记复课的名字', r:s => { s.add({know:3,fame:2,will:2}); return '你记了满满两页名字。有些名字后面画了圈，老师说那是不来了的。'; } },
      { t:'去收容点帮忙', r:s => { s.add({fame:2,will:3,vit:-1}); return '你在收容点待了一下午。孩子们不问你从哪来，只问你明天还来不来。'; } },
      { t:'离开伦蒂尼姆，去别的城读书', r:s => { s.place='乡下'; s.add({fars:3,know:2,wealth:-2}); return '你走了。走之前，你把课本留给了邻居家的孩子。'; } },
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
    choices:[
      { t:'去工地找活干', r:s => { s.add({wealth:2,vit:2,will:1}); return '你在工地干了两个月。手上磨出茧，房子也一层层往上长。'; } },
      { t:'去议会当临时文书', r:s => { s.add({know:3,wealth:1,fame:1}); return '你抄了一堆卷宗。抄到关于梅杰女士的那一份时，停了很久。'; } },
      { t:'离开这座城', r:s => { s.place='乡下'; s.add({fars:3,will:2}); return '你走了。走出很远，还能看见城墙上新刷的白灰。'; } },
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
    id:'vic_after_infected', w:7, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.infected && inYears(1099, 1103)(s) && s.age>=16,
    text:s => '新议会的感染者名册开始复查。药物还是不够，名册上的人名却一次比一次长。有人说这是开始，也有人说名单只会让抓人更容易。',
    choices:[
      { t:'去复查，领药', r:s => { s.add({wealth:-2,vit:2,know:1}); return '复查的人问了你很多问题，然后给了你一小盒药和一张凭证。'; } },
      { t:'不复查，自己去买药', r:s => { s.add({wealth:-3,fars:2,will:1}); return '你没去复查。城里的药还是能买到，只要有钱。'; } },
      { t:'去帮别的感染者', r:s => { s.add({fame:3,will:3,vit:-2}); return '你把自己的药分了一半出去。分完，手上空空的。'; } },
    ]
  },
{
    id:'student_after_entry', w:14, once:true, pri:3, month:12, must:1098,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.career==='学生' && s.year===1098 && s.age>=12,
    text:s => '十二月，学校还没有复课。城里的同龄人有的在工地搬东西，有的在收容点帮忙。仗打完了，可日子还是乱的。',
    choices:[
      { t:'去城里看看', r:s => { s.add({will:2,know:1}); s.startCampaign('londinium_after'); return '你出了门。街上的人比战前少，也比战前沉默。'; } },
      { t:'去收容点帮忙', r:s => { s.add({fame:2,will:2,vit:-1}); return '你在收容点待了一下午。孩子们围着你问外面的事。'; } },
      { t:'留在家里念书', r:s => { s.add({know:2,will:1}); return '你把旧课本翻出来。有些页被撕掉了。'; } }
    ]
  },
{
    id:'vic_1099_entry', w:14, once:true, pri:3, month:1, must:1099,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1099 && s.age>=16 && careerIn(['军人','工人','矿工','工匠','农人','学者','商人','文官','议员','流民','拾荒',''])(s),
    text:s => '1099 年，维多利亚废掉君主制后的第一个新年。城里没有烟花，只有清理废墟的声音；新议会开始做事，公爵们的军队还驻在城外。',
    choices:[
      { t:'上街去，看看这一年会怎么开始', r:s => { s.add({will:2,fame:1}); s.startCampaign('londinium_1099'); return '你出了门。街上的声音比去年小，也比去年稳。'; } },
      { t:'先回家，把日子安顿好', r:s => { s.add({fars:2,will:2,wealth:-1}); return '你把家里收拾了一遍。该修的修，该扔的扔。'; } },
      { t:'去城外卖点东西', r:s => { s.add({wealth:2,fars:1}); return '你往城外走。路上的车比去年多了一点。'; } },
    ]
  },
{
    id:'student_1099_entry', w:14, once:true, pri:3, month:1, must:1099,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.career==='学生' && s.year===1099 && s.age>=12,
    text:s => '1099 年，学校还没有完全复课。城里的同龄人有的在工地，有的在收容点，也有的准备去别的城读书。',
    choices:[
      { t:'去城里看看', r:s => { s.add({will:2,know:1}); s.startCampaign('londinium_1099'); return '你出了门。街上的人比战前少，也比战前沉默。'; } },
      { t:'留下来等复课', r:s => { s.add({know:2,will:1}); return '你留了下来。旧课本翻到卷边。'; } },
      { t:'去别的城读书', r:s => { s.place='乡下'; s.add({fars:3,know:2,wealth:-2}); return '你走了。走之前把课本留给了邻居家的孩子。'; } },
    ]
  },
{
    id:'vic_duke_friction_1099', w:7, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1099 && s.age>=18 && (careerIn(['议员','文官'])(s) || ['温德米尔公爵领','威灵顿公爵领','开斯特公爵领','高多汀公爵领'].includes(s.army)),
    text:s => '新议会想推的事情很多，公爵们想保的东西也很多。税、兵、药、感染者登记，每一样都要先谈。城外的军队还没有撤。',
    choices:[
      { t:'站在议会这边', r:s => { s.add({fame:3,will:2,know:1}); return '你把名字签在一边。另一边的人见了你，话就少了。'; } },
      { t:'和公爵们走动', r:s => { s.add({wealth:3,know:2,fame:1}); return '你去了城外的营地。公爵的人说话客气，条件却很清楚。'; } },
      { t:'不站队，只做事', r:s => { s.add({know:3,will:1,fame:-1}); return '你把卷宗一份份理好。谁赢谁输，好像都得有人做这件事。'; } },
    ]
  },
{
    id:'vic_parliament_1099', w:7, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.year===1099 && careerIn(['议员','文官','商人','学者'])(s) && s.age>=18,
    text:s => '新议会的第一次改选在夏天。议案堆了一桌：抚恤、税、感染者药、公爵领的兵。有人说议会太慢，也有人说慢总比没有好。',
    choices:[
      { t:'把议案一份份看完', r:s => { s.add({know:3,will:2}); return '你看到后半夜。药那一份写得最短，也最难。'; } },
      { t:'去和不同的人谈', r:s => { s.add({fame:2,know:2,fars:2}); return '你谈了很多人。每个人都说自己是为了维多利亚。'; } },
      { t:'只在关键的一条上说话', r:s => { s.add({fame:3,will:1,know:1}); return '你只说了药。说完，会场上安静了一会儿。'; } },
    ]
  },
{
    id:'vic_kastrel_sherlock_1100', w:7, once:true, pri:2, month:12,
    cond:s => s.country==='维多利亚' && s.year===1100 && s.age>=16 && (careerIn(['商人','文官'])(s) || s.place==='开斯特' || s.place==='港口城' || s.place==='高多汀'),
    text:s => '开斯特的人从谢拉格回来。领队是哈洛德上校，车队里混着几辆不挂旗的驮兽车。有人说「灰礼帽」也在。庆典前的冲突没有见血，回来的箱子比去时多。',
    choices:[
      { t:'去打听银心湖的事', r:s => { s.add({know:3,fars:2,wealth:1}); return '你打听到几件事：谢拉格的矿、喀兰贸易、还有一条没公开的运输线。'; } },
      { t:'去问哈洛德上校', r:s => { s.add({fars:3,know:2,vit:-1}); return '上校没多说。他只问了你一句：你觉得那些箱子里装的是什么。'; } },
      { t:'留在港口做完这一季的账', r:s => { s.add({wealth:2,know:1}); return '你把账做完了。商队回来的时候，带回来一箱毛皮和几份合同。'; } },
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
      { t:'离开维多利亚', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.country='乌萨斯'; s.district=''; s.place='乌卡边境'; s.settlement='wild'; s.flags.add('exiled'); s.add({wealth:-4,fars:3,will:2}); return '你过了边境。回头时，那边的烟还没有散。'; } }
    ]
  },
  {
    id:'vic_revenge_list', w:6, once:true, pri:2,
    cond:s => s.country==='维多利亚' && inYears(1098, 1100)(s) && s.month>=12 && s.age>=18 && (s.estate==='贵族' || careerIn(['商人','文官','议员'])(s)) && atPlace(['伦蒂尼姆','小丘郡','卡拉顿','纳斯尔纱','乡下','无名小镇'])(s),
    text:s => '夜里有人敲门。门外站着几个人，袖标是橙色的，也有人的角没有藏好。为首的人拿着一张纸，问你：这个名字，你认不认识。',
    choices:[
      { t:'开门，把话说清楚', r:s => { s.add({will:3,fame:1}); if (s.risk(0.4)) { s.die('死在深池的复仇名单上'); return '你开了门。他们听完，没有回答，只把纸折好放回口袋。'; } return '你开了门。他们问完，转身走了；之后没有再出现。'; } },
      { t:'从后门走', r:s => { s.add({fars:3,vit:1}); if (s.risk(0.35)) { s.add({vit:-6,wealth:-3}); return '你从后门出去，巷口还有人。你挨了一下，钱袋被扯走了。'; } return '你从后门出去，绕了两条街。回来时，门还开着，人已经走了。'; } },
      { t:'叫巡夜的人', r:s => { s.add({fame:1,know:1}); if (s.risk(0.25)) { s.add({fame:-2}); return '巡夜的人来了，问了几句，说没有证据。第二天，你的门板上多了一道刻痕。'; } return '巡夜的人来了。门口的人散了，名单的事却传了出去。'; } }
    ]
  },

];
