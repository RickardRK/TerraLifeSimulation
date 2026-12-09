import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../core/cond";

export const KJ_EVENTS_DAILY: EventDef[] = [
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
    text:s => {
      const place = s.place || '';
      const where = ['圣山', '蔓珠院'].includes(place)
        ? '在蔓珠院的石阶上'
        : ['图里卡姆', '科林斯镇', '银心湖', '三号站台'].includes(place)
          ? '在广场上'
          : place === '矿区'
            ? '在矿口的木台上'
            : ['乡下', '无名村庄', '无名小镇'].includes(place)
              ? '在村社的老树下'
              : '在驿站的屋檐下';
      return '大长老' + where + '讲经，讲的是「山会记得」。底下年轻人一半在打瞌睡，一半在偷偷看外面。';
    },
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
    text:s => s.year === 1090
      ? '喀兰贸易刚注册，山口只搭了个临时棚子。管事说，跑一趟山下能抵放半年驮兽，问你要不要试试。'
      : '喀兰贸易在山口设了个招工点。管事说，跑一趟山下能抵放半年驮兽，问你要不要试试。',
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
    text:s => '圣山放出话来，要选下一任圣女。各家的名字被记在册子上，册子握在带队人的手里；被点到的人去走圣山的山道试炼，能自己走到山顶，才有资格进蔓珠院。',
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
    { t:'跟车队学做买卖', r:s => { s.setCareer('商人',0); s.add({fars:2,wealth:1}); return '你开始跟车队学做买卖。路很长，账得自己算。'; } }
  ]
},
{
    id:'kjerag_rail_work_1091', w:6, once:true, settlement:['town'],
    cond:s => s.country==='谢拉格' && inYears(1091,1096)(s) && s.age>=16 && atPlace(['图里卡姆','图里卡姆工业区','谷地','矿区','科林斯镇'])(s),
    text:s => '铁路修到了镇外。工头说，再有一年，从图里卡姆到山口就不用走三天了。镇上的人听着，有人高兴，也有人不吭声。',
    choices:[
      { t:'去铁路上找活', r:s => { s.add({vit:2,wealth:1,know:1}); return '你去抬枕木。铁轨一天天往山里长，工钱按天结。'; } },
      { t:'在站边摆个摊', r:s => { s.add({wealth:2,fars:1}); return '你在站边卖热汤。工人比旅客多，汤比货好卖。'; } },
      { t:'不去，回山里', r:s => { s.add({will:2,fars:1}); return '你回了山里。铁路的声音从谷底传上来，像另一种风。'; } }
    ]
  },
  {
    id:'kjerag_trade_caravan_1092', w:6, once:true,
    cond:s => s.country==='谢拉格' && inYears(1092,1097)(s) && s.age>=16 && careerIn(['商人','工人','牧民'])(s),
    text:s => '一支驮兽商队从山口进来，带着盐、铁器和外头的消息。领队说，喀兰贸易的货车比他们快，但他们的路更熟。',
    choices:[
      { t:'跟着走一趟', r:s => { s.add({fars:2,wealth:1,know:2}); return '你跟到下一个镇子。路上学会了看驮兽的耳朵。'; } },
      { t:'只打听价钱', r:s => { s.add({know:2,wealth:1}); return '你问了盐和铁器的价。领队笑了一下，说：你问得像个做生意的。'; } },
      { t:'回自己的活计', r:s => { s.add({will:1}); return '你回去了。商队走远以后，路上还剩几枚蹄印。'; } }
    ]
  },
  {
    id:'kjerag_family_tenancy', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='谢拉格' && inYears(1091,1100)(s) && s.age>=14 && !!s.family && s.estate!=='贵族',
    text:s => { const f=s.family||''; return f==='希瓦艾什' ? '希瓦艾什家的管事来收租，顺口提了一句：谷地的厂子缺人，去不去由你。' : f==='佩尔罗契' ? '佩尔罗契家的征粮队进了村，说今年圣山要多留一份。' : '布朗陶家的货栈缺人搬货，管事说干满一个月可以少交一成的租。'; },
    choices:[
      { t:'按老规矩办', r:s => { s.add({will:2,know:1}); return '你按老规矩交了。管事在册子上画了一笔，没有多话。'; } },
      { t:'问一句能不能少交', r:s => { s.add({fame:1,know:2}); if (s.chance(0.25)) { s.add({wealth:-2}); return '管事看了你一眼，说：可以，先把你家的劳力记上。'; } return '管事说：这是上面的数。你问不出更多。'; } },
      { t:'去货栈或厂里干活', r:s => { s.add({vit:2,wealth:2}); return '你去了。活比种地重，钱比种地现。'; } }
    ]
  },
  {
    id:'kjerag_mountain_winter', w:6, once:true, settlement:['wild'],
    cond:s => s.country==='谢拉格' && inYears(1091,1100)(s) && s.age>=14 && atPlace(['弗根山','无名村庄','无名小镇','乡下','矿区'])(s),
    text:s => '雪线比去年低。老猎人说，山里的兽都往低处走了，冬天不好过。',
    choices:[
      { t:'提前进山打猎', r:s => { s.add({vit:2,wealth:1}); if (s.risk(0.18)) { s.add({vit:-5}); return '你打到两头，也在雪里摔了一跤。'; } return '你打到两头。肉熏起来，能吃到来年。'; } },
      { t:'把柴火备足', r:s => { s.add({vit:1,will:2}); return '你劈了半个月的柴。雪下来的时候，屋里是干的。'; } },
      { t:'下山找活', r:s => { s.add({fars:2,wealth:1}); return '你下了山。镇上的活不多，但总比在山上等雪强。'; } }
    ]
  },
  {
    id:'kjerag_town_market_1094', w:5, once:true, settlement:['town'],
    cond:s => s.country==='谢拉格' && inYears(1094,1099)(s) && s.age>=14 && atPlace(['图里卡姆','图里卡姆工业区','科林斯镇'])(s),
    text:s => '集市上多了不少新东西：玻璃、铁盒、带齿轮的小玩意儿。摊主说都是从山口进来的，有人买，也有人只看。',
    choices:[
      { t:'买一件稀罕的', cost:3, r:s => { s.add({wealth:-3,know:2,fars:1}); return '你买了一个小铁盒。盖子上刻着一座你不认识的城市。'; } },
      { t:'倒手赚一笔', r:s => { s.add({wealth:2,know:1}); return '你转手卖给了下一个人。钱不多，但够买盐。'; } },
      { t:'看看就走', r:s => { s.add({will:1}); return '你看了很久，什么也没买。摊主也没催。'; } }
    ]
  },
  {
    id:'kjerag_old_song', w:5, once:true, settlement:['town','wild'],
    cond:s => s.country==='谢拉格' && inYears(1090,1101)(s) && s.age>=16,
    text:s => '有人在山路上唱一首很老的歌。歌词讲的是一个人上山，再没有回来。唱歌的人自己也记不全。',
    choices:[
      { t:'跟着哼', r:s => { s.add({will:2,know:1}); return '你跟着哼了两句。调子记得，词记不全。'; } },
      { t:'问他歌里的山在哪', r:s => { s.add({know:2,fars:2}); return '他说：没有哪座山，唱的是所有山。'; } },
      { t:'听一会儿，继续赶路', r:s => { s.add({will:1}); return '你听了一会儿。歌停在半句上，你也没有回头。'; } }
    ]
  },
  {
    id:'kjerag_child_snow_1095', w:4, once:true, settlement:['town','wild'],
    cond:s => s.country==='谢拉格' && inYears(1090,1100)(s) && s.age>=5 && s.age<=12,
    text:s => '雪停了以后，你和几个孩子爬上村口的雪堆。最高的一层踩下去是空的，有人先掉了进去。',
    choices:[
      { t:'把人拉出来', r:s => { s.add({will:2,fame:1}); return '你抓住他的手，把他拖了出来。他嘴上说没事，手一直在抖。'; } },
      { t:'先笑，再拉', r:s => { s.add({fame:1,will:1}); return '你先笑了。他也笑，然后你们一起把他拽出来。'; } },
      { t:'跑回去叫人', r:s => { s.add({fars:2}); return '你跑回去叫人。大人来的时候，他自己已经爬出来了。'; } }
    ]
  },
  {
    id:'kjerag_temple_pilgrim_1099', w:6, once:true,
    cond:s => s.country==='谢拉格' && inYears(1098,1100)(s) && s.age>=16 && atPlace(['圣山','蔓珠院','图里卡姆','谷地','科林斯镇'])(s),
    text:s => '蔓珠院来了几个从山外回来的朝圣者。他们带回来的不是供品，是一路的见闻：海、移动城市、伦蒂尼姆的黑烟。',
    choices:[
      { t:'听他们讲山外', r:s => { s.add({know:3,fars:2}); return '你听了一夜。有人讲到伦蒂尼姆的时候停了很久。'; } },
      { t:'去帮忙安置', r:s => { s.add({fame:2,will:2}); return '你帮他们把驮兽牵到棚里。他们说了很多次谢谢。'; } },
      { t:'问圣女怎么看', r:s => { s.add({know:2,will:1}); return '有人答：圣女看的是山，不是山外。'; } }
    ]
  },
  {
    id:'kjerag_foreign_goods_1099', w:5, once:true, settlement:['town'],
    cond:s => s.country==='谢拉格' && inYears(1098,1100)(s) && s.age>=16 && atPlace(['图里卡姆','科林斯镇'])(s),
    text:s => '车站的货单上多了维多利亚的布、卡西米尔的铁器，还有几箱没有写名字的东西。管事说，不要问。',
    choices:[
      { t:'照单搬货', r:s => { s.add({vit:1,wealth:2}); return '你搬了一天。箱子里有东西在响，你没有停。'; } },
      { t:'偷偷记下货号', r:s => { s.add({know:2,fars:2}); if (s.chance(0.2)) { s.add({fame:-1}); return '你记下了几个号。第二天，管事换了册子。'; } return '你记下了几个号，后来没有用上。'; } },
      { t:'回村，不碰这些', r:s => { s.add({will:2}); return '你回了村。车站的灯还亮着，照不到山口。'; } }
    ]
  },
  {
    id:'kjerag_worker_bonus_1099', w:5, once:true,
    cond:s => s.country==='谢拉格' && inYears(1098,1101)(s) && s.age>=18 && careerIn(['工人','公司职员','矿工'])(s),
    text:s => '喀兰贸易发了一笔“山口补贴”。钱不多，管事说这是跟着外头的行情涨的。有人问：那我们的行情呢？',
    choices:[
      { t:'收下，不多说', r:s => { s.add({wealth:2,will:1}); return '你收下了。钱够添一件冬衣。'; } },
      { t:'当面问一句', r:s => { s.add({fame:2,will:2,know:1}); if (s.chance(0.25)) { s.add({wealth:-1}); return '管事记下了你的名字，说下次开会叫你。'; } return '管事说：先拿着。你也没再问。'; } },
      { t:'跟工友商量', r:s => { s.add({fame:2,know:1}); return '你们在工棚里说到半夜。第二天照常上工。'; } }
    ]
  },
  {
    id:'kjerag_mountain_rumor_1100', w:5, once:true, settlement:['wild'],
    cond:s => s.country==='谢拉格' && s.year===1100 && s.age>=14 && atPlace(['弗根山','无名村庄','乡下','矿区'])(s),
    text:s => '山里传着一个消息：有人在北边的矿道里看见了不该有的东西。看见的人不肯细说，只说要变天了。',
    choices:[
      { t:'去找说这话的人', r:s => { s.add({fars:2,know:2}); if (s.chance(0.2)) { s.add({vit:-2}); return '你走了半天，找到一间空屋。人已经走了。'; } return '你找到了他。他只说：到时候你就知道了。'; } },
      { t:'把话当耳旁风', r:s => { s.add({will:1}); return '你没往心里去。山上的风每天都带不同的消息。'; } },
      { t:'先囤点粮', r:s => { s.add({wealth:-1,will:2}); return '你囤了半袋粮。说不清为什么，就是觉得该囤。'; } }
    ]
  },
  {
    id:'kjerag_rebuild_market_1102', w:6, once:true, settlement:['town'],
    cond:s => s.country==='谢拉格' && inYears(1102,1104)(s) && s.age>=16 && atPlace(['图里卡姆','三号站台','科林斯镇','银心湖'])(s),
    text:s => '站台重新开了，摊子先摆到铁轨外的空地上。卖热茶的、补靴子的、替人写货签的都来了；三族的车队和喀兰贸易的货车挤在一处，谁也不肯先让。有人说是好事，有人说太快了。',
    choices:[
      { t:'去站台找活', r:s => { s.add({vit:2,wealth:2}); return '你在站台搬了三天货。工钱比灾前高，也有很多人抢。'; } },
      { t:'摆个小摊', r:s => { s.add({wealth:2,know:1,fame:1}); return '你卖热茶和干粮。来往的人比从前多，话也比从前少。'; } },
      { t:'回山里清点损失', r:s => { s.add({will:2,fars:1}); return '你回了山里。雪化了，露出来的东西比预想的多。'; } }
    ]
  },
  {
    id:'kjerag_rebuild_faith_1102', w:6, once:true,
    cond:s => s.country==='谢拉格' && inYears(1102,1104)(s) && s.age>=16,
    text:s => '灾后第一次大典办得很简。有人问：耶拉冈德为什么没有拦住那场雪？台下没有人立刻回答。',
    choices:[
      { t:'等老人回答', r:s => { s.add({will:2,know:2}); return '老人说：祂没有拦，但山留下了我们。你听完，没有完全信，也没有完全不信。'; } },
      { t:'去问修士', r:s => { s.add({know:3,fars:1}); return '修士说：先修屋顶，再问为什么。你去做事了。'; } },
      { t:'自己上山坐一会儿', r:s => { s.add({will:3,fars:1}); return '你坐到天黑。山上没有答案，只有风声。'; } }
    ]
  },
  {
    id:'kjerag_rebuild_mourning_1102', w:5, once:true,
    cond:s => s.country==='谢拉格' && inYears(1102,1104)(s) && s.age>=16,
    text:s => '有人家还没把死者的名字刻完。刻碑的人说，石头不够，得等下一批从山口进来。',
    choices:[
      { t:'去帮忙刻', r:s => { s.add({will:2,fame:1,know:1}); return '你帮了几天。刻到一半，手抖得握不住凿子。'; } },
      { t:'送点吃的过去', r:s => { s.add({will:2,fame:2,wealth:-1}); return '你送了一袋面。开门的人接过去，没有说谢谢，只是点了点头。'; } },
      { t:'不打扰', r:s => { s.add({will:1}); return '你从门口走过。里面的人在念名字，声音很低。'; } }
    ]
  },
  {
    id:'kjerag_foreign_aid_1103', w:5, once:true, settlement:['town'],
    cond:s => s.country==='谢拉格' && inYears(1103,1104)(s) && s.age>=16 && atPlace(['图里卡姆','银心湖','三号站台','科林斯镇'])(s),
    text:s => s.place==='银心湖' ? '莱茵生命的人在湖边搭了观测棚。他们说这是帮忙，也说这是研究。喀兰贸易的人陪着，话说得很客气；他们的人就住在隔壁棚里，夜里也不走。' : '莱茵生命的人在城外搭了观测棚。他们说这是帮忙，也说这是研究。喀兰贸易的人陪着，话说得很客气；他们的人就住在隔壁棚里，夜里也不走。',
    choices:[
      { t:'去观测棚帮忙', r:s => { s.add({know:3,fame:1}); return '你搬了几天仪器。他们问你的名字，也问你住在哪座山。'; } },
      { t:'问他们天灾还会不会来', r:s => { s.add({know:2,fars:2}); return '他们说：会，但可以提前知道。你把这句话记住了。'; } },
      { t:'离远点', r:s => { s.add({will:1,fars:1}); return '你没有靠近。观测棚的灯亮到很晚。'; } }
    ]
  },
  {
    id:'kjerag_new_road_1103', w:5, once:true,
    cond:s => s.country==='谢拉格' && inYears(1102,1104)(s) && s.age>=16 && careerIn(['工人','商人','公司职员'])(s),
    text:s => '灾后修的第一条新路通了。路不宽，但能走驮兽。有人说这条路会一直修到山口，也有人说修到一半就会停。',
    choices:[
      { t:'跟着修路队走', r:s => { s.add({vit:2,wealth:1,fars:1}); return '你跟着修了半个月。路往前长，人往后退。'; } },
      { t:'先跑一趟试试', r:s => { s.add({fars:2,wealth:2}); return '你牵着驮兽走了一趟。路不好，但比旧路快。'; } },
      { t:'留在原地', r:s => { s.add({will:1}); return '你没有走。新路从村口过，带走了几个年轻人。'; } }
    ]
  },
  {
    id:'kjerag_silverash_company', w:6, once:true,
    cond:s => s.country==='谢拉格' && s.family==='希瓦艾什' && inYears(1091,1103)(s) && s.age>=16 && careerIn(['公司职员','商人','工人'])(s),
    text:s => '喀兰贸易的管事把你叫去，问愿不愿意跑一条新线。线从图里卡姆到银心湖，还没完全修好。',
    choices:[
      { t:'接这条线', r:s => { s.add({fars:2,wealth:2,know:1}); return '你接了。路上有一段没有路标，你靠记忆走。'; } },
      { t:'留在原来的岗位', r:s => { s.add({will:2,know:1}); return '你留了下来。管事没说什么，只把单子给了别人。'; } },
      { t:'问这条线运什么', r:s => { s.add({know:2,fars:1}); return '管事说：运谢拉格需要的东西。你没有再问。'; } }
    ]
  },
  {
    id:'kjerag_paleroche_shrine_guard', w:6, once:true,
    cond:s => s.country==='谢拉格' && s.family==='佩尔罗契' && inYears(1091,1101)(s) && s.age>=16 && careerIn(['卫士','猎人','牧民'])(s),
    text:s => '佩尔罗契的营地要抽人去守圣山山门。老兵说这活不轻松，但能离蔓珠院近一点。',
    choices:[
      { t:'报名去守山门', r:s => { s.add({vit:2,will:3,fame:2}); return '你上了山门。风大，夜里要两个人轮着添火。'; } },
      { t:'留在原来的营地', r:s => { s.add({will:1,know:1}); return '你留下了。山门的事，后来是别人去的。'; } },
      { t:'问一句守的是什么', r:s => { s.add({know:2,fars:2}); return '老兵说：守的是路。山自己不需要人守。'; } }
    ]
  },
  {
    id:'kjerag_ratatos_ledger', w:6, once:true,
    cond:s => s.country==='谢拉格' && s.family==='布朗陶' && inYears(1091,1101)(s) && s.age>=16 && careerIn(['商人','公司职员'])(s),
    text:s => '布朗陶家的账房丢了一页账。管事没有声张，只让你们把当天的货单重新抄一遍。',
    choices:[
      { t:'照实重抄', r:s => { s.add({know:2,will:2}); return '你抄到半夜。有一笔数对不上，管事说：先放着。'; } },
      { t:'私下查那一页', r:s => { s.add({fars:2,know:3}); if (s.chance(0.2)) { s.add({fame:-2}); return '你查到了不该查的人。第二天，账房换了锁。'; } return '你查到一笔走货记录，收货人没有名字。'; } },
      { t:'装作不知道', r:s => { s.add({will:1,wealth:1}); return '你照常干活。少了一页的账本，后来又被填上了。'; } }
    ]
  },
  {
    id:'kjerag_mazhu_outer', w:6, once:true,
    cond:s => s.country==='谢拉格' && s.career==='修士' && s.careerTier<=1 && inYears(1091,1103)(s) && s.age>=16 && atPlace(['蔓珠院','圣山'])(s),
    text:s => '你在蔓珠院的前院做事。后殿的门今天开得比平时早，出来的人脸色不太一样；没有人告诉你里面发生了什么。',
    choices:[
      { t:'把前院的事做好', r:s => { s.add({will:2,know:1}); return '你把水缸挑满，把讲经堂扫干净。后殿的门又关上了。'; } },
      { t:'找相熟的长老问一句', r:s => { s.add({know:2,fars:1}); if (s.chance(0.25)) { s.add({fame:-1}); return '长老说：不该问的别问。你记住了。'; } return '长老只说：大人物的事，我们做不了主。'; } },
      { t:'去门口听', r:s => { s.add({fars:2,know:1}); return '你听见里面有人提到“还政”两个字。别的话听不清。'; } }
    ]
  },
  {
    id:'kjerag_child_book_1092', w:4, once:true, settlement:['town','wild'],
    cond:s => s.country==='谢拉格' && inYears(1090,1099)(s) && s.age>=6 && s.age<=13,
    text:s => '你在家里翻到一本旧册子，封面已经掉了。里头画着山、兽和一条从未走过的路。',
    choices:[
      { t:'一页页看', r:s => { s.add({know:2,fars:1}); return '你看了一个下午。很多字不认识，但图记住了。'; } },
      { t:'拿去问老人', r:s => { s.add({know:2,will:1}); return '老人看了很久，说：这是你爷爷那辈人画的。'; } },
      { t:'放回去', r:s => { s.add({will:1}); return '你把册子放回原处。后来再找，已经找不到了。'; } }
    ]
  },
{
  id:'kjerag_daily_meal', w:5, once:true, settlement:['town','wild'],
  cond:s => s.country==='谢拉格' && s.age>=16 && inYears(1091,1103)(s) && atPlace(['图里卡姆','科林斯镇','乡下','无名村庄','无名小镇','布朗陶货栈'])(s),
  text:s => '入冬前，家里照旧要煮一锅烩兽肉，再烧一壶咸乳茶。可今年喀兰贸易的铺子里摆出了便宜的外来粮和现成的吃食，价钱只有兽肉的一半。老人说，耶拉冈德给的冬天，就该按耶拉冈德的方式过；年轻人说，便宜就是便宜。',
  choices:[
    { t:'买便宜的，先让家里吃饱', r:s => { s.add({wealth:2,vit:1,will:-1}); return '你拎回一袋外来粮。那锅烩兽肉还是煮了，只是肉少了，汤多了；老人没有说什么。'; } },
    { t:'坚持做传统的，贵也认', r:s => { s.add({wealth:-2,will:2,fame:1}); return '你按老法子煮了肉、烧了茶。屋里很暖，钱袋很轻；老人把第一碗茶放在了神龛前。'; } },
    { t:'两样都买一点，先看老人怎么说', r:s => { s.add({know:2,fars:1,wealth:-1}); return '你两样都买了一点。老人先尝了新的，又尝了旧的，最后说：都吃吧，冬天不挑食。'; } }
  ]
},
{
  id:'kjerag_daily_dispute', w:5, once:true, settlement:['town','wild'],
  cond:s => s.country==='谢拉格' && s.age>=16 && inYears(1093,1096)(s) && atPlace(['谷地','矿区','乡下','无名村庄','科林斯镇'])(s),
  text:s => '两户人家为一头走失的驮兽吵到了工棚外。一家说兽是自己找回来的，一家说兽身上还留着自家的烙印。谢拉格没有成文法，也没有专管打官司的地方；族里的老人、蔓珠院的修士、或者你自己，都能给一个说法，但没有一个说法是“法”。',
  choices:[
    { t:'请族里的老人来裁', r:s => { s.add({fars:2,will:2}); return '老人听完两家的话，把兽判给了烙印更深的那家，又让另一家牵走一袋粮。两家都没有再吵。'; } },
    { t:'请蔓珠院的修士来评理', r:s => { s.add({know:2,will:2,fame:1}); return '修士没有碰那头兽，只问了两家一句：你们谁愿意先让？一家先低了头，事情就了了。'; } },
    { t:'自己按良心断', r:s => { s.add({will:3,fame:1}); if (s.chance(0.3)) { s.add({fame:-2}); return '你按自己看见的断了。输的那家没有闹，但从此不再和你说话。'; } return '你按自己看见的断了。两家都不太满意，但都牵着各自的东西回了家。'; } }
  ]
},
{
  id:'kjerag_daily_infected', w:5, once:true, settlement:['town','wild'],
  cond:s => s.country==='谢拉格' && s.age>=16 && inYears(1100,1103)(s) && atPlace(['图里卡姆','三号站台','银心湖','科林斯镇'])(s),
  text:s => '商队带来一个外地人。他挽起袖子卸货时，你看见他胳膊上有一层黑色的结晶。周围的人从没见过这种东西，围着他看了很久；他没有解释，只把袖子放下来，继续搬货。',
  choices:[
    { t:'给他倒一碗热茶，问从哪来', r:s => { s.add({know:2,fars:2,fame:1}); return '他接过茶，说了几个你没听过的地名。后来你才知道，那层结晶叫矿石病。'; } },
    { t:'去问蔓珠院，这人能不能进城', r:s => { s.add({will:2,know:2}); return '蔓珠院的人沉默了一会儿，说：先别让他进殿，也别让他睡在井边。你听懂了后半句的犹豫。'; } },
    { t:'离远一点，先看别人怎么做', r:s => { s.add({will:1,fars:1}); return '你退到人群外。没有人赶他走，也没有人靠近；他卸完货，跟着商队走了。'; } }
  ]
}
];
