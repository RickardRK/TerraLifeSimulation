import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../core/cond";
import { makeMigrationEvent } from "../../../world/migrationEvent";

export const VIC_EVENTS_DAILY: EventDef[] = [
{
    id:'londinium_1098', w:8, once:true,
    cond:s => s.country==='维多利亚' && s.year===1098 && s.month>=7 && s.month<=10 && s.age>=14,
    text:s => '伦蒂尼姆那边打起来了。先是几路公爵的军队围了过来，后来是城里自己人打自己人。面粉涨了三倍，报上每天都有新的说法。',
    choices:[
      { t:'去当兵', roles:['civilian','student','noble','infected','retired'], when:s => !s.has('retired') && !careerIn(['军人','内卫','干员'])(s) && s.age>=16, r:s => { s.setCareer('军人',0); s.place='伦蒂尼姆'; s.settlement='town'; s.add({vit:3,fame:2}); if (s.month===7 && !s.has('fought_'+s.year)) s.startCampaign('londinium_joint'); if (s.month>7) { s.add({will:2}); return '你赶到时，城里的仗已经打到最后了。你补进守城队，没赶上最初那几场。'; } if (s.chance(0.3)) { s.add({vit:-8}); return '你上了前线，也活了下来。耳朵里那声闷响，跟了你很多年。'; } return '你守了四个月的城墙。城没破，你也没破。'; } },
      { t:'跟着厂里的人去要面粉', r:s => { s.add({fame:3,will:2,wealth:-2}); if (s.chance(0.25)) { s.add({vit:-5}); return '队伍被冲散了。你带着一袋面粉跑回家，手指被踩断了一根。'; } return '你们要到了。分面粉的时候，谁也没多拿。'; } },
      { t:'关门，谁也不见', r:s => { s.add({will:2,wealth:-2}); return '你们把门钉死，把窗户糊上。外面的事，就当没听见。'; } }
    ]
  },

{
    id:'victoria_quarantine', w:8, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.infected && s.age>=16 && !careerIn(['军人','内卫','干员'])(s),
    text:s => '区里的巡警带着名册来了。名单上有你；按律，感染者要进隔离区。他没有看你，只把那一页折了起来。',
    choices:[
      { t:'自己走进去', r:s => { s.flag('quarantined'); s.add({will:3,wealth:-2}); return '你进了隔离区。门在身后关上，墙上刷着「请勿外出」。至少那位邻居没事。'; } },
      { t:'求他宽限几天', r:s => { s.add({fame:2,will:1}); if (s.chance(0.3)) { s.add({fame:-3,vit:-3}); return '他把你的话记了下来，也记下了你的住址。第二天，车还是来了。'; } return '他犹豫了很久，最后把那一页往后压了压。'; } },
      { t:'连夜搬走', r:s => { s.exile(); s.add({will:2,wealth:-3,fame:-1}); return '你收拾了一个包袱就走。房子留在那儿，名单也留在那儿。'; } }
    ]
  },

{
    id:'victoria_steamknight', careerEntry:true, w:6, once:true, settlement:['town'],
    cond:s => s.country==='维多利亚' && s.age>=18 && s.stats.vit>=52,
    text:s => '征集处把几副旧甲胄搬到了广场上。管事的人说：这不是骑士团，是守城队；愿意试的，穿上走一趟。',
    choices:[
      { t:'去试', r:s => { s.add({vit:2,will:3,fame:2}); if (s.chance(0.35)) { s.setCareer('军人',1); return '你穿上了那副甲。走完全程的时候，膝盖在抖，但你没倒。'; } return '你走了半程就撑不住了。甲胄被卸下来的时候，里面全是汗。'; } },
      { t:'不去，只在边上看', r:s => { s.add({know:2}); return '你看了三天。后来听说，这些甲胄的主人已经换过好几批了。'; } },
      { t:'问他们，这套甲到底为谁而穿', r:s => { s.add({know:3,will:2}); if (s.chance(0.3)) { s.add({fame:-2}); return '问话的人看了你很久，说：这种问题，别在这里问。'; } return '他沉默了一会儿，说：为城里还活着的人。'; } }
    ]
  },



makeMigrationEvent({
    id: 'victoria_move',
    country: '维多利亚',
    cooldownYears: 3,
    excludeAfter: { '纳斯尔纱': 1099, '威灵顿·某座移动城市': 1099 },
    abroads: [
      { country: '乌萨斯', place: '乌卡边境', settlement: 'wild', label: '乌萨斯',
        text: '你辗转走了很久，到了乌卡边境。回头的时候，风把来路盖住了。' },
      { country: '卡西米尔', place: '卡瓦莱利亚基', settlement: 'town', label: '卡西米尔',
        text: '你换了两次车，进了大骑士领。竞技场的灯彻夜亮着，街上到处是骑士海报。' }
    ]
  }),
{
    id:'vic_harbor_smuggle', w:6, once:true,
    cond:s => s.country==='维多利亚' && (s.place.startsWith('开斯特') || s.place==='港口城') && s.age>=16,
    text:s => '货场上有人问你：跟一趟车，帮带两个箱子，不上单子。给的钱够干半年。箱子很沉，抬的时候里面有东西在响。',
    choices:[
      { t:'接这趟活', r:s => { s.add({wealth:5,fars:2}); if (s.chance(0.3)) { s.flag('wanted'); s.add({fame:-3,wealth:-4}); return '箱子在关卡被查了。你跑掉了，钱没了，名字上了册子。'; } return '箱子送到了。对方数钱的时候，多给了一张。'; } },
      { t:'问一句是什么货', r:s => { s.add({know:2,fars:2}); if (s.chance(0.5)) { s.add({wealth:3}); return '对方说是「药」。你看了看箱子，没再问。'; } s.add({fame:1}); return '对方把箱子收回去，说算了，找别人。'; } },
      { t:'去报告货场管事', r:s => { s.add({wealth:3,fame:-2}); s.flag('informer'); return '管事的人记了你的名字，说以后有这种事还来找你。'; } }
    ]
  },

{
    id:'vic_move', lifecycle:{ maxAge: 23, to: [1099, 12] }, w:6, once:true,
    cond:s => s.country==='维多利亚' && s.age>=16 && s.age<=23 && s.year<=1099 && s.place!=='伦蒂尼姆' && !careerIn(['军人','学生','整合运动','自救军','深池','图林追随者','起义矿工','内卫','游击队员','干员','文官','议员','骑士','卫士','藩士','王庭侍从','公证人'])(s),
    text:s => '有几条路摆在面前：首都那边招工，工钱高，住的地方挤；港口城的商行缺人，跟车辛苦；卡拉顿的厂子在扩；也有人说，不如去乡下，种地或是打零工。',
    choices:[
      { t:'去伦蒂尼姆', r:s => { s.place='伦蒂尼姆'; s.lastMoveYear=s.year; s.add({wealth:1,know:2,fars:1}); s.flag('to_capital'); return '你搬进了首都的出租屋。房东说这间朝北，便宜；你住进去才知道为什么便宜。'; } , when:s => s.place!=='伦蒂尼姆' },
      { t:'去港口城', r:s => { s.place='港口城'; s.lastMoveYear=s.year; s.add({wealth:2,fame:1}); return '港口城一天到晚都在卸货。你找到一份记数的活，工钱按天结。'; } , when:s => s.place!=='港口城' },
      { t:'去卡拉顿的厂里', r:s => { s.place='卡拉顿'; s.lastMoveYear=s.year; s.add({vit:1,wealth:1}); return '你去了卡拉顿。厂里招人不问来历，只问能不能站满一个班。'; } , when:s => s.place!=='卡拉顿' },
      { t:'去乡下', r:s => { s.place='温德米尔·乡下'; s.lastMoveYear=s.year; s.add({vit:1,will:1,fars:1}); return '你回了乡下。地不多，活不少，天黑得比城里早。'; } , when:s => s.place!=='乡下' },
      { t:'留在原地', r:s => { s.add({will:1,know:1}); return '你留下了。有人走了，有人没走，日子照旧。'; } }
    ]
  },
{
    id:'vic_glasgow_join', w:7, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1094 && s.age>=15 && !careerIn(['军人','内卫','干员'])(s),
    text:s => '巷口堵着几个萨卡兹。一个短发的女人挡在中间，说：这条街是我们格拉斯哥帮的地界。她身后还有几个人，手里拿的不是正经兵器。',
    choices:[
      { t:'抄起旁边的家伙上去帮一手', r:s => { s.add({vit:2,will:3,fame:2}); s.flag('glasgow_ally'); if (s.risk(0.2)) { s.add({vit:-4}); return '你冲上去。打完了，那个女人朝你点了下头，说：这顿算我们的。'; } return '你上去帮了一手。打完了，那个女人朝你点了下头，说：这顿算我们的。'; } },
      { t:'在旁边看着', r:s => { s.add({fars:2,know:1}); return '你站在墙根看。他们打得很凶，但很有分寸——没有一个人往死里打。'; } },
      { t:'绕路走开', r:s => { s.add({fars:1,will:-1}); return '你绕开了。走出半条街，后面才响起来。'; } }
    ]
  },

{
    id:'vic_council_vote', w:7, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1099 && s.age>=18,
    text:s => '西涅塞德大堂要开一次大会。有人说起坎伯兰家的最后一个人——那个背叛了所有人、又替所有人死掉的人。街上的人在争论她该被记住，还是该被忘掉。',
    choices:[
      { t:'去旁听', r:s => { s.add({know:3,fame:1}); s.flag('cv_listen'); return '你站在门外听。里面的人说话很慢，像在念一份很长的名单。'; } },
      { t:'跟人争几句', r:s => { s.add({will:2,fame:2}); if (s.chance(0.4)) { s.add({fame:-2}); return '你争了几句，有人朝你瞪眼。'; } return '你说了几句。有人点头，有人走开。'; } },
      { t:'回家，不掺和', r:s => { s.add({fars:2,will:1}); return '你回了家。那天晚上，城里的灯亮到很晚。'; } }
    ]
  },
{
    id:'vic_war_news', w:9, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.year===1098 && s.month>=7 && s.month<=10 && s.age>=16 && s.place!=='伦蒂尼姆' && s.place!=='小丘郡' && !careerIn(['军人','内卫'])(s),
    text:s => '战事传到了这边。报上说得很克制，码头上的人说得不克制：伦蒂尼姆被围了，小丘郡出了事，卡拉顿的厂子停了。有人开始往那边去，也有人往回走。',
    choices:[
      { t:'去伦蒂尼姆', r:s => { s.place='伦蒂尼姆'; s.add({fars:2,will:1}); return '你去了伦蒂尼姆。进城的时候，岗哨换了人，查证件的那位没抬头。'; } , when:s => s.place!=='伦蒂尼姆' },
      { t:'去小丘郡', r:s => { s.place='小丘郡'; s.add({fars:1,know:1}); return '你去了小丘郡。这里的轻工厂还在冒烟，街上的气氛不太一样。'; } , when:s => s.place!=='小丘郡' },
      { t:'留下，哪儿也不去', r:s => { s.add({will:1,know:1}); return '你留下了。消息一天比一天坏，日子照旧。'; } }
    ]
  },
{
    id:'vic_war_outbreak', w:14, once:true, pri:3, month:9,
    cond:s => s.country==='维多利亚' && s.year===1097 && s.age>=13 && !careerIn(['军人','内卫'])(s),
    text:s => '秋天，消息一个接一个地来：萨卡兹占了市政厅，小丘郡出了事，各处都在调兵。街上贴了告示，说要人。',
    choices:[
      { t:'去伦蒂尼姆', r:s => { s.place='伦蒂尼姆'; s.add({will:2,fars:1}); return '你去了伦蒂尼姆。进城那天，城门只开了一扇。'; } , when:s => s.place!=='伦蒂尼姆' },
      { t:'去小丘郡', r:s => { s.place='小丘郡'; s.add({will:2}); if (s.has('fought_' + s.year)) return '今年你已经打过一场了。这边的事，你只听说。'; s.startCampaign('small_hill'); return '你去了小丘郡。街上有人在搬东西，也有人往相反的方向走。'; } , when:s => s.place!=='小丘郡' },
      { t:'留在小丘郡，去街上看看', r:s => { s.add({will:1}); if (s.has('fought_' + s.year)) return '今年你已经打过一场了。这边的事，你只听说。'; s.startCampaign('small_hill'); return '你上了街。街上有人在搬东西，也有人往相反的方向走。'; } , when:s => s.place==='小丘郡' },
      { t:'去报名参军', roles:['civilian','student','noble','infected','retired'], r:s => { s.setCareer('军人',0); s.place='小丘郡'; s.add({vit:2,will:2}); if (s.has('fought_' + s.year)) return '今年你已经打过一场了。这边的事，你只听说。'; s.startCampaign('small_hill_siege'); return '你在征兵处写了名字，当天就被编进了一个连。'; }  },
      { t:'留下来，看看再说', r:s => { s.add({fars:3,will:1}); return '你留下了。消息一天比一天多，你听着，没动。'; } }
    ]
  },
{
    id:'vic_war_1098', w:10, once:true, pri:3,
    cond:s => s.country==='维多利亚' && s.month>=7 && s.month<=10 && s.year===1098 && s.age>=14 && !careerIn(['军人','内卫','干员'])(s),
    text:s => '仗打了一年。街上的告示换了几次，征兵的人开始挨家敲门。有人问你：到底去不去。',
    choices:[
      { t:'去伦蒂尼姆', r:s => { s.place='伦蒂尼姆'; s.add({will:2}); if (s.has('fought_' + s.year)) return '今年你已经打过一场了。这边的事，你只听说。'; return '你收拾了东西就走。路上遇到的人，都往一个方向去。'; } , when:s => s.place!=='伦蒂尼姆' },
      { t:'去小丘郡看看', r:s => { s.place='小丘郡'; s.add({fars:1,know:2}); return '你去了小丘郡。那场「演习事故」过去了大半年，街上还有没修完的房子。'; } , when:s => s.place!=='小丘郡' },
      { t:'去报名参军', roles:['civilian','student','noble','infected','retired'], r:s => { s.setCareer('军人',0); s.place='伦蒂尼姆'; s.settlement='town'; s.add({vit:2,will:2}); if (s.has('fought_' + s.year)) return '今年你已经打过一场了。这边的事，你只听说。'; if (s.year===1098 && s.month===7) s.startCampaign('londinium_joint'); return '你报了名。编队的时候，你被分到了守城的那一批。'; } , when:s => !s.has('retired') && s.career!=='军人' },
      { t:'还是不去', r:s => { s.add({fars:3,will:1}); return '你没去。征兵的人看了你一眼，走了。'; } }
    ]
  },
{
      id:'vic_revolution_1072', w:6, once:true, pri:1, month:1,
      cond:s => s.country==='维多利亚' && s.year===1073 && s.month===1 && s.age>=8,
      text:s => '去年夏天，城里的旗换了。你记得大人们压低声音说话，也记得有人夜里烧纸。后来你才知道，国王被处决了。',
      choices:[
        { t:'把这件事记下来', r:s => { s.add({know:2,will:1}); return '你记下了。后来这件事在课本里只有半页。'; } },
        { t:'去街上看旗子', r:s => { s.add({fars:2,know:1}); return '街上的旗子换了。有人哭，也有人往旗子上扔东西。'; } },
      ]
    },
{
      id:'vic_council_surrender_1097', w:7, once:true, pri:2, month:9,
      cond:s => s.country==='维多利亚' && s.year===1097 && s.age>=14,
      text:s => '九月，伦蒂尼姆的市长被人暗杀了。议会没有抵抗，向卡兹戴尔军事委员会投了降。第二天，萨卡兹的岗哨就出现在了街上。',
      choices:[
        { t:'出门看看', r:s => { s.add({fars:2,know:1}); return '你出了门。岗哨已经换了人，路口的告示也换了。'; } },
        { t:'把家里人叫到一起', r:s => { s.add({will:2,fars:1}); return '你把家里人叫到一起。那天晚上，谁都没怎么睡。'; } },
        { t:'不出去，把门关好', r:s => { s.add({will:1,fars:2}); return '你把门关好。外面很安静，安静得不像刚换过主人。'; } },
      ]
    },
{
    id:'victoria_tenant', w:7, once:true, settlement:['town','wild'],
    cond:s => s.country==='维多利亚' && s.age>=15 && !careerIn(['军人','内卫'])(s) && careerIn(['农人','流民','商人','工人'])(s) && atPlace(['小丘郡','乡下','无名村庄','无名小镇','斯塔福德·无名小镇','卡拉顿'])(s),
    text:s => '公爵的管事来量地。尺子比去年短了一截，管事说尺子没换，是地「缩了」。',
    choices:[
      { t:'认了', r:s => { s.add({wealth:-2,will:1}); return '你在单子上按了手印。管事走的时候，把尺子夹在腋下。'; } },
      { t:'自己拿绳子量一遍', r:s => { s.add({know:3,will:2}); if (s.chance(0.3)) { s.add({fame:-3,wealth:-2}); return '你量出来的数跟单子差了三成。管事把单子收了回去，说改天再谈。改天没来。'; } return '你把量出来的数报给了村里。大家凑在一起，去找管事说了话。'; } },
      { t:'半夜把界石挪回去', r:s => { s.add({fars:2,will:1}); if (s.chance(0.25)) { s.flag('wanted'); return '第二天一早，界石被挪回去了，还多了一块新的。'; } return '你挪了回去。没有人发现。'; } }
    ]
  }
];
