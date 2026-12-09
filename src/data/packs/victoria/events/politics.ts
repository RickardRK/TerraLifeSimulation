import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../core/cond";

export const VIC_EVENTS_POLITICS: EventDef[] = [
{
    id:'windermere_death', w:8, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.year===1098 && s.month>=7 && s.month<=9 && s.age>=14 && atPlace(['伦蒂尼姆','港口城','卡拉顿','小丘郡','纳斯尔纱','温德米尔·某座移动城市','威灵顿·某座移动城市','开斯特·某座移动城市','高多汀·某座移动城市'])(s),
    text:s => '消息是从前线传回来的：温德米尔公爵战死了，很突然，没有多少细节。领内的人一时不知道该怎么办——她的女儿还在城里，军队没了主帅。',
    choices:[
      { t:'去领内帮一把', r:s => { s.place='温德米尔·某座移动城市'; s.add({will:2,fame:2,vit:-1}); s.flag('wd_help'); return '你去了温德米尔领。领内到处在等人下令，没人知道该听谁的。'; } },
      { t:'去投军，补上缺口', roles:['civilian','student','noble','infected','retired'], when:s => !careerIn(['军人','内卫','干员'])(s), r:s => { s.setCareer('军人',0); s.place='温德米尔·某座移动城市'; if (s.career === '军人') s.army='温德米尔公爵领'; s.add({vit:2,will:2,fame:1}); s.flag('wd_army'); return '你去报了名。征兵的人连名字都没问全，只把你的名字记在温德米尔那一栏。'; } },
      { t:'只在心里记一下', r:s => { s.add({know:1,will:1}); return '你记住了这件事。街上的人第二天就不再提了。'; } }
    ]
  },
{
    id:'windermere_heiress', w:7, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.has('wd_help') && inYears(1099, 1101)(s) && s.place.startsWith('温德米尔'),
    text:s => '戴菲恩从伦蒂尼姆回来，带着那把剑的传闻和一身没换的旧衣服。她没有召见乡绅，先去了军营。领地上的人一时不知道该怎么称呼她——公爵死了，按领地的册子，她应该也死了。',
    choices:[
      { t:'去军营外面等她', roles:['soldier'], r:s => { s.add({fame:2,will:2,know:1}); return '她出来的时候看见了你。她问：你原来是谁的人。你说：这里的人。'; } },
      { t:'把领内还缺什么列给她', r:s => { s.add({know:3,fame:2}); s.flag('wd_report'); return '你列了三条：粮、药、过冬的房子。她看完，把纸折起来收进衣袋。'; } },
      { t:'不去，继续过自己的日子', r:s => { s.add({fars:2,will:1}); return '你没去。军营那边的人进进出出，和你没什么关系。'; } }
    ]
  },
{
    id:'wellington_deep', w:10, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.place.startsWith('威灵顿') && inYears(1096, 1098)(s) && s.age>=16,
    text:s => '铁公爵一直不表态。伦蒂尼姆外面的贵族每天第一件事，是问自己的密使：他说话了没有。领内倒是松——深池的人在这里公开走动，没人拦。',
    choices:[
      { t:'去听深池的人讲话', r:s => { s.add({will:2,fame:1}); s.flag('wd_deep_hear'); return '他们讲得很直白：塔拉的土地、塔拉的粮、塔拉的人。听的人一半点头，一半不说话。'; } },
      { t:'跟着他们干', r:s => { s.leaveCareer(); s.setCareer('深池',0); s.flag('deep_pool'); s.add({will:4,fame:2,vit:1}); return '你报了名字。他们记下，说：等消息。'; } },
      { t:'去领内官府说一声', r:s => { s.add({wealth:2,fame:-2,fars:2}); s.flag('wd_inform'); return '官府的人听完，写了几个字。第二天，那几个常讲话的人不在了。'; } }
    ]
  },
{
    id:'gododdin_envoy', w:10, once:false,
    cond:s => s.country==='维多利亚' && s.place.startsWith('高多汀') && inYears(1096, 1103)(s) && s.age>=16,
    text:s => '厂区外面停着一辆不挂旗的驮兽车。车上的人自称是拉特兰来的信使，叫奥伦，说要找认得路的人带他去见公爵的人。',
    choices:[
      { t:'带路', r:s => { s.add({wealth:2,fame:2,know:1}); return '你带他走了半城。他一路在记，问的都是路，不是人。'; } },
      { t:'问他来做什么', r:s => { s.add({know:2,fars:2}); return '他说：教宗阁下希望为泰拉诸国搭一座桥。你听着，没接话。'; } },
      { t:'说自己没空', r:s => { s.add({fars:1,will:1}); return '你说没空。他点头，说：打扰了。驮兽车走远的时候，车轮压过石板的声音很轻。'; } }
    ]
  },
{
    id:'kastrel_ledger', w:6, once:false,
    cond:s => s.country==='维多利亚' && (s.place.startsWith('开斯特') || s.place==='港口城') && inYears(1095, 1103)(s) && s.age>=16,
    text:s => '港口城的商行在找人核账。账面上有几笔对不上，掌柜说：不是我们的问题，是路上的人。',
    choices:[
      { t:'帮他核', r:s => { s.add({wealth:2,know:2}); return '你核了三天。对不上的那几笔，收货人都是同一个名字。'; } },
      { t:'把账本抄一份', r:s => { s.add({know:3,fars:1}); s.flag('ks_copy'); return '你把那几页抄了下来，藏在鞋底。'; } },
      { t:'不接这活', r:s => { s.add({fars:1,will:1}); return '你没接。掌柜的叹了口气，把账本合上。'; } }
    ]
  },

{
    id:'duke_wellington_watch', w:8, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.army==='威灵顿公爵领' && s.year===1098 && s.month<=9 && s.age>=18,    text:s => '铁公爵还是没表态。你们守在领界上，看着深池的人在旁边的路上过，也看着别的公爵的密使一趟趟来。命令只有一句：不许先动手。',
    choices:[
      { t:'按命令不动', r:s => { s.add({will:3,fame:1}); return '你看着他们过去。有人骂了一句，你没接。'; } },
      { t:'去拦下那一队，问清楚', r:s => { s.add({fars:2,fame:2,will:2}); if (s.risk(0.2)) { s.add({fame:-2}); return '你拦了。对方说是借道，你的上司却说你越权。'; } return '你拦下问了几句，对方给了张盖印的纸。你放行了。'; } },
      { t:'把看到的名字记下来', r:s => { s.add({know:3,fars:2}); s.flag('wl_names'); return '你记了几个名字，包括那队人的领头。'; } }
    ]
  },
{
    id:'duke_kastrel_port', w:8, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.army==='开斯特公爵领' && inYears(1096, 1102)(s) && s.age>=18 && atPlace(['港口城','开斯特·某座移动城市','开斯特·无名小镇','开斯特·乡下'])(s),
    text:s => '港口城的码头上停着一队不常见的货车：谢拉格来的商队，走的山口，带着毛皮和矿石。领内的人说，这条线是港口城那位公爵家的老关系。',
    choices:[
      { t:'去查他们的货单', r:s => { s.add({know:3,wealth:1}); s.flag('ks_ledger2'); return '货单上写的是毛皮，重量对不上。你把这一页记下来。'; } },
      { t:'帮他们找个住处', r:s => { s.add({fame:2,wealth:1,know:1}); return '你把人带到城边的客栈。商队头目说了句谢拉格话，你没听懂。'; } },
      { t:'报告领主，说这批人可疑', r:s => { s.add({wealth:2,fame:-2}); return '你报了。领主的人来了，问了几句，把人放了。'; } }
    ]
  },
{
    id:'wd_aftermath', w:6, once:true, pri:1,
    cond:s => s.country==='维多利亚' && inYears(1098, 1099)(s) && s.age>=16 && (s.has('wd_army') || s.has('wd_deep_hear') || s.has('wd_inform') || s.has('wd_report')),
    text:s => s.has('wd_report')
      ? '你写的那份东西，最后落到了谁手上，你不知道。有人告诉你：别再写第二份。'
      : s.has('wd_inform')
        ? '你递出去的消息，换回了一点钱和一句「以后别来找我」。'
        : s.has('wd_deep_hear')
          ? '你听到的那些话，现在成了别人的把柄。有人来问你，是从哪听来的。'
          : '你在温德米尔那边待过，认得几条路。现在有人想让你再走一次。',
    choices:[
      { t:'再走一次', r:s => { s.add({fars:3,vit:-1,fame:1}); if (s.risk(0.2)) { s.add({vit:-4}); return '你走了那条路，回来的时候少了一个人。'; } return '你走了一趟，把该带的人带回来了。'; } },
      { t:'装作不知道', r:s => { s.add({will:2,fars:1}); return '你说你不记得了。问的人看了你一会儿，走了。'; } },
      { t:'离开维多利亚', r:s => { s.migrateTo('乌萨斯','乌卡边境','wild','离开维多利亚'); s.add({fars:3,wealth:-2}); return '你过了边境。回头看的时候，那边还在打。'; } }
    ]
  },
{
      id:'vic_ghost_hat', w:12, once:true, pri:3, month:9,
      cond:s => s.country==='维多利亚' && s.year===1098 && careerIn(['商人','文官','议员'])(s) && s.age>=16 && atPlace(['伦蒂尼姆','港口城','高多汀·某座移动城市','开斯特·某座移动城市','开斯特·无名小镇','开斯特·乡下','乡下','无名小镇','某座移动城市'])(s),
      text:s => '一个戴灰礼帽的人找到你，说开斯特公爵有一封信要送出城，问你要不要接这趟。',
      choices:[
        { t:'接这趟', r:s => { s.add({know:1}); s.startCampaign('ghost_hat'); return '你接了信。信封上没有名字。'; } },
        { t:'问他为什么找你', r:s => { s.add({know:3,fars:1}); return '他说：因为你认识路，也认识人。'; } },
        { t:'不接', r:s => { s.add({fars:2,will:1}); return '你走了。那人也不拦，只把帽子压低了一点。'; } },
      ]
    },
{
      id:'vic_parliament_vote', w:12, once:true, pri:3, month:12,
      cond:s => s.country==='维多利亚' && s.year===1098 && careerIn(['议员','文官','商人','学者'])(s) && s.age>=18 && (s.place==='伦蒂尼姆' || (s.career==='议员')),
      text:s => '十二月，西涅塞德大堂要开一场大会。有人说王冠不见了，有人说王冠从来就不算什么。',
      choices:[
        { t:'去大堂外听', when:s => s.place==='伦蒂尼姆', r:s => { s.add({will:2,know:1}); s.startCampaign('parliament_vote'); return '你去了。大堂外面站满了人。'; } },
        { t:'回伦蒂尼姆开会', when:s => s.career==='议员' && s.place!=='伦蒂尼姆', r:s => { s.flag('transferred'); s.place='伦蒂尼姆'; s.district=''; s.settlement='town'; s.add({will:2,know:1}); s.startCampaign('parliament_vote'); return '你把手里的事放下，赶回伦蒂尼姆。大堂外面已经站满了人。'; } },
        { t:'去问议会的熟人', r:s => { s.add({know:3,fars:1}); return '你的熟人只说了一句：今天会很长。'; } },
        { t:'回乡下避一避', r:s => { s.place='温德米尔·乡下'; s.add({fars:3,will:1}); return '你回了乡下。城里的事，你是从报纸上看的。'; } },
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
    cond:s => s.country==='维多利亚' && s.year===1100 && s.age>=16 && (careerIn(['商人','文官'])(s) || s.place==='港口城' || String(s.place||'').startsWith('开斯特') || String(s.place||'').startsWith('高多汀')),
    text:s => '港口城的人从谢拉格回来。领队是哈洛德上校，车队里混着几辆不挂旗的驮兽车。有人说「灰礼帽」也在。庆典前的冲突没有见血，回来的箱子比去时多。',
    choices:[
      { t:'去打听银心湖的事', r:s => { s.add({know:3,fars:2,wealth:1}); return '你打听到几件事：谢拉格的矿、喀兰贸易、还有一条没公开的运输线。'; } },
      { t:'去问哈洛德上校', r:s => { s.add({fars:3,know:2,vit:-1}); return '上校没多说。他只问了你一句：你觉得那些箱子里装的是什么。'; } },
      { t:'留在港口做完这一季的账', r:s => { s.add({wealth:2,know:1}); return '你把账做完了。商队回来的时候，带回来一箱毛皮和几份合同。'; } },
    ]
  },
{
  id:'vic_mp_entry', careerEntry:true, w:10, once:true, pri:2,
  cond:s => s.country==='维多利亚' && inYears(1098,1103)(s) && s.age>=26 && s.stats.fame>=18 && careerIn(['文官','学者','商人','军人','工人'])(s),
  text:s => { const where = s.career==='军人' ? '军中' : s.career==='学者' ? '学院' : s.career==='商人' ? '商行' : '工厂'; return '新议会补选，有人提起你的名字。推荐人说，你在' + where + '里有人认得，票不一定多，但至少不是空白。'; },
  choices:[
    { t:'接受提名，进议会', r:s => { s.setCareer('议员',0); s.add({fame:4,know:2,wealth:-1}); return '你进了议会。第一次坐在那张长桌前，你发现自己代表的不是自己。'; } },
    { t:'先替别人做幕僚', r:s => { s.setCareer('文官',0); s.add({know:2,fame:1}); return '你没接提名，去给一位议员做幕僚。议会里的路，你从侧门先走一遍。'; } },
    { t:'拒绝，继续做原来的事', r:s => { s.add({will:2,fame:-1}); return '你拒绝了。推荐人没再劝，只说：下一次未必还有位置。'; } }
  ]
}
];
