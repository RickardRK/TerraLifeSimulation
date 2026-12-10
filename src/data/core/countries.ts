import type { Country } from "../../types";
import { COUNTRY_CAREER_POOLS } from "../career/careerPools";
import { VICTORIA_ALL_PLACES } from "../world/victoria";

/** 首批可玩国家：其余国家的数据/事件保留，但 UI 与随机开局不选。 */
export const PLAYABLE_COUNTRIES = ['乌萨斯', '维多利亚', '谢拉格', '卡西米尔'] as const;

export const COUNTRIES: Record<string, Country> =  {
  '乌萨斯': {
    climate:'cold',
    settlements:{mobile:0.2, town:0.6, wild:0.2},

    races: {"乌萨斯":10,"鲁珀":4,"埃拉菲亚":3,"依特拉":2,"卡特斯":2,"菲林":2,"萨卡兹":1},
    open: 0.12,
    danger:4, group:'north',
    mods:{ vit:6, will:4, arts:-2, wealth:-1 },
    careers: COUNTRY_CAREER_POOLS['乌萨斯'],
    infectedPolicy:'purge',
    desc:'雪原上的帝国。征召、矿难、纠察，三样东西一样频繁。',
    daily:['街口设了卡，进出的人都要报名字。','面包又涨价了，队伍排到了街区另一头。','军警厅门口贴了新告示，但看的人不多。']
  },
  '维多利亚': {
    places: [...VICTORIA_ALL_PLACES],
    climate:'temperate',
    settlements:{mobile:0.3, town:0.6, wild:0.1},
    mobileCity:true,

    races: {"菲林":9,"鲁珀":3,"瓦伊凡":2,"沃尔珀":2,"丰蹄":2,"德拉克":0.6,"阿斯兰":0.4},
    open: 0.2,
    danger:3, group:'west',
    mods:{ know:3, wealth:2 },
    careers: COUNTRY_CAREER_POOLS['维多利亚'],
    infectedPolicy:'quarantine',
    desc:'蒸汽、工厂与王座。机器日夜不停，人也是。',
    daily:['工厂的汽笛比教堂的钟还准时。','街角有人在发传单，讲的是工人的权利。','报纸头版还是王位的事，没什么新鲜的。','雨下个不停，烟囱把天染成灰黄色。']
  },
  '莱塔尼亚': {
    climate:'temperate',
    settlements:{mobile:0.3, town:0.7},

    races: {"卡普里尼":10,"埃拉菲亚":3,"黎博利":3,"菲林":2,"沃尔珀":1},
    open: 0.15,
    danger:3, group:'west',
    mods:{ arts:8, know:5, vit:-2 },
    careers:['学者','术师','乐师','工匠','商人'],
    infectedPolicy:'mixed',
    desc:'高塔与选帝侯。法术在这里是一门手艺，也是一门政治。',
    daily:['塔顶的法术灯亮了整夜，没人知道是谁在加班。','酒馆里两个学徒为一个咒式吵到打烊。','选帝侯的驮兽车从石板路上碾过去，溅了行人一身水。','学院的考试周，走廊里全是背书的声音。']
  },
  '叙拉古': {
    climate:'temperate',
    settlements:{town:1},

    races: {"鲁珀":10,"沃尔珀":3,"菲林":3,"佩洛":2},
    open: 0.15,
    danger:4, group:'south',
    mods:{ fars:3, will:3, wealth:1 },
    careers:['清道夫','商人','佣兵','匪徒','乐师'],
    infectedPolicy:'mixed',
    desc:'雨、家族与城邦。规矩不在纸上，在灰厅的椅子上。',
    daily:['雨从早上就没停，街上只有一把伞在走。','咖啡馆里两个人谈了一下午，走的时候握了手。','报纸上已经不屑登记又有哪些死人的消息。','城邦议会在选举，投票站门口的花圈比传单还多。','教堂的钟按时响，一年里只有婚礼和葬礼用得上。']
  },
  '卡西米尔': {
    places:['卡瓦莱利亚基','茨沃涅克','滴水村','乡下','无名村庄','无名小镇','某座移动城市'],
    climate:'temperate',
    settlements:{mobile:0.3, town:0.6, wild:0.1},
    mobileCity:true,

    races: {"库兰塔":10,"埃拉菲亚":3,"札拉克":3,"菲林":2,"佩洛":2},
    open: 0.15,
    danger:3, group:'kazimierz',
    mods:{ fars:4, fame:3, wealth:2 },
    careers: COUNTRY_CAREER_POOLS['卡西米尔'],
    infectedPolicy:'mixed',
    desc:'骑士竞技之城。掌声是真的，合同也是真的。',
    daily:['竞技场的排水沟里全是血，第二天照样满座。','赞助商在包厢里举杯，解说员在下面喊得喉咙出血。','擦鞋童在卖骑士卡，印得比官方还好看。','一个没落的家徽被摘下来，当作废铁卖。','有不认识的员工醉倒在长凳上。']
  },
  '哥伦比亚': {
    climate:'temperate',
    settlements:{mobile:0.35, town:0.5, wild:0.15},
    mobileCity:true,

    races: {"黎博利":5,"佩洛":4,"菲林":4,"沃尔珀":3,"阿纳缇":3,"札拉克":3},
    open: 0.25,
    danger:2, group:'west',
    mods:{ know:6, arts:2, wealth:3 },
    careers:['拓荒者','研究员','工人','商人','矿工'],
    infectedPolicy:'insurance',
    desc:'实验室、拓荒区与合同。只要敢签，什么都能试。',
    daily:['公司楼下的招工启事换了第三版，薪水又降了。','实验室半夜还在响，隔壁的循兽叫了一整晚。','报纸说又一项"突破性成果"，配图是烧焦的实验室。','人人都在看终端，只有少数人时不时抬头看看。']
  },
  '玻利瓦尔': {
    climate:'warm',
    settlements:{town:0.55, wild:0.45},

    races: {"佩洛":10,"安努拉":3,"菲林":3,"鲁珀":2,"萨弗拉":2},
    open: 0.15,
    danger:5, group:'south',
    mods:{ vit:4, will:4, wealth:-2 },
    careers:['游击队员','军人','农人','工人','佣兵'],
    infectedPolicy:'mixed',
    desc:'内战打了太久，久到没人记得最初为什么打。',
    daily:['远处的炮声一阵一阵，像有人在敲棺材。','村里又少了三个年轻人，说是去当兵了。','救济粮的队伍里，有人开始卖自己的鞋。','路边有辆烧掉的装甲车，孩子在上面玩。']
  },
  '萨尔贡': {
    climate:'hot',
    settlements:{town:0.35, wild:0.65},

    races: {"瑞柏巴":7,"萨弗拉":6,"阿达克利斯":5,"斐迪亚":4,"安努拉":3,"瓦伊凡":3,"丰蹄":3,"塞拉托":2,"曼提柯":1,"皮洛萨":1,"阿斯兰":0.5},
    open: 0.12,
    danger:4, group:'south',
    mods:{ vit:3, wealth:-1, know:1 },
    careers:['猎人','沙民','商人','农人','匪徒'],
    infectedPolicy:'mixed',
    desc:'王酋、雨林与沙海。地图上的空白比名字多。',
    daily:['商队在城门口歇脚，驼兽身上全是盐霜。','帕夏的税官来了，村里把粮藏进了地窖。','雨林的雾一整夜没散，牧兽叫得很不安。','集市上有个阿达克利斯在卖"雨林里捡的东西"。']
  },
  '萨米': {
    climate:'cold',
    settlements:{wild:1},

    races: {"埃拉菲亚":10,"依特拉":4,"黎博利":3,"萨卡兹":2,"精灵":0.3},
    open: 0.08,
    danger:4, group:'north',
    mods:{ will:6, vit:3, know:1 },
    careers:['猎人','牧民','萨满','佣兵'],
    infectedPolicy:'open',
    desc:'雪原、长夜与邪魔。这里的人不迷信，他们只是知道。',
    daily:['北边的天光亮了一整晚，老人让大家都进屋。','部族里又有人染了病，萨满守着火堆坐了整夜。','雪比往年深，驮兽群往南走了。','树上挂着密文版，是旅人留下的记号，也可能是警告。']
  },
  '伊比利亚': {
    climate:'warm',
    settlements:{town:0.75, wild:0.25},

    races: {"黎博利":8,"阿戈尔":5,"菲林":3,"佩洛":3,"沃尔珀":2},
    open: 0.1,
    danger:4, group:'west',
    mods:{ will:5, vit:2, wealth:-2 },
    careers:['渔民','修士','拾荒','佣兵','商人'],
    infectedPolicy:'quarantine',
    desc:'海、盐与审判庭。岸上的人不敢看海，海里的人不敢上岸。',
    daily:['潮水退去，滩涂上多了一堆不该有的东西。','审判庭的钟敲了三下，渔民都提前收了网。','教堂里在讲"海的慈悲"，听众一个个面无表情。','盐碱地里啥也长不出来，只能晒盐卖盐。']
  },
  '拉特兰': {
    climate:'warm',
    settlements:{mobile:0.5, town:0.5},
    mobileCity:true,

    races: {"萨科塔":10,"黎博利":4,"菲林":2},
    open: 0.06,
    danger:2, group:'west',
    mods:{ fame:5, arts:4, wealth:3 },
    careers:['公证人','修士','乐师','工匠','卫士'],
    infectedPolicy:'quarantine',
    desc:'圣城。钟声、铳械、公证所，还有全泰拉最好的甜品。',
    daily:['晨祷的钟敲过，街上才开始有人。','公证所门口排着队，抱着骨灰盒的那位站了很久。','甜品铺子出了新口味，排队的人比公证所还多。','两个萨科塔在街角吵起来，过一会儿就响起了爆炸声。','万国信使的驮兽车停在驿站，车帘一直没拉开。']
  },
  '炎': {
    climate:'temperate',
    settlements:{mobile:0.55, town:0.45},
    mobileCity:true,

    races: {"龙":6,"丰蹄":4,"阿纳萨":4,"斐迪亚":3,"乌萨斯":3,"菲林":3,"依特拉":2,"麒麟":1},
    open: 0.12,
    danger:2, group:'east',
    mods:{ know:4, wealth:3, arts:2 },
    careers:['镖师','天师','学者','医者','商人'],
    infectedPolicy:'restricted',
    desc:'王朝、天师府与市井。规矩很多，缝隙也很多。',
    daily:['城门口贴了新的告示，围了一圈识字的人在念。','茶楼里说书人讲到兴头上，被巡街的瞪了一眼。','粮价稳了，米铺老板笑得比谁都真诚。','城外的驿道上，商队的车辙压得很深。']
  },
  '东': {
    climate:'temperate',
    settlements:{town:0.8, wild:0.2},

    races: {"鬼":9,"麒麟":2,"阿戈尔":3,"斐迪亚":3,"菲林":2,"鲁珀":2},
    open: 0.1,
    danger:2, group:'east',
    mods:{ fars:3, will:4, arts:2 },
    careers:['藩士','浪人','工匠','商人','乐师'],
    infectedPolicy:'mixed',
    desc:'岛国的雨、刀与家名。地方小，面子大。',
    daily:['雨下了整月，木屋的地板都发霉了。','城下町的夜市开了，灯笼一路挂到河边。','有个浪人在桥头站了一天，没人知道他在等谁。','藩里的账目对不上，有人要掉脑袋。']
  },
  '阿戈尔': {
    climate:'ocean',
    settlements:{mobile:1},

    races: {"阿戈尔":10},
    open: 0.0,
    danger:3, group:'sea',
    mods:{ know:6, arts:4, vit:2, fame:2 },
    careers:['深潜员','学者','深海猎人','医者','军人'],
    infectedPolicy:'open',
    desc:'海面之下。这里的技术比陆地领先一代，代价也比陆地贵。',
    daily:['穹顶的光暗了一格，说是改了能源调配。','斗智场的灯光常亮，门前的人进进出出。','海沟那边的信号断了几天，执政官在商量让人抢修。']
  },
  '卡兹戴尔': {
    climate:'temperate',
    settlements:{town:0.5, wild:0.5},

    races: {"萨卡兹":10},
    open: 0.04,
    danger:5, group:'north',
    mods:{ arts:6, will:5, wealth:-3, fame:-5 },
    careers:['佣兵','术师','匪徒','工匠','拾荒'],
    infectedPolicy:'mixed',
    desc:'萨卡兹的家。家这个字，在这里有点讽刺。',
    daily:['又一支佣兵队出城，回来的人数不会一样。','城墙的缺口补了无数次，又倒了无数次。','有人在炉火边讲述从前的卡兹戴尔，你也分不清哪些是真的。','孩子们在废墟里玩卡片，玩的是"魔王游戏"。']
  },
  '雷姆必拓': {
    climate:'hot',
    settlements:{town:0.8, wild:0.2},

    races: {"卡特斯":9,"萨弗拉":5,"札拉克":5,"菲林":3,"佩洛":3},
    open: 0.12,
    danger:3, group:'north',
    mods:{ vit:5, wealth:1 },
    careers:['矿工','公司职员','工匠','商人'],
    infectedPolicy:'mixed',
    desc:'矿业公司的地方。地面上的城市是给股东看的，地下才是给人住的。',
    daily:['矿上的汽笛响了几声，意思是有人没上来。','公司发了新的安全手册，油墨味还没散。','自来水里全是铁锈味，又有人抱怨新发的头盔不合适。','一批外乡人下了矿，脸都还没认熟。']
  },
  '荒地': {
    climate:'hot',
    settlements:{wild:1},

    races: {"萨卡兹":4,"菲林":3,"鲁珀":3,"佩洛":3,"札拉克":3,"卡特斯":2,"埃拉菲亚":2},
    open: 0.3,
    danger:5, group:'north',
    mods:{ vit:4, will:5, wealth:-3, fame:-2 },
    careers:['流民','佣兵','拾荒','匪徒'],
    infectedPolicy:'open',
    desc:'没有国籍的地方。天灾走哪儿算哪儿，人也一样。',
    daily:['风从早刮到晚，沙子钻进每一个缝。','远处有移动城市的影子，有很多人朝那里去了。','夜里生火要小心，光和烟都会招东西。','一支商队从旁边过，没打招呼。']
  },
  '谢拉格': {
    places:['图里卡姆','希瓦艾什领地','佩尔罗契领地','布朗陶领地','山区','圣山','蔓珠院','谷地','矿区','银心湖','弗根山','三号站台','布里格关口','科林斯镇','佩尔罗契山麓','布朗陶货栈','雪线猎村','猎场','乡下','无名村庄','无名小镇'],
    climate:'cold',
    settlements:{mobile:0, town:0.4, wild:0.6},
    races:{"菲林":6,"乌萨斯":4,"沃尔珀":3,"鲁珀":2,"卡特斯":1,"萨卡兹":1},
    open:0.05,
    danger:2, group:'snow',
    mods:{vit:3,will:3,know:2,wealth:-1},
    careers:['牧民','猎人','工人','商人','修士','卫士','公司职员'],
    infectedPolicy:'mixed',
    desc:'雪山、图里卡姆与三族共治。希瓦艾什、佩尔罗契、布朗陶各据一方，山民住在雪线以上。',
    daily:['图里卡姆的火车进站，三家的车队都停在站前。','圣山的钟声从山脚传到牧场，雪把声音压得很低。','山区下来的猎人用牙兽皮子换盐，没人问他们属于哪一家。','蔓珠院的修士从街上过，没人敢挡路。','布朗陶的账房在货栈核货，希瓦艾什的工人从旁边过。']
  }
};