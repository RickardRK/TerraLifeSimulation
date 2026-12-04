import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../cond";

/* 谢拉格·life */
export const KJ_EVENTS_LIFE: EventDef[] = [

{
    id:'kjerag_avalanche', w:7, once:true, pri:1,
    cond:s => s.country==='谢拉格' && s.age>=10,
    text:s => '山那边响了一声，很闷，像有人在很远的地方合上了一扇门。老人抬头看了一眼，念叨着耶拉冈德的惩罚来了。',
    choices:[
      { t:'往山门跑', r:s => { s.add({fars:3}); if (s.chance(0.25)) { s.add({vit:-6}); return '你被埋在齐腰的雪里，是别人把你刨出来的。手套丢了，手指冻黑了两根。'; } return '你跑到了山门。回头看，整条沟都白了。'; } },
      { t:'去敲村里的钟', r:s => { s.add({fame:5,will:4}); if (s.chance(0.35)) { s.add({vit:-8}); return '钟响了七下。村里的人都出来了，你最后一个被从雪里刨出来，两根手指冻得没了知觉。'; } return '钟响的时候，最后一户人家刚出门。那年冬天，村里一个人都没少。'; } },
      { t:'进地窖', r:s => { s.add({will:1,wealth:-2}); return '你在地窖里待了两天。出来时，有两家的屋顶没了。'; } },
      { t:'先把驮兽赶进圈', r:s => { s.add({wealth:1,fame:-1,will:1}); return '你把驮兽赶进了圈，回头看时，山那边的雪已经下来了。好在驮兽在，人也在。'; } }
    ]
  },

{
    id:'kjerag_faith', w:6, once:true, pri:1,
    cond:s => s.country==='谢拉格' && inYears(1090,1101)(s) && s.age>=14,
    text:s => '大长老在广场讲经，讲的是「山会记得」。底下年轻人一半在打瞌睡，一半在偷偷看外面。',
    choices:[
      { t:'听完', r:s => { s.add({will:3,fame:1}); return '你从头听到尾。散场时，大长老看了你一眼，点了点头。'; } },
      { t:'走开', r:s => { s.add({fars:1,will:-1}); return '你走了。身后的话还在继续，声音很稳，像什么都没发生。'; } },
      { t:'问一句：山记得什么', r:s => { s.add({know:3}); if (s.chance(0.3)) { s.add({fame:-2}); return '广场安静了三秒。有人低声说你不敬，也有人没说话，只是看着你。'; } return '大长老想了很久，说：记得我们没做到的。'; } }
    ]
  },

{
    id:'kjerag_newgoods', careerEntry:true, w:6, once:true, settlement:['town'],
    cond:s => s.country==='谢拉格' && (!s.career || s.career==='流民') && s.age>=16,
    text:s => '山下来的商队带来了铁器和便宜布。老匠人说这东西用两年就坏，可价格只有他的手艺三分之一。',
    choices:[
      { t:'买新货', r:s => { s.add({wealth:1,know:1,fame:-1}); return '你买了。东西确实便宜，也确实不结实。'; } },
      { t:'继续买老匠人的', r:s => { s.add({fame:1,will:2,wealth:-1}); return '你多付了钱。老匠人收了，什么也没说，第二天给你多打了一副扣。'; } },
      { t:'做中间人，两头都卖', r:s => { s.setCareer('商人',0); s.add({wealth:3,know:2,fame:-1}); return '你从山下进货，转手卖给村里。老匠人后来不再跟你说话。'; } }
    ]
  },


{
    id:'kjerag_stranger', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='谢拉格' && s.age>=15 && !atPlace(['图里卡姆','图里卡姆工业区','圣山','蔓珠院'])(s),
    text:s => '一个外乡人背着箱子进了村子，说想在这里住一阵。长老们还没表态，村里已经有人开始盯着他。',
    choices:[
      { t:'让他住下', r:s => { s.add({fame:2,know:2,will:1}); if (s.chance(0.25)) { s.flag('wanted'); s.add({fame:-3}); return '长老后来拿这事问了你三次。第三次，他们说：以后这种事，先报。'; } return '他住了下来，教了村里几个孩子认字。'; } },
      { t:'去报告长老', r:s => { s.add({fame:1,will:-1}); return '长老派人来问了话。三天后，那个外乡人走了。'; } },
      { t:'先问他要做什么', r:s => { s.add({know:3,will:2}); return '他说他是来画山的。你看了他画的图，第一次知道自己住的地方长什么样。'; } }
    ]
  }
  ,


{
    id:'karlan_trade', careerEntry:true, w:7, once:true,
    cond:s => s.country==='谢拉格' && (!s.career || s.career==='流民') && s.year>=1090 && s.age>=16 && s.age<=24,
    text:s => '喀兰贸易在山口设了个招工点。管事说，跑一趟山下能抵放半年驮兽，问你要不要试试。',
    choices:[
      { t:'去跑商', r:s => { s.setCareer('商人',0); s.add({wealth:2,know:2,fars:2}); return '你跟着商队下了山。第一次看见海的时候，你在车板上坐了很久。'; } },
      { t:'留下放牧，稳当', r:s => { s.setCareer('牧民',0); s.add({will:3,vit:1}); return '你没去。管事也不勉强，只说以后想去了再找他。'; } },
      { t:'问一句：这买卖是谁的', r:s => { s.add({know:3,fame:2}); return '管事笑了笑，说：希瓦艾什家的。你没再问。'; } }
    ]
  }
  ,


{
    id:'kjerag_shrine', w:8, once:true, settlement:['town','wild'],
    cond:s => s.country==='谢拉格' && s.year===1092 && s.age>=16 && !atPlace(['图里卡姆','图里卡姆工业区','圣山','蔓珠院'])(s),
    text:s => '圣山放出话来，要选下一任圣女。各家把适龄的女孩送去走圣山的山道试炼；能自己走到山顶的人，才有资格进蔓珠院。',
    choices:[
      { t:'替自家的人去说情', r:s => { s.add({will:3,know:1,fame:-1}); if (s.chance(0.3)) { s.add({fame:-3}); return '长老说，神意不是讲情面的事。你被请了出去。'; } return '长老沉默了很久，最后说：签是抽给上面看的。你回去吧，名字已经报上去了。'; } },
      { t:'去帮忙准备仪式', r:s => { s.add({know:2,will:2,fame:1}); return '你把能准备的都准备了：干粮、火绒、一条厚毯子。送她上山的时候，她回头笑了一下。'; } },
      { t:'什么也不做', r:s => { s.add({will:1}); return '仪式照旧。那天全族的人都站在雪地里，没有人说话。'; } }
    ]
  },

{
  id:'kjerag_silverash_worker', w:8, once:true, settlement:['town','wild'],
  cond:s => s.country==='谢拉格' && s.family==='希瓦艾什' && s.career==='工人' && s.age>=16 && inYears(1091,1103)(s) && atPlace(['图里卡姆','希瓦艾什领地','谷地','矿区','银心湖'])(s),
  text:s => '你被派到希瓦艾什的矿区。井口、铁路、账房，都是同一家的产业。管事说，矿上的活最重，工钱也最实在；铁路上的活体面些，钱少一点。',
  choices:[
    { t:'下矿，多挣一点', r:s => { s.flag('transferred'); s.place='矿区'; s.district='希瓦艾什领地'; s.add({vit:2,wealth:2}); if (s.chance(0.2)) { s.add({vit:-4}); s.expose(5); return '灯挂在支架上，晃得人影比人长。你咳了几天，工钱没少。'; } return '你下了井。灯挂在支架上，晃得人影比人长。'; } },
    { t:'去铁路或工厂', r:s => { s.flag('transferred'); s.place='图里卡姆'; s.district='图里卡姆'; s.add({know:2,wealth:1}); return '你去了图里卡姆的厂区。汽笛一响，整条街的人都加快脚步。'; } },
    { t:'找工头要求加钱', r:s => { s.add({will:2,fame:1}); if (s.chance(0.3)) { s.add({fame:-2,wealth:-1}); return '工头记下了你的名字。下一班，最重的活分给了你。'; } return '工头沉默了一会儿，给你加了半成。'; } }
  ]
},
{
  id:'kjerag_paleroche_worker', w:8, once:true,
  cond:s => s.country==='谢拉格' && s.family==='佩尔罗契' && s.career==='工人' && s.age>=16 && inYears(1091,1103)(s) && atPlace(['佩尔罗契山麓','佩尔罗契平原','溪地','佩尔罗契湖区','圣山','蔓珠院','弗根山','佩尔罗契领地'])(s),
  text:s => '佩尔罗契的工人在修圣山栈道、给猎场修围栏、往蔓珠院送柴。这里没有希瓦艾什那种矿；山就是活计，也是规矩。',
  choices:[
    { t:'去修圣山栈道', r:s => { s.flag('transferred'); s.place='佩尔罗契山麓'; s.district='佩尔罗契领地'; s.add({vit:2,will:1,wealth:1}); return '你们在雪里凿石阶。老人说，这一条路一千年前就在了。'; } },
    { t:'去猎场做帮工', r:s => { s.add({fars:2,vit:1,wealth:1}); return '你给猎队背东西、剥皮、守夜。猎场上的规矩比村里多。'; } },
    { t:'去蔓珠院做杂役', r:s => { s.flag('transferred'); s.place='蔓珠院'; s.district='佩尔罗契领地'; s.add({will:2,know:1}); return '你在蔓珠院搬经卷、扫雪。修士们不多话，但记得你的名字。'; } }
  ]
},
{
  id:'kjerag_ratatos_worker', careerEntry:true, w:8, once:true,
  cond:s => s.country==='谢拉格' && s.family==='布朗陶' && s.career==='工人' && s.age>=16 && inYears(1091,1103)(s) && atPlace(['布朗陶林地','布朗陶货栈','科林斯镇','布朗陶湖畔','图里卡姆','布朗陶领地'])(s),
  text:s => '布朗陶的工人在货栈卸货、记账、跟车队走货。菈塔托丝家的人说，货从哪来不要紧，账要经得起回头查。',
  choices:[
    { t:'在货栈扛货', r:s => { s.flag('transferred'); s.place='布朗陶货栈'; s.district='布朗陶领地'; s.add({vit:3,wealth:1}); return '你在货栈扛货。三家的货都从你肩上过。'; } },
    { t:'去货栈记账', r:s => { s.flag('transferred'); s.place='布朗陶货栈'; s.setCareer('商人',0); s.add({know:2,wealth:2}); return '你坐进了货栈的账房。每一车货都有名字。'; } },
    { t:'跟车队走货', r:s => { s.setCareer('信使',0); s.add({fars:2,wealth:1}); return '你开始跟车队。路很长，账很清楚。'; } }
  ]
}

];
