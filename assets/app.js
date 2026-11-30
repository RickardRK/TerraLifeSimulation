(function () {

"use strict";

/* 纯工具函数，无依赖，数据层也能安全引用 */

function clamp(v        , a        , b        )         {
  return v < a ? a : (v > b ? b : v);
}

/** Fisher–Yates，用状态自带的 rng，保证同 seed 同结果 */
function shuffle   (arr     , s                       )      {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(s.rng() * (i + 1));
    const t = a[i];
    a[i] = a[j];
    a[j] = t;
  }
  return a;
}


                                     

const RACES         =  [
  { n:'菲林',       m:{ fars:6, know:2 },        d:'猫科。手快，话少，耐心差。分布最广的一族。' },
  { n:'鲁珀',       m:{ fars:2, will:4 },        d:'狼。嗅觉和人情都灵。' },
  { n:'佩洛',       m:{ vit:5, will:3 },        d:'犬科。实心眼，扛得住。玻利瓦尔的主体。' },
  { n:'沃尔珀',     m:{ fars:5, know:3 },        d:'狐。算得比谁都快。' },
  { n:'卡普里尼',   m:{ arts:6, know:2 },       d:'羊。源石技艺上的先天偏科，莱塔尼亚的底色。' },
  { n:'埃拉菲亚',   m:{ know:5, will:3 },       d:'鹿。记性好，也稳。萨米的主体。' },
  { n:'黎博利',     m:{ fars:4, know:4 },        d:'羽族。视野比常人宽。' },
  { n:'库兰塔',     m:{ vit:4, vit:4 },         d:'马。跑得远，也跑得久。源于卡西米尔。' },
  { n:'斐迪亚',     m:{ fars:3, arts:2 },        d:'蛇。安静，冷。' },
  { n:'阿达克利斯', m:{ vit:7, fars:-2 },        d:'鳄。力气大，脾气也不小。只在萨尔贡的雨林里成群。' },
  { n:'瓦伊凡',     m:{ vit:4, arts:4 },        d:'亚龙。萨尔贡有瓦伊凡联盟，维多利亚也有。' },
  { n:'乌萨斯',     m:{ vit:6, will:2 },        d:'熊。冬天冻不死。帝国的名字就是他们的名字。' },
  { n:'萨卡兹',     m:{ arts:7, will:3, fame:-6 }, d:'被记住名字的民族，也是被记恨的民族。' },
  { n:'萨科塔',     m:{ fars:3, arts:4, fame:4 }, d:'头顶光环，基本只生在拉特兰。' },
  { n:'阿戈尔',     m:{ know:5, arts:3 },       d:'海底的人。城市建在水下。' },
  { n:'匹特拉姆',   m:{ vit:5, know:3 },        d:'龟。慢，但活得久。', life:12 },
  { n:'杜林',       m:{ know:4, arts:4 },       d:'矮人。住在地底城市，手上一把好活。' },
  { n:'阿斯兰',     m:{ fame:6, will:3 },       d:'狮。维多利亚的王族血统，源头在萨尔贡。' },
  { n:'安努拉',     m:{ fars:4, arts:2 },        d:'蛙。萨尔贡的雨林和玻利瓦尔的沼泽里最多。' },
  { n:'德拉克',     m:{ vit:5, fame:3, arts:5 }, d:'西境的龙。维多利亚旧王座的影子。' },
  { n:'卡特斯',     m:{ fars:5, will:1 },        d:'兔。跑得快，胆子不一定大。雷姆必拓随处可见。' },
  { n:'丰蹄',       m:{ vit:6, know:1 },        d:'牛与驼。米诺斯的骄傲，扛得动也吃得苦。' },
  { n:'札拉克',     m:{ fars:5, know:2 },        d:'啮齿类。在哪儿都能活，在哪儿都不起眼。' },
  { n:'萨弗拉',     m:{ fars:3, will:3 },        d:'蜥蜴。萨尔贡居多。' },
  { n:'阿纳缇',     m:{ fars:4, know:4 },        d:'鼬。山里的手艺人，哥伦比亚的工程师不少。' },
  { n:'瑞柏巴',     m:{ vit:5, fars:1 },          d:'鬣狗。萨尔贡的佣兵与拾荒人多半是这一族。' },
  { n:'曼提柯',     m:{ fars:5, arts:2 },        d:'蝎尾狮身。别人多半只在传闻里见过。' },
  { n:'塞拉托',     m:{ vit:7, fars:-3 },        d:'犀。站着不动也像一堵墙。' },
  { n:'皮洛萨',     m:{ vit:4, will:4 },        d:'树懒。慢得让人着急，但从不着急。' },
  { n:'依特拉',     m:{ fars:2, will:4 },        d:'麝鹿。北方的雪线附近多。' },
  { n:'阿纳萨',     m:{ will:5, arts:3 },        d:'炎国西北荒漠里的旧族，信的是很老的东西。' },
  { n:'鬼',         m:{ vit:5, will:4 },        d:'东国的鬼族。力气大，也认死理。' },
  { n:'龙',         m:{ arts:5, will:4, fame:2 }, d:'东方的龙。炎国的正统，血统本身就是话份。' },
  { n:'麒麟',       m:{ arts:6, know:2 },       d:'炎与东的传说，少见到会被写进书里。' },
  { n:'精灵',       m:{ arts:6, know:5 },       d:'濒临绝灭。萨米的林子里还有几处聚落。', life:25 }
];


/* 国家职业池：唯一来源。LOCAL_CAREERS 提供职业定义，这里只列该国开放哪些职业。
   事件 setter / 本地表 / country 列表 / pack careerIds 必须从这里对齐。 */
const COUNTRY_CAREER_POOLS                           = {
  '乌萨斯': ['军人', '矿工', '农人', '工人', '文官', '商人', '学者'],
  '维多利亚': ['工人', '矿工', '农人', '学者', '商人', '军人', '议员']
};


                                        


/** 首批可玩国家：其余国家的数据/事件保留，但 UI 与随机开局不选。 */
const PLAYABLE_COUNTRIES = ['乌萨斯', '维多利亚', '谢拉格']         ;

const COUNTRIES                          =  {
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
    places:['伦蒂尼姆','小丘郡','乡下','某座移动城市','港口城','卡文迪许','坎伯兰','开斯特','高多汀','斯塔福德','温德米尔','威灵顿','纳斯尔纱','卡拉顿'],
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
    climate:'temperate',
    settlements:{mobile:0.3, town:0.6, wild:0.1},
    mobileCity:true,

    races: {"库兰塔":10,"埃拉菲亚":3,"札拉克":3,"菲林":2,"佩洛":2},
    open: 0.15,
    danger:3, group:'west',
    mods:{ fars:4, fame:3, wealth:2 },
    careers:['骑士','竞技经纪','商人','工匠','佣兵'],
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
    careers:['猎人','牧民','信使','萨满','佣兵'],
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

    races: {"萨科塔":10,"黎博利":4,"菲林":2},
    open: 0.06,
    danger:2, group:'west',
    mods:{ fame:5, arts:4, wealth:3 },
    careers:['公证人','修士','信使','乐师','工匠'],
    infectedPolicy:'mixed',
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
    careers:['矿工','公司职员','信使','工匠','商人'],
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
    careers:['流民','佣兵','拾荒','信使','匪徒'],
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
    careers:['牧民','猎人','工人','商人','修士','信使','卫士','公司职员'],
    infectedPolicy:'mixed',
    desc:'雪山、图里卡姆与三族共治。希瓦艾什、佩尔罗契、布朗陶各据一方，山民住在雪线以上。',
    daily:['图里卡姆的火车进站，三家的车队都停在站前。','圣山的钟声从山脚传到牧场，雪把声音压得很低。','山区下来的猎人用雪兔换盐，没人问他们属于哪一家。','蔓珠院的修士从街上过，没人敢挡路。','布朗陶的账房在货栈核货，希瓦艾什的工人从旁边过。']
  }
};

/* 乌萨斯地理/出身常量：从 misc.ts 抽出，供 CountryPack 和旧代码共用。 */
const URSUS_DISTRICTS = ['圣骏堡', '切尔诺伯格', '泽尔格勒', '布列斯克', '远北矿区', '乌卡边境', '苔原', '乡下', '新城', '无名村庄', '无名小镇', '某座移动城市'];


const MOBILE_PLACES = ['圣骏堡', '切尔诺伯格'];

const URSUS_BIRTH_PLACES = ['无名村庄','无名村庄','无名小镇','无名小镇','某座移动城市','乡下','乡下','苔原','乌卡边境','远北矿区','圣骏堡','切尔诺伯格'];

const DISTRICTS_DAILY                           = {
  '圣骏堡': ['宫墙外的钟一天响三次，宫里的事没人说得清。', '面包房门口排着队，队伍里有穿军装的。', '街口设了卡，排队的人把帽子都压得很低。'],
  '切尔诺伯格': ['厂区的灯一直亮到后半夜，换班的人排着队出厂门。', '城外的地块又在挪，说是要避开天灾区。'],
  '远北矿区': ['极夜还没过去，换班的人打着手电走。', '井口的风带着硫味，吸一口就想咳。', '矿区的喇叭又在念伤亡名单，念到一半停了电。'],
  '乌卡边境': ['关卡开了半天又关了，商队堵在路上。', '驻军换防，镇上难得热闹一天。'],
  '苔原': ['雪化了一层又冻上，走一步滑半步。', '牧人赶着驮兽群往南，说今年的风不对劲。'],
  '卡拉顿': ['源石锅炉的轰鸣声一天到晚不停，烟囱上方的烟没散过。', '感染者工厂换班的时候，街上一下子挤满了人。'],
  '小丘郡': ['郡里的轻工厂早早开了门，烟不大，但一直在冒。', '去伦蒂尼姆的车一天两班，晚的那班总有人赶不上。'],
  '伦蒂尼姆': ['城门口排着队，进出的都要报名字。', '圣王会那边又贴了新告示，看的人不多。'],
  '无名村庄': ['村里的牙兽叫了一夜，早上看，少了两只羽兽。', '谁家娶媳妇，半个村子都去了。'],
  '无名小镇': ['镇上的集市一个月开两次，卖的东西都差不多。', '镇口的路牌被风刮掉了，没人重钉。'],
  '某座移动城市': ['你在这里生活了这么久，也没听人说过这座城叫什么名字。', '城在册子上有个编号，没人念过它的名字。', '城挪过三次，每次都有人下错站。'],
  '乡下': ['地里的活不等人，天不亮就得下田。', '村里来了收粮的，价钱压得很低。', '雪压塌了半边屋顶，一家人挤在炉子边上。'],
  '新城': ['新城的楼还没盖完，脚手架一直没拆。', '旧城那边还封着，说是要清污染，谁都不许进。'],
  '泽尔格勒': ['城里到处是研究所的牌子，门口都有人站岗。', '招工的人说，来这里干活的人，体检要过三遍。'],
  '布列斯克': ['女大公的施粥棚每天开两个时辰，队伍从广场排到河边。', '城里的墙上刷着「仁慈」两个字，刷得很新。']
};

/* 乌萨斯的地区清单（迁移用） */

/* 世界事件的「彩蛋」：年份对得上时，偶尔混进日常句——不写日期，只写听说 */


/* 谢拉格身份与地理：三大家族为主，非家族/山民为辅。
   canon：图里卡姆是最大城市与对外关口（实质首都），希瓦艾什/佩尔罗契/布朗陶三族领地，
   圣山/蔓珠院是宗教中心，不是第四家族领地。 */
                                                               

                               
               
                                          
                        
                   
                               
                         
               
 

const KJ_FAMILIES                                                      = [
  { key: '希瓦艾什', name: '希瓦艾什家', desc: '铁路、工厂与图里卡姆。恩希欧迪斯把谢拉格往外面推。' },
  { key: '佩尔罗契', name: '佩尔罗契家', desc: '北部的平原、溪地与大半湖区，三族中面积最大；旧军与圣山护卫也归他们。' },
  { key: '布朗陶', name: '布朗陶家', desc: '西部林地与毛皮是底子，货栈和账本是手段。菈塔托丝知道每一车货从哪来。' },
  { key: '山民', name: '山民', desc: '雪线以上的猎人、向导和在三族以外的人。' }
];

const KJ_REGIONS                 = [
  { name: '图里卡姆', kind: 'capital', places: ['图里卡姆', '图里卡姆工业区', '图里卡姆关口', '三号站台'], birthPlaces: ['图里卡姆', '图里卡姆工业区', '图里卡姆关口', '三号站台'], desc: '谢拉格最大的城市、唯一对外关口与喀兰贸易总部；地处希瓦艾什领地东南部，三族都在这里有铺面。' },
  { name: '希瓦艾什领地', kind: 'family', family: '希瓦艾什', places: ['谷地', '矿区', '银心湖', '布里格关口'], birthPlaces: ['谷地', '矿区', '银心湖'], desc: '东南部的谷地与矿区，铁路与工厂最密；谷地和矿区的统辖权是 1097 年议会的焦点。' },
  { name: '佩尔罗契领地', kind: 'family', family: '佩尔罗契', places: ['佩尔罗契山麓', '佩尔罗契平原', '溪地', '佩尔罗契湖区', '圣山', '蔓珠院', '弗根山'], birthPlaces: ['佩尔罗契山麓', '佩尔罗契平原', '溪地', '佩尔罗契湖区', '弗根山'], desc: '北部的平原、溪地与大半湖区，三族中面积最大；圣山与蔓珠院在此，佩尔罗契家提供护卫。' },
  { name: '布朗陶领地', kind: 'family', family: '布朗陶', places: ['布朗陶林地', '布朗陶货栈', '科林斯镇', '布朗陶湖畔'], birthPlaces: ['布朗陶林地', '布朗陶货栈', '科林斯镇', '布朗陶湖畔'], desc: '西部林地与毛皮是底子，货栈和账本是手段；货从这儿进，账也从这儿过。' },
  { name: '山区', kind: 'mountain', places: ['雪线猎村', '猎场', '无名村庄', '无名小镇'], desc: '雪线以上。山民、猎人和传说中的山雪鬼都在这片山里。' }
];

const KJ_REGION_NAMES = KJ_REGIONS.map(r => r.name);
const KJ_ALL_PLACES = [...new Set(KJ_REGIONS.flatMap(r => r.places))];
const KJ_PLACE_REGION                         = Object.fromEntries(
  KJ_REGIONS.flatMap(r => r.places.map(p => [p, r.name]                    ))
);
const KJ_PLACE_SETTLEMENT                                  = {
  '图里卡姆': 'town', '图里卡姆工业区': 'town', '图里卡姆关口': 'town', '三号站台': 'town',
  '谷地': 'wild', '矿区': 'wild', '银心湖': 'wild',
  '佩尔罗契山麓': 'wild', '佩尔罗契平原': 'wild', '溪地': 'wild', '佩尔罗契湖区': 'wild', '弗根山': 'wild',
  '圣山': 'wild', '蔓珠院': 'wild',
  '布朗陶林地': 'wild', '布朗陶货栈': 'town', '布里格关口': 'town', '科林斯镇': 'town', '布朗陶湖畔': 'wild',
  '雪线猎村': 'wild', '猎场': 'wild', '无名村庄': 'wild', '无名小镇': 'town'
};

/** 圣山/蔓珠院是宗教圣地，不作为出生点或普通迁移目的地。 */
const KJ_SACRED_PLACES = ['圣山', '蔓珠院'];
const KJ_MIGRATION_PLACES = [...new Set([
  ...KJ_REGION_NAMES,
  ...KJ_ALL_PLACES.filter(p => !KJ_SACRED_PLACES.includes(p))
])];

                                 
                       
                             
                      
                   
                
 

/* 三大家族 70%，山民 30%。
   家族出身不等于贵族：依附民/佃户/工匠占多数，嫡系旁支才是贵族。
   出生点只取居住地，圣山/蔓珠院由事件进入，不作为随机出生地。 */
function rollKjeragIdentity(rng              , pick                  )                 {
  const roll = rng();
  let family              ;
  if (roll < 0.24) family = '希瓦艾什';
  else if (roll < 0.47) family = '佩尔罗契';
  else if (roll < 0.70) family = '布朗陶';
  else family = '山民';

  if (family === '山民') {
    const r = KJ_REGIONS.find(x => x.kind === 'mountain') ;
    return { family, estate: '平民', wealthLevel: 0 + Math.floor(rng() * 3), district: r.name, place: pick(r.birthPlaces || r.places) };
  }

  const home = KJ_REGIONS.find(r => r.family === family) ;
  const capital = KJ_REGIONS.find(r => r.kind === 'capital') ;
  const r = rng() < 0.25 ? capital : home;
  const tier = rng();
  let estate                          ;
  let wealthLevel        ;
  if (tier < 0.12) {
    estate = '贵族';
    wealthLevel = 5 + Math.floor(rng() * 4);
  } else if (tier < 0.85) {
    estate = '平民';
    wealthLevel = 1 + Math.floor(rng() * 3);
  } else {
    estate = '贫民';
    wealthLevel = 0;
  }
  return { family, estate, wealthLevel, district: r.name, place: pick(r.birthPlaces || r.places) };
}

function kjeragFamilyLabel(family        )         {
  return family ? (family === '山民' ? '山民' : family + '家') : '山民';
}


                                                               

                            
                   
                 
                  
                           
                       
                      
                  
 

                                   
                     
                 
 

                             
               
                                                    
                  
                   
                
 

                                  
                                                                                                 
                                              
                                                                
                                            
                                                                      
                                 
                                                                        
                                    
 

                                   
                        
                                       
                                
                                                                      
                                       
                                                    
                                   
                      
                          
                                        
                                       
                                         
                                     
                                                
                           
                                      
                               
                                            
 

                                 
                                          
                                                                        
                              
                                        
                          
                                           
                                    
                                                                  
 

                              
             
                                
               
                    
                             
                               
                       
                         
                                
                                                        
                              
                       
                                 
                                                    
                           
 



                                            

const KJERAG_PACK              = {
  id: 'kjerag',
  name: '谢拉格',
  playable: true,
  eventPrefix: 'kjerag_',
  identity: {
    rollBirth: (rng, pick) => rollKjeragIdentity(rng, pick)
  },
  geography: {
    regions: KJ_REGIONS.map(r => ({ name: r.name, kind: r.kind, family: r.family, places: r.places, desc: r.desc })),
    ownsPlace: (place) => [...KJ_REGION_NAMES, ...KJ_ALL_PLACES].includes(place),
    exilePlace: '无名村庄',
    placesAt: () => [...new Set([...KJ_REGION_NAMES, ...KJ_ALL_PLACES])],
    migrationPlaces: () => [...KJ_MIGRATION_PLACES],
    initialSettlement: (place) => KJ_PLACE_SETTLEMENT[place] || 'wild',
    settlementOf: (place) => KJ_PLACE_SETTLEMENT[place],
    dailyLines: (s) => s.settlement === 'wild' ? [
      '风从雪线那边刮过来，带着碎冰，打在脸上像细针。',
      '雪把路盖住了，没人知道下面踩的是石头还是空洞。',
      '山里的夜长，火堆边的人说话都压得很低。'
    ] : []
  },
  careerIds: ['牧民','猎人','工人','商人','修士','信使','卫士','公司职员'],
  timeline: { openness: 0.2, neighbors: ['维多利亚','哥伦比亚','卡西米尔','莱塔尼亚'] },
  campaignIds: ['kjerag_assembly'],
  eventAllowed: (e, s) => {
    /* 谢拉格没有可移动城市；通用天灾事件一律不刷，本地只保留雪崩。 */
    if (e.disaster) return false;
    /* 通用职业日常带乌萨斯工头/黑货口吻，谢拉格用本地职业线替换。 */
    if (e.id === 'career_shift' || e.id === 'career_deal') return false;
    return true;
  }
};


                                            
                                            





const URSUS_PACK              = {
  id: 'ursus',
  name: '乌萨斯',
  playable: true,
  eventPrefix: 'ursus_',
  careerIds: [...COUNTRY_CAREER_POOLS['乌萨斯']],
  timeline: { openness: 0.3, neighbors: ['萨米','卡西米尔','莱塔尼亚','炎'] },
  campaignIds: ['zerograd_joint','chernobog','zerograd','zerograd_taint','zerograd_mutation','katorga','chernobog_civil','tulin_camp','miner_camp','blade_camp','north_mine','bloodpeak','rebellion','peterheim','katorga_wall','uka_farm','capital_coup','new_ursus_order','hilda_march','coffin_lab','forward'],
  identity: {
    rollBirth: (rng, pick, opts) => {
      let district = pick(URSUS_BIRTH_PLACES);
      if (district === '切尔诺伯格' && (opts?.birthYear || 0) >= 1097) district = '新城';
      return { district };
    },
    forcedRace: (rng, estate) => estate === '贵族' && rng() > 0.08 ? '乌萨斯' : '',
    careerStartTier: (career, estate) => career === '军人' && estate === '贵族' ? 1 : 0,
    birthTags: (rng, district) => ['某座移动城市','无名小镇'].includes(district)
      ? [RANDOM_TAG_POOL[Math.floor(rng() * RANDOM_TAG_POOL.length)]]
      : []
  },
  history: {
    normalizePlace: (s, phase) => {
      if (phase === 'early') {
        if (s.alive && !s.campaign && s.place === '泽尔格勒' && s.year < 1101 &&
            !s.has('zerograd') && !s.has('tulin') && !['图林追随者','整合运动'].includes(s.career)) {
          s.place = '乡下';
        }
        return;
      }
      if (phase === 'late') {
        if (s.alive && !s.campaign && s.place === '切尔诺伯格' &&
            (s.year > 1097 || (s.year === 1097 && s.month >= 2))) {
          s.place = '新城';
          s.settlement = 'town';
          if (!s.has('moved_chernobog')) {
            s.flag('moved_chernobog');
            s.logYear('切尔诺伯格已经不能住人。你搬到了旧城旁的新城。', 'milestone');
          }
        }
        if (s.place === '泽尔格勒' && (s.year >= 1103 || (s.year === 1102 && s.month >= 2))) s.place = '乡下';
      }
      if (phase === 'year' && s.place === '泽尔格勒' && (s.year >= 1103 || (s.year === 1102 && s.month >= 2))) s.place = '乡下';
    },
    yearWar: (s) => {
      if (s.alive && s.career === '军人' && s.year >= 1094 && s.year <= 1103) {
        const p = 0.02 + (s.year >= 1101 ? 0.03 : 0) + (s.stats.vit < 30 ? 0.02 : 0);
        if (s.chance(p)) return '阵亡于乌萨斯的战事';
      }
      return null;
    },
    assignArmy: (s) => {
      if (s.career === '军人' && !s.army && s.age >= 21) {
        const alive = ARMIES.filter(a => !a.until || s.year <= a.until);
        const a = alive[Math.floor(s.rng() * alive.length)];
        return { army: a.id, log: '军务处把你分到了' + a.id + '。' + a.desc };
      }
      return null;
    }
  },
  geography: {
    regions: [{ name: '乌萨斯', kind: 'other', places: URSUS_DISTRICTS }],
    placesAt: (year) => URSUS_DISTRICTS.filter(d => {
      if (d === '新城') return year >= 1097;
      if (d === '切尔诺伯格') return year <= 1096;
      if (d === '泽尔格勒') return year >= 1101 && year <= 1102;
      return true;
    }),
    isMobile: (place) => MOBILE_PLACES.includes(place),
    ownsPlace: (place) => URSUS_DISTRICTS.includes(place),
    foreignOwnsPlace: (place) => ['圣骏堡','切尔诺伯格','泽尔格勒','布列斯克','远北矿区','苔原','乌卡边境'].includes(place),
    dailyLines: (s) => {
      if (s.place === '泽尔格勒' && (s.year >= 1103 || (s.year === 1102 && s.month >= 2))) return ['石墙塌了一半，剩下的部分还在发烫。', '城里没有人，只有没关掉的机器在响。'];
      if (s.place === '切尔诺伯格' && s.year >= 1097) return ['废墟里没什么活物，除了人。', '风把灰吹进屋里，早上要扫一遍。'];
      if (s.place && DISTRICTS_DAILY[s.place]) return [...DISTRICTS_DAILY[s.place]];
      return [];
    },
    initialSettlement: (place) => MOBILE_PLACES.includes(place) ? 'mobile' : (place === '苔原' || !place ? 'wild' : 'town'),
    settlementOf: (place, s        ) => {
      if (MOBILE_PLACES.includes(place) || place === '某座移动城市' || s?.settlement === 'mobile') return 'mobile';
      if (['苔原','远北矿区','乌卡边境','乡下','无名村庄'].includes(place)) return 'wild';
      if (!place) return 'wild';
      return 'town';
    }
  }
};


                                            





const DUCHY_BIAS                         = {
  '开斯特': 1, '卡文迪许': 1, '坎伯兰': 1,
  '高多汀': 0, '温德米尔': 0, '威灵顿': 0, '斯塔福德': 0,
  '乡下': -1, '无名村庄': -1, '无名小镇': 0, '某座移动城市': 0
};

const VICTORIA_PACK              = {
  id: 'victoria',
  name: '维多利亚',
  playable: true,
  eventPrefix: 'vic_',
  careerIds: [...COUNTRY_CAREER_POOLS['维多利亚']],
  timeline: { openness: 0.65, neighbors: ['谢拉格','莱塔尼亚'] },
  campaignIds: ['small_hill','small_hill_siege','reunion_londinium_camp','small_hill_deep','royal_tomb','ghost_hat','steam_knight','parliament_vote','londinium_joint','steam_armor','londinium_after','tara_rise','karatown','tara_home','tara_coup','deep_pool_camp','sarkaz_retreat','londinium_1099'],
  identity: {
    rollBirth: (rng, pick, opts) => {
      /* 保留旧行为：有外部 place 时先落到“乡下”，随后由 createLife 覆盖；
         没有 place 才抽 VICTORIA_PLACES。 */
      if (opts?.place) return { district: '乡下' };
      return { district: VICTORIA_PLACES[Math.floor(rng() * VICTORIA_PLACES.length)] };
    },
    birthTags: (rng, district) => ['某座移动城市','无名小镇'].includes(district)
      ? [RANDOM_TAG_POOL[Math.floor(rng() * RANDOM_TAG_POOL.length)]]
      : []
  },
  history: {
    monthlyWar: (s) => {
      if (s.alive && s.career === '军人' && s.year === 1098 && s.month >= 7 && s.month <= 10) {
        const p = 0.04 + (s.stats.vit < 30 ? 0.02 : 0);
        if (s.chance(p)) return '阵亡于维多利亚的战事';
      }
      return null;
    },
    assignArmy: (s) => {
      if (s.career === '军人' && !s.army && s.age >= 21) {
        return { army: '城防军', log: '城防军的册子把你补了进去。你没有选公爵，先守着这座城。' };
      }
      return null;
    }
  },
  geography: {
    regions: [{ name: '维多利亚', kind: 'other', places: COUNTRIES['维多利亚'].places || [] }],
    placesAt: () => [...(COUNTRIES['维多利亚'].places || [])],
    wealthBias: (district) => DUCHY_BIAS[district] || 0,
    isMobile: () => true,
    ownsPlace: (place) => !!place && (place.includes('·') || (COUNTRIES['维多利亚'].places || []).includes(place)),
    foreignOwnsPlace: (place) => !!place && place.includes('·'),
    dailyLines: (s) => {
      if (!s.place) return [];
      const region = regionOf(s.place);
      return VICTORIA_DAILY[region] ? [...VICTORIA_DAILY[region]] : [];
    }
  }
};


                                           




                                           

const PACKS                              = {
  '谢拉格': KJERAG_PACK,
  '乌萨斯': URSUS_PACK,
  '维多利亚': VICTORIA_PACK
};

function getPack(country        )                          {
  return PACKS[country];
}

/** 地名属于哪个国家 pack；没有归 pack 的地名返回 undefined。 */
function placeOwner(place        , currentCountry         )                     {
  if (!place) return undefined;
  /* 先看当前国家自己的地名：乡下/无名村庄这种通用名可能被多个 pack 声明 */
  if (currentCountry) {
    const current = PACKS[currentCountry];
    if (current?.geography?.ownsPlace?.(place)) return currentCountry;
  }
  for (const [country, pack] of Object.entries(PACKS)) {
    if (country === currentCountry) continue;
    if (pack.geography?.foreignOwnsPlace?.(place)) return country;
  }
  return undefined;
}


                                       

const CAREERS                         =  {
  /* —— 通用 —— */
  '矿工':   { stages:['矿工学徒','矿工','老矿工','矿脉领班'],       stat:'vit',  pay:2, desc:'往地底走，靠命换钱。' },
  '军人':   { stages:['新兵','士兵','军士','军官'],                 stat:'vit',  pay:2, desc:'国家的刀，服从是第一课。' },
  '佣兵':   { stages:['散兵','佣兵','老兵','队长'],                 stat:'vit',  pay:2, desc:'把命租出去，按天结算。' },
  '农人':   { stages:['帮工','农人','老农','庄园管事'],             stat:'vit',  pay:1, desc:'看天吃饭，天不太讲道理。' },
  '工匠':   { stages:['学徒','工匠','巧匠','工头'],                 stat:'know', pay:2, desc:'手上过得去，日子就过得去。' },
  '商人':   { stages:['伙计','行商','商人','商队主'],               stat:'know', pay:3, desc:'低买高卖，别问货从哪来。' },
  '匪徒':   { stages:['扒手','混混','匪徒','头目'],                 stat:'fars',  pay:1, desc:'来钱快，去得也快。' },
  '猎人':   { stages:['猎童','猎人','老猎人','猎队长'],             stat:'fars',  pay:1, desc:'跟野兽讲道理没用，只能比它快。' },
  '流民':   { stages:['流民','跑单帮','老江湖','地头蛇'],           stat:'will', pay:0, desc:'没有地址的人。' },
  '信使':   { stages:['跑腿','信使','老信使','驿站长'],             stat:'fars',  pay:1, desc:'路是你的工位，天气是你的老板。' },
  '拾荒':   { stages:['拾荒','老拾荒','废土客','回收商'],           stat:'fars',  pay:1, desc:'别人丢掉的东西养活你。' },
  '渔民':   { stages:['帮工','渔民','老渔','船主'],                 stat:'vit',  pay:1, desc:'出海的人，回来才算数。' },
  '修士':   { stages:['杂役','修士','执事','主教'],                 stat:'will', pay:1, desc:'把疑问交给教义。' },
  '医者':   { stages:['学徒','医者','良医','主治'],                 stat:'know', pay:2, desc:'能治别人，未必治得了自己。' },
  '乐师':   { stages:['琴童','乐师','名手','首席'],                 stat:'arts', pay:1, desc:'靠别人的耳朵吃饭。' },

  /* —— 学院 / 企业（两条线刻意分开） —— */
  '学者':   { stages:['旁听生','助教','讲师','教授'],               stat:'know', pay:2, desc:'在学院里教书，靠论文和资历往上爬。' },
  '研究员': { stages:['实验助理','研究员','项目主管','首席研究员'], stat:'know', pay:4, desc:'给公司做项目，数据比人重要。' },

  /* —— 法术 / 宗教 —— */
  '术师':   { stages:['学徒','术师','高阶术师','大术师'],           stat:'arts', pay:2, desc:'源石技艺是一门手艺，也是一张病危通知。' },
  '天师':   { stages:['童子','术士','天师','大天师'],               stat:'arts', pay:2, desc:'替人挡灾，先得自己不怕。' },
  '萨满':   { stages:['学徒','萨满','老萨满','部族长老'],           stat:'will', pay:1, desc:'你比谁都清楚雪里有什么。' },
  '公证人': { stages:['见习','公证人','执行者','厅员'],             stat:'know', pay:3, desc:'替规则跑腿，手上也带着铳。' },
  '铳骑':   { stages:['见习铳骑','铳骑','首席铳骑','教宗铳骑'],     stat:'vit',  pay:3, rare:1, desc:'守护铳不是用来装饰的。' },

  /* —— 武人 —— */
  '骑士':   { stages:['侍从','骑士','名骑士','冠军'],               stat:'vit',  pay:2, desc:'掌声和骨折，一样多。' },
  '卫士':   { stages:['民兵','卫士','卫队长','山门守将'],           stat:'vit',  pay:1, desc:'守的不是门，是后面的人。' },
  '浪人':   { stages:['浪人','游士','剑客','剑豪'],                 stat:'fars',  pay:1, desc:'刀跟着人走。' },
  '藩士':   { stages:['足轻','藩士','家老','藩主'],                 stat:'vit',  pay:1, desc:'吃藩里的米，替藩里办事。' },
  '镖师':   { stages:['趟子手','镖师','总镖头','镖局主'],           stat:'vit',  pay:2, desc:'货在人在，货丢人丢。' },
  '游击队员':{ stages:['新兵','游击队员','小队长','指挥'],          stat:'fars',  pay:0, desc:'没有军饷，只有理由。' },
  '王庭侍从':{ stages:['杂役','侍从','王庭卫士','王庭之刃'],        stat:'vit',  pay:1, rare:1, desc:'替王庭做事，名字不留档。' },

  /* —— 地方 —— */
  '拓荒者': { stages:['拓荒队员','拓荒者','拓荒队长','拓荒承包商'], stat:'vit',  pay:2, desc:'跟政府或公司签合同，去地块外种地、开矿、修站。' },
  '工人':   { stages:['临时工','工人','技工','工头'],               stat:'vit',  pay:2, desc:'机器的另一头是人。' },
  '牧民':   { stages:['牧童','牧民','老牧人','牧场主'],             stat:'vit',  pay:1, desc:'跟着水草走，不跟着国家走。' },
  '沙民':   { stages:['沙民','向导','沙队头人','绿洲主'],           stat:'will', pay:1, desc:'沙海里认路，比什么都值钱。' },
  '清道夫': { stages:['跑腿','清道夫','老手','掌柜'],               stat:'fars',  pay:2, desc:'家族有事，你到得比谁都快。' },
  '竞技经纪':{ stages:['跑腿','经纪人','大经纪人','合伙人'],        stat:'know', pay:3, desc:'你买的是别人的命，赚的是差价。' },
  '公司职员':{ stages:['文员','职员','部门主管','经理'],            stat:'know', pay:3, desc:'报表、指标、和你没关系的大生意。' },
  '深潜员': { stages:['见习深潜员','深潜员','深潜队长','首席深潜员'],stat:'know', pay:3, rare:1, desc:'往下走七十二小时，再上来。' },
  '水手':   { stages:['见习','水手','舵手','船长'],                 stat:'vit',  pay:2, desc:'船比人可靠。' },
  '工头':   { stages:['带班','工头','总管','把总'],                   stat:'will', pay:2, desc:'站在工人和上头之间的那个位置。' },
  '深海猎人': { stages:['见习猎人','深海猎人','猎队长','深海猎人头领'], stat:'vit', pay:3, rare:1, desc:'下去的人，回来的比不回来的少。' },
  '起义矿工': { stages:['罢工矿工','起义矿工','矿工代表','矿工领袖'], stat:'will', pay:1, desc:'矿灯戴在头上，名单记在心里。' },
  '学生':     { stages:['旁听生','学生','学生代表','学生领袖'], stat:'know', pay:0, desc:'课停了，人没散。' },
  '图林追随者': { stages:['追随者','护灯人','小队骨干','图林之手'], stat:'will', pay:1, desc:'她说图林是一个位置，不是一个人。' },
  '希尔达追随者': { stages:['追随者','追随者','追随者','追随者'], stat:'will', pay:0, flat:1, desc:'跟着希尔达的人。收留没地方去的人，也替他们挡门。' },
  '王庭军':   { stages:['征召兵','王庭兵','王庭老兵','王庭军官'], stat:'vit', pay:1, desc:'萨卡兹的王庭军团。伦蒂尼姆的街，是他们用刀量出来的。' },
  '深池':     { stages:['影子','火种','执火者','深池之手'], stat:'will', pay:1, desc:'塔拉的火。烧穿那座虚假的庞然大物。' },
  '自救军':   { stages:['联络员','队员','小队头','带路人'], stat:'fars', pay:0, desc:'伦蒂尼姆市民自救军。救出那一个个我们熟悉的、活生生的人。' },
  '内卫':     { stages:['内卫','内卫','内卫','内卫'], stat:'will', pay:6, desc:'军中称「皇帝的利刃」。名字留在册子上，不留在人嘴里。' },
  '整合运动': { stages:['新血','队员','小队头目','干部'], stat:'will', pay:1, desc:'袖标是橙色的，死后不立碑。' },
  '文官':   { stages:['文书','书记','科长','次长'],                 stat:'know', pay:2, desc:'不靠血统，靠有人替你说话。' },
  '议员':   { stages:['助理','秘书','议员','大臣'],                 stat:'fame', pay:3, desc:'议会里说话要有人听。' },
  '干员':   { stages:['实习干员','外勤干员','资深干员','精英干员'], stat:'vit',  pay:2, desc:'罗德岛。有编制，也有死亡率。' }
};


                                           

/* 三大类：战斗、经营、政治。用于事件归属与成长权重，
   也是后面「成年后选职业 → 进事件链 → 出大事件」的地基。 */
const CAREER_TYPE                             = {
  /* 战斗 */
  '军人': 'combat', '佣兵': 'combat', '骑士': 'combat', '匪徒': 'combat', '猎人': 'combat',
  '游击队员': 'combat', '整合运动': 'combat', '内卫': 'combat', '自救军': 'combat', '深池': 'combat', '王庭军': 'combat', '希尔达追随者': 'politics', '起义矿工': 'combat', '学生': 'politics', '图林追随者': 'combat', '铳骑': 'combat', '卫士': 'combat', '藩士': 'combat', '浪人': 'combat',
  '镖师': 'combat', '清道夫': 'combat', '深海猎人': 'combat', '水手': 'combat', '干员': 'combat',
  '王庭侍从': 'combat',

  /* 经营 */
  '商人': 'trade', '工匠': 'trade', '矿工': 'trade', '农人': 'trade', '牧民': 'trade',
  '渔民': 'trade', '信使': 'trade', '拾荒': 'trade', '工人': 'trade', '研究员': 'trade',
  '学者': 'politics', '医者': 'politics', '教师': 'politics', '拓荒者': 'trade',
  '公司职员': 'trade', '深潜员': 'trade', '竞技经纪': 'trade',

  /* 政治 */
  '文官': 'politics', '议员': 'politics', '乐师': 'trade', '术师': 'trade',
  '公证人': 'politics', '修士': 'politics', '天师': 'politics', '萨满': 'politics',
  '工头': 'politics', '流民': 'other'
};

function careerTypeOf(id        )             {
  return CAREER_TYPE[id] || 'other';
}


                                                    

/* 本地化职业表：每个国家的基础职业、本地叫法、四级晋升名、待遇与入门闸门。
   属性是闸门（达不到进不去 / 升不上去），收入按等级发。 */
                              
                                              
                                     
                                           
                                        
                                    
                   
                                                 
                       
                  
                         
                    
               
 

const LOCAL_CAREERS                                = {
  '乌萨斯': [
    { id: '军人', local: '军中序列', stages: ['新兵', '军士', '少校', '上校'], pay: [2, 3, 5, 8], stat: 'vit', type: 'combat',
      gate: { stat: 'vit', min: 45 }, note: '帝国养着太多兵，进得去，往上走要命。' },
    { id: '矿工', local: '矿上', stages: ['矿工', '带班', '工段长', '矿场管事'], pay: [1, 2, 3, 5], stat: 'vit', type: 'trade',
      gate: { stat: 'vit', min: 40 }, places: ['远北矿区', '乡下', '新城', '无名村庄', '无名小镇'], note: '远北的矿吃人，也养人。' },
    { id: '农人', local: '村社', stages: ['佃农', '自耕农', '村社头人', '地主'], pay: [1, 1, 2, 4], stat: 'will', type: 'trade',
      gate: { stat: 'will', min: 35 }, places: ['乡下', '无名村庄'], note: '地不是你的，收成有一半也不是。' },
    { id: '工人', local: '厂里', stages: ['临时工', '工人', '技工', '车间主管'], pay: [1, 2, 3, 5], stat: 'vit', type: 'trade',
      gate: { stat: 'vit', min: 35 }, places: ['圣骏堡', '切尔诺伯格', '新城', '泽尔格勒', '布列斯克', '乌卡边境', '无名小镇', '某座移动城市'], note: '圣骏堡的厂子按钟点算人。' },
    { id: '文官', local: '官署', stages: ['文书', '书记', '科长', '司长'], pay: [2, 3, 5, 8], stat: 'know', type: 'politics',
      gate: { stat: 'fame', min: 4 }, places: ['圣骏堡', '切尔诺伯格', '新城', '泽尔格勒', '无名小镇'], note: '不靠血统，靠有人替你说话。' },
    { id: '商人', local: '铺子', stages: ['挑担的', '坐商', '行商', '大商'], pay: [1, 3, 5, 8], stat: 'fame', type: 'trade',
      estate: '贵族', gate: { stat: 'wealth', min: 1 }, places: ['圣骏堡', '切尔诺伯格', '新城', '布列斯克', '无名小镇', '某座移动城市'],
      note: '军需、粮行、皮货。在乌萨斯，铺子得挂在某个贵族的名字底下才开得下去。' }
  ],

  '维多利亚': [
    { id: '工人', local: '厂里', stages: ['学徒', '工人', '技工', '工会干事'], pay: [1, 2, 3, 5], stat: 'vit', type: 'trade',
      gate: { stat: 'vit', min: 35 }, places: ['伦蒂尼姆', '高多汀', '斯塔福德', '卡拉顿', '小丘郡', '乡下', '无名小镇', '某座移动城市'], note: '伦蒂尼姆的厂子会选代表，也会记名字。' },
    { id: '矿工', local: '矿上', stages: ['矿工', '带班', '工段长', '矿场管事'], pay: [1, 2, 3, 5], stat: 'vit', type: 'trade',
      gate: { stat: 'vit', min: 40 }, places: ['斯塔福德', '乡下', '无名小镇', '某座移动城市'], note: '塔拉的煤与铁，从矿口一直运到伦蒂尼姆。' },
    { id: '农人', local: '村社', stages: ['佃农', '自耕农', '村社头人', '地主'], pay: [1, 1, 2, 4], stat: 'will', type: 'trade',
      gate: { stat: 'will', min: 35 }, places: ['小丘郡', '乡下', '无名村庄'], note: '小丘郡的田，一半种粮，一半种给城里人看。' },
    { id: '学者', local: '学院', stages: ['旁听生', '助教', '讲师', '学会会员'], pay: [1, 3, 5, 8], stat: 'know', type: 'trade',
      gate: { stat: 'know', min: 50 }, places: ['伦蒂尼姆', '坎伯兰', '开斯特', '无名小镇'], note: '学院的门开着，台阶上全是背书的人。' },
    { id: '商人', local: '商行', stages: ['伙计', '商人', '进出口商', '董事'], pay: [1, 3, 6, 10], stat: 'fame', type: 'trade',
      gate: { stat: 'wealth', min: 2 }, places: ['开斯特', '卡文迪许', '某座移动城市'], note: '港口与铁路，两头都有人收钱。' },
    { id: '军人', local: '军中', stages: ['列兵', '中士', '上尉', '上校'], pay: [1, 2, 4, 7], stat: 'vit', type: 'combat',
      gate: { stat: 'vit', min: 45 }, places: ['温德米尔', '威灵顿', '斯塔福德', '高多汀', '乡下'], note: '大公们的兵，打谁要看谁出钱。' },
    { id: '议员', local: '议会', stages: ['助理', '秘书', '议员', '大臣'], pay: [2, 4, 7, 12], stat: 'fame', type: 'politics',
      gate: { stat: 'fame', min: 4 }, places: ['伦蒂尼姆', '坎伯兰', '开斯特'], note: '议会里说话要有人听，先得有人认得你。' }
  ],

  '莱塔尼亚': [
    { id: '乐师', local: '乐团', stages: ['学徒', '乐师', '首席', '宫廷乐长'], pay: [1, 2, 5, 9], stat: 'arts', type: 'trade',
      gate: { stat: 'arts', min: 45 }, note: '在这里，一个音站不站得住，决定你站不站得住。' },
    { id: '术师', local: '高塔', stages: ['学徒', '术师', '高塔术师', '大术师'], pay: [2, 3, 6, 10], stat: 'arts', type: 'trade',
      gate: { stat: 'arts', min: 55 }, note: '高塔只收能立住术式的人。' },
    { id: '学者', local: '学院', stages: ['学生', '学者', '讲师', '高塔之主'], pay: [1, 3, 5, 8], stat: 'know', type: 'trade',
      gate: { stat: 'know', min: 45 }, note: '选帝侯养学者，也养学者的敌人。' },
    { id: '工匠', local: '工坊', stages: ['学徒', '工匠', '师傅', '大匠'], pay: [1, 2, 4, 6], stat: 'fars', type: 'trade',
      gate: { stat: 'fars', min: 35 }, note: '做乐器的、做术式载体的，都叫工坊。' },
    { id: '文官', local: '选帝侯府', stages: ['书记', '幕僚', '选帝侯顾问', '首相'], pay: [2, 4, 7, 12], stat: 'know', type: 'politics',
      gate: { stat: 'fame', min: 4 }, note: '选帝侯换得快，写文书的人换得慢。' }
  ],

  '谢拉格': [
    { id:'牧民', local:'牧群', stages:['牧童','牧民','牧长','牧场主'], pay:[1,1,2,4], stat:'will', type:'trade',
      gate:{stat:'will',min:30}, places:['乡下','谷地','矿区','银心湖','弗根山','无名村庄','无名小镇'], note:'牧兽比人更认得山路。' },
    { id:'猎人', local:'猎队', stages:['猎童','猎人','老猎人','猎队长'], pay:[1,2,3,5], stat:'fars', type:'trade',
      gate:{stat:'fars',min:35}, places:['弗根山','圣山','林地','乡下','无名村庄'], note:'圣猎是仪式，也是真的会死人。' },
    { id:'工人', local:'铁路上', stages:['临时工','铁路工','技工','工段长'], pay:[1,2,3,5], stat:'vit', type:'trade',
      gate:{stat:'vit',min:35}, places:['图里卡姆','三号站台','矿区','谷地','科林斯镇'], note:'铁路把谢拉格从雪山里拖出来。' },
    { id:'商人', local:'商队', stages:['驮兽帮工','行商','商人','商队主'], pay:[1,3,5,8], stat:'know', type:'trade',
      gate:{stat:'wealth',min:1}, places:['图里卡姆','三号站台','银心湖','乡下','无名小镇'], note:'驮兽、盐、铁器，还有游客的盲盒。' },
    { id:'修士', local:'蔓珠院', stages:['杂役','修士','执事','经师'], pay:[1,1,2,4], stat:'will', type:'trade',
      gate:{stat:'will',min:35}, places:['圣山','蔓珠院','图里卡姆','谷地'], note:'经书里的答案，和雪山上的不一样。' },
    { id:'信使', local:'驿使', stages:['跑腿','驿使','老驿使','驿站长'], pay:[1,2,3,5], stat:'fars', type:'trade',
      gate:{stat:'fars',min:35}, places:['图里卡姆','三号站台','乡下','科林斯镇','无名小镇'], note:'雪一封路，信就比人先到。' },
    { id:'卫士', local:'领民战士', stages:['民兵','卫士','卫队长','山门守将'], pay:[1,2,3,5], stat:'vit', type:'combat',
      gate:{stat:'vit',min:40}, places:['圣山','图里卡姆','谷地','矿区','科林斯镇'], note:'三族的兵，守的是各自的门。' },
    { id:'公司职员', local:'喀兰贸易', stages:['文员','职员','部门主管','经理'], pay:[2,4,6,9], stat:'know', type:'trade',
      gate:{stat:'know',min:40}, places:['图里卡姆','图里卡姆工业区','三号站台'], note:'账本、车皮、矿石，和一份不能问的合同。' }
  ]
};

function localCareer(country        , id        )                          {
  const list = LOCAL_CAREERS[country];
  if (!list) return undefined;
  return list.find(c => c.id === id);
}


/* 战役：进入后时间放慢到「天」，按 PRTS 时间线推进。
   每个阶段有正文与选项，选项改变兵力/补给/位置，走完回到月度时间。 */
                                                         

const CAMPAIGNS_URSUS                              = {
  zerograd_joint: {
    id: 'zerograd_joint',
    name: '泽尔格勒·合流',
    year: 1102, month: 1, intensity: 4,
    /* 这一战「站在哪一边」比「干哪一行」更重要：图林的人算边缘队伍，起义矿工算劳工。 */
    perspOf: career => career === '图林追随者' ? 'margin' : career === '起义矿工' ? 'labor' : null,
    stages: [
      {
        text: '泽尔格勒接驳区，林中。一月二十日，中午。接驳区……那前面应该就是泽尔格勒的城区了。队伍里有人问：我们是来救人的，还是来打仗的？',
        choices: [
          { t: '先进城，找安置房', r: s => { s.place = '泽尔格勒'; s.add({ will: 2, fame: 1 }); return '你们贴着接驳区的边往里走。关卡上的人看了一眼袖标，没拦。'; } },
          { t: '先摸清军队的布防', r: s => { s.add({ fars: 3, know: 2 }); return '你们在林子边上待了半天，数清了几个岗哨换班的时间。'; } },
          { t: '分两路，图林的人走另一边', r: s => { s.add({ will: 1, fars: 2 }); return '两队分开走。约定是：城里见。'; } }
        ]
      },
      {
        text: '泽尔格勒集体住宅，第一区。一月二十日，下午五点四十。楼里的灯大半亮着，锅里还有没盛出来的东西。有人看见你们进来，先把孩子往身后拉。',
        choices: [
          { t: '挨家敲门，说清楚来意', r: s => { s.add({ fame: 3, will: 2 }); return '你说你们是来带人走的。有人信，有人把门关上。'; } },
          { t: '先找管事的人', r: s => { s.add({ know: 2, fars: 2 }); return '管事的人说：军队昨天就进城了，你们来晚了。'; } },
          { t: '什么都不说，先帮着搬东西', r: s => { s.add({ vit: -1, fame: 2, will: 2 }); return '你们把楼里的老人一个个背下来。没人问你们是谁。'; } }
        ]
      },
      /* 主城区夜：正文不变，按「你站在哪一边」换选项（combat 守街 / labor 地下与轨道 / margin 找队与护人） */
      {
        text: '泽尔格勒主城区。一月二十一日，凌晨一点二十五分。路灯还亮着。夜里一点二十五分，泽尔格勒的街上没有人。远处传来履带压过路面的声音。',
        choices: [
          { t: '守住这个路口', r: s => { s.add({ vit: -2, will: 3, fame: 1 }); return '你们把路障推过去。履带声停了一会儿，又绕开了。'; } },
          { t: '带人往地下走', r: s => { s.add({ fars: 3, vit: -1 }); return '你们下了地下通道。上面开始响，一声接一声。'; } },
          { t: '去找图林那队人', r: s => { s.add({ will: 2, fame: 2 }); return '你在一栋楼后面找到他们。两边都没说话，只是点了点头。'; } }
        ],
        choicesBy: {
          combat: [
            { t: '守住这个路口', r: s => { s.add({ vit: -2, will: 3, fame: 1 }); s.flag('zj_hold'); if (s.risk(0.12)) { s.die('死在泽尔格勒的路口'); return s.alive ? '你被压在路障底下。爬出来时，履带声已经远了。' : '你把路障推过去。这一次，履带没有绕开。'; } return '你们把路障推过去。履带声停了一会儿，又绕开了。'; } },
            { t: '守住车灯照过来的方向', r: s => { s.add({ fars: 3, vit: -1, arts: 1 }); s.flag('zj_fire'); if (s.risk(0.08)) { s.add({ vit: -3 }); return '你们在二楼守着窗口。对面还了一次手，玻璃碎了一地。'; } return '你们在二楼守着窗口。车灯扫过来，又转走了。'; } },
            { t: '去地下层的出口接人', r: s => { s.add({ fars: 2, know: 2 }); s.flag('zj_exit'); return '第三区地下层的出口开在巷子里。上来的人说，下面还有。'; } }
          ],
          labor: [
            { t: '带人下生活层', r: s => { s.add({ fars: 3, vit: -1 }); s.flag('zj_under'); return '你们掀开检修盖，顺着铁梯下去。上面的响声隔了一层土。'; } },
            { t: '把厂里运料的轨拆一截', r: s => { s.add({ vit: -2, know: 2, will: 2 }); s.flag('zj_rail'); if (s.risk(0.10)) { s.add({ vit: -3 }); return '轨卸到一半，上面的架子塌下来。你们把轨枕横在岔口上，走了。'; } return '你们把运料的轨一节节卸下来，横在通往住宅区的岔口上。'; } },
            { t: '提着矿灯上街，把巡逻引开', r: s => { s.add({ vit: -2, will: 3, fame: 2 }); s.flag('zj_bait'); if (s.risk(0.15)) { s.die('死在泽尔格勒的街上'); return s.alive ? '你把灯举高了。探照灯跟着你转，有人从巷子里把你拖了回去。' : '你把矿灯举高，顺着街走。探照灯跟着你转。'; } return '你绕了两个街区。灯一直亮着，后面的人跟了一路，又走了。'; } }
          ],
          margin: [
            { t: '去找别的队', r: s => { s.add({ fars: 2, know: 2, fame: 1 }); s.flag('zj_teams'); return '你在两条街外找到那队学生。他们蹲在墙根，等一个人回来。'; } },
            { t: '把人往第二区送', r: s => { s.add({ will: 3, fame: 2, vit: -1 }); s.flag('zj_route'); return '你们贴着墙根走。第二区下方那条通道，水泥柱上有记号。'; } },
            { t: '走在最后面', r: s => { s.add({ vit: -2, will: 3, fame: 1 }); s.flag('zj_last'); if (s.risk(0.12)) { s.die('死在泽尔格勒的巷子里'); return s.alive ? '你走在最后面。有人把你从门框下拖了出来。' : '你走在最后面。每过一道门，就数一遍人数。'; } return '人齐了。你最后一个进门。'; } }
          ]
        }
      },
      /* 天亮撤离：四类结局（撤离 / 被俘 / 南走 / 死）按视角分配，前一段的标记影响这一段的死亡与被俘概率 */
      {
        text: '天快亮时，城的另一头开始塌。命令、谣言、火光混在一起。有人说是军队自己开的炮，有人说是天灾。撤离的口子只有一个。',
        choices: [
          { t: '跟着队伍往城外撤', r: s => { s.place = '乡下'; s.add({ will: 2, fars: 2 }); s.flag('zerograd_survivor'); return '你们出了城。回头看的时候，半座城已经黑了。'; } },
          { t: '留下来找还没出来的人', r: s => { s.add({ vit: -3, fame: 4, will: 3 }); if (s.risk(0.25)) { s.die('死在泽尔格勒的火里'); return s.alive ? '你第三次进去，被火掀了回来。' : '你第三次进去，没有再出来。'; } if (s.risk(0.3)) { s.flag('zerograd_captured'); s.leaveCareer(); s.setCareer('流民', 0); s.place = '乡下'; s.add({ fame: -3, vit: -4 }); return '第一集团军的人把你按在地上的时候，天刚亮。'; } s.place = '乡下'; s.flag('zerograd_survivor'); return '你带出来十几个人。后来他们管你叫队长。'; } },
          { t: '往北走，去找那个卡特斯', r: s => { s.place = '乡下'; s.add({ fars: 4, will: 2, fame: -1 }); s.flag('followed_hilda'); return '你往南走。听说那边有个卡特斯带着人。'; } }
        ],
        choicesBy: {
          combat: [
            { t: '跟着塔露拉，把炮口引过去', r: s => { s.add({ vit: -4, fame: 4, will: 3, arts: 2 }); if (s.risk(0.35)) { s.die('死在泽尔格勒的炮火里'); return s.alive ? '你被掀翻在墙根下。醒来时，耳朵里一直在响。' : '第二枚炮弹落在你身后。你没再站起来。'; } s.place = '乡下'; s.add({ fame: 2 }); s.flag('zerograd_survivor'); return '你活着回到队伍里，跟着出了城。城那边还在响。'; } },
            { t: '守住撤离的口子', r: s => { s.add({ vit: -3, fame: 3, will: 3 }); s.flag('zj_rear'); if (s.risk(0.3)) { s.die('死在泽尔格勒的炮火里'); return s.alive ? '你被埋在门口。有人把你刨了出来。' : '你最后一个过。口子塌下来的时候，你没来得及出去。'; } const watch = s.has('zj_fire') || s.has('zj_hold'); if (s.risk(watch ? 0.26 : 0.34)) { s.flag('zerograd_captured'); s.leaveCareer(); s.setCareer('流民', 0); s.place = '乡下'; s.add({ fame: -3, vit: -4 }); return '第一集团军的人把你按在地上的时候，天刚亮。'; } s.place = '乡下'; s.flag('zerograd_survivor'); return '你是最后一批过的。口子后面已经没人了。'; } },
            { t: '把剩下的人收拢，一起走', r: s => { s.add({ will: 3, fame: 2, vit: -1 }); s.place = '乡下'; s.flag('zerograd_survivor'); return '你把三条街上的人往一处收。人齐了，才走。'; } }
          ],
          labor: [
            { t: '从生活层把人带出去', r: s => { s.add({ fars: 3, vit: -1, will: 2 }); if (s.has('zj_under') || s.has('zj_route')) { s.add({ fame: 2, will: 1 }); s.place = '乡下'; s.flag('zerograd_survivor'); return '生活层的路你走过一遍。人从城外那头上来，一个没少。'; } s.place = '乡下'; s.flag('zerograd_survivor'); return '你们从最近的检修口下去，再从城外那头上来。'; } },
            { t: '去东侧控制室，把门打开', r: s => { s.add({ know: 3, fars: 2 }); const reach = s.has('zj_rail') || s.has('zj_teams'); s.add({ fame: reach ? 4 : 2 }); s.place = '乡下'; s.flag('zerograd_survivor'); return reach ? '图纸在矿工手里。东侧控制室的密码，试了三遍。门开了，后面的人跟着涌出去。' : '你摸到东侧控制室。铁门开了。外面的人愣了一下，才往外跑。'; } },
            { t: '回去接最后一批人', r: s => { s.add({ vit: -4, fame: 4, will: 3 }); const safe = s.has('zj_under') || s.has('zj_bait'); if (s.risk(safe ? 0.24 : 0.32)) { s.die('死在泽尔格勒的火里'); return s.alive ? '你被掀翻在楼道里。醒来时，身边的人都走了。' : '你把最后一批人推出去，自己没跟上。'; } if (s.risk(0.35)) { s.flag('zerograd_captured'); s.leaveCareer(); s.setCareer('流民', 0); s.place = '乡下'; s.add({ fame: -3, vit: -4 }); return '第一集团军的人把你按在地上的时候，天刚亮。'; } s.place = '乡下'; s.flag('zerograd_survivor'); return '你带出来十几个人。后来他们管你叫队长。'; } },
            { t: '把料架和推车推倒，堵住后面', r: s => { s.add({ vit: -3, fame: 3, will: 2 }); s.flag('zj_block'); if (s.risk(0.28)) { s.die('死在泽尔格勒的火里'); return s.alive ? '你被压在推车底下。有人把你拖出来，你还能走。' : '料架倒下来的时候，你没有躲开。'; } s.place = '乡下'; s.flag('zerograd_survivor'); return '追兵的车灯停在街口，停了很久。你们从另一头出了城。'; } }
          ],
          margin: [
            { t: '跟着图林，把人带出城', r: s => { s.add({ fame: 3, will: 3, fars: 2 }); s.place = '乡下'; s.flag('zerograd_survivor'); return '图林在最前面。她走得不快，队伍没有停。'; } },
            { t: '回去找没出来的人', r: s => { s.add({ vit: -4, fame: 4, will: 3 }); const safe = s.has('zj_route') || s.has('zj_last'); if (s.risk(safe ? 0.24 : 0.32)) { s.die('死在泽尔格勒的火里'); return s.alive ? '你被埋在楼梯下面。醒来时，天已经亮了。' : '你第三次进去，没有再出来。'; } if (s.risk(0.35)) { s.flag('zerograd_captured'); s.leaveCareer(); s.setCareer('流民', 0); s.place = '乡下'; s.add({ fame: -3, vit: -4 }); return '第一集团军的人把你按在地上的时候，天刚亮。'; } s.place = '乡下'; s.flag('zerograd_survivor'); return '你带出来十几个人。后来他们管你叫队长。'; } },
            { t: '去东侧控制室，把城门全打开', r: s => { s.add({ know: 2, fars: 2, fame: 2 }); s.place = '乡下'; s.flag('zerograd_survivor'); return '图纸在矿工手里。密码照着念了一遍，城门的铁链一根根松开。'; } },
            { t: '往北走，去找那个卡特斯', r: s => { s.place = '乡下'; s.add({ fars: 4, will: 2, fame: -1 }); s.flag('followed_hilda'); return '队伍往南。听说那边有个卡特斯带着人。'; } }
          ]
        }
      }
    ]
  },

  chernobog: {
    id: 'chernobog',
    name: '切尔诺伯格',
    intensity: 5,
    year: 1096,
    month: 12,
    stages: [
      {
        text: '12 月 23 日，天没亮，第一声爆炸从动力区的方向传来。你们的任务是把守东边的那个岔口，等后队上来。',
        choices: [
          { t: '守住岔口', r: s => { s.add({ will: 3, vit: -1 }); s.flag('cg_hold'); if (s.risk(0.15)) { s.add({ vit: -5 }); s.expose(6); return '你们守到中午。对面先动了手，你被压在墙根底下，爬出来时耳朵在响。'; } return '你们守到中午。后队没来，来的是从动力区退下来的人。'; } },
          { t: '带人往动力区靠', r: s => { s.add({ vit: -2, fame: 2 }); s.flag('cg_push'); return '你带人往烟最浓的地方走。路上捡到一只没炸的装置。'; } },
          { t: '先找制高点', r: s => { s.add({ fars: 3, know: 1 }); s.flag('cg_high'); return '你占了钟楼。从上往下看，半座城已经黑了。'; } },
          { t: '去动力区看看（你认得路）', r: s => { s.add({ fars: 2, know: 2, arts: 1 }); s.flag('cg_power'); return '你从后街绕到动力区的侧门。这里的路你走过很多次，闭着眼也知道哪里有台阶。'; } }
        ]
      },
      {
        text: '第二天，天灾的云压到城头。广播说「局势可控」，然后连广播也停了。',
        choices: [
          { t: '组织人往城外撤', r: s => { s.add({ will: 3, fame: 2 }); s.flag('cg_evac'); return '你带着两百多人往南门走。有人不肯走，说家里还有人。'; } },
          { t: '留在城里继续打', r: s => { s.add({ vit: -2, fame: 3 }); s.flag('cg_fight'); if (s.risk(0.2)) { s.add({ vit: -6 }); s.expose(10); return '你们把街垒又垒高了一层。第三天它塌了，压住了两个人。'; } return '你们把街垒又垒高了一层。'; } },
          { t: '去收治区找药', r: s => { s.add({ know: 2, will: 2 }); s.expose(4); return '收治区的门锁着。你们把锁砸了。'; } }
        ]
      },
      {
        text: '第三天，补给断了。每人一天半份口粮，水按班分。有人开始啃皮带。',
        choices: [
          { t: '把口粮平分', r: s => { s.add({ will: 3, fame: 2 }); s.flag('cg_share'); return '你把自己那份也倒进锅里。没人说话，锅底刮得很响。'; } },
          { t: '先紧着还能打的', r: s => { s.add({ know: 2, will: 1 }); s.flag('cg_ration'); return '你把名单重新排了一遍。有人没被排进去，也没争。'; } },
          { t: '带人出去找', r: s => { s.add({ vit: -3, fars: 2 }); if (s.risk(0.3)) { s.add({ vit: -4 }); s.expose(8); return '你们在一间仓库里找到罐头，也遇上了另一拨人。'; } return '你们找到半车压缩粮。回来时路上多了两具尸体，不是自己人。'; } }
        ]
      },
      {
        text: '第四天夜里，对面把动力区的残部压过来。你们听见履带声，也听见有人在喊你的名字。',
        choices: [
          { t: '顶上去', r: s => { s.add({ vit: -5, fame: 4, will: 3, arts: 3 }); s.flag('cg_charge'); if (s.risk(0.3)) { s.die('死在切尔诺伯格的街垒上'); return '你冲出去，然后一切都停了。'; } return '你们把履带声逼退了两条街。数人的时候，少了七个。'; } },
          { t: '边打边退到地下', r: s => { s.add({ fars: 4, will: 2 }); s.flag('cg_under'); return '你们退进地下管网。上面在烧，下面只有水声。'; } },
          { t: '放下武器，带人投降', r: s => { s.flag('cg_surrender'); s.add({ will: -3, fars: 2 }); return '你把武器堆在路口，举着手走出去。对面看了你很久。'; } }
        ]
      },
      {
        text: '第七天，城没挪开，天灾压了下来。石头在街上滚，玻璃像雨一样落。',
        choices: [
          { t: '带人往地基层跑', r: s => { s.add({ vit: -2, will: 3, fars: 2 }); s.expose(10); s.flag('cg_deep'); return '地基层挤满了人。有人在数还剩多少空气。'; } },
          { t: '回地面救人', r: s => { s.add({ vit: -4, fame: 4, arts: 2 }); s.expose(14); if (s.risk(0.25)) { s.die('死在天灾落下的切尔诺伯格'); return '你背出两个人，第三次没回来。'; } return '你从塌了一半的楼里背出四个人。第五个没能拉动。'; } },
          { t: '找还能动的车', r: s => { s.add({ fars: 3, know: 2 }); s.flag('cg_vehicle'); return '你们找到一辆还能动的运粮车。油箱只剩三分之一。'; } }
        ,
          { t: '走水管通道（你关过这边的总阀）', when: s => s.has('cg_water'), r: s => { s.add({ fars: 3, vit: 2 }); return '你记得这条通道。关了总阀之后，里面是干的。'; } }]
      },
      {
        text: '第十天，队伍只剩当初的三成。有人开始问你：我们到底在守什么。',
        choices: [
          { t: '说实话：不知道', r: s => { s.add({ will: 4, fame: 1 }); s.flag('cg_honest'); return '你说了不知道。没人走，反而有人笑了一下。'; } },
          { t: '说：守到有人来接', r: s => { s.add({ will: 2, fame: 2 }); s.flag('cg_wait'); return '你说了这句。后来没有人来。'; } },
          { t: '让他们自己选', r: s => { s.add({ will: 3, fars: 3 }); s.flag('cg_choose'); return '你把选择交出去。一半人走了，一半人留下。'; } }
        ]
      },
      {
        text: '第十四天，南边的封锁线松了一个口子。有人说是第三集团军让开的，也有人说只是没人在意。',
        choices: [
          { t: '连夜穿过去', r: s => { s.add({ vit: -3, fars: 4 }); s.flag('cg_breakout'); return '你们在夜里过线。回头时，城只剩下一个轮廓。'; } },
          { t: '留下来，等最后一批人', r: s => { s.add({ vit: -4, fame: 5, will: 3 }); s.expose(10); s.flag('cg_rearguard'); if (s.risk(0.3)) { s.die('留在切尔诺伯格断后'); return '你留下了。第三批人之后，没有第四批。'; } return '你等到了最后一批。天亮时，队伍里多了几十个不认识的人。'; } }
        ]
      },
      {
        text: '第二十一天，你们在一片焦黑的空地上停下来。有人问你接下来去哪。',
        choices: [
          { t: '往南，去新城', r: s => { s.place = '乡下'; s.flag('cg_south'); s.add({ will: 3 }); return '你们往南走。路上开始有人叫这地方「旧城」。'; } },
          { t: '留在这片废墟', r: s => { s.place = '乡下'; s.flag('cg_ruins'); s.add({ will: 2, fars: 2 }); return '你们没走。废墟里能捡的东西比想象的多。'; } },
          { t: '散了吧', r: s => { s.leaveCareer(); s.setCareer('流民', 0); s.add({ fars: 3 }); return '队伍散了。你最后一个走，把旗子折好塞进包里。'; } },
          { t: '把记下的名字一人分一份', when: s => s.has('cg_record'), r: s => { s.add({ will: 3, fame: 2, know: 1 }); return '你把纸拆开，一人一份。有人接过去，没说话，只是收好。'; } }
        ]
      }
    ]
  },

  zerograd: {
    id: 'zerograd',
    name: '泽尔格勒',
    intensity: 4,
    year: 1102,
    month: 1,
    stages: [
      {
        text: '一月二十日，你们连奉命进入泽尔格勒。城里很干净，干净得不像有几十万人住着。命令上说：维持秩序，协助清点。',
        choices: [
          { t: '按命令守路口', r: s => { s.add({ will: 2, vit: -1 }); s.flag('zg_gate'); return '你们守了一天。进出的人都有卡片，卡片上没有名字。'; } },
          { t: '跟着工兵下地下层', r: s => { s.add({ fars: 3 }); s.flag('zg_under'); return '地下层比上面暖和。墙是新的，门也是新的，都从外面锁。'; } },
          { t: '去找旧同僚打听', r: s => { s.add({ know: 3, fame: 1 }); s.flag('zg_info'); return '你找到一个当年的班长。他说：别问，问就是「能源开发」。'; } }
        ]
      },
      {
        text: '当天下午，石墙那边传来持续的震动。有人说是机器，有人说是别的。上头把你们连调过去警戒。',
        choices: [
          { t: '去石墙警戒', r: s => { s.add({ vit: -2, will: 2 }); s.flag('zg_wall'); return '墙很高，看不见里面。震动一下一下，很规律。'; } },
          { t: '把守卫换到外围', r: s => { s.add({ fars: 2, fame: 2 }); s.flag('zg_pull'); return '你把岗哨往外挪了三十米。有人问为什么，你说视野好。'; } },
          { t: '申请调离', r: s => { s.add({ know: 2, will: -1 }); s.flag('zg_leave_req'); return '申请递上去了。批不批，要等。'; } }
        ]
      },
      {
        text: '傍晚，一支队伍从接驳区方向过来，打头的是个女人。有人低声说：那是图林。',
        choices: [
          { t: '按命令拦下', r: s => { s.add({ will: 2, fame: -1 }); s.flag('zg_block'); return '你们把路封了。她把证件递过来，你看了一眼，放行。'; } },
          { t: '装作没看见', r: s => { s.add({ fars: 3, will: 2 }); s.flag('zg_let'); return '你把队伍往边上带了一步。她走过去时看了你一眼。'; } },
          { t: '跟着他们走一段', r: s => { s.add({ fars: 3, fame: 2 }); s.flag('zg_follow'); return '你换了便装，跟在他们后面进了主城区。'; } }
        ]
      },
      {
        text: '第二天，炮声。第一集团军的炮口抬起来的时候，你们还在城里。命令：撤到第二道防线，掩护平民。',
        choices: [
          { t: '掩护平民先走', r: s => { s.add({ vit: -3, fame: 4, will: 3 }); s.flag('zg_cover'); if (s.risk(0.3)) { s.die('死在泽尔格勒的炮火里'); return '你把人送出去了，自己没走成。'; } return '你们把人送到城外。回头看，城的半边已经平了。'; } },
          { t: '先保住自己的连', r: s => { s.add({ will: 1, fame: -2 }); s.flag('zg_self'); return '你们撤得很快。名单上写的是「按令转移」。'; } },
          { t: '带人去石墙', r: s => { s.add({ vit: -4, fame: 3, arts: 3 }); s.expose(8); s.flag('zg_wall2'); if (s.risk(0.35)) { s.die('死在石墙内部'); return '你进去了，没出来。'; } return '你们在石墙里看见的东西，后来没人愿意写进报告。'; } }
        ]
      },
      {
        text: '同一阵子，你们被派去城东的诊所协助「转移」。医生叫纳杰日达，她把病历本抱在怀里，说这些人的病不是传染病，是粉尘——是从那面墙后面来的。没人接她的话。',
        choices: [
          { t: '把病历本收走', r: s => { s.flag('zg_records'); s.add({ know: 3, will: -2 }); return '你收走了病历本。她看着你，没有拦。'; } },
          { t: '让她留着，回去报告说没有', r: s => { s.flag('zg_doctor'); s.add({ will: 3, fame: 1 }); return '你说诊所里没有需要转移的人。报告交上去，没人核。'; } },
          { t: '问她墙后面是什么', r: s => { s.add({ know: 3, will: 2 }); return '她只说了三个字：燃料。然后就不说了。'; } }
        ]
      },
      {
        text: '一月二十二日下午，你们到了石墙。门是从外面锁的，里面有人。带队的说：这里的东西叫「感染者资源」，清点完就能走。',
        choices: [
          { t: '照单清点', r: s => { s.flag('zg_count'); s.add({ will: -3, know: 2 }); return '你数到第四排就不数了。名单上写的是编号，不是名字。'; } },
          { t: '把门打开', r: s => { s.flag('zg_open'); s.add({ vit: -3, fame: 3, will: 4, arts: 2 }); if (s.risk(0.2)) { s.die('死在泽尔格勒石墙的门前'); return '门开了。里面的人往外跑，你被挤在门框上。'; } return '门开了。里面的人往外跑，没有一个回头看你是谁。'; } },
          { t: '退到外面抽烟', r: s => { s.add({ fars: 2, will: 1 }); return '你在墙外站了半小时。里面的声音你听不清，也不想听清。'; } }
        ]
      },
      {
        text: '一月二十二日傍晚，城已经不用再守了。上头说：清点，收队。',
        choices: [
          { t: '照实写报告', r: s => { s.flag('zg_report'); s.add({ know: 3, will: 3, fame: 2 }); return '你写了看见的。报告交上去，再没下文。'; } },
          { t: '写一份能过关的', r: s => { s.add({ know: 2, wealth: 1 }); return '你写「一切按计划进行」。第二个月，你升了一级。'; } },
          { t: '把名单抄一份带走', r: s => { s.flag('zg_leak'); s.add({ will: 4, fame: -1 }); return '你把名单折好放进靴筒。出城的时候没人查。'; } }
        ]
      }
    ]
  },

  zerograd_taint: {
    id: 'zerograd_taint',
    name: '泽尔格勒·新家园',
    intensity: 3,
    year: 1102,
    month: 1,
    stages: [
      {
        text: '列车到站的时候，有人发给你一张卡片，上面只有编号。安置房的墙是新的，床也是新的，桌上还有一盒没拆封的药。邻居说：这里管药、管饭，只要别问墙后面是什么。',
        choices: [
          { t: '先住下，把药吃了', r: s => { s.add({ vit: 2, will: 1 }); s.flag('zt_med'); return '药吃下去，咳得轻了些。你开始觉得这地方也许真的能住。'; } },
          { t: '去问墙后面是什么', r: s => { s.add({ know: 2, will: 2 }); s.flag('zt_ask'); return '没人回答。问第二遍的时候，对方把登记本翻了一页。'; } },
          { t: '把卡片上的编号刮掉', r: s => { s.flag('zt_nocard'); s.add({ fars: 3, will: 2 }); return '你把编号刮花。后来发药的人看了你一眼，还是给了。'; } }
        ],
        choicesBy: {
          labor: [
            { t: '先看药盒上的批号', r: s => { s.add({ know: 3, will: 1 }); s.flag('zt_batch'); return '批号是新的，可药的封口是旧的。你在厂里见过这种改封。'; } },
            { t: '去问住得久的人', r: s => { s.add({ know: 2, fame: 1, fars: 1 }); return '住了三个月的人说：别问墙，问了就换房间。'; } },
            { t: '把药留着不吃', r: s => { s.add({ fars: 2, know: 1 }); if (s.risk(0.1)) { s.add({ vit: -3 }); return '你没吃。第三天开始发热。'; } return '你把药压在枕头下。没人查。'; } }
          ],
          margin: [
            { t: '先摸清这栋楼的出口', r: s => { s.add({ fars: 3, vit: -1 }); s.flag('zt_exit'); return '你数了出口：两道门，一道被锁着。'; } },
            { t: '把卡片藏起来', r: s => { s.add({ fars: 2, will: 1 }); return '你把卡片塞进鞋里。'; } },
            { t: '跟着别人怎么做就怎么做', r: s => { s.add({ will: 1, know: 1 }); return '你看别人排队、吃药、睡觉。你也一样。'; } }
          ]
        }
      },
      {
        text: '住了几天，你发现隔壁的女人在洗一件外套，洗得很用力。她说她妹妹得了「怪病」，不是矿石病，是另一种——医生纳杰日达也说不清。',
        choices: [
          { t: '去诊所帮忙', r: s => { s.add({ know: 2, will: 2 }); s.expose(5); s.flag('zt_clinic'); return '诊所里排到门外。纳杰日达医生一个人看两百个人，说话还是很慢。'; } },
          { t: '帮她把外套烧了', r: s => { s.add({ will: 2, fars: 1 }); s.flag('zt_coat'); return '外套在炉子里烧出一股甜味。她看着火，一句话没说。'; } },
          { t: '离那家人远一点', r: s => { s.add({ fars: 2, will: -2 }); return '你搬到了走廊另一头。夜里还是能听见那女孩在咳。'; } }
        ]
      },
      {
        text: '又过了几天，安置房开始点名。点到最后，有几个人没有应。发药的人说他们「转去别处治疗」了，名单上没有写去哪里。',
        choices: [
          { t: '去问转去哪了', r: s => { s.add({ know: 3, will: 2 }); s.flag('zt_traced'); return '问了三个人，得到三种说法。你记住了其中一个人的名字。'; } },
          { t: '把自己的卡片藏起来', r: s => { s.flag('zt_hide'); s.add({ fars: 3 }); return '你把卡片缝进衣里。第二天点名，念到你的编号时，你应了一声。'; } },
          { t: '跟着名单走', r: s => { s.flag('zt_wall'); s.add({ will: -2, know: 2 }); return '你跟到石墙门口。门开了一次，你看见里面排着的不是机器。'; } }
        ]
      },
      {
        text: '石墙里面，一层层排着的都是人，手背亮着。穿白衣服的人说这叫「能源开发」，说你们是自愿来的。你想起那张卡片，上面确实没有写「自愿」两个字。',
        choices: [
          { t: '把编号抄下来，带出去', r: s => { s.flag('zt_list'); s.add({ will: 4, know: 2 }); s.expose(6); return '你把编号抄在衬里。后来有人拿着同一份名单来找过你。'; } },
          { t: '想办法把门弄开', r: s => { s.flag('zt_break'); s.add({ vit: -4, fame: 3, will: 4 }); if (s.risk(0.3)) { s.die('死在泽尔格勒石墙里'); return '门开了，你没能出去。'; } return '门开了一条缝。有人挤出去了，也有人被踩在下面。'; } },
          { t: '闭上眼睛，等发药', r: s => { s.add({ will: -4, vit: -2 }); return '你闭上眼。药还是照发，只是剂量越来越小。'; } }
        ]
      },
      {
        text: '一月二十二日傍晚，城里乱了。有人在传：一支叫图林的队伍从接驳区进来了，带队的其实是个女人，叫米拉娜。也有人说：塔露拉在城里。',
        choices: [
          { t: '跟着图林的队伍走', r: s => { s.flag('zt_tulin'); s.add({ will: 3, fame: 2 }); s.leaveCareer(); s.setCareer('图林追随者', 0); return '你跟着队伍往城外走。她走路很快，说话很慢。'; } },
          { t: '留在安置房等人来', r: s => { s.add({ will: 2, fars: 2 }); return '你留在房间里。走廊上有人在敲每一扇门，说能走的都走。'; } },
          { t: '先去把孩子带出来', r: s => { s.add({ vit: -3, fame: 3, will: 3 }); s.expose(8); s.flag('zt_children'); return '你从三楼的房间里抱出来两个孩子。第三个没能找到。'; } }
        ]
      },
      {
        text: '下午，第一集团军的炮口抬起来了。他们说城里还有感染者，说要清干净。你正站在城外的坡上，看得见那面石墙。',
        choices: [
          { t: '把带出来的名单交出去', r: s => { s.flag('zt_public'); s.add({ will: 4, fame: 3 }); return '名单交出去的时候，有人问你怕不怕。你说怕，但更怕它烂在我身上。'; } },
          { t: '回头去找没出来的人', r: s => { s.add({ vit: -5, fame: 4 }); s.expose(12); if (s.risk(0.35)) { s.die('死在泽尔格勒的炮轰里'); return '你进去了，没出来。'; } return '你从坡下背回来一个人。他一直在说：里面还有人。'; } },
          { t: '把名字记住，活下去', r: s => { s.flag('zt_names'); s.add({ will: 3, know: 3 }); return '你把名字一个一个记住。有人说过，记住也是一种带走。'; } }
        ]
      }
    ]
  },

  zerograd_mutation: {
    id: 'zerograd_mutation',
    name: '泽尔格勒·变异',
    intensity: 3,
    year: 1102,
    month: 1,
    stages: [
      {
        text: '你手背上的结晶开始长了。先是硬，然后烫。夜里有人提着灯照过来，看了一眼就退出去，把门从外面带上。',
        choices: [
          { t: '用源石技艺压住它', r: s => { s.add({ arts: 4, will: 3, vit: -3 }); if (s.stats.arts >= 60) { s.flag('zt_held'); return '你把那股热压回去了。手背上的东西退了一点，像缩了回去。'; } s.add({ vit: -4 }); return '你压不住。手臂开始不听使唤。'; } },
          { t: '让同屋的人把自己绑起来', r: s => { s.add({ will: 4, fame: 1 }); s.flag('zt_bound'); return '他们用床单把你绑在床架上。你说：要是我开始说胡话，就走远一点。'; } },
          { t: '一个人走到石墙那边去', r: s => { s.add({ will: -2, fars: 3 }); s.flag('zt_walked'); return '你往石墙走。路上没有人拦你——他们都往反方向跑。'; } }
        ]
      },
      {
        text: '天快亮的时候，你听见自己的声音在说话，说的不是你原本想说的话。有人在你耳朵边上数数，数到十七就重新开始。',
        choices: [
          { t: '咬住舌头，别让它说下去', r: s => { s.add({ will: 4, vit: -3 }); s.flag('zt_mute'); return '你咬到出血。声音停了，你的手抖了一整天。'; } },
          { t: '跟着那个声音往下听', r: s => { s.add({ arts: 6, will: -4 }); s.flag('zt_listen'); s.expose(15); return '你听懂了几个词。不是乌萨斯语，也不是你能说的任何一种。'; } },
          { t: '朝墙上撞过去', r: s => { s.add({ vit: -6, will: 4 }); if (s.risk(0.25)) { s.die('死在泽尔格勒，没人知道名字'); return '你撞了两下，然后一切都很安静。'; } return '你撞了两下。血从额头上流下来，那个声音小了。'; } }
        ]
      }
    ]
  },

  katorga: {
    id: 'katorga',
    name: '卡托加',
    intensity: 3,
    year: 1101,
    month: 12,
    stages: [
      {
        text: '集会那天，礼堂里站了三十几个人。名单上写着谁负责印、谁负责传、谁喊第一句。你是第三个。',
        choices: [
          { t: '先开口', r: s => { s.flag('kt_first'); s.add({ fame: 4, will: 3, vit: -2 }); s.risk(0.15); return '你喊完，牌子举起来。军警来得比想象中快。'; } },
          { t: '站在第二排', r: s => { s.flag('kt_second'); s.add({ will: 2, fame: 2 }); return '你在第二排。第一排的人被按倒的时候，你退了两步，又站回去。'; } },
          { t: '负责把牌子递出去', r: s => { s.flag('kt_hand'); s.add({ know: 2, fars: 2 }); return '你一张一张递。递到最后一张，前面已经打起来了。'; } }
        ]
      },
      {
        text: '审讯室很小，桌子后面的人问了三遍同一个问题：名单是谁写的。你说不知道。他合上册子，说：好，那你们一起负责。',
        choices: [
          { t: '咬死不知道', r: s => { s.add({ will: 4, vit: -3 }); s.flag('kt_silent'); return '你被关了两天。出来的时候，腿是麻的。'; } },
          { t: '把责任揽到自己身上', r: s => { s.add({ will: 3, fame: 2, vit: -4 }); s.flag('kt_blame'); return '你说名单是你写的。他们信了，也可能只是需要一个人。'; } },
          { t: '供出三个名字', r: s => { s.add({ wealth: 2, fame: -5, will: -3 }); s.flag('kt_talk'); return '你说了三个名字。第二天，那三个人没有来上课。'; } }
        ]
      },
      {
        text: '卡托加区的封锁又紧了一层：巴普洛维奇的人加高了墙，门口架起重弩，进出都要名单。学生们在各处凿墙、望风、传话——住在这里的人还没搬完，他们想把路先开出来。',
        choices: [
          { t: '带人帮忙开路', r: s => { s.add({ fame: 3, will: 3, vit: -2 }); s.flag('kt_block'); return '你们把铁皮和床架拖到路口。后面的人还在往外搬东西。'; } },
          { t: '去搬档案', r: s => { s.add({ know: 3, fars: 2 }); s.flag('kt_files'); return '档案室里全是名单。你抱走一摞，抱不动第二摞。'; } },
          { t: '先把老弱送出去', r: s => { s.add({ fame: 4, will: 4, vit: -3 }); s.flag('kt_evac'); return '你扶着人往外走。有个老太太一直问你：我们的东西怎么办。'; } }
        ]
      },
      {
        text: '新的一年，一月三日。墙外堆着东西，一层层垫上去——那是伊戈尔大帝的雕像，被推倒了，砸成几块。第一批人踩着它往上爬。墙那一面是有人的，隔着水泥能听见声音。',
        choices: [
          { t: '从缺口挤进去', r: s => { s.add({ vit: -4, will: 4, fame: 3 }); s.flag('kt_climb'); if (s.risk(0.3)) { s.die('死在卡托加的墙下'); return '你挤到一半，墙塌了一截。'; } return '你从缺口挤进去。里面的人扶着你的手，把你往里拽。'; } },
          { t: '在下面递工具', r: s => { s.add({ vit: -3, will: 3 }); s.flag('kt_base'); return '你在下面递工具。手被磨破了很多次，天黑时已经不听使唤。'; } },
          { t: '去找工具砸锁', r: s => { s.add({ know: 2, fars: 3 }); s.flag('kt_lock'); return '你找到一把撬棍。锁开了，门后面是一整条街的人。'; } }
        ]
      },
      {
        text: '一月三日天亮的时候，封锁线退了一点。墙上的口子被撑大了，人一批批往外走。有人数着数，数到一半就不数了。',
        choices: [
          { t: '带人往外冲', r: s => { s.add({ vit: -3, fame: 4, will: 3 }); s.flag('kt_break'); if (s.risk(0.25)) { s.die('死在卡托加突围'); return '你冲在最前面。前面是空的，后面也是。'; } return '你们冲了出去。数人的时候，少了一半。'; } },
          { t: '留下组织撤退', r: s => { s.add({ will: 4, fame: 3 }); s.flag('kt_rear'); if (s.risk(0.2)) { s.die('留在卡托加断后'); return '你留在最后。门在你身后合上的时候，你听见它锁了。'; } return '你是最后一批出去的。回头看了一眼，那边已经没灯了。'; } },
          { t: '把名单和档案带出去', r: s => { s.add({ know: 4, will: 3, fame: 2 }); s.flag('kt_records'); return '你抱着那摞纸跑。后来它们被抄了很多份，抄的人大多没留名字。'; } }
        ]
      }
    ]
  },

  chernobog_civil: {
    id: 'chernobog_civil',
    name: '切尔诺伯格·城里',
    intensity: 4,
    year: 1096,
    month: 12,
    stages: [
      {
        text: '12 月 23 日早上，第一声爆炸把窗玻璃震成了粉。你下楼的时候，楼道的灯还亮着，只是没有再灭过——后来才知道整个动力区都停了。',
        choices: [
          { t: '往楼下跑，找人一起走', r: s => { s.add({ will: 2, fars: 2 }); s.flag('cc_group'); return '你敲了六户门。出来了四家，还有两家没人应。'; } },
          { t: '回家拿东西', r: s => { s.add({ wealth: 2, vit: -1 }); s.flag('cc_grab'); return '你回去拿了两袋面、一件厚外套，还有母亲的药盒。'; } },
          { t: '爬到楼顶看情况', r: s => { s.add({ fars: 3, know: 1 }); s.flag('cc_roof'); return '从楼顶往下看，东边亮，西边黑。烟是往北走的。'; } }
        ]
      },
      {
        text: '街口设了封锁线。军队站在那里，弩朝着地面，既不放箭，也不放人过去。队伍里有人开始骂，有人开始哭，有人把行李箱打开又合上。',
        choices: [
          { t: '排着队等放行', r: s => { s.add({ vit: -1, will: 2 }); s.flag('cc_queue'); return '你排了半天。前面的人被一个一个放过去，轮到你的那会儿，队伍动了。'; } },
          { t: '翻旁边的小巷绕过去', r: s => { s.add({ fars: 3, vit: -2 }); s.flag('cc_alley'); if (s.risk(0.2)) { s.die('死在切尔诺伯格的巷子里'); return '巷子塌了。'; } return '你从后巷绕过去。巷子里躺着的东西，你没细看。'; } },
          { t: '退回去，帮后面的人', r: s => { s.add({ fame: 3, will: 3 }); s.flag('cc_help'); return '你回头去扶一个老太太。她走得很慢，你说不急，其实很急。'; } }
        ]
      },
      {
        text: '邻居家的孩子不见了。女人在楼道里一户一户地敲，嗓子已经哑了。你想起早上看见那个孩子往东边跑，手里攥着一个铁皮盒子。',
        choices: [
          { t: '往东边找', r: s => { s.add({ vit: -3, fame: 3, will: 3 }); s.flag('cc_search'); if (s.risk(0.25)) { s.die('死在天灾落下的切尔诺伯格'); return '你往东走，烟把路盖住了。'; } return '你在一堵半塌的墙后面找到他。他抱着那个铁盒，说里面是他爸的照片。'; } },
          { t: '让她等，不要乱跑', r: s => { s.add({ know: 2, will: -2 }); s.flag('cc_wait'); return '她没听你的，还是往东走了。你没拦。'; } },
          { t: '先带自己家的人撤', r: s => { s.add({ fars: 3, will: 1 }); s.flag('cc_self'); return '你带着家里人往南。背后有人在喊一个名字，喊了很久。'; } }
        ]
      },
      {
        text: '第四天，城没挪开。天上那块云压得很低，颜色像烧过的铁。老人说这天该往地下走，年轻人不信，直到第一块石头落下来。',
        choices: [
          { t: '带人进地下管网', r: s => { s.add({ will: 3, fars: 2 }); s.expose(8); s.flag('cc_under'); return '地下很挤，但安静。有人在数还剩多少空气。'; } },
          { t: '留在楼上，堵死门窗', r: s => { s.add({ vit: -3, will: 2 }); s.expose(12); s.flag('cc_upstairs'); return '你们用床垫堵门。石头落下来的时候，整栋楼都在响。'; } },
          { t: '往收治区跑', r: s => { s.add({ know: 2, will: 3 }); s.expose(10); s.flag('cc_ward'); return '收治区的门锁着。你们把锁砸开了，里面的人和外面的人一样多。'; } }
        ]
      },
      {
        text: '第六天，水断了。有人从暖气片里放水，有人去河里挑。你手里还有半瓶水，楼下有孩子在哭。',
        choices: [
          { t: '把水给楼下的人', r: s => { s.add({ will: 4, fame: 2, vit: -2 }); s.flag('cc_water'); return '你下去分了水。回来时瓶子里只剩一口，你含着，没咽。'; } },
          { t: '留着，自己喝', r: s => { s.add({ vit: 2, will: -2 }); s.flag('cc_keep'); return '你喝了。嗓子舒服了一点，那点舒服让你难受了很久。'; } },
          { t: '带着人去找水源', r: s => { s.add({ vit: -2, fars: 3, fame: 2 }); s.flag('cc_find'); if (s.risk(0.15)) { s.die('死在切尔诺伯格的找水路线上'); return '你找到水了，也遇到了别的东西。'; } return '你们在一处地下水池找到水。有人先跪下去喝，然后所有人都跪下了。'; } }
        ]
      },
      {
        text: '一月，城终于不动了。清理队来了，登记名字，把人往新城送。册子很厚，写到你这页的时候，笔停了一下，问：职业。',
        choices: [
          { t: '照实说', r: s => { s.place = '乡下'; s.add({ will: 2, know: 1 }); return '你说了。他在最后一栏画了个符号，你没看懂那是什么意思。'; } },
          { t: '说自己什么也没干', r: s => { s.place = '乡下'; s.add({ fars: 2, will: 1 }); return '他说「无业」，写了一笔。那一笔让你在名单上变得轻了一点。'; } },
          { t: '留下来，在废墟里过', r: s => { s.place = '切尔诺伯格'; s.flag('left_reunion'); s.add({ will: 3, fars: 2 }); return '你没上那辆车。这里没有官府，也没有人管你叫什么。'; } }
        ]
      }
    ]
  },

  tulin_camp: {
    id: 'tulin_camp',
    name: '泽尔格勒·图林',
    intensity: 4,
    year: 1102,
    month: 1,
    stages: [
      {
        text: '你们装成感染者混进接驳区。发卡片的窗口没有名字，只有编号。队伍里有人回头看了一眼城外。',
        choices: [
          { t: '照规矩排队', r: s => { s.add({ fars: 2, will: 1 }); s.flag('tc_wait'); return '你排到窗口，报了编号。发卡的人没抬头。'; } },
          { t: '绕开窗口，从别的路进', r: s => { s.add({ fars: 3, vit: -1 }); s.flag('tc_side'); return '你们从运货的通道进去。里面比外面冷。'; } },
          { t: '在队里找人搭话', r: s => { s.add({ know: 2, fame: 1 }); return '你问了两个人。一个说他们是从远北来的，一个什么也不说。'; } }
        ]
      },
      {
        text: '安置房里有人住过的痕迹：桌上的药盒开着，床铺是温的，人不见了。半夜，地下层里另一支队伍上来接头——袖标是橙色的。',
        choices: [
          { t: '跟整合运动一起干', r: s => { s.add({ fame: 3, will: 3 }); s.flag('tc_merge'); return '两边的人握了手。他们说石墙里是燃料工厂。'; } },
          { t: '只查自己的事', r: s => { s.add({ know: 4, fars: 3 }); s.flag('tc_truth'); return '你没跟他们走。你只想弄清那些得怪病的人被送去了哪里。'; } },
          { t: '先把人带出去', r: s => { s.leaveCareer(); s.setCareer('流民', 0); s.place = '乡下'; s.add({ fars: 3, will: 2 }); return '你带着十几个人出了城。第二天，城被自己的军队轰了一遍。'; } }
        ]
      },
      {
        text: '中午，感染者被集结起来。图林带人往外走，整合运动去吸引军方的注意。有人问：我们算赢了吗。没人回答。',
        choices: [
          { t: '带人出城', r: s => { s.add({ fame: 3, will: 3, vit: -2 }); s.flag('tc_out'); return '你带着队伍往城外走。路上没有一个人回头。'; } },
          { t: '折回去接没出来的人', r: s => { s.add({ vit: -4, fame: 4, will: 3 }); s.expose(10); if (s.risk(0.3)) { s.die('死在泽尔格勒的废墟里'); return '你进去了，没出来。'; } return '你背出来三个人。其中一个没撑到医院。'; } },
          { t: '把名单带出去', r: s => { s.add({ know: 4, will: 3 }); s.flag('tc_names'); return '你把名字写在布上，缝进衣里。'; } }
        ]
      },
      {
        text: '傍晚，第一集团军的炮口抬起来。你们站在城外的坡上，看得见那面石墙。',
        choices: [
          { t: '留在城外', r: s => { s.add({ will: 2, fars: 2 }); s.flag('tc_stay'); return '你站着看。炮声一下一下，很久才停。'; } },
          { t: '带着队伍继续走', r: s => { s.place = '乡下'; s.add({ fars: 3, will: 2 }); return '你带着人往南走。走到天黑，才有人开始说话。'; } },
          { t: '把这几天的名字写下来', r: s => { s.add({ know: 3, will: 4 }); return '你写满了一页。有些名字只记得一半。'; } }
        ]
      }
    ]
  },

  miner_camp: {
    id: 'miner_camp',
    name: '远北·矿工',
    intensity: 4,
    year: 1101,
    month: 10,
    onEnd: (s) => { s.flag('miner_camp_done'); },
    stages: [
      {
        text: '队伍沿着铁路往圣骏堡走。人越走越多，粮越走越少。带队的说：到了城下就有人接应。',
        choices: [
          { t: '走在队伍前面', r: s => { s.add({ will: 3, fame: 2 }); s.flag('mc_front'); return '你走在前面。回头时，队伍长得看不到尾。'; } },
          { t: '留下照看走不动的人', r: s => { s.add({ will: 4, vit: -2 }); s.flag('mc_rear'); return '你把走不动的人一个一个劝上车。车是借的，随时可能被要回去。'; } },
          { t: '去找吃的', r: s => { s.add({ fars: 3, vit: -1 }); s.flag('mc_food'); return '你带着几个人去附近的村子换粮。换回来的比要回来的多。'; } }
        ]
      },
      {
        text: '半夜，队伍后面起了火。有人放火烧了给过粮的村子。带队的把人叫到一起，说：这不是我们干的。',
        choices: [
          { t: '跟着去追放火的人', r: s => { s.add({ vit: -2, fame: 3, will: 2 }); s.flag('mc_pursue'); if (s.risk(0.2)) { s.die('死在追人的路上'); return '你们追到天亮。最后找到的是几具尸体。'; } return '你们把人抓住了。带队的看了很久，说：交给村子。'; } },
          { t: '留在队伍里安抚', r: s => { s.add({ will: 3, fame: 2 }); return '你在队伍里走了一夜。有人在哭，有人在骂。'; } },
          { t: '带着自己的人离开', r: s => { s.leaveCareer(); s.setCareer('流民', 0); s.place = '乡下'; s.add({ fars: 3, will: 1 }); return '你带着自己的人往南走。后来的事你是听说的。'; } }
        ]
      },
      {
        text: '在涅瓦湖边，队伍停下来。前面是集团军的阵地，炮口已经抬起来了。带队的把矿灯举过头顶。',
        choices: [
          { t: '跟着他往前', r: s => { s.add({ vit: -6, fame: 5, will: 5 }); s.flag('mc_charge'); if (s.risk(0.45)) { s.die('死在涅瓦湖边的矿工队伍里'); return '你往前走，然后就没有然后了。'; } return '你们冲过去了。活着的人不到一半，可消息传出去了。'; } },
          { t: '把矿灯放下，往回走', r: s => { s.leaveCareer(); s.setCareer('流民', 0); s.place = '乡下'; s.add({ fars: 4, will: -2 }); return '你把矿灯放在地上，转身往南。没有一个人骂你。'; } },
          { t: '从侧面的冰面绕过去', r: s => { s.add({ fars: 4, vit: -3, will: 2 }); s.place = '乡下'; s.flag('mc_scatter'); return '你带着十几个人从冰上绕。冰裂了两次，最后一次没人掉下去。'; } }
        ]
      }
    ]
  },

  blade_camp: {
    id: 'blade_camp',
    name: '圣骏堡·皇宫',
    intensity: 5,
    year: 1102,
    month: 2,
    stages: [
      {
        text: '皇宫被攻破的那一夜，你们守在阶前。皇女的人从三个方向上来。有人问：皇帝还在里面吗。',
        choices: [
          { t: '按命令守住阶前', r: s => { s.add({ vit: -4, fame: 3, will: 4 }); s.flag('bc_hold'); if (s.risk(0.3)) { s.die('死在皇宫阶前'); return '你守着。后来阶前的砖都换了，没人记得是谁的血。'; } return '你们守到天亮。阶前的人少了一半。'; } },
          { t: '护送皇帝走', r: s => { s.add({ vit: -3, will: 3, fame: 2 }); s.flag('bc_escort'); return '你们护着车队往西去。皇帝在车里一直没说话。'; } },
          { t: '去找那个声音的来源', r: s => { s.add({ vit: -5, fame: 4, will: 5 }); s.flag('bc_seek'); if (s.risk(0.4)) { s.die('死在大殿的幻象里'); return '你找到了。它不在那里，可它的声音贴在你耳朵后面。'; } return '你们撞上了它的影响。有人开始朝自己人举刀，可它也被你们拖住了。'; } }
        ]
      },
      {
        text: '圣愚不是人。它不在这条街上，可它的声音从很多个方向来，像不止一张嘴在说话。队伍里有人开始往后看。',
        choices: [
          { t: '咬住舌头，站住', r: s => { s.add({ vit: -2, will: 4 }); s.flag('bc_bite'); return '你咬到出血。血味让你清醒了一点。'; } },
          { t: '带人往地下撤', r: s => { s.add({ fars: 3, will: 2 }); s.flag('bc_under'); return '你们退进地下通道。上面还在响。'; } },
          { t: '冲上去', r: s => { s.add({ vit: -5, fame: 4, will: 4 }); if (s.risk(0.35)) { s.die('死在大殿的幻象里'); return '你冲上去。它不在那里。'; } return '你冲上去，砍中了空处。声音停了一瞬。'; } }
        ]
      },
      {
        text: '天亮时，宫里已经没有皇帝了。你们站在空殿里，身上的伤还在流血。',
        choices: [
          { t: '守着空殿', r: s => { s.add({ will: 4, fame: 1 }); s.flag('bc_empty'); return '你们守着。殿里没有别人，连旗都没人换。'; } },
          { t: '把武器放下，走出去', r: s => { if (s.career === '内卫') { s.add({ will: 2, fars: 1 }); s.flag('bc_waiting'); return '你把刀放在地上。刀没有「不干了」这一说，只能被收走。第二天，你还在阶前。'; } s.leaveCareer(); s.setCareer('流民', 0); s.add({ will: 2, fars: 3 }); return '你把刀放在地上。门口的人看了你一眼，没拦。'; } },
          { t: '去找还活着的同僚', r: s => { s.add({ fame: 2, will: 3, vit: -2 }); return '你在偏殿找到两个人。他们问：皇帝呢。你说不知道。'; } }
        ]
      }
    ]
  },

  /* 视角：矿区招工队（矿工/工人/学者/术师）。罗德岛小队是第16章里外来的另一队，不点名。 */
  north_mine: {
    id: 'north_mine',
    name: '远北中心矿区',
    intensity: 3,
    year: 1101,
    month: 10,
    stages: [
      {
        text: '矿区的住宿区空着，门大多没锁。比你们先到的是一支罗德岛小队：带仪器的那个年轻干员蹲在污染区边上，说仪器全失灵了，测不出范围。有人说这里离萨米还隔着三分之一个乌萨斯，可空气里的味道不对。',
        choices: [
          { t: '先去住宿区看看', r: s => { s.add({ fars: 2, know: 2 }); s.flag('nm_dorm'); return '屋里的饭还摆在桌上，冻住了。有人走得很急。'; } },
          { t: '跟着设备走', r: s => { s.add({ know: 3, fars: 1 }); s.flag('nm_device'); return '设备走到一片空地上就不动了。那个年轻干员敲了两下，骂了一句。'; } },
          { t: '沿矿道往下走', r: s => { s.add({ vit: -2, fars: 2 }); s.expose(8); s.flag('nm_shaft'); return '矿道里有风。风是从下面上来的。'; } }
        ],
        choicesBy: {
          labor: [
            { t: '去看通风井还在不在转', r: s => { s.add({ know: 3, fars: 1 }); s.flag('nm_vent'); return '通风井的扇叶卡住了。你知道该往哪儿砸。'; } },
            { t: '在矿道口找班次牌', r: s => { s.add({ know: 2, will: 1 }); return '班次牌停在十天前。最后一批人下井之后，没有上来换班的记录。'; } },
            { t: '去住宿区找留下的东西', r: s => { s.add({ fars: 2, know: 2 }); return '你找到几本日志，字迹越来越潦草。'; } }
          ],
          mind: [
            { t: '把仪器上的读数抄下来', r: s => { s.add({ know: 3, fars: 2 }); s.flag('nm_read'); return '读数一直在跳，只有几个数停着不动。你把它们抄在本子上。'; } },
            { t: '去翻研究所留下的记录', r: s => { s.add({ know: 4, fars: 1 }); s.flag('nm_scout'); return '研究所的墙是新的，门是从里面锁的。窗户上贴着纸。'; } },
            { t: '先问清楚幸存者见过什么', r: s => { s.add({ know: 2, will: 2 }); return '他们说得零碎：白色的东西，会走，会发光。你记下了这几个词。'; } }
          ]
        }
      },
      {
        text: '污染区的边界看不见。罗德岛的人说，仪器失灵最麻烦的地方不是测不到，是你不知道自己什么时候已经走进去了。',
        choices: [
          { t: '照原路退回', r: s => { s.add({ fars: 2, will: 1 }); return '你退回去，把脚印留在雪上。'; } },
          { t: '继续往前，找研究站', r: s => { s.add({ vit: -3, know: 3 }); s.expose(12); if (s.risk(0.25)) { s.die('死在远北的污染区里'); return '你往前走，越走越安静。然后就没有然后了。'; } return '你找到一处研究站的残骸。记录本还在，字被水泡过。'; } },
          { t: '就地扎营，等风停', r: s => { s.add({ vit: 1, will: 2 }); return '你们支起帐篷。风刮了一夜。'; } }
        ]
      },
      {
        text: '矿道深处有人在说话。是幸存者，也可能是别的东西。他们听见你们的声音，停了一下，又开始说。',
        choices: [
          { t: '回话', r: s => { s.add({ will: 3, fame: 2, vit: -2 }); s.flag('nm_answer'); return '你们对上话了。是矿上的工人，十几个人，靠着通风口活到现在。'; } },
          { t: '先看清是什么', r: s => { s.add({ fars: 3, know: 2 }); return '你们贴着墙看。是人，瘦得不像人。'; } },
          { t: '绕开', r: s => { s.add({ fars: 2, will: -1 }); return '你们绕开了。后面的声音一直跟着，直到你们走出矿道。'; } }
        ]
      },
      {
        text: '出矿区的时候，研究所方向起了火。罗德岛的人说那不是他们点的。有人说，里面的东西最好别再有人去找。',
        choices: [
          { t: '带幸存者往外走', r: s => { s.add({ will: 3, fame: 2, vit: -2 }); s.flag('nm_lead'); return '你带着他们走了两天。有人没能走完。'; } },
          { t: '去研究所看一眼', r: s => { s.add({ know: 3, vit: -3 }); s.expose(10); if (s.risk(0.3)) { s.die('死在研究所的火里'); return '你进去看了一眼。火烧得比你想的快。'; } return '你看见一排编号的门。门后面有东西。'; } },
          { t: '把坐标报上去', r: s => { s.add({ know: 2, fame: 1, will: 2 }); s.flag('nm_report'); return '你把坐标写在报告上。批注只有两个字：暂缓。'; } }
        ]
      }
    ]
  },
  bloodpeak: {
    id: 'bloodpeak',
    name: '血峰',
    intensity: 5,
    year: 1072,
    month: 9,
    stages: [
      {
        text: '集团军群在荒原上排开。上头说，东边的防线一天就破了，你们是第二梯队。',
        choices: [
          { t: '按命令压上去', r: s => { s.add({fame:2,vit:-2,will:2}); return '你跟着队伍往前走。前面的人已经开始跑了，方向是反的。'; } },
          { t: '先带人修工事', r: s => { s.add({fars:2,know:2,vit:1}); return '你们挖了半天。后来这道工事只多撑了一小时。'; } },
          { t: '拦住传令兵，问前面到底怎么了', r: s => { s.add({know:3,fars:1}); return '传令兵说了三个字：没守住。然后就走了。'; } },
        ]
      },
      {
        text: '第一道防线没了。传令的人换了三拨，最后一拨说：往西走，能走多少算多少。',
        choices: [
          { t: '收拢散兵，一起走', r: s => { s.add({fame:3,will:3,vit:-2}); if (s.risk(0.2)) { s.die('死在血峰的溃退里'); return '你来回跑了三趟。第四趟的时候，雪塌了下来。'; } return '你收拢了三十几个人。他们跟在你后面，没人说话。'; } },
          { t: '跟着人流跑', r: s => { s.add({fars:3,vit:1}); return '你跑得比谁都快。跑到天黑，身边已经没有认识的人了。'; } },
          { t: '留下来掩护伤员', r: s => { s.add({will:4,fame:2,vit:-3}); if (s.risk(0.25)) { s.die('死在血峰的雪地里'); return '你把人拖到一半，追兵上来了。'; } return '你拖出来两个人。第三个太重了，你松了手。'; } },
        ]
      },
      {
        text: '雪化了一层，露出下面一层。再化一层，又露出下面一层。收尸队一年来两次。',
        choices: [
          { t: '把军牌都收起来', r: s => { s.add({know:2,will:3,vit:-1}); return '你收了一袋军牌。后来它们被装进一个箱子，箱子没有名字。'; } },
          { t: '按命令把尸体埋了', r: s => { s.add({will:2,fame:1,vit:-2}); return '你们埋了三天。第四天，新的雪盖上来，就什么也看不出来了。'; } },
          { t: '什么也不做，回去复命', r: s => { s.add({fars:2,will:-1}); return '你回去了。报告上写「已完成清理」，没有人再问。'; } },
        ]
      },
      {
        text: '皇帝一年后死了。军务处的册子上，你们这一仗被写成「战略转移」。',
        choices: [
          { t: '把真实经过写下来', r: s => { s.add({know:3,will:3,fame:-2}); return '你写了十二页。册子收上去，再没发回来。'; } },
          { t: '照着「战略转移」签字', r: s => { s.add({wealth:2,will:-2}); return '你签了。补发的军饷不多，但够家里过一冬。'; } },
          { t: '把番号和名字抄一份，藏起来', roles:['soldier'], r: s => { s.add({know:2,will:2,fars:1}); return '你抄了一份。很多年后，有人拿着它来问你：这上面有没有我父亲。'; } },
        ]
      },
    ]
  },
  rebellion: {
    id: 'rebellion',
    name: '大叛乱',
    intensity: 4,
    year: 1074,
    month: 12,
    stages: [
      {
        text: '1074 年冬，第六集团军占领格里高利省，把省议会全员以军法处死。命令传到你们营：收拾行装，向圣骏堡开拔。',
        choices: [
          { t: '跟着第六集团军走', roles: ['soldier'], r: s => { s.add({fame:2,will:2,vit:-1}); s.flag('rb_sixth'); return '你们连夜出发。路边的村子门窗紧闭，没有人出来看。'; } },
          { t: '把消息送给第五集团军', r: s => { s.add({fars:3,will:3,fame:-2}); s.flag('rb_report'); if (s.chance(0.3)) { s.add({vit:-5}); return '你绕小路把信送了出去。回营时，营门口已经换了岗。'; } return '信送到了。你不知道它最后落在谁手里。'; } },
          { t: '称病，留在营地', r: s => { s.add({fars:2,will:1,fame:-1}); s.flag('rb_stay'); return '你留在了营地。前线的消息一天比一天乱。'; } }
        ]
      },
      {
        text: '年末，第五集团军在圣骏堡城外迎面撞上第六、第八集团军。雪地上摆不开阵，命令一层层传下来，最后只剩下两个字：顶住。',
        choices: [
          { t: '守住自己这一段', roles: ['soldier'], r: s => { s.add({vit:-3,will:3,fame:2}); if (s.chance(0.25)) { s.die('死在大叛乱的第一场会战'); return '你没有等到换防。'; } return '你们守住了。撤下去的时候，阵地上还站着的人不到一半。'; } },
          { t: '带人往城边撤', r: s => { s.add({fars:3,will:2,fame:-2}); return '你带着几个人退到城墙根下。后面的人没有跟上来。'; } },
          { t: '去找能主事的人', r: s => { s.add({know:3,fars:2}); return '你找到一个参谋。他看了你一眼，说：现在没有人能主事。'; } }
        ]
      },
      {
        text: '第二年春天，第二、第七集团军从卡西米尔前线回援。战火沿着铁路烧遍乌萨斯，圣骏堡的城门关了整整一个冬天。',
        choices: [
          { t: '随援军回师', roles: ['soldier'], r: s => { s.add({fame:3,will:2,vit:-2}); s.flag('rb_return'); return '你们从西边回来。沿途的车站都停了，铁轨上全是雪。'; } },
          { t: '留在原地守粮道', r: s => { s.add({know:2,will:2,wealth:-1}); return '你留下来守粮道。前线缺的不是人，是能送到嘴里的东西。'; } },
          { t: '趁乱把家里人送走', r: s => { s.add({fars:4,will:2,wealth:-2}); s.flag('rb_family'); return '你把家里人送上了往北的车。车开走以后，你在站台上站了很久。'; } }
        ]
      },
      {
        text: '1076 年冬，叛乱平定。第六、第八集团军的军旗被收走，番号等着清算；活下来的人先要学会怎么在名册上消失。',
        choices: [
          { t: '交出兵籍，回地方', roles: ['soldier'], r: s => { s.leaveCareer(); s.setCareer('流民',0); s.add({will:3,fars:2}); return '你把军装叠好，交回去。走出营门的时候，没有人送你。'; } },
          { t: '留下来等整编', roles: ['soldier'], r: s => { s.add({will:2,fame:-1}); s.flag('rb_wait'); return '你留在了营里。整编的册子一本一本往下发，你的名字在很后面。'; } },
          { t: '去打听那些被裁掉的人', r: s => { s.add({know:3,fars:2,fame:-1}); return '你问了几个人。有人让你别问，有人自己也想知道。'; } }
        ]
      }
    ]
  },
  peterheim: {
    id: 'peterheim',
    name: '彼得海姆中学',
    intensity: 4,
    year: 1096,
    month: 12,
    stages: [
      {
        text: '门是从外面钉死的，说是「为了安全」。楼里的粮食按人头分，第三天开始有人抢。',
        choices: [
          { t: '守住楼梯口', r: s => { s.add({fame:4,will:4,vit:-2}); if (s.risk(0.3)) { s.add({vit:-7}); return '你们守了六天。第七天，门被打开了，但里面已经不像学校了。'; } return '你们守住了。后来有人在楼梯上刻了一行字，被新来的学生磨掉了。'; } },
          { t: '一个人躲进锅炉房', roles:['civilian','student','noble','infected','retired'], r: s => { s.add({fars:3,will:2}); return '你在锅炉房躲到最后。出来时，楼里安静得不像话。'; } },
          { t: '翻窗出去找吃的', r: s => { s.add({fame:2,know:2,vit:-2}); if (s.chance(0.35)) { s.add({vit:-5}); return '你隔着墙求了很久。外面的人给了一袋面，也记住了你的脸。'; } return '你把墙缝里塞进来的东西捡了回去，一句话也没说。'; } },
        ]
      },
      {
        text: '一个叫凛冬的学生把大家按班分组，把教室改成据点，楼梯口守住。名单上的人越来越多。',
        choices: [
          { t: '把名单整理出来', r: s => { s.add({know:3,will:2}); return '你记了满满一本。后来这本子被谁拿走了，你不知道。'; } },
          { t: '去和隔壁楼的人联络', r: s => { s.add({fars:3,fame:2}); if (s.risk(0.2)) { s.add({vit:-4}); return '你翻过两个屋顶，被流弹擦了一下。'; } return '你联系上了隔壁楼的人。他们那边更糟。'; } },
          { t: '把吃的分给低年级', r: s => { s.add({will:3,fame:2,vit:-2}); return '你分了自己的那份。低年级的人没有说谢，只是看着你。'; } },
        ]
      },
      {
        text: '第七天，门被打开了。外面的人穿着不属于任何一方的衣服，说是来接人的。',
        choices: [
          { t: '跟着他们走', r: s => { s.add({will:2,know:1}); s.place='新城'; return '你们跟着走了。走出校门的时候，没有人回头。'; } },
          { t: '先去找名单上的人', r: s => { s.add({will:4,fame:2,vit:-3}); if (s.risk(0.3)) { s.die('死在彼得海姆的楼道里'); return '你回去找了一圈，楼塌了。'; } s.place='新城'; return '你带出来三个。第四个已经在名单上划掉了。后来你们被安置到新城。'; } },
          { t: '留在学校，等家人来接', roles:['student'], r: s => { s.add({fars:2,will:1}); s.place='新城'; return '你留下了。后来接你的人没有来，你自己走了出去，在旧城旁的新城落了脚。'; } },
        ]
      },
      {
        text: '你们跟着人流往南。后来有人管那段日子叫「彼得海姆」，像在说一个很远的地方。',
        choices: [
          { t: '把名字记下来', r: s => { s.add({know:3,will:2}); return '你把记得的名字写下来。写到最后，手开始抖。'; } },
          { t: '不再提这件事', r: s => { s.add({fars:3,will:-2}); return '后来再有人问，你说你不记得了。'; } },
          { t: '去找还能上学的孩子', r: s => { s.add({fame:2,know:2,will:2}); return '你找了几个。他们跟着你走了一段，又各自散了。'; } },
        ]
      },
    ]
  },

  katorga_wall: {
    id: 'katorga_wall',
    name: '卡托加·墙外',
    intensity: 3,
    year: 1101,
    month: 12,
    stages: [
      {
        text: '十二月二十四日，舞会照办。卡托加区那边封了路，说是为了「安全」。',
        choices: [
          { t: '去卡托加看看', r: s => { s.add({will:2,fars:1}); s.place='圣骏堡'; return '你往卡托加走。越走人越多，没人说话。'; } },
          { t: '留在厂里等消息', r: s => { s.add({wealth:1,know:1}); return '你留下了。消息一条比一条坏。'; } },
          { t: '回家，把门关好', r: s => { s.add({will:1,fars:2}); return '你把门关好。外面响了一夜。'; } },
        ]
      },
      {
        text: '卡托加区的封锁又紧了一层：墙加高了，门口架起重弩，进出都要名单。无缚者同盟的人在巷子里发名单，住在这里的人还没搬完。',
        choices: [
          { t: '把名单撕下来', r: s => { s.add({will:3,fame:2}); if (s.risk(0.25)) { s.die('死在卡托加的墙下'); return '你刚撕下来，后面就有人喊了一声。'; } return '名单没了，搜的人照样搜。'; } },
          { t: '把孩子送出城', r: s => { s.add({will:3,fame:2,vit:-2}); return '你把两个孩子送到城外亲戚家。回来时街上已经空了。'; } },
          { t: '去帮人搬东西', r: s => { s.add({fame:2,will:2,vit:-2}); return '你搬了一天。东西比人多，人也比东西沉。'; } },
        ]
      },
      {
        text: '一月三日，墙外堆起东西来——那是伊戈尔大帝的雕像，被推倒了，砸成几块。一个叫索尼娅的学生在前面喊号子，第一批人踩着雕像往上爬。',
        choices: [
          { t: '踩着雕像往上爬', r: s => { s.add({vit:-4,will:4,fame:3}); if (s.risk(0.3)) { s.die('死在卡托加的墙下'); return '你挤到一半，墙塌了一截。'; } return '你从缺口挤进去。里面的人扶着你的手，把你往里拽。'; } },
          { t: '在下面递工具', r: s => { s.add({vit:-3,will:3}); return '你在下面递工具。手被磨破了很多次，天黑时已经不听使唤。'; } },
          { t: '带人去砸另一边的锁', r: s => { s.add({know:2,fars:3,fame:2}); return '你们砸开一扇侧门。门后面是一整条街的人。'; } },
        ]
      },
      {
        text: '天亮的时候，封锁线退了一点。墙上的口子被撑大了，人一批批往外走。',
        choices: [
          { t: '带人往外冲', r: s => { s.add({vit:-3,fame:4,will:3}); if (s.risk(0.2)) { s.die('死在卡托加突围'); return '你冲在最前面。前面是空的，后面也是。'; } return '你们冲了出去。数人的时候，少了一半。'; } },
          { t: '留下来组织撤退', r: s => { s.add({will:4,fame:3,vit:-2}); return '你是最后一批出去的。回头看了一眼，那边已经没灯了。'; } },
          { t: '把名单和档案带出去', r: s => { s.add({know:4,will:3,fame:2}); return '你抱着那摞纸跑。后来它们被抄了很多份。'; } },
        ]
      },
    ]
  },
  uka_farm: {
    id: 'uka_farm',
    name: '乌卡边境·农庄',
    intensity: 3,
    year: 1102,
    month: 2,
    stages: [
      {
        text: '冬天快过去了。农庄里多了几十口人，地里的活不够分，饭也不够分。',
        choices: [
          { t: '带人把地分了', r: s => { s.add({fame:3,will:3,know:1}); return '你把地分成小块。有人嫌少，也有人说够了。'; } },
          { t: '去边境线上看路', r: s => { s.add({fars:3,know:2}); return '你走了一天。路上没有任何标记，只有雪。'; } },
          { t: '留下来修屋顶', r: s => { s.add({vit:2,will:2,wealth:1}); return '你们修了三天屋顶。第四天，远处来了车。'; } },
        ]
      },
      {
        text: '一队人从远北来，带着圣像，也带着伤员。带头的人说：我们没地方去了。',
        choices: [
          { t: '让他们进来', r: s => { s.add({fame:3,will:4,wealth:-2}); return '你开了门。他们进来的时候，有人跪下来亲吻门槛。'; } },
          { t: '先问清楚后面有没有人跟着', r: s => { s.add({know:3,fars:2}); return '来的人说：后面有。你没再问。'; } },
          { t: '只收伤员', r: s => { s.add({will:2,know:2,wealth:-1}); return '他们把伤员放下，其余的人在村口站了一夜。'; } },
        ]
      },
      {
        text: '第二天，集团军的车队出现在雪线上。有人说只是路过，有人说他们带着炮。',
        choices: [
          { t: '带人把能带走的都装车', r: s => { s.add({will:3,fars:3,vit:-2}); return '你们装了一夜。装不下的，都留在了雪地里。'; } },
          { t: '去和车队的人说话', r: s => { s.add({know:2,fame:2,will:2}); if (s.risk(0.25)) { s.add({vit:-4}); return '你走到半路，他们先开了炮。'; } return '带队的说：奉命行事。你问：什么命。他没回答。'; } },
          { t: '留下，把地里的东西烧了', r: s => { s.add({will:4,fame:-1,wealth:-2}); return '你点了火。麦苗烧起来的时候，有一股甜味。'; } },
        ]
      },
      {
        text: '农庄没了。活下来的人往南走，走到天亮，才有人敢回头。',
        choices: [
          { t: '带着人继续走', r: s => { s.add({will:3,fame:3,vit:-2}); return '你带走了几十个人。路上又少了几个。'; } },
          { t: '留下来找没出来的人', r: s => { s.add({vit:-4,fame:4,will:3}); if (s.risk(0.3)) { s.die('死在乌卡边境的雪里'); return '你回去找了一圈。院子是空的，灶还是热的。'; } return '你带出来两个人。一个没有说话，另一个一直说对不起。'; } },
          { t: '一个人走，不跟他们', r: s => { s.add({fars:4,will:1}); return '你一个人走。后来有人问起农庄，你说你没去过。'; } },
        ]
      },
    ]
  },
  capital_coup: {
    id: 'capital_coup',
    name: '圣骏堡·政变',
    intensity: 4,
    year: 1102,
    month: 3,
    stages: [
      {
        text: '命令下来了：守住皇宫。你看了一眼街上的旗子——已经换过一轮了。',
        choices: [
          { t: '进皇宫布防', r: s => { s.add({will:3,fame:2,vit:-1}); s.place='圣骏堡'; return '你们进了皇宫。宫墙比外面看着的高。'; } },
          { t: '先去营房把家里人安置好', r: s => { s.add({fars:2,will:2}); return '你把家里人送出了城。回来的时候，宫里已经戒严。'; } },
          { t: '把命令压下来，等一等', r: s => { s.add({know:3,fars:2,fame:-1}); return '你把命令压在桌上。第二天，又送来一份。'; } },
        ]
      },
      {
        text: '城里分成三边：中央军、叛军、看风向的。街上贴的告示一天换一张。',
        choices: [
          { t: '跟着中央军走', roles:['soldier'], r: s => { s.add({fame:3,will:2,vit:-2}); return '你跟着中央军。他们的旗子新，人却旧。'; } },
          { t: '跟着叛军走', roles:['soldier'], r: s => { s.add({fame:4,will:3,vit:-2}); return '你跟着叛军。队伍里有人认得你，也有人装作不认得。'; } },
          { t: '按兵不动，等命令', r: s => { s.add({know:3,fars:2,fame:-2}); return '你关了营门。两边都派人来问你的意思。你说：等命令。'; } },
        ]
      },
      {
        text: '第三天，皇宫外面围了三层人。有人在喊名字，也有人只是站着。',
        choices: [
          { t: '守到最后', r: s => { s.add({fame:5,will:4,vit:-4}); if (s.risk(0.4)) { s.die('死在圣骏堡的皇宫前'); return '你们守到中午。援军没来，来的是劝降的人。'; } return '你们守住了。三天后，命令换了个签发的名字。'; } },
          { t: '放下武器，开门', r: s => { s.add({will:-2,fars:3,fame:-2}); return '你把武器堆在门口。进来的人看了你一眼，让你走了。'; } },
          { t: '带人从侧门撤出去', r: s => { s.add({fars:4,vit:-2,will:2}); return '你们从侧门走了。宫里还在响，响了一天。'; } },
        ]
      },
      {
        text: '政变结束了。宫里的门换了一把锁，站岗的人换了身衣服。',
        choices: [
          { t: '留在军中，等新命令', r: s => { s.add({wealth:2,will:2,fame:1}); return '你留在军中。新命令下来的时候，签名是别人的。'; } },
          { t: '把军装脱了，回家', roles:['soldier'], r: s => { s.leaveCareer(); s.setCareer('流民',0); s.add({will:3,fars:2}); return '你脱了军装。走回家的时候，街上已经没有人看旗子了。'; } },
          { t: '把那天看见的写下来', r: s => { s.add({know:4,will:3,fame:-1}); return '你写了几页。写完把它藏在地板下面。'; } },
        ]
      },
    ]
  },
  new_ursus_order: {
    id: 'new_ursus_order',
    name: '新乌萨斯·公民大会',
    intensity: 2,
    year: 1102,
    month: 4,
    stages: [
      {
        text: '新政府的告示换了三种写法。街上有人在拆牌子，也有人在捡牌子。',
        choices: [
          { t: '去告示栏前听人念', r: s => { s.add({know:3,will:1}); return '念的人念得很慢。念完，看的人比来的时候多。'; } },
          { t: '去工厂看看开没开工', r: s => { s.add({wealth:2,know:1}); return '工厂开了半天，又停了。管事的说在等新章程。'; } },
          { t: '先把自家门前的牌子换了', r: s => { s.add({fars:2,will:2}); return '你换了一块新牌子。钉子钉不进去，你换了三根。'; } },
        ]
      },
      {
        text: '圣骏堡第一次公民大会，议题是感染者的权利。开会的地方原来叫议会。',
        choices: [
          { t: '去旁听', r: s => { s.add({know:4,fame:1}); return '你站在门外听。里面吵得很厉害，但没人拍桌子。'; } },
          { t: '把消息抄下来传出去', r: s => { s.add({fame:2,know:3,fars:1}); return '你抄了几份。传到最后，字已经看不清了。'; } },
          { t: '不掺和，回去干活', r: s => { s.add({wealth:1,will:1}); return '你回去干活。街上的人换了说法，日子还是那些日子。'; } },
        ]
      },
      {
        text: '旧人的名单贴到第三批。有人来通知你去「办个手续」，时间定在明天上午。',
        choices: [
          { t: '按时去', r: s => { s.add({will:2,fame:-3,wealth:-2}); return '你去了。那间屋子很干净，桌上放着一份写好的东西。'; } },
          { t: '连夜出城', r: s => { s.place='乡下'; s.flag('fled_capital'); s.add({fars:4,will:3}); return '你走得很快，只带了一个包。出城的时候，岗哨在打瞌睡。'; } },
          { t: '把身份证明烧了，留下', r: s => { s.add({fars:3,know:2,will:2}); if (s.risk(0.3)) { s.add({fame:-3,wealth:-4}); return '你把纸烧了。第三天，有人敲门。'; } return '你把纸烧了。之后很多年，你都用另一个名字活着。'; } },
        ]
      },
      {
        text: '春天，帝国的名字正式作废。感染者第一次被写进法律上的平等条款。',
        choices: [
          { t: '去登记，领新的身份', r: s => { s.add({wealth:1,know:2,will:2}); return '登记的人查了册子，抬头看了你一眼，说：下一个。'; } },
          { t: '不登记，先看着', r: s => { s.add({fars:2,know:1}); return '你没去。街上的人一半在庆祝，一半在收拾东西。'; } },
          { t: '去找当年一起逃出来的人', r: s => { s.add({fars:2,will:3,fame:1}); return '你找了几个。有的还在，有的已经不在了。'; } },
        ]
      },
    ]
  },
  hilda_march: {
    id: 'hilda_march',
    name: '希尔达的队伍',
    intensity: 3,
    year: 1101,
    month: 8,
    stages: [
      {
        text: '队伍要动身了。往南。希尔达说：不勉强任何一位同胞。',
        choices: [
          { t: '去劝不愿走的人', r: s => { s.add({will:3,fame:2}); return '你劝了一夜。有人被你说动，有人把门关上。'; } },
          { t: '帮忙收拾辎重', r: s => { s.add({vit:2,know:2,will:2}); return '你把能带的都捆上车。带不走的，埋在了雪里。'; } },
          { t: '先去前面探路', r: s => { s.add({fars:4,know:2,vit:-2}); return '你走了一天。回来的路上，脚印已经被雪盖了一半。'; } },
        ]
      },
      {
        text: '集团军的小队封了山口。队伍在山这边停了三天，粮食见了底。',
        choices: [
          { t: '带人翻山绕过去', r: s => { s.add({vit:-4,fars:4,will:3}); if (s.risk(0.3)) { s.die('死在乌萨斯的山口'); return '山上下起了雪。你没有翻过去。'; } return '你们翻了两天。翻过去的时候，队伍里少了几个人。'; } },
          { t: '去和封锁的人谈', r: s => { s.add({know:2,fame:2,will:2}); if (s.risk(0.2)) { s.add({vit:-3}); return '你走过去，对面先动了手。'; } return '带队的人说：上头有令。你问：什么令。他没有回答。'; } },
          { t: '留下断后，让队伍先走', r: s => { s.add({fame:4,will:4,vit:-4}); if (s.risk(0.25)) { s.die('断后时死在山口'); return '你守到天黑。队伍走远了才有人回来找你。'; } return '你们守到天黑。找到你的时候，你正靠着石头坐着。'; } },
        ]
      },
      {
        text: '河开始化冻。队伍里有人说：过去了就好了。也有人说：过去了也不是家。',
        choices: [
          { t: '带人先过河', r: s => { s.add({fars:3,vit:-3,fame:2}); return '你先下的水。水比想的冷，也比想的浅。'; } },
          { t: '在河边等一等', r: s => { s.add({know:2,will:2}); return '你们等了两天。第三天，上游漂下来东西。'; } },
          { t: '去问希尔达，过了河去哪', r: s => { s.add({know:3,fars:1,will:1}); return '她说了个地方的名字。你记下了。'; } },
        ]
      },
      {
        text: '到北边的时候，队伍已经不剩多少人了。有人留下了，有人没跟上来。',
        choices: [
          { t: '留下来，重新开始', r: s => { s.add({will:4,fame:2,wealth:-1}); return '你们找了块地方。第一年种的东西，收成不好，但活下来了。'; } },
          { t: '继续跟着希尔达走', r: s => { s.add({will:3,fame:3}); s.flag('followed_hilda'); return '你继续跟着。前面的路还长，没有人问有多长。'; } },
          { t: '分开，自己找活路', r: s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:2}); return '你和他们分开走了。走出很远，还能听见他们在唱歌。'; } },
        ]
      },
    ]
  },

  coffin_lab: {
    id: 'coffin_lab',
    name: '石棺研究所',
    intensity: 3,
    year: 1077,
    month: 4,
    stages: [
      {
        text: '研究所从各处挑人，条件是「识字、手稳、不问」。你被挑中了，调令上只写了三个字：去报到。',
        choices: [
          { t: '去报到', r: s => { s.add({know:2,vit:1}); s.startCampaign('coffin_lab'); return '你去了。研究所的墙是新的，门是从里面锁的。'; } },
          { t: '找借口推掉', r: s => { s.add({fars:3,will:1,fame:-1}); return '你推掉了。调令收回去的时候，来人看了你很久。'; } },
          { t: '先去打听里面在做什么', r: s => { s.add({know:3,fars:1}); return '你打听到几个词。没有一个听起来像好事。'; } },
        ]
      },
      {
        text: '里面的人只谈编号，不谈名字。你被分到一张桌子，桌上放着一沓没有署名的表格。',
        choices: [
          { t: '照着做，不多问', r: s => { s.add({know:3,will:-1,wealth:1}); return '你做了一季。表格一张张填满，人一个个变少。'; } },
          { t: '偷偷抄一份数据', r: s => { s.add({know:4,fame:-1}); if (s.risk(0.2)) { s.add({vit:-4}); return '你抄到一半，有人从后面走过来。你没有回头。'; } return '你把抄好的东西缝进大衣里。'; } },
          { t: '记住那些名字', r: s => { s.add({know:3,will:3}); return '你把名字记在脑子里。后来有些名字，你再也想不起来。'; } },
        ]
      },
      {
        text: '那天夜里，研究所的灯全灭了。等外面的人反应过来，里面已经没了一大半。',
        choices: [
          { t: '冲进去抢出资料', r: s => { s.add({know:4,arts:2,vit:-3}); if (s.risk(0.4)) { s.die('死在石棺事件的那一夜'); return '你冲进去了。里面很黑，也很静。'; } return '你抢出一箱纸。后来那些纸成了你唯一没被收走的东西。'; } },
          { t: '躲进储物间，别出声', roles:['civilian','student','noble','infected','retired'], r: s => { s.add({fars:3,will:2}); return '你在储物间躲了一夜。外面的人走路很轻。'; } },
          { t: '带里面的人往外跑', r: s => { s.add({will:4,fame:3,vit:-4}); if (s.risk(0.3)) { s.die('死在石棺事件的夜里'); return '你带出来几个人，最后那个没能跟上。'; } return '你带出来五个人。他们都改了名字。'; } },
        ]
      },
      {
        text: '活下来的人被带走问话，回来之后改了自己的名字。研究所被填平了，上面盖了别的东西。',
        choices: [
          { t: '把名字改掉，把事忘掉', r: s => { s.add({fars:3,will:2,wealth:-1}); s.leaveCareer(); s.setCareer('流民',0); return '你改了名字。后来再有人问起，你说你没听说过那个研究所。'; } },
          { t: '把资料藏好，等以后', r: s => { s.add({know:3,will:3,fame:-1}); return '你把资料藏在地板下面。很多年后，它们还在那里。'; } },
          { t: '去找当年一起活下来的人', r: s => { s.add({fars:3,know:2,will:2}); return '你找到两个。第三个的名字，已经没人记得。'; } },
        ]
      },
    ]
  },

};

const CAMPAIGNS_FORWARD                              = {
  forward: {
    id: 'forward',
    name: '时间啊，向前！',
    intensity: 3,
    year: 1102,
    month: 3,
    perspOf: (career        , s      ) => career === '学生' ? 'student' : (s && s.estate === '贵族') ? 'noble' : career === '整合运动' ? 'reunion' : career === '图林追随者' ? 'tulin' : career === '军人' ? 'army' : null,
    stages: [
      {
        text: '三月，圣骏堡的冬天还没结束。巴别尔大街的老剧院外，学生谢尔戈被特辖局逼上露台，把罢工报纸撒向人群；卡托加区的工人继续停工，第五仓库的物资被工会悄悄转移。城里同时传来贵族府邸被查、特辖局挨家抓人的消息。',
        choices: [
          { t: '去卡托加，看看还能不能帮上忙', r: s => { s.flag('fw_katorga'); s.add({ will: 2, fame: 1 }); return '你走到卡托加。墙上的字还没干，门口已经有人在排队领东西。'; } },
          { t: '去第五仓库附近接应', r: s => { s.flag('fw_warehouse'); s.add({ fars: 2, vit: -1 }); return '仓库外面躺着一排空箱子。有人从后墙翻出来，把一卷名单塞进你手里。'; } },
          { t: '先送家里人出城', r: s => { s.flag('fw_family_out'); s.add({ fars: 3, will: 2 }); return '你把家里人送到城外的亲戚家，自己又回了城。城门口已经多了两道岗。'; } }
        ]
      },
      {
        text: '谢尔戈的死让各工会联合罢工。学生联合大会在铁河区秘密开会；特辖局追查卡特琳娜名单上的线人。罗德岛在安排感染者从卡托加出口出城；城外又传来消息：整合运动的残部和第一集团军达成了协议，正往圣骏堡开来。',
        choices: [
          { t: '帮工人把剩下的东西藏起来', r: s => { s.flag('fw_hide'); s.add({ fame: 2, fars: 2 }); return '你把箱子和名单分开藏。第二天来搜的人只找到几只空袋。'; } },
          { t: '跟罗德岛的人去安排出城', r: s => { s.flag('fw_rhodes_route'); s.add({ know: 2, will: 2 }); return '你跟着走了两趟水渠。路上的人很多，但没有人大声说话。'; } },
          { t: '去城墙上看联合军到哪了', r: s => { s.flag('fw_wall_watch'); s.add({ fars: 3, know: 1 }); return '你看见远处有一条很长的队伍。旗子不多，但走得很稳。'; } }
        ]
      },
      {
        text: '联合军到了城外。整合运动从东侧城门入城，第一集团军随后从南侧压住城防；特辖局在铁河区和第五仓库设卡，贵族们开始烧信件、转移财产，工厂停了，面包房门口排到街角。',
        choices: [
          { t: '给进城的人带路', r: s => { s.flag('fw_guide'); s.add({ fame: 3, will: 2 }); return '你带着一支小队穿过两条巷子。他们记住了你的门牌号，说以后会还。'; } },
          { t: '去救被压在街垒下面的人', r: s => { s.flag('fw_rescue'); s.add({ vit: -3, fame: 3, will: 2 }); return '你搬开石块，拖出两个人。第三个只听见声音，没能拖出来。'; } },
          { t: '留在地窖里等外面安静', r: s => { s.flag('fw_shelter'); s.add({ will: 2, fars: 1 }); return '地窖里挤了上百人。有人数数，数到一半，外面忽然更响了。'; } }
        ]
      },
      {
        text: '第一集团军突然调转方向，对刚进城的整合运动动手。协议成了一张废纸；第五集团军和罗德岛在街口顶住，圣骏堡变成一场巷战。学生把谢尔戈的名字印上新的传单，贵族府邸门口挤满讨说法的人。',
        choices: [
          { t: '护着平民往地下走', r: s => { s.flag('fw_protect'); s.add({ fame: 3, will: 3, vit: -2 }); return '你把一群人领进旧仓库。门关上以后，外面的脚步来来回回走了很久。'; } },
          { t: '跟整合运动一起往城外撤', r: s => { s.flag('fw_withdraw'); s.add({ fars: 3, will: 2 }); return '你跟着橙色袖标往西走。走到城门时，身后已经烧红了半边天。'; } },
          { t: '去找第五集团军的人', r: s => { s.flag('fw_fifth'); s.add({ know: 3, fars: 2 }); return '第五集团军的人在街口架起防线。他们没问你属于哪一边，只让你把伤员往里送。'; } }
        ]
      },
      {
        text: '皇宫区起火。费奥多尔、圣愚纳斯塔霞、塔露拉和米拉娜的消息混在一起，没人说得清哪一条是真的；旧贵族的旗和旧帝国的旗一起在火里落了下来。',
        choices: [
          { t: '去皇宫外救人', r: s => { s.flag('fw_palace_rescue'); s.add({ vit: -3, fame: 4, will: 3 }); if (s.risk(0.3)) { s.add({ vit: -5 }); return '你冲进火场，背出一个人，又被落下的梁挡住。后来是别人把你拖出来的。'; } return '你从宫墙外拖出三个人。天亮时，你已经不记得他们的脸。'; } },
          { t: '躲进地下室，等火过去', roles:['civilian','student','noble','infected','retired'], r: s => { s.flag('fw_hide_fire'); s.add({ vit: -1, will: 2 }); return '你在地下室坐到天亮。外面安静下来以后，门缝里都是灰。'; } },
          { t: '去广场，看最后是谁在管事', r: s => { s.flag('fw_square'); s.add({ fars: 3, know: 2 }); return '广场上换了三拨人。最后一拨没有旗，也没有口号，只是开始搬尸体。'; } }
        ]
      },
      {
        text: '天亮，大火熄灭。乌萨斯的帝国时代结束，新政府还没有名字；学生准备复课，贵族府邸门口有人在挨个念名字：有人被带走，有人交出了庄园契书；工人开始清理街道。',
        choices: [
          { t: '留在城里，参与重建', r: s => { s.flag('fw_rebuild'); s.add({ fame: 2, will: 2, wealth: -1 }); return '你留下来搬石头。第一天结束时，街角清出了一条能走人的路。'; } },
          { t: '离开圣骏堡，去别处生活', r: s => { s.place = '乡下'; s.flag('fw_leave'); s.add({ fars: 3, will: 2 }); return '你出了城。回头看时，城墙上的旗已经没有了。'; } },
          { t: '去找失散的同伴', r: s => { s.flag('fw_find'); s.add({ fars: 3, fame: 1, will: 2 }); return '你沿着伤员被送走的方向一路问。有人说见过，有人说没有。'; } }
        ]
      }
    ]
  }
};

const FORWARD_PERSPECTIVE_CHOICES                                                       = [
  {
    reunion: [
      { t: '去卡托加找九留下的记号', r: s => { s.flag('fw_reunion_mark'); s.add({ fars: 2, know: 1, will: 2 }); return '你只在墙根找到一截白色花枝，墙快塌了。'; } },
      { t: '跟雷德的人去接应仓库', r: s => { s.flag('fw_reunion_rede'); s.add({ fame: 2, will: 2, vit: -1 }); return '雷德的人从后墙翻进去。你留在外面接应，把出来的人一个个带走。'; } }
    ],
    tulin: [
      { t: '按图林的记号找米拉娜', r: s => { s.flag('fw_tulin_milana'); s.add({ know: 2, fame: 2 }); return '记号留在旧书摊的桌脚。你顺着找到米拉娜时，她正在把一叠名单分成三份。'; } },
      { t: '把卡德尔的人带进卡托加出口', r: s => { s.flag('fw_tulin_kadel'); s.add({ fars: 3, will: 2 }); return '你带着他们从水渠进城。卡德尔走在最后，把水面上的脚印一处处抹掉。'; } }
    ],
    army: [
      { t: '按城防军和卫戍军团的命令封锁仓库', r: s => { s.flag('fw_army_block'); s.add({ fame: 2, will: 1, fame: 0 }); return '你带人封了路口。仓库里面的人没有出来，外面的人也没有进去。'; } },
      { t: '把调令拿去给第五集团军看', r: s => { s.flag('fw_army_fifth'); s.add({ know: 3, fars: 2 }); return '第五集团军的军官看完调令，只问了一句：这命令是谁签的。'; } }
    ]
  },
  {
    reunion: [
      { t: '去卡托加出口接应九和西尔卡', r: s => { s.flag('fw_reunion_evac'); s.add({ fame: 3, will: 3, vit: -1 }); return '你在水渠口等到天亮。九走在最前面，肩上还背着一个走不动的人。'; } },
      { t: '帮塔露拉把话带进城里', r: s => { s.flag('fw_reunion_talulah'); s.add({ fars: 3, will: 2 }); return '你把话传给三处联络点。最后一处的人听完，把橙色袖标翻到里面。'; } }
    ],
    tulin: [
      { t: '帮罗德岛安排感染者出城', r: s => { s.flag('fw_tulin_rhodes'); s.add({ fame: 2, will: 3, vit: -1 }); return '你跟着医疗队走了一趟水渠。有人走不动，你就把他背到下一个出口。'; } },
      { t: '去查第一集团军的调动', r: s => { s.flag('fw_tulin_watch'); s.add({ know: 3, fars: 2 }); return '你在城墙下看了很久。第一集团军的旗号换了两次，第二回换得很快。'; } }
    ],
    army: [
      { t: '跟城防军去接应联合军', r: s => { s.flag('fw_army_joint'); s.add({ fame: 2, will: 2 }); return '你站在欢迎队伍里。来的队伍没有旗，只有很多人。'; } },
      { t: '拒绝向罢工工人动手', r: s => { s.flag('fw_army_refuse'); s.add({ will: 3, fame: -1 }); return '你把武器放低。带队的军官看了你一眼，没有当场追究。'; } }
    ]
  },
  {
    reunion: [
      { t: '给进城的整合运动带路', r: s => { s.flag('fw_reunion_guide'); s.add({ fame: 3, will: 2, know: 1 }); return '你带着他们穿过两条巷子。走到第三个路口时，前面已经有人把路障推开了。'; } },
      { t: '守住外城的撤退口', r: s => { s.flag('fw_reunion_hold'); s.add({ vit: -3, will: 3, fame: 2 }); return '你守在撤退口，把一批批人送出去。最后一批人过去时，天已经黑了。'; } }
    ],
    tulin: [
      { t: '给联合军带路，避开特辖局的卡', r: s => { s.flag('fw_tulin_guide'); s.add({ fars: 3, know: 2 }); return '你带着队伍绕开三个卡口。有人问你为什么认得这些路，你说以前送过信。'; } },
      { t: '在街口把伤员分出去', r: s => { s.flag('fw_tulin_triage'); s.add({ know: 2, fame: 2, will: 2 }); return '你把伤员分成两列：能走的往西，不能走的往地下室。没有人争。'; } }
    ],
    army: [
      { t: '按协议压住外城城防', r: s => { s.flag('fw_army_hold'); s.add({ fame: 2, will: 2, vit: -1 }); return '你按命令守住城防。第一集团军的旗就在不远处，和你同一边。'; } },
      { t: '去第五集团军的联络点', r: s => { s.flag('fw_army_liaison'); s.add({ know: 3, fars: 2 }); return '第五集团军的人没有多说，只给了你一张新的通行口令。'; } }
    ]
  },
  {
    reunion: [
      { t: '护着伤员往城外撤', r: s => { s.flag('fw_reunion_wounded'); s.add({ vit: -3, fame: 3, will: 2 }); return '你背着人往西走。身后的街口不断传来响声，谁也没有回头。'; } },
      { t: '接应被第一集团军切断的人', r: s => { s.flag('fw_reunion_cut'); s.add({ fars: 3, will: 3, fame: 2 }); return '你从侧巷摸回去，找到十几个人。带他们出来时，第一集团军的岗哨已经换了方向。'; } }
    ],
    tulin: [
      { t: '把图林的旧部带出巷战', r: s => { s.flag('fw_tulin_old'); s.add({ fame: 3, will: 3, vit: -2 }); return '你带着他们从屋顶走。最后一个人跳下来时，巷子两头都有人。'; } },
      { t: '去找米拉娜', r: s => { s.flag('fw_tulin_find_milana'); s.add({ fars: 3, know: 2 }); return '你在临时救护所找到米拉娜。她看见你，只问了一句：还有多少人没出来。'; } }
    ],
    army: [
      { t: '拒绝向整合运动动手', r: s => { s.flag('fw_army_standdown'); s.add({ will: 4, fame: -1 }); return '你把命令压下去。旁边的伍长看了你一眼，也把武器放低了。'; } },
      { t: '跟第五集团军一起反制第一集团军', r: s => { s.flag('fw_army_fifth2'); s.add({ fame: 3, will: 3, vit: -2 }); return '你跟着第五集团军的人调转方向。第一集团军的阵线没撑多久就散了。'; } }
    ]
  },
  {
    reunion: [
      { t: '去皇宫外找米拉娜和塔露拉', r: s => { s.flag('fw_reunion_palace'); s.add({ fars: 3, will: 2, fame: 1 }); return '你在宫墙外看见两个白发的身影。一个往里走，另一个在阶前停下。'; } },
      { t: '守住退路，让里面的人能出来', r: s => { s.flag('fw_reunion_exit'); s.add({ vit: -2, fame: 3, will: 3 }); return '你守住宫墙外的小门。出来的人一批接一批，你只认得其中的几张脸。'; } }
    ],
    tulin: [
      { t: '去皇宫附近找米拉娜', r: s => { s.flag('fw_tulin_palace'); s.add({ fars: 3, will: 2 }); return '你沿着伤员指的方向走。皇宫那边火烧得很高，米拉娜的名字被很多人同时提起。'; } },
      { t: '把最后一批伤员撤下去', r: s => { s.flag('fw_tulin_last'); s.add({ vit: -3, will: 3, fame: 2 }); return '你把最后一批人送进地下室。门关上时，外面的火光照亮了整条街。'; } }
    ],
    army: [
      { t: '守住皇宫外围，不再听城防军和卫戍军团的命令', r: s => { s.flag('fw_army_palace_hold'); s.add({ vit: -3, will: 3, fame: 2 }); return '你守在外围，没有再往前。第一集团军的传令兵来了三次，你都没有动。'; } },
      { t: '把武器交给第五集团军，去救火', r: s => { s.flag('fw_army_fire'); s.add({ will: 4, fame: 2, vit: -2 }); return '你把武器放在地上，跟第五集团军的人一起去抬水。'; } }
    ]
  },
  {
    reunion: [
      { t: '带剩下的人离开圣骏堡', r: s => { s.flag('fw_reunion_leave'); s.add({ fars: 3, will: 2, fame: 1 }); return '你带着人从西边的卡托加出口出城。走到城外，才有人开始问以后去哪。'; } },
      { t: '留在城里，把名字记下来', r: s => { s.flag('fw_reunion_names'); s.add({ know: 3, will: 2, fame: 2 }); return '你留在城里，把能记住的名字写下来。写了三天，纸不够了。'; } }
    ],
    tulin: [
      { t: '带剩下的人离开', r: s => { s.flag('fw_tulin_leave_city'); s.add({ fars: 3, will: 3, vit: -1 }); return '你带着人从卡托加出口出城。有人回头看了一眼，你没有。'; } },
      { t: '留在城里，把图林的名字写下来', r: s => { s.flag('fw_tulin_names'); s.add({ know: 4, will: 2, fame: 1 }); return '你不仅仅写了她的名字。又写满了半本。写到最后，手已经不听使唤了。'; } }
    ],
    army: [
      { t: '去新军登记，换一个番号', roles:['soldier'], r: s => { s.flag('fw_army_new'); s.add({ fame: 2, will: 2, wealth: 1 }); return '登记的人收了你的旧证件，发了一张新的。你看了很久才收起来。'; } },
      { t: '脱下军装，离开圣骏堡', roles:['soldier'], r: s => { s.flag('fw_army_leave'); s.place = '乡下'; s.add({ fars: 3, will: 2 }); return '你把军装叠好，放进柜子最底层。窗外的城还在响。'; } }
    ]
  }
];

const FORWARD_STUDENT_CHOICES          = [
  [
    { t: '去巴别尔大街老剧院找谢尔戈', r: s => { s.flag('fw_student_theatre'); s.add({ fame: 2, will: 2, fars: 1 }); return '你赶到老剧院时，谢尔戈已经在露台上。你看见他把报纸撒向人群。'; } },
    { t: '把刚印好的报纸藏进书箱', roles:['student'], r: s => { s.flag('fw_student_papers'); s.add({ know: 2, fars: 2 }); return '你把报纸一叠叠压进书箱。特辖局来查时，只翻到几本旧课本。'; } }
  ],
  [
    { t: '去铁河区参加学生联合大会', roles:['student'], r: s => { s.flag('fw_student_meeting'); s.add({ know: 3, fame: 2 }); return '会场在一间废弃的印刷所里。有人在墙上写下谢尔戈的名字，然后所有人站起来。'; } },
    { t: '给奥尔佳送一封信', r: s => { s.flag('fw_student_olga'); s.add({ fame: 2, will: 2 }); return '你把信送到奥尔佳手里。她看完之后，把信纸折得很小很小。'; } }
  ],
  [
    { t: '给进城的联合军带路，避开特辖局', r: s => { s.flag('fw_student_guide'); s.add({ fars: 3, know: 2, fame: 1 }); return '你带着他们穿过学校后面的小巷。有人认得你，但没有喊出你的名字。'; } },
    { t: '把谢尔戈的报纸继续传下去', roles:['student'], r: s => { s.flag('fw_student_leaflet'); s.add({ fame: 3, will: 3 }); return '你把报纸塞进每一扇能塞进去的门缝。第二天，街上有人开始念上面的句子。'; } }
  ],
  [
    { t: '把谢尔戈的名字印上新的传单', roles:['student'], r: s => { s.flag('fw_student_print'); s.add({ know: 2, fame: 3, will: 2 }); return '油墨不够，你只印了三百份。三百份里，有一份被贴到了特辖局门口。'; } },
    { t: '去救被抓进特辖局的学生', roles:['student'], r: s => { s.flag('fw_student_rescue'); s.add({ will: 3, vit: -2, fame: 2 }); return '你们在巷口拦住押送的人。门开的时候，里面的人几乎站不住。'; } }
  ],
  [
    { t: '去皇宫外记录这一夜', r: s => { s.flag('fw_student_record'); s.add({ know: 4, fars: 2 }); return '你躲在宫墙外的阴影里，把看到的每一件事写下来。写到后面，纸不够了。'; } },
    { t: '去找奥尔佳，把学生带走', roles:['student'], r: s => { s.flag('fw_student_olga2'); s.add({ fame: 2, will: 3, vit: -1 }); return '你找到奥尔佳时，她还站在原地。你拉住她的手，她没有挣开。'; } }
  ],
  [
    { t: '留下来，把学校重新开起来', roles:['student'], r: s => { s.flag('fw_student_school'); s.add({ know: 3, fame: 2, will: 2 }); return '教室的窗子碎了，你把桌子重新摆好。第二天来了七个学生。'; } },
    { t: '离开圣骏堡，继续把报纸办下去', roles:['student'], r: s => { s.place = '乡下'; s.flag('fw_student_leave'); s.add({ fars: 3, will: 2, know: 1 }); return '你带着油印机和一箱纸出城。走到第一个村庄时，你把第一份报纸贴在墙上。'; } }
  ]
];

const FORWARD_NOBLE_CHOICES          = [
  [
    { t: '去宫里向皇女表忠', roles: ['noble'], r: s => { s.flag('fw_noble_pledge'); s.add({ know: 2, fame: 1 }); if (s.risk(0.25)) { s.flag('fw_noble_listed'); s.add({ wealth: -3, fame: -2, will: 2 }); return '你在偏厅等到天黑。名单念到你的姓氏时，没有人抬头；第二天，府里的两间库房被封了。'; } return '你递上名帖，说了该说的话。出来时，街上的旗已经换了。'; } },
    { t: '把族谱和与瓦西里的信烧掉', roles: ['noble'], r: s => { s.flag('fw_noble_burn'); s.add({ fars: 3, will: 1 }); return '你把族谱和信一封封丢进壁炉。火光里，父亲的名字先黑了。'; } },
    { t: '先把现钱和地契送出城', roles: ['noble'], r: s => { s.flag('fw_noble_move'); s.add({ fars: 3, know: 1, wealth: -1 }); return '管家连夜出城。第二天，特辖局的人来问：府里少了几口箱子。'; } }
  ],
  [
    { t: '按女大公的摊派交精炼源石', roles: ['noble'], r: s => { s.flag('fw_noble_paid'); s.add({ fame: 2, wealth: -3, will: 1 }); return '你把仓库里的精炼源石交了出去。来收的人点了数，在本子上画了一个圈。'; } },
    { t: '拖一拖，把仓库的账做薄', roles: ['noble'], r: s => { s.flag('fw_noble_delay'); s.add({ know: 2, fars: 2 }); if (s.risk(0.3)) { s.flag('fw_noble_listed'); s.add({ wealth: -3, fame: -2 }); return '账本还没合上，特辖局的人就到了。他们不看账，只问你为什么拖。'; } return '你把账拖了三天。第四天来的人说：下不为例。'; } },
    { t: '去特辖局打听失踪名单', roles: ['noble'], r: s => { s.flag('fw_noble_inquiry'); s.add({ know: 3, fars: 2 }); if (s.risk(0.25)) { s.flag('fw_noble_listed'); s.add({ fame: -2, will: 2 }); return '你在走廊里看见自己的姓被写在一页新纸上。你没有再问第二遍。'; } return '你只问到几个名字。回家的路上，你觉得每条街都比平时安静。'; } }
  ],
  [
    { t: '开门，让特辖局和第四集团军搜府', roles: ['noble'], r: s => { s.flag('fw_noble_search'); s.add({ fame: -1, will: 2, wealth: -2 }); if (s.risk(0.2)) { s.flag('fw_noble_listed'); s.add({ fame: -3, will: 2 }); return '他们带走了两个管事，也在名单上添了你的名字。'; } return '他们搜了两个时辰。走的时候，把门留在了半开的位置。'; } },
    { t: '遣散仆役，烧掉最后几页名单', roles: ['noble'], r: s => { s.flag('fw_noble_clean'); s.add({ fars: 3, will: 2, wealth: -1 }); return '你把最后几页名单烧了，给每个人发了三个月的工钱。有人走前回头看了一眼。'; } },
    { t: '从后门把家人送去别院', roles: ['noble'], r: s => { s.flag('fw_noble_family_hide'); s.add({ fars: 3, wealth: -2 }); if (s.risk(0.2)) { s.flag('fw_noble_listed'); s.add({ fame: -2, will: 2 }); return '家人在别院落脚，但路上有人认出了车。第二天，特辖局来问车去的方向。'; } return '家人从后门走。你留下，把前厅的灯点着。'; } }
  ],
  [
    { t: '把府邸让给第四集团军，换一家人平安', roles: ['noble'], r: s => { s.flag('fw_noble_let'); s.add({ will: 2, fame: -1, wealth: -2 }); return '你把钥匙交出去。带队的军官看了你一眼，说：算你识相。'; } },
    { t: '拒绝第四集团军征用府邸', roles: ['noble'], r: s => { s.flag('fw_noble_refuse'); s.add({ will: 3, fame: 2 }); if (s.risk(0.3)) { s.flag('fw_noble_listed'); s.add({ fame: -3, wealth: -3 }); return '你把门关上。夜里，他们从后墙进来，把你带走了。'; } return '你把门关上。外面的人骂了几句，最终去了隔壁。'; } },
    { t: '把家里的粮和药分给街坊', roles: ['noble'], r: s => { s.flag('fw_noble_share'); s.add({ fame: 4, will: 3, wealth: -3 }); return '你把仓库打开。街坊排了很长的队，没有人说话。'; } }
  ],
  [
    { t: '去戈尔奇科夫府找家人', roles: ['noble'], r: s => { s.flag('fw_noble_gorky'); s.add({ fars: 2, will: 2 }); return '戈尔奇科夫府的门半开着。里面的人看见你，先问：你是来要人，还是来交东西的？'; } },
    { t: '去特辖局要人', roles: ['noble'], r: s => { s.flag('fw_noble_save'); s.add({ will: 3, fame: 1 }); if (s.risk(0.3)) { s.flag('fw_noble_listed'); s.add({ fame: -3, wealth: -2 }); return '你等了一夜，最后等到一张写着「查无此人」的纸。'; } return '你要到了一个名字和一个地址。足够你找到人了。'; } },
    { t: '留在府里，等新政府来敲门', roles: ['noble'], r: s => { s.flag('fw_noble_wait'); s.add({ know: 2, fars: 2 }); return '你把账本放在桌上，把门打开。来的人看了一眼，没有立刻说话。'; } }
  ],
  [
    { t: '去新政府登记，交出家产和庄园契书', roles: ['noble'], r: s => { s.flag('fw_noble_register'); s.add({ fame: 2, will: 2, wealth: -3 }); return '登记的人一条条念你的产业。念到最后，你签了字。'; } },
    { t: '带家人离开圣骏堡', roles: ['noble'], r: s => { s.place = '乡下'; s.flag('fw_noble_leave'); s.add({ fars: 4, will: 2, wealth: -1 }); return '你只带了一个箱子出城。城门登记簿上，你写了一个陌生的姓。'; } },
    { t: '留在城里，等失踪名单贴出来', roles: ['noble'], r: s => { s.flag('fw_noble_stay'); s.add({ know: 2, fars: 2, will: 2 }); if (s.risk(0.25)) { s.flag('fw_noble_listed'); s.add({ fame: -3, wealth: -2 }); return '名单贴出来时，你的名字在第三行。你先回了家，把门锁上。'; } return '名单贴出来时，没有你的名字。你站在墙下看了很久，才转身回家。'; } }
  ]
];

const fwDef = CAMPAIGNS_FORWARD.forward;
fwDef.stages.forEach((st, i) => {
  const x = FORWARD_PERSPECTIVE_CHOICES[i];
  const student = FORWARD_STUDENT_CHOICES[i];
  const noble = FORWARD_NOBLE_CHOICES[i];
  st.choicesBy = {
    ...(st.choicesBy || {}),
    ...(x ? { reunion: x.reunion, tulin: x.tulin, army: x.army } : {}),
    ...(student ? { student } : {}),
    ...(noble ? { noble } : {})
  };
});


/* 战役：进入后时间放慢到「天」，按 PRTS 时间线推进。
   每个阶段有正文与选项，选项改变兵力/补给/位置，走完回到月度时间。 */
                                                         

/* 在役军人在 1099 年不是退伍兵：给一个不要求退役视角的通用选项组。 */
const SERVING_CHOICES = [
  { t: '随部队留在城外', r: (s     ) => { s.add({will:2,fame:1}); return '你留在城外。城里的告示换了，营地还没有。'; } },
  { t: '去军营报到', r: (s     ) => { s.add({know:2,will:2}); return '你去报到。名册上你的名字还在，番号也还在。'; } }
];

const CAMPAIGNS_VICTORIA                              = {

  small_hill: {
    id: 'small_hill',
    name: '小丘郡',
    intensity: 3,
    year: 1097,
    month: 9,
    stages: [
      {
        text: '驻军把街区围了，说是搜人。他们在墙上贴了名单，名单上都是塔拉人的名字。有人开始往后巷跑。',
        choices: [
          { t: '跟着人群往后巷跑', r: s => { s.add({ vit: -2, fars: 2 }); s.flag('sh_run'); return '后巷挤满了人。有人在砸一扇锁着的铁门。'; } },
          { t: '把名单撕下来', r: s => { s.add({ will: 3, fame: 2 }); s.flag('sh_tear'); if (s.risk(0.3)) { s.die('死在丘郡的墙根下'); return '你刚把名单扯下来，后面有人喊了一声。'; } return '你把纸揉成一团塞进衣里。有人朝你点了点头。'; } },
          { t: '回家，把门关好', r: s => { s.add({ fars: 1, will: -1 }); return '你把门闩上。外面响了很久。'; } }
        ],
        choicesBy: {
          combat: [
            { t: '把名单撕下来', r: s => { s.add({ will: 3, fame: 2 }); if (s.risk(0.25)) { s.die('死在丘郡的墙根下'); return '你刚撕下来，后面就有人喊了一声。'; } return '名单没了，搜的人照样搜。'; } },
            { t: '把名单上的人叫走', r: s => { s.add({ fame: 3, will: 3, vit: -2 }); return '你挨家敲门。走出来的人不多，但都记住了你。'; } },
            { t: '去街口挡一下', r: s => { s.add({ vit: -3, fame: 2 }); if (s.risk(0.25)) { s.die('死在小丘郡的街口'); return '你挡住了一队人，然后被另一队绕过去了。'; } return '你把街口堵了半小时，够别人走完。'; } }
          ],
          margin: [
            { t: '跟着人群往巷子里走', r: s => { s.add({ fars: 2, will: 2 }); return '你跟着走。巷子里有人在砸锁。'; } },
            { t: '找条没人的路', r: s => { s.add({ fars: 3, vit: -1 }); return '你挑了条最窄的路。'; } },
            { t: '留在原地看', r: s => { s.add({ know: 2, will: -1 }); return '你站在墙根，看着名单一个个被念出来。'; } }
          ]
        }
      },
      {
        text: '第二天，街上空了。驻军撤到街口，架起了东西。有人说那是炮，也有人说只是吓唬人。',
        choices: [
          { t: '去街口看', r: s => { s.add({ fars: 3, know: 1 }); s.flag('sh_look'); return '你隔着两条街看。那东西的炮口是朝里的。'; } },
          { t: '挨家敲门叫大家走', r: s => { s.add({ will: 4, fame: 3, vit: -2 }); s.flag('sh_warn'); return '你敲了十几户。走了一半，另一半说你疯了。'; } },
          { t: '先把自己家收拾好', r: s => { s.add({ wealth: 1, fars: 1 }); return '你把能带的都塞进一个包，然后坐下来等。'; } }
        ]
      },
      {
        text: '炮响的时候，第一发打在旧仓库。第二发更近。街上全是灰，有人在喊名字。',
        choices: [
          { t: '往地下室跑', r: s => { s.add({ vit: -2, will: 1 }); s.expose(8); s.flag('sh_cellar'); if (s.risk(0.2)) { s.die('死在小丘郡的地下室里'); return '地下室塌了一半。'; } return '地下室挤了三十几个人。上面在响，下面在数数。'; } },
          { t: '去把邻居家的孩子带出来', roles:['civilian','student','noble','infected','retired'], r: s => { s.add({ vit: -4, fame: 4, will: 3 }); s.expose(10); if (s.risk(0.3)) { s.die('死在小丘郡的街上'); return '你冲进去，没出来。'; } return '你抱着孩子跑出来。回头时，那栋楼塌了。'; } },
          { t: '翻墙出城', r: s => { s.place = '乡下'; s.add({ fars: 3, vit: -3 }); s.flag('sh_leave'); return '你从西边的矮墙翻出去。身后还在响。'; } }
        ]
      },
      {
        text: '炮停了。有人说是「演习事故」，也有人说是误判。街区的房子塌了半条街，名单上的名字划掉了一半。',
        choices: [
          { t: '留下来清点', r: s => { s.flag('sh_stay'); s.add({ will: 3, fame: 2, vit: -2 }); return '你在废墟里数了三天。名字记满了一页纸。'; } },
          { t: '去城里把这件事说出去', r: s => { s.flag('sh_tell'); s.add({ fame: 4, will: 2 }); s.expose(4); if (s.risk(0.15)) { s.die('死在去城里的路上'); return '你走到半路，被拦下了。'; } return '你把名字和日期写在纸上，交给了城里一个愿意听的人。'; } },
          { t: '离开这里，重新开始', r: s => { s.place = '乡下'; s.add({ fars: 3, will: 1 }); return '你走了。走的时候没回头。'; } }
        ]
      }
    ]
  },


  small_hill_siege: {
    id: 'small_hill_siege',
    name: '小丘郡·驻军',
    intensity: 4,
    year: 1097,
    month: 9,
    stages: [
      {
        text: '驻军在小丘郡已经待了快十年。城不大，靠农业和几个轻工把人养着，平时没多少外人来——直到深池的人出现。',
        choices: [
          { t: '照常巡逻', r: s => { s.add({ fars: 2, vit: 1 }); s.flag('shp_patrol'); return '你们照常巡逻。街上的人看你们的眼神和以前不太一样。'; } },
          { t: '去查那批源石制品', r: s => { s.add({ know: 2, fars: 2 }); s.flag('shp_check'); return '仓库里的账对不上。管事的说只是记错了，你不信。'; } },
          { t: '写报告，请求增援', r: s => { s.add({ know: 3 }); return '报告递上去了。回话是：先按现状处置。'; } }
        ]
      },
      {
        text: '深池先动了手。他们熟悉每一条巷子，你们不熟。通讯断了以后，能听见的只有零星的交火声和喊声。',
        choices: [
          { t: '守住街口', r: s => { s.add({ vit: -3, fame: 3, will: 2 }); s.flag('shp_hold'); if (s.risk(0.3)) { s.die('死在小丘郡的街口'); return '你们守到天黑。最后一个人倒下的时候，街口还在你们手里。'; } return '你们守住了。增援来的时候，街上已经没有活人了。'; } },
          { t: '带人撤向旧塔', r: s => { s.add({ fars: 3, vit: -2 }); s.flag('shp_tower'); return '你们退到旧卸货塔。从塔顶能看见地块外的情况。'; } },
          { t: '去找失踪的通讯兵', r: s => { s.add({ fame: 2, will: 3 }); if (s.risk(0.25)) { s.die('死在小丘郡的巷子里'); return '你找到他的发报机，没找到人。'; } return '你把人带回来了。他手里还攥着没发完的电文。'; } }
        ]
      },
      {
        text: '深池把抓到的军官带走了，其中一个据说是队长。剩下的命令是：无论如何，把情报送出去。',
        choices: [
          { t: '自己去送', r: s => { s.add({ vit: -3, fame: 3, will: 3 }); s.flag('shp_run'); if (s.risk(0.3)) { s.die('死在小丘郡的封锁线上'); return '你带着电文往外跑，跑到一半就听见后面有人追上来。'; } return '你跑出去了。电文交上去的时候，纸已经被汗浸透了。'; } },
          { t: '掩护别人去送', r: s => { s.add({ fame: 2, will: 2, vit: -2 }); s.flag('shp_cover'); return '你留下掩护。跑出去的是个年轻的通讯兵。'; } },
          { t: '烧掉电文，带人躲起来', r: s => { s.add({ fars: 3, will: -1 }); return '你烧了电文。三天后你们才出来，那时候小丘郡已经不是原来的样子了。'; } }
        ]
      },
      {
        text: '事后，官方对外宣布：小丘郡事件是一场军队演习事故。所有受伤和生病的平民都得到了赔偿和安置——至少文件里是这么写的。',
        choices: [
          { t: '照文件写报告', r: s => { s.add({ know: 2, wealth: 1, will: -2 }); s.flag('shp_report'); return '你照文件写了。写完把笔放下，坐了很久。'; } },
          { t: '把看见的写下来，另存一份', r: s => { s.add({ will: 3, fame: -1 }); s.flag('shp_truth'); if (s.risk(0.15)) { s.add({ fame: -3 }); return '那份东西被人发现了。你被调去了一个很远的驻地。'; } return '你另存了一份。放在谁也不会去翻的旧档案里。'; } },
          { t: '申请调离小丘郡', r: s => { s.place = '乡下'; s.add({ fars: 2, will: 1 }); return '调令批下来了。你走的时候，城门口还在查证件。'; } }
        ]
      }
    ]
  },



  reunion_londinium_camp: {
    id: 'reunion_londinium_camp',
    name: '伦蒂尼姆·整合运动',
    intensity: 3,
    year: 1098,
    month: 8,
    stages: [
      {
        text: '九把地图摊在桌上。她说这次收的人不只是感染者：被赶出厂的、交不起租的、没户口的，都算。口号也换了——受压迫的不只是感染者。',
        choices: [
          { t: '去收人', r: s => { s.add({ fame: 3, will: 2 }); s.flag('rl_recruit'); return '你走街串巷。开门的有，泼水的也有。九说这就够了。'; } },
          { t: '去联系城里的旧人', r: s => { s.add({ know: 2, fars: 2 }); s.flag('rl_contact'); return '你找到几个从前一起打过仗的人。他们有的还在，有的不在了。'; } },
          { t: '先摸清撤退的路', r: s => { s.add({ fars: 4 }); s.flag('rl_path'); return '你把能走的路走了一遍，记在脑子里。'; } }
        ]
      },
      {
        text: '城里的自救军派人来接头。他们说救人的事可以一起干，但规矩要讲清楚：谁的名单，谁负责。',
        choices: [
          { t: '答应合作', r: s => { s.add({ fame: 2, will: 2 }); s.flag('rl_alliance'); return '两边握了手。名单合成了一份。'; } },
          { t: '只换情报', r: s => { s.add({ know: 3, fars: 2 }); return '你们只换了情报，没合兵。这样各自都留了退路。'; } },
          { t: '不合作，自己干', r: s => { s.add({ will: 3, fame: -1 }); s.flag('rl_alone'); return '你说不必了。对方没多说，走了。'; } }
        ]
      },
      {
        text: '行动那天，巷子里打成一团。萨卡兹守着的那个路口，冲了三次才撕开。',
        choices: [
          { t: '顶在最前面', r: s => { s.add({ vit: -4, fame: 4, will: 3 }); s.flag('rl_front'); if (s.risk(0.3)) { s.die('死在伦蒂尼姆的巷战里'); return '你顶在最前面。后面的人跟着喊，然后你没听见了。'; } return '路口撕开了。你们把人带出来二十几个。'; } },
          { t: '带人从侧面绕', r: s => { s.add({ fars: 3, vit: -2, fame: 2 }); s.flag('rl_flank'); return '你们从侧面绕。萨卡兹把正面守得很死，侧面只有一个班。'; } },
          { t: '在后方接应', r: s => { s.add({ will: 2, fars: 1 }); return '你在后方接人。一个个数过去，少了一个就多问一句。'; } }
        ]
      },
      {
        text: '撤的时候，九说：这一趟不算胜利，但也不算白来。有人问下一次呢，她没回答。',
        choices: [
          { t: '跟着队伍走', r: s => { s.add({ will: 3, fame: 1 }); s.flag('rl_stay'); return '你跟着走了。队伍比来时短。'; } },
          { t: '留在城里', r: s => { s.place = '伦蒂尼姆'; s.add({ fars: 3, will: 2 }); s.flag('rl_inside'); return '你留下了。城里的名单还长着。'; } },
          { t: '脱离队伍', r: s => { s.flag('left_reunion'); s.leaveCareer(); s.setCareer('流民', 0); s.add({ fars: 3, will: 1 }); return '你把袖标收进包里。走出很远才敢回头。'; } }
        ]
      }
    ]
  },
  small_hill_deep: {
    id: 'small_hill_deep',
    name: '小丘郡·深池',
    intensity: 4,
    year: 1097,
    month: 9,
    stages: [
      {
        text: '小丘郡的宴会上，炸弹响了。塔拉诗人死在当场，驻军开始挨家搜人。',
        choices: [
          { t: '按计划去接应', r: s => { s.add({fars:2,will:2}); return '你穿过两条巷子。接应的人没来，你等了半小时。'; } },
          { t: '先去看伤者', r: s => { s.add({will:3,fame:2,vit:-2}); return '你从桌子底下拖出两个人。一个还活着，一个已经不动了。'; } },
          { t: '把带来的东西藏起来', r: s => { s.add({know:2,fars:2}); return '你把东西藏进柴堆。搜的人从旁边走过去，没有看见。'; } },
        ]
      },
      {
        text: '深池的人从巷子里出来。驻军说我们是「鬼魂部队」，说我们只在夜里出现。',
        choices: [
          { t: '在夜里动手', r: s => { s.add({vit:-2,fame:3,will:3}); if (s.risk(0.25)) { s.die('死在小丘郡的巷子里'); return '你们摸黑过去。对面也带着灯。'; } return '你们摸了三个岗哨。天亮前撤了回来。'; } },
          { t: '带人守住街口', r: s => { s.add({will:3,fame:2,vit:-2}); return '你们守到天亮。街上已经没有人了。'; } },
          { t: '去把名单上的人带走', r: s => { s.add({fame:3,will:4,vit:-2}); return '你带出来七个人。名单上还有九个名字。'; } },
        ]
      },
      {
        text: '驻军把炮口转向街区。上面说这是「演习事故」。',
        choices: [
          { t: '冲回去救人', r: s => { s.add({vit:-4,fame:4,will:3}); s.expose(8); if (s.risk(0.35)) { s.die('死在小丘郡的炮火里'); return '你冲进去。你出来的那条路塌了。'; } return '你背出来两个孩子。第三次回头时，那栋楼塌了。'; } },
          { t: '带人往城外撤', r: s => { s.add({fars:4,will:2,vit:-2}); return '你们从西边的矮墙翻出去。身后还在响。'; } },
          { t: '把现场记下来', r: s => { s.add({know:4,fame:2}); return '你记了名字、街道和日期。写完，把纸缝进衣里。'; } },
        ]
      },
      {
        text: '蔓德拉带着人往城外走。她说：这一笔先记下。',
        choices: [
          { t: '跟着走', r: s => { s.add({will:3,fame:2}); return '你跟着走了。回头的时候，小丘郡还在冒烟。'; } },
          { t: '留下来还有事要做', r: s => { s.add({know:3,fame:2,fars:2}); return '你留了下来。城里有人要你带句话。'; } },
          { t: '把袖标收起来', r: s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:4,will:2}); return '你把袖标收进包里。后来再没戴过。'; } },
        ]
      },
    ]
  },
  royal_tomb: {
    id: 'royal_tomb',
    name: '诸王长眠之所',
    intensity: 3,
    year: 1098,
    month: 7,
    stages: [
      {
        text: '阿勒黛把地图摊在桌上：诸王长眠之所，就在伦蒂尼姆下面。',
        choices: [
          { t: '跟着去看', r: s => { s.add({will:2,fars:2}); return '你跟着去了。地图上的路比城里的巷子还长。'; } },
          { t: '先问要冒多大风险', r: s => { s.add({know:3,fars:1}); return '阿勒黛说：下面有的东西，比上面还危险。'; } },
          { t: '留下来望风', r: s => { s.add({fars:3,will:2}); return '你留在入口。地底下传来的声音，很久才停。'; } },
        ]
      },
      {
        text: '地下墓道比想象中深。墙上刻着名字，很多已经磨平了。',
        choices: [
          { t: '把名字抄下来', r: s => { s.add({know:4,will:2}); return '你抄了两页。抄到最后，纸不够了。'; } },
          { t: '继续往深处走', r: s => { s.add({fars:3,vit:-2}); return '你们走了很久。前面的灯一直没灭。'; } },
          { t: '在岔路口做个记号', r: s => { s.add({know:2,fars:3,will:1}); return '你做了记号。回来的时候，记号还在。'; } },
        ]
      },
      {
        text: '蒸汽骑士的甲胄还立在原处。很久没有人穿它了。',
        choices: [
          { t: '绕开它，继续走', r: s => { s.add({fars:2,will:2}); return '你们从甲胄旁边走过去。甲胄里没有任何声音。'; } },
          { t: '把甲胄的情况记下来', r: s => { s.add({know:4,fars:2}); return '你记下甲胄上的纹章。后来这份记录被抄了很多份。'; } },
          { t: '试着推一下甲胄', r: s => { s.add({vit:1,will:1,know:1}); return '甲胄纹丝不动。你退了一步，它也没有动。'; } },
        ]
      },
      {
        text: '国剑在石台上。阿勒黛伸手去拿，又把手收了回来。',
        choices: [
          { t: '把剑留给该拿的人', r: s => { s.add({will:3,fame:2}); return '你退到一边。拿剑的人走过去，脚步很轻。'; } },
          { t: '挡住追来的人', r: s => { s.add({vit:-3,fame:4,will:3}); if (s.risk(0.25)) { s.die('死在诸王长眠之所'); return '你挡了一会儿。后面的路塌了。'; } return '你挡住追兵。后面的人带着剑走了。'; } },
          { t: '把回去的路记清楚', r: s => { s.add({fars:3,know:3}); return '你把路记在脑子里。后来有人靠这条路活了下来。'; } },
        ]
      },
    ]
  },
  ghost_hat: {
    id: 'ghost_hat',
    name: '灰礼帽',
    intensity: 3,
    year: 1098,
    month: 9,
    stages: [
      {
        text: '灰礼帽的人在仓库等你。他们没有说自己是谁，只说开斯特公爵想谈一桩事。',
        choices: [
          { t: '听他们说完', r: s => { s.add({know:3,fars:2}); return '他们说了很久。最后一句是：信送出去，钱少不了你的。'; } },
          { t: '先问代价', r: s => { s.add({know:2,will:2}); return '他们说：代价就是不能让别人知道。'; } },
          { t: '不接', r: s => { s.add({fars:2,will:1}); return '你转身走了。走到门口，有人叫住你，加了一倍的钱。'; } },
        ]
      },
      {
        text: '信要送到城外。城门口的盘查换了一批人，袖标也换了。',
        choices: [
          { t: '走熟路出城', r: s => { s.add({fars:3,know:1}); return '你走了从前运货的路。路上多了两道卡。'; } },
          { t: '把信缝进衣服里', r: s => { s.add({know:2,fars:2,vit:-1}); return '你把信缝好。过卡的时候，搜的人只看了看你的脸。'; } },
          { t: '找人替你送', r: s => { s.add({wealth:-2,fars:2,fame:1}); return '你找了个人。他把信揣进怀里，没有问是什么。'; } },
        ]
      },
      {
        text: '城外的接应点在一座废弃的教堂。里面的人没有点灯。',
        choices: [
          { t: '把信交出去', r: s => { s.add({will:2,know:2}); return '接信的人点点头。他打开信看了一眼，又合上。'; } },
          { t: '先看信里写了什么', r: s => { s.add({know:4,fame:-1}); if (s.risk(0.2)) { s.add({vit:-3}); return '你拆了信。里面的东西比你想象的更麻烦。'; } return '你看完把信重新封好。封口比原来的浅了一点。'; } },
          { t: '把信留下，人走', r: s => { s.add({fars:3,will:2,fame:-1}); return '你把信放在石台上，走了。身后没有人叫住你。'; } },
        ]
      },
      {
        text: '开斯特的人收下了信。过了几天，城里的风向就变了。',
        choices: [
          { t: '继续做这一行', r: s => { s.add({wealth:3,know:2,fars:1}); return '你继续做。后来有人管你们叫「灰礼帽的人」。'; } },
          { t: '拿钱走人', r: s => { s.add({wealth:4,will:2}); return '你拿了钱。走出很远，才把那顶帽子扔掉。'; } },
          { t: '把见过的事记下来', r: s => { s.add({know:3,will:2,fame:-1}); return '你记了下来。这本东西后来被谁拿走，你不知道。'; } },
        ]
      },
    ]
  },
  steam_knight: {
    id: 'steam_knight',
    name: '圣王会西部大堂',
    intensity: 5,
    year: 1098,
    month: 10,
    stages: [
      {
        text: '十月的伦蒂尼姆，各方的人都在往圣王会西部大堂前赶。城里的旗子已经换过几轮。',
        choices: [
          { t: '跟着队伍往大堂走', r: s => { s.add({will:2,fame:2}); return '你跟着走。街上的人比你想的多。'; } },
          { t: '先去工坊看看还有没有甲胄', r: s => { s.add({know:3,fars:1}); return '工坊里还剩两副甲胄。一副是坏的，一副没有主人。'; } },
          { t: '把家里人安置好', r: s => { s.add({fars:2,will:2}); return '你把家里人送到城外。回来时，城门已经关了半边。'; } },
        ]
      },
      {
        text: '食腐者之王站在战场中央。他走过的地方，地面像被吃掉了一层。',
        choices: [
          { t: '从侧面压上去', r: s => { s.add({vit:-4,fame:4,will:3}); if (s.risk(0.35)) { s.die('死在圣王会西部大堂前'); return '你从侧面压上去。地面塌了。'; } return '你们压上去。他没退，但也没有再往前。'; } },
          { t: '掩护典范军的人', r: s => { s.add({fame:3,will:4,vit:-2}); return '你掩护他们过去。回头的时候，旗子已经插上了。'; } },
          { t: '去把不能打的人带出来', r: s => { s.add({fame:2,will:3,vit:-3}); return '你带出来十几个人。有一个人一直在找自己的孩子。'; } },
        ]
      },
      {
        text: '最后的蒸汽骑士在战斗中倒下。有人喊了一声，整个阵地都静了一下。',
        choices: [
          { t: '把甲胄的旗子接过来', r: s => { s.add({fame:4,will:3,vit:-2}); return '你接过旗子。旗子比想象中重。'; } },
          { t: '冲上去补位', r: s => { s.add({vit:-4,fame:3,will:3}); if (s.risk(0.35)) { s.die('死在大堂前的缺口'); return '你冲上去。缺口合上了，你没有出来。'; } return '你补上缺口。后面的人跟着上来了。'; } },
          { t: '把倒下的人拖回来', r: s => { s.add({will:4,fame:2,vit:-2}); return '你拖回来两个人。第三个太重了。'; } },
        ]
      },
      {
        text: '旗子降下来的时候，城里安静了很久。战争结束了。',
        choices: [
          { t: '留在城里，看看后面会怎样', r: s => { s.add({will:3,fame:2}); return '你留了下来。城里的告示换了新的写法。'; } },
          { t: '回部队复命', roles:['soldier'], r: s => { s.add({wealth:2,fame:1,will:2}); return '你回去复命。册子上的名字，有人被圈了起来。'; } },
          { t: '离开伦蒂尼姆', r: s => { s.place='乡下'; s.add({fars:3,will:2}); return '你走了。走出很远，还能看见城头的烟。'; } },
        ]
      },
    ]
  },
  parliament_vote: {
    id: 'parliament_vote',
    name: '西涅塞德大堂',
    intensity: 2,
    year: 1098,
    month: 12,
    stages: [
      {
        text: '王冠在演说时被人拿走了。消息传出来的时候，街上没有人相信。',
        choices: [
          { t: '去大堂外面看看', r: s => { s.add({fars:2,know:1}); return '你去了。大堂外面站了很多人，没有人说话。'; } },
          { t: '先打听王冠的下落', r: s => { s.add({know:3,fars:1}); return '你打听到几个说法。没有一个说得清。'; } },
          { t: '回去做自己的事', r: s => { s.add({will:1,wealth:1}); return '你回去做自己的事。街上的人还在议论。'; } },
        ]
      },
      {
        text: '黛安被带上来的时候，大堂里没有人说话。亚历山德莉娜议长坚持按议会的判决办。',
        choices: [
          { t: '去旁听判决', r: s => { s.add({know:3,fame:1}); return '你站在门外听。里面的人说话很慢，像在念一份很长的名单。'; } },
          { t: '在人堆里问一句：这公平吗', r: s => { s.add({will:2,fame:1,know:1}); return '有人回答你，有人瞪你。最后谁也没有走。'; } },
          { t: '去街上看民众怎么说', r: s => { s.add({know:2,fars:2}); return '街上的人说得比里面直接。'; } },
        ]
      },
      {
        text: '晚饭宣言那天，西涅塞德大堂外面站满了人。亚历山德莉娜议长说：维多利亚将废除君主制。',
        choices: [
          { t: '在人群里听完', r: s => { s.add({will:3,fame:1}); return '你听完了。人群安静了一下，然后有人开始鼓掌。'; } },
          { t: '把演说记下来', r: s => { s.add({know:3,will:2}); return '你记了满满一页。有些话你记得比纸还清楚。'; } },
          { t: '先走，怕出事', r: s => { s.add({fars:3,will:1}); return '你先走了。身后传来一阵声音，你没有回头。'; } },
        ]
      },
      {
        text: '维多利亚废除了君主制。街上有人说这是开始，也有人说只是换了个说法。',
        choices: [
          { t: '留下来，看看会变成什么样', r: s => { s.add({will:3,know:2}); return '你留了下来。第二年春天，城里的旗子又换了一次。'; } },
          { t: '离开首都，回乡下', r: s => { s.place='乡下'; s.add({fars:3,will:2}); return '你回了乡下。城里的事，你是从报纸上看的。'; } },
          { t: '去做点实事', r: s => { s.add({fame:2,know:3,will:2}); return '你去做事。日子比演说长。'; } },
        ]
      },
    ]
  },
  londinium_joint: {
    id: 'londinium_joint',
    name: '伦蒂尼姆·联合战役',
    intensity: 5,
    year: 1098,
    month: 7,
    perspOf: (career, s) => {
      const DUKE = ['温德米尔公爵领','威灵顿公爵领','开斯特公爵领','高多汀公爵领'];
      if (career === '军人') return (s && s.careerTier >= 2 && DUKE.includes(s.army)) ? 'duke' : 'guard';
      if (career === '自救军') return 'selfsave';
      if (career === '深池') return 'deep';
      if (career === '王庭军') return 'court';
      return null;
    },
    stages: [
      {
        text: '七月，伦蒂尼姆城外的军队越聚越多。城里的萨卡兹岗哨没有撤，自救军在巷子里发名单，公爵的舰队停在城外。',
        choices: [
          { t: '照常上工，路上数岗哨', r: s => { s.add({know:2,will:1}); return '你数了路上的岗哨。数到第七个，就不数了。'; } },
          { t: '去自救军的据点听消息', r: s => { s.add({fars:2,fame:1}); return '你去了。厂房里坐满了人，没人高声说话。'; } },
          { t: '先把家里人送出城', r: s => { s.add({will:2,fars:2}); return '你把家里人送走了。回来时，城门口换了岗。'; } },
        ],
        choicesBy: {
          duke: [
            { t: '随舰队入城', r: s => { s.add({fame:2,vit:-1}); return '舰队进了城。街边的人抬头看，没有人欢呼。'; } },
            { t: '留在城外等命令', r: s => { s.add({fars:3,know:1}); return '你留在城外。命令没来，消息一条比一条坏。'; } },
          ],
          guard: [
            { t: '归队守城墙', r: s => { s.add({will:2,fame:1}); return '你归了队。城墙上的副炮还指着城外。'; } },
            { t: '先安置家里人', r: s => { s.add({fars:2,will:1}); return '你把家里人安置好。回营房的时候，天已经黑了。'; } },
          ],
          selfsave: [
            { t: '去工厂集合', r: s => { s.add({fame:2,will:1}); s.flag('joint_selfsave'); return '厂房里已经坐满了人。有人把名单递给你。'; } },
            { t: '先去摸清这一片的路', r: s => { s.add({fars:3,know:2}); return '你把巷子走了一遍，记下几个出口。'; } },
          ],
          deep: [
            { t: '跟着队伍进城', r: s => { s.add({will:2,fame:1}); return '你们进了城。队伍里有人低声唱着塔拉的老歌。'; } },
            { t: '留在城外接应', r: s => { s.add({fars:2,know:1}); return '你留在城外。城里的动静，你隔着墙听。'; } },
          ],
          court: [
            { t: '在营房待命', r: s => { s.add({will:2}); return '你在营房待命。命令没下来，队列里没人说话。'; } },
            { t: '上街征粮', r: s => { s.add({wealth:1,fame:1,will:-1}); return '你们上街征粮。门开得很慢，粮搬得很快。'; } },
          ],
        }
      },
      {
        text: '八月，诺伯特区和主城区断开。广播说这是临时措施，街上的人说这是被扔下了。',
        choices: [
          { t: '往外撤', r: s => { s.add({fars:3,will:2}); return '你往城外走。路上的人越来越多，方向都一样。'; } },
          { t: '留下照看邻居', roles:['civilian','student','noble','infected','retired'], r: s => { s.add({fame:2,will:3,vit:-1}); return '你留了下来。邻居家的窗户一直没有关。'; } },
          { t: '去找还能用的通讯站', r: s => { s.add({know:3,fars:2}); return '你找到一间酒店，顶楼的机器还能响。'; } },
        ],
        choicesBy: {
          duke: [
            { t: '把舰队往那片地块靠', r: s => { s.add({fame:2,vit:-2}); return '舰队靠过去了。城墙上的人开始喊。'; } },
            { t: '等命令再动', r: s => { s.add({fars:3,will:-1}); return '你没有动。城里的消息一条比一条急。'; } },
          ],
          guard: [
            { t: '按命令封住路口', r: s => { s.add({will:2,fame:1,vit:-1}); return '你们把路封了。里面的人隔着铁马看你们。'; } },
            { t: '放走几个看着不像的', r: s => { s.add({will:3,fame:-2}); if (s.risk(0.2)) { s.add({vit:-3}); return '你放人走的时候被看见了。名单上多了一个名字。'; } return '你让开半步。他们过去时，没有人回头。'; } },
          ],
          selfsave: [
            { t: '去酒店找电台', r: s => { s.add({know:3,fars:2}); return '你爬上顶楼。机器还能响，电池只剩一格。'; } },
            { t: '带人从西边撤', r: s => { s.add({fars:4,will:2,vit:-1}); return '你们从西边走。走出去的时候，天已经亮了。'; } },
          ],
          deep: [
            { t: '趁乱收人', r: s => { s.add({fame:3,will:2}); return '你走街串巷。开门的有，泼水的也有。'; } },
            { t: '先摸清撤退的路', r: s => { s.add({fars:4}); return '你把能走的路走了一遍，记在脑子里。'; } },
          ],
          court: [
            { t: '按命令封路', r: s => { s.add({will:2,fame:1}); return '你们把路封了。里面的人隔着铁马看你们。'; } },
            { t: '装作没看见', r: s => { s.add({fars:3,will:1}); return '你把脸转开。身后的人一个个过去。'; } },
          ],
        }
      },
      {
        text: '八月，天上那艘飞空艇又出动了。它飞过的地方，屋顶被掀开一层。',
        choices: [
          { t: '躲进地下室', roles:['civilian','student','noble','infected','retired'], r: s => { s.add({fars:2,vit:1}); return '你钻进地下室。上面响了很久，灰从缝里落下来。'; } },
          { t: '抬头看它往哪飞', r: s => { s.add({know:2,fars:1}); return '你看见它往西边去了。后来西边起了火。'; } },
          { t: '去救火', r: s => { s.add({vit:-2,fame:3,will:2}); s.expose(6); if (s.risk(0.2)) { s.die('死在伦蒂尼姆的火里'); return '你冲进去。房梁塌了下来。'; } return '你救出两个人。第三个没能拉动。'; } },
        ],
        choicesBy: {
          duke: [
            { t: '追上去', r: s => { s.add({vit:-2,fame:2,will:2}); if (s.risk(0.3)) { s.add({vit:-6}); return '你们追得太近。舰身挨了一下。'; } return '你们追了一段。它始终在前面一点。'; } },
            { t: '把它出现的位置记下来', r: s => { s.add({know:3,fars:2}); return '你记下时间、方向。后来这些记录被抄了很多份。'; } },
          ],
          guard: [
            { t: '守炮位', r: s => { s.add({will:2,fame:1}); return '你守在炮位上。炮口朝上，够不着它。'; } },
            { t: '去把伤员拖下来', r: s => { s.add({fame:2,will:2,vit:-2}); return '你拖了一下午。拖下来的人，有一半还有气。'; } },
          ],
          selfsave: [
            { t: '把伤员送进地下室', r: s => { s.add({fame:2,will:2,vit:-1}); return '你一趟趟往下送人。地下室很快满了。'; } },
            { t: '去名册上确认还活着的人', r: s => { s.add({know:3,will:1}); return '你对了一遍名单，划掉了几个名字。'; } },
          ],
          deep: [
            { t: '趁乱动手', r: s => { s.add({vit:-2,fame:2,will:2}); if (s.risk(0.25)) { s.die('死在伦蒂尼姆的巷战里'); return '你们趁乱摸过去。对面也带着灯。'; } return '你们摸了两个岗哨。天亮前撤了回来。'; } },
            { t: '带人往城外撤', r: s => { s.add({fars:3,will:2}); return '你们往城外撤。身后还在响。'; } },
          ],
          court: [
            { t: '按命令顶上去', r: s => { s.add({vit:-3,fame:2,will:2}); if (s.risk(0.25)) { s.die('死在伦蒂尼姆的巷子里'); return '你顶上去。前面的人倒了。'; } return '你们顶了一阵。回头的时候，街已经空了。'; } },
            { t: '把库房看住', r: s => { s.add({wealth:1,will:1,fame:-1}); return '你守着库房。外面怎么打，你没有出去。'; } },
          ],
        }
      },
      {
        text: '八月，前线的消息传回来：温德米尔公爵的旗舰被王庭突袭，公爵战死。戴菲恩接过了那把剑。',
        choices: [
          { t: '听人把消息说完', r: s => { s.add({know:2,will:1}); return '你听完了。说话的人最后说：城里的仗，要变了。'; } },
          { t: '去街上看看', r: s => { s.add({fars:2,will:2}); return '街上很安静。旗子降了一半，又升回去。'; } },
          { t: '把消息传出去', r: s => { s.add({fame:2,know:2}); return '你把消息传了几家。传到后来，说法已经变了样。'; } },
        ],
        choicesBy: {
          duke: [
            { t: '上旗舰，跟到最后', r: s => { s.add({vit:-4,fame:4,will:3}); if (s.risk(0.35)) { s.die('死在温德米尔的旗舰上'); return '你挡住第一条走廊。第二条塌了。'; } return '你守到舰身倾斜。撤出来的人，比上去的少一半。'; } },
            { t: '收拢残部，退回要塞', r: s => { s.add({will:3,fame:2,vit:-2}); return '你把能带回来的人都带回来了。戴菲恩在要塞门口等你。'; } },
          ],
          guard: [
            { t: '收拢城防军旧部', r: s => { s.add({fame:2,will:2}); return '你找到几个没脱军装的。他们跟着你走了。'; } },
            { t: '去把城墙缺口补上', r: s => { s.add({vit:-2,will:2,know:1}); return '你们补了一夜的墙。第二天，墙还在。'; } },
          ],
          selfsave: [
            { t: '去接从城墙上下来的人', r: s => { s.add({fame:3,will:3,vit:-2}); return '你接回来二十几个人。名字记满了一页。'; } },
            { t: '把消息发出去', r: s => { s.add({know:3,fame:1}); return '你把消息发出去。电台响了一整夜。'; } },
          ],
          deep: [
            { t: '把消息带给塔拉人', r: s => { s.add({fame:2,will:2,know:1}); return '你走了几条街。听完的人，有的哭，有的不说话。'; } },
            { t: '留在城里，等下一步', r: s => { s.add({fars:2,will:2}); return '你留在了城里。街上的气氛变了。'; } },
          ],
          court: [
            { t: '把捷报报上去', r: s => { s.add({fame:2,will:-1,wealth:1}); return '你把捷报交上去。上头批了一个字：好。'; } },
            { t: '等新命令', r: s => { s.add({will:1,fars:2}); return '你等新命令。命令没来，城里的旗子又换了。'; } },
          ],
        }
      },
      {
        text: '九月，银石崖那边打了一仗。开斯特的旗舰被击毁，典范军在前线举起了国剑。',
        choices: [
          { t: '排队领配给', r: s => { s.add({vit:-1,will:2}); return '你排了一整天，领到半袋面。'; } },
          { t: '跟人去仓库抢', r: s => { s.add({vit:-2,wealth:2,fame:-1}); if (s.risk(0.2)) { s.die('死在伦蒂尼姆的仓库前'); return '仓库的门是铁做的。推的时候，后面有人开了铳。'; } return '仓库里比想象的空。你抢到一袋豆子和半桶油。'; } },
          { t: '去照顾伤员', r: s => { s.add({fame:2,will:2,vit:-1}); return '你看了一天伤员。有人一直在喊一个名字。'; } },
        ],
        choicesBy: {
          duke: [
            { t: '随联军推进', r: s => { s.add({fame:3,vit:-3,will:2}); if (s.risk(0.3)) { s.die('死在银石崖的推进里'); return '你们往前推。前面的人倒了，后面的人接着上。'; } return '你们推进了三道街。前面是城外了。'; } },
            { t: '在侧翼压住阵脚', r: s => { s.add({fars:3,will:2,vit:-2}); return '你们在侧翼压住阵脚。正面的人冲了出去。'; } },
          ],
          guard: [
            { t: '守住街口', r: s => { s.add({will:3,fame:2,vit:-2}); if (s.risk(0.2)) { s.die('死在伦蒂尼姆的街口'); return '你们守到天黑。最后一个人倒下的时候，街口还在你们手里。'; } return '你们守住了。天黑之后，对面退了。'; } },
            { t: '送伤员下去', r: s => { s.add({fame:2,will:2,vit:-1}); return '你送了一晚上伤员。抬下来的人比名单上少。'; } },
          ],
          selfsave: [
            { t: '把粮分给还在街上的人', r: s => { s.add({fame:3,will:3,wealth:-2}); return '你把粮分了。有人接了就走，有人抱着袋子哭了。'; } },
            { t: '带人去抢药', r: s => { s.add({vit:-2,fame:2}); if (s.risk(0.2)) { s.add({vit:-4,fame:-1}); return '你们撞上了另一拨人。药撒了一半。'; } return '你们搬回来两箱药。够撑一阵。'; } },
          ],
          deep: [
            { t: '跟着威灵顿的战线走', r: s => { s.add({fame:2,will:2}); return '你们跟着战线走。前面是塔拉的旗子。'; } },
            { t: '留在城内接应', r: s => { s.add({fars:3,know:2}); return '你留在城内。城外的炮声近了又远。'; } },
          ],
          court: [
            { t: '随王庭收缩', r: s => { s.add({will:2,vit:-1,fame:-1}); return '你们往城墙方向收缩。街上的人看着你们，没有让路。'; } },
            { t: '去石墙那边', r: s => { s.add({fars:2,know:2}); return '你们往石墙走。墙上的门还锁着。'; } },
          ],
        }
      },
      {
        text: '十月，圣王会西部大堂前的决战开始了。各方的人都在往那里赶。',
        choices: [
          { t: '上街去看', r: s => { s.add({fars:2,will:2}); return '你上了街。街上的人比你想的多，也比你想的安静。'; } },
          { t: '留在家里', r: s => { s.add({will:1,wealth:1}); return '你留在家里。外面的声音一直响到后半夜。'; } },
          { t: '去救火', r: s => { s.add({vit:-2,fame:3,will:2}); if (s.risk(0.2)) { s.die('死在大堂前的火里'); return '你冲进去。房梁塌了下来。'; } return '你救出两个人。街上的人都在往一个方向跑。'; } },
        ],
        choicesBy: {
          duke: [
            { t: '冲大堂', r: s => { s.add({vit:-4,fame:5,will:3}); if (s.risk(0.35)) { s.die('死在圣王会西部大堂前'); return '你冲上去。前面是空的，后面也是。'; } return '你们冲进大堂前的广场。旗子一面面立起来。'; } },
            { t: '掩护典范军', r: s => { s.add({fame:3,will:3,vit:-2}); return '你掩护典范军过去。回头的时候，旗子已经插上了。'; } },
          ],
          guard: [
            { t: '守最后一道街口', r: s => { s.add({fame:3,will:4,vit:-3}); if (s.risk(0.3)) { s.die('死在伦蒂尼姆的最后一道街口'); return '你们守到天黑。最后一个人倒下的时候，街口还在你们手里。'; } return '你们守住了。后面的人接着上来了。'; } },
            { t: '带人往外撤', r: s => { s.add({fars:3,will:2,vit:-1}); return '你带着人往外撤。街上已经没人了。'; } },
          ],
          selfsave: [
            { t: '跟典范军进城', r: s => { s.add({fame:3,will:3,vit:-2}); return '你跟着典范军进城。街上的人从门缝里看你们。'; } },
            { t: '抢救伤员', r: s => { s.add({fame:2,will:3,vit:-2}); return '你救了一晚上人。有人拉着你的手说了很久的话。'; } },
          ],
          deep: [
            { t: '在城门口接应', r: s => { s.add({fame:2,will:2,fars:2}); return '你在城门口接应。出来的人一批接一批。'; } },
            { t: '往城外撤', r: s => { s.add({fars:3,will:2}); return '你往城外撤。回头的时候，大堂方向的火还没灭。'; } },
          ],
          court: [
            { t: '守大堂外围', r: s => { s.add({vit:-3,fame:2,will:2}); if (s.risk(0.35)) { s.die('死在大堂外围'); return '你守在外围。缺口合上的时候，你没出来。'; } return '你们守了一阵。回头的时候，后面已经没有旗子了。'; } },
            { t: '摘了徽记混进城', roles:['noble'], r: s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:4,will:3}); return '你把徽记扔进河里。城里的风一吹，没人知道你从前跟着谁。'; } },
          ],
        }
      },
      {
        text: '十月，战争结束了。萨卡兹的旗子降下来，城头的旗换了新的。城里的人开始清点还剩什么。',
        choices: [
          { t: '留下来看看后面会怎样', r: s => { s.add({will:3,fame:1}); return '你留了下来。城里的告示换了新的写法。'; } },
          { t: '回乡下', r: s => { s.place='乡下'; s.add({fars:3,will:2}); return '你回了乡下。城里的事，你是从报纸上看的。'; } },
          { t: '把名字记下来', r: s => { s.add({know:3,will:2}); return '你记了满满一页。有些名字只记得一半。'; } },
        ],
        choicesBy: {
          duke: [
            { t: '回领地去', roles:['noble'], r: s => { s.place='温德米尔'; s.add({will:3,fame:1}); return '你回了领地。领地上的人在等一个能管事的人。'; } },
            { t: '留在城里，等新的命令', r: s => { s.add({will:2,know:2}); return '你留在了城里。新的命令换了签发的名字。'; } },
          ],
          guard: [
            { t: '去城防军新名册上找自己的名字', r: s => { s.add({fame:1,will:2}); return '你的名字在第二页。后来你才知道，那本册子是给活人看的。'; } },
            { t: '脱下制服，回乡下', r: s => { s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({fars:3,will:2}); return '你脱了制服。走回家的时候，街上已经没有人看旗子了。'; } },
          ],
          selfsave: [
            { t: '留在自救军，继续做事', r: s => { s.add({will:3,fame:2}); return '你留了下来。自救军还在，只是事情换了一种做法。'; } },
            { t: '回家', r: s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:2}); return '你回了家。家里人问你在外面做了什么，你说没什么。'; } },
          ],
          deep: [
            { t: '回塔拉去', r: s => { s.place='小丘郡'; s.flag('dp_return'); s.add({fars:3,will:2}); return '你回了塔拉。小丘郡的墙还没修完；深池的袖标你没有交。'; } },
            { t: '留在伦蒂尼姆', r: s => { s.add({will:2,fars:2}); return '你留在了伦蒂尼姆。城里的口音换了一种。'; } },
          ],
          court: [
            { t: '跟着王庭撤', r: s => { s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({fars:3,will:2}); return '你跟着队伍往边境走。走到一半，队伍就散了。'; } },
            { t: '留下，把徽记摘了', roles:['noble'], r: s => { s.leaveCareer(); s.setCareer('流民',0); s.place='伦蒂尼姆'; s.add({will:3,know:2}); return '你把徽记扔进河里。城里的风一吹，没人知道你从前跟着谁。'; } },
          ],
        }
      },
    ]
  },

  steam_armor: {
    id: 'steam_armor',
    name: '蒸汽甲胄·备用甲',
    intensity: 4,
    year: 1098,
    month: 10,
    stages: [
      {
        text: '工坊里这副甲胄比老工匠还老。林奇爵士把最后一件能用的甲胄带去了大堂，只留下这一副备用甲——缺蒸汽阀，缺燃料，骨架上的漆一碰就掉。',
        choices: [
          { t: '按老工匠说的，一件件修', r: s => { s.add({know:3,will:2}); return '你们修了两天。甲胄的腿动了一下，声音像一头很老的兽。'; } },
          { t: '去拆工坊里别的旧机器', r: s => { s.add({know:2,fars:2,vit:-1}); return '你拆下一堆齿轮和管子。老工匠看了一眼，说：凑合能用。'; } },
          { t: '问一句：林奇为什么把它留下', r: s => { s.add({know:2,will:2}); return '老工匠说：他说这副甲胄太旧，带上去也是拖累；可要是城里还有人想用，就留给他。'; } },
        ]
      },
      {
        text: '十月二日，圣王会西部大堂前的决战打响了。老工匠把甲胄的阀门拧开，蒸汽从接缝里喷出来，甲胄站起来了。',
        choices: [
          { t: '穿上它，去大堂前', r: s => { s.add({vit:-2,fame:2,will:2}); return '甲胄很沉。你走了半条街，才找到自己的步子。'; } },
          { t: '把它推上板车，送到前线', r: s => { s.add({fars:2,will:2,vit:-2}); return '你们几个人推着板车走。路上的人都往两边让。'; } },
          { t: '留在工坊，把阀门关上', r: s => { s.add({know:2,will:1}); return '你把阀门关上。外面的声音，隔着一层铁皮也听得见。'; } },
        ]
      },
      {
        text: '你穿着甲胄到大堂前的时候，阵中那具黑色的蒸汽甲胄正冲向萨卡兹的中军。那是查尔斯·林奇——最后一位蒸汽骑士。他倒下去的时候，整条街都安静了一瞬。',
        choices: [
          { t: '挡在平民前面', r: s => { s.add({fame:4,will:4,vit:-3}); if (s.risk(0.3)) { s.die('死在圣王会西部大堂前'); return '甲胄替你挡了碎片。第二下没挡住。'; } return '你把甲胄挡在人群前。碎片打在铁皮上，像下了一场雹子。'; } },
          { t: '把甲胄推到缺口上，堵住它', r: s => { s.add({fame:3,will:3,vit:-4}); if (s.risk(0.35)) { s.die('死在蒸汽甲胄里'); return '甲胄撑在缺口上。对面压过来的时候，你没能出来。'; } return '甲胄卡在缺口里，挡住了一会儿。够后面的人把人拖走了。'; } },
          { t: '去把林奇拖回来', r: s => { s.add({will:5,fame:3,vit:-3}); if (s.risk(0.25)) { s.die('死在大堂前的阵中'); return '你走到一半，阵线又合上了。'; } return '你把他拖回来的时候，那副黑色甲胄已经不出声了。'; } },
        ]
      },
      {
        text: '仗打完了。甲胄的燃料只够再站一小时。议会来登记旧军产，老工匠坐在门口，等你说把它交给谁。',
        choices: [
          { t: '交给议会登记', r: s => { s.add({fame:2,know:2}); s.flag('steam_armor_given'); return '议会的人把编号登记下来。老工匠在边上看着，没说话。'; } },
          { t: '交给林奇的旧部', r: s => { s.add({will:3,fame:1}); s.flag('steam_armor_kept'); return '几个穿旧军装的人把甲胄推走了。后来听说他们把它擦干净，收了起来。'; } },
          { t: '留在工坊，记下位置', r: s => { s.add({know:3,will:2}); s.flag('steam_armor_kept'); return '你把甲胄推回角落，用帆布盖好。'; } },
        ]
      },
    ]
  },
  londinium_after: {
    id: 'londinium_after',
    name: '伦蒂尼姆·战后',
    intensity: 3,
    year: 1098,
    month: 12,
    perspOf: (career, s) => {
      if (career === '军人') return (s && s.has('retired')) ? 'veteran' : 'serving';
      if (career === '自救军') return 'veteran';
      if (['议员','文官'].includes(career)) return 'council';
      if (career === '商人') return 'trade';
      if (career === '学者') return 'mind';
      return null;
    },
    stages: [
      {
        text: '十二月，城里的仗打完了。萨卡兹的军队往边境撤了，城头上换了自己的旗。街上的废墟还没清完，配给站门口排着长队，宵禁还没撤。',
        choices: [
          { t: '去配给站排队', r: s => { s.add({vit:-1,will:2}); return '你排了一整天，领到半袋面。回家路上，看见有人蹲在废墟边上哭。'; } },
          { t: '去废墟里找还能用的东西', r: s => { s.add({wealth:2,fars:2,vit:-1}); return '你翻了两间塌了半边的屋子。找到一只没坏的锅。'; } },
          { t: '回自己原来的住处看看', r: s => { s.add({fars:2,will:2}); return '你的房子还在，窗玻璃碎了，门被人撬开过。你把门重新钉上。'; } },
        ],
        choicesBy: {
          serving: SERVING_CHOICES,
          veteran: [
            { t: '去营房报到', r: s => { s.add({will:2,fame:1}); return '营房里空了一半的床位。登记的人看了你一眼，说：先等着。'; } },
            { t: '去酒馆听退役兵的消息', r: s => { s.add({know:2,fars:2}); return '酒馆里坐满了穿旧军装的人。没人提番号，都在说抚恤和药。'; } },
          ],
          council: [
            { t: '去议会的临时办公处看看', r: s => { s.add({know:2,fame:1}); return '办公处设在旧王室出租的房子里。走廊上堆着没归完档的卷宗。'; } },
            { t: '先去见原来的同僚', r: s => { s.add({fars:2,know:2}); return '几个老同僚还在。他们问你：这次议会不会又散吧。'; } },
          ],
        }
      },
      {
        text: '十二月八日，临时公共卫生行政官梅杰女士去世。广播里说她是矿石病急性发作；同一天，哥伦比亚赤心医疗的埃利西奥到了伦蒂尼姆。药还是不够，疗养院挤满了人。',
        choices: [
          { t: '去临时物资办公室排队', r: s => { s.add({vit:-1,will:1,know:1}); return '队伍从门口排到了街角。窗口说号已经发完了。'; } },
          { t: '去黑市问价', r: s => { s.add({wealth:-3,know:2,fars:1}); if (s.risk(0.15)) { s.add({vit:-2}); return '你买到一盒抑制剂。回来路上被人跟了一段，你把盒子塞进衣里。'; } return '黑市的价钱比上个月又翻了一倍。你还是买了。'; } },
          { t: '去疗养院帮忙', r: s => { s.add({fame:2,will:2,vit:-2}); s.expose(6); return '疗养院里连走廊都摆着床。你帮着抬了一下午人。'; } },
        ],
        choicesBy: {
          serving: SERVING_CHOICES,
          veteran: [
            { t: '把配给让给伤员', r: s => { s.add({fame:2,will:3,vit:-1}); return '你把自己那份放了回去。旁边的人看了你一眼，没说什么。'; } },
            { t: '去疗养院找老战友', r: s => { s.add({fars:2,know:1}); if (s.risk(0.1)) { s.add({vit:-2}); return '你找到了两个，还有一个的床位已经空了。'; } return '你找到了老战友。他问你外面的仗打完了没有，你说打完了。'; } },
          ],
          council: [
            { t: '去查药物的账', r: s => { s.add({know:3,fame:1}); return '账上对不上的地方很多。你把能记的记了下来。'; } },
            { t: '去见赤心医疗的人', r: s => { s.add({know:2,fars:2,fame:1}); return '埃利西奥说话很快，满口都是流程和单据。你听着，觉得他至少是真想做事。'; } },
          ],
        }
      },
      {
        text: '议会把办公地搬进了西涅塞德大堂——那是旧王室出租过的房子。王冠在演说时被人拿走了，议会正在查。通缉令上多了一个名字：铣痕。',
        choices: [
          { t: '去看通缉令', r: s => { s.add({fars:2,know:1}); return '通缉令上画得不太像。围观的人说：她以前可不是这样的。'; } },
          { t: '装作没看见', r: s => { s.add({will:1,fars:1}); return '你绕开了告示栏。城里的事，你不太想掺和。'; } },
          { t: '回家', r: s => { s.add({will:1,wealth:1}); return '你回了家。外面的风声过了很久才停。'; } },
        ],
        choicesBy: {
          serving: SERVING_CHOICES,
          veteran: [
            { t: '去议会厅外等消息', r: s => { s.add({know:2,fars:2}); return '厅外的长椅上坐着人。有人低声说：这次公决，怕是又要死一个。'; } },
            { t: '去找铣痕', r: s => { s.add({fars:3,know:2,fame:-1}); if (s.risk(0.25)) { s.add({vit:-4}); return '你按传闻走到地下工厂附近。有人在暗处用弩指着你。'; } return '你见到了她。她问你为什么来。你说不上来。'; } },
          ],
          council: [
            { t: '去旁听公决', r: s => { s.add({know:3,fame:1}); return '你站在门外听。里面的人在念一份很长的名单，念到一半停了。'; } },
            { t: '和王冠案的人谈', r: s => { s.add({know:2,fars:2,fame:-1}); return '对方说：王冠不重要，重要的是谁还认它。'; } },
          ],
        }
      },
      {
        text: '十二月二十一日，亚历山德莉娜议长在酒馆见了典范军的退役兵，答应永久保留他们的番号；同一天，她与替停工工厂请愿的工厂主马修争执，一拳打在他鼻梁上。城里开始分不清谁在替谁说话。',
        choices: [
          { t: '去酒馆听', r: s => { s.add({know:2,fars:1}); return '酒馆里挤满了穿旧军装的人。有人拍桌子，也有人一直不说话。'; } },
          { t: '去街上看看', r: s => { s.add({fars:2,will:1}); return '街口围了一圈人。你挤进去的时候，事情已经散了。'; } },
          { t: '留在家里', r: s => { s.add({will:1,wealth:1}); return '你留在家里。外面的声音一直响到天黑。'; } },
        ],
        choicesBy: {
          serving: SERVING_CHOICES,
          veteran: [
            { t: '去退役兵那边', r: s => { s.add({fame:2,will:3}); return '你站在人群里。有人问你：番号没了，我们还算什么。你答不上来。'; } },
            { t: '去议长那边', r: s => { s.add({know:3,fame:1,will:-1}); return '她坐在酒馆最里面。她说：维多利亚不能一直养着一支只会打仗的军队。'; } },
          ],
          council: [
            { t: '去议会处理争议', r: s => { s.add({know:3,fame:2}); return '会议开到半夜。结论是：先发抚恤，番号的事再议。'; } },
            { t: '去工人那边', r: s => { s.add({fars:2,know:2,fame:1}); return '工人把要求写在纸上。你看了很久，觉得每一条都不算过分。'; } },
          ],
        }
      },
      {
        text: '十二月二十六日，被指偷走王冠的黛安被判了死刑。格拉斯哥帮回到了诺伯特区。维多利亚废除了君主制，第一个新年快到了。',
        choices: [
          { t: '留下来看看', r: s => { s.add({will:3,fame:1}); return '你留了下来。城里的告示换了新写法，日子还得过。'; } },
          { t: '回乡下', r: s => { s.place='乡下'; s.add({fars:3,will:2}); return '你回了乡下。城里的事，你是从报纸上看的。'; } },
          { t: '去诺伯特区', r: s => { s.place='伦蒂尼姆'; s.add({fars:2,will:2}); return '你去了诺伯特区。街口有人在挂新的牌子。'; } },
        ],
        choicesBy: {
          serving: SERVING_CHOICES,
          veteran: [
            { t: '去给林奇和死在城里的人点一盏灯', r: s => { s.add({will:4,fame:1}); return '你把灯放在墙根。旁边已经放了几盏，有些还亮着。'; } },
            { t: '去典范军的名册上找名字', r: s => { s.add({know:3,will:2}); return '名册很长。你找到自己的名字，也找到几个不在了的。'; } },
          ],
          council: [
            { t: '去新议会旁听', r: s => { s.add({know:3,fame:1}); return '新议会的第一场会开得很短。散会的时候，没人往外跑。'; } },
            { t: '收拾东西，离开伦蒂尼姆', r: s => { s.place='乡下'; s.add({fars:3,will:2}); return '你把能带走的都带走了。出城的时候，回头看了一眼城墙。'; } },
          ],
        }
      },
    ]
  },
  londinium_1099: {
    id: 'londinium_1099',
    name: '新维多利亚·第一年',
    intensity: 2,
    year: 1099,
    month: 1,
    perspOf: (career, s) => {
      if (['军人','自救军'].includes(career)) return 'veteran';
      if (['议员','文官','商人','学者'].includes(career)) return 'council';
      return null;
    },
    stages: [
      {
        text: '维多利亚废掉君主制后的第一个新年。城里没有烟花，只有清理废墟的声音；配给站照常开门，药还是不够。',
        choices: [
          { t: '去广场看看', roles:['civilian','student','noble','infected','retired'], r: s => { s.add({fars:2,will:2}); return '广场上人不少，旗子换了新的，念名字的人念得很快。'; } },
          { t: '去工地找活', r: s => { s.add({wealth:2,vit:1}); return '工地缺人。你搬了一天石头，工钱按天结。'; } },
          { t: '留在家里', r: s => { s.add({will:1,wealth:1}); return '你留在家里。外面的声音比去年小了很多。'; } },
        ],
        choicesBy: {
          serving: SERVING_CHOICES,
          veteran: [
            { t: '去给死的人点一盏灯', r: s => { s.add({will:3,fame:1}); return '你把灯放在墙根。已经有很多盏了，有些还亮着。'; } },
            { t: '去退伍兵登记处', r: s => { s.add({know:2,wealth:1,will:-1}); return '登记处排着队。表格上问你会什么，你写了「打仗」。'; } },
          ],
          council: [
            { t: '去新议会看看', r: s => { s.add({know:3,fame:1}); return '新议会还在用临时的桌子。文件堆得比人高。'; } },
            { t: '去见公爵们的人', r: s => { s.add({wealth:2,know:2,fame:1}); return '公爵的人说话很客气。他们问你：新议会能撑多久。'; } },
          ],
        }
      },
      {
        text: '新议会开始筹备感染者登记：抚恤、工钱、税。公爵们的军队还驻在城外，每一条都要先谈。',
        choices: [
          { t: '去旁听议会', r: s => { s.add({know:3,fame:1}); return '你站在门外听。里面的人吵了很久，最后只通过了一条。'; } },
          { t: '把听到的传出去', r: s => { s.add({fame:2,know:2}); return '你抄了几份传单。有人接过去看了，也有人不肯接。'; } },
          { t: '回去做自己的事', r: s => { s.add({wealth:1,will:1}); return '你回去了。议会的事，离你很远，又好像很近。'; } },
        ],
        choicesBy: {
          serving: SERVING_CHOICES,
          veteran: [
            { t: '去问问抚恤的事', r: s => { s.add({know:2,will:2}); return '管抚恤的人说：名单还在核。你问什么时候核完，他说：等通知。'; } },
            { t: '去典范军的旧部看看', r: s => { s.add({fars:2,fame:1}); return '旧部还在。有人问你：番号的事，还有没有下文。'; } },
          ],
          council: [
            { t: '把公爵的条件记下来', r: s => { s.add({know:3,fame:1}); return '条件列了七条。每一条都写着「为维多利亚好」。'; } },
            { t: '去找感染者代表谈', r: s => { s.add({know:2,fame:2}); return '代表说话很慢。他说：登记可以，别只登记不管药。'; } },
          ],
        }
      },
      {
        text: '重建的工地上，工钱比战前低，药还是紧。工人开始问：仗打完了，我们的日子什么时候能变。',
        choices: [
          { t: '去工地干活', r: s => { s.add({vit:2,wealth:1}); return '你在工地干了一季。手上有茧，房子也长高了一层。'; } },
          { t: '去帮工人写请愿', r: s => { s.add({fame:2,know:2}); return '你写了一页纸。工人们挨个按了手印。'; } },
          { t: '去药房排队', r: s => { s.add({vit:-1,wealth:-1}); return '药房说抑制剂要等。你排了半天，只买到一点止咳药。'; } },
        ],
        choicesBy: {
          serving: SERVING_CHOICES,
          veteran: [
            { t: '去工地上带一班人', r: s => { s.add({fame:3,will:2,vit:-2}); return '你带了一班人。他们说你比工头讲道理，就是太严。'; } },
            { t: '去问药的事', r: s => { s.add({know:2,fars:2}); return '药的事绕了几道弯，最后绕回同一句话：等。'; } },
          ],
          council: [
            { t: '把工钱的事带进议会', r: s => { s.add({know:2,fame:2}); return '你提了一次。有人说：钱从哪来。'; } },
            { t: '去见赤心医疗的人', r: s => { s.add({know:3,fame:1}); return '埃利西奥还是那样，话说得快，单据摊了一桌。'; } },
          ],
        }
      },
      {
        text: '几个月过去了。伦蒂尼姆的废墟清了大半，议会还在，公爵们也在。药还是不够，但街上的铺子开了一半。',
        choices: [
          { t: '留下来，看看第二年', r: s => { s.add({will:3,fame:1}); return '你留了下来。城里的告示又换了一种写法。'; } },
          { t: '回乡下', r: s => { s.place='乡下'; s.add({fars:3,will:2}); return '你回了乡下。城里的事，你是从报纸上看的。'; } },
          { t: '把这几年的事记下来', r: s => { s.add({know:3,will:3}); return '你记了满满一本。有些名字只记得一半。'; } },
        ],
        choicesBy: {
          serving: SERVING_CHOICES,
          veteran: [
            { t: '去给死的人再点一盏灯', r: s => { s.add({will:3,fame:1}); return '灯还是放在墙根。今年的风小一点。'; } },
            { t: '去名册上找自己的名字', r: s => { s.add({know:2,will:2}); s.retiredFrom='军人'; s.leaveCareer(); s.flag('retired'); return '名册换了一本。你的名字在，旁边写着「退役」。'; } },
          ],
          council: [
            { t: '写一份这一年的事', r: s => { s.add({know:3,fame:1}); return '你写了十几页。写到梅杰女士那一节时，停了很久。'; } },
            { t: '准备下一年的议案', r: s => { s.add({know:2,fame:2,wealth:1}); return '你把议案摊在桌上。第一行写着：药。'; } },
          ],
        }
      },
    ]
  },
};

const CAMPAIGNS_SARKAZ                              = {
  sarkaz_retreat: {
    id: 'sarkaz_retreat',
    name: '萨卡兹大撤军',
    intensity: 3,
    year: 1098,
    month: 10,
    stages: [
      {
        text: '撤退令下来了。营地里有人在烧东西，也有人坐着不动。上头说：能走的都走，走不了的留下。',
        choices: [
          { t: '收拾东西，跟着撤', r: s => { s.add({ fars: 2, will: 1 }); s.flag('sr_go'); return '你把能带的都塞进包里。带不走的，堆在门口。'; } },
          { t: '留下断后', r: s => { s.add({ vit: 2, will: 3, fame: 2 }); s.flag('sr_rear'); if (s.risk(0.35)) { s.die('死在伦蒂尼姆的断后阵地上'); return '你留下了。后来的事，你没能看见。'; } return '你带了十几个人断后，最后撤出来七个。'; } },
          { t: '自己走，不跟他们', r: s => { s.add({ fars: 4, will: 1 }); s.flag('sr_alone'); return '你一个人走。队伍里没人拦你，也没人看你。'; } }
        ]
      },
      {
        text: '撤退要用「生命脊椎」——那些巨大的骸骨。伤员、老人、孩子，一个个往上抬。抬的人手不够，抬上去的位子也不够。',
        choices: [
          { t: '先把伤员抬上去', r: s => { s.add({ vit: -2, will: 3, fame: 2 }); s.flag('sr_lift'); return '你抬了二十几个。有一个在背上就没气了，你还是把他抬了上去。'; } },
          { t: '只带自己人', r: s => { s.add({ will: -2, fars: 2 }); return '你只带了自己那一队。别人的伤员在下面喊，你没回头。'; } },
          { t: '留下来照看走不了的', r: s => { s.add({ will: 4, fame: 3, vit: -3 }); s.flag('sr_stay'); if (s.risk(0.4)) { s.die('留在伦蒂尼姆，再没有离开'); return '你留下了。留下的人，大多没有后来。'; } return '你留下了，把他们挪到能挡风的地方。等你想走的时候，队伍已经远了。'; } }
        ]
      },
      {
        text: '队伍沿着河走。河面上漂着东西，河岸上的土是黑的。有人说：这片地已经浸满了血。',
        choices: [
          { t: '继续跟着走', r: s => { s.add({ will: 2, fars: 1 }); return '你跟着走。谁也没说话，只有骸骨的关节在响。'; } },
          { t: '去河边洗把脸', r: s => { s.add({ vit: -1, know: 2 }); s.expose(6); return '你蹲下去。水面上的倒影不是你想看的样子。'; } },
          { t: '回头看一眼城', r: s => { s.add({ will: 3, know: 2 }); s.flag('sr_look'); return '你回头看了一眼。城还在那儿，只是不再是你们的了。'; } }
        ]
      },
      {
        text: '河边有人在收尸，是一个年轻的萨卡兹姑娘。她把尸体一具具摆好，动作很轻。旁边的人没有说她的名字。',
        choices: [
          { t: '过去帮她', r: s => { s.add({ vit: -2, will: 3, fame: 2 }); s.flag('sr_help'); return '你帮她摆了一下午。她说了句谢谢，声音很小。'; } },
          { t: '搜一搜有没有能用的东西', r: s => { s.add({ wealth: 2, will: -3 }); s.flag('sr_loot'); return '你从几具尸体上找到了干粮和一把刀。她看着你，没有说话。'; } },
          { t: '走开', r: s => { s.add({ fars: 2, will: -1 }); return '你走开了。风把味道一直送到很远。'; } }
        ]
      },
      {
        text: '天快亮的时候，队伍停在一片空地上。有人说要往西走，有人说散了吧。你手里还攥着出发时带的东西。',
        choices: [
          { t: '跟着队伍往西', r: s => { s.flag('sr_west'); s.add({ fars: 3, will: 2 }); return '你跟着往西走。走出很远，才有人开始说话。'; } },
          { t: '留下来，换个名字', r: s => { s.place = '乡下'; s.add({ fars: 4, will: 1 }); s.flag('sr_rename'); return '你留下了。名字换了，过去的事也就不提了。'; } },
          { t: '回伦蒂尼姆', r: s => { s.place = '伦蒂尼姆'; s.leaveCareer(); s.setCareer('流民', 0); s.add({ vit: -2, will: 3, fame: 1 }); s.flag('sr_back'); return '你往回走。城门口查得很严，你把旧徽记留在城外。'; } }
        ]
      }
    ]
  }
};


/* 战役：进入后时间放慢到「天」，按 PRTS 时间线推进。
   每个阶段有正文与选项，选项改变兵力/补给/位置，走完回到月度时间。 */
                                                         

const CAMPAIGNS_TARA                              = {
  tara_rise: {
    id: 'tara_rise',
    name: '塔拉',
    intensity: 3,
    year: 1098,
    month: 9,
    stages: [
      {
        text: '街坊在说：维多利亚的课本里，我们的城市几百年前还不叫这个名字。也有人说，说这些没用，工钱还是那么点。',
        choices: [
          { t: '跟着说这些', r: s => { s.add({ will: 2, fame: 1 }); s.flag('tr_talk'); return '你在酒馆里说了很久。有人听，也有人让你小声点。'; } },
          { t: '不掺和，去做工', r: s => { s.add({ wealth: 2, will: -1 }); return '你去上工。工头今天没提工钱的事，也就没人提。'; } },
          { t: '去听深池的人讲话', r: s => { s.add({ will: 3, fame: 2, know: 1 }); s.flag('tr_deep'); return '深池的人在广场上讲话。他们说要让塔拉人拿回自己的东西。'; } }
        ],
        choicesBy: {
          labor: [
            { t: '说：工钱的事，课本里没写', r: s => { s.add({ fame: 2, will: 2 }); return '你说完，几个人笑了。笑完还是得去做工。'; } },
            { t: '把祖辈的事讲给小辈听', r: s => { s.add({ know: 3, fame: 1 }); return '你讲了半宿。有人听着听着就睡着了。'; } },
            { t: '攒钱，准备走', r: s => { s.add({ wealth: 2, fars: 2 }); s.flag('tr_save'); return '你开始攒钱。每月存一点，谁也没告诉。'; } }
          ],
          margin: [
            { t: '打听哪儿能拿到通行证', r: s => { s.add({ fars: 3, know: 1 }); return '你打听到一个名字。那人收钱，也收人情。'; } },
            { t: '去城边看看能不走', r: s => { s.add({ fars: 2, vit: -1 }); return '城边的卡子加了一层。你退了回来。'; } },
            { t: '先找个地方住下', r: s => { s.add({ will: 1, wealth: -1 }); return '你租了半间屋。屋顶漏水。'; } }
          ],
          combat: [
            { t: '问清楚深池什么时候动手', r: s => { s.add({ know: 3, will: 2 }); return '对方说：等消息。你问：等到什么时候。他没答。'; } },
            { t: '把能打的人记下来', r: s => { s.add({ fars: 2, fame: 2 }); s.flag('tr_list'); return '你记了几个名字：退伍的、当过巡防的、会使弩的。'; } },
            { t: '先去把家里的人送到乡下', r: s => { s.add({ will: 3, fars: 1 }); return '你把人送走。回来的时候，城里已经贴了新告示。'; } }
          ]
        }
      },
      {
        text: '驻军进了街区，说要搜人。名单上都是塔拉人的名字。有人开始往城外送孩子。',
        choices: [
          { t: '把名单撕下来', r: s => { s.add({ will: 3, fame: 2 }); if (s.risk(0.25)) { s.die('死在丘郡的墙根下'); return '你刚撕下来，后面就有人喊了一声。'; } return '名单没了，搜的人照样搜。'; } },
          { t: '把孩子送出城', r: s => { s.add({ will: 3, fame: 2, vit: -2 }); s.flag('tr_send'); return '你把两个孩子送到城外亲戚家。回来时街上已经空了。'; } },
          { t: '待在家里，别动', r: s => { s.add({ fars: 1, will: -2 }); return '你把门关好。外面响了很久。'; } }
        ]
      },
      {
        text: '深池在城里招人。他们说要打回伦蒂尼姆，说这次不一样。有人跟着走了，也有人留在街上看着。',
        choices: [
          { t: '跟着走', r: s => { s.add({ vit: 3, fame: 2, will: 2 }); s.flag('tr_join'); return '你跟着队伍走了。发下来的武器是旧的，但比没有强。'; } },
          { t: '留在城里', r: s => { s.add({ will: 2, know: 2 }); return '你留下了。街上的人越来越少，来来去去都是熟面孔。'; } },
          { t: '去问一句：打完之后呢', r: s => { s.add({ know: 3, fars: 2 }); return '没人回答你。有人说打完再说，也有人说打完就没有「之后」了。'; } }
        ]
      },
      {
        text: '秋天，消息传来：威灵顿公爵宣布塔拉独立。城里的塔拉人放了一夜的焰火，也有人关着窗。',
        choices: [
          { t: '上街去', r: s => { s.add({ fame: 3, will: 3 }); s.flag('tr_street'); return '街上全是人。有人哭，有人笑，有人只是站着。'; } },
          { t: '回家，把门关上', r: s => { s.add({ fars: 2, will: 1 }); return '你把门关上。外面热闹，你想的是下个月的账。'; } },
          { t: '去问独立了会怎样', r: s => { s.add({ know: 3, will: 2 }); return '你去问。有人说得清，有人说清了也没用。'; } }
        ]
      },
      {
        text: '独立之后，日子照旧。工钱没涨，驻军换了个番号。有人说这只是开始，也有人说这就是全部了。',
        choices: [
          { t: '留下来看看', r: s => { s.add({ will: 2, fame: 1 }); s.flag('tr_stay'); return '你留下了。新政府的告示换了三种写法，你只看懂最后一种：照旧干活。'; } },
          { t: '回乡下种地', r: s => { s.place = '乡下'; s.add({ fars: 2, vit: 2 }); return '你回了乡下。地还是那块地，租子换了个收的人。'; } },
          { t: '离开塔拉', r: s => { s.place = '开斯特'; s.add({ fars: 3, wealth: -2 }); return '你走了。走的时候，城门口已经换了岗。'; } }
        ]
      }
    ]
  },

  karatown: {
    id: 'karatown',
    name: '卡拉顿',
    intensity: 2,
    year: 1097,
    month: 11,
    stages: [
      {
        text: '你推门进了夏栎小姐的店。店里能给的只有一块炸鳞肉、一碗寡淡的土豆汤、一杯没什么味道的果酒。角落里有几个人在小声说话，说的是议会。',
        choices: [
          { t: '去店里坐一会儿', r: s => { s.add({ will: 2, vit: 1 }); s.flag('kt_shop'); return '你在角落坐下。有人在小声说议会的事，说了几句就停了。'; } },
          { t: '直接回家睡觉', r: s => { s.add({ vit: 2 }); return '你回了家。锅炉的声音隔着两条街还能听见。'; } },
          { t: '去社区看看', r: s => { s.add({ fars: 2, know: 1 }); s.flag('kt_community'); return '感染者社区里什么都有：修鞋的、卖药的、替人写信的。'; } }
        ],
        choicesBy: {
          labor: [
            { t: '进去要一碗汤，坐到换班', r: s => { s.add({ vit: 2, will: 1 }); return '汤是淡的，但热。你坐到换班的人陆续进来。'; } },
            { t: '把防护设备洗干净再交班', r: s => { s.add({ vit: -1, know: 2 }); return '你洗了很久。水是黑的。'; } },
            { t: '跟人换下一班', r: s => { s.add({ wealth: 1, will: 1 }); return '你把班换了。明天连着上两班。'; } }
          ],
          margin: [
            { t: '去社区蹭个铺位', r: s => { s.add({ fars: 2, wealth: -1 }); return '社区里有空铺。没人问你从哪儿来。'; } },
            { t: '打听谁被带走了', r: s => { s.add({ know: 3, will: 1 }); return '你打听到两个名字，都是厂里的。'; } },
            { t: '把值钱的东西藏在身上', r: s => { s.add({ fars: 1, wealth: 2 }); return '你把东西缝进衣里。走路的时候不敢快走。'; } }
          ],
          mind: [
            { t: '去听议会那场辩论', r: s => { s.add({ know: 3, fame: 1 }); s.flag('kt_debate'); return '你听了两个小时。提案没过，但有人开始记那个术师的名字。'; } },
            { t: '把告示抄下来', r: s => { s.add({ know: 2, will: 1 }); return '你抄了三张告示，日期都写清楚。'; } },
            { t: '去找写传单的人', roles:['student'], r: s => { s.add({ fame: 2, know: 2 }); return '你找到一个油印的小房间。里面的人问你会不会写字。'; } }
          ]
        }
      },
      {
        text: '夜里保安在追一个小偷，追进了感染者社区。他们边走边骂，说今天就是把这里掀个底朝天也要把人揪出来。',
        choices: [
          { t: '把那个人藏起来', r: s => { s.add({ will: 3, fame: 1, vit: -2 }); s.flag('kt_hide'); if (s.risk(0.25)) { s.add({ vit: -4, wealth: -2 }); return '保安搜到了你家门口。你挡着，挨了两下。'; } return '你把人塞进柴房。保安转了两圈，走了。'; } },
          { t: '站远点看', r: s => { s.add({ fars: 2, will: -1 }); return '你站在街对面。最后保安队长说算了，人散了。'; } },
          { t: '给保安指路', r: s => { s.add({ wealth: 1, fame: -3 }); s.flag('kt_point'); return '你指了。第二天，社区里的人看你的眼神变了。'; } }
        ]
      },
      {
        text: '议会在讨论一份关于感染者的议案。提的人是个年轻的术师，说话很快，把在座的人一个个都得罪了。散会时她骂了一句：那帮议员根本就是一群蠢货。',
        choices: [
          { t: '去听下一场', r: s => { s.add({ know: 3, fame: 1 }); s.flag('kt_council'); return '你又去听了一场。提案还是没过，但有人开始记她的名字。'; } },
          { t: '在门口发传单', roles:['student'], r: s => { s.add({ fame: 2, will: 2 }); if (s.risk(0.15)) { s.add({ fame: -3 }); return '传单被没收了，你被带到一边问了半小时。'; } return '你发了两百张。有人接了，有人绕开。'; } },
          { t: '不关心，回去上工', r: s => { s.add({ wealth: 1, will: -1 }); return '你回去上工。议案的事，你是从别人嘴里听说的。'; } }
        ]
      },
      {
        text: '城外四十公里的荒地上有一场葬礼。主持的是从高多汀来的德鲁伊，来的人不多，大多是感染者。她说：他骗过了死亡，夺走了它唾手可得的胜利。',
        choices: [
          { t: '去送一程', r: s => { s.add({ will: 3, know: 2, vit: -1 }); s.flag('kt_funeral'); return '你站在荒地边上。太阳升起来，这只是泰拉荒地上一次平凡的葬礼。'; } },
          { t: '帮着挖坑', r: s => { s.add({ vit: -3, will: 2, fame: 1 }); return '你挖了很久。土是硬的，下面是石头。'; } },
          { t: '没去', r: s => { s.add({ fars: 1, wealth: 1 }); return '你没去。那天你照常上工，锅炉照常响。'; } }
        ]
      },
      {
        text: '年底，整合运动的人从骸骨荒原那边过来，带着一车土豆。他们说：一辆房车里就能种出这么多。有人问那技术叫什么，他们说不清。',
        choices: [
          { t: '跟他们走', r: s => { s.leaveCareer(); s.setCareer('整合运动', 0); s.flag('reunion'); s.add({ will: 3, fame: 2 }); return '你跟着他们走了。车斗里全是土豆，坐着不硌人。'; } },
          { t: '留下来，把技术学下来', r: s => { s.add({ know: 4, wealth: 1 }); s.flag('kt_farm'); return '你跟着学了半个月。他们走了，你留下了。'; } },
          { t: '留下，什么也不变', r: s => { s.add({ will: 1, fars: 1 }); return '你留下了。第二天照常上工。'; } }
        ]
      }
    ]
  },

  tara_home: {
    id: 'tara_home',
    name: '纳斯尔纱·还火（塔拉线）',
    intensity: 1,
    year: 1098,
    month: 11,
    stages: [
      {
        text: '夏末节前，送葬的队伍在城外集合。广场上的红龙雕像还没有完工，铁架下堆着锅碗和斧头。守灵人抬着棺椁，棺椁上烧着紫火。他们只说一句：跟着走完，不出声，也别回头。',
        choices: [
          { t: '在城里找活干', r: s => { s.add({ wealth: 2, vit: 1 }); s.flag('th_work'); return '城里到处在修东西。招工的牌子挂了半条街，锤子声从早响到晚。'; } },
          { t: '去找失散的家人', r: s => { s.add({ will: 3, fars: 2 }); s.flag('th_family'); if (s.risk(0.15)) { s.add({ will: -2 }); return '你问了很多人。有人摇头，有人不说话，最后是一个孩子给你指了方向。'; } return '你找到了。他没认出你，先认出了你的口音。'; } },
          { t: '去城门口看看新旗', r: s => { s.add({ fame: 2, know: 1 }); s.flag('th_flag'); return '新旗挂在城门上。颜色很亮，风一吹就展开，像刚烧起来的东西。'; } }
        ]
      },
      {
        text: '街上没有笛声，也没有战鼓。守灵人唱起一首很旧的歌，词听不清，调子像从很远的地方回来。有人跟着哼，哼着哼着就忘了词。',
        choices: [
          { t: '跟着说', r: s => { s.add({ fame: 2, will: 2 }); s.flag('th_fire'); return '你跟着说了几句。旁边的人看了你一眼，点了点头。唱到后面，歌词已经不重要了。'; } },
          { t: '不接话', r: s => { s.add({ fars: 3, know: 1 }); return '你没接话。那个人自己说了下去，声音越来越低。'; } },
          { t: '去问那是什么', r: s => { s.add({ know: 3, will: -1 }); return '有人低声说了几句。你听懂了，也不完全懂。'; } }
        ]
      },
      {
        text: '还火仪式开始。火堆燃起来，守灵人把烛火摆在火边，说：把火还给死者。念悼词的是个年轻女人，稿子不是她写的。',
        choices: [
          { t: '去搭话', r: s => { s.add({ will: 3, fame: 1 }); s.flag('th_deep'); return '他们问你从哪儿来，做什么的。你说完，他们让你第二天再来。'; } },
          { t: '躲开', r: s => { s.add({ fars: 2, will: -1 }); return '你绕开了。后来听说他们那一晚带走了几个人。'; } },
          { t: '去报给城里的新官', r: s => { s.add({ wealth: 2, fame: -3 }); s.flag('th_inform'); return '新官记了你的名字，说以后有事还找你。'; } }
        ]
      },
      {
        text: '台阶上站着两个德拉克女人，都是白发。一个身上的紫火还旺着，一个刚从北边回来，衣角带着灰。谁也没有先开口。守灵人退到一边：两条红龙之间的事，他们不介入。',
        choices: [
          { t: '跟着喊', r: s => { s.add({ fame: 3, will: 3 }); return '你喊了。喊到嗓子哑，回家路上还在想那句话。'; } },
          { t: '站后面看', r: s => { s.add({ fars: 2, know: 2 }); return '你站在人群后面。前面的人在喊，后面的人在算明天的账。'; } },
          { t: '回家，把门关上', r: s => { s.add({ will: 1, fars: 2 }); return '你回了家。外面的声音一直响到很晚，后来停了。'; } }
        ]
      }
    ]
  },
  tara_coup: {
    id: 'tara_coup',
    name: '纳斯尔纱·守灵夜（深池线）',
    intensity: 4,
    year: 1098,
    month: 11,
    stages: [
      {
        text: '夏末节前，纳斯尔纱的夜来得很早。广场上的红龙雕像还没有完工，铁架下堆着锅碗和斧头。守灵人抬着棺椁从雕像旁走过，棺椁上烧着紫火。火光照在每一扇窗上，窗后有人看，有人把帘子放下。',
        choices: [
          { t: '跟着送葬的队伍走', r: s => { s.add({will:3,fame:2}); return '你跟着走。没有人出声，也没有人回头。火在棺椁上烧，没有声音。'; } },
          { t: '去还火仪式帮忙', r: s => { s.add({know:2,will:2,fame:1}); return '你帮着搬柴。火点起来的时候，整条街都亮了，又慢慢暗下去。'; } },
          { t: '去打听今晚会出什么事', r: s => { s.add({fars:3,know:2}); return '你打听到一个名字。那人说：今晚有客来。火里烧的不只是死人。'; } },
        ]
      },
      {
        text: '还火仪式上，念悼词的人换了。有人说殿下来了；也有人说，今晚要等的，是从北边回来的那条红龙。守灵人把一支支蜡烛投进火堆，火没有变大，也没有变小。',
        choices: [
          { t: '站到队伍前面去', r: s => { s.add({fame:3,will:3}); return '你站到前面。念悼词的人看了你一眼，点了点头。你听见身后有人把蜡烛折断。'; } },
          { t: '留在人群里看', r: s => { s.add({know:2,fars:2}); return '你留在人群里。有人在你旁边低声说：她回来了。你没回头。'; } },
          { t: '去找那个从北边回来的人', r: s => { s.add({fars:3,know:3}); return '你在一间旧屋外看见她。白发上落着灰，她站着，没有进门。'; } },
        ]
      },
      {
        text: '夜里，涅梅丝拖着红龙的棺椁从长街那头过来。紫火映在每一扇窗上，守灵人的挽歌一句接一句。堡垒的门一直关着；阶下的人越聚越多，没有人喊口号。歌停了，只有火在烧。',
        choices: [
          { t: '守在殿外', r: s => { s.add({vit:-2,fame:3,will:3}); if (s.risk(0.25)) { s.die('死在纳斯尔纱的夜里'); return '你守到天亮。天亮之前，有人先动了手。'; } return '你守到天亮。殿里的灯一直亮着，台阶下有人跪着，也有人站着。'; } },
          { t: '把消息传出去', r: s => { s.add({know:3,fars:3,fame:2}); return '你把消息送了出去。送信的人没回来，可城里的人开始把门一扇扇打开。'; } },
          { t: '护着普通人回家', r: s => { s.add({will:4,fame:3,vit:-2}); return '你把人一批批送回家。最后一户关门前，屋里的人说了句什么，你没听清。'; } },
        ]
      },
      {
        text: '天亮时，堡垒的门开了。广场上的红龙雕像还在烧，库林没有看到它完工。守灵人把最后一捧灰收进罐里。拉芙希妮站在阶前，没有戴冠，也没有带兵；旧部把袖标一只只摘下来，放在阶下。城里的人开始把窗一扇扇打开。',
        choices: [
          { t: '留下来，听她说完', r: s => { s.add({will:3,fame:2}); return '你留了下来。新的名字慢慢被人记住，像火灭之后留在墙上的那层黑。'; } },
          { t: '把袖标收起来', r: s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:2}); return '你把袖标收进箱底。后来再没戴过。'; } },
          { t: '回小丘郡，过自己的日子', r: s => { s.place='小丘郡'; s.add({will:2,fars:2}); return '你回了小丘郡。那里的墙还没修完，风里有灰。'; } },
        ]
      },
    ]
  },

  deep_pool_camp: {
    id: 'deep_pool_camp',
    name: '塔拉·深池',
    intensity: 3,
    year: 1098,
    month: 8,
    stages: [
      {
        text: '你被派去城里的塔拉街区。任务是：认人、认路、认哪些人会开口。有人给你一张名单，名字旁边画着圈。',
        choices: [
          { t: '按名单走一遍', r: s => { s.add({ fars: 3, know: 2 }); s.flag('dp_walk'); return '你走了一天。名单上画圈的那几个，有两个已经搬走了。'; } },
          { t: '先去找旧识', r: s => { s.add({ fame: 2, will: 2 }); s.flag('dp_old'); return '你找到几个从前认识的人。他们请你喝了碗汤，问你还回不回去。'; } },
          { t: '把名单抄一份藏起来', r: s => { s.add({ fars: 3, will: 1 }); s.flag('dp_copy'); return '你把名单抄了一份，藏在只有你知道的地方。'; } }
        ]
      },
      {
        text: '集会上，讲话的人说：深池的火要烧穿那座虚假的庞然大物。台下有人喊，也有人只是看着。',
        choices: [
          { t: '跟着喊', r: s => { s.add({ fame: 3, will: 3 }); return '你喊了。喊完之后，手心是湿的。'; } },
          { t: '站后面听', r: s => { s.add({ fars: 2, know: 2 }); return '你站在后面。讲话的人说得很好，你在想的是别的事。'; } },
          { t: '去问下一步', r: s => { s.add({ know: 3, will: 1 }); s.flag('dp_ask'); return '你去问。对方说：等消息。'; } }
        ]
      },
      {
        text: '命令下来：那几天，塔拉街区要「先动起来」。具体怎么做，没人写在纸上。',
        choices: [
          { t: '照着做', r: s => { s.add({ vit: -3, fame: 3, will: 2 }); s.flag('dp_act'); if (s.risk(0.3)) { s.die('死在塔拉街区的行动里'); return '你们动了。对面比预想的快。'; } return '你们动了。街区被封了两天，之后谁也不再提。'; } },
          { t: '只做外围，不进去', r: s => { s.add({ fars: 3, will: 1 }); return '你在外围接应。里面的声音你听得很清楚。'; } },
          { t: '把消息透给街上的人', r: s => { s.add({ fame: -2, will: 4 }); s.flag('dp_leak'); return '你把消息透了出去。第二天，街上空了一半。'; } }
        ],
        choicesBy: {
          combat: [
            { t: '照着做，但只做一半', r: s => { s.add({ will: 2, fame: 1 }); s.flag('dp_half'); return '你带人砸了两扇门。第三扇你没砸。'; } },
            { t: '先去名单上的人家', r: s => { s.add({ fame: 2, will: 2, fars: 1 }); s.flag('dp_protect'); return '你先去了名单上那几家。能走的人，你先让他们走。'; } },
            { t: '去问「先动起来」到底是谁的命令', r: s => { s.add({ know: 3, will: 1 }); s.flag('dp_ask_order'); return '问到的回答是：上面。你再问哪一个上面，对方就不说了。'; } }
          ]
        }
      },
      {
        text: '城里在传，威灵顿公爵要宣布塔拉独立。街上已经有人提前挂了旗，也有人在收拾行李。',
        choices: [
          { t: '上街', r: s => { s.add({ fame: 3, will: 2 }); s.flag('dp_street'); return '街上全是人。有人哭，有人笑，也有人只是站着。'; } },
          { t: '回去复命', r: s => { s.add({ will: 2, know: 2 }); return '你回去复命。上头说：这只是开始。'; } },
          { t: '把袖标收起来', r: s => { s.leaveCareer(); s.setCareer('流民', 0); s.add({ fars: 3, will: 1 }); return '你把袖标收进包里。走出很远才敢回头。'; } }
        ]
      }
    ]
  },

};


                                                         

const CAMPAIGNS_KJERAG                              = {
  kjerag_assembly: {
  id: 'kjerag_assembly',
  name: '圣山大典',
  intensity: 4,
  year: 1097,
  month: 12,
  stages: [
    {
      text: '十二月的圣山脚下，三族的车队把雪路压得发黑。希瓦艾什的人先到，佩尔罗契的人把兵器留在山口，布朗陶的人最后来，带着账本和酒。',
      choices: [
        { t: '站在希瓦艾什这一边', r: s => { s.flag('kj_side_enciodes'); s.add({know:2,fame:2,will:-1}); return '你站到了希瓦艾什的旗子下面。有人递给你一杯热酒。'; } },
        { t: '站在佩尔罗契这一边', r: s => { s.flag('kj_side_aktos'); s.add({will:3,vit:1}); return '你站到了佩尔罗契的队列里。老兵们挪了挪，给你让出一块地方。'; } },
        { t: '站在布朗陶这一边', r: s => { s.flag('kj_side_ratatos'); s.add({fars:2,know:2}); return '你站到了布朗陶的账房旁边。算盘声一直没停。'; } },
        { t: '不站队，先看', r: s => { s.flag('kj_side_none'); s.add({fars:2,will:1}); return '你没有站到任何一面旗子下。雪落在肩上，谁也没有来赶你。'; } }
      ]
    },
    {
      text: '谷地的工厂停了半天。领民堵在门口，说矿区的病是希瓦艾什带来的；矿上的管事说，不干活，这个冬天谁都过不去。',
      choices: [
        { t: '帮领民说话', r: s => { s.flag('kj_valley_people'); s.add({fame:3,will:2,wealth:-1}); return '你站到人群前面。管事看了你一眼，把账本合上了。'; } },
        { t: '帮矿上维持秩序', r: s => { s.flag('kj_valley_order'); s.add({will:2,fame:-1,vit:1}); return '你挡在矿口。有人骂你，有人往你脚边扔了一块石头。'; } },
        { t: '去把两边管事的叫来', r: s => { s.flag('kj_valley_talk'); s.add({know:3,fars:2}); return '你把两边叫到一间空仓房里。门关上以后，声音低了下去。'; } }
      ]
    },
    {
      text: '圣猎的队伍上山。雪很深，老猎人说今年的兽比往年凶。蔓珠院的人走在最前，圣女恩雅也在队伍里——这是千年来第一次。',
      choices: [
        { t: '护在圣女周围', r: s => { s.flag('kj_hunt_saint'); s.add({vit:2,will:3,fame:2}); return '你跟在圣女侧后方。她走得很稳，没有回头看。'; }, when: s => s.family === '佩尔罗契' || ['卫士','修士'].includes(s.career) || s.has('kj_assembly_staff') },
        { t: '在人群外维持秩序', r: s => { s.flag('kj_hunt_crowd'); s.add({will:2,fame:1}); return '你站在人群外，把往前挤的人挡回去。圣女从你面前走过，你没有伸手。'; }, when: s => !(s.family === '佩尔罗契' || ['卫士','修士'].includes(s.career) || s.has('kj_assembly_staff')) },
        { t: '去追那头最凶的兽', r: s => { s.flag('kj_hunt_beast'); s.add({vit:4,fame:3}); if (s.risk(0.3)) { s.add({vit:-8}); return '兽倒在你面前，你也跪了下去。'; } return '兽倒在你面前。有人把你的名字喊了一遍。'; } },
        { t: '留在后面照看伤员', r: s => { s.flag('kj_hunt_care'); s.add({will:2,fame:1,know:1}); return '你留在后面。雪把血迹盖得很快。'; } }
      ]
    },
    {
      text: '大典当天，圣山上的钟响了三遍。三族的兵在山道上对峙，圣女从雪里走下来，风雪在她身前分开。没有人下令，但武器一件件放低了。',
      choices: [
        { t: '放下武器', r: s => { s.flag('kj_end_peace'); s.add({will:3,fame:2}); return '你把武器放在雪地上。旁边的人也照做了。'; } },
        { t: '护着自家人先走', r: s => { s.flag('kj_end_family'); s.add({fars:3,will:2}); return '你带着自家人从侧道下山。身后的钟声一直没有停。'; } },
        { t: '跟着圣女走', r: s => { s.flag('kj_end_saint'); s.add({fame:3,will:2,know:1}); return '你跟着圣女往山下走。路两边的雪比别处薄。'; }, when: s => s.has('kj_hunt_saint') || s.family === '佩尔罗契' || ['卫士','修士'].includes(s.career) || s.has('kj_assembly_staff') },
        { t: '跟着人群下山', r: s => { s.flag('kj_end_crowd'); s.add({fars:2,will:1}); return '你跟着人群往山下走。回头时，圣女还站在雪里，身形很小。'; }, when: s => !(s.has('kj_hunt_saint') || s.family === '佩尔罗契' || ['卫士','修士'].includes(s.career) || s.has('kj_assembly_staff')) }
      ]
    }
  ],
  onEnd: (s) => {
    /* 大典只是上山，不是搬家；结束回原处，别让绑定地点的职业掉档。 */
    const origin = [...s.flags].find(f => f.startsWith('kj_assembly_origin='));
    if (origin) {
      s.place = origin.slice('kj_assembly_origin='.length);
      s.flags.delete(origin);
      s.flag('transferred');
    }
  }
}
};


/* 战役：进入后时间放慢到「天」，按 PRTS 时间线推进。
   每个阶段有正文与选项，选项改变兵力/补给/位置，走完回到月度时间。 */
                                           





const CAMPAIGNS                              = {
  ...CAMPAIGNS_URSUS,
  ...CAMPAIGNS_VICTORIA,
  ...CAMPAIGNS_TARA,
  ...CAMPAIGNS_FORWARD,
  ...CAMPAIGNS_SARKAZ,
  ...CAMPAIGNS_KJERAG,
};


/* 维多利亚的公爵领：原文能查到的七位公爵 + 未指明的乡野。
   资料不足的只用一句话概括，不编细节；原文里的八个大公爵另有法夫、诺曼底等，未展开。 */
                        
             
               
               
                                                                       
                                                                
                
               
                  
 

const VICTORIA_DUCHIES          = [
  {
    id: 'kastel', name: '开斯特', seat: '港口城', economy: 'trade',
    note: '港口城，有高速战舰，公爵擅长政治手腕；旧贵族社交圈的中心之一。',
    daily: [
      '货场一早在装车，木板被压得吱呀响。往来的车比人多。',
      '商会的告示贴在货场墙上，字很小，看的人很多。'
    ]
  },
  {
    id: 'gododdin', name: '高多汀', seat: '高多汀控制区', economy: 'industry',
    note: '距伦蒂尼姆六百余公里，工业与荒野并存，有自己的舰队。',
    daily: [
      '工厂的烟从三天前就没停过，天是灰的。',
      '往首都去的车队排在路上，等一个通行许可。'
    ]
  },
  {
    id: 'windermere', name: '温德米尔', seat: '温德米尔领', economy: 'military',
    note: '有高速战舰，与萨卡兹正面交手过。',
    daily: [
      '军营的方向传来号声，一天三次，从不误点。',
      '征兵告示又换了一张，条件比上次低。'
    ]
  },
  {
    id: 'wellington', name: '威灵顿', seat: '威灵顿领', economy: 'military',
    note: '人称「铁公爵」，有「威灵顿的铁卫」；塔拉独立与他的名字连在一起。',
    daily: [
      '铁卫的人从街上过，脚步整齐，没人说话。',
      '酒馆里在赌铁公爵会不会表态，赔率一天一变。'
    ]
  },
  {
    id: 'cavendish', name: '卡文迪许', seat: '卡文迪许宅', economy: 'court',
    note: '把萨卡兹请进伦蒂尼姆的那位；1098 年斯塔福德叛乱中与斯塔福德公爵同亡。',
    daily: [
      '宅邸的围墙还在，门上的徽记被人凿掉了。',
      '有人在传，萨卡兹进城的请柬是这家人递的。'
    ]
  },
  {
    id: 'cumberland', name: '坎伯兰', seat: '奥克特里格区', economy: 'court',
    note: '公爵府在奥克特里格区，与议会、法院纠葛很深；1098 年后只剩阿勒黛，家族终至不复存在。',
    daily: [
      '法院门口今天又围了人，说是要旁听。',
      '宅子空了一半，剩下的窗子很少亮灯。'
    ]
  },
  {
    id: 'stafford', name: '斯塔福德', seat: '斯塔福德领', economy: 'military',
    note: '起兵攻打过议会广场，叛乱失败；1098 年与卡文迪许公爵在伦蒂尼姆互轰双亡。',
    daily: [
      '街上还留着上次打仗的痕迹，墙上的洞没人补。',
      '驻军换防，来的那批人不说自己是哪家的。'
    ]
  }
];

/* 未指明归属的乡野与无名地点：维多利亚的底色 */
const VICTORIA_COMMON = {
  rural: '乡下',
  village: '无名村庄',
  town: '无名小镇',
  mobile: '某座移动城市'
};

/** 出生地权重：公爵领 70%，乡野与无名地 30% */
const VICTORIA_PLACES           = [
  /* 公爵领内的无名聚落：显示成「温德米尔·某座移动城市」 */
  ...VICTORIA_DUCHIES.flatMap(d => [d.name + '·' + VICTORIA_COMMON.mobile, d.name + '·' + VICTORIA_COMMON.town]),
  VICTORIA_COMMON.rural, VICTORIA_COMMON.village, VICTORIA_COMMON.town, VICTORIA_COMMON.mobile,
  '小丘郡', '小丘郡', '小丘郡', '伦蒂尼姆', '伦蒂尼姆', '伦蒂尼姆', '卡拉顿', '卡拉顿'
];

/** 「温德米尔·某座移动城市」→「温德米尔」；没有分隔符就原样返回 */
function regionOf(place        )         {
  const i = place.indexOf('·');
  return i === -1 ? place : place.slice(0, i);
}

const VICTORIA_DAILY                           = Object.fromEntries(
  VICTORIA_DUCHIES.map(d => [d.name, d.daily])
);



                                      

/* 地点判断：精确名或「某地·某座移动城市」这种复合名都算命中。
   用函数替代手写 `[...].includes(s.place) || s.place.startsWith(...)`，
   避免 && / || 优先级写错导致「只要在地名列表里就通过」。 */
function atPlace(list          ) {
  return (s       )          =>
    list.some(p => s.place === p || s.place.startsWith(p + "·"));
}

/* 年份闭区间 */
function inYears(from        , to         ) {
  const hi = to === undefined ? from : to;
  return (s       )          => s.year >= from && s.year <= hi;
}

/* 职业集合判断（正匹配） */
function careerIn(list          ) {
  return (s       )          => list.includes(s.career);
}


/* 城市档案：一个地方「有多难活」「是什么脾气」「出生在这里起手如何」。
   这三件事原本分散在 cityTrouble.ts / cityTags.ts / victoria.ts，现在合并到这里。
   乌萨斯与维多利亚都已经填好；其他国家未列出的地名按默认值处理。 */
                                        

                              
                   
                     
                          
                 
             
                                          
 

const D = 1.0;

const CITY_PROFILES                              = {
  /* ───────── 乌萨斯 ───────── */
  '圣骏堡': { difficulty: 0.95, tags: ['court', 'military'], mods: { know: 1, fame: 1 } },
  '切尔诺伯格': { difficulty: 1.25, tags: ['industry'], mods: { vit: 1 } },
  '新城': { difficulty: 1.05, tags: ['industry'], mods: { vit: 1 } },
  '布列斯克': { difficulty: 0.95, tags: ['trade'], mods: { wealth: 1 } },
  '远北矿区': { difficulty: 1.35, tags: ['industry', 'frontier'], mods: { vit: 2 } },
  '泽尔格勒': { difficulty: 1.1, tags: ['industry'], mods: { know: 1 } },
  '苔原': { difficulty: 1.4, tags: ['frontier'], mods: { vit: 2 } },
  '乌卡边境': { difficulty: 1.3, tags: ['frontier'], mods: { vit: 1, will: 1 } },
  '乡下': { difficulty: 0.9, tags: ['farm'], mods: { vit: 1 } },
  '无名村庄': { difficulty: 0.9, tags: ['farm'], mods: { vit: 1 } },
  '无名小镇': { difficulty: 0.95, tags: [], mods: { fars: 1 } },
  '某座移动城市': { difficulty: 1.05, tags: [], mods: { know: 1 } },

  /* ───────── 维多利亚 ───────── */
  '伦蒂尼姆': { difficulty: 1.05, tags: ['court', 'trade'], mods: { know: 1, wealth: 1 } },
  '小丘郡': { difficulty: 0.95, tags: ['industry', 'farm'], mods: { vit: 1 } },
  '卡拉顿': { difficulty: 1.15, tags: ['industry'], mods: { vit: 1 } },
  '港口城': { difficulty: 1.0, tags: ['trade'], mods: { wealth: 1 } },
  '开斯特': { difficulty: 1.0, tags: ['trade'], mods: { wealth: 1, know: 1 } },
  '高多汀': { difficulty: 1.05, tags: ['industry'], mods: { know: 1, vit: 1 } },
  '温德米尔': { difficulty: 1.1, tags: ['military'], mods: { vit: 2 } },
  '威灵顿': { difficulty: 1.05, tags: ['military'], mods: { vit: 1, will: 2 } },
  '卡文迪许': { difficulty: 1.0, tags: ['noble'], mods: { fame: 2 } },
  '坎伯兰': { difficulty: 1.0, tags: ['noble'], mods: { know: 1, fame: 1 } },
  '斯塔福德': { difficulty: 1.1, tags: ['military'], mods: { vit: 1, will: 1 } },
  '纳斯尔纱': { difficulty: 1.05, tags: ['farm'], mods: { fame: 1 } }
};

/** 无名地点出生时随机抽的标签（荒地不抽） */
const RANDOM_TAG_POOL = ['trade', 'industry', 'military', 'farm'];

/** 感染者政策对「感染者本人」的额外难度 */
const POLICY_PRESSURE                         = {
  purge: 1.2,
  quarantine: 1.1,
  restricted: 1.05,
  mixed: 1.0,
  insurance: 0.9,
  open: 0.85
};

function baseOf(place        )         {
  const i = place.indexOf('·');
  return i === -1 ? place : place.slice(0, i);
}

/** 「温德米尔·某座移动城市」按领地名取档案 */
function profileOf(place        )                          {
  return CITY_PROFILES[baseOf(place)];
}

function cityDifficulty(place        , _country         )         {
  const p = profileOf(place);
  return p ? p.difficulty : D;
}

function tagsOf(place        )           {
  const p = profileOf(place);
  return p && p.tags ? p.tags : [];
}

function birthMods(place        )                                   {
  const p = profileOf(place);
  return (p && p.mods) || {};
}

/** 已经登记过的地名（哪怕标签为空）不再随机抽标签 */
function isNamedPlace(place        )          {
  return baseOf(place) in CITY_PROFILES;
}

function policyPressure(policy                    , infected         )         {
  if (!infected) return 1;
  return POLICY_PRESSURE[policy || 'mixed'] || 1;
}


/* 战役的「视角开场」：同一个战役，不同行当的人看到的第一眼不一样。
   这里只做归类——五类视角，比给每个职业单独写更可持续。 */


                                                                                                                                

const COMBAT = ['军人', '骑士', '佣兵', '游击队员', '整合运动', '自救军', '深池', '内卫', '铳骑', '卫士', '藩士', '干员', '图林追随者', '起义矿工'];
const LABOR = ['矿工', '工人', '农人', '渔民', '猎人', '工匠'];
const MIND = ['学者', '文官', '议员', '学生', '医生', '术师', '乐师', '教师'];
const TRADE = ['商人', '竞技经纪', '镖师', '掌柜', '经纪人'];
const MARGIN = ['流民', '拾荒', '匪徒', '扒手', '沙民', '拓荒者', '信使'];

/* 唯一分类来源：CAREER_TYPE（combat/trade/politics/other）+ 两张例外表。
   这样「视角」和「职业系统」用的是同一套数据，不会再出现两套对不上的情况。 */
function perspectiveOf(career        )              {
  if (LABOR.includes(career)) return 'labor';
  if (MARGIN.includes(career)) return 'margin';
  const t = CAREER_TYPE[career];
  if (t === 'combat') return 'combat';
  if (t === 'politics') return 'mind';
  if (t === 'trade') return 'trade';
  return 'margin';
}

/** 战役可以覆写默认的五类视角归类：有的战役「你站在哪一边」比「你干哪一行」更重要。
    目前只有 zerograd_joint：图林队伍算 margin、起义矿工算 labor，其余沿用全局归类。 */
function campaignPerspective(
  def                                                                           ,
  career        ,
  s      
)              {
  const over = def && def.perspOf ? def.perspOf(career, s) : null;
  return over || perspectiveOf(career);
}

/** 每个战役 × 五种视角的开场句 */
const OPENERS                                                       = {
  chernobog: {
    combat: '你的位置在队伍里。命令传下来的时候，你已经在往前走了。',
    labor: '你认得这条路——上班走了十几年。现在它塌了一半。',
    mind: '你在脑子里记下时间、地点、人数。这是你唯一能做的事。',
    trade: '你先想的是货。仓库里那批东西，现在大概已经没了。',
    margin: '你没有位置，也没有命令。你只是正好在这里。'
  },
  zerograd: {
    combat: '你按连队的队形进城。街很干净，干净得不像有几十万人住着。',
    labor: '你被分去搬东西。搬的是什么，没人说。',
    mind: '你注意到墙是新的、门是从外面锁的。',
    trade: '你算了一下这座城值多少钱，然后决定不再算。',
    margin: '你混在人流里。没人查你的证件。'
  },
  londinium: {
    combat: '你守的那条街，前一天还是市场。',
    labor: '你在废墟里找还能用的东西。找着找着，就找到了人。',
    mind: '你在记名单。记到第三页，手开始抖。',
    trade: '铺子关了三天。你决定去看看还能不能抢救出点什么。',
    margin: '街上没有人管你。这既是好事，也是坏事。'
  },
  forward: {
    combat: '你在人群边上，手按在腰上，不知道该不该动。',
    labor: '城里的活停了。你站在门口，看别人也站在门口。',
    mind: '你知道这一天会来。真到了，还是不知道说什么。',
    trade: '你先关了铺子的门，再去看街上发生了什么。',
    margin: '你跟着人群走，走到哪儿算哪儿。',
    reunion: '你站在人群边上。橙色袖标还在，但已经没人愿意先开口。',
    tulin: '你按图林留下的记号找到这条街。名字还在，队伍已经少了很多。',
    army: '你穿着军装。街上的人往两边让，你还没接到命令。',
    student: '你怀里还揣着刚印出来的报纸。巴别尔大街那边，特辖局已经围了老剧院。',
    noble: '你从自家的马车里下来。街上的告示换了新的，府里的管家在门口等你拿主意。'
  },
  katorga: {
    combat: '你数了一下对面的人数，然后数了一下自己这边的。',
    labor: '你认得这堵墙——以前在这儿干过活。',
    mind: '你在想，这份名单最后会落到谁手里。',
    trade: '你身上还带着点钱。这时候钱不一定有用，但总比没有好。',
    margin: '你什么都没带。这样跑起来快。'
  },
  small_hill: {
    combat: '你听见炮声，先判断了方向，然后才想起该躲。',
    labor: '轻工厂的烟停了。街上第一次这么安静。',
    mind: '你把听到的话记下来，写了日期。',
    trade: '你算了下损失，然后决定先保命。',
    margin: '你从后巷走。后巷永远比大街安全。'
  },
  small_hill_siege: {
    combat: '你们连守的是街口。昨天这里还是集市。',
    labor: '你被叫去搬沙袋。搬了一夜。',
    mind: '通讯断了。你知道这意味着什么。',
    trade: '仓库的账还没结。现在也没人结了。',
    margin: '你被临时拉来充数。发给你一把旧的家伙。'
  },
  sarkaz_court: {
    combat: '王庭的旗号你看得懂。这比什么都让人心里发沉。',
    labor: '你被派去搬弹药，一趟一趟，搬到手抬不起来。',
    mind: '你在算他们还有多少人。算不出来。',
    trade: '你身上那点东西，现在换不来一条命。',
    margin: '你躲在楼里，从窗缝往外看。'
  },
  tara_home: {
    combat: '你回来的时候，身上还带着别处的灰。',
    labor: '城在修。到处缺人，也到处缺料。',
    mind: '你在找记录。有些记录已经不在了。',
    trade: '你先去看了铺面。租金比以前贵。',
    margin: '你找了个能睡的地方，先睡了一觉。'
  },
  londinium_selfsave: {
    combat: '你按自救军的规矩报了到。他们问你会不会用刀。',
    labor: '你负责搬运。搬的是人，不是货。',
    mind: '你负责记路线。记错一条，就会有人回不来。',
    trade: '你出钱，不出人。他们没说什么。',
    margin: '你没有名字，只有一个编号。'
  },
  bloodpeak: {
    combat: '你站在第二梯队里。前面的旗子一倒，你就知道该跑了。',
    labor: '你被拉来抬担架。抬到最后，担架不够用了。',
    mind: '你在算兵力。算到一半，前面就溃了。',
    trade: '你随军的铺子还没开张，就接到了撤退令。',
    margin: '你没有编制。你只是跟着人流走。',
  },
  rebellion: {
    combat: '你从卡西米尔前线回来，城头挂的旗换了又换。',
    labor: '厂子停了。你守着机器，等一个不会来的命令。',
    mind: '名单一天比一天长。你在想，写名单的人是谁。',
    trade: '铺子关了。你把账本埋在后院。',
    margin: '街上没有人管你。城里在打仗，你只是找口饭吃。',
  },
  peterheim: {
    combat: '你守在楼梯口。楼上楼下都是学生。',
    labor: '你把课桌搬去堵门。搬了一夜。',
    mind: '你在记名字。记到第三页，笔没水了。',
    trade: '你身上还带着一点钱。这时候钱买不到吃的。',
    margin: '你从窗户翻进来，又翻出去。',
  },
  katorga_wall: {
    combat: '你数了一下对面的人数，然后数了一下自己这边的。',
    labor: '你认得这堵墙。以前在这儿干过活。',
    mind: '名单贴出来的时候，你在想它会落到谁手里。',
    trade: '你身上还带着点钱。钱不一定有用，但总比没有好。',
    margin: '你什么都没带。这样跑起来快。',
  },
  uka_farm: {
    combat: '雪线上出现车队的时候，你第一个看见。',
    labor: '地里的活还没干完，人已经要来赶了。',
    mind: '你在算这些粮食能撑到什么时候。',
    trade: '农庄的账不在纸上。在每个人的手里。',
    margin: '你在这里有张床。这已经比很多地方强。',
  },
  capital_coup: {
    combat: '命令下来了：守住皇宫。你看了一眼街上的旗子。',
    labor: '厂子停了。你站在门口，看军队往同一个方向开。',
    mind: '你知道这一天会来。真到了，还是不知道该写什么。',
    trade: '你先关了铺子，再去看发生了什么。',
    margin: '你跟着人群走，走到哪儿算哪儿。',
  },
  new_ursus_order: {
    combat: '命令换了签发的名字。你照旧站岗。',
    labor: '厂子重新开工。工钱换了一种算法。',
    mind: '告示换了三种写法。你只看懂最后一种。',
    trade: '铺子重新开张。税单也换了新的。',
    margin: '街上的人开始用新词。你听着，没接话。',
  },
  hilda_march: {
    combat: '队伍要动身了。你负责断后。',
    labor: '你把能带的都装上车。带不走的埋起来。',
    mind: '你在数还有多少人愿意走。数到一半，就不数了。',
    trade: '路上没有铺子。你第一次觉得钱是累赘。',
    margin: '你走在队伍最后。这样如果有人回头，你能看见。',
  },
  small_hill_deep: {
    combat: '你认得这条巷子。以前这里有个卖炸鱼的小摊。',
    labor: '你被叫去搬东西。搬的是桶，不是人。',
    mind: '你在记驻军换岗的时间。',
    trade: '你身上的钱不多。今天大概用不上。',
    margin: '你从后巷进来。后巷永远比大街安全。',
  },
  royal_tomb: {
    combat: '你走在队伍前面。地底下的路比上面窄。',
    labor: '你负责抬灯和绳子。绳子比命长。',
    mind: '你在记墙上的名字。记到一半，灯灭了。',
    trade: '你在算这趟值不值。算到一半就不算了。',
    margin: '你跟着走。走到哪儿算哪儿。',
  },
  norbert: {
    combat: '你数了一下子弹一样的石头。然后数了一下人。',
    labor: '你在废墟里找还能用的东西。找着找着就找到了人。',
    mind: '你在记名单。第三页开始，字开始抖。',
    trade: '你身上还有点钱。这时候钱不一定有用。',
    margin: '没有人管你。这既是好事，也是坏事。',
  },
  windermere_fleet: {
    combat: '你在甲板上。舰身比地面高一层楼。',
    labor: '你被派去搬弹药。搬到手抬不起来。',
    mind: '你在算天上那东西还有多久再来。',
    trade: '你身上那点东西，换不来一条命。',
    margin: '你躲在舱里，从门缝往外看。',
  },
  silver_ridge: {
    combat: '你把旗号看了一遍。这不是杂牌。',
    labor: '你抬担架。抬到最后，担架不够用。',
    mind: '你在算他们还有多少人。算不出来。',
    trade: '你随军的铺子关了。货也没了。',
    margin: '你躲在坡后面，看前面的旗子倒下去。',
  },
  ghost_hat: {
    combat: '你带着东西走在前面。走的不是大路。',
    labor: '你被叫去搬箱子。箱子很轻，轻得不对劲。',
    mind: '你把信的内容记在脑子里。不落纸。',
    trade: '你算了一下这趟的价钱，觉得还能再要点。',
    margin: '你从后门进出。后门没有名字。',
  },
  steam_knight: {
    combat: '你站在大堂前面。前面的地上有东西在动。',
    labor: '你被派去修甲胄。甲胄比人重。',
    mind: '你在算这一仗打完，还有多少人能站着。',
    trade: '你身上的钱已经不重要了。',
    margin: '你躲在街角。街角也躲不了人。',
  },
  parliament_vote: {
    combat: '你站在门外。里面的声音你听得见。',
    labor: '你挤在人群里。人群比你想的安静。',
    mind: '你把话记下来。有些话比纸重。',
    trade: '你算了一下新税单。算完就没有再算。',
    margin: '你站在人群后面。看得见，听不清。',
  },
  tara_coup: {
    combat: '你把袖标戴好。今晚不打，但也不一定。',
    labor: '你搬柴。火要烧一整夜。',
    mind: '你在记名字。念悼词的人换了，名字还是那些。',
    trade: '你身上的钱今晚没用。',
    margin: '你站在人群里，跟着走，不走丢。',
  },
  court_occupation: {
    combat: '你按队列站在街上。街两边的门都关着。',
    labor: '你被派去搬粮。粮仓比营房暖。',
    mind: '你在记街区的路。哪条巷子通哪儿，得有人知道。',
    trade: '你算了算这些粮够城里吃多久。算完就不算了。',
    margin: '你混在街上的队伍里。没有人问你从哪里来。'
  },
  coffin_lab: {
    combat: '你在门口站岗。里面的人出来时都低着头。',
    labor: '你被叫去搬箱子。箱子很沉，封条是新的。',
    mind: '你在填表格。填到名字那一栏，你停了很久。',
    trade: '你算过这间研究所值多少钱。算完就不算了。',
    margin: '你是被叫来打杂的。里面的事，你只听只看。',
  },
  city_guard: {
    combat: '你把制服穿上。号是别人的，扣子紧了一点。',
    labor: '你被派去修炮位。炮位比营房冷。',
    mind: '你在看名册。很多名字后面没有打勾。',
    trade: '你算了算这份饷还能领几个月。',
    margin: '你站在营门口。城里的事，你只听说。',
  },
  londinium_joint: {
    combat: '你在队伍里。命令传下来的时候，你已经在往前走了。',
    labor: '你被分去搬东西。搬的是什么，没人说。',
    mind: '你在记时间、地点、人数。这是你唯一能做的事。',
    trade: '你先想的是货。仓库里那批东西，现在大概已经没了。',
    margin: '你没有位置，也没有命令。你只是正好在这里。',
    duke: '你的舰队停在城外。城墙上的人看着你们，像在看另一支军队。',
    guard: '你在城防军的名册上。名册很旧，人换了好几茬。',
    selfsave: '你按自救军的规矩报了到。他们问你会不会认路。',
    deep: '你把袖标戴好。城里的街，你比很多人熟。',
    court: '你在王庭的队列里。街两边的门都关着。',
  },
  steam_armor: {
    combat: '你看着那副甲胄。它比你见过的任何兵器都旧，也比任何兵器都沉。',
    labor: '你认得这副甲胄的零件。你在厂里拆过类似的东西。',
    mind: '你在算它的燃料、重量和能撑多久。',
    trade: '你先想的是它值多少钱。然后想：人能不能活着回来。',
    margin: '你躲在工坊里。甲胄的影子比人高。',
  },
  londinium_after: {
    combat: '你在废墟边上站着。仗打完了，枪声换成了锤子声。',
    labor: '你在配给站门口排队。队伍比战前还长。',
    mind: '你在记城里的变化。有些名字从告示上消失了，有些又回来了。',
    trade: '你在算铺子还能不能开。街上的铺面开了一半。',
    margin: '你没有地址，也没有番号。城里清点人的时候，你排在最后。',
    veteran: '你穿着旧军装。街上的人看你，像在看一件还没收起来的旧东西。',
    council: '你坐在临时办公处的桌后。文件比人先到了。',
  },
  londinium_1099: {
    combat: '你在废墟边上站着。仗打完了，锤子声还没停。',
    labor: '你在工地干活。工钱比战前低。',
    mind: '你在记这一年的事。名字比去年少了一些。',
    trade: '你把铺子重新开了。账本从头记起。',
    margin: '你还没有固定的住处。城里清点人的时候，你排在最后。',
    veteran: '你穿着旧军装。街上的人看你，像看一件还没收起来的旧东西。',
    council: '你坐在新议会的桌后。文件比人先到。',
  },
  zerograd_joint: {
    combat: '你按队伍的队形进城。接驳区之后，就没有人再查证件了。',
    labor: '你被分去搬东西。箱子上的编号比你的名字清楚。',
    mind: '你在记这座城的构造：墙、门、锁，全是新的。',
    trade: '你算了一下这里能换什么，然后发现钱在这里不算数。',
    margin: '你没有卡片，也没有名字。你跟着人流走。',
  },
  zerograd_taint: {
    combat: '你穿着发的衣服，站在新城区里。四周干净得像没人住过。',
    labor: '你被分去干活。干的活没有名字，只有编号。',
    mind: '你在记每天发的东西：几片药、几口水、几点熄灯。',
    trade: '你算过这里的工钱，算完就明白了：这里不发钱。',
    margin: '你没有名字，只有一张卡片。',
  },
  zerograd_mutation: {
    combat: '你按命令守住路口。街那边的人，已经不像人了。',
    labor: '你在搬东西的时候看见了自己的手。你没停下来看第二眼。',
    mind: '你在记变化：从哪一天开始，镜子里的东西不对了。',
    trade: '你算过离开要多少代价，算完就不算了。',
    margin: '你混在人群里，尽量不让人看见你的脸。',
  },
  chernobog_civil: {
    combat: '你上了街。天上掉下来的东西，没有声音。',
    labor: '你认得每一条巷子，可今晚它们都通向同一个地方。',
    mind: '你在记时间：几点、几分，楼开始塌。',
    trade: '你先想到仓库里的货，然后看到街，就不再想了。',
    margin: '你只是正好在城里。',
  },
  tulin_camp: {
    combat: '你跟着队伍。前面那个女孩说，图林是一个位置。',
    labor: '你在队伍最后面抬东西。前面的人唱歌，你听不清。',
    mind: '你在记名单：谁还在，谁没跟上。',
    trade: '你算过这趟能换多少粮，算完就不算了。',
    margin: '你没有名字，他们给了你一个位置。',
  },
  miner_camp: {
    combat: '你手里只有矿灯。对面有武器。',
    labor: '你下过井。这里的黑和井下不一样。',
    mind: '你在记路线：哪条巷道能出去。',
    trade: '你想的是工钱。工钱已经三个月没发了。',
    margin: '你跟着矿上的人走。',
  },
  blade_camp: {
    combat: '你在阶前。指令只有一句：守到天亮。',
    labor: '你不在编内，但今夜所有人都得搬东西。',
    mind: '你在记宫里的门：哪扇开，哪扇关。',
    trade: '你算过宫里的东西值多少，然后听见了炮声。',
    margin: '你没有位置。你站在阶下。',
  },
  north_mine: {
    combat: '你护着仪器。前面是污染区。',
    labor: '你认得矿道。这里的风不对。',
    mind: '你在读仪器：数字全在跳。',
    trade: '你算过这矿值多少，然后看到住宿区的饭还摆在桌上。',
    margin: '你跟着队伍走。',
  },
  reunion_londinium_camp: {
    combat: '你戴着橙色袖标。城里的人看见你，先关门。',
    labor: '你被分去收人。名单比你想的长。',
    mind: '你在记路：哪条能撤，哪条不能。',
    trade: '你算过这趟能换多少药。',
    margin: '你没有名字，只有袖标。',
  },
  tara_rise: {
    combat: '你站在人群里。喊独立的人在前面。',
    labor: '你听见焰火，也听见枪声。',
    mind: '你在记日子：这一天之后，很多东西要改。',
    trade: '你算过税率。换一面旗，数字没变。',
    margin: '你跟着上街。',
  },
  karatown: {
    combat: '你在卡拉顿的街口。两边的人都不像来谈判的。',
    labor: '你换班之后没走。街上开始有人跑。',
    mind: '你在记名字：谁进了厂，谁没出来。',
    trade: '你算过这一班的工钱，然后听见外面在砸门。',
    margin: '你没地方去，就站在街边。',
  },
  deep_pool_camp: {
    combat: '你戴着深池的袖标。塔拉的街区在等你。',
    labor: '你被分去搬东西。箱子上没有字。',
    mind: '你在记名单：谁可以信，谁不可以。',
    trade: '你算过这批货值多少，然后把它推下了车。',
    margin: '你没有名字。火种不需要名字。',
  },
  sarkaz_retreat: {
    combat: '你在队伍里。飞空艇的阴影落在队列上，风把骨灰吹向西边。',
    labor: '你被叫去抬伤员。担架是骨头做的。',
    mind: '你在记方向：往西，再往西。',
    trade: '你算过这一趟能带走什么。最后只带了人。',
    margin: '你跟着走。',
  },

};


/* 战役阶段的「视角专属追加选项」。
   不改原选项，只按职业视角在末尾加一条：读起来像是只有这行人才想得到的那一步。 */
                                                 

                                                  

const STAGE_EXTRAS                                                                      = {
  /* ───────── 切尔诺伯格（整合运动视角） ───────── */
  chernobog: {
    1: {
      combat: { t: '按老规矩布火力点', r: s => { s.add({ fars: 2, vit: 1 }); return '你把两个火力点摆在岔口两侧。上次这么摆，活下来的人多三个。'; } },
      labor: { t: '带人先摸黑去把水管关了', r: s => { s.add({ know: 2, fars: 1 }); s.flag('cg_water'); return '你知道那片区的总阀在哪。关掉之后，至少不会淹到地下室。'; } }
    },
    2: {
      combat: { t: '把队伍按班拆开', r: s => { s.add({ fars: 2, will: 2 }); return '一个班跟一个班，谁也别落单。'; } },
      labor: { t: '去找还能用的车', r: s => { s.add({ know: 2, wealth: 1 }); return '你在车场找到两台还能动的。钥匙在值班室的抽屉里。'; } }
    },
    3: {
      combat: { t: '先把自己的那份让出去', r: s => { s.add({ will: 3, vit: -1, fame: 2 }); return '你把自己的半份分了。没人说什么，但队伍没散。'; } },
      margin: { t: '去街上找还能吃的东西', r: s => { s.add({ fars: 3, vit: 1 }); if (s.risk(0.15)) { s.add({ vit: -2 }); return '你翻了三家店，被流弹擦了一下。'; } return '你翻了两家空店，在第三家的地窖里找到半袋面粉。'; } }
    },
    4: {
      combat: { t: '带人贴墙压上去', r: s => { s.add({ vit: -2, fars: 3, fame: 2 }); return '贴着墙走，履带看不见。'; } },
      mind: { t: '去听那喊你名字的人是谁', r: s => { s.add({ know: 3, will: -1 }); s.flag('cg_voice'); return '你听出来了。是以前同一个队的人。'; } }
    },
    5: {
      labor: { t: '带人往地基层的检修口', r: s => { s.add({ fars: 3, vit: 1 }); s.flag('cg_base'); return '检修口只有一个人宽，但通向地基层。你干过这个，知道位置。'; } },
      combat: { t: '把能动的车都发动起来', r: s => { s.add({ fars: 2, will: 2 }); return '车灯照出去的时候，街上的人跟着光走。'; } }
    },
    6: {
      combat: { t: '把人数报给还能听见的人', r: s => { s.add({ know: 2, will: 2 }); return '你把剩下的名字一个个念出来。念完，没人再问守什么。'; } },
      mind: { t: '写下来，哪怕没人看', r: s => { s.add({ will: 3, know: 2 }); s.flag('cg_record'); return '你写在纸片上，塞进衣服里。'; } }
    },
    7: {
      combat: { t: '带人先过，回头接应', r: s => { s.add({ vit: -2, fame: 3, will: 2 }); return '你先过去，把后面的人一批批带过来。'; } },
      margin: { t: '自己先穿过去', r: s => { s.add({ fars: 3, will: -1 }); return '你贴着墙过去了。回头看，封锁线上已经没人。'; } }
    },
    8: {
      combat: { t: '把队伍重新编一下', r: s => { s.add({ will: 3, fame: 2 }); return '你把人按还能走的、走不动的、不愿意走的，分了三拨。'; } },
      labor: { t: '先找水，再找路', r: s => { s.add({ vit: 2, know: 1 }); return '你在空地边上找到一口井。井水有味道，但能喝。'; } }
    }
  },

  /* ───────── 切尔诺伯格（平民视角） ───────── */
  chernobog_civil: {
    1: {
      labor: { t: '去关掉楼里的总闸', r: s => { s.add({ know: 2, fars: 1 }); return '你摸黑把电和煤气的总闸关了。这栋楼后来没起火。'; } },
      trade: { t: '先把铺子里的货搬出来', r: s => { s.add({ wealth: 2, vit: -1 }); return '你搬了两箱。第三箱太重，你放弃了。'; } }
    },
    2: {
      combat: { t: '去看军队的队形', r: s => { s.add({ fars: 2, know: 2 }); return '你看了一眼弩箭的方向，判断他们不会放箭——只是不让过。'; } },
      margin: { t: '从巷子底下绕', r: s => { s.add({ fars: 3, vit: -1 }); if (s.risk(0.15)) { s.add({ vit: -2 }); return '你在巷子里摔了一跤，膝盖磕破了。'; } return '你从排水沟边上的窄道绕了过去。'; } }
    },
    3: {
      labor: { t: '去问收治区的人', r: s => { s.add({ know: 3, fame: 1 }); return '收治区的人说今早送来一个孩子，手里攥着铁皮盒子。'; } },
      mind: { t: '把楼道里的人名记下来', r: s => { s.add({ know: 2, will: 2 }); s.flag('cc_names'); return '你记了十几个名字。后来这份名单有用。'; } }
    },
    4: {
      labor: { t: '带人从地下管网走', r: s => { s.add({ fars: 3, vit: 1 }); s.flag('cc_pipe'); return '你知道管网的方向，也知道哪里塌了。'; } },
      combat: { t: '带人抢在落石前清出通道', r: s => { s.add({ vit: -2, fame: 2 }); return '你把堵住楼道的东西搬开。手在抖，但通道通了。'; } }
    },
    5: {
      trade: { t: '拿钱去换水', r: s => { s.add({ wealth: -2, vit: 2 }); return '你用钱换了两瓶水。换水的人没抬价，这很难得。'; } },
      margin: { t: '去河边自己挑', r: s => { s.add({ vit: -1, fars: 2 }); s.expose(4); return '河边的水不干净。你挑回来半桶。'; } }
    },
    6: {
      mind: { t: '把这一段写下来', r: s => { s.add({ know: 3, will: 2 }); s.flag('cc_wrote'); return '你写了几页。写完才发现，纸上有灰。'; } },
      trade: { t: '报一个能换到活路的职业', r: s => { s.add({ wealth: 2, will: -1 }); return '你报了一个体面的说法。登记的人看了你一眼，写了上去。'; } }
    }
  },

  /* ───────── 远北·矿工 ───────── */
  miner_camp: {
    1: {
      labor: { t: '把矿灯都点上', r: s => { s.add({ will: 3, fame: 1 }); return '你把矿灯一盏盏点上。队伍长，灯看得见。'; } },
      combat: { t: '先安排人守夜', r: s => { s.add({ fars: 2, vit: 1 }); return '你把人分成三班。夜里没出事。'; } }
    },
    3: {
      labor: { t: '教他们用矿灯打信号', r: s => { s.add({ know: 2, will: 2 }); return '矿灯闪三下是退，闪两下是来。老矿工都懂。'; } }
    }
  },

  /* ───────── 圣骏堡·皇宫 ───────── */
  blade_camp: {
    1: {
      combat: { t: '把皇宫的门一道道关上', r: s => { s.add({ will: 3, vit: -1 }); return '你把能关的门都关了。门挡不住它，但能拖一点时间。'; } },
      mind: { t: '先去找皇帝在哪', r: s => { s.add({ know: 2, fars: 2 }); return '你问了三个近侍，才问出皇帝的位置。'; } }
    },
    3: {
      combat: { t: '把还站着的同僚编成一队', r: s => { s.add({ will: 3, fame: 2 }); return '你把散在殿里的人收拢起来。还有人愿意听命令。'; } }
    }
  },

  /* ───────── 卡托加（工人视角） ───────── */
  katorga: {
    1: {
      labor: { t: '先去看厂里的告示', r: s => { s.add({ know: 2, fars: 1 }); s.flag('kt_notice'); return '告示上写着停工的补偿办法，字很小。你抄了一份。'; } },
      margin: { t: '跟着人群走，不站前面', r: s => { s.add({ fars: 2, will: 1 }); return '你走在中间。前面的人在喊，你在数墙角。'; } }
    },
    2: {
      labor: { t: '说自己是替班来的', r: s => { s.add({ fars: 3, will: 1 }); if (s.risk(0.2)) { s.add({ fame: -2 }); return '他们查了排班表。表上没有你的名字。'; } return '他们翻了排班表，挥手让你走。'; } },
      mind: { t: '把问话的顺序记下来', r: s => { s.add({ know: 3, will: 1 }); return '你记住他们先问名字、再问名单、最后问谁喊的第一句。'; } }
    },
    3: {
      labor: { t: '带路去看连接处', r: s => { s.add({ fars: 3, vit: 1 }); s.flag('kt_link'); return '连接处在哪个位置，你比来拆的人清楚。'; } },
      combat: { t: '先把老人孩子送过去', r: s => { s.add({ will: 3, fame: 2, vit: -2 }); return '你把人一批批往墙那边送。'; } }
    },
    4: {
      labor: { t: '找能垫脚的东西', r: s => { s.add({ know: 2, vit: 1, fame: 1 }); return '你搬来几块板子垫在雕像上。后面的人好爬了些。'; } },
      combat: { t: '在墙头接人', r: s => { s.add({ vit: -3, fame: 3, will: 2 }); if (s.risk(0.25)) { s.add({ vit: -4 }); return '你在墙头接了十几个人，最后自己滑了下去。'; } return '你在墙头接人，接到手腕发麻。'; } }
    },
    5: {
      labor: { t: '回去看看厂子还在不在', r: s => { s.add({ know: 2, will: 2 }); return '厂子的门开着，里面空了。'; } },
      mind: { t: '把这一夜写下来', r: s => { s.add({ know: 3, will: 2 }); s.flag('kt_record'); return '你写了两页。写完，天已经亮了。'; } }
    }
  },

  /* ───────── 泽尔格勒（军人视角） ───────── */
  zerograd: {
    1: {
      combat: { t: '先看撤离路线', r: s => { s.add({ fars: 2, know: 1 }); s.flag('zg_route'); return '你把三条能撤的路记在脑子里。'; } },
      mind: { t: '问一句这城住着多少人', r: s => { s.add({ know: 2, will: 1 }); return '回答说：登记在册的十一万。你看着空街，没再问。'; } }
    },
    2: {
      combat: { t: '先去石墙看地形', r: s => { s.add({ fars: 3, vit: 1 }); return '你把石墙的高度、门的位置都看了一遍。'; } },
      labor: { t: '去问工兵那墙是怎么砌的', r: s => { s.add({ know: 3 }); return '工兵说：从外面砌的，里面的人砌不了。'; } }
    },
    3: {
      combat: { t: '把拦人的命令拖一拖', r: s => { s.add({ will: 3, fame: 2 }); if (s.risk(0.2)) { s.add({ fame: -2 }); return '你拖得太久，被上面记了一笔。'; } return '你说还在确认身份。等确认完，队伍已经过去了。'; } },
      mind: { t: '看清她的样子', r: s => { s.add({ know: 2, will: 1 }); return '她走得不快，像在数人。'; } }
    },
    4: {
      combat: { t: '带人先占掩体', r: s => { s.add({ vit: -1, fars: 2, fame: 2 }); return '你先占了街角的掩体。后面撤下来的人有地方躲。'; } },
      labor: { t: '带人把平民往地窖送', r: s => { s.add({ will: 3, fame: 2 }); return '你把几十个人塞进地窖，关上铁门。'; } }
    },
    5: {
      mind: { t: '把病历本上的数字记住', r: s => { s.add({ know: 3, will: 2 }); s.flag('zg_numbers'); return '你记了几页数字。后来这些数字比报告管用。'; } },
      combat: { t: '替她把门挡住', r: s => { s.add({ vit: -2, fame: 3, will: 2 }); return '你站在门口。来的人看了你一眼，走了。'; } }
    },
    6: {
      combat: { t: '先下去看里面有什么', r: s => { s.add({ vit: -3, fame: 2, will: 3 }); s.expose(8); if (s.risk(0.2)) { s.add({ vit: -3 }); return '你下去看了。上来的时候咳得很厉害。'; } return '你看见了。上来之后，你一句话也没说。'; } },
      labor: { t: '去问那门是怎么锁的', r: s => { s.add({ know: 2, fars: 2 }); return '锁在外面，钥匙在带队的口袋里。'; } }
    },
    7: {
      mind: { t: '把报告写成两份', r: s => { s.add({ know: 3, will: 2 }); s.flag('zg_two'); return '一份交上去，一份自己留着。'; } },
      combat: { t: '把名单核一遍', r: s => { s.add({ know: 2, will: 2 }); return '你核到一半，把笔放下了。'; } }
    }
  },

  /* ───────── 伦蒂尼姆·决战 ───────── */
  londinium_final: {
    1: {
      labor: { t: '去问工人地下结构怎么走', r: s => { s.add({ know: 3, fars: 1 }); return '工人画了张草图，标出三处塌方。'; } },
      mind: { t: '把地下的人数列一下', r: s => { s.add({ know: 2, will: 1 }); return '你数到两千就不数了。'; } }
    },
    2: {
      combat: { t: '先设警戒线再救人', r: s => { s.add({ fars: 3, vit: -1 }); return '你先让人守住两个口，再进去救。'; } },
      labor: { t: '找撬棍和千斤顶', r: s => { s.add({ vit: 2, know: 1 }); return '你从工地上找来两根撬棍。有了这个，压住的人能出来。'; } }
    },
    3: {
      combat: { t: '把两翼的墙炸开', r: s => { s.add({ fars: 3, vit: -2, fame: 2 }); if (s.risk(0.25)) { s.add({ vit: -3 }); return '墙塌得比算的多，你被埋了半截。'; } return '墙一开，锤砧的钳口就合不上了。'; } },
      mind: { t: '算他们的补给还能撑几天', r: s => { s.add({ know: 3, will: 2 }); return '你算出来：三天。后来确实是三天。'; } }
    },
    4: {
      trade: { t: '去把仓库的粮交出来', r: s => { s.add({ wealth: -2, fame: 3, will: 2 }); return '你把仓里的粮食交了。公爵的人记了你的名字。'; } },
      labor: { t: '带援军走最近的巷子', r: s => { s.add({ fars: 3, vit: -1 }); return '你带的是条近路，也是条窄路。'; } }
    },
    5: {
      mind: { t: '把这几天的死者名字收齐', r: s => { s.add({ will: 3, know: 3 }); s.flag('lf_roll'); return '你收了两百多个名字。有的只有姓。'; } },
      trade: { t: '重新把铺子开起来', r: s => { s.add({ wealth: 3, will: 1 }); return '你开了门。第一个进来的人什么也没买，只是站着。'; } }
    }
  },

  /* ───────── 伦蒂尼姆·王庭 ───────── */
  sarkaz_court: {
    1: {
      combat: { t: '先打他们的旗手', r: s => { s.add({ fars: 3, vit: -2, fame: 3 }); if (s.risk(0.2)) { s.add({ vit: -3 }); return '旗手倒了，但你也中了一下。'; } return '旗一倒，王庭的队形乱了一瞬。'; } },
      mind: { t: '辨他们的旗号', r: s => { s.add({ know: 3, will: 1 }); return '你认出两面旗：一面是王庭的，一面是雇佣兵的。'; } }
    },
    2: {
      labor: { t: '带人去撬战舰的舱门', r: s => { s.add({ vit: -2, fame: 2 }); return '舱门变形了。你们用撬棍撬开一条缝。'; } },
      combat: { t: '先打坠落点周围', r: s => { s.add({ vit: -2, fars: 2, fame: 2 }); return '先把周围清了，再救人。'; } }
    },
    3: {
      combat: { t: '往缺口扔火油', r: s => { s.add({ fars: 2, vit: -2, fame: 3 }); if (s.risk(0.25)) { s.add({ vit: -4 }); return '火反扑过来，你被燎了半张脸。'; } return '火把潮水烧出一道缝。'; } },
      margin: { t: '从后墙翻出去搬人', r: s => { s.add({ fars: 3, will: 2 }); return '你翻出去，把还活着的人一个个拖到墙后。'; } }
    },
    4: {
      combat: { t: '跟罗德岛的人对一下位置', r: s => { s.add({ fars: 2, know: 2, fame: 2 }); return '你们对了一遍位置，约好谁先动。'; } },
      mind: { t: '把城里的地图给他们', r: s => { s.add({ know: 3, fame: 2 }); s.flag('sc_map'); return '你把记在脑子里的巷子画了出来。'; } }
    },
    5: {
      combat: { t: '跟着撤军看他们的队形', r: s => { s.add({ know: 3, fars: 2 }); return '撤得整齐，说明还有下一场。'; } },
      trade: { t: '趁乱把粮价压下来', r: s => { s.add({ wealth: 3, fame: -1 }); return '你把囤粮的价压了下去。有人骂你，也有人谢你。'; } }
    }
  },

  /* ───────── 小丘郡 ───────── */
  small_hill: {
    1: {
      labor: { t: '去看名单上有没有熟人', r: s => { s.add({ know: 2, will: 2 }); if (s.chance(0.3)) { s.flag('sh_friend'); return '名单上有一个名字你认得。'; } return '名单上没有你认得的人。'; } },
      trade: { t: '把店门关严，货藏起来', r: s => { s.add({ wealth: 2, will: 1 }); return '你把货藏进地窖，门上挂了锁。'; } }
    },
    2: {
      combat: { t: '去街口数他们的人', r: s => { s.add({ fars: 3, know: 1 }); return '你数了：两门炮，一个排。'; } },
      mind: { t: '把听到的日子记下来', r: s => { s.add({ know: 2, will: 2 }); return '你记了日期。后来这张纸成了证据。'; } }
    },
    3: {
      labor: { t: '带人往旧仓库的夹层', r: s => { s.add({ fars: 3, vit: 1 }); return '旧仓库有个夹层，你知道怎么进。'; } },
      combat: { t: '去把塌口的人扒出来', r: s => { s.add({ vit: -3, fame: 3, will: 2 }); if (s.risk(0.2)) { s.add({ vit: -3 }); return '你扒出两个人，第三下被埋了半身。'; } return '你扒出三个人。'; } }
    },
    4: {
      mind: { t: '把伤亡一笔笔记下来', r: s => { s.add({ know: 3, will: 3 }); s.flag('sh_record'); return '你记了三十几户。'; } },
      labor: { t: '带人先修能住的房子', r: s => { s.add({ vit: 2, fame: 2 }); return '你们先修了两间。有屋顶，就有人回来住。'; } }
    }
  }
};


                                          

const NAME_POOL                            =  {
  east:  { family:['陈','李','苏','白','韩','陆','沈','谢'],
           male:['观','砚','澜','渡','临','川'],
           female:['清','照','溪','雪','棠','宁'] },
  west:  { family:['格雷','温特','霍恩','贝尔','斯通','沃德'],
           male:['埃德温','亨利','奥托','莱纳','马库斯','奥斯瓦尔德'],
           female:['艾丽斯','玛格丽特','罗莎琳','海妲','薇拉','诺拉'] },
  south: { family:['维拉蒂','鲁索','孔蒂','萨卢佐','里佐'],
           male:['安东尼奥','莱昂','维托','马泰奥','但丁'],
           female:['露琪亚','伊莎贝拉','贝亚特','卡门','索菲亚'] },
  north: { family:['斯米尔诺夫','卡林诺夫','别列佐夫','伊万诺夫','奥尔洛夫'],
           familyFemale:['斯米尔诺娃','卡林诺娃','别列佐娃','伊万诺娃','奥尔洛娃'],
           male:['伊万','谢尔盖','安德烈','瓦连京','米哈伊尔','弗拉基米尔'],
           female:['娜塔莎','斯维特兰娜','卡佳','叶莲娜','安娜'] },
  sea:   { family:['深蓝','潮汐','汐见'],
           male:['伊斯梅尔','柯林','提尔'],
           female:['莉薇娅','赛拉','阿玛拉'] },
  /* 谢拉格：参考原作人名（恩希欧迪斯/诺希斯/马特洪/魏斯/洛拉/菈塔托丝）
     与喜马拉雅地区（藏/尼泊尔）的常见名；不使用三大家族姓氏。 */
  snow:  { family:['雪岭','白松','冰湖','石崖','风谷','牦岭','鹰崖','云杉','河谷'],
           male:['丹增','洛桑','次仁','格桑','多吉','扎西','普布','阿旺','贡布','米玛','达瓦','滕巴','诺曼','恩佐'],
           female:['卓玛','央金','拉姆','德吉','白玛','曲珍','梅朵','玉珍','桑吉','达娃','洛拉','诺拉'] }
};











const DAILY_BABY           = [
  '你扶着墙站起来，走了两步，摔了，没哭。',
  '母亲把你裹在怀里，火塘里的柴噼啪响。',
  '你学会了叫一个称呼，大人们轮流让你再叫一遍。',
  '你把一只木勺敲得叮当响，敲了一整个下午。',
  '你病了几天，退烧的那天，母亲才吃了第一口饭。',
  '窗外有人在吵架，你听不懂，只觉得声音大。'
];

const DAILY_YOUNG           =  [
  '一起玩的孩子又打了一架，你是围观的那批。',
  '家里今天多了一口吃的，谁也没说是哪来的。',
  '你蹲在墙根看一队源石虫搬家，看了一下午。',
  '大人们压低声音说话，你一靠近他们就不说了。',
  '你在废纸上学会了写自己的名字。',
  '你捡到一枚生锈的硬币，藏在了枕头底下。',
  '隔壁的姐姐教你用草编了一只羽兽，你第二天就拆了。',
  '你第一次看见源石——大人说是"石头里的火"，你看不出火在哪。'
];

const DAILY_ADULT           =  [
  '这一年没什么值得写的，日子就这么过去了。',
  '手上的活没停，账本上的数字也没动。',
  '认识的人里又走了一个，你没去送。',
  '你把攒下的钱数了两遍，还是不够。',
  '有人问你以后打算怎么办，你说再看看。',
  '你去理了发，理发师问你要不要修一修，你说不用。',
  '你把坏掉的东西修了修，又能用一年。',
  '菜价涨了，你改吃便宜的那一种。',
  '下了一整个月的雨，屋子里的木头都发了霉。',
  '你收到一封不认识的地址寄来的信，拆开是空的。'
];

const DAILY_OLD           =  [
  '膝盖比去年更不听使唤了。',
  '年轻人讲的事你已经听不懂，也不打算问。',
  '你把旧东西翻出来看了一遍，又收回去。',
  '你开始记不清上个月做过什么。',
  '你在门口坐了一下午，什么也没等。',
  '医生说少喝点酒，你说好，然后没做到。'
];

const DAILY_WORLD           =  [
  '听说北边又起了天灾，路上多了一批逃难的人。',
  '一支车队从这儿过，发了几张传单，没人当真。',
  '又有一支勘探队没回来，报纸只登了一小块。',
  '有传闻说某位大人物死了，第二天又说没死。',
  '今年收成不好，官仓放了一回粮，排了三天队。'
];

const WANDERERS           =  ['菲林','鲁珀','佩洛','沃尔珀','卡特斯','札拉克','萨卡兹','黎博利','丰蹄','斐迪亚'];


/* 按聚落分的日常句：城里、镇上、荒地各说各的 */
const SETTLEMENT_DAILY                           = {
  mobile: [
    '城里在传，说这座城今年要往南挪一段，避一避天灾。',
    '街上贴了新的告示，围了一圈人，你挤进去看了两眼。',
    '城外的路又断了，商队绕道，什么都在涨价。',
    '城门口多了两道岗，进出都要报名字。',
    '交易所的源石价格又动了，做这行的人脸色都不太好。'
  ],
  town: [
    '街上贴了新的告示，围了一圈人，你挤进去看了两眼。',
    '城外的路又断了，商队绕道，什么都在涨价。',
    '城门口多了两道岗，进出都要报名字。',
    '今年收成不好，官仓放了一回粮，排了三天队。'
  ],
  wild: [
    '风把沙压成一道一道的纹，早上起来要先把帐篷口清出来。',
    '夜里冷得厉害，火只够烧到后半夜。',
    '路上遇见一队人，彼此都没问名字，各走各的。'
  ]
};

/* 乌萨斯各地区自己的日常句 */

const WORLD_EGGS                                           = [
  { y: 1100, t: '有人在酒桌上说，哥伦比亚把一座园子送上了天，说得跟真的一样。' },
  { y: 1101, c: ['谢拉格'], t: '山里的人说，他们的祖辈都没见过耶拉冈德显灵的奇迹。' },
  { y: 1101, c: ['玻利瓦尔', '哥伦比亚'], t: '车站里全是往北走的人，票早卖完了。' },
  { y: 1101, c: ['乌萨斯'], t: '有人在传远北那边封了路，说得含糊，问的人也就没再问。' },
  { y: 1101, c: ['乌萨斯'], t: '酒馆里有人提起雷尔金，说那名字未必是真名，谁站在那个位置谁就叫这个。' },
  { y: 1102, c: ['炎'], t: '茶馆里在说百灶的百珍宴，说菜比人还多。' },
  { y: 1102, c: ['乌萨斯'], t: '有人在说泽尔格勒换了天，也有人说只是换了个说法。' },
  { y: 1102, t: '街上有人议论，说拉特兰那边的人做了同一个梦。' },
  { y: 1102, c: ['乌萨斯'], t: '报上开始用「新乌萨斯」这个词，念起来有点绕。' }
];

const SEASONS = ['春', '夏', '秋', '冬'];

/* 乌萨斯境内的移动城市：会自己挪开，天灾撞上的概率低得多 */
/* 季节专属日常句：按气候分，寒带才写雪 */
const SEASON_DAILY_COLD                           = {
  0: ['开春了，路边的雪化成一摊一摊的黑水。', '种子涨价了，说是去年的收成不好。'],
  1: ['夏天短，人们把能做的事都挤在这几个月。', '午后的雷雨来得快，去得也快。'],
  2: ['入秋，粮价开始动了，买的人都在观望。', '风里已经有凉意，晚上要盖两层。'],
  3: ['冬天从北边压下来，天黑得越来越早。', '炉子烧了一整夜，早上的水缸还是结了一层。', '冬天很长，你把脸贴在窗上，看霜花一点点化开。']
};

const SEASON_DAILY_WARM                           = {
  0: ['春天来得早，街上的花先开了。', '雨季还没到，天干得人嘴唇裂。'],
  1: ['夏天很闷，午后的石墙晒得发烫。', '晚风从海上过来，带着咸味。'],
  2: ['秋天是最好的季节，不冷也不热。', '果子熟了，集市上多了好几摊。'],
  3: ['冬天不太冷，只是雨多。', '早晚要加件外套，中午又用不上。']
};

const SEASON_DAILY_HOT                           = {
  0: ['春天短得像没有，风里已经有热意。', '沙尘落了三天，窗台上积了一层。'],
  1: ['正午没人出门，街上空得像个空城。', '井水打上来是温的。', '日头毒得能把水囊晒裂。'],
  2: ['晚上终于凉快下来，人们把铺盖搬到屋顶。', '风开始转向，商人说该准备过冬了。'],
  3: ['冬天夜里冷得厉害，白天又晒。', '柴比粮贵，水比柴贵。']
};

const SEASON_DAILY                                           = {
  cold: SEASON_DAILY_COLD,
  temperate: SEASON_DAILY_COLD,
  warm: SEASON_DAILY_WARM,
  ocean: SEASON_DAILY_WARM,
  hot: SEASON_DAILY_HOT
};


/* 某个国家在某一年还存在哪些地方。country 可省略（兼容旧的 placesAt(year) 调用，默认乌萨斯）。 */
function migrationPlacesAt(country        , year        )           {
  const pack = getPack(country);
  if (pack?.geography?.migrationPlaces) return pack.geography.migrationPlaces();
  return placesAt(country, year);
}

function placesAt(countryOrYear                 , maybeYear         )           {
  const country = typeof countryOrYear === 'string' ? countryOrYear : '乌萨斯';
  const year = typeof countryOrYear === 'number' ? countryOrYear : (maybeYear ?? 1103);
  const pack = getPack(country);
  if (pack?.geography?.placesAt) return pack.geography.placesAt(year);
  if (country === '乌萨斯') {
    return URSUS_DISTRICTS.filter(d => {
      if (d === '新城') return year >= 1097;
      if (d === '切尔诺伯格') return year <= 1096;
      if (d === '泽尔格勒') return year >= 1101 && year <= 1102;
      return true;
    });
  }
  if (country === '谢拉格') return [...KJ_ALL_PLACES];
  const c = COUNTRIES[country]       ;
  if (c && Array.isArray(c.places) && c.places.length) return [...c.places];
  return ['乡下', '无名村庄', '无名小镇', '某座移动城市'];
}


/** 按城市标签给的日常句：同一句「今天」在不同类城市里长得不一样 */

const TAG_DAILY                           = {
  trade: [
    '货场那边在装车，木板被压得吱呀响。',
    '账房换了人，规矩也换了。',
    '商队今天进城的比出城的多。'
  ],
  industry: [
    '厂区的汽笛响过三遍，天才亮。',
    '烟囱一天没停，窗台上落了一层灰。',
    '夜班的人接班时，脸上还带着机器的油。'
  ],
  military: [
    '城防在换防，街口一下子站满了人。',
    '号声一天响三次，从不误点。',
    '征兵告示又换了一张，条件比上次低。'
  ],
  court: [
    '官署门口排了人，队伍一直排到街角。',
    '今天的告示换了两回，第二回把第一回贴住了。',
    '有人在茶馆里说上面的事，声音压得很低。'
  ],
  noble: [
    '宅邸门口的车停了一排，来的人都低着头。',
    '夜里有宴会，隔着两条街都能听见乐声。',
    '仆人一早出门采买，买的东西比平日多。'
  ],
  farm: [
    '地里的活按节气走，今天该收或者该种。',
    '村口的水渠又堵了，几个人去掏。',
    '有人把新打的粮摊在院子里晒。'
  ],
  frontier: [
    '风从旷野上刮过来，一整天没停。',
    '路上没什么人，只有远处的灯。',
    '巡边的人回来得比平时晚。'
  ]
};



                                                



/* 统一迁移事件：国内随机两个目的地 + 留在原地 + 可选跨国。
   所有国家复用同一套文本/选项生成，避免乌萨斯和维多利亚各写一份。 */
                                  
                  
                
                                         
                
               
                  
                   
 

function settlementForPlace(country        , place        )                             {
  if (place === '某座移动城市' || place.endsWith('·某座移动城市')) return 'mobile';
  if (country === '乌萨斯') {
    if (place === '圣骏堡' || place === '切尔诺伯格') return 'mobile';
    if (['苔原', '远北矿区', '乌卡边境', '乡下', '无名村庄'].includes(place)) return 'wild';
    return 'town';
  }
  if (country === '维多利亚') {
    if (['乡下', '无名村庄'].includes(place)) return 'wild';
    return 'town';
  }
  if (country === '谢拉格') return KJ_PLACE_SETTLEMENT[place] || 'wild';
  return 'town';
}

function stableIndex(seed        )         {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function makeMigrationEvent(opts   
             
                  
               
                            
                           
                              
                          
                                  
                         
                   
                                        
                         
 )           {
  return {
    id: opts.id,
    w: 6,
    once: false,
    cond: s => s.country === opts.country &&
      s.age >= (opts.age ?? 18) &&
      !(opts.excludeCareers ?? ['军人', '内卫']).includes(s.career) &&
      s.year - (s.lastMoveYear || 0) >= (opts.cooldownYears ?? 3) &&
      s.year >= (opts.minYear ?? 0),
    text: s => s.place
      ? `你在${s.place}住了很久。有人劝你换个地方：这里还能待，但看得见的活越来越少。`
      : `你在${opts.country}境内漂着，还没找到能待下去的地方。`,
    choices: s => {
      const all = (opts.destinations ?? migrationPlacesAt(opts.country, s.year))
        .filter(d => d !== s.place && !(opts.excludeAfter && opts.excludeAfter[d] && s.year >= opts.excludeAfter[d]));
      const pool = all.length ? all : [opts.placeFallback ?? '乡下'];
      const picked           = [];
      /* 可选的优先目的地（例如维多利亚的塔拉城市） */
      for (const d of (opts.priorityDestinations ?? [])) {
        if (pool.includes(d) && picked.length === 0) picked.push(d);
      }
      for (let i = 0; i < 2 && pool.length && picked.length < 2; i++) {
        const candidates = pool.filter(x => !picked.includes(x));
        if (!candidates.length) break;
        const idx = stableIndex(s.seed + '|' + opts.id + '|' + s.year + '|' + s.month + '|' + s.place + '|' + i);
        const take = candidates[idx % candidates.length];
        picked.push(take);
      }
      const out = [
        { t: '留在原地，哪儿也不去', r: (st       ) => { st.add({ will: 2 }); return '你留下了。第二年，劝你的那个人走了。'; } },
        ...picked.map((p, i) => ({
          t: '搬到' + p,
          r: (st       ) => {
            st.district = '';
            st.place = p;
            st.settlement = settlementForPlace(opts.country, p);
            st.lastMoveYear = st.year;
            st.flag('moved');
            st.add({ wealth: -2, will: 2, [i === 0 ? 'fars' : 'know']: 1 });
            return '你搬到了' + p + '。新地方的规矩要重新学一遍。';
          }
        }))
      ];
      const abroads = opts.abroads ?? (opts.abroad ? [opts.abroad] : []);
      const BOUND = ['军人','文官','议员','骑士','铳骑','卫士','藩士','镖师','王庭侍从','公证人','修士'];
      for (const ab of abroads) {
        out.push({
          t: '干脆出国，去' + ab.label,
          r: (st       ) => {
            const oldCareer = st.career;
            st.country = ab.country;
            st.district = '';
            st.place = ab.place;
            st.settlement = ab.settlement;
            st.lastMoveYear = st.year;
            st.flag('moved');
            if (oldCareer && BOUND.includes(oldCareer)) {
              st.leaveCareer();
              st.setCareer(oldCareer === '军人' || oldCareer === '骑士' ? '佣兵' : '流民', 0);
              st.logYear('你离开了原来的国家，' + oldCareer + '的身份不再作数。', 'milestone');
            } else if (oldCareer) {
              st.careerCountry = ab.country;
            }
            st.add({ wealth: -3, will: 3, fame: -1 });
            return (ab.transit ? ab.transit + ' ' : '') + ab.text;
          }
        });
      }
      return out;
    }
  };
}


                                              

const TIMELINE_RAW                  = [
  /* 11 世纪初：只补可查证、且对模拟世界有意义的节点；个人轶事标记 personal，不播报。 */
  { y:1007, t:'索雷城建立。', alt:'玻利瓦尔那边，有座城立起来了。', c:['玻利瓦尔'], scope:'regional' },
  { y:1011, t:'拉特兰与伊比利亚合资修建可移动大型综合设施「安布罗修修道院」。', alt:'拉特兰和伊比利亚合建了一座移动修道院。', c:['拉特兰','伊比利亚'], scope:'global' },
  { y:1011, m:6, t:'维多利亚议会通过《义务法案》，对开拓区征收重税。', alt:'维多利亚的议会给边地加了一笔税。', c:['维多利亚','哥伦比亚'], scope:'regional' },
  { y:1016, t:'维多利亚税务特使在开拓区遇袭，边境领公爵提伯特镇压开拓军，哥伦比亚独立战争爆发。', alt:'维多利亚的边地打起来了，商队说那边已经不听伦蒂尼姆的命令了。', c:['维多利亚','哥伦比亚'], scope:'global' },
  { y:1017, t:'哥伦比亚在高卢支持下脱离维多利亚统治。', alt:'哥伦比亚宣布独立。', c:['维多利亚','哥伦比亚'], scope:'global' },
  { y:1020, t:'维多利亚的高多汀公爵资助高卢探险家皮埃尔·勒罗伊，在萨尔贡发现「塔尔萨萨古镇」。', alt:'有个维多利亚贵族出钱，让人在萨尔贡找到了一座旧城。', c:['维多利亚','萨尔贡'], scope:'regional' },
  { y:1021, t:'特里蒙大学创立。', alt:'哥伦比亚办了一所大学。', c:['哥伦比亚'], scope:'global' },
  { y:1026, t:'哥伦比亚独立战争老兵「桥夹」克里夫创立黑钢。', alt:'有一家叫黑钢的佣兵公司正式开业。', c:['哥伦比亚'], scope:'global' },
  { y:1029, m:8, t:'高卢向莱塔尼亚宣战，高卢-莱塔尼亚战争爆发。', alt:'高卢和莱塔尼亚打起来了。', c:['高卢','莱塔尼亚'], scope:'global' },
  { y:1030, m:6, t:'维多利亚与乌萨斯加入战局，高卢-莱塔尼亚战争扩大为四国战争。', alt:'维多利亚和乌萨斯也卷进了高卢那边的仗。', c:['高卢','莱塔尼亚','维多利亚','乌萨斯'], scope:'global' },
  { y:1031, m:10, t:'四皇会战，高卢皇帝科西嘉一世殒命，林贡斯陷落，高卢败亡。', alt:'高卢的皇帝死在一场大会战里，高卢从此成为历史。', c:['高卢','莱塔尼亚','维多利亚','乌萨斯'], scope:'global' },
  { y:1041, t:'米诺斯城邦科林尼亚解放，米诺斯实现事实上的独立。', alt:'米诺斯人把萨尔贡的军队赶出去了。', c:['米诺斯','萨尔贡'], scope:'global' },
  { y:1042, t:'拉特兰之外发掘出一尊古代拉特兰圣徒像与石铳，圣徒像后被劫走。', alt:'有人在拉特兰外头挖出一尊圣徒像，却因不明原因丢失。', c:['拉特兰'], scope:'global' },
  { y:1046, t:'维多利亚学者威尔逊·杰森提出完整的现代矿石病诊断方法。', alt:'维多利亚的学者把矿石病的诊断方法写全了。', c:['维多利亚'], scope:'regional' },
  { y:1048, t:'赫尔昏佐伦通过辛嘉斯政府和外派大军引发玻利瓦尔内战。', alt:'玻利瓦尔打起了内战，背后有莱塔尼亚的人。', c:['玻利瓦尔','莱塔尼亚'], scope:'global' },
  { y:1050, t:'玻利瓦尔爆发自治运动，武装组织「真正的玻利瓦尔人解放运动」合流成型。', alt:'玻利瓦尔那边，本地人开始自己拉队伍。', c:['玻利瓦尔'], scope:'regional' },
  /* 1051–1056：PRTS 泰拉年表早于原 1058 起点、可查证的条目 */
  { y:1051, t:'拉特兰的帕特里奇昂接到任务，把患矿石病的吉雅·洛佩兹逐出拉特兰城。', alt:'拉特兰把一名患病的女人赶出了城。', c:['拉特兰'] },
  { y:1054, t:'炎国太师以「天下一白」进献真龙，劝他推行教育改革。', alt:'炎国的宫里在谈改革。', c:['炎'] },
  { y:1055, t:'百灶学宫制度改革，办学宗旨从为官署输送人才改为普及教育，开始扩招。', alt:'炎国的一所学宫开始向更多人开门。', c:['炎'] },
  { y:1056, t:'哥伦比亚颁布《联邦战争准备法》，国防部把大部分军权交给总统。', alt:'哥伦比亚的军队换了一个听命的人。', c:['哥伦比亚'] },
  { y:1058, t:'哥伦比亚国防部提出「提前遏制」战略，把手伸向萨尔贡与玻利瓦尔。', alt:'哥伦比亚在西南边境加派了人。', c:['哥伦比亚'] },
  { y:1058, t:'哥伦比亚南部的巴伦矿场废弃，井下的人一夜之间没了去处。', alt:'哥伦比亚的一座矿关了，矿区的人散了。', c:['哥伦比亚'] },
  { y:1058, t:'叙拉古学者阿德里安娜提出假说：天灾、源石工业与矿石病，是一个环。', alt:'有学者说，矿石病和源石工业是一回事的两面。', c:['叙拉古'] },
  { y:1059, t:'《在永夜里燃烧的晨星》发布会上，玛丽安娜·布莱克宣告息影。', alt:'哥伦比亚一位很有名的演员说不演了。', c:['哥伦比亚'] },
  { y:1060, t:'哥伦比亚的科考队进入萨米，与南方的部族谈成了合作。', alt:'萨米那边来了外国的科考队。', c:['哥伦比亚','萨米'] },
  { y:1061, t:'谢拉格的贵族内部出现了求变的声音，声音不大，但没有停。', alt:'谢拉格的山里，有人开始提改规矩。', c:['谢拉格'] },
  { y:1061, t:'塔露拉的父亲爱德华·雅特利亚斯带着诸王长眠之所的钥匙出逃，辗转到了龙门。', alt:'维多利亚有个贵族带着东西跑了。', c:['炎','维多利亚'] },
  { y:1062, t:'乌萨斯和卡西米尔打了近百年的仗，总算停了。边境上多了一批没回去的人。', c:['乌萨斯','卡西米尔'],
    alt:'乌萨斯和卡西米尔打了近百年的仗，总算停了。' },
  { y:1062, t:'宫里出了事。太子提着刀上了殿，老真龙当夜驾崩，坐上皇位的是他弟弟。太师顶了罪名，被处死。', c:['炎'],
    alt:'炎国的宫里出了事：老皇帝死了，新皇帝登基，太师被处死。' },
  { y:1065, t:'银灰家的老爷子从维多利亚回来了，带回了工厂、账本和一堆图纸。老贵族们很不高兴。', alt:'谢拉格有个老贵族从维多利亚回来了，带回了工厂和账本。', c:['谢拉格'] },
  { y:1065, t:'尚蜀遭了天灾，十八峰少了一峰。有人说是被一位醉着的仙人用酒盏挡下来的，也有人说那就是个醉汉。', alt:'炎国的尚蜀遭了天灾，山少了一峰。', c:['炎'] },
  { y:1066, t:'维多利亚人把军舰开到天灾云下面轰了一炮，说是为了测数据。学界吵了整年。', alt:'维多利亚人朝着一团天灾轰了一炮，说是为了测数据。', c:['维多利亚','哥伦比亚','莱塔尼亚'] },
  { y:1068, t:'莱塔尼亚的选帝侯来攻卡兹戴尔，结果整座城开进了源石风暴里，追兵不敢跟。', alt:'莱塔尼亚的选帝侯攻打卡兹戴尔，没打下来。', c:['卡兹戴尔','莱塔尼亚'] },
  { y:1069, t:'拉特兰开始往各国派「万国信使」。他们说这是和平。', alt:'拉特兰开始往各国派「万国信使」。', c:['拉特兰'] },
  { y:1070, t:'切尔诺伯格城外挖出了一口石棺，用整列火车拉进了城。请来的科学家名单很长，后来短了。', alt:'乌萨斯挖出了一口石棺，用整列火车拉进了城。', c:['乌萨斯'] },
  { y:1071, t:'雷姆必拓的矿业联合说，从今往后自己是一个政治实体了。', c:['雷姆必拓'],
    alt:'雷姆必拓的矿区宣布自己说了算，源石的价钱跟着晃了一下。' },
  { y:1072, m:6, t:'维多利亚革命。国王阿利斯泰尔被处决，阿斯兰王室出逃，议会当家。', c:['维多利亚'],
    alt:'维多利亚的国王被吊死了。王室跑了，议会当家。' },
  { y:1072, t:'血峰战役。乌萨斯往东打，输得莫名其妙，地也丢了，皇帝一年后郁郁而死。', c:['乌萨斯','东'],
    alt:'乌萨斯往东打了一场大仗，输得很惨。' },
  { y:1073, t:'先皇死了，新皇七岁。乌萨斯对外扩张的脚步，就这么停了。', alt:'乌萨斯换了个小皇帝，那年他七岁。', c:['乌萨斯'] },
  { y:1074, m:12, t:'冬季，第六集团军发兵占领格里高利省，处死省议会；随后以第六集团军为首的数个集团军围攻圣骏堡。年末，第五集团军发起反击，「大叛乱」爆发。', c:['乌萨斯'], scope:'global',
    alt:'乌萨斯的军队自己打起来了，打了三年。' },
  { y:1075, m:3, t:'春季，乌萨斯第二、第七集团军从卡西米尔前线回援圣骏堡，战火蔓延乌萨斯全境。', alt:'乌萨斯北边的仗打大了，两支集团军从卡西米尔往回赶。', c:['乌萨斯'], scope:'global' },
  { y:1076, m:12, t:'冬季，大叛乱平定。第六、第八集团军被裁撤，九支集团军只剩七支。', alt:'乌萨斯的集团军从九支裁到七支。', c:['乌萨斯'], scope:'global' },
  { y:1077, m:9, t:'九月，选帝侯联军攻向首都。两个女人击败了巫王，现在高塔上坐着的是双子女皇。', c:['莱塔尼亚'],
    alt:'莱塔尼亚的巫王死了。现在掌权的是双子女皇。' },
  { y:1077, m:3, t:'石棺事件。研究所的人一夜之间没了大半，活下来的几个改了名字。', alt:'乌萨斯的研究所出了事，人没了一大半，没人说得清。', c:['乌萨斯'] },
  { y:1080, t:'东国南边的政权换了章程，说是要按官厅办事，不再走院部那一套。', alt:'东国换了章程，说是要按官厅办事。', c:['东'] },
  { y:1082, t:'银灰家的夫妇死在列车事故里。十四岁的恩希欧迪斯接下家族，家产被分了个干净。', alt:'谢拉格银灰家的夫妇出了列车事故，两口子都死了。', c:['谢拉格'] },
  { y:1083, t:'特里蒙理工的两个博士毕业就开了间实验室，叫莱茵生命。招牌是新的，钱也是新的。', c:['哥伦比亚'],
    alt:'哥伦比亚有两个人开了间实验室，叫莱茵生命。听说来头不小。' },
  { y:1084, t:'荒地底下挖出一艘船，比移动城市还大。有人说那是前文明的遗产，也有人说那是棺材。', c:['雷姆必拓'],
    alt:'雷姆必拓的荒地底下挖出一艘船，比城还大。' },
  { y:1086, t:'卡兹戴尔打起来了：特雷西斯接管了城，巴别塔带着人和平出城，随后两边各立门户。', c:['卡兹戴尔'],
    alt:'卡兹戴尔又内战了。' },
  { y:1089, t:'那艘挖出来的舰船修好了，五月开始正式使用。有人说，船上的人都归一个叫巴别塔的组织管。', alt:'雷姆必拓挖出来的那艘舰船，据说修好能开了。', c:['雷姆必拓','卡兹戴尔'] },
  { y:1090, t:'恩希欧迪斯从维多利亚回来，办起了喀兰贸易。山口开了，谢拉格开始跟外头做生意。', alt:'谢拉格的山口开了，开始跟外面做生意。', c:['谢拉格'] },
  { y:1090, t:'夏天，那艘船上醒了一个人。没人知道他睡了多久，也没人敢问。', alt:'雷姆必拓那艘大船上，据说醒了一个人。', c:['雷姆必拓','卡兹戴尔'] },
  { y:1091, t:'巴别塔和军事委员会从摩擦变成了战争。冬天开始，战线拉长了。', alt:'卡兹戴尔的两派从摩擦变成了战争。', c:['卡兹戴尔'] },
  { y:1091, t:'临光家的长女拿了第二十二届特锦赛冠军，随后以「矿石病」为由离开了卡西米尔。', alt:'卡西米尔的特锦赛，冠军是临光家的长女，之后她走了。', c:['卡西米尔'] },
  { y:1092, t:'哥伦比亚的得克萨斯家反了，当家的被自己的女儿杀了，一把火烧了宅子。', c:['叙拉古','哥伦比亚'],
    alt:'叙拉古有个家族在哥伦比亚断了根，据说是自己人动的手。' },
  { y:1093, t:'一个说唱歌手在龙门开了家物流公司，叫企鹅物流。所有人都以为他在开玩笑。', c:['炎'],
    alt:'龙门开了家物流公司，老板是个说唱歌手。' },
  { y:1093, t:'乌萨斯的感染者凑钱租了屋子，互相买药、互相看着别死。没有人给它起名字，后来的人管它叫整合运动的前身。', alt:'乌萨斯那边，感染者开始自己抱团。', c:['乌萨斯'] },
  { y:1094, m:12, t:'塔露拉身边的阿丽娜死了。同一年，塔露拉开始听见一个不是自己的声音。', alt:'乌萨斯的整合运动里，有人开始不对劲。', c:['乌萨斯'] },
  { y:1094, m:9, t:'卡兹戴尔的军事委员会进了伦蒂尼姆，说是来调停。半年后，城防归了他们。', c:['维多利亚'],
    alt:'卡兹戴尔的军队进了维多利亚的首都，说是来调停。' },
  { y:1094, t:'这一届特锦赛，冠军是个感染者。从明年起，感染者可以参赛，也可以封骑士了。', alt:'卡西米尔的冠军是个感染者。往后感染者也能参赛了。', c:['卡西米尔'] },
  { y:1094, m:6, t:'夏天，卡兹戴尔城被围，特蕾西娅遇刺。之后，一个叫罗德岛的公司挂出了招牌。', c:['卡兹戴尔'],
    alt:'卡兹戴尔的特蕾西娅死了。之后有一家叫罗德岛的公司冒了出来。' },
  { y:1095, t:'萨米的雪祀说，终末之日已经来了。哥伦比亚和维多利亚一个字也没回。', c:['萨米','哥伦比亚','维多利亚'],
    alt:'萨米有个雪祀在喊世界要完了，没人理他。' },
  { y:1095, t:'莱茵生命出了事：防卫科的塞雷娅走了，带着一个孩子去了罗德岛。', alt:'哥伦比亚的莱茵生命出了事：防卫科的塞雷娅走了。', c:['哥伦比亚'] },  { y:1096, m:12, t:'十二月，切尔诺伯格出事了。整合运动进了城，广播只说「局势可控」，然后连广播也停了。', c:['乌萨斯'],
    alt:'切尔诺伯格出了事。各国的报纸连登了半个月，然后就再不提了。' },
  { y:1097, t:'旧切城那边在修新城，说是给活下来的人住。军队也跟着驻进去了。', alt:'乌萨斯在旧切城那边修新城，驻了军。', c:['乌萨斯'] },
  { y:1097, m:9, t:'秋天，小丘郡出了事：驻军往塔拉人的街区开了炮。官方的说法是「演习事故」。', c:['维多利亚'],
    alt:'维多利亚的小丘郡出了事，官方的说法是演习事故。' },
  { y:1097, t:'这一届特锦赛，耀骑士回来了，拿了冠军。骑士协会专门发声明说她不是感染者。', alt:'卡西米尔的耀骑士回来了，拿了冠军。', c:['卡西米尔'] },
  { y:1097, t:'冬天的雪山大典上出了乱子。之后山口彻底开了，圣女和喀兰贸易说了算。', alt:'谢拉格的雪山大典上出了乱子，之后山口彻底开了。', c:['谢拉格'] },
  { y:1097, t:'切城之后，整合运动崩了。塔露拉被俘，九带着还愿意走的人离队，仍打着整合运动的名号。', alt:'乌萨斯的整合运动散了，残部往南去了。', c:['乌萨斯'] },
  { y:1097, m:9, t:'伦蒂尼姆市长被卡兹戴尔军事委员会暗杀。议会向军委会投降，特雷西斯控制了整座城。', c:['维多利亚'],
    alt:'伦蒂尼姆的市长被暗杀了。城里的议会投了降。' },
  { y:1098, m:7, t:'七月，有人进了诸王长眠之所，把国剑「诸王之息」带了出来。底下还站着最后一个蒸汽骑士。', c:['维多利亚'],
    alt:'维多利亚那边有人进了一座古墓，带出了国剑。' },
  { y:1098, m:8, t:'八月，诺伯特区和伦蒂尼姆主城区断开。广播说这是临时措施。', c:['维多利亚'],
    alt:'伦蒂尼姆有一片城区和主城断开了。' },
  { y:1098, m:9, t:'九月，银石崖一战：开斯特的旗舰被击毁，典范军在前线举起了国剑。', c:['维多利亚'],
    alt:'维多利亚的联军在银石崖打了一仗。' },
  { y:1098, m:10, t:'十月二日，圣王会西部大堂前的决战结束：食腐者之王死在阵中，最后的蒸汽骑士也牺牲了。', c:['维多利亚'],
    alt:'伦蒂尼姆的仗打完了。' },
  { y:1098, m:12, t:'十二月八日，伦蒂尼姆临时公共卫生行政官梅杰去世，死于矿石病急性发作。同一天，哥伦比亚赤心医疗的埃利西奥抵达伦蒂尼姆。', c:['维多利亚'],
    alt:'维多利亚的临时公共卫生官死了。' },
  { y:1098, m:12, t:'十二月十五日，议会通缉「铣痕」。城里的药越来越紧，感染者人数还在涨。', c:['维多利亚'],
    alt:'维多利亚的新议会开始抓人。' },
  { y:1098, m:12, t:'十二月二十二日，亚历山德莉娜议长在晚饭后发表演说，承诺典范军及其番号永久保留，并宣布将废除君主制；演说被公爵势力打断，王冠随后失窃。', c:['维多利亚'],
    alt:'维多利亚的议长宣布要废掉君主制。' },
  { y:1098, m:12, t:'十二月二十四日，被指偷走王冠的黛安被议会抓到；二十六日，议会判她死刑。格拉斯哥帮回到了诺伯特区。', c:['维多利亚'],
    alt:'维多利亚的王冠案判了死刑。' },
  { y:1098, m:12, t:'十二月，西涅塞德大堂的演说：维多利亚将废除君主制。', c:['维多利亚'],
    alt:'维多利亚说不设国王了。' },
  { y:1098, m:8, t:'八月，温德米尔公爵在前线被萨卡兹王庭斩首。她女儿接手了公爵领，也接手了那支没了主帅的军队。', alt:'维多利亚那边，温德米尔公爵战死了。', c:['维多利亚'] },
  { y:1098, m:10, t:'萨卡兹大撤军。队伍用骸骨运走伤员、老人和孩子，往西去了。', alt:'伦蒂尼姆的萨卡兹撤了。', c:['维多利亚'] },
  { y:1098, m:11, t:'守灵夜之后，纳斯尔纱的消息传出来：爱布拉娜带着死去的人离开了，再没有回来；拉芙希妮被守灵人和市民推举为新的领袖。', alt:'塔拉那边红龙当家了。', c:['维多利亚'] },
  { y:1098, m:8, t:'九带人进了伦蒂尼姆，收的不只是感染者。口号换了：受压迫的不只是感染者。同一年，他们劫走了罗德岛手里的塔露拉。', alt:'整合运动的残部在维多利亚活动，口号换了。', c:['维多利亚','乌萨斯'] },
  { y:1098, m:9, t:'九月，威灵顿公爵借着这场战争宣布塔拉独立。别的公爵最后也认了。', alt:'塔拉宣布独立了。维多利亚的公爵们最后也认了。', c:['维多利亚'] },
  { y:1098, t:'年末，盐风城出了事：海里的东西上了岸。审判庭把罗德岛的人带走了。', alt:'伊比利亚的盐风城出了事，海里的东西上岸了。', c:['伊比利亚'] },
  { y:1098, t:'公爵们的军队把伦蒂尼姆围住。城里粮食先涨后断，街上开始按口音打人。', alt:'维多利亚打起来了，首都被人围着。', c:['维多利亚'] },
  { y:1099, t:'伦蒂尼姆开始清理废墟。新议会把办公地设在西涅塞德大堂，感染者药物仍然短缺。', c:['维多利亚'],
    alt:'维多利亚的新议会开始办公，城里还在清理废墟。' },
  { y:1099, m:3, t:'三月，拉特兰开了万国峰会。教宗在启示石塔下面讲了很久。', c:['拉特兰'],
    alt:'拉特兰开了万国峰会。教皇在石塔下讲了很久。' },
  { y:1099, m:11, t:'十一月二十一日晚上，特里蒙的天空被划开了一道口子。有人看见什么东西飞了上去。', c:['哥伦比亚'],
    alt:'哥伦比亚有人说，他们把天捅了个洞。报纸上写的是实验事故。' },
  { y:1099, m:10, t:'十月，沃尔西尼出了大事：新城的建设部长被暗杀，接任的人当天就自杀了。', alt:'叙拉古的沃尔西尼出了大事。', c:['叙拉古'] },
  { y:1099, t:'一本叫《大地巡旅》的书年底出版了。厚得像块砖，写书的人走了二十三年。' },
  { y:1099, t:'新议会开始讨论感染者登记；药和名册都还没有真正落地。退伍兵抚恤发了第一批，公爵们的军队仍驻在城外。', c:['维多利亚'],
    alt:'维多利亚的新议会开始做事，城外的军队还没走。' },
  { y:1100, t:'谢拉格的耶拉冈德像落成后，山口商路比往年更忙；维多利亚的商队开始定期走这条线。', c:['维多利亚','谢拉格'],
    alt:'维多利亚的开斯特公爵派人去了谢拉格。' },
  { y:1101, c:['乌萨斯'], t:'乌萨斯在北边新建的城开始接收移民。人们叫它泽尔格勒，说那地方是照着图纸一次盖起来的。',
    alt:'乌萨斯北边新起了一座城，开始收人。' },
  { y:1101, t:'多索雷斯乱了。哥伦比亚的舰队开到边境，近百万人往北走。', c:['玻利瓦尔','哥伦比亚'],
    alt:'玻利瓦尔乱了，听说有上百万人正在往北走。' },
  { y:1101, t:'夏天，拉特兰出了怪事：全城的人做了同一个梦。醒来之后，城外的萨科塔全堕天了。', alt:'拉特兰出了怪事：全城的人做了同一个梦。', c:['拉特兰'] },
  { y:1101, m:7, t:'七月，远北矿区戒严。矿脉枯了，消息封得很死，连车都进不去。', alt:'乌萨斯的远北矿区戒严了，进不去车。', c:['乌萨斯'] },
  { y:1101, m:10, t:'十月，远北的矿工往圣骏堡走，带头的叫雷尔金。路上有几个村子被烧了，没人说是谁点的火。', alt:'乌萨斯的矿工成群往圣骏堡走，带头的叫什么没人说得清。', c:['乌萨斯','卡西米尔'] },
  { y:1101, m:12, t:'十二月八日，谢拉格下了有史以来第一场天灾。火车站没了。', alt:'谢拉格下了有史以来第一场天灾。', c:['谢拉格'] },
  { y:1101, m:12, t:'第五集团军驻地的东部矿场枯竭，一滴源石也榨不出来，这条消息很快就传开了。', alt:'乌萨斯的源石矿挖空了，消息传播很迅速。', c:['乌萨斯'] },
  { y:1101, m:12, t:'十二月二十四日，圣骏堡举行冬季舞会。萨列夫格勒区的学生举牌抗议，与军警起了冲突；皇帝费奥多尔在混乱中失踪，被当作暴动者一同送进卡托加区。', alt:'圣骏堡的冬季舞会上出了乱子，皇帝不见了。', c:['乌萨斯'] },
  { y:1102, m:1, t:'卡托加事件：学生推倒伊戈尔大帝的雕像砸开城墙，冲出封锁区。', alt:'乌萨斯闹了学生革命。', c:['乌萨斯'] },
  { y:1102, m:1, t:'卡托加事件的听证会在圣骏堡召开；学生联合大会借机袭击监狱，救出被关押的同伴。', alt:'圣骏堡那边因为学生暴动开起了听证会。', c:['乌萨斯'] },
  { y:1102, m:1, t:'一月，泽尔格勒出了事：城被自己的军队轰了一遍。一月二十三日，公民大会通过《冬季资源调配紧急法》，皇帝宣布解散帝国议会。', c:['乌萨斯'],
    alt:'乌萨斯那边打起来了，听说连议会都被解散了。' },
  { y:1102, m:1, t:'图林带着北原矿工进了泽尔格勒，在安置房里与整合运动碰上了头。', alt:'泽尔格勒那边，有两支队伍正在联合。', c:['乌萨斯'] },
  { y:1102, t:'雷姆必拓的通讯全断了。零号公路沿线的城市互相联系不上。', alt:'雷姆必拓的通讯全断了。', c:['雷姆必拓'] },
  { y:1102, m:9, t:'百灶办了百珍宴。太师案翻，岁陵敞开，京城下了一场雪。', c:['炎'],
    alt:'炎国的京城出了大事，具体是什么，传过来的说法都不一样。' },
  { y:1102, m:2, t:'二月，圣骏堡的城门从里面打开了。皇女纳斯塔霞进了琥珀宫，皇帝出逃。帝国的名字还挂着，但已经没有人听它的话了。', c:['乌萨斯'],
    alt:'乌萨斯的首都陷落了。皇帝跑了，皇女进了宫。' },
  { y:1102, m:4, t:'春天，乌萨斯帝国正式解散，改称「新乌萨斯」。感染者第一次被写进法律上的平等条款。', c:['乌萨斯'],
    alt:'乌萨斯帝国没了，改叫「新乌萨斯」。听说那边给感染者平了权。' }
];

/* 按年份、月份排序后再写世界线：数组里原本按来源分组，1098.8 可能排在 1098.12 后面 */
const TIMELINE                  = [...TIMELINE_RAW].sort((a, b) => a.y - b.y || (a.m || 12) - (b.m || 12));
/* 没写月份的年度事件按 12 月处理：否则补记日志时会排在 7 月/9 月前面，显示成「12 月、7 月、9 月」倒序。 */



                                                 

const ALL_ROLES              = ['civilian', 'soldier', 'student', 'noble', 'infected', 'retired'];
const NON_SOLDIER              = ['civilian', 'student', 'noble', 'infected', 'retired'];

/** 一个玩家当前同时拥有的行动者身份。 */
function actorOf(s       )                 {
  const out = new Set           ();
  if (s.career === '军人' || s.career === '内卫') out.add('soldier');
  else if (s.career === '学生') out.add('student');
  else if (s.estate === '贵族') out.add('noble');
  else out.add('civilian');
  if (s.estate === '贵族') out.add('noble');
  if (s.infected) out.add('infected');
  if (s.has && s.has('retired')) out.add('retired');
  return out;
}

function rolesAllow(roles                         , s       )          {
  if (!roles || !roles.length) return true;
  const has = actorOf(s);
  return roles.some(r => has.has(r));
}


                                            

/* 数值达标就解锁。数值不再是摆设——它们会变成这个人一生的标签。 */
const ACHIEVEMENTS                = [
  { id: 'body',   name: '铁打的人',   desc: '体魄 ≥ 72',            cond: s => s.stats.vit >= 72 },
  { id: 'mind',   name: '过目不忘',   desc: '学识 ≥ 78',            cond: s => s.stats.know >= 78 },
  { id: 'arts',   name: '源石技艺大家', desc: '源石技艺 ≥ 80',      cond: s => s.stats.arts >= 80 },
  { id: 'will',   name: '心硬如铁',   desc: '意志 ≥ 80',            cond: s => s.stats.will >= 80 },
  { id: 'fame',   name: '名声在外',   desc: '声望 ≥ 35',            cond: s => s.stats.fame >= 35 },
  { id: 'rich',   name: '有钱人',     desc: '财富 ≥ 15',            cond: s => s.stats.wealth >= 15 },
  { id: 'tycoon', name: '富甲一方',   desc: '财富 ≥ 28',            cond: s => s.stats.wealth >= 28 },
  { id: 'survive', name: '与病共存',  desc: '感染度 ≥ 80 且仍活着', cond: s => s.infection >= 55 && s.alive },
  { id: 'old',    name: '活得够久',   desc: '活到 56 岁',           cond: s => s.age >= 56 },
  { id: 'master', name: '一技傍身',   desc: '职业走到第三级',       cond: s => s.careerTier >= 2 },
  { id: 'literate', name: '识字',    desc: '学识 ≥ 60',            cond: s => s.stats.know >= 60 },
  { id: 'hardy',  name: '扛得住',    desc: '体魄 ≥ 60',            cond: s => s.stats.vit >= 60 },
  { id: 'anywhere', name: '见过世面', desc: '成年时已不在出生地', cond: s => s.age >= 18 && (s.country !== s.birthCountry || (!!s.place && !!s.district && s.place !== s.district)) },
  { id: 'parent', name: '有后',       desc: '有过孩子',             cond: s => s.has('parent') },
  { id: 'pioneer', name: '开垦者',   desc: '签过拓荒合同',         cond: s => s.has('pioneer') },
  { id: 'rebel',   name: '上过山',   desc: '跟过反抗军或整合运动', cond: s => s.has('rebel') || s.has('reunion') },
  { id: 'hidden', name: '编外之人',   desc: '隐瞒过感染者身份',     cond: s => s.has('hidden_infected') },
  { id: 'camp',   name: '收治区居民', desc: '进过隔离区或收治区',   cond: s => s.has('quarantined') || s.has('camp') }
];


                                     

/* 乌萨斯的集团军。设定取自各章提到的番号与作风：
   第一集团军主战、泽尔格勒；第三集团军负责边境清剿；第四集团军是女大公的地盘；
   第五集团军是皇家派；第六、第八集团军是大叛乱的主力；中央集团军直属皇帝；
   第九兵团是皇帝最后的建制。 */
const ARMIES         = [
  { id: '中央集团军', desc: '皇帝的直属部队，装备最好，也最讲政治。', trait: '精锐' },
  { id: '第一集团军', desc: '主战派的地盘，热衷新式武器，驻北境矿区与苔原一线。', trait: '主战' },
  { id: '第二集团军', desc: '老贵族的部队，讲究血统与资历。', trait: '守旧' },
  { id: '第三集团军', desc: '负责边境与清剿，最常和感染者打交道。', trait: '清剿' },
  { id: '第四集团军', desc: '女大公叶莉莎的人，掌握远北的矿区。', trait: '封矿' },
  { id: '第五集团军', desc: '皇家派，皇帝走到哪他们守到哪。', trait: '勤王' },
  { id: '第六集团军', desc: '大叛乱的主力，名声最坏，也最能打。叛乱平定后被裁撤。', trait: '叛乱', until: 1076 },
  { id: '第七集团军', desc: '边军出身，见过太多背叛。', trait: '边军' },
  { id: '第八集团军', desc: '大叛乱的另一支主力，平定后被裁撤。', trait: '叛乱', until: 1076 },
  { id: '第九兵团', desc: '皇帝最后的建制，人不多，旗子还在。', trait: '残部' }
];


/* 国家标志来自 PRTS 泰拉大典；内联以保持单文件离线可玩。 */
const MAP_ICON_URSUS = 'data:image/png;base64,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';
const MAP_ICON_VICTORIA = 'data:image/png;base64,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';
const MAP_ICON_KJERAG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAK8AAACvCAYAAACLko51AAAACXBIWXMAAA7DAAAOwwHHb6hkAAAgAElEQVR4nO1dBXhUVxPdJFihSFukWIGWUqwULVa8SHGKW3HX4Fao4E5xC+5aKB68uLu7BXcn2f+cuzPLI01gE6CE/jvf97LZt0+unDt3Zu7MXJvNTW5yk5vc5CY3uclNbnKTm9zkJje5yU1ucpOb3OQmN7nJTW5yk5vc5CY3uclNbnKTm9zkJje5yU1ucpOb3mPy8PCweXp6huhwk5vc5CY3WUk5abhw4Ty8vLzIJr14OqjrSJ988oktV65ctqxZs3pky5bNE0d4HBFxRJKD/4eT33idDc99aRH4TrzfE9d5uDm1m1wigkoA66nfo0SJYkucOLHtu+++i9SxY8f4bdu2zbBmzZpS586da3fs2LEhly9fnm23230DAgLW43M7jr049uM4IAf/34NjK461uG7Z6dOnJx8/frzv+fPnG0+cODF/u3btUjVp0iRmmjRpwsWLF88WMWJEHRz848mB5Aaxm14ggtPTgQonMj766CPDHWvXrh2jd+/eebds2eL96NGjcQDeJgDvND7PPXv27BCA63vmzJkpq1atGtS9e/ef+/fv36Rfv37VcZTr27dviR49ehTv2bNncXz/EUdFHLX69OnTAtf9vn///hEnTpyYBfBuwPNO4LnncRzF/yswGAYuW7asFgCdrlKlShFSpUplwCzk4Si2l6cbzP+nxOnYyzF3G/ZG7gqOFx6ASwlQed+9e3eBv7//XhyHHj58uGXfvn1jBw4c2LBr1665wB2/SJ48eTTeRwB9+OGHQb4jOOXMek+kSJG8UqRIETNPnjwphwwZUnTkyJHtr1y5MhfvJKc+9PTp0203btyYsHPnzgqVK1eOy4GlQAZnJkd2g/i/TpyCRX4kYE1vhw8f3pYhQwavLl26ZDp8+PAvAMsWHJevX7++5ciRI8O6detWGaJCgqhRozqfA7DYYseObe776aefPq1evXra+fPnf7906dJyixcvrr1kyZKmCxcubLN58+ZOeFaX27dvd16xYkWHRYsWtcLvjfBZ3dfXt+SIESNylitXLkWNGjWi4lm26NGjO8tJih8/vlfRokXTTJkypenZs2en3r9//zCedwnHQtzfALNCYooyFvJ0c+P/IIkCZkQDgi9RokS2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';


/* 三国示意地图：坐标是从大地巡旅世界图估出的“关系位置”，不是精确国界。
   地图只用于 UI 观测，不参与规则判定；place 字符串仍是唯一状态。 */
                          
             
                  
            
            
                  
                             
                   
                 
                   
                   
                           
                
                    
                    
                     
                 
                  
 

                          
            
            
                                   
 

const MAP_NODES            = [
  /* 谢拉格 */
  { id: '图里卡姆', country: '谢拉格', x: 382.9, y: 271.0, major: true, labelDx: 9, labelDy: 16 },
  { id: '图里卡姆工业区', country: '谢拉格', x: 408.9, y: 226.0, label: '工业区', labelDx: 8, labelDy: -4 },
  { id: '图里卡姆关口', country: '谢拉格', x: 381.9, y: 276.0, label: '关口', labelDx: 9, labelDy: 12 },
  { id: '三号站台', country: '谢拉格', x: 379.1, y: 280.2, hidden: true },
  { id: '希瓦艾什领地', country: '谢拉格', x: 374.9, y: 283.0, label: '希瓦艾什', labelDx: -8, labelDy: 8, labelAnchorEnd: true },
  { id: '谷地', country: '谢拉格', x: 369.9, y: 284.0, hidden: true },
  { id: '矿区', country: '谢拉格', x: 364.9, y: 283.0, labelDx: -8, labelDy: 0, labelAnchorEnd: true },
  { id: '银心湖', country: '谢拉格', x: 407.4, y: 232.0, label: '银心湖', labelDx: -8, labelDy: -4, labelAnchorEnd: true },
  { id: '佩尔罗契领地', country: '谢拉格', x: 403.3, y: 236.7, label: '佩尔罗契' },
  { id: '佩尔罗契山麓', country: '谢拉格', x: 397.5, y: 238.9, hidden: true },
  { id: '佩尔罗契平原', country: '谢拉格', x: 391.3, y: 238.2, hidden: true },
  { id: '溪地', country: '谢拉格', x: 386.2, y: 234.6, hidden: true },
  { id: '佩尔罗契湖区', country: '谢拉格', x: 383.3, y: 229.1, hidden: true },
  { id: '圣山', country: '谢拉格', x: 383.3, y: 222.9 },
  { id: '蔓珠院', country: '谢拉格', x: 386.2, y: 217.4, label: '蔓珠院' },
  { id: '弗根山', country: '谢拉格', x: 391.3, y: 213.8, hidden: true },
  { id: '布朗陶领地', country: '谢拉格', x: 397.5, y: 213.1, label: '布朗陶' },
  { id: '布里格关口', country: '谢拉格', x: 360.7, y: 280.2, label: '布里格', labelDx: -8, labelDy: 14, labelAnchorEnd: true },
  { id: '布朗陶林地', country: '谢拉格', x: 357.9, y: 276.0, hidden: true },
  { id: '布朗陶货栈', country: '谢拉格', x: 356.9, y: 271.0, label: '货栈', labelDx: -8, labelDy: 0, labelAnchorEnd: true },
  { id: '科林斯镇', country: '谢拉格', x: 357.9, y: 266.0, hidden: true },
  { id: '布朗陶湖畔', country: '谢拉格', x: 360.7, y: 261.8, hidden: true },
  { id: '山区', country: '谢拉格', x: 403.3, y: 215.3, hidden: true },
  { id: '雪线猎村', country: '谢拉格', x: 364.9, y: 259.0, hidden: true },
  { id: '猎场', country: '谢拉格', x: 369.9, y: 258.0, hidden: true },
  { id: '无名村庄', country: '谢拉格', x: 374.9, y: 259.0, hidden: true },
  { id: '无名小镇', country: '谢拉格', x: 379.1, y: 261.8, hidden: true },

  /* 维多利亚 */
  { id: '伦蒂尼姆', country: '维多利亚', x: 551.8, y: 496.0, major: true },
  { id: '小丘郡', country: '维多利亚', x: 499.8, y: 496.0 },
  { id: '卡拉顿', country: '维多利亚', x: 577.7, y: 541.0 },
  { id: '开斯特', country: '维多利亚', x: 629.7, y: 451.0 },
  { id: '卡文迪许', country: '维多利亚', x: 447.8, y: 496.0 },
  { id: '坎伯兰', country: '维多利亚', x: 603.7, y: 496.0 },
  { id: '高多汀', country: '维多利亚', x: 655.7, y: 496.0 },
  { id: '斯塔福德', country: '维多利亚', x: 681.7, y: 541.0 },
  { id: '温德米尔', country: '维多利亚', x: 603.7, y: 406.0 },
  { id: '威灵顿', country: '维多利亚', x: 473.8, y: 451.0 },
  { id: '纳斯尔纱', country: '维多利亚', x: 577.7, y: 451.0 },
  { id: '港口城', country: '维多利亚', x: 681.7, y: 451.0 },



  /* 乌萨斯 */
  { id: '圣骏堡', country: '乌萨斯', x: 785.6, y: 181.0, major: true },
  { id: '切尔诺伯格', country: '乌萨斯', x: 1097.3, y: 271.0, ruinAfter: 1097 },
  { id: '新城', country: '乌萨斯', x: 1071.4, y: 316.0, fromYear: 1097 },
  { id: '泽尔格勒', country: '乌萨斯', x: 811.6, y: 136.0, fromYear: 1101, ruinAfter: 1102 },
  { id: '布列斯克', country: '乌萨斯', x: 681.7, y: 181.0 },
  { id: '远北矿区', country: '乌萨斯', x: 733.6, y: 91.0 },
  { id: '乌卡边境', country: '乌萨斯', x: 629.7, y: 181.0 },
  { id: '苔原', country: '乌萨斯', x: 655.7, y: 136.0 },




];

const MAP_EDGES            = [
  /* 谢拉格 */
  { a: '图里卡姆', b: '图里卡姆工业区' }, { a: '图里卡姆', b: '图里卡姆关口' },
  { a: '图里卡姆', b: '三号站台' }, { a: '图里卡姆', b: '希瓦艾什领地' },
  { a: '图里卡姆', b: '银心湖', kind: 'rail' }, { a: '图里卡姆', b: '布里格关口', kind: 'rail' },
  { a: '希瓦艾什领地', b: '谷地' }, { a: '希瓦艾什领地', b: '矿区' },
  { a: '希瓦艾什领地', b: '银心湖' }, { a: '银心湖', b: '布里格关口', kind: 'rail' }, { a: '图里卡姆', b: '佩尔罗契领地' },
  { a: '佩尔罗契领地', b: '佩尔罗契山麓' }, { a: '佩尔罗契领地', b: '佩尔罗契平原' },
  { a: '佩尔罗契平原', b: '溪地' }, { a: '佩尔罗契平原', b: '佩尔罗契湖区' },
  { a: '佩尔罗契山麓', b: '圣山' }, { a: '圣山', b: '蔓珠院' },
  { a: '佩尔罗契山麓', b: '弗根山' }, { a: '图里卡姆', b: '布朗陶领地' },
  { a: '布朗陶领地', b: '布朗陶林地' }, { a: '布朗陶领地', b: '布朗陶货栈' },
  { a: '布朗陶领地', b: '科林斯镇' }, { a: '布朗陶领地', b: '布朗陶湖畔' },
  { a: '布朗陶林地', b: '山区' }, { a: '山区', b: '雪线猎村' },
  { a: '雪线猎村', b: '猎场' }, { a: '猎场', b: '无名村庄' },
  { a: '无名村庄', b: '无名小镇' }, { a: '无名小镇', b: '布朗陶湖畔' },
  /* 维多利亚 */
  { a: '伦蒂尼姆', b: '小丘郡' }, { a: '伦蒂尼姆', b: '卡拉顿' },
  { a: '伦蒂尼姆', b: '开斯特' }, { a: '伦蒂尼姆', b: '温德米尔' },
  { a: '伦蒂尼姆', b: '高多汀' }, { a: '小丘郡', b: '纳斯尔纱' },
  { a: '伦蒂尼姆', b: '卡文迪许' }, { a: '卡文迪许', b: '坎伯兰' },
  { a: '伦蒂尼姆', b: '斯塔福德' }, { a: '开斯特', b: '高多汀' },
  { a: '温德米尔', b: '威灵顿' }, { a: '卡拉顿', b: '港口城' },
  { a: '苔原', b: '远北矿区' },
  /* 乌萨斯 */
  { a: '圣骏堡', b: '布列斯克' }, { a: '圣骏堡', b: '切尔诺伯格' },
  { a: '切尔诺伯格', b: '新城' }, { a: '圣骏堡', b: '泽尔格勒' },
  { a: '圣骏堡', b: '远北矿区' }, { a: '圣骏堡', b: '苔原' },
  { a: '布列斯克', b: '乌卡边境' },
  /* 跨国路线：不画成直线边界，只画商路 */
  { a: '图里卡姆', b: '伦蒂尼姆', kind: 'route' },
  { a: '图里卡姆', b: '乌卡边境', kind: 'route' }
];

const MAP_TERRITORIES = [
  { country: '乌萨斯', path: 'M540 250 L560 170 L620 110 L700 70 L800 55 L880 80 L900 150 L890 230 L850 300 L780 335 L700 335 L615 310 Z' },
  { country: '维多利亚', path: 'M468 442 L510 400 L575 388 L638 415 L676 456 L682 516 L638 556 L556 580 L496 555 L464 505 Z' },
  { country: '谢拉格', path: 'M335 300 L340 250 L370 210 L420 190 L470 205 L495 250 L490 300 L460 345 L410 365 L360 350 Z' }
];

/* 按世界图描出的三国简化外轮廓；只作示意，不追求精确国界。 */
const MAP_OUTLINES = [
  { country: '乌萨斯', path: 'M420 120 L430 80 L500 60 L600 45 L720 40 L820 45 L885 70 L900 140 L885 205 L845 245 L780 275 L700 285 L620 275 L560 190 L530 140 L500 110 L460 100 Z' },
  { country: '维多利亚', path: 'M450 455 L480 415 L535 392 L600 388 L650 405 L682 440 L695 490 L685 540 L655 580 L610 605 L555 615 L505 595 L470 560 L452 515 Z' },
  { country: '谢拉格', path: 'M330 300 L340 245 L370 205 L420 185 L470 200 L495 245 L492 300 L470 345 L430 365 L380 355 L345 330 Z' }
];

const MAP_DECOR                                                          = [
  { id: '北境哨站', country: '乌萨斯', x: 707.7, y: 136.0 },
  { id: '西境铁路', country: '乌萨斯', x: 733.6, y: 181.0 },
  { id: '冻土农场', country: '乌萨斯', x: 811.6, y: 316.0 },
  { id: '旧矿区', country: '乌萨斯', x: 811.6, y: 226.0 },
  { id: '东境关卡', country: '乌萨斯', x: 1071.4, y: 136.0 },
  { id: '西境庄园', country: '维多利亚', x: 525.8, y: 361.0 },
  { id: '南岸港', country: '维多利亚', x: 733.6, y: 451.0 },
  { id: '旧矿镇', country: '维多利亚', x: 577.7, y: 361.0 },
  { id: '荒村', country: '维多利亚', x: 655.7, y: 406.0 },
  { id: '山道哨站', country: '谢拉格', x: 407.4, y: 220.0 },
  { id: '旧猎屋', country: '谢拉格', x: 381.9, y: 266.0 }
];

                                                                                            
const MAP_DUCHIES             = [
  { name: '温德米尔', cx: 603.7, cy: 406.0, path: '', r: 34 },
  { name: '威灵顿', cx: 473.8, cy: 451.0, path: '', r: 30 },
  { name: '开斯特', cx: 629.7, cy: 451.0, path: '', r: 32 },
  { name: '高多汀', cx: 603.7, cy: 496.0, path: '', r: 24 },
  { name: '卡文迪许', cx: 499.8, cy: 496.0, path: '', r: 28 },
  { name: '坎伯兰', cx: 551.8, cy: 496.0, path: '', r: 20 },
  { name: '斯塔福德', cx: 655.7, cy: 496.0, path: '', r: 23 }
];

function findDuchyForPlace(place        , district         )                       {
  const text = String(place || '') + '|' + String(district || '');
  return MAP_DUCHIES.find(d => text.includes(d.name + '·') || text.startsWith(d.name + '|') || text.includes('|' + d.name));
}

/* 国家范围直接由下面的字符网格控制，改这里就能挪六边形区块。
 * U = 乌萨斯，V = 维多利亚，K = 谢拉格，. = 空地。
 * 13 行 × 18 列；行 r 的格心 y = 46 + r * 45；列 c 的格心 x = 240 + c * 51.96（奇数行再右移半格）。
 * 改完运行 node build.mjs 即可看到地图变化；也可以让六个框编辑器导出。
 */
const MAP_HEX_MASK = [
  '..............UUU.',
  '......UU.U..UUUUUU',
  '......UUUUUUUUUUUU',
  '.......UUUUUUUUU..',
  '...K......UU.UUU..',
  '..K.........UU..U.',
  '..........UU....UU',
  '.....VV...UU......',
  '.......VV.........',
  '....V.VVVV........',
  '....VVVVV.........',
  '......V.V.........',
  '..................',
];

const HEX_R = 30;
const HEX_W = Math.sqrt(3) * HEX_R;
const HEX_H = 1.5 * HEX_R;
const HEX_X0 = 240;
const HEX_Y0 = 46;

                                                                                        

const MASK_COUNTRY                         = { U: '乌萨斯', V: '维多利亚', K: '谢拉格' };

const MAP_HEX_CELLS           = (() => {
  const out           = [];
  MAP_HEX_MASK.forEach((line, r) => {
    if (line.length !== 18) throw new Error('MAP_HEX_MASK 第 ' + r + ' 行长度应为 18，实际 ' + line.length);
    for (let c = 0; c < line.length; c++) {
      const country = MASK_COUNTRY[line[c]];
      if (!country) continue;
      out.push({ country, r, q: c, x: HEX_X0 + (r % 2 ? HEX_W / 2 : 0) + c * HEX_W, y: HEX_Y0 + r * HEX_H });
    }
  });
  return out;
})();

const MAP_LABELS = [
  { name: '萨米', x: 380, y: 62 },
  { name: '卡西米尔', x: 540, y: 104 },
  { name: '哥伦比亚', x: 226, y: 250 },
  { name: '莱塔尼亚', x: 690, y: 330 },
  { name: '乌萨斯', x: 860, y: 78 },
  { name: '大炎', x: 1150, y: 300 },
  { name: '谢拉格', x: 388, y: 131 },
  { name: '维多利亚', x: 566, y: 605 },
  { name: '拉特兰', x: 750, y: 398 },
  { name: '玻利瓦尔', x: 198, y: 470 }
];

const MAP_COUNTRY_CENTERS                                           = {
  谢拉格: { x: 395.9, y: 226.0 },
  维多利亚: { x: 577.7, y: 451.0 },
  乌萨斯: { x: 889.5, y: 181.0 }
};

/* 有些通用地点不在图面上单独画点，但当前标记仍应落在合理位置。 */
const MAP_ALIASES                                                                        = {
  '乌萨斯:乡下': { id: '乡下', country: '乌萨斯', x: 759.6, y: 316.0 },
  '乌萨斯:无名村庄': { id: '无名村庄', country: '乌萨斯', x: 759.6, y: 316.0 },
  '乌萨斯:无名小镇': { id: '无名小镇', country: '乌萨斯', x: 759.6, y: 316.0 },
  '乌萨斯:某座移动城市': { id: '某座移动城市', country: '乌萨斯', x: 759.6, y: 316.0 },
  '维多利亚:乡下': { id: '乡下', country: '维多利亚', x: 499.8, y: 496.0 },
  '维多利亚:无名村庄': { id: '无名村庄', country: '维多利亚', x: 499.8, y: 496.0 },
  '维多利亚:无名小镇': { id: '无名小镇', country: '维多利亚', x: 577.7, y: 541.0 },
  '维多利亚:某座移动城市': { id: '某座移动城市', country: '维多利亚', x: 577.7, y: 541.0 }
};

function findMapNode(place        , district         , country         )                      {
  if (!place) return undefined;
  if (country && MAP_ALIASES[country + ':' + place]) return MAP_ALIASES[country + ':' + place];
  return MAP_NODES.find(n => n.id === place && (!country || n.country === country))
    || MAP_NODES.find(n => n.id === district && (!country || n.country === country))
    || undefined;
}

function mapNodeLabel(n         )         {
  return n.label || n.id;
}


                                            











/* ───────── 数值门槛事件：到高/低阈值时各来一次 ───────── */
                
                                                            
                           
                                                  
  

const THRESHOLDS            = [
  {
    id: 'thr_vit_high', stat: 'vit', at: 58, dir: 'high',
    text: () => '这些年你扛过的活、走过的路，慢慢在身上攒成了别的东西。有人开始说：这事得叫上你。',
    choices: [
      { t: '教别人怎么干', r: s => { s.add({ fame: 3, will: 2 }); return '你教了几个人。他们学得慢，但学会了就不容易再忘。'; } },
      { t: '自己多接一份活', r: s => { s.add({ wealth: 4, vit: -2 }); return '你多接了一份。钱是多了，晚上躺下的时候，骨头在响。'; } },
      { t: '推掉，说自己也一般', r: s => { s.add({ will: 2, fame: -1 }); return '你推了。后来他们找了别人，事情办得也还行。'; } }
    ]
  },
  {
    id: 'thr_vit_low', stat: 'vit', at: 18, dir: 'low',
    text: () => '身体开始还账了。早上起来，得先坐一会儿才敢站。你自己知道这是怎么回事。',
    choices: [
      { t: '歇一阵，少接活', r: s => { s.add({ wealth: -3, vit: 4 }); return '你歇了半个月。钱少了，人缓过来一点。'; } },
      { t: '硬撑', r: s => { s.add({ vit: -3, will: 3, wealth: 1 }); return '你照旧干。晚上咳的时候，你把声音压得很低。'; } },
      { t: '去看医生，抓点药', r: s => { s.add({ wealth: -2, vit: 2, know: 1 }); return '医生说没什么大毛病，就是「用得太久了」，给你抓了两包药。'; } }
    ]
  },
  {
    id: 'thr_know_high', stat: 'know', at: 70, dir: 'high',
    text: () => '你读的东西比周围的人多一点，慢慢就有人来问你。先是问字，后来问事。',
    choices: [
      { t: '替人写东西', r: s => { s.add({ wealth: 3, fame: 2 }); return '你替人写信、写状子、写申请。写得多了，字也练出来了。'; } },
      { t: '去教书', r: s => { s.add({ fame: 3, know: 2, wealth: 1 }); return '你教了七个孩子认字。有一个学得特别快，后来走了很远。'; } },
      { t: '谁也不帮，自己看自己的', r: s => { s.add({ know: 3, fame: -2 }); return '你把书收进箱子。有人说你怪，你也不解释。'; } }
    ]
  },
  {
    id: 'thr_will_high', stat: 'will', at: 99, dir: 'high',
    text: () => '出了事，所有人都在看你。不是因为你官大，是因为你没跑。',
    choices: [
      { t: '接下这件事', r: s => { s.add({ fame: 4, will: 2, vit: -2 }); return '你接了。接下来那段时间，你每天只睡四个小时。'; } },
      { t: '把事分给别人', r: s => { s.add({ know: 2, fame: 1 }); return '你把事情拆成几份，分给几个靠得住的人。有人不服，但事情办成了。'; } },
      { t: '推掉，说自己不合适', r: s => { s.add({ will: 1, fame: -2 }); return '你推了。没人说什么，只是以后有事不再来问你。'; } }
    ]
  },
  {
    id: 'thr_will_low', stat: 'will', at: 22, dir: 'low',
    text: () => '你开始觉得什么事都没意思。不是不想活，是提不起劲去做任何一件具体的事。',
    choices: [
      { t: '找个人说说话', r: s => { s.add({ will: 4, fame: 1 }); return '你找了个还算熟的人，说了半个晚上。他没给什么建议，但你睡着了。'; } },
      { t: '喝一场', r: s => { s.add({ wealth: -2, vit: -1, will: 2 }); return '你喝到打烊。第二天头疼，但心里那块石头轻了一点。'; } },
      { t: '什么也不做，躺着', r: s => { s.add({ will: -2, vit: -1 }); return '你躺了几天。屋子里的东西慢慢落了灰。'; } }
    ]
  },
  {
    id: 'thr_fame_high', stat: 'fame', at: 55, dir: 'high',
    text: () => '街上有人认出你，叫得出名字。你不记得他，他记得你。这种人越来越多。',
    choices: [
      { t: '帮人办事', r: s => { s.add({ fame: 3, will: 2, wealth: -1 }); return '你帮了几个人。有的道谢，有的觉得理所当然。'; } },
      { t: '借名声换点实惠', r: s => { s.add({ wealth: 4, fame: -2 }); return '你替人站了一次台。钱到手的时候，你听见背后有人笑了一声。'; } },
      { t: '尽量不出门', r: s => { s.add({ fars: 2, fame: -2 }); return '你开始少出门。名声这东西，晾一晾就淡了。'; } }
    ]
  },
  {
    id: 'thr_fame_low', stat: 'fame', at: 0, dir: 'low',
    text: () => '出了事，第一个被想起来的是你。不是因为你干了，是因为没人会替你说话。',
    choices: [
      { t: '认了', r: s => { s.add({ will: 3, fame: -1 }); return '你认了。事情过去以后，你还是那个不怎么说话的人。'; } },
      { t: '当街争一次', r: s => { s.add({ fame: 3, vit: -2 }); if (s.chance(0.4)) return '你争了。有人开始听你说话，也有人记住了你的脸。'; return '你争了。没人听，最后是旁人把你们拉开的。'; } },
      { t: '换个地方住', r: s => { s.add({ fars: 3, wealth: -2 }); return '你搬走了。新地方没人认识你，也没人替你说话——但至少没人先想到你。'; } }
    ]
  },
  {
    id: 'thr_wealth_high', stat: 'wealth', at: 26, dir: 'high',
    text: () => '你手头宽裕了，消息传得比你想的快。先是亲戚，然后是亲戚的朋友。',
    choices: [
      { t: '借出去一些', r: s => { s.add({ wealth: -4, fame: 3 }); return '你借了。借条写了两张，一张后来没讨回来。'; } },
      { t: '一分不借', r: s => { s.add({ fame: -2, will: 2 }); return '你说了不借。有人说你变了，你没解释。'; } },
      { t: '拿去做点买卖', r: s => { s.add({ wealth: 3, know: 2 }); if (s.chance(0.35)) { s.add({ wealth: -8 }); return '买卖赔了。你把剩下的钱数了两遍，还是少。'; } return '买卖不大，但挣了。你开始学着看账。'; } }
    ]
  },
  {
    id: 'thr_wealth_low', stat: 'wealth', at: -8, dir: 'low',
    text: () => '债主上门了。他没喊，也没坐，就站在门口，让你自己想清楚什么时候还。',
    choices: [
      { t: '把东西卖了还上', r: s => { s.add({ wealth: 2, vit: -1, will: 2 }); return '你卖了几件还能用的东西。他收了钱，走的时候点了下头。'; } },
      { t: '拖一拖', r: s => { s.add({ wealth: -1, fame: -1, fars: 2 }); return '你说再宽限几天。他没说话，转身走了。你知道他还会来。'; } },
      { t: '换个地方躲一阵', r: s => { s.add({ fars: 3, wealth: -1, fame: -2 }); return '你收拾了东西，换了个住处。躲得了一时。'; } }
    ]
  },
  {
    id: 'thr_fars_high', stat: 'fars', at: 70, dir: 'high',
    text: () => '你比旁人早看出事要来了。说不清是怎么看出来的，就是知道。',
    choices: [
      { t: '提醒身边的人', r: s => { s.add({ fame: 3, will: 1 }); if (s.chance(0.4)) return '有人听了你的，提前走了。后来他回来找你道谢。'; return '你提醒了。有人听了，有人笑你多心。'; } },
      { t: '自己先做准备', r: s => { s.add({ wealth: 2, know: 2, vit: 1 }); return '你没说什么，只是把该备的都备好了。事来的时候，你比谁都稳。'; } },
      { t: '报告上去', r: s => { s.add({ know: 2, fame: 1 }); return '你写了一份东西递上去。没人回。'; } }
    ]
  }
];

const THRESHOLD_EVENTS = THRESHOLDS.map(t => ({
  id: t.id, w: 5, once: true, pri: 2,
  cond: (s     ) => s.age >= 16 && (t.dir === 'high' ? (s.stats       )[t.stat] >= t.at : (s.stats       )[t.stat] <= t.at) && !s.has('thr_' + t.id),
  text: (s     ) => t.text(s),
  choices: t.choices
}));

const EV0 = [

{
    id:'arts_awaken', w:6, once:true,
    cond:s => s.age>=6 && s.age<=14 && s.stats.arts>=52,
    text:s => '你在打水时，水桶自己飘了起来。它悬在半空，抖得厉害，然后"啪"地摔在地上。母亲看着地上的水，没有骂你，只是把门关上了。',
    choices:[
      { t:'告诉母亲，说想学', r:s => { s.add({arts:5,will:2}); return '母亲沉默了很久，第二天带你去了城里。那是你第一次看见术师。'; } },
      { t:'把这件事烂在肚子里', r:s => { s.add({will:4,know:1}); return '你学会了控制。也学会了不说。'; } },
      { t:'偷偷练，练到能控制它', r:s => { s.add({arts:8,vit:-3}); s.expose(10); return '你练成了。也咳了整整一个冬天。'; } }
    ]
  },

{
    id:'school', w:5, once:true, settlement:['town','mobile'],
    cond:s => s.age>=8 && s.age<=12 && s.estate!=='贵族',
    text:s => '镇上来了个识字的先生，说愿意教孩子认字，一个月四十个铜板。家里掏不出来，也没说不掏。',
    choices:[
      { t:'去旁听，蹲在窗外', r:s => { s.add({know:5,will:2}); return '你蹲了两年窗根。先生后来会故意把书页翻慢一点。'; } },
      { t:'不去了，帮家里干活', r:s => { s.add({vit:3,wealth:1}); return '你成了家里的一把好手。字一个也没认全。'; } },
      { t:'去货场搬货换学费', r:s => { s.add({know:6,vit:-2,wealth:-1}); return '你攒够了钱。搬货搬出的手茧，比铅笔磨出来的厚。'; } }
    ]
  },

{
    id:'family_loss', w:5, once:true, season:[3],
    cond:s => s.age>=5 && s.age<=14,
    text:s => '家里有人没能熬过这个冬天。葬礼很短，短到你还没想明白"没了"是什么意思，就已经结束了。',
    choices:[
      { t:'哭一场，然后照常过日子', r:s => { s.add({will:3}); return '日子不等人。你第二天照常起来了。'; } },
      { t:'一个人跑到城外坐到天黑', r:s => { s.add({will:4,fars:1,fame:-1}); return '你在城外坐到看不见路，才摸黑走回来。'; } }
    ]
  },

{
    id:'teen_work', careerEntry:true, w:7, once:true, pri:1,
    cond:s => s.age>=13 && s.age<=19 && !s.career,
    text:s => {
      const table = LOCAL_CAREERS[s.country];
      const where = s.settlement === 'mobile' ? '城里' : s.settlement === 'wild' ? '这一带' : '镇上';
      const t = s.estate==='贵族'
        ? '你到了该给自己找条路的年纪。家里给了几个选项，每一个都写着「为你好」。'
        : '你到了该给自己找条路的年纪。' + where + '能干的活不多，能选的路更少。';
      const locked = table ? table.filter(c => s.stats[c.gate.stat] < c.gate.min).length : 0;
      return t + (locked ? `（有 ${locked} 条路，你够不上。）` : '');
    },
    choices: s => {
      const table = LOCAL_CAREERS[s.country];
      const out = [];
      if (s.estate === '贵族') {
        out.push({ t:'进军中序列', roles:['civilian','student','noble','infected','retired'], r: st => { if (st.stats.vit < 40) { st.add({will:1}); return '体检没过。招兵的人说：回去养两年再来。'; } st.setCareer('军人', 0); st.add({ vit:1, will:1 }); return '你进了军中序列，挂了个候补的名。报到那天，连队里没人问你姓什么。'; } });
        out.push({ t:'去学院读书', r: st => { st.setCareer('学者', 0); st.add({ know:3 }); return '你去了学院，读的是帝国史，厚得能压死人。'; } });
        out.push({ t:'接手家里的买卖', r: st => { st.setCareer('商人', 0); st.add({ wealth:2, know:1 }); return '你接过了家里的账本。铺子挂着祖上的名号，生意好坏另说，门面得撑着。'; } });
        return out;
      }
      /* 没有本地表的国家，退回原来的职业池（用通用职业定义） */
      const fallback = (COUNTRIES[s.country] || { careers: ['工匠', '商人', '矿工'] }).careers
        .filter(k => !CAREERS[k] || !CAREERS[k].rare)
        .map(k => ({ id: k, local: (CAREERS[k] || { stages: [k] }).stages[0], stages: (CAREERS[k] || { stages: [k, k, k, k] }).stages,
                     pay: [1, 2, 3, 4], stat: ((CAREERS[k] || { stat: 'will' }).stat || 'will'),
                     type: 'trade', gate: { stat: ((CAREERS[k] || { stat: 'will' }).stat || 'will'), min: 0 }, note: '' }));
      /* 职业不再按所在地硬性过滤：本地说得通就地入行，说不通就说明你被这条路带去了别处 */
      const here = new Set([s.place, s.district]);
      const pool = (table || fallback).filter(c => !CAREERS[c.id] || !CAREERS[c.id].rare)
        .filter(c => !c.estate || c.estate === s.estate)
        .filter(c => !(c.id === '公司职员' && s.country === '谢拉格' && s.year < 1090))
        .filter(c => !(c.id === '军人' && s.infected && s.country === '乌萨斯'))
        .filter(c => !(c.id === '骑士' && s.infected && s.country === '卡西米尔' && s.year < 1094))
        /* 文官/学者/军人/议员不是 13 岁的童工路线 */
        .filter(c => !(s.age < 16 && ['军人','文官','议员','学者'].includes(c.id)));
      for (const c of shuffle(pool, s)) {
        const need = c.gate.min;
        const needStat = c.gate.stat;
        out.push({
          t: `去${c.local}当${c.stages[0]}`, 
          req: (st     ) => st.stats[needStat] >= need,
          reqText: `${({vit:'体魄',fars:'远见',arts:'技艺',know:'学识',will:'意志',fame:'声望',wealth:'财富'}       )[needStat] || needStat}不足（需 ${need}）`,
          r: st => {
            /* 当地没有这一行：把落脚点挪过去（只挑此刻还存在的城） */
            let moved = '';
            if (c.places && !c.places.some(p => here.has(p))) {
              const alive = c.places.filter(p => {
                if (p === '新城') return st.year >= 1097;
                if (p === '切尔诺伯格') return st.year <= 1096;
                if (p === '泽尔格勒') return st.year >= 1101 && st.year <= 1102;
                return true;
              });
              if (alive.length) {
                st.place = alive[Math.floor(st.rng() * alive.length)];
                st.settlement = settlementForPlace(st.country, st.place);
                st.lastMoveYear = st.year;
                moved = '你跟着招工的人去了' + st.place + '。';
              }
            }
            st.setCareer(c.id, 0);
            st.add({ will: 1, know: 1 });
            return moved + '你入了' + c.local + '这一行。带你的人只说了一句：先干三年，别问为什么。';
          }
        });
      }
      out.push({
        t: '离开这里，去别处找活',
        r: st => {
          const list = migrationPlacesAt(st.country, st.year).filter(p => p !== st.place);
          const to = list.length ? list[Math.floor(st.rng() * list.length)] : st.place;
          st.place = to;
          st.settlement = settlementForPlace(st.country, to);
          st.lastMoveYear = st.year;
          st.add({ fars: 2, will: 1, vit: -1 });
          return '你收拾了东西，去了' + to + '。那边没人认识你，也没人问你会什么。';
        }
      });
      out.push({ t: '哪也不去，混着', r: st => { st.setCareer('流民', 0); st.add({ fars: 2, will: -1 }); return '你成了街上那种「看着眼熟但叫不出名字」的人。'; } });
      return out;
    }
  },

  {
    id:'teen_infect', w:7, once:true,
    cond:s => s.age>=12 && s.age<=24 && !s.infected && !careerIn(['军人','内卫'])(s) && (s.danger()>=4 || careerIn(['矿工','佣兵','术师','匪徒'])(s)),
    text:s => '体检那天，医生在你的小臂上按了按，又看了看灯。他没说话，先把单子翻了过去。你等着他开口，等到手心出汗。',
    choices:[
      { t:'问清楚', r:s => { const was = s.infected; s.expose(6); return s.infected
          ? '他说是早期。他说能控制。他说这两句话的时候没看着你。'
          : '他说：目前看没事。半年后再来复查。你走出去的时候，腿有点软。'; } },
      { t:'装作没这回事', r:s => { const was = s.infected; s.expose(4); s.add({will:2}); return s.infected
          ? '你走出门，把手缩进袖子里。那天风很大，你走得很慢。'
          : '你没多问就走了。手上什么也没有，可你还是把手缩进了袖子。'; } },
      { t:'当场问：能治吗，多少钱', r:s => { const was = s.infected; s.expose(4); s.add({know:2}); return s.infected
          ? '他报了个数。你听完，笑了一下，说谢谢。'
          : '他报了个数，又补了一句：现在用不上。你把那个数记住了。'; } }
    ]
  },

{
    id:'promote', w:6, once:false,
    cond:s => s.career && s.age>=18 && s.careerTier<3 && !careerIn(['流民','拾荒'])(s),
    text:s => s.career === '干员' ? '人事部的人找你说了一次话。话不长，意思是：下一档的权限，以后交给你。' : s.career === '军人' ? '上头的人找你说了一次话。话不长，意思是：这摊事以后交给你。' : '管你的那个人找你说了一次话。话不长，意思是：往后这块归你管。',
    choices:[
      { t:'接。', r:s => {
          const ok = s.promote(true);
          if (!ok) {
            const lc = localCareer(s.country, s.career);
            const need = lc ? [0, lc.gate.min - 5, lc.gate.min + 10, lc.gate.min + 25][s.careerTier + 1] : 0;
            return lc
              ? `你接了。可这回轮到别人看你——${lc.local}往上走要${lc.stat === 'vit' ? '体魄' : lc.stat === 'fars' ? '远见' : lc.stat === 'arts' ? '源石技艺' : lc.stat === 'know' ? '学识' : lc.stat === 'will' ? '意志' : lc.stat === 'fame' ? '声望' : '财富'}到 ${need}，你还差一截。`
              : '你接了，然后发现自己其实还没准备好。';
          }
          return '你接了。从今天起，别人叫你：' + s.careerName() + '。';
      } },
      { t:'推掉，说现在还不行', r:s => { s.add({ will:2, know:1 }); return '你把话推了。有人说你不识抬举，也有人说你聪明。'; } }
    ]
  },

  {
    id:'injury', w:6, once:false,
    cond:s => careerIn(['矿工','军人','佣兵','骑士','渔民','水手','猎人'])(s) && s.age>=18,
    text:s => '出事的时候没有预兆。你只记得一声闷响，然后是自己身上的味道，热的，腥的。',
    choices:[
      { t:'撑住，别让人看出来', r:s => { s.add({vit:-4,will:3}); return '你自己包了一下。后来那条腿在阴天会提醒你。'; } },
      { t:'去诊所', r:s => { s.add({vit:-2,wealth:-2}); return '医生缝了十一针，收了你半个月工钱。'; } },
      { t:'就这样吧，听天由命', r:s => { if (s.chance(0.3)) { s.die('伤口烂了，没能撑过那个月'); return '你没能撑过去。'; } s.add({vit:-6}); return '命大。伤口长歪了，人还在。'; } }
    ]
  },

{
    id:'mine_collapse', w:5, once:true,
    cond:s => s.career==='矿工' && s.age>=16,
    text:s => '巷道里先是一阵粉尘味，然后灯全灭了。有人在黑暗里喊你的名字，喊了两声就没声了。',
    choices:[
      { t:'往回摸，找出口', r:s => { s.add({fars:2}); if (s.chance(0.4)) { s.add({vit:-8}); s.expose(12); return '你出来了，肋骨断了两根，肺里像是灌了沙子。'; } return '你摸到了出口。外面的人在数人数，数到你时停了一下。'; } },
      { t:'留下来扶伤员', r:s => { s.add({will:4,fame:3}); if (s.chance(0.35)) { s.die('在第二次塌方里，为了把一个后生推出去'); return '你把人推出去了。'; } s.expose(8); return '你们一个个爬出来。矿上给了你一块牌子，和三个月的工钱。'; } }
    ]
  },

{
    id:'catastrophe', disaster:1, w:5, once:true,
    cond:s => s.danger()>=3 && s.age>=14,
    text:s => {
      const mobile = s.settlement === 'mobile' || /移动城市$/.test(s.place || '');
      const city = ['圣骏堡','切尔诺伯格','伦蒂尼姆','卡拉顿','港口城','小丘郡','高多汀','开斯特','温德米尔','威灵顿','斯塔福德','卡文迪许','坎伯兰','新城','泽尔格勒'].includes(s.place || '');
      if (mobile) return '天灾来了。城里的警报先响，整座城开始调整航向；远处的楼像被从地下顶了一下，成片塌下去。';
      if (city) return '天灾来了。城里的警报先响，街口开始封路；地面像被什么东西从下面顶起来，成片塌下去。';
      return '天灾来了。先是一阵低鸣，接着地面从中间裂开，远处的天边亮了一下，然后黑了。';
    },
    choices:s => {
      const mobile = s.settlement === 'mobile' || /移动城市$/.test(s.place || '');
      return [
        { t: mobile ? '跟着城市转移' : '往城外跑', r:st => { st.add({vit:-2,wealth:-2}); return mobile ? '你跟着城市转移。回头看见原来的地面裂开了一条黑缝。' : '你挤上了最后一班车。回头看见地平线上冒着一根黑柱。'; } },
        { t:'留下来救人', r:st => { st.add({will:4,fame:4}); if (st.chance(0.28)) { st.die('在天灾的边缘，被第二次崩塌埋住'); return '你救出了三个人。第四次回头的时候，天黑了。'; } st.expose(6); return '你们挖了整整一夜。天亮时，活下来的有九个。'; } }
      ];
    }
  },

{
    id:'bandit', w:3, once:true, pri:1, settlement:['town','wild'], notTags:['court','noble'],
    cond:s => s.age>=14 && s.age<=60,
    text:s => '路上有人拦住了你。三个人，两把刀，一把是豁口的。要钱，也要你身上的东西。',
    choices:[
      { t:'把钱给他们', r:s => { s.add({wealth:-2,will:1}); return '你把钱包递过去。他们没打你，这已经算运气好。'; } },
      { t:'打', r:s => { if (s.stats.vit + s.stats.fars >= 70) { s.add({vit:-2,fame:3,wealth:1}); return '你打断了其中一个人的手腕。另外两个跑了。你捡回了自己的钱。'; } s.add({vit:-7,wealth:-2}); return '你打输了。躺了半个月，钱也没了。'; } },
      { t:'转身就跑', r:s => { s.add({fars:2}); if (s.chance(0.25)) { s.add({vit:-4,wealth:-1}); return '你跑掉了，但背上挨了一刀。'; } return '你跑得比他们想象中快。'; } }
    ]
  },

{
    id:'rhodes_elite', w:3, once:true,
    cond:s => s.has('rhodes') && s.career==='干员' && s.careerTier>=1 && s.stats.fame>=12,
    text:s => '人事部把你叫去，桌上放着一份没盖章的调令。对面的人说：「接下来要做的事，不会有记录。」',
    choices:[
      { t:'盖章', r:s => { s.promote(true); s.add({fame:8,will:4}); s.flag('elite'); return '你成了精英干员。档案里关于你的部分，从此只有一页。'; } },
      { t:'我说不', r:s => { s.add({will:2}); return '你说不。对方点点头，把调令收进抽屉，像什么都没发生。'; } }
    ]
  },

{
    id:'love', w:4, once:true,
    cond:s => s.age>=17 && s.age<=40 && !s.has('married'),
    text:s => '你遇见了一个人。不是什么惊天动地的场面，就是在某个午后，你们因为同一件小事笑了。',
    choices:[
      { t:'走下去', r:s => { if (s.chance(0.75)) { s.flag('married'); s.add({will:3,fame:1}); return '你们在一起了。日子并没有变好，但变得不那么难熬。'; } s.add({will:-2}); return '你们没能走下去。原因后来你自己也说不清。'; } },
      { t:'算了，我这样的不适合拖累人', r:s => { s.add({will:2,fame:-1}); return '你没有开口。多年后你还记得那个下午的光。'; } }
    ]
  },

{
    id:'child', w:4, once:true,
    cond:s => s.has('married') && s.age>=20 && s.age<=40,
    text:s => '家里多了一个人。他很小，很吵，抱在怀里的时候你不敢动。',
    choices:[
      { t:'给他起个名字', r:s => { s.flag('parent'); s.add({will:4,wealth:-2}); return '你翻了三本书才定下来。写名字的时候手有点抖。'; } }
    ]
  },

{
    id:'betray', w:3, once:true,
    cond:s => s.age>=20 && s.career,
    text:s => '你信任的人把你卖了。价钱不高，甚至不够他喝半年酒。',
    choices:[
      { t:'去问个明白', r:s => { s.add({will:2}); return '他承认了。他说他也没办法。你发现你居然能理解他，这让你更难受。'; } },
      { t:'算了，翻篇', r:s => { s.add({will:3,know:2}); return '你没去找他。有些人不用再见，自然就没了。'; } },
      { t:'让他付出代价', r:s => { s.add({fame:-3,will:1}); if (s.chance(0.3)) { s.exile(); s.add({vit:-5}); return '你动了手。事情闹大了，你不得不换个地方住。'; } return '他再也没在这一带出现过。'; } }
    ]
  },

{
    id:'med_cost', w:5, once:false,
    cond:s => s.infected && s.age>=12,
    text:s => '药又快吃完了。药房的伙计把账本推过来，指了指上面的数字，然后看着你。',
    choices:[
      { t:'付钱', r:s => { if (s.stats.wealth>=2) { s.add({wealth:-2}); s.cure(8); return '你付了。药有效，只是这个月又得省着吃。'; } s.add({vit:-3}); return '你付不出。你只买了一周的量。'; } },
      { t:'赊账', r:s => { s.add({wealth:-3,fame:-2}); s.cure(6); return '你赊了。伙计记下你的名字，那个本子上名字很多。'; } },
      { t:'不买了', r:s => { s.add({will:2}); s.expose(4); return '你走出药房。外面下着雨，你觉得这样也挺好。'; } }
    ]
  },

{
    id:'quarantine', w:3, once:true,
    /* 有登记制度的国家才会出现；乌萨斯是直接抓人，萨米/阿戈尔没有这套 */
    cond:s => s.infected && s.age>=16 && !careerIn(['军人','内卫','干员'])(s) &&
              ['维多利亚','炎','哥伦比亚','卡西米尔','莱塔尼亚','叙拉古','玻利瓦尔','伊比利亚','东','雷姆必拓','萨尔贡','谢拉格','拉特兰','卡兹戴尔'].includes(s.country),
    text:s => '城里贴了告示：感染者集中登记。字很小，最后一行写着，不登记按流民处理。',
    choices:[
      { t:'去登记', r:s => { s.add({fame:-2,will:2,wealth:-1}); s.flag('registered'); return '你按了手印，领了一块牌子。从此别人看你，先看牌子。'; } },
      { t:'不登记，往城外走', r:s => { s.exile(); s.add({vit:-3,will:3,wealth:-2}); return '你去了城外。城外的规矩少一些，命也短一些。'; } },
      { t:'花钱换个身份', r:s => { s.add({wealth:-4}); if (s.chance(0.7)) return '你换了张纸。从此你叫另一个名字，连自己都要想一下才反应得过来。'; s.add({fame:-4}); return '你被骗了。钱没了，牌子还是得挂。'; } }
    ]
  },

{
    id:'debt', w:4, once:true,
    cond:s => s.stats.wealth<=0 && s.age>=18,
    text:s => '债主来了第三趟。他说他也不想这样，但他的上面也有上面。',
    choices:[
      { t:'把能卖的都卖了', r:s => { s.add({wealth:-2,will:1}); return '你卖了工具，卖了床，最后卖了家里的旧照片。'; } },
      { t:'接一件脏活', r:s => { s.add({wealth:3,fame:-3,will:-1}); return '钱到手了。那件事你后来从没跟人提过。'; } },
      { t:'跑', r:s => { s.exile(); s.add({fame:-2,fars:2}); return '你连夜搬走。跑路这件事，第一次难，后面就熟练了。'; } }
    ]
  },

{
    id:'old_body', w:4, once:false,
    cond:s => s.age>=40,
    text:s => '身体开始不听话了。先是膝盖，然后是腰，后来是早上起床这件事本身。',
    choices:[
      { t:'去看医生', r:s => { s.add({wealth:-2,vit:2}); return '医生说没什么大毛病，就是"用得太久了"。'; } },
      { t:'不管，照旧', r:s => { s.add({vit:-2,will:2}); return '你照旧干活。疼的时候咬咬牙，后来连牙都懒得咬了。'; } }
    ]
  },

{
    id:'talent_arts', careerEntry:true, w:4, once:true,
    cond:s => s.age>=12 && s.age<=32 && s.stats.arts>=62 && s.career!=='术师',
    text:s => '一个过路的人在集市上停了很久，一直在看你搬东西。他说：你身上有东西没被用起来，跟我走三年，回来能顶你现在干三十年。',
    choices:[
      { t:'跟他走', r:s => { s.setCareer('术师',1); s.add({arts:6}); return '你跟他走了。他教的东西很难，也很伤人。三年后你回来，手指上多了几道驱不掉的纹。'; } },
      { t:'留下来', r:s => { s.add({will:3}); return '你说家里离不开人。他没劝，只留了一句话和一枚旧戒指。'; } }
    ]
  },

{
    id:'friend_death', w:4, once:true,
    cond:s => s.age>=16,
    text:s => '你认识的人里，有一个死了。消息是别人带来的，说得很快，像是怕自己反悔。',
    choices:[
      { t:'去送他', r:s => { s.add({will:2,fame:1,wealth:-1}); return '你去了。到场的人不多，念名字的时候有个人念错了。'; } },
      { t:'不去。去了也没用。', r:s => { s.add({will:3,fame:-1}); return '你那天照常干活。晚上收工，你在门口站了很久。'; } }
    ]
  },

{
    id:'plague', w:4, once:true,
    cond:s => s.danger()>=3 && s.age>=8,
    text:s => '城里开始有人病倒。先是发热，然后是咳血。诊所挂出了拒诊的牌子，街上空了一半。',
    choices:[
      { t:'闭门不出', r:s => { s.add({will:2,wealth:-1}); return '你们把门窗钉上，靠存粮撑了四十天。出来的时候，隔壁已经换了人家。'; } },
      { t:'去帮忙抬人', r:s => { s.add({will:3,fame:3}); if (s.chance(0.3)) { s.add({vit:-8}); s.expose(10); return '你抬了二十几个人。最后抬的是你自己。'; } return '你没病。你把这个归结于运气，别人说是因为你心好。'; } }
    ]
  },

{
    id:'gamble', w:4, once:true, settlement:['town','mobile'], notTags:['noble'],
    cond:s => s.age>=18 && s.stats.wealth<=1,
    text:s => '牌桌边有人招呼你，说今天手气好，说输了算他的。你知道他在说谎，你还是坐下了。',
    choices:[
      { t:'赌一把', r:s => { if (s.chance(0.35)) { s.add({wealth:4,fame:1}); return '你赢了。钱揣在怀里，一路走回家都没敢回头。'; } s.add({wealth:-3,will:-1}); return '你输光了。出门的时候，风把门帘吹到了你脸上。'; } },
      { t:'走开', r:s => { s.add({will:2}); return '你走了。身后传来一阵笑，听起来不像在笑你。'; } }
    ]
  },

{
    id:'fire', w:4, once:true, settlement:['town','mobile'],
    cond:s => s.age>=10,
    text:s => '半夜起了火。谁喊的第一声没人记得，等所有人跑出来，一排房子已经烧穿了屋顶。',
    choices:[
      { t:'冲回去拿东西', r:s => { s.add({fars:2}); if (s.chance(0.25)) { s.add({vit:-7}); return '你抱出了那口箱子，也烧掉了半条胳膊上的皮。'; } s.add({wealth:-2});
        return s.estate === '贵族' ? '你抢出了家里的账本和一张母亲的画像。别的都没了。' : '你只抢出来一床被子。别的都没了。'; } },
      { t:'先救人', r:s => { s.add({will:4,fame:3,wealth:-2}); return '你把隔壁的老人背了出来。回头时，自己家的屋顶正好塌下去。'; } }
    ]
  },

{
    id:'child_grow', w:3, once:true,
    cond:s => s.has('parent') && s.age>=36,
    text:s => '孩子长大了，要走。他说外面的地方更大，说你会理解的。',
    choices:[
      { t:'让他走', r:s => { s.add({will:3,fame:1}); return '你替他收拾了行李，塞了点钱。送到路口，你说：别回头。'; } },
      { t:'把话说完', r:s => { s.add({will:2}); return '你说了很多。他听完，还是走了。你知道你只是想说给年轻时的自己听。'; } }
    ]
  },

{
    id:'adult_drift', careerEntry:true, w:6, once:true, pri:1,
    cond:s => s.age>=18 && s.age<=34 && !s.career,
    text:s => s.estate==='贵族' ? '你已经成年了，却还没接过家里的任何一件事。管事开始用另一种眼神看你。' : '你已经成年了，但没有一行是正经的。房东开始用另一种眼神看你，同龄人有的已经能往家里寄钱了。',
    choices: s => {
      if (s.estate === '贵族') {
        return [
          { t:'进军中序列', roles:['civilian','student','noble','infected','retired'], r: st => { st.setCareer('军人', 0); st.add({ vit:1, will:1 }); return '你进了军中序列，挂了个候补的名。报到那天，连队里没人问你姓什么。'; } },
          { t:'去学院读书', r: st => { st.setCareer('学者', 0); st.add({ know:3 }); return '你去了学院，读的是帝国史，厚得能压死人。'; } },
          { t:'接手家里的买卖', r: st => { st.setCareer('商人', 0); st.add({ wealth:2, know:1 }); return '你接过了家里的账本。铺子挂着祖上的名号，生意好坏另说，门面得撑着。'; } }
        ];
      }
      const pool = shuffle(((COUNTRIES[s.country] || {}).careers || ['工匠', '商人', '矿工'])
        .filter(k => !CAREERS[k] || !CAREERS[k].rare).slice(), s);
      const out = pool.map(c => ({
        t: '总得干点什么，去当' + c,
        r: st => { st.setCareer(c, 0); st.add({ will: 1 }); return '你去了。工钱不高，但至少有人管你叫「做' + c + '的」。'; }
      }));
      out.push({ t: '继续混', r: st => { st.setCareer('流民', 0); st.add({ fars: 1, will: -1 }); return '你继续混着。混久了，也就没人再问你干什么了。'; } });
      return out;
    }
  },

{
    id:'retire', w:3, once:true,
    cond:s => s.age>=40 && s.career && s.career!=='内卫' && !s.has('retired'),
    text:s => '你干不动了。或者说，你不确定自己还想干。手上的事还做得下来，只是每天起床都要多花十分钟说服自己。',
    choices:[
      { t:'收手', r:s => { s.retiredFrom = s.career; s.leaveCareer(); s.flag('retired'); s.add({vit:2,fame:-2,will:2}); return '你把东西收拾好，该交的交回去。最后一天结束的时候，没人给你办什么仪式。'; } },
      { t:'再干几年', r:s => { s.add({wealth:2,vit:-3}); return '你留下了。你说再过几年就收，这话你说了三年。'; } }
    ]
  }
  ,

  /* ───────── 后果：通缉令上的人 ───────── */
  {
    id:'wanted_knock', w:7, once:true, pri:1,
    cond:s => s.has('wanted') && s.age>=16,
    text:s => '门口贴着新的通缉令，画得不太像你，但下面那行字是你干过的事。有人在门外站了一会儿，又走了。',
    choices:[
      { t:'搬家，换个名字', r:s => { s.exile(); s.add({wealth:-2,fars:2,will:2}); return '你换了名字，也换了住处。新邻居只知道你不太爱说话。'; } },
      { t:'花钱把这事压下去', r:s => { if (s.stats.wealth>=3) { s.add({wealth:-3,will:1}); s.flags.delete('wanted'); return '钱递出去，通缉令第二天就撕了。你破财免灾，心里清楚没有第二次。'; } s.add({will:2}); return '你拿着钱袋站了很久，最后还是收了回去。'; } },
      { t:'等人来', r:s => { s.add({will:4}); if (s.chance(0.35)) { s.add({vit:-6}); s.flag('katorga'); return '他们半夜来的，没敲门。你被带走时，桌上那碗汤还热着。'; } return '一个月没人来。你把通缉令揭下来，烧了。'; } }
    ]
  },

  /* ───────── 后果：被你举报的那家人 ───────── */
  {
    id:'informer_returns', w:6, once:true,
    cond:s => s.has('informer') && s.age>=18,
    text:s => '街上有人拦住你。她没骂，也没动手，只是问你：那天晚上你为什么去报告。',
    choices:[
      { t:'说实话：我怕', r:s => { s.add({will:3,fame:1}); return '她听完，看了你很久，说：我也怕。然后走了。'; } },
      { t:'不承认', r:s => { s.add({will:1,fame:-2}); if (s.chance(0.3)) { s.add({vit:-4}); return '她抬手给了你一巴掌，然后被人拉走了。你站在原地，脸上火辣辣的。'; } return '你说她认错人了。她没再说话，转身走了。'; } },
      { t:'给她一点钱', r:s => { if (s.stats.wealth>=1) { s.add({wealth:-1,fame:-1,will:1}); return '她把钱打在地上，走了。你蹲下去一张张捡起来。'; } s.add({will:1}); return '你摸遍口袋，什么也没有。她看了一会儿，走了。'; } }
    ]
  },

  /* ───────── 后果：一直跟着你的人 ───────── */
  {
    id:'hunted_shadow', w:6, once:true, pri:1,
    cond:s => s.has('hunted') && s.age>=16,
    text:s => '这几年你总觉得有人在跟。今天你停下来，转过身，看见街对面那个人也停下了。',
    choices:[
      { t:'走过去问他', r:s => { s.add({will:4}); if (s.chance(0.35)) { s.add({vit:-6}); return '他先动的手。你的肋骨断了一根，他也挂了彩，最后被路人拉开。'; } return '他说：我只是在等你做点什么。然后转身走了。你站在原地很久。'; } },
      { t:'换一座城市', r:s => { s.exile(); s.add({wealth:-2,will:2}); return '你搬走了。第一年你还会回头看，第三年就忘了。'; } },
      { t:'不再回头', r:s => { s.add({will:3,fars:1}); return '你继续往前走。身后的脚步声跟了两条街，然后消失了。'; } }
    ]
  }
  ,

  /* ───────── 通用：寄错的信 ───────── */
  {
    id:'wrong_letter', w:5, once:true,
    cond:s => s.age>=15,
    text:s => '信差把你的名字念错了一个字，但把信留下了。信封上的地址不是你的，笔迹很用力。',
    choices:[
      { t:'拆开看', r:s => { s.add({know:2}); if (s.chance(0.3)) { s.add({fame:-2,will:-1}); return '里面是一封求救信。你把它折好，放回信封，第二天才送回去。'; } return '里面写着一笔欠款的数目和一个日期。你把信送回了正确的地方。'; } },
      { t:'原样退回去', r:s => { s.add({will:1,know:1}); return '你把信交还信差。他道了谢，说这两天出错的信不止一封。'; } },
      { t:'按地址送过去', r:s => { s.add({will:2,fame:1,fars:1}); return '你走了半天把信送到。开门的人愣了一下，说这封信他等了三年。'; } }
    ]
  },

  /* ───────── 通用：集市上的骗子 ───────── */
  {
    id:'market_shark', w:5, once:true, settlement:['town','mobile'],
    cond:s => s.age>=12,
    text:s => '集市上有人围了一圈。中间那个人说，这瓶药能让矿石病「慢下来」，价钱是普通药的三倍。',
    choices:[
      { t:'当场戳穿他', r:s => { s.add({will:2,fame:2}); if (s.chance(0.3)) { s.add({vit:-3}); return '他被说急了，动了手。你们被巡街的人一起拉开。'; } return '围观的人散了。你身上被泼了半瓶。'; } },
      { t:'不吭声，走开', r:s => { s.add({know:1}); return '你走了。走出两条街，还听见他在喊。'; } },
      { t:'跟着学一手', r:s => { s.add({know:3,will:-1}); if (s.chance(0.25)) { s.add({wealth:-2}); return '你花了钱听他说完。到最后发现他自己也不信。'; } return '你听他讲了半小时。他讲的那套话术，后来你听过很多次。'; } }
    ]
  },

  /* ───────── 通用：天灾的预兆 ───────── */
  {
    id:'catastrophe_sign', disaster:1, w:5, once:true,
    cond:s => s.age>=14,
    text:s => '地面开始有规律地颤。老人说是天灾要来，也有人说是远处的矿炸了。',
    choices:[
      { t:'收拾东西就走', r:s => { s.add({fars:2,wealth:-2,will:2}); return '你走了。三天后回来，房子还在，邻居的东西都没了。'; } },
      { t:'留下看情况', r:s => { s.add({will:3}); if (s.chance(0.3)) { s.add({vit:-6,wealth:-2}); return '天灾擦着边上过去了。你的屋顶没了一半。'; } return '什么都没发生。你白紧张了两天。'; } },
      { t:'挨家敲门，叫大家走', r:s => { s.add({fame:3,will:2,wealth:-1}); return '你敲了十几户。走了一半，另一半说你疯了。'; } }
    ]
  },

  /* ───────── 通用：旧识重逢 ───────── */
  {
    id:'old_acquaintance', w:5, once:true,
    cond:s => s.age>=22,
    text:s => '街上有人叫住你，说你不记得他了。你想了想，认出来了——那年你们一起排过队。',
    choices:[
      { t:'请他喝一杯', r:s => { s.add({wealth:-1,fame:1,will:1}); return '你们喝到打烊。他说的事你有一半不记得。'; } },
      { t:'借他一笔钱', r:s => { if (s.stats.wealth>=2) { s.add({wealth:-2,will:2}); return '他收下钱，说下个月还。下个月他没来，后来也没来。'; } s.add({will:1}); return '你摸了摸口袋，说手头也紧。他点点头，说理解。'; } },
      { t:'说认错人了', r:s => { s.add({will:1,fame:-1}); return '他看了你一会儿，说对不起，然后走了。'; } }
    ]
  },

  /* ───────── 通用：名字被写错 ───────── */
  {
    id:'wrong_name', w:4, once:true,
    cond:s => s.age>=16,
    text:s => '办事的窗口把你的名字写错了一个字。他说没关系，反正念起来一样。',
    choices:[
      { t:'要求改回来', r:s => { s.add({will:2,know:1}); return '你等了两个小时，改回来了。窗口后面的人一句话没说。'; } },
      { t:'算了，反正一样', r:s => { s.add({know:1}); return '你就这么拿着走了。后来这份文书你用了很多年。'; } },
      { t:'从此用这个错名字', r:s => { s.add({fars:2,know:2,will:-1}); return '你把这个名字记住了。有些场合，它比原来那个好用。'; } }
    ]
  }
  ,

  /* ───────── 职业线：老兵当教官 ───────── */
  {
    id:'arc_instructor', w:6, once:true,
    cond:s => s.career==='军人' && s.careerTier>=2 && s.age>=34,
    text:s => '部队让你去带新兵。你带的第一批人里，有一个人的站姿跟你当年一模一样。',
    choices:[
      { t:'认真带', r:s => { s.add({fame:3,will:3,know:2}); return '你把能教的都教了。结业那天，那个新兵跑来问：教官，你打过仗吗。'; } },
      { t:'按老规矩，先把人练服', r:s => { s.add({fame:2,vit:1,will:-1}); return '你把他们练到吐。有人恨你，也有人后来专门回来道谢。'; } },
      { t:'申请回前线', r:s => { s.add({will:2,vit:1,fame:-1}); return '你递了申请。批下来的时候，你已经带完第三批了。'; } }
    ]
  },

  /* ───────── 职业线：医者的账 ───────── */
  {
    id:'arc_doctor', w:6, once:true,
    cond:s => s.career==='医者' && s.age>=26,
    text:s => '诊室外面排了很长的队。有个感染者排在最后，手里攥着几张皱巴巴的票子。',
    choices:[
      { t:'照价收', r:s => { s.add({wealth:2,will:-1}); return '他数了三遍，还差一点。你说算了，他反而更难受。'; } },
      { t:'免费看，药也送', r:s => { s.add({fame:3,will:3,wealth:-2}); return '你送了药。他走的时候鞠了一躬，你沒敢受。'; } },
      { t:'只看病，不开药', r:s => { s.add({know:2,will:1}); return '你写了方子，告诉他去哪能领到便宜的药。他点点头，走了。'; } }
    ]
  },

  /* ───────── 职业线：商队领队 ───────── */
  {
    id:'arc_caravan_lead', w:6, once:true,
    cond:s => s.career==='商人' && s.careerTier>=2 && s.age>=28,
    text:s => '有人找你合伙走一趟远路。利润开得很高，路线要穿过两片天灾区，还有一段没有名字的地界。',
    choices:[
      { t:'接', r:s => { s.add({wealth:4,fame:2}); if (s.chance(0.35)) { s.add({wealth:-6,vit:-4}); return '车队在第二片灾区折了一半。你回来的时候，货没剩多少，人还在。'; } return '你们走通了。那一趟的利润，够你歇三年。'; } },
      { t:'只走一半，到第一个城就折返', r:s => { s.add({wealth:2,know:2,will:1}); return '你在第一个城把货出了。合伙人不高兴，但也没说什么。'; } },
      { t:'不接，把路让给别人', r:s => { s.add({fame:1,will:2}); return '你把消息给了另一队人。半年后，听说他们没回来。'; } }
    ]
  },

  /* ───────── 职业线：为谁演奏 ───────── */
  {
    id:'arc_musician', w:5, once:true,
    cond:s => s.career==='乐师' && s.age>=22,
    text:s => '有人出钱请你在一场宴会上演奏。他说，来的人都是「说得上话的人」。',
    choices:[
      { t:'去', r:s => { s.add({wealth:3,fame:2,will:-1}); return '你弹了一整晚。散场时有人拍了拍你的肩，说下次还请你。'; } },
      { t:'不去，去街口给普通人弹', r:s => { s.add({fame:1,will:3,arts:2}); return '你在街口弹到天黑。有人放下了几枚铜币，也有人只是站着听。'; } },
      { t:'去，但弹自己想弹的', r:s => { s.add({arts:3,fame:-1,will:2}); if (s.chance(0.3)) { s.add({wealth:-2}); return '主人家听了一半就让人把帘子拉上了。钱只付了一半。'; } return '你弹完，厅里很安静。有人小声说：这人不太懂事。'; } }
    ]
  },

  /* ───────── 职业线：矿工的肺 ───────── */
  {
    id:'arc_miner_lung', w:6, once:true,
    cond:s => s.career==='矿工' && s.age>=30 && (s.country!=='乌萨斯' || s.place==='远北矿区'),
    text:s => '矿井的医官给你拍了片子。他说，你这肺，不能再下了。',
    choices:[
      { t:'继续下井，钱要紧', r:s => { s.add({wealth:3,vit:-5}); if (s.chance(0.3)) { s.expose(6); return '你又下了三年。第四年的春天，你在井口咳出了血。'; } return '你继续下。咳得越来越厉害，但工钱一分没少。'; } },
      { t:'转地面工', r:s => { s.setCareer(['乌萨斯','维多利亚'].includes(s.country) ? '工人' : '工匠',0); s.add({vit:-1,know:2,wealth:-1}); return '你转到地面，修绞车、看轨道。钱少了，咳嗽也少了。'; } },
      { t:'离矿，去别处找活', r:s => { s.exile(); s.add({will:3,wealth:-2}); return '你离开了矿上。走出矿区那天，风把煤灰吹得漫天都是。'; } }
    ]
  }
  ,

  /* ───────── 兜底：总得找口饭吃 ───────── */
  {
    id:'no_career_fallback', careerEntry:true, w:8, once:true, pri:1,
    cond:s => s.age>=22 && (!s.career || s.career==='流民') && !s.has('retired'),
    text:s => '你已经不算年轻了，还没有一行是正经的。母亲托人问了几处，说先干着，别挑了。',
    choices: s => {
      const pool = ((COUNTRIES[s.country] || {}).careers || ['工匠'])
        .filter(k => !CAREERS[k] || !CAREERS[k].rare)
        .filter(k => {
          const lc = localCareer(s.country, k);
          if (!lc) return true;
          if (lc.estate && lc.estate !== s.estate) return false;
          if (lc.places && !lc.places.includes(s.place)) return false;
          if ((s.stats[lc.gate.stat] || 0) < lc.gate.min) return false;
          return true;
        })
        .filter(k => !(k === '军人' && s.country === '乌萨斯' && s.infected))
        /* 逃兵不进军队 */
        .filter(k => !(k === '军人' && s.has('deserter')));
      const pick = pool;
      const c = pick[Math.floor(s.rng() * pick.length)] || '流民';
      return [
        { t: '去' + (CAREERS[c] ? CAREERS[c].stages[0] : c), r: st => { st.setCareer(c, 0); st.add({ will: 1, wealth: 1 }); return '你去了。第一天没出什么岔子，第二天也没有。'; } },
        { t: '再等等，看有没有别的', r: st => { st.add({ will: 2, wealth: -1 }); return '你等了半年。托人问过的那些地方，都换了人。'; } },
        { t: '自己找活，不靠人介绍', r: st => { st.setCareer('流民', 0); st.add({ fars: 2, will: 2 }); return '你开始自己找活。哪里有活就往哪里去，一天一结。'; } }
      ];
    }
  }
  ,

  /* ───────── 体检单上的结晶 ───────── */
  {
    id:'infected_checkup', w:6, once:true,
    cond:s => s.infected && s.age>=16,
    text:s => '卫生所让你每季度来一次。这次医生看片子看了很久，说：比上次大了一点。',
    choices:[
      { t:'按医嘱吃药', r:s => { s.cure(6); s.add({wealth:-2,will:2}); return '药很苦，你按时吃。片子上的阴影没有再大。'; } },
      { t:'问还能撑多久', r:s => { s.add({know:2,will:-1}); return '医生没有给数字。他说：看你怎么过。'; } },
      { t:'不治了，把钱留给家里', r:s => { s.add({wealth:2,will:-2}); return '你拿了药出门，转头就退了。那笔钱后来买了过冬的柴。'; } }
    ]
  },

  /* ───────── 被辞退 ───────── */
  {
    id:'infected_jobless', w:7, once:true,
    cond:s => s.infected && s.career && s.age>=18 && !careerIn(['游击队员','流民','拾荒','匪徒','佣兵','军人','整合运动','图林追随者','起义矿工','学生'])(s),
    text:s => '管事的把你叫到一边。他没说「开除」，只说「先回去歇一阵」。你看见他桌上放着一张新的体检表，姓名栏旁边画了一个圈。',
    choices:[
      { t:'争，把话说清楚', r:s => { s.add({will:3,fame:1}); if (s.chance(0.4)) { s.add({wealth:-2}); s.leaveCareer(); s.setCareer('流民',0); return '你争到最后，他把体检表推过来：结果不干净，工位不能留。你走的时候，工位已经被收拾干净了。'; } return '你把话说完。他把表收起来，让你先回班；从此没人再提这件事。'; } },
      { t:'走，不吵', r:s => { s.setCareer('流民',0); s.add({will:2,fars:1}); return '你把工牌放在桌上就走了。走出去才发现，外面也没有多少地方愿意要你。'; } },
      { t:'去问哪里能治', r:s => { if (s.year < 1094) { s.add({will:1}); return '你打听了一圈，没有人听说过这个名字。'; } s.flag('rhodes'); s.add({will:2,know:1}); return '有人告诉你去找罗德岛的办事处。办事处的人给你登记，说先做点轻活，药可以记账。'; } }
    ]
  }
  ,

  /* ───────── 转型：工人转工头 ───────── */
  {
    id:'switch_foreman', careerEntry:true, w:5, once:true,
    cond:s => s.career==='工人' && s.age>=30,
    text:s => '车间要选一个带班的人。上头看中了你，工友们也在看你。',
    choices:[
      { t:'当，按上头的规矩来', r:s => { s.setCareer('工头',0); s.add({wealth:2,fame:1,will:-1}); return '你戴上了不一样的帽子。第一天，就有人在你面前把该说的咽了回去。'; } },
      { t:'当，但替工友说话', r:s => { s.setCareer('工头',0); s.add({fame:3,will:3,wealth:-1}); if (s.chance(0.3)) { s.add({wealth:-2}); return '你替他们争了一次停工，被扣了一个月奖金。工友们自己凑钱补给了你。'; } return '你定了一条规矩：出事先停手。上面不满意，但事故少了一半。'; } },
      { t:'不当，还是干活省心', r:s => { s.add({will:1,know:1}); return '你推了。第二天，位置给了别人，你照旧站在原来的工位上。'; } }
    ]
  }
  ,

  /* ───────── 罗德岛医疗队 ───────── */
  {
    id:'arc_medic_rhodes', w:5, once:true,
    cond:s => s.career==='医者' && s.age>=24 && !s.has('rhodes'),
    text:s => '一支医疗队路过这里。他们给感染者看病，不收钱，只登记名字。带队的问你，要不要跟他们走一段。',
    choices:[
      { t:'跟他们走', r:s => { s.flag('rhodes'); s.add({know:3,will:3,fame:2}); return '你跟着走了三个月。学到的比过去三年多，见到的也比过去三年多。'; } },
      { t:'不去，但留下帮忙几天', r:s => { s.add({know:2,fame:1,will:1}); return '你帮了五天。他们走的时候，留了一箱药和一本手抄的册子。'; } },
      { t:'问他们图什么', r:s => { s.add({know:2,will:1}); return '带队的人想了想，说：图有一天不用再登记名字。'; } }
    ]
  }
  ,

  /* ───────── 晋升：授衔 ───────── */
  {
    id:'promo_ceremony', w:7, once:true, pri:1,
    cond:s => s.career && s.careerTier>=1 && s.careerTier<3 && s.age>=20 && (s.careerTier+1)*6 <= s.year - s.careerSince && !careerIn(['流民','拾荒'])(s),
    text:s => careerIn(['军人','骑士','卫士','藩士'])(s)
      ? '授衔的仪式很短。念到你的名字时，你出列，站定，接过那副新的肩章。台下的人鼓掌，也有人在看表。'
      : '评级的单子贴在墙上。念到你的名字时，你走过去，在一栏空格里签了字，换了一张新的工牌。旁边的人低头看自己的手。',
    choices:[
      { t:'照规矩来', r:s => { if (s.promote(true)) { s.add({fame:2,will:1}); return careerIn(['军人','骑士','卫士','藩士'])(s) ? '你敬了礼。仪式结束后，旧肩章被收走，谁也没多看一眼。' : '你签了字。旧工牌被收走，新的那张压在桌上，还带着塑封的味道。'; } s.add({will:2}); return '你照规矩做了。后来名单改了，这次没轮到你。'; } },
      { t:'说两句，谢一下带你的人', r:s => { s.add({fame:1,will:2,know:1}); if (s.promote(true)) return '你说了三句话。带你的人站在后排，没抬头。'; s.add({fame:1}); return '你说了几句。台下有人点头，名单还是没动。'; } }
    ]
  },

  /* ───────── 晋升：考核 ───────── */
  {
    id:'promo_exam', w:6, once:true, pri:1,
    cond:s => s.career && s.careerTier>=1 && s.careerTier<3 && s.age>=22 && (s.careerTier+1)*6 <= s.year - s.careerSince && !careerIn(['流民','拾荒'])(s),
    text:s => careerIn(['军人','骑士','卫士','藩士'])(s)
      ? '上头要考一次：理论、实操，还有一场面试。考过的人往前挪一格，考不过的回去再干一年。'
      : '厂里要评一次级：考工、看活，再加一场面试。评上去的换牌子，评不上去的明年再来。',
    choices:[
      { t:'认真准备', r:s => { s.add({know:2,will:1}); return s.promote(true) ? '你考过了。卷子后来被人翻出来，说你那道题答得比标准答案还细。' : '你没考过。差的不多，但也没人告诉你差在哪。'; } },
      { t:'托人打听考题', r:s => { s.add({wealth:-2,fame:1}); if (s.chance(0.55) && s.promote(true)) return '题目提前拿到了。你答得很顺，考官多看了你一眼。'; s.add({will:1}); return '钱花了，题没拿到。考场上你看见的题目和听说的一点都不一样。'; } }
    ]
  }
  ,

  /* ───────── 日常：面包房前排队 ───────── */
  {
    id:'daily_bread_queue', w:4, once:true, notTags:['farm'],
    cond:s => s.age>=8 && s.age<=70 && ['town','mobile'].includes(s.settlement || 'town'),
    text:s => '面包房前排了半条街。轮到你前面那个人时，柜台上说今天的份额没了。他站着没动，后面的人开始敲窗户。',
    choices:[
      { t:'把手里那份分他一半', r:s => { s.add({ will:2, fame:1, vit:-1 }); return '他接过去，说了声谢谢，掰了一半又塞回给你。'; } },
      { t:'挤到前面去问还有没有', r:s => { s.add({ vit:1, will:1, fame:-1 }); if (s.chance(0.4)) return '伙计从底下摸出两个，塞给你，让你别声张。'; return '伙计说没了，把窗板放下来。你站了一会儿才走。'; } },
      { t:'转身去别家', r:s => { s.add({ fars:1, wealth:-1 }); return '你走了三条街，在另一家买到更贵的。'; } }
    ]
  },

  /* ───────── 日常：走失的孩子 ───────── */
  {
    id:'daily_lost_child', w:3, once:true,
    cond:s => s.age>=12 && s.age<=70,
    text:s => '一个孩子在路口站着，不哭，也不动。问他家在哪，他指了指西边，又说不是。',
    choices:[
      { t:'带他挨条街找', r:s => { s.add({ will:3, vit:-1, fame:1 }); return '找到第三条街，一个女人从门里冲出来，抱着他就打了两下屁股。'; } },
      { t:'把他送到纠察那儿', r:s => { s.add({ know:1, fars:1 }); return '纠察问了几个问题，在本子上记了一行，让他坐在长凳上等。'; } },
      { t:'给他买个饼，先走开', r:s => { s.add({ wealth:-1, will:1 }); return '你走开十几步，回头看，他还站在原地啃饼。'; } }
    ]
  },

  /* ───────── 日常：发工钱 ───────── */
  {
    id:'daily_payday', w:4, once:false,
    cond:s => careerIn(['工人','工匠','矿工'])(s) && s.age>=16,
    text:s => '发工钱的时候，账房说这个月要扣「工具磨损」。扣下来的数，比一个月的饭钱还多。',
    choices:[
      { t:'当场问清楚', r:s => { s.add({ will:3, fame:1 }); if (s.chance(0.45)) { s.add({ wealth:3 }); return '账房翻了两页账，说算错了，把钱补给你。'; } s.add({ wealth:-1 }); return '账房把笔一放，说下个月再说。旁边的人拉了你一把。'; } },
      { t:'不吭声，领了就走', r:s => { s.add({ wealth:-2, will:-1 }); return '你把钱收进衣里。回家路上算了三遍，还是差。'; } },
      { t:'拉着几个人一起去找工头', r:s => { s.add({ will:2, fame:2, wealth:1 }); if (s.chance(0.4)) { s.add({ fame:-2 }); return '工头答应了，第二天名单上你的名字被圈了一下。'; } return '工头把磨损费免了，说是「下不为例」。'; } }
    ]
  },

  /* ───────── 日常：牙兽进村 ───────── */
  {
    id:'daily_stray_beast', w:3, once:false, notTags:['court','noble','industry'],
    cond:s => ['wild','town'].includes(s.settlement || 'wild') && s.age>=10,
    text:s => '一头牙兽在村边的垃圾堆里翻东西。它瘦得能看见肋骨，看见人也不跑，只是抬起头。',
    choices:[
      { t:'把它赶走', r:s => { s.add({ vit:1, will:1 }); return '你扔了块石头。它退了两步，又回来，最后还是走了。'; } },
      { t:'扔点吃的过去', r:s => { s.add({ wealth:-1, will:2 }); return '它吃完，在门口趴了一夜，天亮不见了。'; } },
      { t:'叫上几个人一起处理', r:s => { s.add({ vit:2, fame:1, will:-1 }); return '你们把它围到墙角。有人动了手，你没看。'; } }
    ]
  },

  /* ───────── 维多利亚：换班 ───────── */
  {
    id:'daily_vic_shift', w:4, once:false,
    cond:s => s.country==='维多利亚' && careerIn(['工人','工匠'])(s) && s.age>=16,
    text:s => '工头问谁愿意接夜班。夜班多给三成，代价是白天睡不着。举手的只有两个，其中一个第二天没来。',
    choices:[
      { t:'接夜班', r:s => { s.add({ wealth:3, vit:-3, will:1 }); return '你接了。第三个星期开始，白天躺在床上，听见机器声就以为自己在车间。'; } },
      { t:'不接，按时下班', r:s => { s.add({ vit:1, will:1 }); return '你按时走了。第二天工头把夜班排给了别人。'; } },
      { t:'提议两个人轮着来', r:s => { s.add({ know:2, fame:2, will:1 }); if (s.chance(0.5)) return '工头想了想，同意了。后来这个办法被别的车间学去了。'; s.add({ fame:-1 }); return '工头说你多事。夜班还是排给了你。'; } }
    ]
  },

  /* ───────── 莱塔尼亚：琴房 ───────── */
  {
    id:'daily_lei_lesson', w:3, once:false,
    cond:s => s.country==='莱塔尼亚' && careerIn(['乐师','学者','学生','术师'])(s) && s.age>=14,
    text:s => '一个孩子趴在琴房窗外听了半个下午。他的手指在窗台上按着，像在按键。',
    choices:[
      { t:'开门让他进来', r:s => { s.add({ will:2, fame:2, wealth:-1 }); return '他弹得比你想的好。走的时候鞠了一躬，说下次还来。'; } },
      { t:'把窗关上', r:s => { s.add({ know:1, will:-1 }); return '你把窗关上，安静了。练到天黑，那段总觉得少了点什么。'; } },
      { t:'给他一张谱子', r:s => { s.add({ know:2, fame:1 }); return '他捧着谱子跑回家。第二天，那张纸被折得起了毛边。'; } }
    ]
  },

  /* ───────── 哥伦比亚：试药 ───────── */
  {
    id:'daily_col_trial', w:3, once:false,
    cond:s => s.country==='哥伦比亚' && s.age>=16 && !s.infected,
    text:s => '实验室在招「健康志愿者」。报酬是三个月的工钱，条件是一周内不能离开观察室。',
    choices:[
      { t:'报名', roles:['civilian','student','noble','infected','retired'], r:s => { s.add({ wealth:4, vit:-3 }); s.expose(4); return '你在观察室待了七天。出来时手背上多了个针眼，账上多了三个月的钱。'; } },
      { t:'打听一下之前的人', r:s => { s.add({ know:2, fars:2 }); if (s.chance(0.5)) { s.add({ vit:-1 }); return '你问到的两个人都不肯细说，其中一个说话时一直在抖腿。'; } s.add({ wealth:1 }); return '你打听下来，觉得还算靠谱，报了名。'; } },
      { t:'不接', r:s => { s.add({ will:1 }); return '你没去。那天晚上，隔壁有人收拾东西去排队了。'; } }
    ]
  },

  /* ───────── 谢拉格：山路 ───────── */
  {
    id:'daily_she_road', w:3, once:false,
    cond:s => s.country==='谢拉格' && s.age>=14,
    text:s => '山口的路被雪压塌了一段。商队堵在下面，有人说绕路要多走三天，有人说干脆等雪化。',
    choices:[
      { t:'帮着清路', r:s => { s.add({ vit:-2, will:2, fame:1 }); return '你们挖了半天。雪下面是一整块滑下来的冻土，只能用镐一点点敲。'; } },
      { t:'带商队走小路', r:s => { s.add({ fars:3, know:1, wealth:2 }); return '你带他们从旧路绕。三天后到镇口，领队的多给了你一份钱。'; } },
      { t:'掉头回镇', r:s => { s.add({ wealth:-1, will:1 }); return '你回了镇子。等山口通了，已经是半个月以后。'; } }
    ]
  }
  ,

  /* ───────── 源石技艺：觉醒 ───────── */
  {
    id:'arts_work', w:4, once:false,
    cond:s => s.stats.arts>=70 && s.age>=16 && s.age<=60,
    text:s => '有人找上门，说矿上有个地方「不干净」，想请你去看一眼。价钱开得不低，只是没人愿意跟你一起下去。',
    choices:[
      { t:'下去看', r:s => { s.add({ wealth:4, arts:2, vit:-2 }); s.expose(5); if (s.risk(0.15)) { s.die('死在矿下，源石技艺反噬'); return '你把手伸进那片黑里，然后黑顺着你的手爬上来了。'; } return '你下去，把那一小团东西引到废巷里烧了。上来时腿在抖。'; } },
      { t:'只收一半的定钱，不干活', r:s => { s.add({ wealth:2, fame:-1 }); return '你收了钱，说这活干不了。对方骂了几句，没追。'; } },
      { t:'带个人一起下去', r:s => { s.add({ wealth:3, fame:1, vit:-1 }); s.expose(4); return '你带了个胆子大的。他全程没说话，上来后说你俩谁也不欠谁。'; } }
    ]
  }
  ,
  ...THRESHOLD_EVENTS
  ,

  /* ───────── 看见一个人死 ───────── */
  {
    id:'witness_death', w:5, once:true,
    cond:s => s.age>=14 && s.age<=70,
    text:s => '一辆运货的车翻了，压住了路边一个人。他还在动，声音不大。围着的人越来越多，没有人上前。',
    choices:[
      { t:'上去把人拉出来', r:s => { s.add({ will:-3, vit:-2, know:1 }); if (s.chance(0.5)) { s.add({ will:-2 }); return '你拉的时候，他的手抓着你的袖子。等你好不容易把他拖出来，人已经不动了。'; } return '你把人拖出来，他喘了两口气，又被抬走了。你手上一股铁味。'; } },
      { t:'转身走开', r:s => { s.add({ will:-2, fars:1 }); return '你走了。走出半条街，才发现自己一直在听那点声音还在不在。'; } },
      { t:'去叫人来抬', r:s => { s.add({ will:-1, fame:1 }); return '你跑去找人。回来的时候，围的人更多了，地上只剩一片黑。'; } }
    ]
  }
  ,

  /* ───────── 发工钱那天 ───────── */
  {
    id:'payday_feast', w:5, once:false,
    cond:s => careerIn(['工人','矿工','农人','工匠','军人','商人'])(s) && s.age>=16 && s.age<=60,
    text:s => '发工钱的日子。钱不多，但今天可以自己说了算——是存着，还是吃顿好的。',
    choices:[
      { t:'吃顿好的', r:s => { s.add({ vit:3, will:1, wealth:-1 }); return '你去了街角那家店，点了一份带肉的。吃完走回去的路上，觉得腿脚轻了些。'; } },
      { t:'存起来', r:s => { s.add({ wealth:3, vit:-1 }); return '你把钱收进罐子里。晚饭还是老样子。'; } },
      { t:'寄回家里', r:s => { s.add({ fame:2, will:2, wealth:-1 }); return '你把钱寄回去。回信只有一行字：收到了，别乱花。'; } }
    ]
  },

  /* ───────── 换个大点的房子 ───────── */
  {
    id:'trader_house', w:5, once:true,
    cond:s => s.country==='乌萨斯' && s.career==='商人' && s.stats.wealth>=8,
    text:s => '账上终于有余钱了。管事的问：是要换个大点的宅子，还是把钱再投进铺子。',
    choices:[
      { t:'换宅子', r:s => { s.add({ vit:3, fame:2, wealth:-3 }); return '新宅子有院子，冬天能晒到太阳。你发现自己睡得比以前沉。'; } },
      { t:'再投铺子', r:s => { s.add({ wealth:4, vit:-1 }); return '你添了两间铺面。夜里算账算到很晚。'; } },
      { t:'搬去乡下，图个清静', r:s => { s.place='乡下'; s.add({ vit:4, will:2 }); return '你把铺子交给别人，自己在乡下买了块地。'; } , when:s => s.place!=='乡下' }
    ]
  }
  ,

  /* ───────── 身体垮了 ───────── */
  {
    id:'body_breakdown', w:5, once:false,
    cond:s => s.stats.vit<=32 && s.age>=16 && s.age<=65 && (s.career !== '内卫' || s.country === '乌萨斯'),
    text:s => {
      if (s.career === '内卫') return '这具身体开始出故障。先是持续的咳，后来是视野边缘发黑。值房的医官只问了一句：还能不能用。';
      const who = perspectiveOf(s.career) === 'combat' ? '同伴'
        : perspectiveOf(s.career) === 'labor' ? '工友'
        : perspectiveOf(s.career) === 'trade' ? '同行'
        : s.career ? '熟人' : '邻居';
      return '你开始咳，先是早上，后来一整天。干重活的时候眼前会黑一下。' + who + '说：去看看，别拖着。';
    },
    choices:[
      { t:'去看大夫，抓药', r:s => { s.add({ wealth:-2, vit:4, know:1 }); return '大夫听了一会儿，说：肺里有声音。给你抓了药，让你少干重活。'; } },
      { t:'歇半个月', r:s => { s.add({ wealth:-3, vit:5, will:1 }); return '你歇了半个月。钱少了，人能喘上气了。'; } },
      { t:'硬撑', r:s => { s.add({ vit:-3, wealth:1, will:2 }); return '你继续干。晚上咳得更厉害，你把声音压在枕头里。'; } }
    ]
  }
  ,

  /* ───────── 职业日常：战斗类 ───────── */
  {
    id:'career_drill', w:6, once:false,
    cond:s => s.career && perspectiveOf(s.career) === 'combat' && s.age>=16 && s.age<=55,
    text:s => '队里加练。天没亮就集合，跑完再练对练，练完还有人要求把动作拆开重来一遍。',
    choices:[
      { t:'跟着练到底', r:s => { s.add({ vit:3, will:2, fame:1 }); return '你练到最后。第二天起床时，浑身都疼。'; } },
      { t:'应付完就走', r:s => { s.add({ vit:1, fars:1, will:-1 }); return '你应付完就走了。教的人看了你一眼，没说什么。'; } },
      { t:'去带新来的', r:s => { s.add({ fame:2, will:2, vit:-1 }); return '你去带新兵。他们比你当年听话。'; } }
    ]
  },

  /* ───────── 职业日常：体力类 ───────── */
  {
    id:'career_shift', w:6, once:false,
    cond:s => s.career && perspectiveOf(s.career) === 'labor' && s.age>=16 && s.age<=58,
    text:s => '班里有人请假，位置空着。工头问：你顶不顶。顶了就多一份工钱，也少一夜觉。',
    choices:[
      { t:'顶这一班', r:s => { s.add({ wealth:2, vit:-2, will:1 }); return '你顶了。交班的时候，天已经亮了。'; } },
      { t:'不顶，回家睡', r:s => { s.add({ vit:2, wealth:-1 }); return '你没顶。回去睡了整整一天。'; } },
      { t:'顶半班，剩下叫人', r:s => { s.add({ fars:2, wealth:1 }); return '你顶了半班，又拉了个人来。工头没说什么。'; } }
    ]
  },

  /* ───────── 职业日常：行商类 ───────── */
  {
    id:'career_deal', w:6, once:false,
    cond:s => s.career && perspectiveOf(s.career) === 'trade' && s.age>=16 && s.age<=60,
    text:s => '有人上门谈生意：一批货，价钱压得很低，来路不太干净。他等着你点头。',
    choices:[
      { t:'接下来', r:s => { s.add({ wealth:4, fame:-1, will:-1 }); if (s.chance(0.2)) { s.add({ wealth:-3, fame:-2 }); return '货被扣了。你赔了钱，还挨了一顿问。'; } return '你接了。货转手很快，钱也来得快。'; } },
      { t:'压价，只接一半', r:s => { s.add({ wealth:2, know:1 }); return '你只接了一半，价钱还压了一成。对方笑着骂了一句。'; } },
      { t:'不接', r:s => { s.add({ fame:1, will:1 }); return '你没接。他走了，走之前说：你会后悔的。'; } }
    ]
  },

  /* ───────── 职业日常：文职类 ───────── */
  {
    id:'career_study', w:6, once:false,
    cond:s => s.career && perspectiveOf(s.career) === 'mind' && s.age>=16 && s.age<=60,
    text:s => '手头这份东西看不完。灯油还剩小半瓶，天亮之前，你要么看完，要么放下。',
    choices:[
      { t:'通宵看完', r:s => { s.add({ know:3, vit:-2, will:2 }); return '你看完了。天亮的时候，眼睛发花，但心里清楚。'; } },
      { t:'去问懂的人', r:s => { s.add({ know:2, fame:1 }); return '你去找人问。对方讲了两句，比你自己啃一夜管用。'; } },
      { t:'放下，睡觉', r:s => { s.add({ vit:1, will:-1 }); return '你放下了。第二天再看，还是那些字。'; } }
    ]
  },

  /* ───────── 职业日常：边缘类 ───────── */
  {
    id:'career_hustle', w:6, once:false,
    cond:s => s.career && perspectiveOf(s.career) === 'margin' && s.age>=14 && s.age<=55,
    text:s => '今天的钱还没着落。街上有活，也有坑；有人愿意带你一把，也要分你一半。',
    choices:[
      { t:'跟着干一天', r:s => { s.add({ wealth:2, vit:-1, fars:1 }); if (s.chance(0.15)) { s.add({ vit:-3, wealth:-1 }); return '活干完了，钱被抽走大半。你还挨了一下。'; } return '你干了一天，分到一点钱。够明天。'; } },
      { t:'自己去捡能卖的', r:s => { s.add({ wealth:1, fars:2, vit:-1 }); return '你翻了一天，捡到几样能卖的。'; } },
      { t:'去帮人跑腿', r:s => { s.add({ fame:2, know:1 }); return '你替人跑了几趟腿。钱不多，但认识了人。'; } }
    ]
  },

  /* ───────── 调令：工作变动就该跟着走 ───────── */
  {
    id:'career_transfer', w:5, once:false,
    cond:s => s.career && careerIn(['军人','文官','工人','矿工'])(s) && s.age>=18 && s.age<=52 && inYears(1085, 1103)(s),
    text:s => '调令下来了：调你去别处。文书上写的是「工作需要」，落款盖着章。家里的事、手上的活，都得放下。',
    choices:[
      { t:'服从调令', r:s => {
          const list = migrationPlacesAt(s.country, s.year).filter(p => p !== s.place);
          const to = list[Math.floor(s.rng() * list.length)] || s.place;
          if (s.country !== '谢拉格') s.district = '';
          s.place = to;
          s.lastMoveYear = s.year;
          s.settlement = settlementForPlace(s.country, to);
          s.flag('transferred');
          if (s.career === '军人' && to === '圣骏堡') s.flag('guard');
          s.add({ wealth:1, will:2, fars:1 });
          return '你收拾了东西，去了' + to + '。到了才发现，这边的事和那边差不多。';
        } },
      { t:'找人说说，留下', r:s => { s.add({ wealth:-2, fame:1, will:-1 }); return '你去说了几句好话，递了点东西。调令撤了。'; } },
      { t:'不去了，辞掉这份差事', r:s => { const wasMilitary = s.career === '军人'; const wasClerk = s.career === '文官'; s.leaveCareer(); s.setCareer('流民', 0); s.add({ will:2, wealth:-2 }); return wasMilitary ? '你把差事辞了。走出营门的时候，觉得轻，也空。' : wasClerk ? '你把差事辞了。走出衙门的时候，觉得轻，也空。' : '你把差事辞了。走出工棚的时候，觉得轻，也空。'; } }
    ]
  }
  ,

  /* ───────── 驻京调令：军人被调去圣骏堡 ───────── */
  {
    id:'career_guard_transfer', w:6, once:true, pri:2,
    cond:s => s.country==='乌萨斯' && s.career==='军人' && s.place!=='圣骏堡' && inYears(1098, 1102)(s) && s.age>=20,
    text:s => '调令下来了：抽调一批人进京驻防。文书上写的是「近卫军序列补员」，落款盖着章。去的人不多，回来的更少。',
    choices:[
      { t:'去圣骏堡', when:s => s.place!=='圣骏堡', r:s => { s.place='圣骏堡'; s.flag('guard'); s.add({will:3,fame:2,wealth:1}); return '你进了京。城比你想的干净，也比你想的冷。'; } },
      { t:'托人换成别处', r:s => { s.add({wealth:-2,fars:2}); return '你托了人，调令换成了别处。送信的人说：这算你欠我一个人情。'; } },
      { t:'退伍', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({will:1,wealth:-1}); return '你不去了。军装脱下来的时候，比穿上时轻。'; } }
    ]
  }
  ,

  /* ───────── 标签 · 商队 ───────── */
  {
    id:'tag_trade_caravan', w:6, once:false, cityTags:['trade'],
    cond:s => ['乌萨斯','维多利亚'].includes(s.country) && s.age>=13 && s.age<=64,
    text:s => '一支商队在城里歇脚，缺人卸货。管事的人在街口喊：干一天，日结，管一顿饭。',
    choices:[
      { t:'去扛货', r:s => { s.add({wealth:2,vit:-1}); return '你扛了一天。晚上结钱的时候，手心磨破了。'; } },
      { t:'帮着记数', r:s => { s.add({know:2,wealth:1}); return '你记数。管事的人看你写得快，多给了一点。'; } },
      { t:'不去', r:s => { s.add({will:1}); return '你没去。商队第二天早上就走了。'; } }
    ]
  },

  /* ───────── 标签 · 工厂 ───────── */
  {
    id:'tag_industry_shift', w:6, once:false, cityTags:['industry'],
    cond:s => ['乌萨斯','维多利亚'].includes(s.country) && s.age>=14 && s.age<=60,
    text:s => '厂里赶工，临时招人。工头说：不用你会什么，跟着搬就行，别碰机器。',
    choices:[
      { t:'跟着搬', r:s => { s.add({wealth:2,vit:1}); s.expose(4); return '你搬了一夜。机器一直在响。'; } },
      { t:'多问一句这活干什么', r:s => { s.add({know:2,fars:1}); return '工头说：不该问的别问。你还是看了两眼。'; } },
      { t:'走开', r:s => { s.add({fars:1}); return '你走了。厂门口又围上了一批人。'; } }
    ]
  },

  /* ───────── 标签 · 宫廷 ───────── */
  {
    id:'tag_court_case', w:6, once:false, cityTags:['court'],
    cond:s => ['乌萨斯','维多利亚'].includes(s.country) && s.age>=16,
    text:s => '今天开庭，门口围了人。说是审一个把名单交出去的人，也审一个不肯交的人。',
    choices:[
      { t:'挤进去听', r:s => { s.add({know:2,fars:1}); return '你听了一上午。判词很长，你只记住一句：依法。'; } },
      { t:'把听到的传给外面的人', r:s => { s.add({fame:2,fars:1}); if (s.chance(0.2)) { s.add({fame:-2}); return '你传得太快，被门口的人盯上了。'; } return '你把里面的话一句句传出去。外面的人越围越多。'; } },
      { t:'走开', r:s => { s.add({will:1}); return '你走了。审到天黑才散。'; } }
    ]
  },

  /* ───────── 标签 · 军镇 ───────── */
  {
    id:'tag_military_levy', w:6, once:false, cityTags:['military'],
    cond:s => ['乌萨斯','维多利亚'].includes(s.country) && s.age>=16 && s.age<=50 && !careerIn(['军人','内卫'])(s),
    text:s => '城防要征用民居放东西，也顺便招几天短工。带队的人说：不白干，给钱。',
    choices:[
      { t:'去干几天', r:s => { s.add({wealth:2,vit:1,will:1}); return '你搬了三天箱子。箱子很沉，没人告诉你里面是什么。'; } },
      { t:'去问要征多久', r:s => { s.add({know:2,fars:1}); return '回答是：看情况。你把这个回答记住了。'; } },
      { t:'把自家门堵上', r:s => { s.add({will:2,fame:-1}); return '你把门堵了。他们没再来。'; } }
    ]
  },

  /* ───────── 标签 · 农庄 ───────── */
  {
    id:'tag_farm_harvest', w:6, once:false, cityTags:['farm'], settlement:['town','wild'],
    cond:s => ['乌萨斯','维多利亚'].includes(s.country) && s.age>=12,
    text:s => '到了收的时候，人手不够。地头上有人喊：来帮忙的，管饭，按天算钱。',
    choices:[
      { t:'下地', r:s => { s.add({vit:2,wealth:1}); return '你干到天黑。腰直不起来，但饭是热的。'; } },
      { t:'帮着看秤', r:s => { s.add({know:1,wealth:1,fars:1}); return '你看秤。有人想让你少报两斤，你没答应。'; } },
      { t:'不去', r:s => { s.add({will:1}); return '你没去。地头上的人一直喊到中午。'; } }
    ]
  }
  ,

  /* ───────── 标签 · 贵族宅邸 ───────── */
  {
    id:'tag_noble_salon', w:6, once:false, cityTags:['noble'],
    cond:s => ['乌萨斯','维多利亚'].includes(s.country) && s.age>=14,
    text:s => '宅邸今晚办沙龙，缺端盘子的、也缺站门口的。管事的人说：别乱看，别乱说话，工钱照给。',
    choices:[
      { t:'去端盘子', r:s => { s.add({wealth:2,fame:1,know:1}); return '你端了一晚上。听见的比看见的多——有人提了三个名字，语气都不太好。'; } },
      { t:'站门口听', r:s => { s.add({fars:2,know:1}); return '你站在门口。进来的人互相打量，出门的人互相点头。'; } },
      { t:'不去', r:s => { s.add({will:1}); return '你没去。宅邸的灯亮到后半夜。'; } }
    ]
  },

  /* ───────── 标签 · 提亲 ───────── */
  {
    id:'tag_noble_match', w:5, once:false, cityTags:['noble'],
    cond:s => ['乌萨斯','维多利亚'].includes(s.country) && s.age>=18 && s.age<=40,
    text:s => '有人在替两家说亲，说得热闹。媒人路过你身边，上下打量了一眼，问：你家里是做什么的。',
    choices:[
      { t:'照实说', r:s => { s.add({know:1,will:1}); return '你说完，她点点头，走了。第二天有人来打听你的名字。'; } },
      { t:'含糊过去', r:s => { s.add({fars:2,fame:1}); return '你说得含糊。她笑了一下，说：你倒会说话。'; } },
      { t:'走开', r:s => { s.add({will:1,fars:1}); return '你走开了。后面的话你没听见。'; } }
    ]
  },
  /* ───────── 毕业衔接：学生/学者走向社会 ───────── */
  {
    id:'scholar_graduation', careerEntry:true, w:8, once:true, pri:3,
    cond:s => careerIn(['学生','学者'])(s) && s.age>=18 && s.age<=28,
    text:s => s.career === '学生'
      ? '结业的日子到了。学院没有办典礼，只把一张纸和一枚旧徽章放在桌上。窗外的街上，招工的、招兵的、招学徒的都支着摊子。'
      : '你在学院待了几年，论文、助教、旧书堆到天花板。现在轮到你决定：留下，还是出去。',
    choices:[
      { t:'留校，继续读书', r:s => { if (s.career !== '学者') { s.leaveCareer(); s.setCareer('学者',0); } s.add({know:3,fame:1,will:2}); return '你留下了。工资不高，书架够高；你知道每一层放的是什么。'; } },
      { t:'去商行做事', r:s => { s.leaveCareer(); s.setCareer('商人',0); s.add({wealth:3,know:2}); return '你去了商行。第一个月算错了两笔账，第三个月开始替别人看账。'; } },
      { t:'进官署', r:s => { s.leaveCareer(); s.setCareer('文官',0); s.add({know:2,fame:2,will:1}); return '你进了官署。公文比论文厚，改起来也比论文慢。'; } },
      { t:'离开学院，自己找路', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:2}); return '你把书卖了，换了一张车票。学院的门在身后合上，没有声音。'; } }
    ]
  },
  
/* ───────── 自动播报：不幸（无选项，直接大减） ───────── */
  {
    id:'bad_work_accident', w:1, once:true,
    choices:[],
    cond:s => s.age>=16 && s.age<=58 && !!s.career,
    text:s => {
      if (careerIn(['军人','佣兵'])(s)) return '训练结束往回走，脚下的踏板断了。你从坡上滚下去，带队的还扣了你三天的补给。（体魄 -8，财富 -3）';
      if (careerIn(['商人','文官','议员'])(s)) return '你去仓库验货，木梯断了一级。货没摔坏，人摔坏了；这趟生意的钱也垫进去了。（体魄 -7，财富 -4）';
      if (careerIn(['学者','学生'])(s)) return '你在档案馆搬一箱旧卷宗，梯子滑了。卷宗散了一地，你的胳膊也抬不起来了。（体魄 -6，财富 -3，意志 -2）';
      if (careerIn(['农人','牧民','渔民'])(s)) return '田埂塌了一角，你连人带工具摔进沟里。这个月的活，得花钱请人补。（体魄 -7，财富 -3）';
      if (careerIn(['矿工','工人','工匠'])(s)) return '活干到一半，脚下的架子断了。你被抬到门口，账上还记了三天旷工。（体魄 -8，财富 -3）';
      return '你从高处摔了下来。没有谁推你，也没有谁来得及拉住你。（体魄 -7，财富 -3）';
    },
    auto:s => { s.add({vit:-8,wealth:-3,will:-2}); }
  },
  {
    id:'bad_rent', w:1, once:true,
    choices:[],
    cond:s => s.age>=18 && s.estate!=='贵族' && atPlace(['圣骏堡','切尔诺伯格','伦蒂尼姆','卡拉顿','港口城','小丘郡','新城','泽尔格勒'])(s),
    text:s => '房东把门锁换了。你的东西被堆在楼道里，半个月的工钱抵了「违约金」。（财富 -5，意志 -2，体魄 -1）',
    auto:s => { s.add({wealth:-5,will:-2,vit:-1}); }
  },
  {
    id:'bad_debt', w:1, once:true,
    choices:[],
    cond:s => s.age>=18 && s.estate!=='贵族',
    text:s => '旧借条被翻了出来。来的人不吵，只把家里能搬的东西列了一张单子。（财富 -6，意志 -2）',
    auto:s => { s.add({wealth:-6,will:-2,fame:-1}); }
  },
  {
    id:'bad_theft', w:1, once:true,
    choices:[],
    cond:s => s.age>=16 && atPlace(['圣骏堡','切尔诺伯格','伦蒂尼姆','卡拉顿','港口城','小丘郡','新城'])(s),
    text:s => '你回到住处，锁被撬了，床板底下的盒子空了。追出去的时候，巷子两头都没有人。（财富 -5，体魄 -2，意志 -1）',
    auto:s => { s.add({wealth:-5,vit:-2,will:-1}); }
  },

  /* ───────── 自动播报：罕见好运（无选项，直接大加） ───────── */
  {
    id:'good_inheritance', w:1, once:true,
    choices:[],
    cond:s => s.age>=18 && s.estate!=='贵族',
    text:s => '一个多年没来往的远亲死了，留下一间旧铺子和一笔现钱。没有人跟你争。（财富 +8，声望 +2）',
    auto:s => { s.add({wealth:8,fame:2}); }
  },
  {
    id:'good_contract', w:1, once:true,
    choices:[],
    cond:s => s.age>=18 && careerIn(['商人','工人','工匠','文官','学者'])(s),
    text:s => {
      if (s.career === '学者') return '一笔拖了很久的研究经费忽然批了下来。不多，但够你把那套书买齐。（财富 +6，学识 +2）';
      if (s.career === '商人') return '一个老主顾把整年的单子交给了你，预付了一半。你第一次觉得，账本也可以这么轻。（财富 +6，学识 +2）';
      if (s.career === '文官') return '一份拖了很久的公文终于批了下来，附带一笔可以报销的经费。你把账目重新抄了一遍，心里踏实了些。（财富 +6，学识 +2）';
      return '一份长期订单落到了你手上，预付的定金够撑过这个冬天。你第一次觉得，手艺人也能有安稳日子。（财富 +6，学识 +2）';
    },
    auto:s => { s.add({wealth:6,know:2}); }
  },
  {
    id:'good_harvest', w:1, once:true,
    choices:[],
    cond:s => s.age>=16 && careerIn(['农人','牧民','渔民'])(s) && s.country==='乌萨斯',
    text:s => '今年风调雨顺，收成比往年多了三成。粮价也正好，你没有压价就卖出去了。（财富 +5，体魄 +2）',
    auto:s => { s.add({wealth:5,vit:2}); }
  },
  {
    id:'good_mentor', w:1, once:true,
    choices:[],
    cond:s => s.age>=16 && s.stats.know>=45,
    text:s => '一位老先生看了你写的东西，愿意把自己的旧书和笔记留给你。他没有别的要求。（学识 +4，声望 +3）',
    auto:s => { s.add({know:4,fame:3}); }
  },

/* ───────── 学者：看了不该看的东西 ───────── */
  {
    id:'scholar_forbidden', w:6, once:true, pri:2,
    cond:s => (s.country==='乌萨斯' || s.country==='维多利亚') && inYears(1094, 1103)(s) && s.age>=20 && s.career==='学者',
    text:s => '你在一份不该看到的档案里，看见了一个名字。那名字属于一个三年前被宣布「自愿退学」的人，后面还附着一串没有编号的实验记录。',
    choices:[
      { t:'把档案交上去', r:s => { s.flag('forbidden_turned_in'); s.add({know:1,will:1,wealth:1}); if (s.risk(0.25)) { s.die('被秘密处理'); return '你交了上去。几天后，有人来问你为什么看过那一页。'; } return '你交了上去。档案被收走，你的名字被记在「配合调查」一栏。'; } },
      { t:'把那一页烧掉', r:s => { s.flag('forbidden_burned'); s.add({fars:2,will:2}); if (s.risk(0.35)) { s.die('在实验室里出了事故'); return '火刚点着，通风口就响了。后来他们说是实验事故。'; } return '你烧了那一页。灰落进水池，没有人问。'; } },
      { t:'继续查下去', r:s => { s.flag('forbidden_seeking'); s.add({know:4,fars:3,will:2}); if (s.risk(0.45)) { s.die('被秘密处理'); return '你查到了第四个人。第五个人的名字还没写完，门就开了。'; } return '你查到了第四个人。第五个名字，你一直没敢写下来。'; } },
      { t:'装作没看见', r:s => { s.add({will:2,know:1}); return '你把档案放回原处，手上的粉笔灰擦了三次。'; } }
    ]
  },

  /* ───────── 退休后的终局：住哪 / 留下什么 / 最后想做的一件事 ───────── */
  {
    id:'retire_morning', w:7, once:true, pri:3,
    cond:s => s.has('retired') && s.age>=45,
    text:s => '不用上工的日子，你醒得比从前更早。屋里很静，静得能听见外面扫街的声音。你开始想：剩下的日子怎么过。',
    choices:[
      { t:'搬去乡下，种点东西', r:s => { s.place='乡下'; s.settlement=settlementForPlace(s.country,'乡下'); s.flag('retire_country'); s.add({vit:2,will:2,wealth:-2}); return '你在乡下租了一小块地。第一年种得不好，第二年就知道了。'; } },
      { t:'留在城里，找点零活', r:s => { s.flag('retire_city'); s.add({know:2,fars:2,wealth:1}); return '你留在城里，替人跑腿、修东西，偶尔帮人看一页账。钱不多，但每天有人跟你说话。'; } },
      { t:'去找老朋友', r:s => { s.flag('retire_friend'); s.add({will:3,fame:1}); return '你去找了几个老朋友。有的人还在，有的人只留下一个地址。'; } }
    ]
  },
  {
    id:'retire_legacy', w:6, once:true, pri:2,
    cond:s => s.has('retired') && s.age>=48,
    text:s => '有人来问你：你手上的东西，以后打算怎么办。铺子、账本、手艺，或者只是几句做人的道理。',
    choices:[
      { t:'把手艺教给年轻人', r:s => { s.flag('legacy_taught'); s.add({fame:3,will:2}); return '你带了两个年轻人。他们学得慢，但学会了就不会忘。'; } },
      { t:'把东西交给信得过的人', r:s => { s.flag('legacy_given'); s.add({wealth:-2,fame:2,will:1}); return '你把手上剩下的东西交了出去。交出去那天，你在门口站了很久。'; } },
      { t:'写下来，留给后来的人', r:s => { s.flag('legacy_written'); s.add({know:4,fame:1}); return '你写了很多页。字不好看，但每一页都是真的。'; } },
      { t:'什么也不留', r:s => { s.flag('legacy_none'); s.add({will:2,fars:2}); return '你把东西处理干净。你不欠谁，也不想让谁欠你。'; } }
    ]
  },
  {
    id:'retire_last', w:5, once:true, pri:2,
    cond:s => s.has('retired') && s.age>=55,
    text:s => '你开始想最后一件事。不是非做不可，只是如果现在不做，以后大概也不会做了。',
    choices:[
      { t:'回出生地看看', r:s => { const home=s.district||'乡下'; s.country=s.birthCountry; s.district=''; s.place=home; s.settlement=settlementForPlace(s.country, home); s.flag('last_home'); s.add({will:3,fars:2}); return '你回了出生地。房子比记忆里小，路也比记忆里短。'; } },
      { t:'去找一个多年没见的人', r:s => { s.flag('last_person'); s.add({fame:1,will:2}); return '你去找了那个人。他到门口的时候，你先认出了他的脚步声。'; } },
      { t:'把手上的事做完', r:s => { s.flag('last_work'); s.add({know:2,will:2}); return '你把那件事做完了。没有人要求，你只是不想让它半途而废。'; } },
      { t:'留在原地，等日子过去', r:s => { s.flag('last_stay'); s.add({will:1,fars:1}); return '你留在了原地。日子一天天过去，没有哪一天特别重要。'; } }
    ]
  }

  ,
  /* ───────── 远方大事：别国玩家也能行动 ───────── */
  {
    id:'far_victoria_war', w:7, once:true, pri:2,
    cond:s => s.country!=='维多利亚' && inYears(1097, 1098)(s) && s.age>=16,
    text:s => '维多利亚的仗打到了第二年。商路断了，粮价跟着往上走；有人从那边逃过来，带着一两个没讲完的故事。你这里离战场很远，但消息一天比一天近。',
    choices:[
      { t:'去打听消息，囤点货', r:s => { s.add({know:2,fars:2,wealth:-2}); return '你囤了些粮和药。后来价格涨了，你没有全卖，留了一部分给熟人。'; } },
      { t:'帮逃过来的人', r:s => { s.add({fame:3,will:2,wealth:-2}); return '你给几家人腾了地方。他们说了很多遍谢谢，也说了很多遍那边的事。'; } },
      { t:'把门关上，等消息', r:s => { s.add({will:2,wealth:1}); return '你把门关上。仗离你很远，日子照旧，只是粮价贵了一点。'; } }
    ]
  },
  {
    id:'far_ursus_coup', w:7, once:true, pri:2,
    cond:s => s.country!=='乌萨斯' && s.year===1102 && s.age>=16 && !careerIn(['军人','内卫'])(s),
    text:s => '乌萨斯那边换了天。旧皇帝没了，新政府忙着清算旧账；边境上多了哨卡，也多了回不去的人。你这里能听见一些传闻，每个版本都不一样。',
    choices:[
      { t:'去边境看看，能不能做点生意', r:s => { s.add({fars:2,wealth:2,know:1}); if (s.risk(0.2)) { s.add({wealth:-3,vit:-3}); return '你去了边境。哨卡比想的严，货被扣了一半。'; } return '你跑了一趟。钱赚得不多，但知道了以后该避开哪条路。'; } },
      { t:'收留几个逃过来的人', r:s => { s.add({fame:3,will:2,wealth:-2}); return '你收留了几个人。他们不太说自己的事，只在吃饭的时候说谢谢。'; } },
      { t:'不掺和，照常过日子', r:s => { s.add({will:2,know:1}); return '你没动。乌萨斯的事在报纸上换了几个说法，你的日子还是那些日子。'; } }
    ]
  }

];


                                            


const EV1 = [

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
        { t:'逃。夜里就走。', r:st => { st.add({fars:3,will:2}); st.flag('deserter'); st.setCareer('流民',0); st.add({fame:-6}); return '你在野外走了两天两夜。第三天，通缉令上有了你的名字。'; } }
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
      { t:'当逃兵', r:s => { s.add({will:2,fame:-8}); s.flag('deserter'); if (s.career === '军人') s.setCareer('流民',0); return '你半夜翻过了防线。后面的炮声你听了一路。军装埋进了土里，从今往后你就是个没有名字的人。'; } }
    ]
  },

{
    id:'sea', w:5, once:true,
    cond:s => ['伊比利亚','阿戈尔'].includes(s.country) && s.age>=12,
    text:s => '退潮之后，滩上留下了一层不该有的东西。它在缓慢地呼吸，边缘长着像睫毛一样的细须。',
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
    cond:s => s.country==='萨米' && s.career==='牧民' && s.age>=12,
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
    cond:s => ['乌萨斯','卡西米尔'].includes(s.country) && s.year>=1102 && careerIn(['农人','流民','牧民'])(s) && s.age>=14,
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


                                            


const EV2 = [

{
    id:'aegir_dive', w:8, once:true, pri:1,
    /* 名单上得先有自己的名字：只有深潜员才触发 */
    cond:s => s.country==='阿戈尔' && s.career==='深潜员' && s.age>=16,
    text:s => '深潜名单贴出来了。你的名字在第三行，后面跟着一个数字：预计下潜七十二小时。',
    choices:[
      { t:'去', r:s => { s.add({know:4,fame:3}); if (s.chance(0.3)) { s.add({vit:-6}); return '你上来了，但有两个人的名字被划掉了。你记得他们的脸。'; } return '你们按时回来了。带回的样本比计划多一倍。'; } },
      { t:'花钱换人', r:s => { if (s.stats.wealth>=3) { s.add({wealth:-4,will:-2}); return '名单改了。顶你位置的那个人，你只见过一次，是在码头上。'; } s.add({will:2}); return '你凑不出那笔钱。你去了。'; } },
      { t:'装病', r:s => { s.add({fame:-3,will:-1}); return '医务官看了你两眼，写了「不适合深潜」。这四个字跟了你很多年。'; } }
    ]
  },

{
    id:'aegir_dome', w:6, once:true, pri:1,
    cond:s => s.country==='阿戈尔' && s.age>=14,
    text:s => '穹顶的光又暗了一格。通告说能源要先保证研究所，居民区排在后面，请大家理解。',
    choices:[
      { t:'忍', r:s => { s.add({will:2}); return '你把作息改成了跟着光走。灯亮的时候干活，暗下来就睡。'; } },
      { t:'联名请愿', r:s => { s.add({fame:3,will:2}); if (s.chance(0.25)) { s.add({fame:-3}); return '名单被收走了。第三周，你被调去了一个没有窗的岗位。'; } return '签名凑了两千个。光照时长后来加回了半格。'; } },
      { t:'偷接线路', r:s => { s.add({fars:3,wealth:1}); if (s.chance(0.25)) { s.add({vit:-4}); return '线路短路，你被电了一下，半边脸麻了半个月。'; } return '你接上了。家里的灯比整层楼都亮，你不太敢开太久。'; } },
      { t:'去研究所门口坐着', r:s => { s.add({fame:2,will:2}); if (s.chance(0.25)) { s.add({fame:-2}); return '你坐了一整天，最后被请去了保卫处，问了三个小时话。'; } return '你坐了一整天。第二天，居民区多亮了半格灯。'; } }
    ]
  },

{
    id:'aegir_try_dive', w:9, once:true, pri:1,
    cond:s => s.country==='阿戈尔' && s.age>=16 && s.age<=26 && s.career!=='深潜员' &&
              (s.career==='' || careerIn(['学者','医者','军人','工匠'])(s)),
    text:s => '深潜队的考核在三号闸门。测的是三样：憋气、读数、以及在一间没有光的屋子里待满十分钟。',
    choices:[
      { t:'全做完', r:s => { s.setCareer('深潜员',0); s.add({know:4,vit:2,will:2}); return '你出来了，计时器显示十分钟零四秒。教官在名单上画了个圈。'; } },
      { t:'只做前两项', r:s => { s.add({know:2,will:1}); return '你说第三项你不行。教官说，实话比硬撑好，明年再来。'; } },
      { t:'偷偷带一盏灯进去', r:s => { s.add({fars:2,fame:-2}); if (s.chance(0.5)) { s.setCareer('深潜员',1); return '你带了灯，也被发现了。教官盯着你看了很久，说：你至少懂得给自己留活路。留下。'; } return '灯被收走了。名单上没有你。'; } }
    ]
  }
  ,

  /* ───────── 拒斥者 ───────── */
  {
    id:'aegir_outcast', w:7, once:true, settlement:['mobile','town'],
    cond:s => s.country==='阿戈尔' && s.age>=16,
    text:s => '城里的议会把你叫去问话。他们问得很细：你在深海待过多久，有没有听见「那个声音」。',
    choices:[
      { t:'如实说', r:s => { s.add({know:2,will:2}); if (s.chance(0.3)) { s.flag('rejected'); s.add({fame:-3}); return '他们记下了你的回答，然后请你暂时不要去深层区。'; } return '他们听完，点了点头，让你回去了。'; } },
      { t:'说没听见', r:s => { s.add({will:1,fars:1}); return '他们看着你的眼睛，看了很久，最后说：可以了。'; } },
      { t:'反问他们，那个声音是什么', r:s => { s.add({know:4,will:3,fame:-1}); if (s.chance(0.35)) { s.add({vit:-4}); return '问话的人变了脸色，让你马上离开。那天晚上，有人在你门口站到天亮。'; } return '沉默了很久，有人说：等你该知道的时候会知道。'; } }
    ]
  },

  /* ───────── 深海猎人的征募 ───────── */
  {
    id:'aegir_hunter_draft', w:6, once:true, settlement:['mobile'],
    cond:s => s.country==='阿戈尔' && s.age>=18 && s.stats.vit>=45 && s.career!=='深海猎人',
    text:s => '征募的人只看了一眼你的肩宽，就在册子上写了一行。他说，这一趟下去，回来的可能不到一半。',
    choices:[
      { t:'签', r:s => { s.setCareer('深海猎人',0); s.add({vit:3,will:3,fame:2}); return '你签了。发下来的猎具上有一道旧刻痕，不知道是谁留下的。'; } },
      { t:'问能不能不去', r:s => { s.add({will:1,know:1}); return '他说：可以。然后他把册子合上了。'; } },
      { t:'签，但要求带上自己的同伴', r:s => { s.setCareer('深海猎人',0); s.add({fame:3,will:2,vit:1}); if (s.chance(0.3)) { s.add({will:-2}); return '你们一起下去了。回来的只有你一个。'; } return '你们一起下去了，也一起回来了。这种事在阿戈尔不常见。'; } }
    ]
  },

  /* ───────── 深海教会 ───────── */
  {
    id:'aegir_church', w:5, once:true, settlement:['mobile','town'],
    cond:s => s.country==='阿戈尔' && s.age>=16,
    text:s => '有人在暗处递给你一张纸，上面画着一片海。他说，只要愿意听，什么时候都可以来。',
    choices:[
      { t:'去听一次', r:s => { s.add({know:3,will:-1}); s.flag('sea_touched'); return '他们讲的东西很慢，很安静。出来的时候，你发现自己记住了那个调子。'; } },
      { t:'把纸烧了', r:s => { s.add({will:3}); return '你烧了。灰烬冲进了下水道。'; } },
      { t:'把这件事报上去', r:s => { s.add({fame:2,will:1}); if (s.chance(0.3)) { s.add({vit:-4}); return '报上去的第三天，有人在巷子里拦住你，问你为什么要多事。'; } return '议会的人来了一趟，那间屋子第二天就空了。'; } }
    ]
  }
  ,

  /* ───────── 深海猎人的旧部 ───────── */
  {
    id:'aegir_old_hunters', w:6, once:true, settlement:['mobile','town'],
    cond:s => s.country==='阿戈尔' && s.age>=30,
    text:s => '有人在一间旧酒馆里认出了你，说当年跟你一起下去的那批人，还剩三个。他问你要不要去坐坐。',
    choices:[
      { t:'去', r:s => { s.add({will:3,fame:1,know:2}); if (s.chance(0.3)) { s.add({will:-2}); return '你们坐了一整夜。三个人里，有一个已经不太说话了。第二天，谁也没留联系方式。'; } return '你们说了很多年前的事，谁都没提后来。散场的时候天快亮了。'; } },
      { t:'不去，腿疼', r:s => { s.add({will:1}); return '你说腿疼，下不了楼。他点点头，走了。'; } },
      { t:'去，把这几年欠的名字念一遍', r:s => { s.add({will:4,fame:2}); return '你念了九个名字。念到最后一个的时候，酒馆里没有一个人说话。'; } }
    ]
  }
];


                                            


const EV3 = [

{
    id:'bolivar_village', settlement:['town', 'wild'], w:9, once:true, pri:1,
    cond:s => s.country==='玻利瓦尔' && careerIn(['农人','流民'])(s) && s.age>=12,
    text:s => '两拨人来村里收粮，一拨穿旧军装，一拨穿新军装。他们都说自己是来保护你们的。',
    choices:[
      { t:'都交一点，图个太平', r:s => { s.add({wealth:-4,will:1}); return '你交了两份。冬天靠挖野菜过。'; } },
      { t:'一粒都不给', r:s => { s.add({fame:4,will:4}); if (s.chance(0.35)) { s.add({vit:-6,wealth:-2}); return '他们把粮仓烧了。你被按在地上，看着火。'; } return '他们走了。村里那年冬天饿死了两个老人，但没有一个人被带走。'; } },
      { t:'跟着走一拨', r:s => { s.setCareer('军人',0); s.add({wealth:1,fame:1}); return '你跟着旧军装走了。发的第一双靴子是从死人脚上脱下来的。'; } }
    ]
  },

{
    id:'bolivar_guerrilla', w:8, once:true, pri:1,
    cond:s => s.country==='玻利瓦尔' && s.career==='游击队员' && s.age>=15,
    text:s => '补给断了四天。山下那个村子的粮仓是满的，村长昨天还给你们送过水。',
    choices:[
      { t:'下山「征用」', r:s => { s.add({fame:-2,will:1,wealth:1}); if (s.chance(0.3)) { s.add({vit:-6}); return '村长挡在仓门口。有人先开了火，是谁，没人说得清。粮拉走了，村子也空了。'; } return '粮拉走了。村长没说话，只是从此不再送水。'; } },
      { t:'不吃这一口，再撑两天', r:s => { s.add({will:5,vit:-4}); if (s.chance(0.2)) { s.die('饿死在补给线上'); return '第五天，你们没等到补给。'; } return '第三天夜里，补给到了。你要他们先给村里送一袋。'; } },
      { t:'带人走，往南找新的落脚点', r:s => { s.exile(); s.add({will:3,wealth:-2}); return '你们往南走了。村子还在，你们不在。'; } }
    ]
  }
  ,

  /* ───────── 联合政府的征兵 ───────── */
  {
    id:'bolivar_junta_draft', w:7, once:true, pri:1, settlement:['town','wild'],
    cond:s => s.country==='玻利瓦尔' && s.age>=16 && s.age<=30 && (!s.career || s.career==='流民') && !s.has('deserter'),
    text:s => '联合政府的人来招兵。他们说得很明白：钱是寡头出的，军饷按月发，装备是国外买的新货。',
    choices:[
      { t:'签，当职业军人', roles:['civilian','student','noble','infected','retired'], r:s => { s.setCareer('军人',0); s.add({vit:3,wealth:2}); return '你签了。发下来的靴子是新的，尺码不太对。'; } },
      { t:'不签，去自治州找活', r:s => { s.exile(); s.add({fars:2,will:2,wealth:-1}); return '你往自治州走。路上遇到三拨人，问了三次你是哪边的。'; } },
      { t:'不签，跟着「真正玻利瓦尔人」走', r:s => { s.setCareer('游击队员',0); s.flag('rebel'); s.add({fame:2,will:3,wealth:-1}); return '你跟着他们进了山。他们没有军饷，只有一句话：这块地是我们的。'; } }
    ]
  },

  /* ───────── 国民警备队 ───────── */
  {
    id:'bolivar_guard', w:6, once:true, settlement:['town'],
    cond:s => s.country==='玻利瓦尔' && s.age>=19 && careerIn(['军人','佣兵'])(s),
    text:s => '国民警备队的人来挑人。他们不看你打过什么仗，只看你听不听话。',
    choices:[
      { t:'去', r:s => { s.add({fame:2,wealth:1,will:-1}); s.careerTier = Math.min(3, s.careerTier+1); return '你被选上了。警备队的制服比军队的干净，活也更脏。'; } },
      { t:'不去，留在原部队', roles:['soldier'], r:s => { s.add({will:2}); return '你没去。名单上换了一个名字，那个人后来没再出现过。'; } },
      { t:'把这事告诉山上的人', r:s => { s.flag('informer'); s.add({will:3,fame:-2}); if (s.chance(0.35)) { s.add({vit:-5}); return '消息走漏了。你被叫去问了两天，出来的时候少了一颗牙。'; } return '你找了个赶集的日子，把话带了出去。'; } }
    ]
  },

  /* ───────── 停电的街区 ───────── */
  {
    id:'bolivar_blackout', w:6, once:true, settlement:['town'],
    cond:s => s.country==='玻利瓦尔' && s.age>=14,
    text:s => '这一片又停电了。说是线路被烧了，也说不上是没人修还是没钱修。天黑之后，整条街只剩几盏灯。',
    choices:[
      { t:'自己爬上去修', r:s => { s.add({fars:2,know:2}); if (s.chance(0.3)) { s.add({vit:-4}); return '你被电了一下，从梯子上滑下来。手麻了一整晚。'; } return '你接好了两根线。那一段街亮了三天，然后又黑了。'; } },
      { t:'凑钱买台发电机', r:s => { if (s.stats.wealth>=3) { s.add({wealth:-3,fame:2}); return '发电机抬进了院子。从此晚上能听见它响，也闻得见油味。'; } s.add({will:1}); return '你挨家问了一圈，凑不出这个数。'; } },
      { t:'忍着，早点睡', r:s => { s.add({will:1}); return '你摸黑躺下。隔壁的孩子在哭，哭了很久。'; } }
    ]
  }
];


                                            


const EV4 = [

{
    id:'higashi_dojo', w:7, once:true, pri:1,
    cond:s => s.country==='东' && careerIn(['浪人','卫士','佣兵'])(s) && s.age>=14,
    text:s => '道场里来了个外地人，说要「讨教」。师父看了你一眼，把手里的木刀递给你。',
    choices:[
      { t:'上', r:s => { s.add({fame:4,will:3}); if (s.chance(0.3)) { s.add({vit:-7}); return '你输了，输得很干净。他走的时候冲你行了个礼，你连还礼的力气都没有。'; } return '你赢了。师父什么也没说，晚上多给了你一碗饭。'; } },
      { t:'认输，把刀还回去', r:s => { s.add({will:2,fame:-2}); return '你说打不过。外地人笑了一下，师父的脸沉了一整天。'; } },
      { t:'请师父上', r:s => { s.add({will:1,know:1}); return '师父上了。三招之内，你才看清什么叫作「练过」。'; } }
    ]
  },

{
    id:'higashi_retainer', w:8, once:true, pri:1,
    cond:s => s.country==='东' && s.career==='藩士' && s.age>=15,
    text:s => '藩里的账对不上，差了三十石米。家老把你叫去，说这事总得有人担。',
    choices:[
      { t:'担下来', r:s => { s.add({fame:3,will:4,wealth:-2}); return '你认了，被罚了一年俸禄。家老临走前看了你一眼，那一眼你记了很久。'; } },
      { t:'说实话，指向管仓的人', r:s => { s.add({know:3,fame:-1}); if (s.chance(0.3)) { s.add({vit:-5}); return '管仓的人夜里找上门来。第二天，你的名字出现在了调职名单上。'; } return '查下去，确实是管仓的。你没事了，但从此没人请你喝酒。'; } },
      { t:'把账本烧了', r:s => { s.add({fars:2,will:-2,fame:-3}); if (s.chance(0.3)) { s.die('因为一册账本，被处置在城外的河滩上'); return '火烧到一半，人来了。'; } return '灰撒进了河里。三十石米的账，从此变成了「损耗」。'; } }
    ]
  }
  ,

  /* ───────── 浪人 ───────── */
  {
    id:'higashi_ronin', w:7, once:true, settlement:['town'],
    cond:s => s.country==='东' && s.age>=18,
    text:s => '藩国裁了武士。你的名字在一张纸上，纸被贴在城门，风一吹就卷起来。从那天起，你叫浪人。',
    choices:[
      { t:'接活，谁给钱给谁干', r:s => { s.setCareer('佣兵',0); s.add({fars:2,will:-1,wealth:2}); return '你开始接活。第一单是替人看仓库，第二单是替人赶人。'; } },
      { t:'去投别家', r:s => { s.add({will:2,know:1}); if (s.chance(0.35)) { s.add({fame:-3}); return '你去投了，人家问你上一个主君是怎么没的。你答不上来。'; } return '你被收下了，排在名册最后一行。'; } },
      { t:'不干了，开间铺子', r:s => { s.setCareer('商人',0); s.add({wealth:-2,know:2,will:2}); return '你把刀卖了，盘了个小铺面。有旧同僚来喝酒，你不谈从前。'; } }
    ]
  },

  /* ───────── 鬼族 ───────── */
  {
    id:'higashi_oni', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='东' && s.age>=14 && s.race.n==='鬼',
    text:s => '邻村的人不肯让你过桥。他们说这条河上的桥不渡带角的，说完把绳子收了回去。',
    choices:[
      { t:'绕远路，不争', r:s => { s.add({will:2,vit:-1}); return '你绕了三十里。到地方时天已经亮了，事情也误了。'; } },
      { t:'把话说清楚', r:s => { s.add({will:3,know:1}); if (s.chance(0.3)) { s.add({vit:-4}); return '你说到一半，有人先动了手。你没有还手，只是站着挨。'; } return '他们听了，最后还是把绳子放了下来。没有人道歉。'; } },
      { t:'动手，把桥夺过来', r:s => { s.add({vit:4,fame:-2,will:-1}); if (s.chance(0.3)) { s.flag('wanted'); return '你过去了。第二天，村里报了官，说有个带角的抢了桥。'; } return '你过去了。身后没有人敢拦。'; } }
    ]
  },

  /* ───────── 刀匠 ───────── */
  {
    id:'higashi_forge', w:6, once:true, settlement:['town'],
    cond:s => s.country==='东' && s.age>=14,
    text:s => '打铁的老人正在淬火。他看了一会儿你的手，说：想学就留下，先拉三个月的风箱。',
    choices:[
      { t:'留下学', r:s => { s.setCareer('工匠',0); s.add({vit:2,know:3,will:2}); return '你拉了三个月风箱。第四个月，老人让你自己打一把出来。'; } },
      { t:'只拉风箱，不学别的', r:s => { s.add({vit:2,wealth:1}); return '你拉了半年风箱，拿工钱，不多问。老人没再提学的事。'; } },
      { t:'问：现在还有人要刀吗', r:s => { s.add({know:2,will:1}); return '老人说：有。只是要刀的人，跟以前不一样了。'; } }
    ]
  }
];


                                            


const EV5 = [

{
    id:'columbia_lab', w:7, once:true, pri:1,
    cond:s => s.country==='哥伦比亚' && careerIn(['研究员','学者','工匠'])(s) && s.age>=16,
    text:s => '主管把保密协议翻到第三页，指着最后一行说：签这里就行，前面都是格式条款。',
    choices:[
      { t:'签', r:s => { s.add({wealth:3,know:4,will:-2}); return '你签了。项目很漂亮，也很脏。年终奖发下来那天，你请全组喝了酒。'; } },
      { t:'把条款逐条问清楚', r:s => { s.add({know:3,fame:-2}); if (s.chance(0.3)) { s.add({wealth:-2}); return '主管笑着回答完最后一个问题，然后把你的名字从项目名单里划掉了。'; } return '你问完了，也签了。至少你知道自己签的是什么。'; } },
      { t:'不签，走人', r:s => { s.add({will:4,wealth:-2}); return '你把笔放下就走了。三个月后那个项目上了报纸，配图是烧焦的厂房。'; } }
    ]
  },

{
    id:'columbia_contract', w:9, once:true, pri:1,
    cond:s => s.country==='哥伦比亚' && s.career==='拓荒者' && s.age>=16,
    text:s => '合同一共十一页。甲方是公司和州政府，乙方是你。管事的手指在第三页停了一下，说：这页讲的是「风险自担」，不用细看。',
    choices:[
      { t:'签。总比在城里饿着强', r:s => { s.add({wealth:2,vit:-2,will:2}); if (s.chance(0.3)) { s.expose(8); return '你签了。第一个月你就明白「风险自担」是什么意思——荒地上没有医生，也没有人替你喊停。'; } return '你签了。工资按月发，药从公司领，帐篷自己搭。'; } },
      { t:'把十一页读完再签', r:s => { s.add({know:4,will:2}); if (s.chance(0.5)) { s.add({wealth:-2}); return '你读完了，也问完了。管事把合同收回去，说那就再考虑考虑——他的意思是，不用来了。'; } return '你读完了，改了两条。管事有点意外，但还是签了。'; } },
      { t:'不签，回城里找别的活', r:s => { s.add({wealth:-1,will:1}); return '你把笔放下就走了。街上还有别的招工启事，只是工资少一半。'; } },
      { t:'先试干一个月再签', r:s => { s.add({know:2,wealth:-1}); if (s.chance(0.4)) { s.add({wealth:1,will:2}); return '管事居然答应了。一个月后你签得比谁都快。'; } return '管事说没有这种规矩。要么签，要么走。'; } }
    ]
  },

{
    id:'columbia_convoy', w:8, once:true, pri:1,
    cond:s => s.country==='哥伦比亚' && s.career==='拓荒者' && s.age>=18,
    text:s => '车队在荒地上走了两天。第三天天没亮，后头那辆车就没跟上——通讯器里只有杂音，和一点风。',
    choices:[
      { t:'掉头去找', r:s => { s.add({fame:4,will:4,vit:-3}); if (s.chance(0.3)) { s.add({vit:-8}); return '找到了，翻在沟里。你拖出两个人，第三个拖不动。回头路上谁都没说话。'; } return '找到了。车坏了，人没事。你们多花了一天，油刚好够。'; } },
      { t:'按规章继续走', r:s => { s.add({will:2,fame:-1}); return '规章写着：掉队车辆由后续班次处理。你按规章走了。之后很多年，你都记得那片杂音。'; } },
      { t:'停车等天亮', r:s => { s.add({vit:-2,know:2}); if (s.chance(0.25)) { s.die('在荒地上等一个不会再来的车队'); return '你们等到了第四天。'; } return '天亮之后他们跟上来了，说是绕了路。管事记了你一笔「延误」。'; } }
    ]
  },

{
    id:'columbia_insurance', w:9, once:true, pri:1,
    cond:s => s.country==='哥伦比亚' && s.infected && s.age>=16 && s.career!=='拓荒者',
    text:s => '保险费又涨了。窗口后面的人很客气，说这是规定，说他也没办法。他递过来两张纸：一张是收治区的迁入单，一张是拓荒合同。',
    choices:[
      { t:'签拓荒合同', r:s => { s.setCareer('拓荒者',0); s.add({will:3,wealth:1}); return '你签了合同，拿到一张外派单和三个月的药。荒地上风很大，帐篷要打八根桩。'; } },
      { t:'进收治区', r:s => { s.add({will:-2,know:2,fame:-2}); s.flag('camp'); return '你在收治区住下了。这里有床、有饭、有一堵墙，墙上写着「请勿外出」。'; } },
      { t:'借钱把保险续上', r:s => { s.add({wealth:-4,will:1}); if (s.chance(0.3)) { s.add({wealth:-3,fame:-2}); return '你借了，也续上了。第二年又涨了，这次借不到了。'; } return '你借了钱，续了一年。这一年里你没敢生病。'; } }
    ]
  },

{
    id:'columbia_whistle', w:5, once:true,
    cond:s => s.country==='哥伦比亚' && careerIn(['研究员','医者','工人'])(s) && s.age>=18,
    text:s => '你看到了一张不该看的表：实验对象一栏，写的是「志愿感染者」，编号后面是空的。',
    choices:[
      { t:'把表拍下来，送出去', r:s => { s.add({fame:5,will:4,wealth:-3}); if (s.chance(0.35)) { s.add({fame:-3,vit:-5}); return '表送出去了。三个月后你被调去一个没有窗的岗位，档案上多了一行「不适合公开职务」。'; } return '表上了报纸。公司说是「个别员工的失当行为」，然后换了块招牌。'; } },
      { t:'当作没看见', r:s => { s.add({wealth:2,will:-3}); return '你把表放回去，签了字。那一年你的奖金是往年的两倍。'; } },
      { t:'去问主管', r:s => { s.add({know:3,will:1}); if (s.chance(0.25)) { s.add({vit:-4}); return '主管很和气地解释了一个小时。第二天，你被要求签一份新的保密协议。'; } return '主管说那是个废弃的模板。你信了，或者说你选择了信。'; } }
    ]
  }
  ,

  /* ───────── 实验室的招募 ───────── */
  {
    id:'columbia_lab_job', w:6, once:true, settlement:['mobile','town'], jobs:['研究员','学者'],
    cond:s => s.country==='哥伦比亚' && s.stats.know>=58 && s.age>=18,
    text:s => '一家研究院在招助理研究员。面试的人说得很直白：做出来的东西归公司，署名也归公司。',
    choices:[
      { t:'去', r:s => { s.setCareer('研究员',0); s.add({know:3,wealth:2,will:-1}); return '你签了合同。实验室的灯整夜不灭，你的名字在论文最后的致谢里。'; } },
      { t:'不签，自己攒设备做', r:s => { s.add({wealth:-3,know:4,will:2}); return '你在出租屋里搭了个工作台。有人来敲门，问你要不要卖专利。'; } },
      { t:'问他们，出事故算谁的', r:s => { s.add({know:2,will:2}); return '面试的人停了一下，说：合同里都写了。'; } }
    ]
  },

  /* ───────── 拓荒者的合同 ───────── */
  {
    id:'columbia_frontier', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='哥伦比亚' && s.age>=18,
    text:s => '公司在招募拓荒户。合同上说，开垦满五年，地就是你的；五年之内出了事，公司不负责。',
    choices:[
      { t:'签', r:s => { s.flag('pioneer'); s.add({vit:3,will:3,wealth:-1}); if (s.chance(0.3)) { s.add({vit:-5}); return '第一年就遇上天灾。你保住了半个棚子，剩下的都被埋了。'; } return '前三年很苦。第四年开始，地里终于有了收成。'; } },
      { t:'不签，留在城里做工', r:s => { s.add({wealth:1,know:1}); return '你留在城里。招工点的牌子换了一茬又一茬。'; } },
      { t:'签，但把家里人留在城里', r:s => { s.flag('pioneer'); s.add({will:2,wealth:1,vit:2}); return '你一个人去了。每个月寄钱回来，信里只写「都好」。'; } }
    ]
  }
  ,

  /* ───────── 公司的晋升 ───────── */
  {
    id:'columbia_promotion', w:6, once:true, settlement:['mobile','town'],
    cond:s => s.country==='哥伦比亚' && careerIn(['商人','研究员','工人'])(s) && s.age>=24,
    text:s => '主管把你叫进办公室。他说得很客气：有个位置空出来了，但需要有人对上一批货的问题「保持沉默」。',
    choices:[
      { t:'答应', r:s => { s.setCareer('公司职员',0); s.add({wealth:3,fame:1,will:-2}); return '你搬进了有窗的工位。那份报告，你后来再没打开过。'; } },
      { t:'不答应，把问题写进报告', r:s => { s.add({will:3,know:2,fame:-2}); if (s.chance(0.35)) { s.add({wealth:-3}); return '报告交上去，第三周你被调去了最远的仓库。'; } return '报告交上去，调查组来了。你留在了原来的位置，但没人再跟你开玩笑。'; } },
      { t:'先问清楚「问题」是什么', r:s => { s.add({know:3,will:1}); return '主管的笑容淡了一点。他说：知道得越多，越回不了头。'; } }
    ]
  },

  /* ───────── 地权 ───────── */
  {
    id:'columbia_landright', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='哥伦比亚' && s.has('pioneer') && s.age>=26,
    text:s => '公司派人来核对地契。他们说你的开垦年限差了一年，按合同，这块地要收回。',
    choices:[
      { t:'翻出所有凭证，一样一样对', r:s => { s.add({know:3,will:2}); if (s.chance(0.4)) { s.add({wealth:-2}); return '你对了三天，凭证是全的。但他们说少了一张签字页，要你补交一笔钱。'; } return '凭证齐全。公司的人走了，说下次再来。'; } },
      { t:'把地卖了，拿钱走人', r:s => { s.add({wealth:3,will:1,fame:-1}); return '你卖了。签完字那天，你在地头站了一会儿，没进去。'; } },
      { t:'去找同样被收回地的人', r:s => { s.add({fame:3,will:3,wealth:-1}); if (s.chance(0.3)) { s.flag('wanted'); return '你们一起去了公司门口。第三天，县里的人来登记了名字，你在上面。'; } return '七户人凑在一起，凑出了一份联名信。公司拖了半年，最后没收回。'; } }
    ]
  },

  /* ───────── 报纸 ───────── */
  {
    id:'columbia_press', w:5, once:true, settlement:['mobile','town'],
    cond:s => s.country==='哥伦比亚' && s.age>=18,
    text:s => '报社在招外勤。主编说得很直接：我们不缺会写字的人，缺敢去的人。',
    choices:[
      { t:'去', r:s => { s.setCareer('信使',0); s.add({know:3,fars:2,fame:2}); if (s.chance(0.3)) { s.add({vit:-4}); return '你去了一趟矿区，回来时相机坏了，稿子写完了。稿子发出来，署的是别人的名字。'; } return '你跑了三个月外勤。写的稿子有一半没登。'; } },
      { t:'只在城里写些安全的', r:s => { s.add({know:2,wealth:1}); return '你写的是天气、市政和甜点铺。报纸照登，日子照过。'; } },
      { t:'不去，这行当太短命', r:s => { s.add({will:1}); return '你没去。后来听说，那个位置换了三个人。'; } }
    ]
  }
];


                                            


const EV6 = [

{
    id:'waste_caravan', w:7, once:true, pri:1,
    cond:s => s.country==='荒地' && careerIn(['信使','商人','佣兵','拾荒'])(s) && s.age>=15,
    text:s => '商队要过一段没有名字的荒地。他们还差一个会看天的人，价钱开得不低。',
    choices:[
      { t:'领路', r:s => { s.add({wealth:3,know:2,fame:2}); if (s.chance(0.2)) { s.die('在无名的荒地上，走错了最后一段路'); return '你带错了方向。'; } if (s.chance(0.2)) { s.add({vit:-5}); return '你们走出来了，但丢了两头驮兽和一个人的手指。'; } return '你把他们带出去了。到了下一个镇子，队长多给了你一份钱。'; } },
      { t:'只跟车，不带路', r:s => { s.add({wealth:1,will:1}); return '你跟着走，不问方向。有人问起，你说你也是搭车的。'; } },
      { t:'劝他们绕路', r:s => { s.add({fame:3,wealth:-2}); return '你说这条路不能走。他们商量了一夜，最后绕了。后来听说那段路上死了一支商队。'; } }
    ]
  }
  ,

  /* ───────── 拾荒 ───────── */
  {
    id:'waste_scavenge', w:7, once:true, settlement:['wild'],
    cond:s => s.country==='荒地' && s.age>=14,
    text:s => '风停之后，沙面上露出半截铁皮。这一带以前是个镇子，现在只剩下能捡的东西。',
    choices:[
      { t:'挖出来，能卖钱', r:s => { s.add({wealth:2,vit:1}); if (s.chance(0.3)) { s.add({vit:-4}); s.expose(5); return '铁皮下压着的东西不太对。你挖了一半就开始咳嗽。'; } return '你挖出三块能用的铁皮，背到集上换了些粮。'; } },
      { t:'先把附近找一遍，看有没有人', r:s => { s.add({know:2,will:2}); if (s.chance(0.25)) { s.add({fame:2}); return '你找到一个还活着的人，把他背了出来。他说不出话，只是一直抓着你的袖子。'; } return '没有人。只有几件衣服，叠得很整齐。'; } },
      { t:'不碰，绕过去', r:s => { s.add({will:1}); return '你绕了过去。回头看的时候，铁皮已经被风埋了一半。'; } }
    ]
  },

  /* ───────── 商队 ───────── */
  {
    id:'waste_join_caravan', w:7, once:true, pri:1, settlement:['wild'],
    cond:s => s.country==='荒地' && s.age>=16 && (!s.career || s.career==='流民') && !s.has('deserter'),
    text:s => '商队在补给点歇脚。领队问谁会看天、谁会修车、谁能半夜不睡。',
    choices:[
      { t:'说会看天', r:s => { s.setCareer('信使',0); s.add({know:3,will:2}); return '领队让你第二天开始跟队。你第一次知道，天上的云分七种。'; } },
      { t:'说会修车', r:s => { s.setCareer('工匠',0); s.add({fars:2,know:2}); return '你被留在了车队后面那辆破车上。修了三天，它跑起来了。'; } },
      { t:'什么也不说，跟着走', r:s => { s.add({vit:2,will:3,wealth:-1}); return '你跟在队伍最后。没人赶你，也没人给你派活。'; } }
    ]
  }
  ,

  /* ───────── 荒地：旧城的门 ───────── */
  {
    id:'waste_old_city', w:6, once:true, settlement:['wild'],
    cond:s => s.country==='荒地' && s.age>=18,
    text:s => '沙里露出来一扇门，门后是整座城。没有天灾，也没有人——像是所有人一起走了，没来得及关门。',
    choices:[
      { t:'进去看看', r:s => { s.add({know:3,wealth:2}); if (s.chance(0.3)) { s.add({vit:-4}); s.expose(5); return '城里的空气不对。你拿了些东西就出来了，之后咳了一个月。'; } return '你在一间屋里找到整柜的书，和一把还能用的钥匙。'; } },
      { t:'在门口做个记号，回去叫人', r:s => { s.add({fame:2,will:2}); return '你带了三个人回来。第二次去的时候，门已经埋了一半。'; } },
      { t:'不进，绕开', r:s => { s.add({will:1,know:1}); return '你绕了过去。风把那扇门慢慢盖上了。'; } }
    ]
  }
  ,

  /* ───────── 荒地：水 ───────── */
  {
    id:'waste_water', w:8, once:true, pri:1,
    cond:s => s.country==='荒地' && s.age>=12,
    text:s => '水囊见了底。最近的井在两天脚程外，可这两天风大，走不走得过去没人敢说。',
    choices:[
      { t:'现在就走', r:s => { s.add({vit:-2,will:2,fars:1}); if (s.chance(0.25)) { s.add({vit:-4}); return '你走到了。井边躺着两具干尸，水是干净的。'; } return '你走到了。打满水回来的时候，天还没黑。'; } },
      { t:'等风小一点', r:s => { s.add({will:3}); if (s.chance(0.3)) { s.add({vit:-3,wealth:-1}); return '风没停。你们靠着一只驮兽的血撑了三天。'; } return '第二天风停了。你走得很轻松，井边排队的人不多。'; } },
      { t:'跟别人的车队买水', r:s => { s.add({wealth:-2,know:1}); return '你用一半的干粮换了两囊水。对方说这价已经很客气。'; } }
    ]
  },

  /* ───────── 荒地：沙暴 ───────── */
  {
    id:'waste_sandstorm', w:8, once:true, pri:1,
    cond:s => s.country==='荒地' && s.age>=10,
    text:s => '天边那道墙一样的东西在往这边推。老人说这不是沙暴，是沙暴上面还压着源石尘。',
    choices:[
      { t:'把车围成一圈，躲中间', r:s => { s.add({know:2,will:2}); if (s.chance(0.2)) { s.add({vit:-3}); s.expose(6); return '车围住了，可尘还是钻进来。你在里面咳了三天。'; } return '你们躲过去了。沙退之后，车顶上积了一层灰白的东西。'; } },
      { t:'往低处走，找背风的沟', r:s => { s.add({fars:2,vit:-1}); return '沟里挤了十几号人，谁也没说话。天亮时，有人再没站起来。'; } },
      { t:'赌一把，往前冲', r:s => { s.add({vit:-3,fame:1}); if (s.chance(0.35)) { s.add({vit:-6}); return '你冲出去了，代价是半张脸和一只耳朵。'; } return '你冲在了沙前面。后面的人没跟上。'; } }
    ]
  },

  /* ───────── 荒地：捡到的东西 ───────── */
  {
    id:'waste_find', w:7, once:true, pri:1,
    cond:s => s.country==='荒地' && s.age>=12 && (careerIn(['拾荒', '流民'])(s) || !s.career),
    text:s => '沙里露出半截铁箱，锁是坏的。撬开之后，里面是一沓没拆过的信和一块干硬的东西——不像吃的。',
    choices:[
      { t:'信拿去卖', r:s => { s.add({wealth:3,know:1}); return '收信的人翻了两页，给了你一个不错的价。他没说信里写了什么。'; } },
      { t:'自己拆开看', r:s => { s.add({know:3,fars:1}); return '信是写给一个矿上的女人的，写了七年。最后一封没写完，断了在半句话上。'; } },
      { t:'原样埋回去', r:s => { s.add({will:3}); return '你把箱子埋回去了，堆了个小土包。走的时候没回头。'; } }
    ]
  }
];


                                            


const EV7 = [

{
    id:'knight_try', w:6, once:true,
    cond:s => s.country==='卡西米尔' && s.age>=14 && s.age<=20 && !s.career,
    text:s => '竞技场在招侍从。管事看了你的身板，说可以试试，但先说好：摔下驮兽没人扶，死了算自己签的。',
    choices:[
      { t:'签。', r:s => { s.setCareer('骑士',0); s.add({vit:4,fame:2}); return '你签了。第一年你只负责刷马。'; } },
      { t:'不签，去当陪练', r:s => { s.setCareer('佣兵',0); s.add({vit:3}); return '陪练比侍从自由，也比侍从容易断骨头。'; } }
    ]
  },

{
    id:'arena', w:5, once:true,
    cond:s => s.country==='卡西米尔' && s.age>=16,
    text:s => '竞技场缺人。管事说，你这个身板，上去打一场，赢了够吃半年，输了也够吃半年——只要还爬得起来。',
    choices:[
      { t:'上', r:s => { s.setCareer('骑士',0); s.add({fame:6}); if (s.chance(0.3)) { s.add({vit:-8}); return '你赢了第一场，输在第二场。观众记住了你的名字，大概记了有两周。'; } s.add({wealth:3}); return '你赢了。观众在喊你的名字，那声音让你整晚没睡着。'; } },
      { t:'当赞助商底下的跑腿', r:s => { s.setCareer('商人',0); s.add({wealth:2,know:2}); return '你替人送合同、送钱、送话。你知道得太多了，但没人觉得你会说。'; } }
    ]
  },

{
    id:'kazimierz_contract', w:7, once:true, pri:1,
    cond:s => s.country==='卡西米尔' && careerIn(['骑士','佣兵'])(s) && s.age>=16,
    text:s => '赞助商把合同推过来。他说输赢都一样，只要「打得好看」，然后往你杯子里倒了酒。',
    choices:[
      { t:'签', r:s => { s.add({wealth:4,fame:2,will:-2}); return '你签了。第一场你明明能赢，却在第三回合「意外」失手。观众很满意。'; } },
      { t:'不签', r:s => { s.add({will:3,wealth:-1}); return '你把合同推了回去。他说可惜，然后去找了排在你后面的人。'; } },
      { t:'撕了，打真的', r:s => { s.add({fame:6,will:4}); if (s.chance(0.35)) { s.add({vit:-9}); return '你赢了那场，也断了三根肋骨。赞助商在包厢里鼓了掌，笑得很真。'; } return '你打出了自己最好的一场。没人再提合同的事。'; } },
      { t:'把合同给对手的经纪人看', r:s => { s.add({fame:3,will:2}); if (s.chance(0.3)) { s.add({wealth:-2,fame:-2}); return '对手把这件事捅了出去。赞助商没再找你，竞技场的入场名单也把你划掉了。'; } return '两家赞助商互相压价，你的分成反而涨了一截。'; } }
    ]
  },

{
    id:'kazimierz_agent', w:8, once:true, pri:1,
    cond:s => s.country==='卡西米尔' && s.career==='竞技经纪' && s.age>=18,
    text:s => '你在训练场外看了三天，最后签下的不是名骑士，是个十九岁、左臂有旧伤、连护具都要借的小子。他管你叫「先生」。',
    choices:[
      { t:'先让他打几场小的', r:s => { s.add({wealth:2,know:3}); return '他赢了两场、输了一场。第三场你押了全部积蓄，赢回来了。'; } },
      { t:'包装他，直接推上大场', r:s => { s.add({wealth:4,fame:3}); if (s.chance(0.4)) { s.add({vit:-2,wealth:-4}); return '大场第一轮他就被碾压了。观众记住了他的脸，也记住了他倒下时的样子。'; } return '他居然赢了。看台上有人问这小孩是谁，你把名片递了过去。'; } },
      { t:'跟他说实话：你会死在这上面', r:s => { s.add({will:4,fame:1}); return '他听完，说他知道。他说他家里还有两个妹妹。你没再劝。'; } }
    ]
  },

{
    id:'kazimierz_slander', w:5, once:true,
    cond:s => s.country==='卡西米尔' && s.career==='骑士' && s.careerTier>=2 && s.age>=20,
    text:s => '你赢了那场比赛。第二天，报纸上说你「疑似感染」，赞助商解约，竞技场把你的名字从名单上划掉了。',
    choices:[
      { t:'当众接受检测', r:s => { s.add({fame:4,will:4}); if (s.chance(0.5)) { return '检测结果是阴性。协会发了更正，但没人读第二天的报纸。'; } s.add({fame:-4,wealth:-3}); return '结果是阳性。你被当场带走，之后再也没有回到那块场地。'; } },
      { t:'走，不解释了', r:s => { s.exile(); s.add({will:5,fame:-2,wealth:-3}); return '你没解释，收拾东西就走了。马跑了很远，你一次也没回头。'; } },
      { t:'找人「讲和」', r:s => { s.add({wealth:-4,fame:2,will:-2}); return '钱花出去了，报道撤了。你知道这不是赢，只是买到了时间。'; } }
    ]
  }
  ,

  /* ───────── 退役的骑士 ───────── */
  {
    id:'kazimierz_retire', w:6, once:true, settlement:['town'],
    cond:s => s.country==='卡西米尔' && s.career==='骑士' && s.age>=32,
    text:s => '赞助商换了人。新的经纪人把你的合同放在桌上，说这个年纪，观众想看的是「告别」。',
    choices:[
      { t:'办一场告别赛', r:s => { s.retiredFrom='骑士'; s.leaveCareer(); s.flag('retired'); s.add({wealth:3,fame:4,will:-2}); return '你在满场的掌声里离开了赛场。散场之后，看台空得很快。'; } },
      { t:'不办，直接退役', r:s => { s.retiredFrom='骑士'; s.leaveCareer(); s.flag('retired'); s.add({will:3,fame:-2,wealth:-1}); return '你没开告别赛。有人骂你不懂规矩，也有人说这才像你。'; } },
      { t:'转去带新人', r:s => { s.setCareer('佣兵',1); s.add({know:3,fame:2}); return '你去了训练场。那些年轻人看你的眼神，跟你当年看别人一样。'; } }
    ]
  },

  /* ───────── 竞技场的赌局 ───────── */
  {
    id:'kazimierz_bets', w:5, once:true, settlement:['town'],
    cond:s => s.country==='卡西米尔' && s.age>=18,
    text:s => '赛前，有人塞给你一张纸条，上面写着一个名字和一个数，说照这个买。',
    choices:[
      { t:'照买', r:s => { if (s.stats.wealth>=2) { s.add({wealth:-2}); if (s.chance(0.4)) { s.add({wealth:5}); return '你赢了。纸条上那个人确实赢了，赢得很干净。'; } return '你输了。赛后有人拍了拍你的肩，说下次还有机会。'; } s.add({will:1}); return '你连下注的钱都不够。'; } },
      { t:'把纸条交上去', r:s => { s.add({fame:2,will:1}); if (s.chance(0.3)) { s.add({vit:-4}); return '交上去的第三天，你在巷子里被人堵了。'; } return '赛场查了一批人。纸条的事没有再被提起。'; } },
      { t:'扔了，当没看过', r:s => { s.add({will:2}); return '你把纸条扔进了排水沟。那天晚上的比赛你照常看完了。'; } }
    ]
  }
  ,

  /* ───────── 陪练 ───────── */
  {
    id:'kazimierz_sparring', w:6, once:true, settlement:['town'],
    cond:s => s.country==='卡西米尔' && s.age>=16 && careerIn(['佣兵','军人'])(s),
    text:s => '竞技场后台缺陪练。管事说得很清楚：你要挨打，不许还手太重，一天结一次钱。',
    choices:[
      { t:'干', r:s => { s.add({wealth:2,vit:2,will:-1}); if (s.chance(0.3)) { s.add({vit:-4}); return '你被一记重拳打得耳鸣了一周。管事照旧付了钱。'; } return '你挨了一个月。那些骑士的手法，你摸清了大半。'; } },
      { t:'只干三天，看清楚套路就走', r:s => { s.add({know:3,fars:1}); return '你记下了他们的步法。第四天，管事说你不合适。'; } },
      { t:'不干，这活没有出路', r:s => { s.add({will:1}); return '你走了。身后传来木剑敲在护具上的声音。'; } }
    ]
  },

  /* ───────── 成名之后 ───────── */
  {
    id:'kazimierz_fame', w:6, once:true, settlement:['town'],
    cond:s => s.country==='卡西米尔' && s.career==='骑士' && s.careerTier>=2 && s.age>=24,
    text:s => '你赢了几场之后，有人开始往你手里塞东西：一份代言合同，一张写着数字的纸，和一个不太干净的名字。',
    choices:[
      { t:'签代言', r:s => { s.add({wealth:4,fame:2}); if (s.chance(0.3)) { s.add({fame:-3}); return '代言的产品出了事。记者来问的时候，你说自己只是签了个名字。'; } return '你的脸被印在了海报上。街上有人认出你。'; } },
      { t:'只比赛，不代言', r:s => { s.add({fame:1,will:3,wealth:-1}); return '你把合同退了回去。赞助商从此不再提你的名字。'; } },
      { t:'问那个名字是谁', r:s => { s.add({know:3,will:2}); if (s.chance(0.35)) { s.add({fame:-2}); return '对方笑了笑，说：你不需要知道。后来的比赛，裁判对你的判罚开始变得很严。'; } return '对方说了。你听完，把纸推了回去。'; } }
    ]
  },

  /* ───────── 感染者骑士 ───────── */
  {
    id:'kazimierz_infected_knight', w:7, once:true, settlement:['town'],
    cond:s => s.country==='卡西米尔' && s.infected && s.career==='骑士',
    text:s => '赛前的体检报告被人看见了。赛场上有人开始喊，说这块场地上不该有感染者。',
    choices:[
      { t:'照常上场', r:s => { s.add({fame:4,will:4,vit:-2}); if (s.chance(0.35)) { s.add({fame:-4}); return '你上了场。裁判在第三回合叫了停，理由是「保护选手」。'; } return '你上了场，也赢了。看台上那阵嘘声，你后来记了很久。'; } },
      { t:'退赛，把话说清楚再走', r:s => { s.add({will:3,know:2,fame:-1}); return '你退赛了。走出赛场的时候，有几个人跟着你，一直跟到门口。'; } },
      { t:'去找愿意让你上场的地方', r:s => { s.exile(); s.add({will:3,fars:2}); return '你去了另一座城。那里的场子小，但门口的告示上没写那一条。'; } }
    ]
  }
];


                                            


const EV8 = [

{
    id:'mercenary_road', w:5, once:true,
    cond:s => s.country==='卡兹戴尔' && s.age>=15,
    text:s => '城里来了一队人，说管饭，说按人头分钱，说死了一定有人收尸。他们说话的时候在笑。',
    choices:[
      { t:'跟着走', r:s => { s.setCareer('佣兵',0); s.add({vit:3,fame:2}); return '你跟着他们走了。第一仗你只是搬弹药，但晚上吐了很久。'; } },
      { t:'留下来学手艺', r:s => { s.setCareer('工匠',0); s.add({know:3}); return '你留在城里修东西。修着修着，你开始修一些不该修的东西。'; } },
      { t:'带着家人离开', r:s => { s.exile(); s.add({wealth:-3,will:3}); return '你们走了。城门口没人拦，也没人送。'; } }
    ]
  },

{
    id:'kazdel_1094', w:8, once:true,
    cond:s => s.country==='卡兹戴尔' && inYears(1094, 1096)(s) && s.age>=14,
    text:s => '特蕾西娅死了。消息在城里传了一夜，第二天早上，街上的人照常开门做买卖，只是没人抬头看天。',
    choices:[
      { t:'去罗德岛那边看看', r:s => { s.setCareer('干员',0); s.add({fame:3,know:2}); return '你在城外的队伍里排了半天。那人问你叫什么，你说了一个假名，他没多问。'; } },
      { t:'留下，跟着军事委员会', r:s => { s.setCareer('佣兵',1); s.add({fame:2,vit:2,will:-2}); return '你留下了。发下来的臂章是新的，布还硬。'; } },
      { t:'收拾东西走人', r:s => { s.exile(); s.add({will:3,wealth:-2}); return '你走了。城门口没人拦，也没人送。'; } }
    ]
  },

{
    id:'kazdel_court', w:8, once:true, pri:1,
    cond:s => s.country==='卡兹戴尔' && s.career==='王庭侍从' && s.age>=15,
    text:s => '王庭摆宴。座上的人换了一半，另外一半你从来没见过。有人让你去把西边那扇门锁上。',
    choices:[
      { t:'去锁门', r:s => { s.add({will:3,fame:2}); return '你锁了门。宴席散后，那扇门一直没人再开。'; } },
      { t:'先去门前看一眼', r:s => { s.add({know:4,will:2}); if (s.chance(0.3)) { s.add({vit:-6}); return '门后有人，还活着。你被后头的人拽走，之后的事你被要求忘掉。'; } return '门后是空的，只有一张摆好的椅子。你锁了门，什么也没说。'; } },
      { t:'把钥匙「弄丢」', r:s => { s.add({fars:3,will:2,fame:-2}); if (s.chance(0.25)) { s.add({vit:-5}); return '找不到钥匙，宴会停了半个时辰。有人记住了你。'; } return '钥匙没找到。门最后是从外面撞开的，里面的人跑了。'; } }
    ]
  },

{
    id:'babel_recruit', w:8, once:true,
    cond:s => s.country==='卡兹戴尔' && inYears(1086, 1094)(s) && s.age>=15,
    text:s => '城外停着一艘船，很大，比这座城见过的任何东西都大。船上的人下来招人，说管饭、管药、不问出身。',
    choices:[
      { t:'上船', r:s => { s.setCareer('干员',0); s.flag('babel'); s.add({know:3,fame:2}); return '你上了船。船上的人讲话都很快，走路也很快，像是怕来不及。'; } },
      { t:'留在城里', r:s => { s.add({will:2,fame:-1}); return '你没上船。后来那艘船的名字，你在很多地方又听到过。'; } },
      { t:'去军委会那边报个信', r:s => { s.add({wealth:2,fame:-4,will:-2}); s.flag('informer'); return '你报了个信。第二天城门口多了几具尸体，脸朝下。'; } }
    ]
  },

{
    id:'kazdel_try_court', w:9, once:true, pri:1,
    cond:s => s.country==='卡兹戴尔' && s.race.n==='萨卡兹' && s.age>=12 && s.age<=20 && s.career!=='王庭侍从' &&
              (s.career==='' || careerIn(['流民','工匠','佣兵','匪徒'])(s)),
    text:s => '王庭要人。来挑人的那位没穿甲，只在袖口有一道旧金线。他看了看你的手，说：跟王庭做事，做得再好也不会有名字。',
    choices:[
      { t:'去', r:s => { s.setCareer('王庭侍从',0); s.add({will:4,fame:1}); return '你跟着他进了那道门。里面的人说话都很轻，脚步也轻。'; } },
      { t:'不去，我要留名字', r:s => { s.add({fame:3,will:3}); return '他看了你一会儿，说：那你会很辛苦。然后走了。'; } },
      { t:'问一句：王庭现在是谁的王庭', r:s => { s.add({know:3,arts:2}); if (s.chance(0.35)) { s.setCareer('王庭侍从',0); return '他停了一下，说：问得好。跟我来，这个问题以后有的是机会问。'; } return '他没答，转身走了。你后来才知道，这个问题在当时不能问。'; } }
    ]
  }
  ,

  /* ───────── 拔营 ───────── */
  {
    id:'kazdel_move_out', w:7, once:true, settlement:['town','wild'],
    cond:s => s.country==='卡兹戴尔' && s.age>=16 && !careerIn(['军人','内卫'])(s),
    text:s => '军事委员会要拔营了。营地里的人都在收东西，也有人在问，这一趟是去打仗，还是去「驻防」。',
    choices:[
      { t:'跟着走', r:s => { s.setCareer('佣兵',0); s.add({vit:2,fame:2,will:1}); return '你跟着队伍走了很远。到地方才知道，那座城叫伦蒂尼姆。'; } },
      { t:'留下，看着营地', r:s => { s.add({will:2,know:1}); return '你留下了。营地空下来以后，风把帐篷吹得响了一整夜。'; } },
      { t:'问长官，我们要去多久', r:s => { s.add({know:2,will:1}); return '长官说：不知道。他说这两个字的时候，没有看你。'; } }
    ]
  },

  /* ───────── 王庭的清算 ───────── */
  {
    id:'kazdel_purge', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='卡兹戴尔' && s.age>=18,
    text:s => '有人来查旧账。名单上的人，都是当年站在另一边的。你认识其中两个。',
    choices:[
      { t:'说自己什么都不知道', r:s => { s.add({will:1,know:1}); return '他们问了三遍。你答了三遍一样的话。'; } },
      { t:'替其中一个作保', r:s => { s.add({will:4,fame:2}); if (s.chance(0.35)) { s.add({vit:-6,fame:-3}); return '作保的话刚说完，你自己也被写进了名单。'; } return '那个人被放了出来。他后来再没提过这件事。'; } },
      { t:'把知道的都说出来', r:s => { s.add({wealth:1,fame:-4}); s.flag('informer'); return '你说了。名单上少了一个人，那之后没有人再跟你一起喝酒。'; } }
    ]
  },

  /* ───────── 雇佣兵的价 ───────── */
  {
    id:'kazdel_price', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='卡兹戴尔' && careerIn(['佣兵','军人'])(s) && s.age>=20,
    text:s => '雇主开出价码，比市面高两成。他没说要去打谁，只说要「能站到最后的人」。',
    choices:[
      { t:'接', r:s => { s.add({wealth:3,fame:1,vit:-1}); if (s.chance(0.3)) { s.add({vit:-7}); return '这一趟回来的人不到一半。你活着，钱也拿到了。'; } return '你站到了最后。雇主付钱的时候没有多说一句。'; } },
      { t:'先问清楚打谁', r:s => { s.add({know:2,will:2}); if (s.chance(0.3)) { s.add({wealth:-1}); return '他听完就把价压回市面价，说「想太多的人不值那个钱」。'; } return '他说了实话。你听完，拒绝了。'; } },
      { t:'不接，推荐别人', r:s => { s.add({fame:1,will:1}); return '你把活推给了一队新人。后来听说，他们没回来几个。'; } }
    ]
  }
];


                                            


const EV9 = [

{
    id:'laterano_trial', w:6, once:true, pri:1,
    cond:s => s.country==='拉特兰' && s.age>=14,
    text:s => '公证所的钟敲了三下。你被叫进去，桌上摆着一把没上膛的铳，和一张写着你名字的纸。',
    choices:[
      { t:'如实说', r:s => { s.add({will:2,know:3}); return '你说完，记录的人抬头看了你一眼，把纸翻过去写了几个字。'; } },
      { t:'什么都不说', r:s => { s.add({will:4,fame:-1}); return '你沉默了十一分钟。最后他们说「可以了」，语气听不出结论。'; } },
      { t:'反问一句教义', r:s => { s.add({fame:2,arts:2}); if (s.chance(0.3)) { s.add({fame:-3}); return '你问的那句话被记进了档案。之后的三年，你每次出境都要多等两天。'; } return '对面的人愣了一下，然后笑了：这个问题他们也答不上来。'; } },
      { t:'要求见一位公证人', r:s => { s.add({know:3}); if (s.chance(0.25)) { s.flag('registered'); return '公证人来了，问的话比里面那位细十倍。你的名字被写进了一份更长的档案。'; } return '公证人听了半小时，最后说：你可以走了。'; } }
    ]
  },

{
    id:'laterano_gun', w:7, once:true, pri:1,
    cond:s => s.country==='拉特兰' && s.career==='工匠' && s.age>=16,
    text:s => '有人出很高的价，要一把没有编号的铳。他说只是收藏，说完把手套往上拉了拉。',
    choices:[
      { t:'接', r:s => { s.add({wealth:5,fame:-2}); if (s.chance(0.3)) { s.add({vit:-4,wealth:-3}); return '活做完了，钱也收了。半年后有人上门，你的工具全被收走，人被打了一顿。'; } return '你做了。此后每听到街上的铳声，你都会停顿半秒。'; } },
      { t:'拒绝', r:s => { s.add({will:3,wealth:-1}); return '你说这活做不了。他没再劝，只是记住了你的脸。'; } },
      { t:'报给公证所', r:s => { s.add({fame:3,wealth:-1}); return '第二天那人就消失了。公证所给了你一张收据，上面没写事由。'; } }
    ]
  },

{
    id:'laterano_gunner', w:8, once:true, pri:1,
    cond:s => s.country==='拉特兰' && s.career==='铳骑' && s.age>=16,
    text:s => '守护铳发下来那天，你被要求对着靶子射三发。第三发之前，教官问你：你知道这一发打的是什么吗。',
    choices:[
      { t:'「打的是敌人。」', r:s => { s.add({vit:3,will:2}); return '教官点点头，让你开火。三发全中。'; } },
      { t:'「打的是我自己答应过的事。」', r:s => { s.add({will:4,arts:2}); return '教官看了你很久，说：记住这句话，别在能开火的时候忘了它。'; } },
      { t:'不答，直接开火', r:s => { s.add({fars:2,fame:-1}); return '三发全中。教官在记录上写：手感好，态度不明。'; } }
    ]
  },

{
    id:'laterano_try_gun', w:9, once:true, pri:1,
    cond:s => s.country==='拉特兰' && s.age>=14 && s.age<=24 && s.career!=='铳骑' &&
              (s.career==='' || careerIn(['公证人','修士','卫士'])(s)),
    text:s => '铳骑的选拔在圣城后山。管事的人把一支空的守护铳放在桌上，说：先别碰它，先说说你为什么想拿。',
    choices:[
      { t:'「因为总得有人站在前面。」', r:s => {
          /* 非萨科塔不是不可能，只是极罕见——菲亚梅塔那样的例外 */
          if (s.race.n !== '萨科塔' && !s.chance(0.12)) {
            s.add({ will:2, fame:-1 });
            return '管事的人听完，把铳收了回去。他说：这句话很好，但你不是萨科塔。你没有争辩。';
          }
          s.setCareer('铳骑',0); s.add({vit:4,will:4,fame:3});
          return s.race.n === '萨科塔'
            ? '他点点头，把铳推过来。你成了见习铳骑，第一课是学怎么在开火之前先说清楚话。'
            : '他看了你很久，最后把铳推了过来。这一批里只有你一个不是萨科塔——他让你记住这一点。'; } },
      { t:'「因为家里需要一份稳定的差事。」', r:s => { s.add({will:2,know:2}); if (s.chance(0.4)) { s.add({fame:1}); return '他笑了一下，说：这话实在。'; } return '他摇了摇头，说：这里不是找差事的地方。'; } },
      { t:'不答，直接伸手拿铳', r:s => { s.add({fars:2,fame:-2}); return '他的手比你快。铳没被拿走，但那张纸上的名字也没写上你。'; } }
    ]
  }
  ,

  /* ───────── 甜品铺 ───────── */
  {
    id:'laterano_sweets', w:5, once:true, settlement:['mobile','town'],
    cond:s => s.country==='拉特兰' && s.age>=12,
    text:s => '甜品铺子出了新口味，排队的人拐了个弯。前面两个公证所的人也在排队，制服外套搭在胳膊上。',
    choices:[
      { t:'排队买一份', r:s => { s.add({wealth:-1,will:1}); return '你买到了最后几份之一。甜得有点过分，但你吃完了。'; } },
      { t:'让给后面那个孩子', r:s => { s.add({fame:2,will:2}); return '孩子拿着纸盒跑了。他母亲追上来道谢，说这孩子一年没吃过这个。'; } },
      { t:'问公证所的人，今天怎么有空', r:s => { s.add({know:2,fame:1}); if (s.chance(0.25)) { s.add({fame:-1}); return '他们笑了笑，没答。你的名字大概被记了一笔。'; } return '其中一个说：今天不办业务。说完咬了一口。'; } }
    ]
  },

  /* ───────── 遗嘱 ───────── */
  {
    id:'laterano_will', w:5, once:true, settlement:['mobile','town'],
    cond:s => s.country==='拉特兰' && s.age>=25,
    text:s => '公证所的人来找你，说有位不相识的人把一笔钱留给了「名字最像的那个人」。你恰好是。',
    choices:[
      { t:'收下', r:s => { s.add({wealth:4,fame:-1}); return '钱不多。你签了字，公证人把笔收了回去。'; } },
      { t:'问那个人是谁', r:s => { s.add({know:3,will:1}); return '公证人翻了册子，说：一个在城外开过铺子的人。剩下的，档案里没有。'; } },
      { t:'让公证所转交给更需要的人', r:s => { s.add({fame:3,will:2}); return '公证人看了你一眼，说：这在拉特兰也算一种遗嘱的履行方式。'; } }
    ]
  }
  ,

  /* ───────── 押送 ───────── */
  {
    id:'laterano_escort', w:6, once:true, settlement:['mobile','town'],
    cond:s => s.country==='拉特兰' && s.age>=20,
    text:s => '公证所派你押一个人出城。档案上写着「萨卡兹」，别的什么都没写。他一路没说话，手上有茧。',
    choices:[
      { t:'照章送到', r:s => { s.add({fame:2,will:-2}); return '你把人交到了界碑外。他走之前回头看了一眼，没说什么。'; } },
      { t:'半路放他走', r:s => { s.add({will:4,fame:-3}); if (s.chance(0.35)) { s.flag('registered'); return '少了一个人，档案上要有人担。你被记了一笔，往后三年没再接到外差。'; } return '你解开了绳子。他走了，脚步不快，也没有回头。'; } },
      { t:'问他到底做了什么', r:s => { s.add({know:3,will:1}); return '他说：我是萨卡兹。就这样。'; } }
    ]
  },

  /* ───────── 堕天使 ───────── */
  {
    id:'laterano_fallen', w:5, once:true, settlement:['mobile','town'],
    cond:s => s.country==='拉特兰' && s.age>=16,
    text:s => '街上的人都绕开某个人走。她还有光环，但已经不再亮了——那是堕天。公证所仍然让她挂着职。',
    choices:[
      { t:'绕开', r:s => { s.add({will:1,know:1}); return '你绕了过去。之后很长一段时间，你都会想起那个背影。'; } },
      { t:'照常跟她打招呼', r:s => { s.add({fame:-1,will:3,know:1}); return '她愣了一下，然后回了一句「早」。第二天，她主动跟你说了第二句话。'; } },
      { t:'去问公证所，为什么还留着她', r:s => { s.add({know:3,will:2}); return '办事的人说：教宗允许他们选。他说这话时，声音很平。'; } }
    ]
  },

  /* ───────── 万国峰会 ───────── */
  {
    id:'laterano_council', w:5, once:true, settlement:['mobile','town'],
    cond:s => s.country==='拉特兰' && s.year===1099,
    text:s => '城里的旅馆全住满了。各国来的人穿着不一样的衣服，在同一张桌子上说话——这是第一次。',
    choices:[
      { t:'去当差，端茶递水', r:s => { s.add({know:3,fame:1,wealth:1}); return '你端了三天茶。桌上说的话，你听懂了一半。'; } },
      { t:'在门口听', r:s => { s.add({know:2,will:1}); return '你站在门外，听里面的人为一个词争了半小时。'; } },
      { t:'不凑这个热闹', r:s => { s.add({will:1}); return '你没去。那几天城里很吵，你也照旧过。'; } }
    ]
  }
];


                                            


const EV10 = [

{
    id:'leithanien_exam', w:7, once:true, pri:1,
    cond:s => s.country==='莱塔尼亚' && s.age>=12 && s.age<=24 && ['学者','术师','乐师'].includes(s.career || '学者'),
    text:s => '学院的大门开着，台阶上全是背书的人。有人背到一半哭了，然后接着背。',
    choices:[
      { t:'考', r:s => { s.add({know:5,will:2}); if (s.chance(0.3)) { s.add({arts:4}); return '你考上了，而且是公费。信寄回家的那天，母亲把它读了三遍。'; } return '你差了十一分。榜下有人笑，有人蹲在地上不起来。'; } },
      { t:'不考了，去当学徒', r:s => { s.setCareer('工匠',0); s.add({know:3,wealth:1}); return '你去了工坊。师傅说，手比脑子实在。'; } },
      { t:'走选帝侯的门路', r:s => { if (s.stats.wealth>=3) { s.add({wealth:-3,fame:4}); return '一封推荐信换了一个名额。你坐在考场里，知道这张卷子其实已经批过了。'; } s.add({will:3}); return '你没有那份家底。你在台阶上坐了一下午，然后把书卖了。'; } }
    ]
  },

{
    id:'leithanien_tower', w:7, once:true, pri:1,
    cond:s => s.country==='莱塔尼亚' && careerIn(['术师','学者'])(s) && s.age>=18,
    text:s => '高塔的实验室半夜炸了。第一个赶到的守夜人说，那声音不像爆炸，像有什么东西被吸了进去。',
    choices:[
      { t:'进去抢资料', r:s => { s.add({know:5,arts:3}); if (s.chance(0.35)) { s.add({vit:-8}); s.expose(10); return '资料抢出来了，你的左耳从此听不见高音。'; } return '你抱出了一整箱笔记。后来那些笔记救了三个做同样实验的人。'; } },
      { t:'先报警，等专业的人来', r:s => { s.add({will:2,know:2}); return '你站在警戒线外面，看他们抬出两个盖着布的东西。'; } },
      { t:'冲进去把人拖出来', r:s => { s.add({fame:5,will:4,vit:-4}); s.expose(6); return '你拖出来两个人。第三个没能拖动。'; } }
    ]
  },

{
    id:'leithanien_bastard', w:5, once:true,
    cond:s => s.country==='莱塔尼亚' && s.age>=14 && (careerIn(['学者', '术师'])(s)||s.career==='乐师'),
    text:s => '家族的人终于找上门。他们说，看在你天赋的份上，可以给你一个名字、一间琴房，条件是别再提你母亲。',
    choices:[
      { t:'接受', r:s => { s.add({wealth:4,fame:3,will:-3}); return '你搬进了那栋房子。房子很大，你只用了最小的那一间。'; } },
      { t:'拒绝', r:s => { s.add({will:5,know:2,wealth:-2}); return '你把门关上了。第二天，你的名字从学院的资助名单里消失了。'; } },
      { t:'当着他们的面弹完一首', r:s => { s.add({arts:4,fame:4,will:2}); if (s.chance(0.3)) { s.add({wealth:-2}); return '你弹完了，一句话没说。他们走的时候，谁也没提条件。'; } return '你弹到一半停了。他们说：果然还是那女人的孩子。'; } }
    ]
  }
  ,

  /* ───────── 琴房里的术式 ───────── */
  {
    id:'leithanien_music', w:7, once:true, settlement:['town'],
    cond:s => s.country==='莱塔尼亚' && s.age>=14,
    text:s => '老师让你在琴房里练一个音，练到它「能立起来」。你弹了一个下午，那个音始终是散的。',
    choices:[
      { t:'继续练', r:s => { s.add({arts:4,know:2,will:2}); return '练到第七天，那个音终于立住了。老师听完，只说：再来一次。'; } },
      { t:'换个方法，把乐理翻出来看', r:s => { s.add({know:4,arts:1}); return '你翻了三天谱子，找到一处别人没提过的记号。老师说这不规矩，但没有否定。'; } },
      { t:'放弃，改学别的', r:s => { s.add({know:2,will:-1}); return '你把琴盖上了。老师没有留你。'; } }
    ]
  },

  /* ───────── 选帝侯的征收 ───────── */
  {
    id:'leithanien_elector', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='莱塔尼亚' && s.age>=16,
    text:s => '选帝侯的人来收「术式税」。他们说这不是钱的事，是看你还认不认这顶冠。',
    choices:[
      { t:'交', r:s => { s.add({wealth:-2,will:1}); return '你交了。收据上盖着一个你不认识的纹章。'; } },
      { t:'不交，把凭证翻出来给他们看', r:s => { s.add({know:3,will:2}); if (s.chance(0.3)) { s.add({wealth:-4}); return '他们说你那张凭证过期了，罚了两倍。'; } return '他们把册子翻了三遍，最后走了。'; } },
      { t:'替整条街垫上', r:s => { if (s.stats.wealth>=4) { s.add({wealth:-4,fame:3}); return '你替七户人家垫了。那年冬天，整条街都记着这件事。'; } s.add({will:1,fame:1}); return '你摸了摸钱袋，只够自己那份。'; } }
    ]
  },

  /* ───────── 高塔的名额 ───────── */
  {
    id:'leithanien_tower_place', w:6, once:true, settlement:['town'],
    cond:s => s.country==='莱塔尼亚' && s.age>=16 && s.stats.arts>=50,
    text:s => '高塔今年放了两个名额，全城适龄的人都去了。报名处的桌子后面坐着三个人，从头到尾没抬过头。',
    choices:[
      { t:'按规矩考', r:s => { s.add({arts:2,know:2}); if (s.chance(0.35)) { s.add({fame:3}); s.setCareer('术师',0); return '你考进去了。名单贴出来那天，你母亲在门口站了很久。'; } return '你没进。第二年，你听说那两个名额早就定好了。'; } },
      { t:'托人递话', r:s => { if (s.stats.wealth>=3) { s.add({wealth:-3,fame:1}); if (s.chance(0.4)) { s.setCareer('术师',0); return '话递进去了。你考得一般，但进去了。'; } return '钱花了，人没见着。'; } s.add({will:1}); return '你凑不出打点的钱。'; } },
      { t:'不考了，去当乐师', r:s => { s.setCareer('乐师',0); s.add({know:2,will:2}); return '你去了乐队。有人说这是退而求其次，你不这么想。'; } }
    ]
  }
  ,

  /* ───────── 链：宫廷乐长 ───────── */
  {
    id:'chain_leithanien_court', w:6, once:true, pri:1,
    cond:s => s.country==='莱塔尼亚' && s.career==='乐师' && s.careerTier>=2 && s.stats.arts>=56 && s.age>=28,
    text:s => '宫廷要一个能在宴会上单独弹一段的人。有人推荐了你，也有人等着看你出丑。',
    choices:[
      { t:'弹自己写的', r:s => { s.add({arts:4,fame:4,will:2}); if (s.chance(0.4)) { s.careerTier = 3; s.flag('court_musician'); return '你弹完了。席上没人说话，女皇先鼓了掌。'; } return '你弹完了。掌声有，但不算热烈。'; } },
      { t:'弹他们想听的', r:s => { s.add({fame:2,wealth:3,will:-1}); return '你弹了他们想听的。有人当场记下了你的名字。'; } },
      { t:'推掉，说自己不配', r:s => { s.add({will:2,know:1}); return '你推了。推荐你的人很失望，你倒是睡得着了。'; } }
    ]
  },

  /* ───────── 链：高塔的一席 ───────── */
  {
    id:'chain_leithanien_tower', w:6, once:true, pri:1,
    cond:s => s.country==='莱塔尼亚' && s.career==='术师' && s.careerTier>=2 && s.stats.arts>=60 && s.age>=30,
    text:s => '高塔要在评议会上补一席。有人递来一份提案，说只要你愿意签，这一席就是你的。',
    choices:[
      { t:'签了', r:s => { s.add({arts:3,fame:3,wealth:2}); s.careerTier = 3; s.flag('tower_seat'); return '你签了。那一席归你，提案归别人。'; } },
      { t:'不签，自己把术式做出来', r:s => { s.add({arts:5,know:3,will:3}); if (s.chance(0.4)) { s.careerTier = 3; s.flag('tower_seat'); return '术式立住了。评议会上没有人再提那份提案。'; } return '术式在最后一刻散了。你被记成「不合作」。'; } },
      { t:'不参与', r:s => { s.add({will:2}); return '你没去。那一席给了另一个人，他后来很少下楼。'; } }
    ]
  }
];


                                            

const EV11 = [

{
    id:'rim_company', w:10, once:true, pri:1,
    cond:s => s.career==='矿工' && s.country==='雷姆必拓' && s.age>=13,
    text:s => '公司来人检查安全。他戴着白手套，在扶手上摸了一下，看了一眼表，说「很好」。',
    choices:[
      { t:'在表上签字', r:s => { s.add({wealth:1,will:-1}); return '你签了。白手套走的时候，把那张表留给了工头。'; } },
      { t:'说不合格，要求整改', r:s => { s.add({fame:2,wealth:-2}); if (s.chance(0.25)) { s.add({vit:-4}); s.expose(10); return '你被调去了最深的那条巷道。他们说那里「更合适你」。'; } return '支架后来真的换了。换的时候你已经不在那个班上了。'; } },
      { t:'把真正的隐患写进报告', r:s => { s.add({will:3,know:2}); if (s.chance(0.2)) { s.add({fame:-1}); return '报告递上去，第二周一模一样地发回来了，只是盖了别人的章。'; } return '报告被抄送了三份。第三份落到了一个不该看的人手里，也救了几个人。'; } }
    ]
  },

{
    id:'rimbilliton_clerk', w:8, once:true, pri:1,
    cond:s => s.country==='雷姆必拓' && s.career==='公司职员' && s.age>=16,
    text:s => '月度报表上，事故一栏是空的。你知道不是空的——上个班次下去的人，少回来了两个。',
    choices:[
      { t:'按上面说的写零', r:s => { s.add({wealth:3,will:-3}); return '你填了零。报表交上去，奖金批下来了。那个月你一次也没下过井。'; } },
      { t:'照实填', r:s => { s.add({will:4,fame:2,wealth:-2}); if (s.chance(0.3)) { s.add({fame:-2}); return '报表被打回来三次。第四次，你的名字被调到了别的部门。'; } return '报表照实交上去。总部的检查队来了，赔了钱，也换了支架。'; } },
      { t:'把数字改成「设备故障」', r:s => { s.add({know:3,will:1}); return '事故不算人身，算设备。数字好看，家属拿到的钱少了一半。'; } }
    ]
  }
  ,

  /* ───────── 矿队招人 ───────── */
  {
    id:'rim_mine_crew', w:8, once:true, settlement:['town'],
    cond:s => s.country==='雷姆必拓' && s.age>=16 && !s.career,
    text:s => '矿队在招人。管事的是个卡特斯，说话很快，把工钱、班次和「出事怎么算」一口气讲完了。',
    choices:[
      { t:'下井', r:s => { s.setCareer('矿工',0); s.add({vit:3,wealth:2}); return '你下了井。第一天下来，耳朵里一直响到半夜。'; } },
      { t:'在地面做工', r:s => { s.setCareer('工匠',0); s.add({vit:2,know:2}); return '你留在地面，修轨道、看绞车。井下的声音传上来的时候，你总是先抬头。'; } },
      { t:'不干，去别处看看', r:s => { s.add({fars:2,will:1,wealth:-1}); return '你没签。走出矿场的时候，身后有人在喊另一批人的名字。'; } }
    ]
  },

  /* ───────── 猎人的下场 ───────── */
  {
    id:'rim_hunter', w:7, once:true, settlement:['wild','town'], jobs:['猎人'],
    cond:s => s.country==='雷姆必拓' && s.age>=18 && s.infected,
    text:s => '你原来是猎人。矿区的卫生所给你出了一张单子，从那天起，没有人再雇你。',
    choices:[
      { t:'瞒着，接私活', r:s => { s.add({fars:3,wealth:1,will:-2}); if (s.chance(0.3)) { s.add({fame:-3,wealth:-2}); return '雇主认出了你手上的结晶。他把订金要了回去，还报了官。'; } return '你接了几趟私活，白天不出门，夜里走。'; } },
      { t:'离开矿区，往内陆走', r:s => { s.exile(); s.add({will:3,vit:-1}); return '你走了。路上没人问你手上是什么，也没人问你叫什么。'; } },
      { t:'去问哪里能治', r:s => { if (s.year < 1094) { s.add({will:1}); return '你打听了一圈，没有人听说过这个名字。'; } s.flag('rhodes'); s.add({will:2,know:1}); return '办事处的人给你做了登记，说药不便宜，但能先欠着。'; } }
    ]
  },

  /* ───────── 天灾信使 ───────── */
  {
    id:'rim_catastrophe_scout', w:6, once:true, settlement:['town','wild'], jobs:['矿工','信使','工匠','研究员'],
    cond:s => s.country==='雷姆必拓' && s.age>=15,
    text:s => '矿队随行的天灾信使要换人。老信使说这活得有人愿意学，学会之前得先跟着跑三年。',
    choices:[
      { t:'跟着学看天', r:s => { s.add({know:4,will:2}); s.setCareer('信使',0); return '你学会了看云底的颜色，也学会了在别人都不信的时候坚持改道。'; } },
      { t:'不去，矿上更实在', r:s => { s.add({vit:2,wealth:1}); return '你留在了矿上。老信使第二年就没再来。'; } },
      { t:'问他，这活值不值', r:s => { s.add({know:2,will:1}); return '他说：不值。但总得有人看天，不然死的是几十号人。'; } }
    ]
  }
];


                                            


const EV12 = [

{
    id:'sargon_pasha', w:7, once:true, pri:1,
    cond:s => s.country==='萨尔贡' && careerIn(['商人','农人','工匠','猎人'])(s) && s.age>=14,
    text:s => '帕夏的税官来了，带着一本账和两个拿刀的人。他先问收成，再问家里有几口人。',
    choices:[
      { t:'照账交', r:s => { s.add({wealth:-3,will:1}); return '你交了。税官在本子上划了一道，说了句「明年见」。'; } },
      { t:'把粮藏进地窖', r:s => { s.add({fars:2}); if (s.chance(0.35)) { s.add({wealth:-5,vit:-3}); return '他们翻出来了。地窖被砸开，粮被拉走，你被打了一顿。'; } return '他们没找到。那年冬天你家里有粮，隔壁没有。'; } },
      { t:'送点别的', r:s => { s.add({wealth:-2,know:2}); if (s.chance(0.15)) { s.add({fame:3}); return '你送的东西正合他意。税官记住了你的名字，这既是好事也是坏事。'; } return '你送了一坛酒和两张兽皮。他收下了，账上少记了两成。'; } }
    ]
  },

{
    id:'sargon_rain', w:7, once:true, pri:1,
    cond:s => s.country==='萨尔贡' && careerIn(['猎人','农人','流民'])(s) && s.age>=13,
    text:s => '雨林深处有一块空地，草长得太整齐了，像有人割过，但地上没有任何脚印。',
    choices:[
      { t:'进去看', r:s => { s.add({know:4}); if (s.chance(0.3)) { s.add({vit:-5}); return '你走进去，然后什么都不记得了。醒来时天已经黑了，人躺在空地边上。'; } return '空地中央有一块石台，上面什么也没有。你在本子上画了下来。'; } },
      { t:'绕开', r:s => { s.add({will:3}); return '你绕了半里地。走出雨林时，你觉得背后一直有人在看。'; } },
      { t:'在边上点一堆火', r:s => { s.add({fame:2,will:2}); if (s.chance(0.25)) { s.add({vit:-6}); return '火点着了。林子安静下来，然后又响起来，声音不太对。你跑了一夜。'; } return '你点了火，守到天亮。什么都没有来。'; } }
    ]
  },

{
    id:'sargon_sand', w:8, once:true, pri:1,
    cond:s => s.country==='萨尔贡' && s.career==='沙民' && s.age>=15,
    text:s => '商队要去沙海那头。老向导说这个季节不该走，价钱开到三倍，没人接。你接了。',
    choices:[
      { t:'白天休息，夜里赶路', r:s => { s.add({know:4,fars:3,wealth:3}); if (s.chance(0.2)) { s.add({vit:-5}); return '你们走了六夜，最后一夜遇上风。丢了两头驮兽，人都在。'; } return '你们按星位走，一夜没偏。商队老板说，下次还找你。'; } },
      { t:'贴着老路走，慢一点', r:s => { s.add({wealth:1,will:2}); return '慢了三倍，也平安到了。老板嫌耽误，扣了一半钱。'; } },
      { t:'半路改道去绿洲', r:s => { s.add({know:2,will:2}); if (s.chance(0.3)) { s.add({vit:-6,wealth:-2}); return '绿洲干了。你们靠带的水撑到下一个井，商队里死了两个人。'; } return '绿洲还在。你们补了水，还坐下喝了茶。'; } }
    ]
  }
  ,

  /* ───────── 王酋的税 ───────── */
  {
    id:'sargon_chief_tax', w:7, once:true, settlement:['wild','town'],
    cond:s => s.country==='萨尔贡' && s.age>=15,
    text:s => '王酋的人骑着牲口来了，身后跟着两个记账的。他们说今年的水税加了一成，理由是「渠修了」。',
    choices:[
      { t:'交了', r:s => { s.add({wealth:-2,will:1}); return '你交了。收据写在兽皮上，字歪得很。'; } },
      { t:'说渠没修', r:s => { s.add({will:3,know:1}); if (s.chance(0.35)) { s.add({wealth:-3,vit:-3}); return '记账的人当场把数改成加两成，说是「顶撞的份」。'; } return '他翻了翻册子，说：那就按旧例。'; } },
      { t:'凑钱挖一口自己的井', r:s => { if (s.stats.wealth>=4) { s.add({wealth:-4,fame:3,know:2}); return '井挖了半个月，出水那天全村都来了。王酋的人第二年没再来收水税。'; } s.add({will:1}); return '你算了一下，这个钱凑不出来。'; } }
    ]
  },

  /* ───────── 王酋的私兵 ───────── */
  {
    id:'sargon_levy', w:6, once:true, pri:1, settlement:['wild'],
    cond:s => s.country==='萨尔贡' && s.age>=16 && (!s.career || s.career==='流民'),
    text:s => '王酋要人。不是征兵，是「挑人」——挑上的跟着走，跟着走的能不能回来，看各自的本事。',
    choices:[
      { t:'去', r:s => { s.setCareer('军人',0); s.flags.delete('deserter'); s.add({vit:3,fame:1,wealth:1}); return '你跟着走了。王酋的旗子很旧，但管饭，也不问从前。'; } },
      { t:'不去，躲进沙里', roles:['civilian','student','noble','infected','retired'], r:s => { s.add({fars:2,will:2}); if (s.chance(0.3)) { s.add({vit:-5,wealth:-2}); return '他们搜了三天，把你从藏身处拖出来，打了一顿，人还是留下了。'; } return '你躲了半个月。等他们走了，你家的井被人占了。'; } },
      { t:'替弟弟去', r:s => { s.setCareer('军人',0); s.add({vit:2,will:3,fame:2}); return '你替弟弟去了。他站在门口，一直没有抬头。'; } }
    ]
  },

  /* ───────── 绿洲的水 ───────── */
  {
    id:'sargon_oasis', w:6, once:true, settlement:['wild'],
    cond:s => s.country==='萨尔贡' && s.age>=14,
    text:s => '两支商队同时到了绿洲。水位比去年低，井绳要放得更长才够得着。',
    choices:[
      { t:'按先来后到分', r:s => { s.add({will:2,fame:1}); return '你站在井边把顺序排了出来。有人不服，但没有人动手。'; } },
      { t:'帮后来的那队说话', r:s => { s.add({fame:2,will:1}); if (s.chance(0.3)) { s.add({vit:-4}); return '先来的那队觉得你多事。晚上有人掀了你的帐篷。'; } return '两边各让了一步。队伍走的时候，后来的那队给你留了一袋枣。'; } },
      { t:'先把自家的桶打满', r:s => { s.add({wealth:1,will:-1,fame:-1}); return '你先打了自己的。这天晚上，绿洲上的气氛很沉。'; } }
    ]
  }
  ,

  /* ───────── 萨尔贡的夏：沙暴 ───────── */
  {
    id:'season_sargon_storm', w:6, once:true, season:[1],
    cond:s => s.country==='萨尔贡' && s.age>=12,
    text:s => '天边起了一道黄线，越推越近。老人开始收摊，说这风能刮三天。',
    choices:[
      { t:'把水先备足', r:s => { s.add({know:2,will:2}); return '你把所有能装水的都装满了。风来的时候，屋里静得能听见沙打在门板上。'; } },
      { t:'去帮人把牲口赶进圈', r:s => { s.add({vit:2,fame:2,will:1}); if (s.chance(0.3)) { s.add({vit:-4}); return '你被风掀倒了一次，爬起来接着赶。牲口赶进去了，你少了一只鞋。'; } return '最后一只赶进去的时候，黄线已经到村口了。'; } },
      { t:'躲进地窖，等它过去', roles:['civilian','student','noble','infected','retired'], r:s => { s.add({will:1,wealth:-1}); return '你在地窖里待了两天半。出来的时候，院子里多了一层沙，少了半面篱笆。'; } }
    ]
  }
];


                                            

const EV13 = [

{
    id:'demon_low', w:5, once:true,
    cond:s => s.country==='萨米' && s.age>=12,
    text:s => '夜里守夜的人回来了，只回来一个。他说北边有东西在雪里走，走得不快，但一直在走。',
    choices:[
      { t:'点起火，整夜不睡', r:s => { s.add({will:4,vit:-2}); return '火一直烧到天亮。雪地上没有脚印。'; } },
      { t:'带着人去看', r:s => { s.add({will:3,fame:3}); if (s.chance(0.4)) { s.add({vit:-6}); s.flag('demon_touched'); return '你们找到了他们。他们还站着，但已经不能算还活着。'; } return '你们走了很久，什么也没找到。回来的时候雪把来路盖住了。'; } },
      { t:'往南走，离开这里', r:s => { s.exile(); s.add({wealth:-2}); return '你举家南迁。老人不肯走，留在了原地。'; } }
    ]
  },

{
    id:'sami_letter', w:8, once:true, pri:1,
    cond:s => s.country==='萨米' && s.career==='信使' && s.age>=15,
    text:s => '这趟信要送到雪线以北的第三个哨所。排班表上，上一个人的名字被划掉了，没人说是怎么划的。',
    choices:[
      { t:'去', r:s => { s.add({wealth:2,fame:3,will:2}); if (s.chance(0.2)) { s.die('冻死在雪线以北的第三个哨所外'); return '你没有走到。'; } return '你走到了。哨所的人接过信，先给了你一碗热的。'; } },
      { t:'拒了这趟', r:s => { s.add({fame:-2,will:1}); return '你把排班表推回去。队长看了你很久，然后在上面写了别人的名字。'; } },
      { t:'花钱雇个人替', r:s => { if (s.stats.wealth>=3) { s.add({wealth:-3,will:-2}); return '你雇了个外地人。他去了，回来了，一句话也没说。'; } s.add({will:2}); return '你雇不起。最后你自己去了。'; } },
      { t:'把信拆开看看', r:s => { s.add({know:3}); if (s.chance(0.2)) { s.add({fame:-2,will:-1}); return '信里写的是他母亲死了。你把信重新封好，送到的时候，自己先低了头。'; } return '信里只是报平安。你把纸塞回去，一路上心情很好。'; } }
    ]
  },

{
    id:'collapsal_call', w:6, once:true,
    cond:s => s.country==='萨米' && s.age>=12,
    text:s => '雪地里有人在叫你的名字，是你死去亲人的声音，语气和你记得的一模一样。老萨满说过：夜里听见有人叫你，别应，也别回头。',
    choices:[
      { t:'不出声，继续走', r:s => { s.add({will:5}); return '你咬着牙往前走。声音跟了一段就停了，雪地上没有脚印。'; } },
      { t:'应一声', r:s => { s.add({will:-2}); if (s.chance(0.4)) { s.add({vit:-7}); s.flag('collapsal'); return '你应了。然后你发现自己站在离家相反的方向，天已经亮了，手上全是自己的指甲印。'; } return '你应了一声。什么都没有发生，可你从此不太敢在夜里出门。'; } },
      { t:'点起火，把名字喊回去', r:s => { s.add({will:4,arts:3,fame:2}); return '你点起火，对着雪地大声喊了自己的名字。声音停了。老人后来问你昨晚干了什么，你说没什么。'; } }
    ]
  }
  ,

  /* ───────── 雪祀选人 ───────── */
  {
    id:'sami_shaman', w:6, once:true, settlement:['wild'],
    cond:s => s.country==='萨米' && s.age>=13,
    text:s => '雪祀在火堆边看了你很久，然后把一根树枝递过来，让你握住，等到它自己动。',
    choices:[
      { t:'握着，等', r:s => { s.add({will:3,arts:2}); if (s.chance(0.4)) { s.setCareer('萨满',0); return '树枝在你手里转了一下。雪祀没说话，只是把火拨旺了。'; } return '你握到天亮，树枝没有动。雪祀说：明年再来。'; } },
      { t:'问：它凭什么会动', r:s => { s.add({know:3,will:1}); return '雪祀说：它不动也没关系。重要的是你等不等。'; } },
      { t:'把树枝放下', r:s => { s.add({will:1}); return '你把树枝放回去。雪祀没有生气，只是说：那你去干别的。'; } }
    ]
  },

  /* ───────── 边境的夜 ───────── */
  {
    id:'sami_ursus_raid', w:8, once:true, settlement:['wild','town'],
    cond:s => s.country==='萨米' && s.age>=15,
    text:s => '乌萨斯那边的队伍越过了雪线。部族里的人开始往林子里搬，老人不肯走，说这块地埋着他父亲。',
    choices:[
      { t:'留下来，跟他们一起守', r:s => { s.add({vit:2,will:4,fame:2}); if (s.chance(0.3)) { s.add({vit:-8}); s.expose(8); return '你们守住了半个营地。你被抬进林子的时候，还在数还剩几个人。'; } return '他们退了。那年冬天，林子里多了七座新坟。'; } },
      { t:'带着老人和孩子走', r:s => { s.add({fame:3,will:2,vit:-2}); return '你背着一个老人走了两天。他不说话，只是时不时回头看。'; } },
      { t:'去找别的部族求援', r:s => { s.add({fars:3,know:2,will:2}); if (s.chance(0.35)) { s.add({vit:-5}); return '你跑了三天，回来时营地已经空了。'; } return '你带回了两家的人。他们来得不算晚。'; } }
    ]
  },

  /* ───────── 树枝托住的包裹 ───────── */
  {
    id:'sami_omen', w:6, once:true, settlement:['wild'],
    cond:s => s.country==='萨米' && s.age>=16,
    text:s => '早上，门口的树枝上挂着一个包裹，是昨天风刮来的，可它挂得很稳。部族里的人说这是神的意思。',
    choices:[
      { t:'按老规矩，把它供起来', r:s => { s.add({will:2,arts:1,fame:1}); return '你们把包裹供了三天，然后打开——里面是一把旧钥匙。'; } },
      { t:'直接打开看', r:s => { s.add({know:2}); if (s.chance(0.3)) { s.add({fame:-3}); return '老人看见你把东西拿下来，脸一下子沉了。那之后的半个月，没人跟你说话。'; } return '里面是一块干粮和一张看不懂的纸。'; } },
      { t:'把它交给雪祀', r:s => { s.add({will:2,know:1,fame:1}); return '雪祀看了很久，说：这是给走远路的人的。你就收着吧。'; } }
    ]
  }
  ,

  /* ───────── 萨米的冬：极夜 ───────── */
  {
    id:'season_sami_polar', w:6, once:true, season:[3],
    cond:s => s.country==='萨米' && s.age>=12,
    text:s => '太阳一整天没有升起来。雪祀说，这一段日子里不要走远，林子里会有东西出来。',
    choices:[
      { t:'听老人的，不出林子', r:s => { s.add({will:2,know:1}); return '你待了半个月。每天点一次火，每天数一次剩下的柴。'; } },
      { t:'跟着猎人出去一趟', r:s => { s.add({fars:2,vit:2,fame:1}); if (s.chance(0.25)) { s.add({vit:-5}); s.flag('hunted'); return '你们在雪地里撞见了不该撞见的东西。回来之后，你一直觉得有什么在跟着。'; } return '你们打到了两只。回来的路上，天边亮了一条很细的线。'; } },
      { t:'去给独居的人送柴', r:s => { s.add({fame:3,will:2,wealth:-1}); return '你送了三趟。最后一家的老人拉着你的手说你像他儿子，然后自己笑了。'; } }
    ]
  }
];


                                            


const EV14 = [

{
    id:'family_war', w:5, once:true,
    cond:s => s.country==='叙拉古' && s.age>=16,
    text:s => '有人在你家门口放了一颗糖。叙拉古的人都懂这个意思：事情轮到你表态了。',
    choices:[
      { t:'去站队', r:s => { s.setCareer('匪徒',1); s.add({fame:4,wealth:2,will:-2}); return '你去了。他们给你一把弩，说以后就是自己人了。'; } },
      { t:'把糖还回去', r:s => { s.add({will:5,fame:3}); if (s.chance(0.3)) { s.add({vit:-6}); return '他们把糖塞回了你嘴里。第二天，你家门框上多了一个弹孔。'; } return '你把糖放在桌上，等他们来拿。他们没来。'; } },
      { t:'连夜搬走', r:s => { s.exile(); s.add({wealth:-3,fars:2}); return '你们搬到了另一个区。家具没带，照片带了。'; } }
    ]
  },

{
    id:'siracusa_cleaner', w:8, once:true, pri:1,
    cond:s => s.country==='叙拉古' && s.career==='清道夫' && s.age>=16,
    text:s => '凌晨三点，一辆车停在桥上。后座的东西不该在这里，电话里那位说得很清楚：处理干净，别多问。',
    choices:[
      { t:'按规矩处理', r:s => { s.add({wealth:3,will:-2}); return '你处理干净了。回家洗了三遍手，还是觉得有味道。'; } },
      { t:'打开看看是谁', r:s => { s.add({know:3,will:2}); if (s.chance(0.35)) { s.add({vit:-5,fame:-2}); return '你认出了那张脸。第二天有人来问你「看清楚了没有」。你说是自己看错了。'; } return '是个不认识的中年人。你记住了他的鞋，很旧，擦得很干净。'; } },
      { t:'把车开去别家地盘', r:s => { s.add({fars:3,fame:-3}); if (s.chance(0.3)) { s.add({vit:-6}); return '你想把麻烦推给别人，结果两边都来找你。你被打断了两根手指。'; } return '车停在了别人的街上。第二天那条街换了个管事的。'; } },
      { t:'把车开去教堂门口', r:s => { s.add({fame:2,will:3}); if (s.chance(0.4)) { s.add({vit:-6}); return '教堂的神父报了警。你被打了一顿，车也被拖走了。'; } return '你把车停在教堂门口就走了。第二天整条街都在传这件事。'; } }
    ]
  }
  ,

  /* ───────── 家族的法则 ───────── */
  {
    id:'siracusa_code', w:7, once:true, settlement:['town'],
    cond:s => s.country==='叙拉古' && s.age>=18,
    text:s => '家族的老人把一张纸推过来。上面写着一个人的名字和一个地址，还有一句「按法则办」。',
    choices:[
      { t:'照办', r:s => { s.setCareer('匪徒',1); s.add({fame:3,will:-3,wealth:2}); return '你办完了。回来的时候，老人只说了一句：你现在是自己人了。'; } },
      { t:'把纸退回去', r:s => { s.add({will:4,fame:-2}); if (s.chance(0.3)) { s.add({vit:-5}); return '老人没有生气。三天后，你在巷子里被人堵了一次。'; } return '老人收回了纸，说：你父亲当年也这么干过。'; } },
      { t:'先去问那个人', r:s => { s.add({know:3,will:2}); if (s.chance(0.4)) { s.flag('siracusa_marked'); s.add({fame:-3}); return '那个人说了很多。你回去复命的时候，老人看你的眼神变了。从那天起，你被记在了另一本册子上。'; } return '你去了，又回来了。你把听到的话原样说了。老人沉默了很久。'; } }
    ]
  },

  /* ───────── 街口的两家人 ───────── */
  {
    id:'siracusa_standoff', w:6, once:true, settlement:['town'],
    cond:s => s.country==='叙拉古' && s.age>=14,
    text:s => '街口停着两辆车，谁也没熄火。两边的人都靠在车边说话，声音很轻。沿街的店一家家关上了门。',
    choices:[
      { t:'也把门关上', r:s => { s.add({know:1,will:1}); return '你关了门，从窗缝里看。天黑之前，两边都走了。'; } },
      { t:'给站着的人送水', r:s => { s.add({fame:2,will:1}); if (s.chance(0.25)) { s.add({vit:-3}); return '一个人接过水，看了你一眼，把杯子还回来的时候手很重。'; } return '两边的都接了水。有个年轻人说了句谢谢，被边上的人瞪了一眼。'; } },
      { t:'让巷子里的孩子进屋躲着', r:s => { s.add({fame:3,will:2,wealth:-1}); return '你把四个孩子塞进了后屋。他们蹲在地上，一直没出声。'; } }
    ]
  },

  /* ───────── 脱离家族 ───────── */
  {
    id:'siracusa_leave', w:6, once:true, settlement:['town'],
    cond:s => s.country==='叙拉古' && s.age>=20 && careerIn(['匪徒','佣兵'])(s),
    text:s => '家主问你，还认不认这个姓。他说得很平静，像是在问天气。',
    choices:[
      { t:'认', r:s => { s.add({fame:2,will:-1}); s.setCareer('匪徒',2); return '你留下了。第二天，你的名字被写进了家族的名册，排得比较靠后。'; } },
      { t:'不认，走', r:s => { s.exile(); s.setCareer('流民',0); s.add({will:5,fame:-3}); return '你走了。没有人拦你，也没有人送你。走出城门的时候，你听见身后有人在关门。'; } },
      { t:'不认，但要把话说清楚', r:s => { s.add({will:4,know:2,fame:1}); if (s.chance(0.35)) { s.add({vit:-5}); return '你把话说完，家主听完，抬手让人把门关上。你是被抬出去的。'; } return '你说完了。家主没有回答，只是摆了摆手。你走出去的时候，没有人跟上来。'; } }
    ]
  }
];


                                            


const EV15 = [

{
    id:'yan_tianshi', w:7, once:true, pri:1,
    cond:s => s.country==='炎' && s.age>=10 && s.age<=26 && ['学者','术师','天师'].includes(s.career || '学者'),
    text:s => '天师府来乡里挑人，先看手，再看眼睛。看懂之后，还要看你敢不敢看回去。',
    choices:[
      { t:'报名', roles:['civilian','student','noble','infected','retired'], r:s => { s.add({arts:4,know:3,fame:2}); if (s.chance(0.3)) { s.setCareer('天师',0); return '你被留下了。第一课不是画符，是站桩，站了三个月。'; } return '你在第二回被刷了下来。回家那天，你把那张报名纸折得很小。'; } },
      { t:'不去，家里的活要紧', r:s => { s.add({will:2,wealth:1}); return '你没去。后来每次路过府衙，你都会想一下另一条路。'; } },
      { t:'托人递话', r:s => { if (s.stats.wealth>=3) { s.add({wealth:-3,fame:4}); s.setCareer('天师',1); return '银子递进去，名字就上了榜。你知道这不光彩，也知道这很管用。'; } s.add({will:2}); return '你找不到能递话的人。'; } }
    ]
  },

{
    id:'yan_caravan', w:7, once:true, pri:1,
    cond:s => s.country==='炎' && s.career==='商人' && s.age>=16,
    text:s => '商帮的船要过闸，官府的文书还差一个印。船在闸口等了三天，货仓里的茶开始返潮。',
    choices:[
      { t:'使钱', r:s => { s.add({wealth:-3,know:2}); return '印盖下来了。船过闸的时候，管事的人冲你拱了拱手。'; } },
      { t:'绕远路走小河', r:s => { s.add({wealth:2,fars:2}); if (s.chance(0.2)) { s.add({wealth:-3}); return '小船搁了浅，湿了两袋茶。剩下的卖出去，刚好不赔。'; } return '你绕了七天。到闸口时，别家的茶还没卸完。'; } },
      { t:'等', r:s => { s.add({will:2,wealth:-2}); return '你等了。第七天闸开了，茶卖了个平价，你学会了下回提前打点。'; } }
    ]
  },

{
    id:'yan_escort', w:8, once:true, pri:1,
    cond:s => s.country==='炎' && s.career==='镖师' && s.age>=16,
    text:s => '这趟镖走的是山道，货主只说「易碎」，不说是什么。出城第二天，后面就跟上了人。',
    choices:[
      { t:'不走山道，绕官道', r:s => { s.add({wealth:1,know:2,will:2}); return '多走了四天，镖费少了一半，货没事。货主脸色不好看，但你活着。'; } },
      { t:'照原路走，凭镖旗过关', r:s => { s.add({fame:4,vit:-2}); if (s.chance(0.35)) { s.add({vit:-8,wealth:-3}); return '对面根本不认旗。你护住了货，也丢了一只耳朵。'; } return '对面看清旗号，掉头走了。镖局的名号值钱，只是这回它替你挡了一刀。'; } },
      { t:'把货打开看', r:s => { s.add({know:3,fame:-2}); if (s.chance(0.3)) { s.add({vit:-5}); return '箱子里是人头。你把它合上，装作什么都没看见。'; } return '箱子里是几方旧砚。你也想不明白为什么有人要抢。'; } },
      { t:'花钱雇两个帮手', r:s => { if (s.stats.wealth>=2) { s.add({wealth:-2,will:1}); return '你雇了两个会点拳脚的。这一趟太平得有点反常。'; } s.add({will:1}); return '你数了数钱袋，只够雇半个。'; } }
    ]
  }
  ,

  /* ───────── 炎：不得进入公共场所 ───────── */
  {
    id:'yan_restricted', w:6, once:true,
    cond:s => s.country==='炎' && s.infected && s.age>=14,
    text:s => '戏院门口的告示换了新的：感染者不得入内。你站在门口听了一会儿，里面在唱你熟悉的调子。',
    choices:[
      { t:'回去', r:s => { s.add({will:2,know:1}); return '你走了。回家路上把那几句唱词在心里过了一遍。'; } },
      { t:'从后门进', r:s => { s.add({fars:2}); if (s.chance(0.35)) { s.add({vit:-3,fame:-2}); return '你被看门的人揪了出来，挨了一顿，名字还被记在了册子上。'; } return '你从后门进去，站在最后一排听完了半场。'; } },
      { t:'托个熟人', r:s => { if (s.stats.wealth>=2) { s.add({wealth:-2,know:2}); return '熟人收下钱，带你从侧门进去，安排在柱子后面。'; } s.add({will:1}); return '你想了想，能托的人一个也没有。'; } }
    ]
  }
  ,

  /* ───────── 门禁 ───────── */
  {
    id:'yan_gate', w:6, once:true, settlement:['mobile','town'],
    cond:s => s.country==='炎' && s.age>=16,
    text:s => '城门口的队伍排了半条街。守门的人一个一个查文书，查到谁，后面的人就往前挪半步。',
    choices:[
      { t:'老实排队', r:s => { s.add({will:2}); return '你排了两个时辰。进门的时候，天已经黑了。'; } },
      { t:'托熟人带进去', r:s => { if (s.stats.wealth>=2) { s.add({wealth:-2,fars:1}); return '熟人把你从侧门带进去，叮嘱你路上别说话。'; } s.add({will:1}); return '你想起的人都不在这座城。'; } },
      { t:'问守门的，为什么查这么严', r:s => { s.add({know:2,fame:-1}); if (s.chance(0.3)) { s.add({will:-1}); return '他抬眼看了你一下，说：你的文书呢。'; } return '他说：最近城里不太平。说完就不再理你。'; } }
    ]
  },

  /* ───────── 衙门的文书 ───────── */
  {
    id:'yan_yamen', w:6, once:true, settlement:['town','mobile'],
    cond:s => s.country==='炎' && s.age>=18,
    text:s => '衙门要一份「里正具结」，证明你在这条街上住了满三年。办事的书吏说，缺一样东西都办不成。',
    choices:[
      { t:'一样一样补齐', r:s => { s.add({know:2,will:2,wealth:-1}); return '你跑了七趟，盖了四个章。最后一个章盖下来的时候，书吏说：早这样不就好了。'; } },
      { t:'塞点东西', r:s => { if (s.stats.wealth>=2) { s.add({wealth:-2,will:-1}); return '东西递进去，第二个章当天就盖了。'; } s.add({will:1}); return '你摸遍全身，拿不出像样的东西。'; } },
      { t:'问书吏，这规矩是哪年定的', r:s => { s.add({know:3,will:1}); return '书吏翻了半天册子，说：很久了。他说完自己也笑了一下。'; } }
    ]
  }
  ,

  /* ───────── 炎的夏：汛 ───────── */
  {
    id:'season_yan_flood', w:6, once:true, season:[1],
    cond:s => s.country==='炎' && s.age>=12,
    text:s => '雨下了七天，河堤上开始有人守夜。里正挨家拍门，说要多的人手上堤。',
    choices:[
      { t:'上堤', r:s => { s.add({vit:3,fame:2,will:1}); if (s.chance(0.25)) { s.add({vit:-5}); return '堤没垮，你垮了。被人抬下来的时候，脚在水里泡得发白。'; } return '你们守了三夜。水退下去那天，堤上有人放了一挂鞭。'; } },
      { t:'把家里的东西搬到高处', r:s => { s.add({wealth:-1,know:1}); return '你把能搬的都搬了。水没进屋，只漫到了台阶第二级。'; } },
      { t:'去帮低处的人家搬', r:s => { s.add({fame:3,will:2,wealth:-1}); return '你帮四户搬了东西。水最后进了两户，但没有淹到人。'; } }
    ]
  }
  ,

  /* ───────── 岁的旧档 ───────── */
  {
    id:'yan_sui_omen', w:5, once:true, settlement:['mobile','town'],
    cond:s => s.country==='炎' && s.age>=28 && careerIn(['天师','学者'])(s),
    text:s => '库房里有一批旧档，封皮上写着「岁」。管库的人说，这些东西不该再翻出来，也不该烧掉。',
    choices:[
      { t:'上报，请上面定夺', r:s => { s.add({know:2,will:2,fame:1}); return '报上去之后，来了两个人把箱子抬走了。抬走之前，其中一个看了你一眼。'; } },
      { t:'自己抄一份留着', r:s => { s.add({know:4,will:2}); if (s.chance(0.25)) { s.add({fame:-2}); return '你抄了三夜。第四天，管库的人问你最近是不是没睡好。'; } return '你把抄本藏在了家里。有些字你不认识，但记住了形状。'; } },
      { t:'原样封回去，当没看见', r:s => { s.add({will:2}); return '你把箱子推回原位。走出库房的时候，外面的日头正常得有点刺眼。'; } }
    ]
  }
];


                                            


const EV16 = [

{
    id:'inquisition', w:4, once:true,
    cond:s => s.country==='伊比利亚' && s.age>=15,
    text:s => '审判庭的人来了，说有人看见你半夜在海边。他们不问你做了什么，只问你想清楚了没有。',
    choices:[
      { t:'什么都没说', r:s => { s.add({will:4}); if (s.chance(0.3)) { s.add({vit:-5}); return '他们在你说"没有"之后还是动了手。理由写在笔录最后一行。'; } return '他们走了。你跪在地上，过了很久才站起来。'; } },
      { t:'指认别人', r:s => { s.add({fame:-4,wealth:1}); return '你说了一个名字。那个人你只见过一面。'; } },
      { t:'跑', r:s => { s.add({fars:2,will:2,fame:-3}); s.exile(); return '你连夜上了船。船主没问你去哪，只问了价钱。'; } }
    ]
  },

{
    id:'iberia_net', w:8, once:true, pri:1,
    cond:s => s.country==='伊比利亚' && s.career==='渔民' && s.age>=14,
    text:s => '这一网比平时沉。拉上来的时候，你看见网眼里卡着一截很白的手，指甲还在。',
    choices:[
      { t:'连网一起扔回去', r:s => { s.add({will:3}); return '你把网割了。回家的路上，你一直觉得那只手在网里跟着你。'; } },
      { t:'交给审判庭', r:s => { s.add({fame:3,know:2}); if (s.chance(0.25)) { s.add({vit:-4}); return '他们收了东西，也把你留下问了三天。出来时，你学会了不再多看一眼海。'; } return '他们收了东西，给了你一张收据和一句「不要声张」。'; } },
      { t:'自己烧掉', r:s => { s.add({will:4}); if (s.chance(0.25)) { s.add({vit:-4}); return '烧的时候风突然转了。你咳了半个月，肺里像有盐。'; } return '你烧到天亮。灰倒进了海里，海没有反应。'; } }
    ]
  }
  ,

  /* ───────── 审判庭来问话 ───────── */
  {
    id:'iberia_tribunal', w:8, once:true, settlement:['town','wild'],
    cond:s => s.country==='伊比利亚' && s.age>=16,
    text:s => '审判庭的人进了镇子，说海边有人「带回了不该带的东西」。名单上有三个名字，其中一个住你隔壁。',
    choices:[
      { t:'把人交出去', r:s => { s.add({fame:-3,wealth:1,will:-2}); s.flag('informer'); return '你指了门。他们进去的时候，那个女人一直在看你。'; } },
      { t:'说他出海了', r:s => { s.add({will:3,fame:1}); if (s.chance(0.3)) { s.flag('wanted'); s.add({vit:-4}); return '他们查了港口的记录，回头把你带走了。你被问了三天。'; } return '他们记了一笔就走了。那天夜里，隔壁的人从后窗走了。'; } },
      { t:'去问他们凭什么', r:s => { s.add({will:4,know:2,fame:-1}); if (s.chance(0.35)) { s.add({vit:-5}); return '你说得太直了。他们让你跪下，你跪了。'; } return '你问了。领头的人愣了一下，说：凭我们还记得上一次。'; } }
    ]
  },

  /* ───────── 学剑 ───────── */
  {
    id:'iberia_sword', w:6, once:true, settlement:['town'],
    cond:s => s.country==='伊比利亚' && s.age>=12,
    text:s => '镇上的老剑手在空地上教几个孩子。审判庭的人站在边上看，没有说话。',
    choices:[
      { t:'跟着学', r:s => { s.add({vit:2,fars:2,will:2}); return '你学了三年基本功。老剑手说，剑不是用来赢的，是用来拖时间的。'; } },
      { t:'只在边上看', r:s => { s.add({know:2}); return '你看了很多天。后来你能看出谁的手腕在抖。'; } },
      { t:'问老剑手，为什么现在人人都要学', r:s => { s.add({know:3,will:1}); return '他说：因为上一次，我们只能站在岸上看。'; } }
    ]
  },

  /* ───────── 大静谧之后的海 ───────── */
  {
    id:'iberia_shore', w:7, once:true, settlement:['town','wild'],
    cond:s => s.country==='伊比利亚' && s.age>=18,
    text:s => '海边又冲上来一些东西。老人不让靠近，说那不是鱼。潮水退下去之后，滩上留下了一层亮闪闪的壳。',
    choices:[
      { t:'跟着去收，能卖钱', r:s => { s.add({wealth:2}); if (s.chance(0.35)) { s.add({vit:-4}); s.expose(5); return '你收了一筐。晚上开始发烧，手上起了细小的硬块。'; } return '你收了一筐，卖给了收海货的人。他数钱的时候没抬头。'; } },
      { t:'去帮人把滩上的东西烧掉', r:s => { s.add({fame:2,will:2,vit:-1}); return '你们烧了一整天。烟很黑，风向一变就呛得睁不开眼。'; } },
      { t:'劝大家别下海', r:s => { s.add({will:3,fame:1}); if (s.chance(0.3)) { s.add({fame:-2}); return '有人说你被吓破了胆。第二天，他们照旧出海。'; } return '有几家听了。那年冬天，出海的人少了三成。'; } }
    ]
  }
  ,

  /* ───────── 审判庭的新人 ───────── */
  {
    id:'iberia_novice', w:6, once:true, settlement:['town'],
    cond:s => s.country==='伊比利亚' && s.age>=18 && careerIn(['公证人','修士','军人'])(s),
    text:s => '审判庭分给你一个新人。他什么都要问，问得最多的是：那些被带走的人，后来怎么了。',
    choices:[
      { t:'照实告诉他', r:s => { s.add({will:3,know:2}); if (s.chance(0.3)) { s.add({fame:-2}); return '他听完沉默了很久，第二天就调走了。有人问你跟他说了什么。'; } return '他听完，点了点头。之后他问的问题少了一些，做事却更稳。'; } },
      { t:'告诉他该知道的', r:s => { s.add({know:1,will:1}); return '你挑着说了一些。他听得很认真，也听出了你没说的那部分。'; } },
      { t:'让他自己去看看', r:s => { s.add({will:2,know:2}); if (s.chance(0.25)) { s.add({vit:-3}); return '他去了，回来时脸色很差，手上有伤。你问他看到了什么，他说：没什么。'; } return '他去了三天，回来后把腰间的剑重新系了一遍。'; } }
    ]
  }
];


                                            


/* 阵营/地点选择的回声：C 类 flag 的后续读取。
   每个事件只读取一个或一组 flag，让早先的选择在后来有明确后果。 */
const EV17 = [
  {
    id:'echo_registered', w:5, once:true, pri:1,
    cond:s => (s.country==='乌萨斯'||s.country==='维多利亚') && s.age>=16 && inYears(1094,1103)(s) && s.has('registered'),
    text:s => '登记过的那本册子还在。有人在名单上找名字，也有人在名单外面等。',
    choices:[
      { t:'去把名字要回来', r:s => { s.add({will:2,know:1}); return '你翻了很久。名字还在，只是被人用另一种颜色圈过。'; } },
      { t:'让它留在册子上', r:s => { s.add({fars:2,will:1}); return '你没有去要。名字留在那里，像一件寄存的东西。'; } }
    ]
  },
  {
    id:'echo_mutiny', w:4, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && s.has('mutiny') && inYears(1096,1103)(s),
    text:s => '那次哗变之后，名册上多了一道不该有的折痕。有人记得你当时站在哪一边。',
    choices:[
      { t:'把折痕抹平', r:s => { s.add({know:2,will:1}); return '你把册子合上，压了很久。折痕浅了一点，但没有消失。'; } },
      { t:'不解释', r:s => { s.add({will:2,fame:-1}); return '你没有解释。后来再有人提起，你只说你当时在场。'; } }
    ]
  },
  {
    id:'echo_fire_returned', w:4, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.has('fire_returned') && inYears(1099,1103)(s),
    text:s => '还火之后，守灵人没有再来找你。街上的火盆换成了新的，灰还是旧的。',
    choices:[
      { t:'去守一次夜', r:s => { s.add({will:2,know:1}); return '你守到天亮。没有人问你为什么来。'; } },
      { t:'不再靠近', r:s => { s.add({fars:2}); return '你绕开了那条街。火光照在墙上，像一块旧疤。'; } }
    ]
  },
  {
    id:'echo_dp_kept', w:4, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.has('dp_kept') && inYears(1099,1103)(s),
    text:s => '深池留下的东西还在你手里。没有人来收，也没有人知道你留着。',
    choices:[
      { t:'交给守灵人', r:s => { s.flags.delete('dp_kept'); s.add({will:2,fame:1}); return '你把东西交出去，对方看了很久，只说了句：知道了。'; } },
      { t:'自己留着', r:s => { s.add({know:2,fars:1}); return '你把它收进箱子最底层。以后大概不会再打开。'; } }
    ]
  },
  {
    id:'echo_hid_tara', w:4, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.has('hid_tara') && inYears(1099,1103)(s),
    text:s => '你藏过的那个人没有回来。柴房的门还留着，门闩上有他当时蹭掉的漆。',
    choices:[
      { t:'把门修好', r:s => { s.add({will:2,fame:1}); return '你换了新的门闩。以后有人问，你只说是旧了。'; } },
      { t:'不修了', r:s => { s.add({fars:2}); return '门就那么歪着。每次经过，你都看一眼。'; } }
    ]
  },
  {
    id:'echo_reunion_split', w:5, once:true, pri:1,
    cond:s => s.country==='维多利亚' && (s.has('reunion_nine') || s.has('reunion_old')) && inYears(1099,1103)(s),
    text:s => s.has('reunion_nine')
      ? '九的人后来散在城里。你偶尔听见有人提起那个名字，语气像在说一个已经走了很久的人。'
      : '老人那边的人越来越少。留下的那几个，见面只谈粮食和天气。',
    choices:[
      { t:'去找还在的人', r:s => { s.add({fame:1,will:2}); return '你找到两个。他们还记得你的名字。'; } },
      { t:'各走各的', r:s => { s.add({fars:2}); return '你没有去找。后来听说又走了一个。'; } }
    ]
  },
  {
    id:'echo_new_ursus', w:5, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && atPlace(['圣骏堡'])(s) && (s.has('new_ursus_hidden') || s.has('new_ursus_join')) && inYears(1102,1103)(s),
    text:s => s.has('new_ursus_join')
      ? '新政府的名单上，你的名字排在一个不算前的位置。办事的人说，先等着。'
      : '你烧了身份证明，留在圣骏堡。新政府的车从街上过，没有停。',
    choices:[
      { t:'去问自己的位置', r:s => { s.add({will:2,know:1}); return '你去了。窗口里的人翻了很久，说：回去等通知。'; } },
      { t:'不再等', r:s => { s.add({fars:2}); return '你没有再去。名单上的名字后来被划掉了，也没人通知你。'; } }
    ]
  },
  {
    id:'echo_hilda', w:4, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && (s.has('hilda_north') || s.has('hilda_stay')) && inYears(1102,1103)(s),
    text:s => s.has('hilda_north')
      ? '队伍往北走之后，你在新的落脚点又听见了希尔达的名字。'
      : '你送走队伍之后回到原来的地方。营地空了，火堆还是热的。',
    choices:[
      { t:'跟上去', r:s => { s.place='乡下'; s.add({will:2,fars:1}); return '你追了两天，追上了队伍的尾巴。'; } },
      { t:'留下', r:s => { s.add({will:1,know:1}); return '你留下了。每天还是有人来，也有人走。'; } }
    ]
  },
  {
    id:'echo_glasgow', w:4, once:true, pri:1,
    cond:s => s.country==='维多利亚' && atPlace(['伦蒂尼姆'])(s) && s.has('glasgow_ally') && inYears(1100,1102)(s),
    text:s => '格拉斯哥帮的人还记得你。诺伯特区重建，他们缺一个信得过的人。',
    choices:[
      { t:'去帮忙', r:s => { s.add({fame:2,will:2,wealth:-1}); return '你去了。重建的活很脏，但每天都有人跟你打招呼。'; } },
      { t:'留在原来的地方', r:s => { s.add({fars:1,will:1}); return '你没有去。后来那边的路修好了，你也没再走过。'; } }
    ]
  },
  {
    id:'echo_selfsave', w:4, once:true, pri:1,
    cond:s => s.country==='维多利亚' && (s.has('ss_outer') || s.has('ss_radio')) && inYears(1099,1103)(s),
    text:s => s.has('ss_radio')
      ? '那台旧收音机后来坏了。你记得自己只发过一次短消息，但有人记得内容。'
      : '你在自救军只做过外围。后来他们换了名字继续做，有人把一枚旧臂章塞给你。',
    choices:[
      { t:'把臂章收好', r:s => { s.add({will:2,fame:1}); return '你把臂章放进抽屉。没有再戴过，也没有丢。'; } },
      { t:'扔了', r:s => { s.add({fars:2}); return '你把它扔进了废墟。第二天想起来，也没回去找。'; } }
    ]
  },
  {
    id:'echo_duke_ledger', w:4, once:true, pri:1,
    cond:s => s.country==='维多利亚' && (s.has('ks_copy') || s.has('ks_ledger2') || s.has('wl_names')) && inYears(1099,1102)(s),
    text:s => s.has('wl_names')
      ? '你记过的那几页名字，后来被另一些人翻了出来。有人来问你还记不记得。'
      : '你抄过的那几页账，后来成了别人手里的东西。有人来问你是不是还记得。',
    choices:[
      { t:'把记得的说出来', r:s => { s.add({know:2,fame:1}); if (s.chance(0.2)) { s.add({fame:-2}); return '你说完就后悔了。第二天，有人来问得更细。'; } return '你说了一部分。问的人点点头，没有说信不信。'; } },
      { t:'说不记得', r:s => { s.add({fars:2,will:1}); return '你说不记得。对方看了你一会儿，走了。'; } }
    ]
  },
  {
    id:'echo_council', w:4, once:true, pri:1,
    cond:s => s.country==='维多利亚' && (s.has('cv_listen') || s.has('mp_reform') || s.has('union_lead')) && inYears(1099,1103)(s),
    text:s => s.has('cv_listen')
      ? '你在门外旁听过的那场会，后来有人来问你听见了什么。'
      : s.has('union_lead')
        ? '你带过停工的那批人。后来有人来问你，下一次还站不站工人这边。'
        : '议会和工厂两边都记得你。有人来问你，下一次投票打算站哪边。',
    choices:[
      { t:'站在工人这边', r:s => { s.add({fame:2,will:2,wealth:-1}); return '你说了工人。对方点头，把名字记在另一张纸上。'; } },
      { t:'站在议会这边', r:s => { s.add({know:2,wealth:2,fame:-1}); return '你说了议会。对方笑了一下，说：这才像话。'; } }
    ]
  }
];


                                                  


/* 谢拉格·after */
const KJ_EVENTS_AFTER             = [

{
  id:'kjerag_reform_1090', careerEntry:true, w:7, once:true,
  cond:s => s.country==='谢拉格' && (!s.career || s.career==='流民') && inYears(1090,1091)(s) && s.age>=14, settlement:['wild','town'],
  text:s => '山口开了以后，喀兰贸易的货车开进了这一带。老人站在路边看，年轻人围着车轮摸了一下午。',
  choices:[
    { t:'去喀兰贸易找活', r:s => { s.setCareer('公司职员',0); s.add({know:2,wealth:2,fame:1}); return '你进了喀兰贸易的货栈。账本比雪还厚。'; } },
    { t:'留下放牧，不凑这个热闹', r:s => { s.setCareer('牧民',0); s.add({will:3,vit:1}); return '你没去。车队走的时候，你正在山上找走散的驮兽。'; } },
    { t:'去山口看看外面的人', r:s => { s.add({fars:3,know:2}); return '你在山口站了一天。外面的人说话很快，衣服很薄。'; } }
  ]
},

{
  id:'kjerag_mine_1094', careerEntry:true, w:6, once:true,
  cond:s => s.country==='谢拉格' && s.family==='希瓦艾什' && inYears(1091,1096)(s) && s.age>=16 && careerIn(['流民','工人'])(s) && atPlace(['矿区','谷地','图里卡姆','无名小镇'])(s),
  text:s => '矿区又招人了。管事说矿脉还能挖十年，矿上的人说，十年以后的事十年以后再说。',
  choices:[
    { t:'下矿', r:s => { s.setCareer('工人',0); s.add({vit:2,wealth:2}); if (s.chance(0.2)) { s.add({vit:-5}); s.expose(6); return '第一天下井，你就知道这不是长久的活。'; } return '你下了井。井下的灯比雪亮。'; } },
    { t:'在矿口卖热汤', r:s => { s.setCareer('商人',0); s.add({wealth:3,know:1,fame:1}); return '矿区雇工上来时，你的汤锅已经见底。'; } },
    { t:'去矿上问工钱', r:s => { s.add({know:2,will:2,fame:-1}); return '管事把工钱念了一遍。你记住了，也记住了他念漏的那一项。'; } }
  ]
},

{
  id:'kjerag_saint_1096', w:6, once:true,
  cond:s => s.country==='谢拉格' && inYears(1095,1096)(s) && s.age>=14 && atPlace(['圣山','蔓珠院','乡下','无名村庄'])(s),
  text:s => '蔓珠院开始准备圣女接管大权前的典礼。修士们说，这是千年来最重要的一次；老人们说，上一次听见这种话，还是在上一次。',
  choices:[
    { t:'去帮忙准备仪式', r:s => { s.add({will:2,fame:2,know:1}); return '你搬了三天经卷。手上全是纸灰。'; } },
    { t:'去问修士，圣女是谁选的', r:s => { s.add({know:3,will:2}); if (s.chance(0.25)) { s.add({fame:-2}); return '修士看了你很久，说：你不该问这个。'; } return '修士说：山选的。你又问：山怎么选？他没有回答。'; } },
    { t:'不去，山上太挤', r:s => { s.add({fars:2,will:1}); return '你没去。山上的钟声响了一夜。'; } }
  ]
},

{
  id:'kjerag_after_1097', w:7, once:true,
  cond:s => s.country==='谢拉格' && inYears(1098,1103)(s) && s.age>=16,
  text:s => s.has('kj_end_saint') || s.has('kj_end_peace')
    ? '大典之后，圣山上的雪没有化，山下的规矩却变了一点。圣女开始下山，喀兰贸易的车队也开得更远了。'
    : '大典之后，谢拉格安静了一阵。老人们说，山还是那座山；年轻人说，山口已经关不上了。',
  choices:[
    { t:'下山，去图里卡姆看看', r:s => { s.flag('transferred'); s.place='图里卡姆'; s.add({fars:2,know:2,wealth:1}); return '你到了图里卡姆。这里的楼比村里高，人也比村里多。'; } },
    { t:'留在山上，继续守圣山', r:s => { s.flag('transferred'); s.place='圣山'; s.district='佩尔罗契领地'; s.add({will:3,fame:1}); return '你留在了山上。风还是那样，钟声比从前多了一次。'; } },
    { t:'回村里，把日子过下去', r:s => { s.flag('transferred'); s.place='乡下'; s.add({will:2,vit:1}); return '你回了村。雪化得很慢，日子也过得很慢。'; } }
  ]
}

,

];


                                                  


/* 谢拉格·assembly */
const KJ_EVENTS_ASSEMBLY             = [

{
    id:'kjerag_assembly', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='谢拉格' && s.age>=18,
    text:s => '三族的议会在蔓珠院开。希瓦艾什和布朗陶的人各坐一边，中间那条长桌空着，谁也没先坐下。',
    choices:[
      { t:'站在希瓦艾什那边', r:s => { s.add({fame:2,wealth:1,will:-1}); return '你站了一整天。散会时，有人拍了拍你的肩，说：懂事的年轻人不多。'; } },
      { t:'站在布朗陶那边', r:s => { s.add({fame:1,will:2,know:1}); return '你站在了少数那边。回去的路上，没有人跟你说话。'; } },
      { t:'不站，去给两边倒茶', r:s => { s.add({fame:1,know:2,will:2}); return '你端了一下午的茶。两边说的话，你全听见了。'; } }
    ]
  },


{
    id:'kjerag_mazhu', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='谢拉格' && s.age>=15,
    text:s => '蔓珠院派人来收「香火粮」。来的人说这是圣山的规矩，不收，山会不高兴。',
    choices:[
      { t:'交了', r:s => { s.add({wealth:-2,will:1}); return '你交了。收粮的人在册子上画了个圈，说你家今年算是虔诚。'; } },
      { t:'问今年为什么多收三成', r:s => { s.add({know:2,will:2}); if (s.chance(0.3)) { s.add({fame:-2}); return '问话的人把册子合上，说：那就按去年的数，多的算你欠着。'; } return '他愣了一下，说：上面要修殿。'; } },
      { t:'把粮藏进山里', r:s => { s.add({fars:2,wealth:1}); if (s.chance(0.25)) { s.flag('wanted'); return '雪化之后，藏粮的地方被人发现了。蔓珠院的人第二次来，带了三个人。'; } return '你把粮藏进了山洞。那个冬天，蔓珠院没再来。'; } }
    ]
  },


{
    id:'kjerag_festival', w:5, once:true, month:12, settlement:['town','wild'],
    cond:s => s.country==='谢拉格' && s.age>=12,
    text:s => '一年一度的雪山大典。三族的人都上山，蔓珠院的人在最前面。老人说，这一天上山的人，山都记着。',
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
    return `十二月的雪山大典到了。三族、蔓珠院、喀兰贸易，还有从山口进来的外人，全都聚在圣山脚下。${who}有人说这是千年未有的大典，也有人说这是千年未有的麻烦。`;
  },
  choices:[
    { t:'去圣山，看看会发生什么', r:s => { s.flag('kj_assembly_origin=' + s.place); s.flag('transferred'); s.place='圣山'; s.startCampaign('kjerag_assembly'); s.add({will:2}); return '你往山上走。雪比往年深，路上的人比往年多。'; } },
    { t:'留在村里看家', r:s => { s.flag('skipped_assembly'); s.add({will:1,fars:1}); return '你留下了。大典的钟声从山上滚下来，全村都听见了。'; } },
    { t:'跟着喀兰贸易的车队上去', r:s => { s.flag('kj_assembly_origin=' + s.place); s.flag('transferred'); s.place='圣山'; s.startCampaign('kjerag_assembly'); s.add({know:2,fame:1}); return '你坐上货车的后斗。车队走得很慢，一路上没人说话。'; } }
  ]
}

];


                                                  


/* 谢拉格本地职业线：每个本地行当至少有一条自己的事，不让通用/外邦事件顶替。 */
const KJ_EVENTS_CAREERS             = [

{
  id:'kjerag_monk_ritual', w:8, once:true,
  cond:s => s.country==='谢拉格' && s.career==='修士' && s.age>=18 && inYears(1090,1103)(s) && atPlace(['蔓珠院','圣山'])(s),
  text:s => '蔓珠院的晨课比山下的天亮得更早。你跪在经堂里，膝盖下的石板还是冷的；领经的执事说，今天要念的是「山会记得」。',
  choices:[
    { t:'把整段念完', r:s => { s.add({will:3,know:2}); return '你念到最后一个字。殿外的雪停了，钟声才响。'; } },
    { t:'问一句：记住以后要做什么', r:s => { s.add({know:3,fars:1}); if (s.chance(0.25)) { s.add({fame:-1}); return '执事看了你很久，说：记住，不等于说出来。'; } return '执事说：记住以后，替没记住的人活。'; } },
    { t:'去扫阶前的雪', r:s => { s.add({will:1,fame:1}); return '你把阶前的雪扫开一条路。第一个上来的人没有道谢，只把帽檐压低了一点。'; } }
  ]
},
{
  id:'kjerag_monk_guest', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.career==='修士' && s.age>=20 && atPlace(['蔓珠院','圣山'])(s),
  text:s => '山下来了一个外乡人，说要见能做主的人。知客的修士都不在，只剩你一个坐在门边。',
  choices:[
    { t:'让他进来，先听他说', r:s => { s.add({know:2,fars:2}); if (s.chance(0.2)) { s.add({fame:-2}); return '你说得太多，回来被知客训了一顿；那个人后来也没再上山。'; } return '他讲了山外的路和海。你记下了几个地名，也记下了他没说出口的那一段。'; } },
    { t:'按规矩，让他在门外等', r:s => { s.add({will:2,know:1}); return '他在门外等到天黑，最后把一封信留下就走了。信上没有名字。'; } },
    { t:'去请知客，不自己拿主意', r:s => { s.add({will:1,know:1}); return '知客回来看了信，什么也没说，只让你以后别把门看得太紧。'; } }
  ]
},
{
  id:'kjerag_herder_snowline', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.career==='牧民' && s.age>=18 && inYears(1090,1103)(s) && atPlace(['佩尔罗契平原','佩尔罗契湖区','佩尔罗契山麓','布朗陶林地','乡下','无名村庄'])(s),
  text:s => '雪线又往上退了一截。老牧人把今年的草场画在木板上，说再退下去，冬天就得往更高的地方赶。',
  choices:[
    { t:'今年就按老牧人画的走', r:s => { s.add({fars:3,will:2}); return '你们赶着驮兽往上走。雪比去年薄，风却更硬。'; } },
    { t:'去山下问牧民能不能换一片草场', r:s => { s.add({know:2,wealth:-1}); return '山下的人把界线指给你看，说这一片已经许给了别家。'; } },
    { t:'自己往山里多走一天', r:s => { s.add({fars:2,vit:1,will:1}); if (s.chance(0.2)) { s.add({vit:-3}); return '你在山里多走了一天，找到一片背风的坡，也丢了一头驮兽。'; } return '你找到一片背风的坡。草不算好，但够撑过这个冬天。'; } }
  ]
},
{
  id:'kjerag_hunter_tracks', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.career==='猎人' && s.age>=18 && inYears(1090,1103)(s) && atPlace(['雪线猎村','猎场','山区','无名小镇'])(s),
  text:s => '雪停之后，猎场上的脚印比往年多。老猎人说，不是兽多了，是山里的东西往低处下来了。',
  choices:[
    { t:'顺着脚印追下去', r:s => { s.add({fars:3,vit:2}); if (s.chance(0.25)) { s.add({vit:-4}); return '你追到一处背阴的坡，脚印突然断了；回程时你一直觉得有什么在后面。'; } return '你追到了一头瘦兽。肉不多，但够分给两户人家。'; } },
    { t:'先回村报信', r:s => { s.add({will:2,fame:2}); return '村里把猎队叫了回来。那天没有人上山，也没有人出事。'; } },
    { t:'在雪线边上守一夜', r:s => { s.add({will:2,fars:2}); return '你在雪里守到天亮。什么也没看见，只听见风把树上的雪吹下来。'; } }
  ]
},
{
  id:'kjerag_guard_watch', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.career==='卫士' && s.age>=18 && inYears(1090,1103)(s) && atPlace(['圣山','蔓珠院','图里卡姆'])(s),
  text:s => '你值夜。圣山的阶前没有人，只有风从石缝里过。换班的人还要一个时辰才来。',
  choices:[
    { t:'按规矩走完这一圈', r:s => { s.add({will:2,vit:1}); return '你走了三圈，最后一圈时，东边的天已经发白。'; } },
    { t:'靠在墙边歇一会儿', r:s => { s.add({vit:1,will:-1}); if (s.chance(0.2)) { s.add({fame:-2}); return '你被巡夜的执事看见了。第二天，你的名字上了名单。'; } return '你没睡着，只是把眼睛闭了一会儿。'; } },
    { t:'去听一听阶下的动静', r:s => { s.add({fars:2,know:1}); return '阶下有两个人在低声说话。你听不清内容，只记住了其中一个的声音。'; } }
  ]
},
{
  id:'kjerag_messenger_route', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.career==='信使' && s.age>=18 && inYears(1090,1103)(s),
  text:s => '山口封了半天。你背上的信不能等，绕路要多走一天，走山口要赌雪会不会再塌。',
  choices:[
    { t:'走山口，快一点', r:s => { s.add({fars:2,vit:2}); if (s.chance(0.3)) { s.add({vit:-4,wealth:-1}); return '你在半山腰遇上了落石。信送到了，封皮缺了一角。'; } return '你赶在天黑前过了山口。收信的人只说了句：比上一趟快。'; } },
    { t:'绕路，稳一点', r:s => { s.add({will:2,know:1}); return '你多走了一天。信送到时，对方已经等了很久，但没有责怪。'; } },
    { t:'把信交给同路的人，自己留下等路开', r:s => { s.add({fars:1,wealth:-1}); return '你等到路开才走。那封信比你早到，你不知道它路上经过了谁的手。'; } }
  ]
},
{
  id:'kjerag_merchant_ledger', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.career==='商人' && s.age>=18 && inYears(1090,1103)(s) && atPlace(['图里卡姆','布朗陶货栈','布朗陶领地','科林斯镇','三号站台','布里格关口'])(s),
  text:s => '货栈里来了一批没有写收货人的货。账房说先放着，等家里来人；你知道再放两天，仓租就要自己贴。',
  choices:[
    { t:'按货单上的旧名字送去', r:s => { s.add({fars:2,know:2,wealth:1}); return '收货的人已经不在了，接货的是他的侄子。对方看了货单很久，才签了字。'; } },
    { t:'拆开看看到底是什么', r:s => { s.add({know:3,fars:1}); if (s.chance(0.25)) { s.add({fame:-2,wealth:-1}); return '货是盐和铁。你还没来得及封回去，布朗陶家的人就进了门。'; } return '货是盐和铁，还有一叠旧信。你把信放回去，只记住了其中一个地名。'; } },
    { t:'照规矩，报给货栈管事', r:s => { s.add({will:2,wealth:1}); return '管事把货锁进了里间。第二天，货不在了，账上多了一笔没有名字的支出。'; } }
  ]
},
{
  id:'kjerag_clerk_ledger', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.career==='公司职员' && s.age>=18 && inYears(1090,1103)(s) && atPlace(['图里卡姆','图里卡姆工业区','三号站台'])(s),
  text:s => '喀兰贸易的账本又厚了一寸。管事让你把今年冬天走山口的车皮单独列一页，说家里要看。',
  choices:[
    { t:'照数字列清楚', r:s => { s.add({know:3,will:1}); return '你把每一列车皮都列上了。管事翻到最后一页，没说好，也没说不好。'; } },
    { t:'把几笔不太干净的车皮挪到别的月份', r:s => { s.add({know:2,wealth:1,fame:-1}); if (s.chance(0.25)) { s.add({fame:-2}); return '数字对上了，管事却多看了你一眼。那一页后来被抽走了。'; } return '数字对上了。管事把账本合上，什么也没问。'; } },
    { t:'去问这些车皮是往哪里去的', r:s => { s.add({fars:2,know:2}); return '管事的回答很简短：山外。你记住了他停顿的位置。'; } }
  ]
},
{
  id:'kjerag_worker_shift', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.career==='工人' && s.age>=18 && inYears(1090,1103)(s) && atPlace(['图里卡姆','图里卡姆工业区','矿区','谷地','希瓦艾什领地','银心湖','三号站台','布朗陶货栈','科林斯镇'])(s),
  text:s => '工头把班次表往墙上一贴：这个月夜班多一班，工钱按老样子。有人看完就把表撕了，也有人站着没动。',
  choices:[
    { t:'按表上夜班', r:s => { s.add({vit:1,wealth:2,will:-1}); return '夜班的灯比白天亮。你下班时，图里卡姆的雾还没散。'; } },
    { t:'去找工头问工钱', r:s => { s.add({will:2,fame:1}); if (s.chance(0.25)) { s.add({fame:-2,wealth:-1}); return '工头把表收了回去。下一班，最重的活分给了你。'; } return '工头沉默了一会儿，说这个月多给半成。'; } },
    { t:'和几个人一起不签', r:s => { s.add({will:3,fame:2,wealth:-1}); return '你们没有签。第二天，表上换了一批名字，活还是那些活。'; } }
  ]
},
{
  id:'kjerag_monk_wander', w:7, once:true, settlement:['town','wild'],
  cond:s => s.country==='谢拉格' && s.career==='修士' && s.age>=18 && inYears(1090,1103)(s) && atPlace(['乡下','无名村庄','无名小镇','佩尔罗契平原','佩尔罗契山麓','布朗陶林地'])(s),
  text:s => '你离开蔓珠院，沿着山道走了几天。村里的孩子围过来看你的袍子，老人问你今年还回不回去。',
  choices:[
    { t:'在村里住几天，替人念经', r:s => { s.add({will:2,fame:2,know:1}); return '你念了三天。没有人捐钱，走的时候门口多了两袋干粮。'; } },
    { t:'继续往下一个村子走', r:s => { s.add({fars:2,will:2}); return '你走到天黑，借宿在一间空屋里。屋顶漏风，但比雪线好。'; } },
    { t:'回蔓珠院去', r:s => { s.flag('transferred'); s.place='蔓珠院'; s.district='佩尔罗契领地'; s.add({will:2,know:2}); return '你回到蔓珠院。执事没问你去了哪里，只让你把阶前的雪扫了。'; } }
  ]
}
];


                                                  


/* 谢拉格·identity */
const KJ_EVENTS_IDENTITY             = [

{
  id:'kjerag_family_childhood', w:8, once:true,
  cond:s => s.country==='谢拉格' && s.age>=8 && s.age<=13,
  text:s => {
    const family = s.family || '';
    if (family === '山民') return '山里的孩子要先学会看雪。阿爸说，雪线以上没有三族的规矩，只有风和脚印。';
    if (family === '希瓦艾什') return '家里的长辈在算今年的车皮和矿石。有人提起图里卡姆，说那里连晚上都不熄灯。';
    if (family === '佩尔罗契') return '圣山下来的修士住在家里。长辈让你背祷词，也让你记住圣猎的日子。';
    if (family === '布朗陶') return '家里的账房整天有人进出。长辈说，货栈少一道手续，货就能多走一车。';
    return '你住在三族领地的边上。家里不姓三家的姓，但每年都要给其中一家交粮。';
  },
  choices: s => {
    const family = s.family || '';
    const out = [];
    if (family === '希瓦艾什') out.push({ t:'跟着家里学算车皮和矿石', r:s => { s.add({know:3,wealth:1}); return '你学会了看车皮单。数字背后是矿、铁路，还有谁家在等这批货。'; } });
    else if (family === '佩尔罗契') out.push({ t:'跟着修士背祷词', r:s => { s.add({will:3,know:1}); return '你背下了祷词。山里的风把声音吹散，但你没有停。'; } });
    else if (family === '布朗陶') out.push({ t:'跟着账房学看货栈', r:s => { s.add({know:2,fars:2}); return '你记住了哪一车货该走哪一道门。'; } });
    else if (family === '山民') out.push({ t:'跟着阿爸上山认路', r:s => { s.add({fars:3,vit:2}); return '你记住了三条雪线。阿爸说，第四条要等你自己走。'; } });
    else out.push({ t:'帮家里干活', r:s => { s.add({vit:2,will:1}); return '你干完了家里的活，天黑前又去帮邻居搬了一趟柴。'; } });
    out.push({ t:'去听外地人讲山外的事', r:s => { s.add({know:2,fars:1}); return '你听了一下午。山外有城市、有火车，也有别处的战争。'; } });
    return out;
  }
},

{
  id:'kjerag_family_path', careerEntry:true, w:12, once:true, pri:1,
  cond:s => s.country==='谢拉格' && (!s.career || s.career==='流民') && s.age>=14 && s.age<=22 && s.year>=1090,
  text:s => {
    const family = s.family || '';
    if (family === '希瓦艾什') return '希瓦艾什家给你安排了两条路：去图里卡姆的喀兰贸易，或者去谷地的矿上。家里说，谢拉格不能只靠雪和祷告。';
    if (family === '佩尔罗契') return '佩尔罗契家让你选：去圣山做护卫，或者进蔓珠院做修士。长辈说，刀和经书都是守山的方式。';
    if (family === '布朗陶') return '布朗陶家让你去货栈。菈塔托丝夫人的人说，货走哪条路、账记在哪一页，都是要学一辈子的事。';
    if (family === '山民') return '阿爸把猎弓递给你，说：要么上山，要么下山。山下的三族在争，山里的人只争一口吃的。';
    return '你不姓三家的姓。家里托了关系，让你去图里卡姆找份活；也可以去山里投猎队。';
  },
  choices: s => {
    const family = s.family || '';
    const out = [];
    if (family === '希瓦艾什') {
      out.push({ t:'去图里卡姆的喀兰贸易', r:s => { s.place='图里卡姆'; s.district='图里卡姆'; s.setCareer('公司职员',0); s.add({know:2,wealth:2}); return '你进了喀兰贸易的货栈。账本比雪还厚。'; } });
      out.push({ t:'去谷地的矿上', r:s => { s.place='谷地'; s.district='希瓦艾什领地'; s.setCareer('工人',0); s.add({vit:2,wealth:1}); return '你下了矿。井下的灯比雪亮。'; } });
    } else if (family === '佩尔罗契') {
      out.push({ t:'去圣山做护卫', r:s => { s.place='圣山'; s.district='佩尔罗契领地'; s.setCareer('卫士',0); s.add({vit:2,will:2}); return '你站到了圣山的阶前。风从山上来，吹得刀鞘发响。'; } });
      out.push({ t:'进蔓珠院做修士', r:s => { s.place='蔓珠院'; s.district='佩尔罗契领地'; s.setCareer('修士',0); s.add({will:3,know:1}); return '你换上修士的衣服。经书上的字比雪还冷。'; } });
    } else if (family === '布朗陶') {
      out.push({ t:'去布朗陶货栈管账', r:s => { s.place='布朗陶货栈'; s.district='布朗陶领地'; s.setCareer('商人',0); s.add({know:2,wealth:2}); return '你坐进了货栈的账房。每一车货都有名字。'; } });
      out.push({ t:'去图里卡姆跑商路', r:s => { s.place='图里卡姆'; s.district='图里卡姆'; s.setCareer('信使',0); s.add({fars:2,wealth:1}); return '你开始在图里卡姆和三族领地之间送东西。'; } });
    } else if (family === '山民') {
      out.push({ t:'上山做猎人', r:s => { s.place='雪线猎村'; s.district='山区'; s.setCareer('猎人',0); s.add({fars:3,vit:2}); return '你上了雪线。阿爸把你的箭数了一遍，没说话。'; } });
      out.push({ t:'下山去图里卡姆做工', r:s => { s.place='图里卡姆'; s.district='图里卡姆'; s.setCareer('工人',0); s.add({vit:2,wealth:1}); return '你下了山。图里卡姆的灯比雪线亮，也比雪线吵。'; } });
    } else {
      out.push({ t:'去图里卡姆找份活', r:s => { s.place='图里卡姆'; s.district='图里卡姆'; s.setCareer('工人',0); s.add({vit:2,wealth:1}); return '你进了城。工头问你会什么，你说什么都能干。'; } });
      out.push({ t:'去山里投猎队', r:s => { s.place='雪线猎村'; s.district='山区'; s.setCareer('猎人',0); s.add({fars:2,vit:1}); return '你跟着猎队进了山。山里的规矩比城里少，也比城里硬。'; } });
    }
    out.push({ t:'不按家里的安排，自己去闯', r:s => { s.family=''; s.estate='平民'; s.place='图里卡姆'; s.district='图里卡姆'; s.add({will:3,fars:2}); return '你没有接家里的安排。图里卡姆很大，大到可以装作没有姓。'; } });
    return out;
  }
},

{
  id:'kjerag_mountain_life', careerEntry:true, w:7, once:true,
  cond:s => s.country==='谢拉格' && (!s.career || s.career==='流民') && s.age>=15 && (s.district==='山区' || atPlace(['雪线猎村','猎场','无名村庄','无名小镇'])(s)),
  text:s => '雪线以上的日子不看三族的历法。冬天来得早，猎物越来越少；山下的人偶尔上来，用盐和铁换毛皮，也打听山雪鬼。',
  choices:[
    { t:'做雪猎，守住这条线', r:s => { s.setCareer('猎人',0); s.add({fars:3,vit:2}); return '你成了猎人。雪线以上，三族的名字没有脚印有用。'; } },
    { t:'给山下人做向导', r:s => { s.setCareer('信使',0); s.add({fars:2,know:2,wealth:1}); return '你带人过雪线。有人去找矿，有人去找圣山，也有人只是来送死。'; } },
    { t:'搬去图里卡姆', r:s => { s.place='图里卡姆'; s.district='图里卡姆'; s.setCareer('工人',0); s.add({vit:2,wealth:1}); return '你下了山。图里卡姆的灯一直亮到后半夜。'; } }
  ]
},

{
  id:'kjerag_capital_life', careerEntry:true, w:7, once:true,
  cond:s => s.country==='谢拉格' && (!s.career || s.career==='流民') && inYears(1090,1103)(s) && s.age>=16 && (s.district==='图里卡姆' || atPlace(['图里卡姆','图里卡姆工业区','图里卡姆关口','三号站台'])(s)),
  text:s => '图里卡姆是谢拉格唯一像城市的地方。火车、货栈、喀兰贸易的楼，还有三家各自的铺子，全挤在南侧关口里边。',
  choices:[
    { t:'进喀兰贸易做文员', r:s => { s.setCareer('公司职员',0); s.add({know:2,wealth:2}); return '你进了喀兰贸易。窗外的火车一列接一列。'; } },
    { t:'在关口做搬运和押货', r:s => { s.setCareer('工人',0); s.add({vit:3,wealth:1}); return '你在关口扛货。三家的货都要从你肩上过。'; } },
    { t:'去三族铺子之间做掮客', r:s => { s.setCareer('商人',0); s.add({know:2,fars:2,wealth:1}); return '你开始替三家牵线。钱来得快，名字也传得快。'; } }
  ]
},

{
  id:'kjerag_family_politics', w:9, once:true, pri:2,
  cond:s => s.country==='谢拉格' && inYears(1096,1097)(s) && s.age>=16 && ['希瓦艾什','佩尔罗契','布朗陶'].includes(s.family || '') && (s.estate==='贵族' || s.careerTier>=1 || careerIn(['商人','公司职员','信使','文官'])(s)),
  text:s => {
    const f=s.family || '';
    if(f==='希瓦艾什') return '希瓦艾什家的会议上，恩希欧迪斯提出把谷地和矿区交给蔓珠院，也把三族议会的一部分权力交出去。有人沉默，有人把杯子放下了。';
    if(f==='佩尔罗契') return '佩尔罗契家的营地里，阿克托斯在擦他的斧头。他说，圣山不是谈判桌，也绝不让铁路修到山脚。';
    return '布朗陶家的账房里，菈塔托丝在算今年关口的货。她问：如果三族真的翻脸，图里卡姆的生意还能做几天？';
  },
  choices:[
    { t:'站在自家人这边', r:s => { s.flag('kj_family_side'); s.add({fame:2,will:2}); return '你站到了自家人身后。有人拍了拍你的肩，说：记住你姓什么。'; } },
    { t:'主张退一步，别让三族打起来', r:s => { s.flag('kj_family_peace'); s.add({know:3,will:2,fame:-1}); return '你说了一句退一步。屋子里安静了很久，没有人接话。'; } },
    { t:'去找圣女的人，听他们怎么说', r:s => { s.flag('kj_family_saint'); s.add({fars:3,know:2}); return '你去了蔓珠院的人那边。他们说的话很轻，但每一句都像在称重量。'; } }
  ]
}

];


                                                  


/* 谢拉格·life */
const KJ_EVENTS_LIFE             = [

{
    id:'kjerag_avalanche', w:7, once:true, pri:1,
    cond:s => s.country==='谢拉格' && s.age>=10,
    text:s => '山那边响了一声，很闷，像有人在很远的地方合上了一扇门。老人抬头看了一眼，念叨着耶拉冈德的惩罚来了。',
    choices:[
      { t:'往山门跑', r:s => { s.add({fars:3}); if (s.chance(0.25)) { s.add({vit:-6}); return '你被埋在齐腰的雪里，是别人把你刨出来的。手套丢了，手指冻黑了两根。'; } return '你跑到了山门。回头看，整条沟都白了。'; } },
      { t:'去敲村里的钟', r:s => { s.add({fame:5,will:4}); if (s.chance(0.35)) { s.add({vit:-8}); return '钟响了七下。村里的人都出来了，但你没出来。'; } return '钟响的时候，最后一户人家刚出门。那年冬天，村里一个人都没少。'; } },
      { t:'进地窖', r:s => { s.add({will:1,wealth:-2}); return '你在地窖里待了两天。出来时，有两家的屋顶没了。'; } },
      { t:'先把驮兽赶进圈', r:s => { s.add({wealth:1,fame:-1,will:1}); return '你把驮兽赶进了圈，回头看时，山那边的雪已经下来了。好在驮兽在，人也在。'; } }
    ]
  },

{
    id:'kjerag_faith', w:6, once:true, pri:1,
    cond:s => s.country==='谢拉格' && s.age>=14,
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
    cond:s => s.country==='谢拉格' && inYears(1090,1091)(s) && s.age>=16 && !atPlace(['图里卡姆','图里卡姆工业区','圣山','蔓珠院'])(s),
    text:s => '村里要在适龄的姑娘里选一位圣女。被选中的人要独自上山，在山顶待到雪停——上一次上去的人，没有下来。',
    choices:[
      { t:'替自家的人去说情', r:s => { s.add({will:3,know:1,fame:-1}); if (s.chance(0.3)) { s.add({fame:-3}); return '长老说，神意不是讲情面的事。你被请了出去。'; } return '长老听完，沉默了很久，最后说：那就再抽一次签。'; } },
      { t:'去帮忙准备仪式', r:s => { s.add({know:2,will:2,fame:1}); return '你把能准备的都准备了：干粮、火绒、一条厚毯子。送她上山的时候，她回头笑了一下。'; } },
      { t:'什么也不做', r:s => { s.add({will:1}); return '仪式照旧。那天全族的人都站在雪地里，没有人说话。'; } }
    ]
  },

{
  id:'kjerag_silverash_worker', w:8, once:true, settlement:['town','wild'],
  cond:s => s.country==='谢拉格' && s.family==='希瓦艾什' && s.career==='工人' && s.age>=16 && inYears(1091,1103)(s) && atPlace(['图里卡姆','希瓦艾什领地','谷地','矿区','银心湖','三号站台'])(s),
  text:s => '你被派到希瓦艾什的矿区。井口、铁路、账房，都是同一家的产业。管事说，矿上的活最重，工钱也最实在；铁路上的活体面些，钱少一点。',
  choices:[
    { t:'下矿，多挣一点', r:s => { s.flag('transferred'); s.place='矿区'; s.district='希瓦艾什领地'; s.add({vit:2,wealth:2}); if (s.chance(0.2)) { s.add({vit:-4}); s.expose(5); return '井下的灯比雪亮。你咳了几天，工钱没少。'; } return '你下了井。井下的灯比雪亮。'; } },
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
  text:s => '布朗陶的工人在货栈卸货、在货栈记账、跟车队走货。菈塔托丝家的人说，货走哪条路、账记在哪一页，都是要学一辈子的事。',
  choices:[
    { t:'在货栈扛货', r:s => { s.flag('transferred'); s.place='布朗陶货栈'; s.district='布朗陶领地'; s.add({vit:3,wealth:1}); return '你在货栈扛货。三家的货都从你肩上过。'; } },
    { t:'去货栈记账', r:s => { s.flag('transferred'); s.place='布朗陶货栈'; s.setCareer('商人',0); s.add({know:2,wealth:2}); return '你坐进了货栈的账房。每一车货都有名字。'; } },
    { t:'跟车队走货', r:s => { s.setCareer('信使',0); s.add({fars:2,wealth:1}); return '你开始跟车队。路很长，账很清楚。'; } }
  ]
}

];


                                                  


/* 谢拉格：山口开放后的主动迁居。圣山/蔓珠院不作为目的地。 */
const KJ_EVENTS_MOVE             = [
  makeMigrationEvent({
    id: 'kjerag_move',
    country: '谢拉格',
    minYear: 1090,
    cooldownYears: 3,
    abroads: [
      {
        country: '乌萨斯', place: '乌卡边境', settlement: 'wild', label: '乌萨斯',
        transit: '你翻过山口，跟着商队走了很多天，才到乌卡边境。',
        text: '风把来路盖住了。这里离圣山已经很远。'
      },
      {
        country: '维多利亚', place: '伦蒂尼姆', settlement: 'town', label: '维多利亚',
        transit: '你搭喀兰贸易的车队下山，又换了两趟车，才到伦蒂尼姆。',
        text: '城里的汽笛声比钟声还密。'
      }
    ]
  })
];


/* 谢拉格事件汇总：身份 / 生活 / 大典 / 1090 后 */
                                                  







const EV24 = [
  ...KJ_EVENTS_IDENTITY,
  ...KJ_EVENTS_LIFE,
  ...KJ_EVENTS_ASSEMBLY,
  ...KJ_EVENTS_AFTER,
  ...KJ_EVENTS_CAREERS,
  ...KJ_EVENTS_MOVE
];


                                                  




/* 乌萨斯事件：军队与集团军（征兵、番号、血峰、叛乱、政变、泽尔格勒、边境巡逻）（23 个事件） */
const URSUS_EVENTS_ARMY             = [
{
      id:'ursus_officer', w:7, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.careerTier<=1 && s.age>=18 && s.age<=30,
      text:s => '军官学校的名额下来了：一半按血统，一半按战功。你在那一半里，但不知道是哪一个一半。',
      choices:[
        { t:'去考', r:s => { s.add({know:3,will:2}); if (s.chance(0.45)) { if (s.careerTier < 3) s.careerTier++; s.add({fame:2}); return '你考上了，回来就是高一档的军官。第一次穿上带肩章的制服时，你想起家里的门房也这样站过。'; } s.add({vit:-2}); return '你没考上。教官说你「差点」，差在哪他没说。'; } },
        { t:'托人递话', r:s => { s.add({wealth:-3,fame:2}); if (s.careerTier < 3) s.careerTier++; return '名额是买来的，这一点你清楚，卖的人更清楚。回来的时候，你已经比同批人高一档。'; } },
        { t:'不去，留在连队里', roles:['soldier'], r:s => { s.add({fame:2,will:3}); return '你留在了连队。后来那些去了学校的人，成了你的上司。'; } }
      ]
    },
{
      id:'ursus_rebellion', w:7, once:true,
      cond:s => s.country==='乌萨斯' && inYears(1074, 1076)(s) && s.age>=10,
      text:s => s.career === '军人'
        ? '第六集团军反了，围攻圣骏堡。命令下来，让你所在的部队去守南门。传令兵说完就走了，没等任何人回答。'
        : '第六集团军反了，围攻圣骏堡。城外的路被封了，粮价一天三跳，街上的人都在打听哪边能赢。你只知道，今年的税照收。',
      choices: s => s.career === '军人' ? [
        { t:'守南门', r:st => { st.add({vit:-3,will:3,fame:3}); if (st.chance(0.25)) { st.die('死在大叛乱中的圣骏堡南门'); return '你没有守到最后。'; } return '你守住了。战后清点，你们连只剩一半人。'; } },
        { t:'夜里带人走', r:st => { st.add({fars:3,will:2,fame:-5}); st.flag('deserter'); st.setCareer('流民',0); return '你带着七个人往北走。军籍上你们从此是「失踪」。'; } },
        { t:'跟着第六集团军干', r:st => { st.add({fame:2,will:-2,vit:-2}); if (st.chance(0.35)) { st.die('作为叛军的一员，被清算在城墙下'); return '叛乱被镇压，你没有走脱。'; } return '你赌了一把。叛乱最后被镇压，你活了下来，从此学会了不赌。'; } },
        { t:'装病，留在后方修工事', r:st => { st.add({will:2,vit:-1,fame:-1}); return '你留在了后方，每天搬石头、修墙、听前线的炮声。部队回来的时候，少了很多人。'; } }
      ] : [
        { t:'把粮藏起来', r:st => { st.add({fars:2,will:3,wealth:-1}); if (st.chance(0.25)) { st.flag('wanted'); return '粮藏进了地窖。第三天，征粮的人来了，把家里翻了一遍。'; } return '你把粮藏进了地窖。那年冬天，村里饿死的人比你记得的少。'; } },
        { t:'去城门口看', r:st => { st.add({know:2,will:1}); if (st.chance(0.2)) { st.add({vit:-3}); return '你挤到前面，被溃兵撞倒，踩了几脚。爬起来时，城门已经换了旗。'; } return '你远远看着。鼓声、烟火、传令的人。谁赢了，你在三天后才知道。'; } },
        { t:'跟着队伍走，管饭就行', r:st => { st.setCareer('军人',0); st.add({vit:2,will:1}); if (st.chance(0.3)) { st.die('被编进一支后来被清算的部队'); return '你被编进去了。那支部队后来被清算，你没能回家。'; } return '你被编进了一支守备队。打了三年，你学会了一件事：站远一点。'; } }
      ]
    },
{
      id:'ursus_infected_enlist', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.infected && s.age>=16 && s.age<=30 && !s.career && !s.has('deserter'),
      text:s => '征兵告示贴在墙上，底下多了一行小字：感染者不得应征。你把手缩进袖子，盖住手背上的结晶。',
      choices:[
        { t:'瞒下去，去报名', roles:['civilian','student','noble','infected','retired'], r:s => { s.flag('hidden_infected'); s.setCareer('军人',0); s.add({fars:2,will:3}); if (s.chance(0.25)) { s.add({vit:-5}); return '你过了体检——那位医生看了一眼你的手，把单子翻了过去。你成了一名士兵，也成了一个随时会爆的雷。'; } return '你混进去了。同班的人只觉得你总是穿长袖。'; } },
        { t:'算了，回去', r:s => { s.add({will:2,know:1}); return '你把告示看完了，转身回家。这一年镇上走了七个人，回来的有三个。'; } },
        { t:'去举报另一个隐瞒的人', r:s => { s.add({wealth:1,fame:-4}); s.flag('informer'); return '你说了一个名字。第二天他就不在镇上了，你拿到了赏钱。'; } }
      ]
    },
{
      id:'ursus_army_pick', w:9, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && !s.army && s.age>=18,
      text:s => '军务处的人翻着册子，问你有没有想去的地方。他说得客气，但笔尖一直悬着没落。',
      choices: s => {
        const pool = ARMIES.slice(1).filter(a => !a.until || s.year <= a.until);   // 中央集团军不随便给人挑；已裁撤的不再出现
        const pick3 = [];
        while (pick3.length < 3) {
          const a = pool[Math.floor(s.rng() * pool.length)];
          if (!pick3.includes(a)) pick3.push(a);
        }
        const out = pick3.map(a => ({
          t: '申请' + a.id + '（' + a.trait + '）',
          r: st => { st.army = a.id; st.add({ will: 1 }); return '你被分到了' + a.id + '。' + a.desc; }
        }));
        out.push({ t: '随便，听调遣', r: st => {
          const alive = ARMIES.filter(x => !x.until || st.year <= x.until);
          const a = alive[Math.floor(st.rng() * alive.length)];
          st.army = a.id; st.add({ fame: 1 });
          return '你被分到了' + a.id + '。' + a.desc;
        } });
        return out;
      }
    },
{
      id:'ursus_army_first', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.year===1102 && s.age>=20,
      text:s => '第一集团军在乌萨斯中部的荒野里试一种新东西。你们连被调去外围警戒，离得够远，也够近，能看见那道白光。',
      choices:[
        { t:'记住白光的样子', r:s => { s.place='乡下'; s.add({know:4,will:2}); return '白光之后，那边安静了很久。后来通报说试验「达到了预期」。'; } },
        { t:'问一句：拿什么做的', r:s => { s.place='乡下'; s.add({will:2,fame:-2}); if (s.chance(0.3)) { s.add({vit:-4}); return '问话的人当场被带走了。你学乖了，剩下的连着咽了三天。'; } return '老兵低声说：别问，问就是不关你的事。'; } },
        { t:'趁乱离队，去看现场', r:s => { s.place='乡下'; s.add({fars:3,know:3}); if (s.chance(0.35)) { s.add({vit:-6}); s.expose(8); return '你走得太近了。回来后咳了半年，军医给你记了个「训练伤」。'; } return '现场什么都没有，只有一圈烧黑的石头。'; } }
      ]
    },
{
      id:'ursus_army_fifth', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.army==='第五集团军' && s.age>=18 && s.year===1102 && s.month>=2,
      text:s => '报纸头版登着一条红字：「第五集团军擅动，出兵占领奥姆斯卡」。营里没人解释这件事。上头的说法是奉命行事，可调令的编号对不上。',
      choices:[
        { t:'照命令进驻', r:s => { s.add({vit:1,will:2,fame:2}); return '你们进了奥姆斯卡。城里的人看着你们，像看一支不知道自己来干什么的军队。'; } },
        { t:'给家里写信', r:s => { s.add({will:2,fame:-1}); return '信寄不出去。你把它叠好，塞进了内衬。'; } },
        { t:'趁夜色脱离队伍', r:s => { s.add({fars:3,will:2,fame:-4}); s.leaveCareer(); s.setCareer('流民',0); s.flag('deserter'); return '你走的时候，营火还在。第二天他们大概会当你死了。'; } }
      ]
    },
{
      id:'army_bloodpeak', w:6, once:true, army:['第六集团军'],
      cond:s => s.country==='乌萨斯' && s.career==='军人' && inYears(1076, 1078)(s) && s.age>=18,
      text:s => '你们驻在血峰的旧战场上。雪化一层，露出下面一层；再化一层，又露出下面一层。收尸队一年来两次。',
      choices:[
        { t:'按命令把阵地修起来', roles:['soldier'], r:s => { s.add({vit:3,fame:3,will:-2}); return '你们在旧阵地上又挖了一遍。挖出来的东西没人愿意细看，都埋回去了。'; } },
        { t:'夜里带人下去看', r:s => { s.add({fars:3,know:2}); if (s.chance(0.3)) { s.add({vit:-6}); return '你们在雪里挖了半夜，挖出一整排没来得及撤的人。你把他们的编号抄了下来。'; } return '你只找到几块军牌。带回去，交给了文书。'; } },
        { t:'装病留在后方', r:s => { s.add({will:1,fame:-3,fars:1}); return '你留在了营地。收尸队回来的时候，你帮着烧了三天热水。'; } }
      ]
    },
{
      id:'army_dissolved', w:8, once:true, pri:1, after:['E:ursus_rebellion'],
      cond:s => s.country==='乌萨斯' && s.career==='军人' && ['第六集团军','第八集团军'].includes(s.army) && inYears(1076, 1078)(s),
      text:s => ['第六集团军','第八集团军'].includes(s.army)
        ? '大叛乱平定之后，清算轮到番号了。你们军旗被收走，营门口挂了新牌子：本番号裁撤。上头发了三条路，让各人自己挑。'
        : '大叛乱之后，全军整编。你们的番号没被裁，但营里来了新的参谋、新的册子，老兵被要求重新登记一次。',
      choices:[
        { t:'接受改编', r:s => { s.army = ['第六集团军','第八集团军'].includes(s.army) ? '第二集团军' : s.army; s.add({will:2,fame:-1}); return '你签了字。新的番号念起来很别扭，老兵们私下还是报旧番号。'; } },
        { t:'退役，回地方', r:s => { s.setCareer('流民',0); s.add({will:3,wealth:-1}); return '你脱了军装。走出营门的时候，有人在身后把军旗叠好，一声不响。'; } },
        { t:'替旧番号讨个说法', roles:['soldier'], r:s => { s.add({fame:2,will:3}); if (s.chance(0.35)) { s.add({vit:-4,fame:-2}); return '你去递了状子。三天后有人来找你谈话，谈完你就被送去北方「休养」。'; } return '你递了状子，没人回。第二年，那块新牌子也旧了。'; } }
      ]
    },
{
      id:'chain_ursus_coup', w:8, once:true, pri:1, month:3, must:1102, before:['Y1104'],
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.year===1102 && s.age>=20 && s.fired.has('ursus_capital_falls') &&
                (s.place==='圣骏堡' || ['中央集团军','第五集团军','第三集团军'].includes(s.army)),
      text:s => '三月，城里的旗子已经换过一轮。沃尔金娜公爵的卫戍没有拦，皇女的车驾从宫里出来，沿街的人跪了一半。命令还没下来，城里已经分成三边：中央军、叛军、看风向的。',
      choices:[
        { t:'跟着中央军，守皇宫', roles:['soldier'], r:s => { s.add({fame:3,will:3,vit:-2}); s.flag('coup_loyal'); s.startCampaign('capital_coup'); if (s.chance(0.4)) { s.add({vit:-6}); return '你们守到第二天中午。援军没来，来的是劝降的人。'; } return '你们守住了皇宫。三天后，命令换了个签发的名字。'; } },
        { t:'跟着叛军，走进广场', roles:['soldier'], r:s => { s.add({fame:4,will:2}); s.flag('coup_rebel'); s.startCampaign('capital_coup'); if (s.chance(0.35)) { s.add({vit:-5}); return '你走在队伍里，前面的人被打倒了，后面的人接着走。'; } return '你站在广场上，听见有人念一份名单。名单上没有你。'; } },
        { t:'按兵不动，等命令', r:s => { s.add({know:3,fars:2,fame:-2}); return '你把营门关了一整天。晚上，两边都派人来问你的意思。你说：等命令。'; } }
      ]
    },
{
      id:'soldier_zerograd', w:9, once:true, pri:1, month:1,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.year===1102 && s.age>=18 && atPlace(['泽尔格勒', '圣骏堡', '新城', '布列斯克'])(s),
      text:s => '一月二十日，你们连奉命进入泽尔格勒。命令写得很干净：维持秩序，协助清点。进城的时候，街上几乎没有人抬头看你们。',
      choices:[
        { t:'跟着连队进城', roles:['soldier'], r:s => { s.place='泽尔格勒'; s.startCampaign('zerograd'); s.add({will:2}); return '你们进了城。城门在身后关上，声音很轻。'; }},
        { t:'申请留守城外', r:s => { s.add({fars:2,know:1}); return '你留在城外的接驳区。里面的消息，你只从送伤员的车夫嘴里听到。'; } },
        { t:'申请调离，去别的驻地', r:s => { s.place='乡下'; s.add({know:2,fame:-1}); return '调令批下来了。你被派去一个没什么事的地方，也就没赶上那几天。'; } , when:s => s.place!=='乡下' },
        { t:'趁进城前脱队', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:2}); return '你在夜里走了。后来的事，你在别处听说的。'; } }
      ]
    },
{
      id:'army_sixth_after_bloodpeak', w:6, once:true, army:['第六集团军'],
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.army==='第六集团军' && inYears(1074, 1078)(s) && s.age>=18,
      text:s => '第一师团从血峰撤下来的时候，还能站着的不到三成。番号还挂着，人已经补不齐了。上面派来的人只说了一句：将军的事，不许再提。',
      choices:[
        { t:'把剩下的人拢起来', r:s => { s.add({will:3,fame:2,vit:-1}); return '你把还认得的名字一个个点过。点到后来，只剩下编号。'; } },
        { t:'打听将军的下落', r:s => { s.add({know:2,fars:3}); s.flag('heard_khagan'); return '有人低声说：他往北去了。说完就不肯再开口。'; } },
        { t:'申请调走', r:s => { s.add({fars:2,wealth:-1}); return '调令下来了。你走的那天，营里没几个人来送。'; } }
      ]
    },
{
      id:'army_zerograd_1102', w:6, once:true, army:['第一集团军','第四集团军'],
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.place==='泽尔格勒' && s.year===1102 && s.month===1 && s.age>=18,
      text:s => '泽尔格勒的封锁线拉到了城外。第四集团军的战争术师站在队列后面，第一集团军的人在前面设卡。上面说要清一遍，具体清什么，没人讲。',
      choices:[
        { t:'照命令设卡', r:s => { s.add({will:2,fame:1}); return '你们把卡设好。过路的人排成一条长队，一个个被翻过。'; } },
        { t:'放走看着不像的', r:s => { s.add({fars:3,will:1,fame:-1}); return '你放过去几个。后面的人没说话，只是把你的编号记了下来。'; } },
        { t:'去问术师要做什么', r:s => { s.add({know:3,will:-1}); return '术师看了你一眼，说：你不需要知道。'; } }
      ]
    },
{
      id:'army_zamoles_1102', w:7, once:true, army:['中央集团军'],
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.year===1102 && s.month>=1 && s.month<=3 && s.age>=18,
      text:s => '命令是护送。车队往扎莫列斯去，那里有编制还完整的第九师团。一路上没人说目的地叫什么，只说要快。',
      choices:[
        { t:'跟着车队走到底', r:s => { s.add({vit:-2,will:3,fame:2}); return '到了扎莫列斯，城门关上。你们被安排在城墙上，等着下一道命令。'; } },
        { t:'问一句我们在护谁', r:s => { s.add({know:2,fars:2,will:-2}); return '没人回答。问的人被调去了最前面的车。'; } },
        { t:'趁夜脱队', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.flag('deserter'); s.add({fars:3,will:2}); return '你在半路下了车。车队继续往前，没有停。'; } }
      ]
    },
{
      id:'army_second_noble', w:6, once:true, army:['第二集团军'],
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.army==='第二集团军' && inYears(1098, 1102)(s) && s.age>=18,
      text:s => '营里的军官多半有姓。作战会议上，他们先谈家里的地，再谈前线的事。轮到你说话时，屋里安静了一下。',
      choices:[
        { t:'只说该说的', r:s => { s.add({will:2,know:1}); return '你把话说完。没人接，也没人反驳。'; } },
        { t:'顶回去', r:s => { s.add({fame:2,will:2,vit:-2}); return '你说完，一个年轻军官笑了一声。散会后，有人在你背后推了一把。'; } },
        { t:'去结交他们', r:s => { s.add({fame:1,wealth:-2,know:2}); return '你请了几次酒。他们记住了你的名字，也记住了你出得起酒钱。'; } }
      ]
    },
{
      id:'army_seventh_border', w:6, once:true, army:['第七集团军'],
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.army==='第七集团军' && inYears(1097, 1102)(s) && s.age>=18 && atPlace(['乌卡边境','乡下','无名小镇','无名村庄','苔原'])(s),
      text:s => '第七集团军守的这一段，对面不是军队，是整合运动。打法是新的：他们不列阵，白天散在村子里，夜里聚起来。',
      choices:[
        { t:'按老办法清村', r:s => { s.add({vit:-2,fame:2,will:-2}); return '你们清了三座村子。清完之后，那一带再没人给你们指路。'; } },
        { t:'试着抓活的', r:s => { s.add({know:3,will:2,fars:2}); return '你们抓了两个。审了三天，一个人只说他原来在军需处管账。'; } },
        { t:'只守不出去', r:s => { s.add({will:1,fame:-1}); return '你们守着线。对面也不来碰，就这么耗着。'; } }
      ]
    },
{
      id:'ursus_purity', w:7, once:true,
      cond:s => s.country==='乌萨斯' && s.infected && s.year<=1102 && s.age>=18 && careerIn(['军人','术师'])(s),
      text:s => '部队做了一次例行筛查。名单贴在连部门口，你的名字在最后一页，后面画了个圈。',
      choices:[
        { t:'连夜走', r:s => { s.exile(); s.add({will:3,fame:-2,wealth:-2}); s.leaveCareer(); s.setCareer('流民',0); s.flag('deserter'); return '你把军装脱下来叠好，放在床板上，然后走了。哨兵看见了你，但没喊。'; } },
        { t:'去找长官', r:s => { s.add({will:1}); if (s.chance(0.4)) { s.add({vit:-6,wealth:-2}); s.setCareer('流民',0); return '他听完，写了一张条子。你被除名，送去了矿上的劳役队。'; } s.setCareer('流民',0); return '他叹了口气，把名单压了三天。三天后名单还是交上去了，但他替你改成了「退伍」。'; } },
        { t:'主动交还装备', r:s => { s.setCareer('流民',0); s.add({will:3,wealth:-2,fame:1}); return '你把械交到军械库，签了字。走出营门的时候，没人看你一眼。'; } }
      ]
    },
{
      id:'ursus_army_fourth', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && inYears(1095, 1096)(s) && s.age>=20,
      text:s => '第四集团军把你们连临时借调过去维持矿区秩序。那地方离你的驻地很远，坐了三天的车。矿上的人已经三个月没领到工钱，也没领到药。',
      choices:[
        { t:'把门口守住，不许进出', r:s => { s.add({fame:2,will:-3,wealth:1}); return '你守了两个月。墙上多了很多刻痕，没人去数。'; } },
        { t:'睁一只眼，让运药的车进去', r:s => { s.add({will:4,fame:-2}); if (s.chance(0.35)) { s.add({vit:-5}); return '车被查了，你挨了一顿。药还是进去了，分到了谁手上不知道。'; } return '车进去了。矿上的人后来见了你会点头。'; } },
        { t:'跟着矿上的人一起闹', r:s => { s.leaveCareer(); s.setCareer('矿工',0); s.flag('mutiny'); s.add({fame:4,will:4,fars:2}); return '你把军装脱了。第四集团军后来把这件事叫「哗变」；你没有去找整合运动，只留在矿上。'; } }
      ]
    },
{
      id:'army_civil_fire', w:6, once:true,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && inYears(1077, 1080)(s) && s.age>=18,
      text:s => '大叛乱之后，军队开始清洗。有人来查你当年在哪个番号，问得很细。你的名字在名单的第四页，理由是「曾与叛军同处一地」。',
      choices:[
        { t:'照实说', r:s => { s.add({will:3,fame:1}); if (s.chance(0.3)) { s.add({vit:-4}); return '你说的和记录对不上。他们让你在禁闭室里待了半个月，最后放了出来。'; } return '你说完了。记录的人合上册子，说：可以了。'; } },
        { t:'把责任都揽到自己身上', r:s => { s.add({will:5,fame:-3}); if (s.chance(0.4)) { s.setCareer('流民',0); s.flag('purged'); return '你被除名，送去矿上。你带过的人，一个都没被牵连。'; } return '他们没信。但也没再往下查。'; } },
        { t:'连夜离开乌萨斯', r:s => { s.exile(); s.leaveCareer(); s.setCareer('流民',0); s.flag('deserter'); s.add({will:3,fars:2,fame:-2}); return '你过了边境。第六集团军的名册上，你的那一行被划掉了。'; } }
      ]
    },
{
      id:'chain_ursus_commander', w:7, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.careerTier>=3 && s.age>=28 && s.year<=1102,
      text:s => '军务处把你叫去，桌上摊着一张番号表。有人要退，有人要被换掉。他们问你：哪一个你带得动。',
      choices:[
        { t:'要一个满编的', r:s => { s.add({fame:5,wealth:3,will:3}); s.flag('army_command'); return '你拿到了一个满编集团军。番号写在纸上，纸很轻。第二天，任命状上写的是「集团军司令」。这个位置，帝国一共只有七个。'; } },
        { t:'要一个打残的', r:s => { s.add({fame:3,will:5,vit:-1}); s.flag('army_command'); return '你挑了一个打残的番号。军务处的人愣了一下，说：这个没人要。你说：我要。任命状上照样写着「集团军司令」。'; } },
        { t:'推了，说自己带不动', r:s => { s.add({will:2,know:2,fame:-1}); return '你推了。走出军务处，雪正在下。你想，这大概是你这辈子最清醒的一次。'; } }
      ]
    },
{
      id:'army_bloodpeak_1072', w:14, once:true, pri:3, month:9, must:1072,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.age>=18,
      text:s => '东边的消息一天比一天坏。军务处把你们连的番号从后备册子上划掉，写进了增援名单。',
      choices:[
        { t:'跟着增援上去', r:s => { s.add({will:2,fame:1}); s.startCampaign('bloodpeak'); return '你们上了车。车往东开，越开越冷。'; } },
        { t:'找理由留在后方', r:s => { s.add({fars:3,will:1,fame:-2}); return '你留在了后方。后来补进来的名单上，你的名字被划掉了。'; } },
        { t:'先给家里写一封信', r:s => { s.add({will:2,know:1}); return '你写了信，没有寄出去。信纸后来跟军装一起收进了箱子。'; } },
      ]
    },
{
      id:'army_rebellion_1074', w:12, once:true, pri:3, month:12, must:1074,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.age>=18,
      text:s => '1074 年冬，第六集团军占领格里高利省，处死省议会，随后向都城开拔。命令传到你们营：收拾行装，跟第六集团军走。',
      choices:[
        { t:'按命令随军开拔', r:s => { s.add({fame:2,will:2,vit:-1}); s.startCampaign('rebellion'); return '你们连夜出发。路上的雪很硬，没有人说话。'; } },
        { t:'把消息送给第五集团军', r:s => { s.add({fars:3,will:3,fame:-2}); s.flag('rebellion_report'); if (s.chance(0.3)) { s.add({vit:-5}); return '你绕小路把信送了出去。回营时，营门口已经换了岗。'; } return '信送到了。你不知道它最后落在谁手里。'; } },
        { t:'称病留在营地', r:s => { s.add({fars:2,will:1,fame:-1}); return '你留在了营地。前线的消息一天比一天乱。'; } }
      ]
    },
    
    {
      id:'army_rebellion_1077', w:12, once:true, pri:3, month:4, must:1077,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.age>=18,
      text:s => '大叛乱平定后的第一年，清算名单换过几茬。城里封了路，军务处那边也不让人靠近。',
      choices:[
        { t:'按命令进城', r:s => { s.add({will:2,fame:1,vit:-1}); return '你进了城。街上的人看见你们，都把门关上了。'; } },
        { t:'称病留下', r:s => { s.add({fars:3,will:2,fame:-2}); return '你称病留在了营里。城里的消息，你是从运粮的人嘴里听说的。'; } },
        { t:'去找家里人，先把他们送走', r:s => { s.add({will:3,fars:2,wealth:-2}); return '你把家里人送出了城。回来的时候，营门口换了岗。'; } },
      ]
    },
{
      id:'ursus_army_third', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.army==='第三集团军' && s.age>=20,
      text:s => '第三集团军的人一年有半年在边境。这次的任务是围一个山谷——地图上没名字，通报里叫「污染源」。',
      choices:[
        { t:'按命令推进', r:s => { s.add({fame:3,will:-2,vit:-2}); s.flag('purged'); return '山谷清干净了。你记住的是雪地上那些没被带走的鞋。'; } },
        { t:'放走一部分', r:s => { s.add({will:4,fame:-3}); if (s.chance(0.3)) { s.add({vit:-5}); return '你放走的人里有内卫的线人。你被审了三天，最后靠老上级保下来。'; } return '你在雪地里留了一条没人走的道。没人查。'; } },
        { t:'把报告写得含糊一点', r:s => { s.add({know:3,will:1}); return '你写「未发现明确目标」。上头批回来一句：下不为例。'; } }
      ]
    },
{
      id:'ursus_border_patrol', w:7, once:true,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.year<=1102 && s.age>=18,
      text:s => '巡逻队在雪线上发现了一串脚印，通向萨米那边。按条例，越境者一律扣下；可脚印只有一双，走得很慢。',
      choices:[
        { t:'追上去，按条例办', r:s => { s.add({fame:2,will:2,wealth:1}); return '是个老人，怀里抱着一只死了的驮兽幼崽。你们把他押回去了，一路上他一句话也没说。'; } },
        { t:'把脚印踩乱', r:s => { s.add({will:4,fame:-2}); if (s.chance(0.3)) { s.add({fame:-3}); return '你踩乱了脚印。这件事后来被报了上去，你在检讨里写「风雪过大」。'; } return '你把脚印踩乱，回队里报告说没有发现。'; } },
        { t:'跟过去看看', r:s => { s.add({know:3,will:2}); if (s.chance(0.35)) { s.add({vit:-6}); return '你在雪线上走了半天，什么也没找到，回来时冻伤了两个脚趾。'; } return '脚印的尽头是一个空营地，火堆还是温的。'; } }
      ]
    }
];


                                                  




/* 乌萨斯事件：内卫——皇帝留下的刀。少用「人」的写法：编号、指令、校准、处理、记录。 */
const URSUS_EVENTS_BLADE             = [
{
      id:'ursus_emperor_blade', settlement:['town', 'wild'], w:4, once:true,
      cond:s => s.country==='乌萨斯' && s.year>=1095 && s.age>=16 && (s.stats.vit>=66 || s.stats.arts>=70 || s.infection>=55),
      text:s => '村口那户人家被围了三天。第四天来了一队人，穿黑衣，脸上扣着面具——内卫。他们不喊话，也不听解释，只处理「高危」。其中一个抬头看了你一眼：那不是看人，是在核对名单上有没有你。',
      choices:[
        { t:'退到看不见的地方', r:s => { s.add({will:2,fame:-1}); return '你退到坡后。声音停了以后，那户人家的门还锁着。'; } },
        { t:'趁没人注意，把孩子带走', r:s => { s.add({will:4,fame:2}); if (s.chance(0.3)) { s.add({vit:-8}); s.flag('hunted'); return '你抱走了孩子。此后三年，你总觉得有一道没有表情的视线落在背后。'; } return '孩子在你家地窖里躲了两个月，后来被送去了南边。'; } },
        { t:'去告诉他们人在哪', r:s => { s.add({wealth:2,fame:-5,will:-2}); return '你说完，为首的黑衣人点了下头。当天下午，村子安静得能听见雪落。'; } }
      ]
    },
{
      id:'blade_select', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.stats.will>=78 && s.stats.vit>=62 && s.age>=20 && s.year<=1098,
      text:s => '来的人不穿军装，也没有军衔。档案被翻到最后一页，有人用指节敲了敲桌面。院子里站了一个下午。天黑时，其中一把「刀」开口：从今天起，你没有名字，只有编号。',
      choices:[
        { t:'跟着走', r:s => { s.flag('blade_candidate'); s.add({will:2}); return '你在册子上按了手印。按完，那人把档案抽走，换了一张空白纸。'; } },
        { t:'问一句：要去做什么', r:s => { s.add({know:2,will:2}); if (s.chance(0.5)) { s.flag('blade_candidate'); return '回答只有三个字：清干净。你去了。'; } s.add({fame:-3}); return '他们合上册子走了。第二天，你的档案被退回原部队。'; } },
        { t:'拒绝', r:s => { s.add({will:3,fame:-2}); s.flag('blade_refused'); return '你说不去。没有人劝，也没有人为难你。之后你的调令总往最远的地方走。'; } }
      ]
    },
{
      id:'blade_duty', w:9, once:true, pri:1,
      cond:s => s.career==='内卫' && inYears(1096, 1103)(s) && s.age>=20,
      text:s => '第一次任务是十一个名字。没有原因，没有期限，只有一句：不留记录。带队的刀走在前面，脚步很轻，像在数什么。',
      choices:[
        { t:'按名单走完', r:s => { s.flag('blade_blood'); s.add({will:-4,fame:0,vit:1}); return '你按顺序走完。回来时，编号还在，名字不在了。'; } },
        { t:'从名单上划掉一个', r:s => { s.flag('blade_mercy'); s.add({will:3,fame:-1}); if (s.chance(0.35)) { s.add({vit:-6,fame:-4}); return '你划掉了一个。三个月后，复核的刀来问了你三个问题。'; } return '你划掉了一个。没有人问。那一行空了很久。'; } },
        { t:'把名单烧了，报「目标转移」', r:s => { s.flag('blade_lie'); s.add({will:4,fars:3}); if (s.chance(0.3)) { s.die('被内卫内部处决'); return '谎没有圆住。处理你的刀比你更懂什么叫干净。'; } return '名单烧了。报告写「目标已转移」。复核的人看了你很久，没有追问。'; } }
      ]
    },
{
      id:'blade_trial', w:9, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.has('blade_candidate') && s.career==='军人' && s.age>=20 &&
                (s.year < 1102 || (s.year === 1102 && s.month <= 11)),
      text:s => '旧设施在地下。台上的人被拆开又装回去；能站起来的，就换一张空白档案。轮到你的时候，没有人问你要不要。器械的声音先响起来。',
      choices:[
        { t:'自己走上去', r:s => {
            let hurt = false;
            if (s.chance(0.35)) {
              s.die('死在转化实验的手术台上');
              if (!s.alive) return '骨骼先响了一轮。然后你什么都听不见了。';
              hurt = true;
            }
            s.leaveCareer(); s.setCareer('内卫', 0); s.army = '';
            s.add({ vit: 3, will: 3, fame: -2 });
            return hurt ? '你活下来了，但身体已经不像原来那样听话。他们还是给了你编号。' : '你从台上下来，走路的节律被重新校准过。他们开始叫你「三号」。';
          } },
        { t:'问一句：失败的人去哪了', r:s => {
            s.add({ know: 2, will: 2 });
            if (s.chance(0.4)) { s.flag('blade_refused'); s.add({ fame: -3 }); return '问完，他们把你的档案从名单上抽走。你被调去守仓库。'; }
            let hurt2 = false;
            if (s.chance(0.35)) {
              s.die('死在转化实验的手术台上');
              if (!s.alive) return '没有回答。器械照常响。';
              hurt2 = true;
            }
            s.leaveCareer(); s.setCareer('内卫', 0); s.army = '';
            s.add({ vit: 3, will: 3, fame: -2 });
            return hurt2 ? '他们没有回答，器械也没有停。你活了下来，拿到了编号，也落下了病根。' : '他们没回答，也没有停。你活下来，从此不再问这种问题。';
          } },
        { t:'临阵反悔，翻下台去', r:s => {
            s.flag('blade_refused');
            s.add({ vit: -3, fame: -4, will: 3 });
            if (s.chance(0.3)) { s.flag('wanted'); return '你翻下台，跑出去了。门口的刀没有追，只在册子上写了一个记号。'; }
            return '你跑出去了。没有人追。他们在名单上划掉了你，像划掉一个没到货的编号。';
          } }
      ]
    },
{
      id:'blade_1102', w:14, once:true, pri:3,
      cond:s => s.country==='乌萨斯' && s.year===1102 && ((s.career==='内卫' && s.month>=2) || (s.career==='军人' && s.month===2 && (s.place==='圣骏堡' || s.has('guard')))),
      text:s => s.career==='内卫'
        ? '指令到了：回圣骏堡，守皇宫。传令的人念完就收起纸，自己也在收拾东西。城里在换主人；刀不需要知道换的是谁。'
        : '命令到了：回圣骏堡，守皇宫。传令的人念完就收起纸，自己也在收拾东西。城里在换主人，当兵的只知道该站在哪。',
      choices:[
        { t:'回圣骏堡', r:s => { s.place='圣骏堡'; s.startCampaign('blade_camp'); s.add({will:2}); return '你回了城。岗哨换了面孔，宫墙没有换。'; } , when:s => s.place!=='圣骏堡' },
        { t:'进宫，守在阶前', r:s => { s.startCampaign('blade_camp'); s.add({will:2}); return '你进了宫。阶前已经站满了人。'; } , when:s => s.place==='圣骏堡' },
        { t:'说自己在外面有任务', r:s => { s.add({fars:2,will:1}); return '你说有任务。传令的人看了你一眼，把纸收回去，没再问。'; } }
      ]
    },
{
      id:'blade_patrol', w:8, once:false,
      cond:s => s.country==='乌萨斯' && s.place==='圣骏堡' && s.career==='内卫' && s.age>=18,
      text:s => '巡夜。宫墙下有人跪着，双手托着一个布包，说要呈给陛下。布包是热的。面甲里只有你自己的呼吸声。',
      cities:['圣骏堡'],
      choices:[
        { t:'打开看', r:s => { s.add({know:3,will:2}); s.expose(6); if (s.risk(0.2)) { s.add({vit:-4}); return '布里是一块还在发热的源石。你封好铅盒；手没有抖。'; } return '是一块还在发热的源石。你把它封进铅盒，编了号。'; } },
        { t:'连人带物押走', r:s => { s.add({will:3,fame:2}); return '你把人押进值房。他一路没喊，只问：陛下还好吗。你没有回答。'; } },
        { t:'照规矩退回', r:s => { s.add({fars:2,will:1}); return '你说：明日再来。他跪了一会儿，起身走了。'; } }
      ]
    },
{
      id:'blade_hunt', w:7, once:true,
      cond:s => s.country==='乌萨斯' && s.career==='内卫' && inYears(1094, 1103)(s) && s.age>=20,
      text:s => '目标：一名失控术师。评级：高危。已烧掉半条街。命令：处理，不留消息。街上的人往两边退，像水让开一块铁。',
      choices:[
        { t:'按命令处理', r:s => { s.add({vit:-3,will:4,fame:1}); if (s.risk(0.3)) { s.die('死在高危单位的火里'); return '你找到了他。火比预估的旺。'; } return '你处理完，按规程把现场也烧干净。报告只有两行。'; } },
        { t:'先疏散周边', r:s => { s.add({fame:3,will:2}); return '你先把人清走，再动手。上面记了一笔：延误。'; } },
        { t:'放他走', r:s => { s.flag('blade_mercy'); s.add({will:-2,fars:3}); return '你放走了他。报告写的是：目标自焚，尸骨无存。'; } }
      ]
    },
{
      id:'blade_shadow', w:7, once:false,
      cond:s => s.country==='乌萨斯' && s.career==='内卫' && s.age>=18,
      text:s => '面甲里出现一段不属于你的声音。它报出你的编号，报出你处理过的人，报出你睡前会想起的一小块地方。你按住手——不是害怕，是校准。',
      choices:[
        { t:'咬住舌头，撑住', r:s => { s.add({will:3,vit:-2}); return '你把自己压回去。嘴里有血。声音退到面甲后面，像一段没删干净的旧记录。'; } },
        { t:'跟它说话', r:s => { s.add({know:3,will:-3}); return '你回答了它。它安静了一会儿，然后换了一种说法。你知道它还会回来。'; } },
        { t:'去找同僚，把事说出去', r:s => { s.add({will:2,fame:-1,fars:2}); return '同僚听完，把面甲转向别处。你注意到他的手指也在敲同一种节奏。'; } }
      ]
    },
{ id:'blade_ledger', w:5, once:false, cond:s => s.country==='乌萨斯' && s.career==='内卫' && s.age>=18,
      text:s => '值房的册子没有名字，只有编号和处理记录。今天轮到你往上写。笔尖落在纸上，声音很轻。',
      choices:[
        { t:'照实写', r:s => { s.add({will:2,know:2}); return '你照实写完。合上册子，手停在封皮上。'; } },
        { t:'少写两笔', r:s => { s.add({will:-2,fars:2}); s.flag('blade_omitted'); return '你省掉一行。册子不会说话，但会记住。'; } },
        { t:'把册子翻回去看', r:s => { s.add({know:3,will:-1}); return '你往前翻。有些编号被划掉了，划得很平。'; } }
      ] },
{ id:'blade_drill', w:5, once:false, cond:s => s.country==='乌萨斯' && s.career==='内卫' && s.age>=18,
      text:s => '操练场只有两把刀。对面那把和你一样，不说话，不列军衔。指令：打到一方倒下。',
      choices:[
        { t:'认真打', r:s => { s.add({vit:2,will:2}); if (s.risk(0.15)) { s.add({vit:-3}); return '你赢了，外壳上多了一道痕。'; } return '你赢了。对方站起来，点了下头——和你的动作一模一样。'; } },
        { t:'留手', r:s => { s.add({fars:2,will:1}); return '你留了手。对方也留了。你们互相看了一眼，像在照镜子。'; } },
        { t:'先问为什么', r:s => { s.add({know:2,fars:1}); return '回答只有一句：总有一天要打真的。'; } }
      ] },
{ id:'blade_watch', w:5, once:false, cities:['圣骏堡'], cond:s => s.country==='乌萨斯' && s.career==='内卫' && s.age>=18,
      text:s => '宫门外站了一整夜。天亮时换班的刀来了，说：昨夜进去三个，出来两个。',
      choices:[
        { t:'照规矩不问', r:s => { s.add({will:2,fars:1}); return '你没有问。'; } },
        { t:'去查出入记录', r:s => { s.add({know:3,will:1}); if (s.risk(0.15)) { s.flag('blade_suspect'); return '记录齐全：进去三个，签字也是三个。你把这件事记在编号后面。'; } return '记录齐全：三个人都有签字。你把它记在编号后面。'; } },
        { t:'和换班的人换一句话', r:s => { s.add({fars:2,fame:1}); return '他想了想，说：别问。面甲下面，他的声音也很平。'; } }
      ] },
{
    id:'blade_aftermath', w:6, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && s.career==='内卫' && inYears(1100, 1103)(s) && s.age>=18 && (s.has('blade_mercy') || s.has('blade_suspect') || s.has('blade_omitted')),
    text:s => s.has('blade_mercy')
      ? '夜里有人敲窗。是那个被从名单上划掉的人。他说有人要动你，名单上有你的编号。'
      : '册子上的事被翻出来。来问话的人不看你，只念纸上的行。念到你的编号时，停了一下。',
    choices:[
      { t:'听他说完', r:s => { s.add({fars:3,know:2}); s.flag('blade_warned'); return '他说完就走。你坐到天亮，把该带的东西收进包里——其实没有多少。'; } },
      { t:'照规矩上报', r:s => { s.add({will:3,fame:1}); return '你写了报告。交上去的时候，手很稳。'; } },
      { t:'什么也不做', r:s => { s.add({will:2,vit:-2}); return '你没有动。冬天很长。你不再需要睡眠，但夜里还是醒着。'; } }
    ]
  },
{
    id:'blade_debts', w:6, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && s.career==='内卫' && inYears(1101, 1103)(s) && s.age>=18 && (s.has('blade_blood') || s.has('blade_lie') || s.has('blade_refused') || s.has('blade_warned')),
    text:s => s.has('blade_warned')
      ? '那句警告应验了一半。有人在查那夜值房的记录。'
      : s.has('blade_refused')
        ? '你推掉的事，后来由别的刀做了。做得比你干净。'
        : s.has('blade_lie')
          ? '你说过的话，现在需要第二句来圆。'
          : '处理过的事多了。你不再洗手——不是洗不干净，是没有那个必要。',
    choices:[
      { t:'去把记录改了', r:s => { s.add({know:3,fars:2,will:-2}); if (s.risk(0.3)) { s.flag('blade_caught'); s.add({fame:-4,wealth:-4}); return '你改了。第二天，册子被收走，换了一本新的。'; } return '你改了。那本册子后来没人再提。'; } },
      { t:'照旧值夜', r:s => { s.add({will:3,vit:-1}); return '你照旧值夜。冬天很长，刀在等指令。'; } },
      { t:'把编号牌放回值房', r:s => { s.add({will:3,know:1,fars:1}); return '你把编号牌放在值房桌上。第二天它还在原处——刀没有「不干了」这一说，只能被收走，或者被用坏。'; } }
    ]
  },
{
      id:'blade_chernobog', w:16, once:true, pri:4, month:12, must:1096,
      cond:s => s.country==='乌萨斯' && s.career==='内卫' && s.year===1096 && s.age>=18,
      text:s => '十二月，南边传来消息：一座城市的天没亮。命令只有一行：保住档案，别让任何一页落到整合运动手里。',
      choices:[
        { t:'进城，先找档案库', r:s => { s.place='切尔诺伯格'; s.flag('blade_chernobog'); s.add({know:3,will:2}); if (s.risk(0.3)) { s.add({vit:-6}); return '档案库烧了一半。你把剩下的塞进箱子，箱子很沉。'; } return '档案库还没有被翻过。你把关键几页抽出来，剩下的按规程烧了。'; } },
        { t:'守住动力区，等人来', r:s => { s.place='切尔诺伯格'; s.flag('blade_chernobog_hold'); s.add({fame:3,will:4,vit:-3}); if (s.risk(0.35)) { s.die('死在切尔诺伯格的动力区'); return '动力区的灯一盏盏灭下去。你没有退。'; } return '你守到第三天。来的是清场队，不是敌人。'; } },
        { t:'绕开主路，先把编号名册送出去', r:s => { s.place='乡下'; s.flag('blade_chernobog_list'); s.add({fars:4,will:2}); return '你没有进城。名册送到了城外的临时安置点，薄薄几页，比一座城重。'; } }
      ]
    },
{
      id:'blade_talulah', w:9, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.career==='内卫' && inYears(1096, 1098)(s) && s.age>=20,
      text:s => '任务：一个红龙。地点在移动城市的旧工业区，目标身边有人，也有雾。命令写着「活口优先」，后面又补了一句：「若不可控，处理」。',
      choices:[
        { t:'按命令推进，先清外围', r:s => { s.flag('blade_talulah'); s.add({fame:3,will:3}); if (s.risk(0.4)) { s.add({vit:-8}); return '外围清完了。雾里那个影子比报告里高。你没有追进去。'; } return '你推进到旧厂房。目标已经不在那里，只留下一段烧焦的墙。'; } },
        { t:'不追她，先把名单上的人带走', r:s => { s.add({know:3,will:2,fame:-1}); return '你带走了三个名字。塔露拉的消息后来从别的渠道传回来。'; } },
        { t:'放走一个替她带路的人', r:s => { s.flag('blade_talulah_mercy'); s.add({fars:3,will:2}); if (s.risk(0.35)) { s.add({fame:-4,vit:-4}); return '那个人回头看了你一眼。几天后，复核的刀找上门。'; } return '那个人走进雾里。你没有上报。'; } }
      ]
    },
{
      id:'blade_patriot', w:9, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.career==='内卫' && inYears(1097, 1098)(s) && s.age>=20,
      text:s => '目标是一个温迪戈，整合运动的指挥官。前线报告说他一个人挡住了一条街。给你的命令是：不必带回尸体，只要确认他停下。',
      choices:[
        { t:'调重弩，按死角推', r:s => { s.flag('blade_patriot'); s.add({fame:4,will:3,vit:-3}); if (s.risk(0.45)) { s.die('死在爱国者的长兵器下'); return '你们推到最后一道街口。他还在那里。'; } return '他停下来了。你们没有靠近去确认。'; } },
        { t:'让普通连队先上，自己观察', roles:['soldier'], r:s => { s.add({know:2,fars:3,fame:-2}); return '连队上去了。你记下了他每一次抬手。后来那些记录被收走。'; } },
        { t:'违令，先撤走还活着的人', r:s => { s.flag('blade_patriot_mercy'); s.add({will:4,fame:-3}); if (s.risk(0.3)) { s.add({vit:-6,fame:-4}); return '你撤走了一半人。回头时，那条街已经平了。'; } return '你撤走了还活着的人。报告上写：目标未确认。'; } }
      ]
    },
{
      id:'blade_rebel_legion', w:9, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.career==='内卫' && s.year===1102 && s.month>=2 && s.age>=20,
      text:s => '命令短得像一张旧纸：有一支不肯换番号的军团正在向首都靠拢，处理掉。你认得那个番号——它曾经也是帝国的。',
      choices:[
        { t:'按命令截住他们', r:s => { s.flag('blade_rebel'); s.add({fame:4,will:3,vit:-4}); if (s.risk(0.35)) { s.die('死在旧军团的阵地前'); return '对面先开了火。你倒下时，看见他们的旗还是旧的。'; } return '你截住了他们。番号被从册子上划掉，没有人再提。'; } },
        { t:'先劝降，再动手', r:s => { s.add({know:3,fars:2,will:2}); if (s.risk(0.25)) { s.die('死在旧军团的阵前'); return '你走到半路，对面有人先动了手。'; } s.flag('blade_rebel_talk'); return '有一半人放下了武器。另一半人没有。'; } },
        { t:'把命令压下去，晚两天再报', r:s => { s.flag('blade_rebel_delay'); s.add({will:-2,fars:3}); if (s.risk(0.3)) { s.add({fame:-5}); return '晚两天改变不了什么。复核的人记住了你的编号。'; } return '晚两天，那支军团已经不在了。'; } }
      ]
    },
{
      id:'blade_collapsal', w:8, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.career==='内卫' && inYears(1099, 1103)(s) && s.age>=20,
      text:s => '北方的观测点失联了三天。最后传回来的画面里，雪在往天上落。你的命令是：去看一眼，确认那不是天灾。',
      choices:[
        { t:'一个人进去，按规程记录', r:s => { s.flag('blade_collapsal'); s.add({know:4,will:4,vit:-4}); if (s.risk(0.4)) { s.die('消失在北方的雪里'); return '你记录到第七分钟。第八分钟，记录也停了。'; } return '你出来了。报告只有一句：不是天灾。'; } },
        { t:'带一队人，把观测点烧掉', r:s => { s.add({fame:2,will:2,vit:-2}); if (s.risk(0.25)) { s.add({vit:-8}); return '火烧起来的时候，雪停了。你们没有回头。'; } s.flag('blade_collapsal_burn'); return '观测点烧了。地下的东西没有出来。'; } },
        { t:'在边界停下，不进去', r:s => { s.add({fars:3,will:-2}); return '你在边界站了一夜。第二天，雪把脚印盖住了。'; } }
      ]
    },
{
      id:'blade_after_empire', w:16, once:true, pri:4, month:4,
      cond:s => s.country==='乌萨斯' && s.career==='内卫' && inYears(1102, 1103)(s) && s.age>=20,
      text:s => '新乌萨斯的告示贴到了旧宫门外。旧编号还挂在册子上，册子已经没有人收了。你站在阶前，刀还在手里；这一次，没有命令。',
      choices:[
        { t:'走进雪原深处', r:s => { s.die('走进雪原深处，没有回来'); return '你把刀留在阶前，往北走。雪很快盖住了脚印。'; } },
        { t:'把刀留在阶前，去新军登记', r:s => { s.retireBlade(); s.setCareer('军人',0); s.flag('blade_new_ursus'); s.add({will:3,fame:1}); return '登记的人看了你的旧编号，又看了一眼你的脸。他收下了那把刀。'; } },
      ]
    }
  ];


                                                  




/* 乌萨斯事件：城市与地区（首都、边境、苔原、乡下、布列斯克、切尔诺伯格）（13 个事件） */
const URSUS_EVENTS_CITY             = [
{
      id:'ursus_reading_club', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && atPlace(['圣骏堡', '切尔诺伯格'])(s) && inYears(1096, 1102)(s) && s.age>=13 && s.age<=19,
      text:s => '学校后门每周三晚上有人聚。桌上摊着的不是课本，是抄本——讲的是这片地上不该讲的事。有人负责放哨，有人负责把纸吞下去。',
      choices:[
        { t:'去听一次', r:s => { s.add({know:3,will:2,fars:1}); s.flag('student_council'); return '你去了。听完之后，他们让你把自己的名字从纸上划掉——只留一个字。'; } },
        { t:'不去，这种事少沾', r:s => { s.add({will:1,fars:1}); return '你没去。后来有一晚查寝，你听见走廊尽头有人在跑。'; } },
        { t:'去告诉校长', r:s => { s.add({wealth:2,fame:-4,will:-1}); s.flag('informer'); return '校长收下了你的话，给了你一点糖。第二天，走廊上的桌椅被搬走了。'; } },
        { t:'把抄本借给隔壁班', r:s => { s.add({fame:2,will:1}); if (s.chance(0.2)) { s.flag('informer'); s.add({fame:-3}); return '隔壁班有人把抄本交上去了。后门锁了，你们这个冬天没有书读。'; } return '抄本传了出去。等到春天，几乎每个班都有一份。'; } }
      ]
    },
{
      id:'place_capital_students', cities:['圣骏堡'], settlement:['mobile'], w:6, once:true,
      cond:s => s.country==='乌萨斯' && s.place==='圣骏堡' && s.age>=15 && s.age<=32 && s.year<=1102 && !careerIn(['军人','内卫'])(s),
      text:s => '街口聚了一群学生，举着写满字的纸。有人在念，有人只是站着。纠察已经在街另一头集合。',
      choices:[
        { t:'跟着走一段', r:s => { s.add({will:3,fame:1}); if (s.chance(0.3)) { s.flag('registered'); s.add({fame:-3}); return '队伍被冲散了。你被记了名字，之后两年办事都不太顺。'; } return '你跟着走了三条街。到路口，大家自己散了。'; } },
        { t:'绕开', r:s => { s.add({know:1}); return '你绕了一条街。回头的时候，那边已经散了。'; } },
        { t:'给站着的学生送水', roles:['student'], r:s => { s.add({fame:2,will:1,wealth:-1}); return '你提了一桶水过去。有人接过去喝了，说了句什么，被风吹散了。'; } }
      ]
    },
{
      id:'place_border_checkpoint', cities:['乌卡边境'], settlement:['town','wild'], w:6, once:false,
      cond:s => s.country==='乌萨斯' && s.place==='乌卡边境' && s.age>=16,
      text:s => '关卡关了三天，车队从关卡一直排到看不见的地方。守关的人说手续不全，谁都知道是等一份钱。',
      choices:[
        { t:'塞钱过去', r:s => { if (s.stats.wealth>=2) { s.add({wealth:-2,fars:1}); return '钱递过去，杆子抬起来。你过去的时候，后面有人骂。'; } s.add({will:1}); return '你翻遍口袋，凑不出他要的数。'; } },
        { t:'绕小路', r:s => { s.add({fars:3,vit:-2}); if (s.chance(0.35)) { s.add({wealth:-3,fame:-2}); return '小路那头也有卡子。你被扣了一夜，货没了一半。'; } return '你绕了一夜，天亮时到了另一头。'; } },
        { t:'和守关的人聊，看能不能通融', r:s => { s.add({know:2,fame:1,will:1}); return '你陪他抽了两根烟，说了半小时。他把杆子抬起来了。'; } }
      ]
    },
{
      id:'place_tundra_herd', cities:['苔原'], settlement:['wild'], w:6, once:false, season:[2],
      cond:s => s.country==='乌萨斯' && s.age>=14,
      text:s => '牧人赶着驮兽群往南走，说今年风不对，雪要早来。他问你走不走。',
      choices:[
        { t:'跟着走一段', r:s => { s.add({vit:2,will:2,know:1}); return '你跟着走了两天。牧人教你看云，说这比看历书准。'; } },
        { t:'买他两头驮兽', r:s => { if (s.stats.wealth>=3) { s.add({wealth:-3,will:1}); return '你买了两头。牧人说，养不活别怪我。'; } s.add({will:1}); return '你数了数钱，还是算了。'; } },
        { t:'留下，看看雪到底早不早', r:s => { s.add({know:2}); if (s.chance(0.3)) { s.add({vit:-5,wealth:-2}); return '雪来得比牧人说的还早。你的棚子塌了一半。'; } return '雪没来。牧人走的时候没说什么。'; } }
      ]
    },
{
      id:'place_countryside_grain', cities:['乡下'], settlement:['town', 'wild'], w:6, once:false, season:[2],
      cond:s => s.country==='乌萨斯' && careerIn(['农人','牧民','流民','工人'])(s) && s.age>=14,
      text:s => '收粮的车停在村口，秤是官秤。管事的说今年的价就这个价，谁不交就是抗命。',
      choices:[
        { t:'照数交了', r:s => { s.add({will:1,wealth:-1}); return '你把该交的交了。剩下的够不够过冬，得看明年。'; } },
        { t:'藏一半起来', r:s => { s.add({fars:2,wealth:1}); if (s.chance(0.3)) { s.add({wealth:-3,vit:-3}); return '他们搜了出来。粮拉走了，你也被带走问了半天。'; } return '你把一半埋在了后院。管事的人称完就走了。'; } },
        { t:'帮邻居一起藏', roles:['civilian','student','noble','infected','retired'], r:s => { s.add({fame:3,will:2,wealth:-1}); if (s.chance(0.2)) { s.flag('wanted'); return '村里有人去报了。名单上记了四户，你也在里面。'; } return '你们几家把粮食匀了匀。那个冬天没人饿死。'; } }
      ]
    },
{
      id:'place_bresk_parade', cities:['布列斯克'], w:5, once:true, settlement:['town'],
      cond:s => s.country==='乌萨斯' && s.age>=16,
      text:s => '女大公出巡。街两边站满了人，前排的人被要求把手举起来——不是欢呼，是让后面看见袖口是干净的。',
      choices:[
        { t:'跟着举手', r:s => { s.add({fame:1,will:1}); return '你举了。车过去得很快，你只看见一个侧脸。'; } },
        { t:'低头站着', r:s => { s.add({will:2}); return '你低着头。旁边的人低声说：抬头，不抬头要记名字。'; } },
        { t:'挤到前排去看', r:s => { s.add({fars:1,fame:2}); if (s.chance(0.25)) { s.add({vit:-3,fame:-1}); return '你被卫兵推了回来，摔在石阶上。有人把你拉起来，什么也没说。'; } return '你挤到了前排。女大公看了这边一眼，很快就移开了。'; } }
      ]
    },
{
      id:'chernobog_aftermath', w:9, once:true, pri:1, after:['E:chernobog_1096'],
      cond:s => s.country==='乌萨斯' && s.place==='切尔诺伯格' && s.year>=1097 && s.age>=14,
      text:s => '城没了。焦黑的楼架还在，天灾留下的源石结在墙上，风一吹就是一层灰。官方说这里不适合居住，可还是有人回来。',
      choices:[
        { t:'搬去新城', r:s => { s.place='新城'; s.add({will:2,wealth:-1}); return '你搬到了新城。这里的楼是新的，人是旧的，很多人你都认得。'; } , when:s => s.place!=='新城' },
        { t:'留下来，在废墟里过', r:s => { s.add({vit:-2,will:3}); s.expose(8); return '你留下来了。白天翻东西，晚上生火。这里没有官府，也没有人管你叫什么。'; } },
        { t:'往南走，去别的地方', r:s => { s.exile(); s.add({will:3,wealth:-2}); return '你往南走了。走出很远还能看见那根黑柱。'; } }
      ]
    },
{
      id:'ursus_1096_call', w:8, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.year===1096 && s.age>=14 && s.place!=='切尔诺伯格' && s.month<=11,
      text:s => '切尔诺伯格的工头来招人，说要修动力区，工钱比别处高一半。走的人不少，回来的信很少。',
      choices:[
        { t:'去切尔诺伯格', r:s => { s.place='切尔诺伯格'; s.add({wealth:2,will:1}); return '你跟着招工的人走了。到了才知道，城比你想的大，也比你想的冷。'; } , when:s => s.place!=='切尔诺伯格' },
        { t:'留在原地', r:s => { s.add({fars:2,will:1}); return '你没去。后来听说那边出了事，招工的人再没回来过。'; } }
      ]
    },
{
      id:'place_capital_bread', cities:['圣骏堡'], settlement:['mobile'], w:6, once:false,
      cond:s => s.country==='乌萨斯' && s.age>=14,
      text:s => '面包房门口排到了街角。前面的人说今天只卖一半的量，后面的人已经开始往前挤。',
      choices:[
        { t:'老老实实排队', r:s => { s.add({will:2}); return '你排了两个小时，买到最后一批里的两个。'; } },
        { t:'挤到前面去', r:s => { s.add({fars:2,fame:-1}); if (s.chance(0.3)) { s.add({vit:-3,wealth:-1}); return '你挤到前面，被后面的人拽了出来，钱袋也没了。'; } return '你挤到了前面，买到四个。身后有人骂了一句。'; } },
        { t:'把位置让给抱孩子的人', r:s => { s.add({fame:2,will:2,wealth:-1}); return '你把位置让了。那个人说了三遍谢谢，孩子一直看着你。'; } }
      ]
    },
{
      id:'chernobog_1096', w:8, once:true, month:12, must:1096,
      cond:s => s.country==='乌萨斯' && s.age>=12 && !s.has('reunion') && s.career!=='内卫',
      text:s => s.place === '切尔诺伯格'
        ? '12 月 23 日，天没亮，城里响起了第一声爆炸。后来才知道，是整合运动先动的手——他们破坏了动力层，城就没法挪开，天灾正好压下来。'
        : '切尔诺伯格出事了。消息传了三天，越传越乱：说是感染者暴动，说是天灾，说是军队一直没动手。',
      choices: s => s.place === '切尔诺伯格' ? [
        { t:'往城外跑', r:st => { st.add({vit:-2,will:3,wealth:-2}); st.place='新城'; if (st.chance(0.25)) { st.add({vit:-5}); st.expose(8); return '你跟着人流往外跑。回过头，半座城还亮着，另一半已经黑了。后来你被安置到旧城旁的新城。'; } return '你跑出去了。城外的安置点挤了几千人，后来这里叫新城。'; } },
        { t:'跟着拿橙色袖标的人走', r:st => { st.setCareer('整合运动',0); st.flag('reunion'); st.add({fame:2,will:3}); return '他们没问你叫什么，只问你会不会用刀。你跟着走了，袖标套在左臂上。'; } },
        { t:'留在原地，等人来救', r:st => { st.startCampaign('chernobog_civil'); st.add({will:2}); if (st.chance(0.3)) { st.add({vit:-6}); st.expose(10); return '你在废墟底下待了两天。被挖出来的时候，身上已经没有一块好皮。'; } return '第三天有人来清场。你被带去了安置点，名字登记在一本很厚的册子上。'; } },
        { t:'先去学校看看', roles:['student'], when:st => st.career === '学生', r:st => { st.startCampaign('peterheim'); st.add({will:2}); return '你往学校跑。校门口已经聚了不少人，门从里面锁着。'; } },
      ] : [
        { t:'去报名，管饭就行', roles:['civilian','student','noble','infected','retired'], when:s => !careerIn(['军人','内卫'])(s), r:st => { if (['军人','内卫'].includes(st.career)) return '你已经在编内，登记的人翻了翻册子，说：回去吧，这条不用你。'; st.setCareer('军人',0); st.place='切尔诺伯格'; st.add({vit:2,will:2}); st.startCampaign('chernobog'); if (st.flags.has('deserter')) { st.flags.delete('deserter'); return '你上了车。登记的人扫了一眼你的旧军籍，把那一页撕了——战时征召不问出身。'; } return '你上了车。车往切尔诺伯格开，车厢里没人说话，只有人在数自己的手指。'; } },
        { t:'带着家里人往南走', r:st => { st.add({wealth:-3,will:3,vit:-2}); st.exile(); return '你们走了半个月。到南边时，你的鞋已经不成样子，家里人一个没少。'; } },
        { t:'该干什么干什么', r:st => { st.add({will:1,know:1}); return '你没动。那几天街上的气氛很沉，粮食涨了一次价，然后又落了回去。'; } }
      ]
    },
{
      id:'ursus_sarcophagus', w:7, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.place==='切尔诺伯格' && inYears(1070, 1077)(s) && s.age>=16 &&
                (!careerIn(['军人','内卫'])(s) && (careerIn(['文官','工人'])(s) || s.stats.know>=52)),
      text:s => '研究所从各处挑人，条件是「识字、手稳、不问」。你被挑中了，调令上只写了三个字：去报到。进去之后你才知道，这里研究的东西没有名字。',
      choices:[
        { t:'留下来，做完手上的活', r:s => { s.flag('sarcophagus'); s.add({know:5,will:2,arts:2}); if (s.chance(0.3)) { s.add({fame:-2}); return '你留下了。后来有人来问过你几个问题，你在回答里把一些词换成了别的词。'; } return '你留下了。课题结束得很突然，成果没公布，人也没再提。'; } },
        { t:'找借口调走', r:s => { s.add({fars:2,will:2,know:1}); return '你调去了另一个城市的检疫站。走的那天，没人送你，也没人问你为什么走。'; } },
        { t:'抄一份数据带走', r:s => { s.flag('sarcophagus_leak'); s.add({know:4,fame:-1}); if (s.chance(0.4)) { s.add({vit:-5}); return '你把数据缝进了大衣里。出城的时候被查了一次，你说那是给你母亲的药方。'; } return '你把数据缝进了大衣里。出城很顺利，之后很多年你都没敢拿出来。'; } }
      ]
    },
{
    id:'ursus_sarcophagus_incident', w:9, once:true, pri:2, month:6,
    cond:s => s.country==='乌萨斯' && s.place==='切尔诺伯格' && s.year===1077 && s.month===6 && s.age>=16 && (s.has('sarcophagus') || s.has('sarcophagus_leak')),
    text:s => '那天夜里，研究所的灯全灭了。等外面的人反应过来，里面已经没了一大半。活下来的人被带走问话，回来之后改了自己的名字。',
    choices:[
      { t:'冲进去抢出资料', r:s => { s.add({know:4,arts:3,vit:-4}); if (s.risk(0.45)) { s.die('死在石棺事件的那一夜'); return '你冲进去了。里面很黑，也很静。'; } return '你抢出一箱纸。后来那些纸成了你唯一没被收走的东西。'; } },
      { t:'装病，躲过那一夜', r:s => { s.add({fars:2,will:2,fame:-2}); return '你躲在宿舍里，一夜没出门。第二天，名单上少了很多人。'; } },
      { t:'趁乱离开这座城', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({fars:3,wealth:-1}); return '你连夜出了城。后来听说研究所被填平了，上面盖了别的东西。'; } }
    ]
  },
{
      id:'coffin_lab_entry', w:12, once:true, pri:3, month:4, must:1077,
      cond:s => s.country==='乌萨斯' && s.place==='切尔诺伯格' && careerIn(['学者','文官','工人','术师'])(s) && s.age>=16,
      text:s => '四月，研究所的调令又下来了。条件还是那三样：识字、手稳、不问。',
      choices:[
        { t:'拿着调令去报到', r:s => { s.add({know:2}); s.startCampaign('coffin_lab'); return '你去了。研究所的门口已经排了十几个人。'; } },
        { t:'把调令撕了', r:s => { s.add({fars:3,will:2,fame:-1}); return '你把调令撕了。没有人来找你，也可能只是还没来。'; } },
        { t:'先去问问去过的人', r:s => { s.add({know:3,fars:1}); return '去过的人都不肯说。有一个只说了一句：别问里面的事。'; } },
      ]
    }
];


                                                  




/* 乌萨斯事件：族群与萨卡兹（黑蛇、族裔、仇恨）（3 个事件） */
const URSUS_EVENTS_ETHNIC             = [
{
      id:'ursus_black_snake', w:4, once:true,
      cond:s => s.country==='乌萨斯' && s.year>=1090 && s.age>=14 && (s.career==='整合运动' || s.has('saw_black_snake')),
      text:s => '你在说话，可那句话不是你想说的。它很稳，很有耐心，像蛇在草里挪动。',
      choices:[
        { t:'别让它继续替你说话', r:s => { s.add({will:5,vit:-2}); return '声音停了，但你整夜没敢合眼。'; } },
        { t:'顺着它说下去，看它到底要什么', r:s => { s.add({arts:4,will:-3}); return '你顺着说了下去。它给你看了一点东西：一场下了很多年的雪，一场还没烧起来的火。然后它满意地安静了。'; } },
        { t:'去找人驱它', r:s => { s.add({know:3,fame:1}); if (s.chance(0.3)) { s.add({fame:-2}); return '请来的萨满没敢说话，只是把火灰撒在你门口，走了。'; } return '明白人告诉你，想要对抗它，要有强大的意志。'; } }
      ]
    },
{
      id:'ursus_ethnic', w:7, once:true,
      cond:s => s.country==='乌萨斯' && s.race.n!=='乌萨斯' && s.age>=14,
      text:s => '你的证件上写着「乌萨斯国民」。街上的人不这么叫你，他们叫你「异族」——按他们的说法，乌萨斯是两个词：一个是国民，一个是民族。你只占前一个。',
      choices:[
        { t:'去办一张更硬的身份证明', r:s => { s.add({wealth:-2,know:3,will:1}); return '你跑了几趟，最后拿到一张盖了三个章的纸。它没用，但你带在身上。'; } },
        { t:'换个街区住', r:s => { s.add({wealth:-2,fars:2,fame:1}); return '新街区的人也不热情，但至少没人天天把这个词挂在嘴上。'; } },
        { t:'回他一句', r:s => { s.add({fame:2,will:2}); if (s.chance(0.35)) { s.add({vit:-4,fame:-2}); return '对方动了手。最后是你们两个都被带去局里，只有你被记了名字。'; } return '你回了一句。对方愣了一下，没接话，走了。'; } },
        { t:'记住那张脸', r:s => { s.add({will:3,fars:1}); return '你没说话，只是记住了他的脸、他的靴子和他的门牌号。这种东西你记得住很多。'; } }
      ]
    },
{
      id:'ursus_sarkaz_hate', w:8, once:true,
      cond:s => s.country==='乌萨斯' && s.race.n==='萨卡兹' && s.age>=10,
      text:s => '墙上的告示换了新的，上面写着「清除潜伏的祸根」。当天夜里，隔壁那家萨卡兹的窗户被砸了，没人报官。',
      choices:[
        { t:'把旧证件都烧了', r:s => { s.add({will:3,know:2,fame:-1}); return '你烧了一整夜。灰烬里还有没烧干净的图案，你用脚碾碎了。'; } },
        { t:'搬走，往萨卡兹多的地方去', r:s => { s.exile(); s.add({will:2,wealth:-3}); return '你们搬走了。新地方也不太平，但至少没人天天在你门口写东西。'; } },
        { t:'去把告示撕了', r:s => { s.add({fame:-2,will:5}); if (s.chance(0.4)) { s.add({vit:-6}); return '你撕了。第二天告示贴了两张，你被叫去问话，回来时少了两颗牙。'; } return '你撕了。有人看见了，什么也没说，第二天早上又贴上新的。'; } }
      ]
    }
];


                                                  




/* 乌萨斯事件：帝国末日与新乌萨斯（卡托加、圣骏堡陷落、政变、听证、1102 清算）（25 个事件） */
const URSUS_EVENTS_FALL             = [
{
      id:'ursus_inspector', w:6, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && atPlace(['圣骏堡', '切尔诺伯格', '泽尔格勒', '布列斯克', '新城'])(s) && s.year<=1102 && s.age>=14,
      text:s => `街口停着一辆黑色的车，没熄火。车上的人不下车，也不问话——${s.year >= 1102 ? '特辖局' : '第三局'}来办一件事。整条街的窗户都关上了，连牙兽都不叫。`,
      choices:[
        { t:'低头，快步走开', r:s => { s.add({fars:1,will:1}); return '你走过去，全程没人看你一眼。这大概是那天最好的运气。'; } },
        { t:'把隔壁的人藏进地窖', r:s => { s.add({will:5,fame:2}); if (s.chance(0.35)) { s.add({vit:-6,fame:-2}); return '门被敲开了。你挨了一顿打，人被带走，你们都没再提这件事。'; } return '车停了一夜，天亮前走了。人还在。'; } },
        { t:'说一个名字', r:s => { s.add({wealth:1,fame:-4,will:-2}); return '你说了。车开走的时候，有人从窗帘缝里看你。之后那家的人再没出现过。'; } }
      ]
    },
{
      id:'new_ursus_1102', w:8, once:true,
      cond:s => s.country==='乌萨斯' && s.year===1102 && s.month>=4 && s.month<=6 && s.age>=16,
      text:s => '皇帝下了退位诏书，帝国的名字被摘了下来，换成「新乌萨斯」。街上有人在拆牌子，也有人在捡牌子。',
      choices:[
        { t:'留下来，看看新的会是什么样', r:s => { s.add({will:4,fame:2}); return '你留下来。新政府的告示换了三种写法，你只看懂了最后一种：照旧干活。'; } },
        { t:'去报名，进新军', roles:['civilian','student','noble','infected','retired'], r:s => { s.setCareer('军人',1); s.flags.delete('deserter'); s.add({fame:3,vit:2}); return '你去报了名。登记的人问你为什么来，你说：总得有人站着。新政权发了大赦令，旧军籍上的污点一笔勾销。'; } },
        { t:'趁乱离开这个国家', r:s => { s.exile(); s.add({wealth:-3,will:2}); return '你走了。过境的时候，边检的人只看了一眼你的证件，就挥手放行。'; } }
      ]
    },
{
      id:'ursus_tutor', w:7, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.estate==='贵族' && s.age>=7 && s.age<=13,
      text:s => '家里请的先生教你读帝国史。书上说，伊戈尔大帝是「从养熊人变成了皇帝」。他让你背这一段，又问你：那他原来的名字呢？',
      choices:[
        { t:'照书上背', r:s => { s.add({know:3,fame:1}); return '你背得很熟。先生点点头，在纸上写了一个「可」。'; } },
        { t:'说书上没写', r:s => { s.add({know:4,will:3}); return '先生看了你很久，说：对，书上没写。这句话你别在别处说。'; } },
        { t:'反问：那我们家的名字呢', r:s => { s.add({will:4,know:2}); return '他笑了一下，说你们家的名字写在另一本书上——那本书不给孩子看。'; } }
      ]
    },
{
      id:'ursus_yurodstvo', w:6, once:true,
      cond:s => s.country==='乌萨斯' && inYears(1099, 1102)(s) && s.age>=14,
      text:s => '广场上有个赤脚的人在讲道，说皇帝会死，说帝国会烂，说这些话的人已经死了。听的人越来越多，军警来得越来越慢。',
      choices:[
        { t:'听完', r:s => { s.add({will:4,fame:2}); return '你听完才走。那天晚上，你第一次觉得这块地可能真的会变。'; } },
        { t:'扔两个铜板', r:s => { s.add({wealth:-1,will:2}); return '铜板落在碗里。他抬头看了你一眼，说：你会记得今天。'; } }
  ]
    },
{
      id:'ursus_saint_enters', w:8, once:true, pri:1, after:['E:ursus_capital_falls'], before:['Y1103'],
      cond:s => s.country==='乌萨斯' && s.place==='圣骏堡' && s.year===1102 && s.month>=2 && s.month<=3 && s.age>=14,
      text:s => '城门开了。不是被撞开的，是负责防务的沃尔金娜公爵从里面打开的。队伍最前面是个年轻女人，宫里的人叫她纳斯塔霞，女大公对外说她是乌萨斯的皇女。队伍里有人低声说：那不是人，是圣愚。街上的人先是不敢出声，后来有人跪下，然后整条街都跪了。',
      choices:[
        { t:'跟着跪下', r:s => { s.add({fame:2,will:2}); return '你也跪了。队伍走过去的时候，你听见有人在哭，也听见有人在笑。'; } },
        { t:'关窗，躲进屋里', roles:['civilian','student','noble','infected','retired'], r:s => { s.add({will:2,know:1}); return '你把窗户关死。外面响了很久，像过节，又像别的东西。'; } },
        { t:'趁乱去抢仓库', r:s => { s.add({wealth:3,fame:-3}); if (s.chance(0.3)) { s.add({vit:-5}); s.flag('wanted'); return '你抢到了一袋面，也挨了一棍。第二天城门口贴了通缉，画得不太像你。'; } return '仓库的门早就被撬开了。你扛走一袋面，没人管你。'; } },
        { t:'上街去看看，谁在管事', r:s => { s.startCampaign('forward'); s.add({will:2,fame:1}); return '你出了门。街上的人比你想的多，也比你想的安静。'; } }
      ]
    },
{
      id:'ursus_capital_falls', w:9, once:true, must:1102, month:2, pri:1,
      cond:s => s.country==='乌萨斯' && s.place==='圣骏堡' && s.age>=14,
      text:s => careerIn(['军人', '内卫'])(s)
        ? '圣骏堡打起来了。营里吹了集合号，可命令迟迟没有下来；街上已经有人开始搬路障，也有人在往城外走。'
        : '圣骏堡打起来了。第一天还有人赌三天就结束，第三天没人赌了，所有人都去找面粉和火柴。',
      choices:[
        { t:'守着家，哪也不去', roles:['civilian','student','noble','infected','retired'], when:s => !careerIn(['军人','内卫'])(s), r:s => { s.add({will:4,wealth:-2}); if (s.chance(0.3)) { s.add({vit:-6}); return '你家被搜过两次，墙上有弹孔。人都在，这已经算运气好。'; } return '你没出门。第八天，街上安静了，安静得不像城。'; } },
        { t:'去广场，看是谁赢了', when:s => !careerIn(['军人','内卫'])(s), r:s => { s.add({know:3,fame:2}); return '你去看了。旗子换了，念的名字也换了。人群里有哭的，也有笑的。'; } },
        { t:'带着家人往南走', roles:['civilian','student','noble','infected','retired'], when:s => !careerIn(['军人','内卫'])(s), r:s => { s.exile(); s.add({will:3,wealth:-3}); return '你们往南走。半路上碰到很多人，都是往南走的。'; } },
        { t:'把存粮分给邻居', roles:['civilian','student','noble','infected','retired'], when:s => !careerIn(['军人','内卫'])(s), r:s => { s.add({wealth:-2,fame:3,will:2}); return '你把面分成小份，挨家送。有人接了就走，有人抱着袋子哭了。'; } },
        { t:'回营，等集合号', roles:['soldier'], when:s => careerIn(['军人','内卫'])(s), r:s => { s.flag('coup_barracks'); s.add({will:3,fame:2}); return '你回到营里。营门口已经有人站岗，但谁也不说是谁下的命令。'; } },
        { t:'上街看哪边在调兵', roles:['soldier'], when:s => careerIn(['军人','内卫'])(s), r:s => { s.flag('coup_scout'); s.add({know:3,fars:3}); return '你在街角站了一下午。中央军往皇宫去，另一拨人往广场去，谁也不看谁。'; } },
        { t:'脱下军装，先护住家里人', roles:['soldier'], when:s => s.career === '军人', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.flag('deserter'); s.add({fars:3,will:2,fame:-2}); return '你把军装塞进柜子最底层。出门时，街上已经没人认得出你。'; } }
      ]
    },
{
      id:'place_capital_petition', cities:['圣骏堡'], w:6, once:true, settlement:['mobile'],
      cond:s => s.country==='乌萨斯' && s.place==='圣骏堡' && s.age>=18,
      text:s => '官署外的石阶上坐满了人，手里都捏着纸。有人从早上坐到天黑，只为了让里面的人把纸接过去。',
      choices:[
        { t:'排队递上去', r:s => { s.add({will:3,know:1}); if (s.chance(0.3)) { s.add({wealth:-2}); return '纸被接了，然后没有下文。你在石阶上认识的一个人说：这就叫接了。'; } return '你递上去了。三个月后，你收到一张盖了章的纸，上面写着一行看不懂的话。'; } },
        { t:'找门路塞点东西', r:s => { if (s.stats.wealth>=2) { s.add({wealth:-2,fame:1}); return '东西递进去，第二天就有了回话。回话很短：可以。'; } s.add({will:1}); return '你摸遍衣袋，凑不出像样的东西。'; } },
        { t:'把纸贴在告示栏上', r:s => { s.add({fame:2,will:2}); if (s.chance(0.3)) { s.flag('registered'); s.add({fame:-3}); return '贴出去两个时辰就有人来撕。撕的人记住了你的脸。'; } return '纸在告示栏上贴了一整天。有人停下来读，读完就走了。'; } }
      ]
    },
{
      id:'zerograd_offer', w:9, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.infected && s.year===1102 && s.month>=1 && s.month<=2 && s.age>=16 && s.career!=='图林追随者',
      text:s => '泽尔格勒开了口子：接收感染者，管住、管药、管饭。消息沿着铁路一路传过来，安置点里人人都在说这四个字——「新家园」。去的人多，回来的人少，但没人细究为什么。',
      choices:[
        { t:'上车，去泽尔格勒', r:s => { s.startCampaign('zerograd_taint'); s.place='泽尔格勒'; s.flag('zerograd'); s.add({wealth:-1,know:1}); return '列车开了两天。到站时有人发给你一张卡片，上面写着编号，不写名字。'; }},
        { t:'先打听清楚', r:s => { s.add({fars:3,know:2}); if (s.chance(0.5)) { s.flag('zerograd_warned'); return '你问了三个回来的人。第一个说好，第二个不说话，第三个把手背给你看——整片都在发亮。'; } return '你打听了一圈，只打听到「去了的人都说好」。这话本身就够可疑。'; } },
        { t:'不去，离远一点', r:s => { s.add({fars:2,will:2}); return '你没去。后来听说那里确实管药，也听说城底下是空的。'; } }
      ]
    },
{
      id:'zerograd_truth', w:9, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.has('zerograd') && s.place==='泽尔格勒' && s.year===1102 && s.age>=16,
      text:s => '入冬之后你被编进了「能源开发」的班次。下去的地方不是车间，是石墙里面：一层层排着的不是机器，是人，手背都亮着。你终于明白「管药」是什么意思——药是拿来吊住命的，命是拿来填那座城的。',
      choices:[
        { t:'抄下编号，把名单带出去', r:s => { s.flag('zerograd_leak'); s.add({know:3,will:3,fame:-2}); if (s.chance(0.4)) { s.add({vit:-6}); s.expose(8); return '你把编号抄在衬里。出闸的时候被搜了一次，你不知道自己是运气好还是被放了一马。'; } return '你把编号抄在衬里带出去了。后来有人拿着同一份名单来找过你。'; } },
        { t:'跟图林走', r:s => { s.flag('zerograd_leave'); s.setCareer('游击队员',0); s.add({will:4,fame:2,vit:-2}); s.place='乡下'; return '集结那天她站在车顶上说了三句话。你跟着走了。回头时，城还在那儿，亮得像一台没关的机器。'; } , when:s => s.place!=='乡下' },
        { t:'留下来，先把药拿到手', r:s => { s.add({vit:3,will:-2,fame:-1}); s.expose(6); return '你留下来了。药是真的，剂量也是真的。只是每一片都要用别的东西换。'; } }
      ]
    },
{
      /* 《时间啊，向前！》：冬季资源调配紧急法（1102.1.23）之后一个多月，圣骏堡已在城头换过一轮旗。 */
      id:'time_forward', w:9, once:true, pri:1, month:3,
      cond:s => s.country==='乌萨斯' && s.place==='圣骏堡' && s.year===1102 && s.age>=16,
      text:s => '三月的一天，城里的岗哨换了人。有人在传：女大公回来了，皇女的车驾跟着她。也有人说，这只是开始。',
      choices:[
        { t:'上街去看看', r:st => { st.startCampaign('forward'); st.add({will:2}); return '你出了门。街上的人比你想的多，也比你想的安静。'; } },
        { t:'先回家，把家人聚齐', r:st => { st.add({fars:2,will:2}); return '你把家里人叫到一起。那天晚上，谁都没睡。'; } },
        { t:'趁乱离开这座城', r:st => { st.exile(); st.add({fars:3,wealth:-2}); return '你走了。城里的消息，你是在别处听说的。'; } }
      ]
    },
{
      id:'ursus_1102_call', w:9, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.year===1102 && s.month>=1 && s.month<=2 && s.age>=15 && s.infected && s.place!=='泽尔格勒' && s.career!=='图林追随者',
      text:s => '铁路沿线又贴了告示：泽尔格勒接收感染者，管住、管药、管饭。去的人多，回来的人少，但没人细究为什么。',
      choices:[
        { t:'上车', r:s => { s.place='泽尔格勒'; s.flag('zerograd'); s.startCampaign('zerograd_taint'); s.add({will:1}); return '列车开了两天。到站时有人发给你一张卡片，上面写着编号，不写名字。'; }},
        { t:'先打听打听', r:s => { s.add({know:2,fars:2}); return '你问了几个回来的人。他们说得含糊，你也就不再问了。'; } },
        { t:'不去，离远一点', r:s => { s.add({fars:3,will:1}); return '你没去。后来消息传回来，你庆幸过，也难受过。'; } }
      ]
    },
{
      id:'ursus_1102_capital', w:8, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.year===1102 && s.month===2 && s.age>=15 && s.place!=='圣骏堡',
      text:s => '二月，圣骏堡那边的消息越来越乱：城里戒严，车队进出，有人说女大公要动手，也有人说皇帝撑不住了。往那边去的人有，往回走的更多。',
      choices:[
        { t:'去圣骏堡', r:s => { s.place='圣骏堡'; s.add({will:2,fars:1}); s.startCampaign('forward'); return '你进了城。街上岗哨很多，看人的眼神都不一样。'; }},
        { t:'留在原地', r:s => { s.add({fars:3,will:1}); return '你留下了。后来那些事，你是在别处听说的。'; } }
      ]
    },
{
      id:'ursus_1101_trouble', w:9, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.year===1101 && s.month>=10 && s.age>=15 && (s.birthCountry==='乌萨斯' || s.year - (s.lastMoveYear || 0) >= 3),
      text:s => '这一年事情一桩接一桩：远北戒严，矿工往边境走，卡托加那边封了区。每一个消息后面都跟着一句：缺人。',
      choices:[
        { t:'去卡托加', when:s => !careerIn(['文官','议员','商人'])(s) && s.estate!=='贵族', r:s => { s.place='圣骏堡'; s.add({will:2,fame:2}); s.startCampaign('katorga'); return '你去了卡托加。街上的人在搬东西，也有人在墙上写字。'; }},
        { t:'留下来', r:s => { s.add({fars:3,will:1}); return '你留下了。消息一条条来，你一条条听。'; } }
      ]
    },
{
      id:'ursus_worker_strike', w:11, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.age>=16 && careerIn(['工人','矿工','农人'])(s) && !atPlace(['切尔诺伯格','泽尔格勒'])(s) && ((s.year===1101 && s.month>=11) || (s.year===1102 && s.month===1)),
      text:s => '厂子停了三天。说是能源要重新分配，可配给站门口的队伍一天比一天长。有人来叫你去卡托加：那边在闹，缺人手。',
      choices:[
        { t:'去卡托加', r:s => { s.place='圣骏堡'; s.add({will:2,fame:1}); s.startCampaign('katorga'); return '你跟着去了。卡托加那边的墙外，已经堆了不少东西。'; } , when:s => s.year===1101 },
        { t:'留在厂里等开工', r:s => { s.add({wealth:1,will:-1}); return '你留下了。第四天，厂子开了半天，又停了。'; } },
        { t:'去听审会看看', r:s => { s.add({know:3,fame:1}); s.flag('kt_hearing'); return '你挤进旁听席。里面的人在问一个女学生，问得很慢。'; } },
      ]
    },
{
    id:'new_ursus_settle', w:7, once:true, pri:2,
    cond:s => s.country==='乌萨斯' && s.place==='圣骏堡' && s.year===1102 && s.month>=4 && s.month<=6 && s.age>=18 && s.has('coup_rebel') && !s.has('coup_loyal'),
    text:s => '新乌萨斯的告示贴满了街。有人认出你那天在广场上，走过来握了握手，什么也没说。也有人绕开你走。',
    choices:[
      { t:'去新政府登记', r:s => { s.add({fame:3,will:2}); return '登记的人查了名单，抬头看了你一眼，说：那天你在。然后给你盖了章。'; } },
      { t:'不登记，先看看', r:s => { s.add({fars:3,will:1}); return '你没去。街上的人一半在庆祝，一半在收拾东西。'; } },
      { t:'离开圣骏堡', r:s => { s.place='乡下'; s.add({fars:2,will:2,wealth:-1}); return '你出了城。回头看的时候，城墙上的旗已经换了。'; } }
    ]
  },
{
    id:'new_ursus_purge', w:8, once:true, pri:2,
    cond:s => s.country==='乌萨斯' && s.place==='圣骏堡' && s.has('coup_loyal') && s.year===1102 && s.month>=4 && s.month<=6 && s.age>=18,
    text:s => '新政府的名单贴到了第三批。有人来通知你去「办个手续」，时间定在明天上午。通知的人很客气，走的时候还替你把门带上了。',
    choices:[
      { t:'按时去', r:s => { s.add({will:2}); s.add({fame:-4,wealth:-3,will:-2}); return '你去了。那间屋子很干净，桌上放着一份写好的东西。签完字，名字被划掉，人被送去北边，编制里再没有你。'; } },
      { t:'连夜离开圣骏堡', r:s => { s.place='乡下'; s.leaveCareer(); s.setCareer('流民',0); s.add({fars:4,will:3,wealth:-2}); return '你走得很快，只带了一个包。出城的时候，岗哨在打瞌睡。'; } },
      { t:'把身份证明烧了，留下', r:s => { s.add({fars:3,know:2,will:1}); if (s.risk(0.35)) { s.add({fame:-3,wealth:-4,vit:-2}); return '你把纸烧了，灰倒进下水道。第三天，有人敲门——你被查出来，送去了北边。'; } s.flag('new_ursus_hidden'); return '你把纸烧了。之后很多年，你都用另一个名字活着。'; } }
    ]
  },
{
    id:'zerograd_reckoning', w:7, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && atPlace(['泽尔格勒','乡下','新城','圣骏堡'])(s) && inYears(1102, 1102)(s) && s.age>=16 && (s.has('zerograd_leak') || s.has('zerograd_leave') || s.has('zerograd_warned')),
    text:s => s.has('zerograd_warned')
      ? '有人找到你，说那天你提醒过的人，有几个活下来了。他们问你：要不要一起走。'
      : s.has('zerograd_leak')
        ? '你带出来的那张纸，被人认出来了。来的人没抢，只说：这东西会害死你。'
        : '你离开泽尔格勒之后，再没回去过。有人在路上叫住你，问你城里到底出了什么事。',
    choices:[
      { t:'跟他们走', r:s => { s.place='乡下'; s.add({fars:3,will:2}); return '你跟着走了。走的都是那天没死的人。'; } },
      { t:'把纸交出去', r:s => { s.add({fame:-2,wealth:2,will:1}); return '你把纸交了出去。换来的钱不多，但够走一段路。'; } },
      { t:'什么也不说', r:s => { s.add({will:2,fars:1}); return '你什么也没说。后来没人再问。'; } }
    ]
  },
{
      id:'katorga_wall_1101', w:12, once:true, pri:3, month:12, must:1101,
      cond:s => s.country==='乌萨斯' && s.place==='圣骏堡' && careerIn(['工人','矿工','农人','流民','拾荒'])(s) && s.age>=14,
      text:s => '十二月，舞会照办。卡托加区那边封了路，说是为了「安全」。厂里有人低声说：这次封的不是路，是人。',
      choices:[
        { t:'去卡托加看看', r:s => { s.add({will:2,fars:1}); s.place='圣骏堡'; s.startCampaign('katorga_wall'); return '你往卡托加走。越走人越多，没人说话。'; } },
        { t:'留在厂里等消息', r:s => { s.add({wealth:1,know:1}); return '你留下了。消息一条比一条坏。'; } },
        { t:'回家，把门关好', r:s => { s.add({will:1,fars:2}); return '你把门关好。外面响了一夜。'; } },
      ]
    },
{
      id:'student_new_ursus', w:10, once:true, pri:2, month:4, must:1102,
      cond:s => s.country==='乌萨斯' && s.place==='圣骏堡' && careerIn(['工人','文官','学者','商人','农人','流民'])(s) && s.age>=16,
      text:s => '四月，圣骏堡的告示换了三种写法。有人在大堂门口发传单，说这次要开一场真的公民大会。',
      choices:[
        { t:'去大会门口听', r:s => { s.add({will:2,know:2}); s.startCampaign('new_ursus_order'); return '你去了。门口站了很多人，没有人拦。'; } },
        { t:'回厂里干活', when:s => !careerIn(['农人'])(s), r:s => { s.add({wealth:2,will:1}); return '你回去干活。告示贴了几天，也就没人再看了。'; } },
        { t:'先打听名单上有没有熟人', r:s => { s.add({know:2,fars:2}); return '你打听到几个名字。有一个你认得。'; } },
      ]
    },
{
      id:'ursus_law_1102', w:8, once:true, pri:2, month:1,
      cond:s => s.country==='乌萨斯' && s.year===1102 && s.month===1 && s.age>=16,
      text:s => '一月二十三日，公民大会通过《冬季资源调配紧急法》。同一份告示上写着：帝国议会即刻解散。街上有人把告示念了三遍。',
      choices:[
        { t:'把告示抄下来', r:s => { s.add({know:3,will:1}); return '你抄了一遍。念的人看了看你，没有说什么。'; } },
        { t:'去问厂里以后怎么开工', r:s => { s.add({know:2,fars:1,wealth:1}); return '厂里的人说：等新章程。章程一直没有下来。'; } },
        { t:'不关心，回去过日子', r:s => { s.add({will:1,wealth:1}); return '你没再去看那面墙。日子照旧，只是物价又涨了一回。'; } },
      ]
    },
{
      id:'ursus_rebellion_news', w:6, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && inYears(1074, 1076)(s) && s.age>=8,
      text:s => '报纸上写「平叛」，酒馆里说「内战」。运兵的车从街上过，一趟一趟，车上的人都不说话。',
      choices:[
        { t:'听人把话说完', r:s => { s.add({know:2,will:1}); return '你听完才走。说话的人末了补了一句：这仗打完，军队要少一半。'; } },
        { t:'回家', r:s => { s.add({fars:1,will:1}); return '你回家了。外面的车声一直响到后半夜。'; } },
      ]
    },
{
      id:'ursus_bloodpeak_news', w:6, once:true, pri:1, month:12,
      cond:s => s.country==='乌萨斯' && s.year===1072 && s.month===12 && s.age>=8,
      text:s => '东边的仗打完了。报纸上只写「战略转移」，酒馆里说，血峰下面埋了整整一代人。',
      choices:[
        { t:'把报纸叠好', roles:['student'], r:s => { s.add({know:2,will:1}); return '你把报纸叠好，收进抽屉。上面那行字，你记了很久。'; } },
        { t:'去问从前线回来的人', r:s => { s.add({know:3,fars:2}); return '回来的人说得断断续续。最后一句是：别去东边。'; } }
      ]
    },
{
      id:'ursus_peterheim_news', w:6, once:true, pri:1, month:12,
      cond:s => s.country==='乌萨斯' && s.year===1096 && s.place!=='切尔诺伯格' && s.age>=8,
      text:s => '切尔诺伯格出事之后，有消息说城里的学校被从外面钉死了，学生们在楼里守了七天。',
      choices:[
        { t:'把消息传出去', r:s => { s.add({know:2,fame:1,will:1}); return '你逢人便说。有人听，有人让你小声点。'; } },
        { t:'听过就算', r:s => { s.add({fars:1}); return '你听过了。后来再没人提起那些学生。'; } }
      ]
    },
{
      id:'ursus_katorga_wall', w:6, once:true,
      cond:s => s.country==='乌萨斯' && s.place==='圣骏堡' && s.year>=1102 && s.age>=15 && !careerIn(['军人','内卫'])(s),
      text:s => '撤离通道被临时封死了。有人用铁器砸开新砌的水泥墙，墙后面是一间没有窗的工房——里面全是人，都是加工源石染了病、被留在这里自生自灭的。',
      choices:[
        { t:'把人扶出来', r:s => { s.add({fame:4,will:4}); s.expose(6); return '你扶出来七个。他们在光下面眯着眼睛，像很久没见过太阳。'; } },
        { t:'先走，回头再说', r:s => { s.add({will:2,fame:-2}); return '你走了。回头的时候，墙洞里有手伸出来，又缩回去。'; } },
        { t:'记下这件事，带出去', r:s => { s.add({know:4,fame:3}); if (s.chance(0.3)) { s.add({vit:-4}); return '你把工房的样子记在本子上，连同墙上用指甲刻的字。'; } return '你记住了。后来这份记录被抄了很多份。'; } }
      ]
    },
{
      id:'ursus_hearing_1102', w:7, once:true, pri:2, month:1,
      cond:s => s.country==='乌萨斯' && s.year===1102 && s.age>=16 && s.place==='圣骏堡',
      text:s => '一月，卡托加事件的听证会开了。报纸上说这是「依法问责」，街上的人说，名单上的人早就换了三回。',
      choices:[
        { t:'去旁听', r:s => { s.add({know:3,will:1}); return '你挤进旁听席。里面的人在问一个女学生，问得很慢。'; } },
        { t:'把听到的记下来', r:s => { s.add({know:2,fame:1,will:1}); return '你记了几页。后来有人来问你，是从哪听来的。'; } },
        { t:'不关心，回去干活', r:s => { s.add({wealth:1,will:1}); return '你回去干活。听证会开了三天，报纸登了三行。'; } },
      ]
    },

  /* ───────── 1102 新乌萨斯清算：商人 / 贵族 / 旧官员 ───────── */
  {
    id:'ursus_purge_merchant', w:7, once:true, pri:2,
    cond:s => s.country==='乌萨斯' && inYears(1102, 1103)(s) && s.month>=3 && s.age>=20 && s.career==='商人',
    text:s => '新政府的清查组进了商会。有人把你三年前的一笔账翻出来，问那批货最后去了哪里。你没做过那笔账，但账上有你的名字。',
    choices:[
      { t:'交出账本，配合清查', r:s => { s.add({wealth:-3,will:1,know:1}); if (s.risk(0.2)) { s.die('死在清查组的审讯室里'); return '你把账本交了上去。第三天，来的人换了面孔，问题也换了。'; } return '你把账本交了上去。他们翻了两天，最后让你签了一份「自愿补缴」。'; } },
      { t:'把账本烧了', r:s => { s.add({fars:2,will:2}); if (s.risk(0.4)) { s.add({wealth:-4,fame:-2}); return '火刚点起来，清查组就进了院子。你被带走问了一夜，账本没烧干净。'; } return '账本烧了。灰倒进排水沟，但你知道，商会的副本不止一本。'; } },
      { t:'找新政府的熟人', r:s => { s.add({wealth:-2,fame:1,fars:2}); if (s.risk(0.3)) { s.add({fame:-3}); return '熟人收了礼，第二天就装不认识你。清查组还是来了。'; } return '熟人替你递了一句话。清查组换了问法，最后只罚了一笔钱。'; } },
      { t:'连夜离开首都', r:s => { s.place='乡下'; s.add({wealth:-2,fars:3,will:2}); return '你把铺子托给伙计，连夜出了城。后来听说清查组又来了两次。'; } }
    ]
  },
  {
    id:'ursus_purge_noble', w:7, once:true, pri:2,
    cond:s => s.country==='乌萨斯' && inYears(1102, 1103)(s) && s.month>=3 && s.age>=20 && s.estate==='贵族',
    text:s => '新乌萨斯不认旧封地。清查名单贴到官署门口，你家的姓在上面，后面跟着一串田亩和佃户的名字。',
    choices:[
      { t:'主动交出封地', roles:['noble'], r:s => { s.estate='平民'; s.add({wealth:-5,will:2,fame:-1}); return '你把地契和印信一起交了上去。新政府给你留了一间宅子，没留头衔。'; } },
      { t:'投靠新政府', r:s => { s.add({wealth:-3,fame:2,will:-1}); if (s.risk(0.25)) { s.die('被旧贵族的人当成叛徒'); return '你投了。当天夜里，旧宅的门被人从外面锁上。'; } return '你投了。新政府收下了你的名字，也收下了你家的马厩。'; } },
      { t:'烧掉地契，带家人走', roles:['civilian','student','noble','infected','retired'], r:s => { s.leaveCareer(); s.setCareer('流民',0); s.estate='平民'; s.place='乡下'; s.add({wealth:-4,fars:3,will:3}); return '你烧了地契。火光里，你父亲留下的那枚印章裂成了两半。'; } },
      { t:'留在宅子里，等他们来', r:s => { s.add({will:3,fame:1}); if (s.risk(0.5)) { s.die('在旧宅里被清算'); return '他们来的时候没有敲门。你坐在客厅里，听见楼上有人开始搬东西。'; } return '他们来了，又走了。宅子空了一半，你还在。'; } }
    ]
  },
  {
    id:'ursus_purge_official', w:6, once:true, pri:2,
    cond:s => s.country==='乌萨斯' && inYears(1102, 1103)(s) && s.month>=4 && s.age>=20 && careerIn(['文官','议员'])(s),
    text:s => '清查旧档案的人在你签过字的文件里发现了一页不该留的东西。第二天，你的办公桌被挪到了走廊尽头。',
    choices:[
      { t:'把档案交出去', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({know:2,will:1}); return '你把档案交了。他们让你回家等通知，通知一直没有来。'; } },
      { t:'改掉自己的签字', r:s => { s.add({know:3,fars:2,will:-1}); if (s.risk(0.35)) { s.die('在档案室被灭口'); return '你改到第三页的时候，档案室的门从外面关上了。'; } return '你改完了。那页纸后来被装进了另一本卷宗，没人再翻到。'; } },
      { t:'揭发同僚，换自己', r:s => { s.add({fame:-3,will:-2,wealth:1}); if (s.risk(0.3)) { s.add({fame:-2}); return '你揭发了三个人。清查组收下了名单，也收下了你的档案。'; } return '你揭发了三个人。他们被带走了，你换了一间朝南的办公室。'; } },
      { t:'递辞呈，离开首都', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({fars:3,will:2}); return '你递了辞呈。没有人挽留，也没有人问你为什么。'; } }
    ]
  },

];


                                                  




/* 乌萨斯事件：希尔达追随者（入伙、迁徙、守夜、王国、离散、1101 北上）（11 个事件） */
const URSUS_EVENTS_HILDA             = [
    {
      id:'hilda_join', w:9, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.infected && inYears(1101, 1103)(s) && s.age>=16 && (s.birthCountry==='乌萨斯' || s.year - (s.lastMoveYear || 0) >= 3) &&
                atPlace(['远北矿区', '乌卡边境', '苔原', '新城', '泽尔格勒', '乡下', '无名村庄', '无名小镇', '某座移动城市'])(s) &&
                s.career!=='希尔达追随者',
      text:s => '营地里有人在讲道。讲的是一个卡特斯女孩，说她不让人叫先知、智者、圣徒，只要记住她的名字——希尔达。她讲的是：同胞不该烂在这片雪里，还有别的活法。',
      choices:[
        { t:'留下，听她把话说完', r:s => { s.leaveCareer(); s.setCareer('希尔达追随者',0); s.flag('hilda'); s.add({will:4,fame:1}); return '你留下了。散场时有人递给你一碗热水，说：明天还来吗。你说来。'; } },
        { t:'只听这一场', r:s => { s.add({know:2,will:1}); return '你听完就走。走出很远，还听见他们在唱歌。'; } },
        { t:'去问他们要去哪', r:s => { s.add({fars:2,know:1}); return '有人说：离开乌萨斯。你问怎么走，他指了指北边。'; } }
      ]
    },

    {
      id:'hilda_move', w:8, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.career==='希尔达追随者' && s.has('hilda') && inYears(1101, 1103)(s),
      text:s => '队伍要动身了，往北。有人不愿意走，说要留在这里等家人；也有人怕走出去就再也回不来。希尔达说：不勉强任何一位同胞。',
      choices:[
        { t:'去劝不愿走的人', r:s => { s.add({will:3,fame:2}); return '你劝了一夜。有人被你说动，有人把门关上。'; } },
        { t:'跟着队伍走', r:s => { s.place='乡下'; s.add({fars:2,will:2,vit:-1}); s.flag('hilda_north'); return '你们往北走。越走越暖，路上的人越来越少。'; } },
        { t:'留下，但送他们一程', r:s => { s.add({fame:2,will:2}); s.flag('hilda_stay'); return '你送他们到山口。回来的时候，脚印已经被雪盖了一半。'; } }
      ]
    },

    {
      id:'hilda_convoy', w:8, once:false, settlement:['town','wild'],
      cond:s => s.country==='乌萨斯' && s.career==='希尔达追随者' && s.age>=16,
      text:s => '有一批同胞被围在废村里，集团军的小队正在往那边搜。队伍里分了两拨：一拨去引开追兵，一拨去接人。',
      choices:[
        { t:'去引开追兵', r:s => { s.add({vit:-3,fame:3,will:3}); if (s.risk(0.3)) { s.die('死在引开追兵的路上'); return '你们把追兵引进了林子。你没能出来。'; } return '你们把追兵引到了另一头。回头看，废村那边已经有人出来了。'; } },
        { t:'去接人', r:s => { s.add({vit:-2,will:2,fame:2}); return '你带人从后墙进去。出来的比名单上少，但没有一个是被落下的。'; } },
        { t:'劝他们再等等', r:s => { s.add({know:2,will:-1}); return '你说再等等。有人听，有人不听，自己走了。'; } }
      ]
    },

    {
      id:'hilda_kingdom', w:7, once:true,
      cond:s => s.country==='乌萨斯' && s.career==='希尔达追随者' && s.age>=16 && inYears(1101, 1103)(s), climate:['cold'],
      text:s => '夜里有人问你：你说，天国是什么。有人说那是死后的安息，有人说那是越过边境以后的地方。塔伊西亚没说话，佐莱达笑了一声。',
      choices:[
        { t:'说：是能活下去的地方', r:s => { s.add({will:3,fame:1}); return '你说完，几个人点头。佐莱达说：真无聊的答案。'; } },
        { t:'说：是死后的事', r:s => { s.add({know:2,will:2}); return '你说完，营地里安静了一会儿，然后有人开始唱歌。'; } },
        { t:'不回答，去添柴', r:s => { s.add({vit:1,will:1}); return '你去添柴。火旺了，谁也没再问。'; } }
      ]
    },

    {
      id:'hilda_leave', w:6, once:true,
      cond:s => s.country==='乌萨斯' && s.career==='希尔达追随者' && inYears(1102, 1103)(s), climate:['cold'],
      text:s => '队伍里的人越来越少。有人死在路上，有人自己走了。希尔达问你：你还跟着吗。',
      choices:[
        { t:'跟着', r:s => { s.add({will:3,fame:1}); s.flag('hilda_north'); return '你说跟着。她点点头，说：那就走吧。'; } },
        { t:'走，但不再回来', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({fars:3,will:-1}); return '你走了。走出很远才回头，看不见队伍，也看不见雪里的路。'; } }
      ]
    },

{ id:'hilda_song', w:5, once:false, cond:s => s.country==='乌萨斯' && s.career==='希尔达追随者' && s.age>=16,
      text:s => '夜里有人唱起来，唱的是很远的地方。唱着唱着，几个人跟着哼，剩下的人只是听。',
      choices:[
        { t:'跟着唱', r:s => { s.add({will:3,fame:1}); return '你跟着唱。词记不全，调子倒是记得。'; } },
        { t:'问这歌是哪来的', r:s => { s.add({know:2,fars:1}); return '有人说是家乡的，有人说不知道，从小就会。'; } },
        { t:'去外面守着', r:s => { s.add({fars:2,will:2}); return '你出去守夜。里面的歌一直唱到后半夜。'; } }
      ] },

{ id:'hilda_child', w:5, once:false, cond:s => s.country==='乌萨斯' && s.career==='希尔达追随者' && s.age>=16,
      text:s => '队伍里有个孩子，从来不出声。有人说是吓的，有人说是天生。希尔达让你去陪他坐一会儿。',
      choices:[
        { t:'坐着，不说话', r:s => { s.add({will:3,fame:1}); return '你坐了一个下午。天黑时，他把手放进了你手里。'; } },
        { t:'给他讲点外面的事', r:s => { s.add({know:2,fame:2}); return '你讲了几个地方。他听得很认真，还是不说话。'; } },
        { t:'问他叫什么', r:s => { s.add({fars:2,will:1}); return '他摇头。你说：那就叫你「小的」。他笑了一下。'; } }
      ] },

{ id:'hilda_winter', w:5, once:false, cond:s => s.country==='乌萨斯' && s.career==='希尔达追随者' && s.age>=16,
      text:s => '冬天来了。柴不够，队伍分成两处住。有人提出把走不动的人留下，等开春再来接。',
      choices:[
        { t:'反对', r:s => { s.add({will:3,fame:2,vit:-2}); return '你反对。最后大家挤在一处，冷了一整个月，但没有人被留下。'; } },
        { t:'赞成，留人守', r:s => { s.add({know:2,fars:2}); return '你留下守。开春的时候，去接的人回来了，带回来一半。'; } },
        { t:'去找柴', r:s => { s.add({vit:-2,fars:2,fame:1}); if (s.risk(0.15)) { s.add({vit:-3}); return '你走得太远，冻伤了脚。柴还是背回来了。'; } return '你背回来两捆柴。够烧十天。'; } }
      ] },

{ id:'hilda_mourn', w:5, once:false, cond:s => s.country==='乌萨斯' && s.career==='希尔达追随者' && s.age>=16,
      text:s => '有人死了。队伍里没有棺材，也没有坟，只有一块石头和几句念不全的话。',
      choices:[
        { t:'把话念完', r:s => { s.add({will:3,fame:1}); return '你念完了。风把灰吹起来，又落回去。'; } },
        { t:'问希尔达，天国到底在哪', r:s => { s.add({know:2,will:2}); return '她说：在你还能走到的那个地方。'; } },
        { t:'去把石头搬回来', r:s => { s.add({vit:-1,will:2}); return '你把石头搬回来，放在营地入口。没人问你为什么。'; } }
      ] }
  ,

  /* 泽尔格勒撤离后：往北找那个卡特斯 */
  {
    id:'hilda_search', w:8, once:true, pri:2,
    cond:s => s.country==='乌萨斯' && s.has('followed_hilda') && inYears(1102, 1102)(s) && s.age>=16 && atPlace(['乡下','无名村庄','新城','苔原','远北矿区'])(s),
    text:s => '你往北走了十几天，才打听到那支队伍。带队的确实是个卡特斯，年纪不大，说话很慢。她问你：你是从那座城出来的？那边还剩多少人？',
    choices:[
      { t:'照实说', r:s => { s.add({will:3,know:2}); return '你说了。她听完，很久没说话，然后让人给你腾了个位置。'; } },
      { t:'跟她走', r:s => { s.leaveCareer(); s.setCareer('希尔达追随者',0); s.add({fame:2,will:3}); return '你留了下来。她只问了你一句：你叫什么名字。没有问职级，也没有问编号。'; } },
      { t:'只带到路口，然后回头', r:s => { s.add({fars:3,will:1}); return '你把人带到路口，指了方向，转身走了。她的人没有拦你。'; } }
    ]
  },
{
      id:'hilda_march_1101', w:14, once:true, pri:3, month:8, must:1101,
      cond:s => s.country==='乌萨斯' && s.career==='希尔达追随者' && s.age>=16,
      text:s => '八月，队伍要动身了。往北。希尔达说：不勉强任何一位同胞。',
      choices:[
        { t:'跟着队伍走', r:s => { s.add({will:2,fars:1}); s.startCampaign('hilda_march'); return '你跟着走了。队伍很长，走得很慢。'; } },
        { t:'留下来，送他们一程', r:s => { s.add({fame:2,will:2}); return '你送到山口。回来的时候，脚印已经被雪盖了一半。'; } },
        { t:'离开队伍，自己找活路', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:2}); return '你离开了队伍。走出很远，还听见他们在唱歌。'; } },
      ]
    }

];


                                                  




/* 乌萨斯事件：感染者（清查、收容、切尔诺伯格病区）（4 个事件） */
const URSUS_EVENTS_INFECTED             = [
{
      id:'ursus_reunion_seed', w:7, once:true,
      cond:s => s.country==='乌萨斯' && s.infected && inYears(1093, 1095)(s) && s.age>=14 && !s.has('reunion') && !careerIn(['整合运动','游击队员','图林追随者'])(s),
      text:s => '冻原上有人在收人。他们说得很慢，说感染者不该这样活着。说话的是个年轻女人，身后跟着几个拿旧弩的人。',
      choices:[
        { t:'跟着走', r:s => { s.setCareer('整合运动',0); s.flag('reunion'); s.place = (s.year >= 1096 ? '切尔诺伯格' : '乡下'); s.add({fame:3,will:3,wealth:-1}); return '你跟着走了。营地里有火，有汤，还有一面还没缝完的旗。'; } },
        { t:'留下，我还有家', r:s => { s.add({will:2}); return '你没走。她也没劝，只塞给你一小包药，说冷了就烧点东西取暖。'; } }
  ]
    },

{
      id:'ursus_purge_squad', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.age>=18,
      text:s => '命令下来了：清一个感染者聚落。他们不叫它聚落，叫「污染点」。同行的还有个纠察，带着一本册子。',
      choices:[
        { t:'照着命令做', r:s => { s.add({fame:3,wealth:2,will:-4}); s.flag('purged'); return '你做了。册子上划掉的名字，你后来还能背出几个。'; } },
        { t:'放走几个', r:s => { s.add({will:4,fame:-3}); if (s.chance(0.3)) { s.add({vit:-5,fame:-4}); return '你放走了三个人，被人看见了。回去的路上，没人跟你说话。'; } return '你放走了几个。册子上少了三个名字，没人追究。'; } },
        { t:'装病退出这次任务', r:s => { s.add({fars:2,will:1,fame:-2}); return '你留在营地。晚上他们回来，谁也没提白天的事。'; } }
      ]
    },

/* 切尔诺伯格 · 收治区旁 */
    {
      id:'place_chernobog_ward', cities:['切尔诺伯格'], settlement:['mobile', 'town'], w:6, once:true,
      cond:s => s.country==='乌萨斯' && s.place==='切尔诺伯格' && s.year<=1096 && s.age>=15,
      text:s => '收治区的围栏外蹲着几个人，等里面的人把药递出来。哨塔上的灯每三十秒扫一次。',
      choices:[
        { t:'替他们把药递进去', r:s => { s.add({will:3,fame:1}); if (s.chance(0.3)) { s.add({vit:-4}); s.expose(6); return '你被搜了身。药没送进去，手上多了几道口子。'; } return '你把药从铁丝网的破口塞进去。里面的人说了声谢谢，很轻。'; } },
        { t:'把这事报给哨塔', r:s => { s.add({wealth:1,fame:-3}); s.flag('informer'); return '哨塔的人下来带走了两个。你拿到了赏钱，走的时候没回头。'; } },
        { t:'走开，别惹麻烦', r:s => { s.add({know:1,will:-1}); return '你快步走过去了。那个破口一直在你脑子里。'; } }
      ]
    },

    {
      id:'infected_sweep', w:7, once:false,
      cond:s => s.infected && s.age>=16 && ['乌萨斯','维多利亚'].includes(s.country) && !careerIn(['内卫','干员','军人'])(s) && inYears(1096, 1103)(s),
      text:s => s.country === '维多利亚' ? '巡警按名册查证件。名单是提前写好的，念到名字的人被叫到一边。' : '纠察在挨户清查，说是查证件。名单是提前写好的，念到名字的人被带出去。',
      choices:[
        { t:'从后门走', r:s => { s.add({fars:3,vit:-2}); s.expose(4); if (s.risk(0.15)) { s.add({fame:-2,wealth:-2}); return '你从后门出去，正撞上另一队。东西被收了，人挨了两下。'; } return '你从后门出去，绕着走了一整条街。'; } },
        { t:'把证件递上去', r:s => { s.add({will:2,know:1}); if (s.risk(0.25)) { s.add({vit:-4,wealth:-3}); return '他看完证件，让你跟他走一趟。三天后你被放出来。'; } return '他看了很久，把证件还给你，挥手让你过去。'; } },
        { t:'把邻居家的孩子藏起来', roles:['civilian','student','noble','infected','retired'], r:s => { s.add({fame:3,will:3,vit:-2}); if (s.risk(0.2)) { s.add({fame:-3,wealth:-2}); return '藏人的事被发现了。你被带去问了话，孩子被带走。'; } return '你把孩子塞进夹墙。清查的人进来转了一圈。'; } }
      ]
    }
];


                                                  




/* 乌萨斯事件：矿工与矿区（配额、塌方、起义矿工、雷尔金、远北矿区）（23 个事件） */
const URSUS_EVENTS_MINE             = [
{
      id:'ursus_quota', w:10, once:true, pri:1,
      cond:s => s.career==='矿工' && s.country==='乌萨斯' && s.year<=1102 && s.age>=13,
      text:s => '定额又提了。工头说这是「为了帝国」，说完他自己先笑了一声，然后让你签字。',
      choices:[
        { t:'签。多下一趟井而已', r:s => { s.add({wealth:2,vit:-3}); s.expose(8); return '你签了。多出来的钱刚好够买一双不漏水的靴子。'; } },
        { t:'按老规矩干，不加', r:s => { s.add({will:2,wealth:-1,fame:-1}); return '你按老规矩。月底工钱少了一截，没人解释。'; } },
        { t:'带头把人都叫住', r:s => { s.flag('quota_strike'); s.add({fame:4,will:3,wealth:-2}); if (s.chance(0.3)) { s.add({vit:-6}); s.flag('wanted'); return '纠察来得比矿灯快。你被带走问了两天话，出来时少了半颗牙。'; } return '全队跟着你停了工。定额后来改回去了，你的名字也被记住了；班还得接着上。'; }, when:s => s.age>=16 && s.year - s.careerSince >= 2 },
        { t:'跟着停，但没出头', r:s => { s.add({will:2,wealth:-1}); return '你跟着停了半天。有人在前头喊，你没应声；定额还是涨了。'; }, when:s => !(s.age>=16 && s.year - s.careerSince >= 2) },
  { t:'给工头递点东西', r:s => { if (s.stats.wealth>=1) { s.add({wealth:-1,will:1}); return '你塞了两瓶酒。定额照涨，但你的名字被挪到了下一批。'; } s.add({will:1}); return '你连一瓶酒都凑不出。工头看你的眼神很客气，也很清楚。'; } }
      ]
    },
{
      id:'ursus_mine_1101', w:8, once:true, must:1101, month:7,
      cond:s => s.country==='乌萨斯' && s.year>=1101 && careerIn(['矿工','流民','拾荒','工人'])(s),
      text:s => '矿脉枯了。是真的枯了——井下的灯还亮着，可石头里已经没有东西了。上头说这是谣言，说再造谣就送去北方。',
      choices:[
        { t:'去北方，听说那边还在挖', r:s => { s.add({vit:-4,will:3}); s.expose(10); if (s.chance(0.2)) { s.die('死在北方的矿井里，没人把名字带回来'); return '你没能回来。'; } return '你去了北方。那里确实还在挖，挖的是人。'; } },
        { t:'跟着罢工的人走', r:s => {
          if (s.age < 15) { s.add({will:2,fars:1}); return '队伍里有人回头看了你一眼，把你拦下：你还太小，留下。你站在矿口，看他们走远。'; }
          s.flag('strike'); s.setCareer('起义矿工',0); s.place='远北矿区'; s.add({fame:5,will:4,wealth:-2}); if (s.chance(0.3)) { s.add({vit:-8,fame:-2}); return '第四军把队伍截住了。你活了下来，但那一夜之后，你不太愿意说起。'; } return '你们走了一路，喊了一路。后来上面改了说法，说是「误会」。从那天起，你不再下井。'; } },
        { t:'收拾东西，换个地方活', r:s => { s.exile(); s.add({will:3,wealth:-3}); return '你把能卖的都卖了，买了一张往南的车票。矿上的事，从此跟你没关系。'; } }
      ]
    },
{
      id:'ursus_mine_picket', settlement:['town','wild'], w:7, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='矿工' && atPlace(['远北矿区', '乡下', '新城'])(s) && s.year<=1102 && s.age>=17,
      text:s => '纠察队在井口设了卡：体检没过的一律调去最深的那条巷道，那儿给的钱多一倍。可这井里一半的人都有病，只是没人手上拿着牌子——他们本来就是被派下来的人。',
      choices:[
        { t:'照旧下井，别多话', r:s => { s.add({vit:-2,will:2}); s.expose(4); return '你照旧下去。最深的那条巷道热得像炉子，没人待得久。'; } },
        { t:'把牌子亮出来，要求换班', r:s => { s.add({fame:1,will:2}); if (s.chance(0.4)) { s.add({vit:-3}); return '你亮了牌子。纠察看了你一眼，说：那就下去吧，下面缺人。'; } return '你亮了牌子。他们把你调去了地面，工钱少了一半。'; } },
        { t:'干脆不上工', r:s => { s.add({wealth:-2,will:3}); return '你没去。工头记了你一笔，说这个月的口粮自己想办法。'; } },
        { t:'给纠察塞两包烟', r:s => { s.add({wealth:-1,know:1,fame:1}); return '烟塞过去，卡就松了。你被排进了浅一点的班次。'; } }
      ]
    },
{
      id:'ursus_miners_guerrilla', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.year===1101 && careerIn(['矿工','流民','拾荒'])(s) && s.age>=17 && atPlace(['远北矿区','新城','乡下','乌卡边境','无名小镇'])(s),
      text:s => '矿上把人分成了两拨：一拨往南走，一拨留下。留下的人把矿灯改成了信号灯，挂在没人走的矿道口。',
      choices:[
        { t:'留下，跟着走', r:s => { s.setCareer('游击队员',0); s.flag('miners'); s.add({fame:4,will:4,vit:-2}); return '你留下了。第一次出击只炸了一段铁轨，回来的时候少了一个人。'; } },
        { t:'往南走', r:s => { s.exile(); s.add({will:2,wealth:-2}); return '你跟着队伍往南。走的时候回头看，矿灯还在一闪一闪。'; } }
  ]
    },
{
      id:'ursus_far_north_night', w:7, once:true,
      /* 下井是矿上的活：学生、贵族、坐办公室的都不该触发 */
      cond:s => s.country==='乌萨斯' && atPlace(['苔原', '远北矿区'])(s) && s.age>=14 &&
                s.estate!=='贵族' && careerIn(['矿工','工人','流民','拾荒'])(s),
      text:s => '极夜里看不见太阳，只有矿灯和换班的时间。有人说这地方一年只有两种天：黑的，和不太黑的。',
      choices:[
        { t:'下井，多挣一班', r:s => { s.add({wealth:2,vit:-3}); s.expose(8); return '你多下了一班。上来的时候，有人问你今天是几号，你答不上来。'; } },
        { t:'跟人换班，去地面透口气', r:s => { s.add({will:3,know:1}); return '你在地面站了半小时。天上什么都没有，但你知道那是天。'; } },
        { t:'去听那个讲道的人', r:s => { s.add({will:2,fame:1}); return '矿上那个讲道的人说，极夜总会过去。你听了，没全信，但记住了。'; } }
      ]
    },
{
      id:'place_farwell_collapse', cities:['远北矿区'], settlement:['town','wild'], w:7, once:true, season:[3,0],
      cond:s => s.country==='乌萨斯' && s.place==='远北矿区' && s.age>=16,
      text:s => '井口那边一声闷响，接着是哨子。有人喊三号巷道塌了，下面还有人。',
      choices:[
        { t:'跟着下去挖', r:s => { s.add({vit:2,will:4,fame:2}); if (s.chance(0.25)) { s.add({vit:-8}); s.expose(5); return '你被抬上来的时候，耳朵里全是嗡嗡声。挖出来三个人，活着两个。'; } return '你们挖了一夜。最后抬上来的人，有一个还在动。'; } },
        { t:'去叫救护', r:s => { s.add({fars:2,know:2,fame:1}); return '你跑去叫人，来回跑了四趟。救护车到的时候，井口已经围满了人。'; } },
        { t:'别下去，等专业的人', r:s => { s.add({will:-2,know:1}); return '你站在井口边上。下面有人在喊，声音越来越小。'; } }
      ]
    },
{
      id:'chain_ursus_mine', w:6, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='矿工' && s.careerTier>=1 && s.stats.vit>=45 && s.age>=28,
      text:s => '帝国要把一处枯了的矿场转手。价钱很低，条件是你得把还留在那儿的人一并「安置」。',
      choices:[
        { t:'接下来', r:s => { s.add({wealth:5,fame:3,will:2}); s.flag('mine_owner'); return '你签了字。矿场归你了，人也归你了。'; } },
        { t:'只接矿，不接人', r:s => { s.add({wealth:2,fame:-2,will:1}); return '你说人归帝国。对方笑了一下，说：那这个价就不行了。最后还是照你的意思办了。'; } },
        { t:'不接', r:s => { s.add({will:2,know:1}); return '你没接。那座矿场后来被填了，人也散了。'; } }
      ]
    },
{
      id:'miner_uprising', w:8, once:true, pri:1, settlement:['town','wild'],
      cond:s => s.country==='乌萨斯' && careerIn(['矿工','工人'])(s) && atPlace(['远北矿区','新城','无名小镇','布列斯克','乡下'])(s) && s.year===1101 && s.age>=18 && !s.has('strike'),
      text:s => '定额又提了，塌方也没人管。井口有人站出来说话，说再这样下去一个都活不成。他说自己叫雷尔金——后来大家才知道，那是个化名，谁站在那个位置，谁就叫雷尔金。',
      choices:[
        { t:'跟着罢工', r:s => { s.setCareer('起义矿工',0); s.flag('strike'); s.startCampaign('miner_camp'); s.add({will:4,fame:3,wealth:-2}); s.place='远北矿区'; return '你把矿灯挂在井口，没有再下去。三天后，来的人比你们想的多得多。'; }},
        { t:'不掺和，照常下井', r:s => { s.add({wealth:1,will:-2}); return '你照常下井。罢工的人被记了名字，你没被记。'; } },
        { t:'去告发那个带头的人', r:s => { s.flag('informer'); s.add({wealth:3,fame:-4,will:-2}); return '你说了。第二天井口的哨子响得比平时早，名单上少了几个名字。'; } }
      ]
    },
{
      id:'miner_march', w:9, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.has('strike') && s.career==='起义矿工' && s.year===1101 && s.age>=15 && atPlace(['远北矿区','圣骏堡','乌卡边境','乡下','无名村庄','无名小镇','新城'])(s),
      text:s => '队伍沿着铁路往圣骏堡走，人越走越多。有人放火烧了给队伍送过粮的村子，火光在后半夜还能看见。带队的说那是个疯子干的，可没人信。',
      choices:[
        { t:'继续走', r:s => { s.place='圣骏堡'; s.flag('strike_strict'); s.add({vit:-1,will:4,fame:2}); s.startCampaign('miner_camp'); return '你们走到城下。前面是关卡，后面是追兵，中间是一列停着的货车。'; }},
        { t:'把放火的人揪出来', r:s => { s.flag('strike_strict'); s.add({fame:3,will:3,vit:-2}); return '你们把他绑了，交给带队的。第二天队伍里少了三成的人——他们不认这个规矩。'; } },
        { t:'带上家人往南走', roles:['civilian','student','noble','infected','retired'], r:s => { s.leaveCareer(); s.setCareer('流民',0); s.flag('left_strike'); s.place='乡下'; s.add({fars:4,will:2}); return '你带着人往南走了。后来的事你是从别人嘴里听到的。'; } , when:s => s.place!=='乡下' }
      ]
    },
{
      id:'miner_last', w:9, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.has('strike_strict') && s.career==='起义矿工' && !s.has('miner_camp_done') && inYears(1101, 1103)(s) && s.age>=16,
      text:s => '队伍在涅瓦湖边停了下来。前面是集团军的阵地，炮口已经抬起来了。带队的把手里的东西举过头顶，说：愿意走的走，愿意留的，跟我往前。',
      choices:[
        { t:'跟着他往前', r:s => { s.add({vit:-6,fame:5,will:5}); s.flag('strike_martyr'); if (s.chance(0.45)) { s.die('死在涅瓦湖边的矿工队伍里'); return '你往前走，然后就没有然后了。'; } return '你们冲过去了。活着的人不到一半，可消息传出去了。'; } },
        { t:'把矿灯放下，往回走', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({fars:4,will:-2}); return '你把矿灯放在地上，转身往南。没有一个人骂你。'; } , when:s => s.place!=='乡下' },
        { t:'从侧面的冰面绕过去', r:s => { s.add({fars:4,vit:-3,will:2}); s.place='乡下'; s.flag('strike_scatter'); return '你带着十几个人从冰上绕了过去。冰裂了两次，最后一次没人掉下去。'; } , when:s => s.place!=='乡下' }
      ]
    },
{
      id:'relkin_rumor', w:7, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.year===1101 && s.age>=16 &&
                careerIn(['矿工','工人','流民','拾荒'])(s) && !s.has('strike'),
      text:s => '矿上有人传话：远北那边有个叫雷尔金的，带着人往边境走，说再这样下去一个都活不成。也有人说那名字是假的，谁站到那个位置，谁就叫雷尔金。',
      choices:[
        { t:'跟着去', r:s => { s.leaveCareer(); s.setCareer('起义矿工',0); s.flag('strike'); s.add({will:3,fame:2,wealth:-2}); s.place='乌卡边境'; return '你收拾了两件衣服就走了。走的时候没人送你，也没人拦你。'; } , when:s => s.place!=='乌卡边境' },
        { t:'先去看看再说', r:s => { s.add({fars:3,know:2}); return '你去了两天，看了两天，回来的时候什么也没说。'; } },
        { t:'去报告纠察', r:s => { s.flag('informer'); s.add({wealth:3,fame:-4}); return '你把话说了。第二天矿上多了两道岗，问的都是同一件事。'; } }
      ]
    },
{
      id:'ursus_collapse_witness', w:6, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && careerIn(['矿工','工人','起义矿工'])(s) && s.age>=16,
      text:s => '井下塌了一段。挖开的时候，里面三个人，两个还热着。你认识其中一个，上周还借过他的镐。',
      choices:[
        { t:'帮忙把人抬出来', r:s => { s.add({ will:-4, vit:-2, fame:1 }); return '你抬的是认识的那个。抬到井口，你才发现自己一直在跟他说话。'; } },
        { t:'站在井口看着', r:s => { s.add({ will:-3, fars:2 }); return '你站在井口，看着人一个个被抬上来。那天你没下去。'; } },
        { t:'回去接着干', r:s => { s.add({ will:-2, wealth:1, vit:-1 }); return '你回去接着干。工头说这才对，人死了，活还得有人干。'; } }
      ]
    },
{
      id:'miner_shaft', w:6, once:false, settlement:['town','wild'], jobs:['起义矿工'],
      cond:s => s.country==='乌萨斯' && s.career==='起义矿工' && s.age>=16 && atPlace(['远北矿区', '无名小镇', '新城', '布列斯克'])(s),
      text:s => '井口的人还没散。有人主张把绞车砸了，这样谁也别想再下井；也有人说砸了绞车，井底下的人就上不来了。',
      choices:[
        { t:'守住井口，不砸', r:s => { s.add({will:3,fame:2}); return '你守在绞车旁边。两边的人吵了一夜，谁也没动手。'; } },
        { t:'先下去把人带上来', r:s => { s.add({vit:-2,fame:3,will:2}); return '你坐绞车下去，带上来七个人。上来的时候，绞车被砸了一半。'; } },
        { t:'跟着砸', r:s => { s.add({fame:2,will:1,vit:-3}); return '绞车倒了。井底下还有人，但消息传出去，别的矿停了工。'; } }
      ]
    },
{
      id:'miner_ration', w:6, once:false, settlement:['town','wild'], jobs:['起义矿工'],
      cond:s => s.country==='乌萨斯' && s.career==='起义矿工' && s.age>=16,
      text:s => '仓库里还有粮，钥匙在把头手里。他把钥匙挂在腰上，吃饭睡觉都不摘。',
      choices:[
        { t:'去和他谈', r:s => { s.add({know:2,will:2}); return '谈了一夜。他最后说：开一半，剩下的留给下个月。'; } },
        { t:'夜里把锁撬了', r:s => { s.add({fame:3,vit:-1,will:2}); if (s.risk(0.2)) { s.add({fame:-3,vit:-3}); return '锁撬开了，人也来了。你被打了一顿，粮还是分了出去。'; } return '锁撬开了。第二天，队伍里多了几十个人。'; } },
        { t:'让大家再撑几天', r:s => { s.add({will:2,know:1}); return '你劝住了。第三天，把头自己把钥匙交了出来。'; } }
      ]
    },
{ id:'miner_shift_change', w:5, once:false, cond:s => s.country==='乌萨斯' && s.career==='起义矿工' && s.age>=16 && atPlace(['远北矿区', '无名小镇', '新城', '布列斯克'])(s),
      text:s => '班次表被改了。原来三班倒，现在两班，工钱没变。有人去问，回答是：不干就换人。',
      choices:[
        { t:'带头说不干', r:s => { s.add({fame:3,will:3,vit:-2}); if (s.risk(0.2)) { s.add({fame:-2,vit:-3}); return '你说不干。第二天，名单上少了三个名字。'; } return '你说了。第二天，班次表又改回去了。'; } },
        { t:'照上，先攒钱', r:s => { s.add({wealth:2,vit:-2}); return '你上了。钱攒下来一点，人也瘦了一圈。'; } },
        { t:'私下串几个人', r:s => { s.add({fars:2,know:2}); return '你找了几个信得过的人。大家都说再等等。'; } }
      ] },
{ id:'miner_flood', w:5, once:false, cond:s => s.country==='乌萨斯' && s.career==='起义矿工' && s.age>=16 && atPlace(['远北矿区', '无名小镇', '新城', '布列斯克'])(s),
      text:s => '巷道里进了水，抽水机停了两天。工头说再等等，水却涨到了膝盖。',
      choices:[
        { t:'带人下去堵', r:s => { s.add({vit:-3,fame:3,will:2}); if (s.risk(0.2)) { s.die('死在透水的巷道里'); return '水比想的大。你没能上来。'; } return '你们堵住了。上来的时候，浑身都是泥。'; } },
        { t:'先撤人', r:s => { s.add({fame:2,will:3}); return '你把人一个个叫上来。水漫过了机器。'; } },
        { t:'去找抽水机的零件', r:s => { s.add({fars:2,know:2,wealth:-1}); return '你跑了一整天，找到一台旧的。装上去，水退了一半。'; } }
      ] },
{ id:'miner_funeral', w:5, once:false, settlement:['town','wild'], cond:s => s.country==='乌萨斯' && s.career==='起义矿工' && s.age>=16 && atPlace(['远北矿区', '无名小镇', '新城', '布列斯克'])(s),
      text:s => '井口摆了七双靴子。按规矩，人没上来就埋靴子。念名字的人念到第三个，声音就哑了。',
      choices:[
        { t:'替他把名字念完', r:s => { s.add({will:3,fame:2}); return '你念完了七个名字。最后一个念错了一个字。'; } },
        { t:'去把靴子摆正', r:s => { s.add({fame:1,will:2}); return '你把靴子一双双摆正。摆到第五双的时候，手抖了。'; } },
        { t:'问这次是谁的责任', r:s => { s.add({know:2,fame:1,will:-1}); return '没人回答。念名字的人继续念。'; } }
      ] },
{
    id:'miner_quota_old', w:6, once:false, settlement:['town','wild'],
    cond:s => s.country==='乌萨斯' && s.career==='矿工' && atPlace(['远北矿区','新城','无名小镇','布列斯克','乡下'])(s) && inYears(1095, 1100)(s) && s.age>=16,
    text:s => '定额又往上提了一格。井下的支架还是去年那批，有几根已经弯了。工头说：先干着，等上面拨料。',
    choices:[
      { t:'照定额干', r:s => { s.add({wealth:1,vit:-2}); return '你干满了。上来的时候，手指头抖得端不住碗。'; } },
      { t:'自己找几根木头换上', r:s => { s.add({vit:-1,know:2,fame:1}); return '你和几个人换了支架。工头看见了，没说什么。'; } },
      { t:'跟工头说支架的事', r:s => { s.add({will:2,fame:1}); return '工头记在本子上。第二天，本子换了新的，那条没抄过去。'; } }
    ]
  },
{
    id:'miner_after_close', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='乌萨斯' && careerIn(['矿工','起义矿工','工人'])(s) && atPlace(['远北矿区','新城'])(s) && inYears(1102, 1103)(s) && s.age>=16,
    text:s => s.has('strike')
      ? '井口封了。你从北边回来，身上还穿着那件没换的棉衣。矿上的人看见你，先是没认出来，然后低下头。管事说：回来的先去登记，写过保证书的才能留下。'
      : '井口封了，牌子还挂着。留下的人改去拆设备，一天算半天的工钱。有人问以后怎么办，管事说：等通知。',
    choices:[
      { t:'留下拆设备', r:s => { s.add({wealth:1,vit:-1}); return '你拆了半个月。拆下来的东西装车运走，没人说运去哪。'; } },
      { t:'去别的矿碰运气', r:s => { s.add({fars:2,wealth:-1}); return '你走了三个矿区，两个也封了，一个只要熟练工。'; } },
      { t:'不干了，另找活路', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:2}); return '你把矿灯交了回去。交的时候，灯还是热的。'; } }
    ]
  },
{
    id:'miner_aftermath', w:7, once:true, pri:2,
    cond:s => s.country==='乌萨斯' && atPlace(['远北矿区','新城','无名小镇','布列斯克','乡下'])(s) && (s.has('strike_martyr') || s.has('strike_scatter') || s.has('left_strike')) && inYears(1101, 1103)(s) && s.age>=16,
    text:s => s.has('strike_martyr')
      ? '涅瓦湖那一场之后，活下来的人各自散了。通缉的名单贴在各个矿区的墙上，你的名字在第三张。有人劝你往南走，说那边查得松。'
      : '你们从冰面上绕出来，走了三天才敢生火。后来听说正面冲的人没剩几个。回去的路上，没人愿意提那天的事。',
    choices:[
      { t:'往南走，改名换姓', r:s => { s.place='乡下'; s.add({fars:3,will:2,wealth:-2}); s.flag('left_strike'); return '你往南走了。新的地方没人问你从哪来，你也就不提。'; } },
      { t:'回去把活着的人找齐', r:s => { s.add({fame:3,will:3,vit:-2}); if (s.chance(0.25)) { s.add({vit:-4}); return '你找了半个月，找齐十一个人，其中一个伤重没撑住。'; } return '你把人一个个找回来。名册上，最后是二十三个。'; } },
      { t:'不干了，回矿上去', r:s => { s.leaveCareer(); s.setCareer('矿工',0); s.add({will:1,fars:1}); return '你回去下井。工头看了你一眼，说：就当没这回事。'; } }
    ]
  },
{
    id:'miner_blacklist', w:6, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && s.has('strike') && careerIn(['矿工','起义矿工'])(s) && atPlace(['远北矿区','新城','无名小镇','布列斯克'])(s) && inYears(1102, 1103)(s) && s.age>=16,
    text:s => '矿区开始登记：去年冬天不在矿上的人，一律要写一份说明。写不完的，名字被划到另一张纸上。',
    choices:[
      { t:'照实写', r:s => { s.add({will:2,wealth:-1}); return '你写了。交上去之后，工头把你的班次往后调了一格。'; } },
      { t:'说自己一直在矿上', r:s => { s.add({know:2,fars:2}); if (s.chance(0.3)) { s.add({fame:-3,wealth:-2}); return '有人替你作证，也有人当场指出来。最后罚了钱。'; } return '没人追问。那张纸被压在最底下。'; } },
      { t:'不写，收拾东西走', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({fars:3,will:2}); return '你没写。第二天早上，你背着包出了矿区。'; } }
    ]
  },
{
    id:'miner_heard', w:7, once:true, pri:2,
    cond:s => s.country==='乌萨斯' && atPlace(['乡下','无名村庄','新城','远北矿区'])(s) && s.has('left_strike') && inYears(1101, 1103)(s) && s.age>=16,
    text:s => '你带着家人往南走，走到第三个村子时，听到了涅瓦湖的事。说的人讲得很乱：有人说是屠杀，有人说是冲过去了。你问是谁带的头，他说：不知道，反正没回来。',
    choices:[
      { t:'回去看看', r:s => { s.place='远北矿区'; s.add({fars:3,will:3,vit:-2}); if (s.chance(0.2)) { s.add({vit:-4,fame:-1}); return '你回去了。矿区的墙上贴着名单，你的名字不在上面。'; } return '你回去了一趟。井口还封着，有人在拆设备。'; } },
      { t:'接着往南走', r:s => { s.add({fars:2,will:2}); return '你没回头。后来的很多年，你都记得那个说消息的人的语气。'; } },
      { t:'把听到的记下来', r:s => { s.add({know:3,fame:1}); s.flag('strike_record'); return '你找了个识字的，把听来的都写下来。写到一半，他说不敢再写了。'; } }
    ]
  },
{
      id:'ursus_north_mine', w:9, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.year===1101 && s.month===10 && s.age>=16 &&
                careerIn(['矿工','工人','学者','术师'])(s) && !atPlace(['切尔诺伯格','泽尔格勒'])(s),
      text:s => '远北中心矿区那边出了事：一个矿场十几天没往上报数。矿上的车来招人，说去清点设备、接人回来，工钱按三倍算。听说罗德岛的医疗队也派了人，带着仪器先行了一步。',
      choices:[
        { t:'上车', r:s => { s.place='远北矿区'; s.startCampaign('north_mine'); s.add({will:1}); return '车开了两天。越往北，路越白。'; } },
        { t:'问清楚那边到底出了什么事', r:s => { s.add({know:3,fars:2}); return '招工的人说：矿场十几天没报数。别的一句也不肯多说。'; } },
        { t:'不去', r:s => { s.add({will:1,fars:1}); return '你没去。后来那趟车回来的人，少了一半。'; } }
      ]
    }
];


                                                  




/* 乌萨斯事件：杂项（次长之路、清剿之后）（2 个事件） */
const URSUS_EVENTS_MISC             = [
{
      id:'chain_ursus_bureau', w:5, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='文官' && s.careerTier>=1 && s.stats.fame>=25 && inYears(1090, 1102)(s),
      text:s => '部里空出一个位置。有人替你说了话，也有人在背后说了另一套。你要走哪一条？',
      choices:[
        { t:'按规矩走，把履历摆出来', r:s => { s.add({fame:4,know:3,will:2}); s.careerTier = 3; s.flag('bureau_chief'); return '你的履历摆了一桌子。会开完，位置是你的。'; } },
        { t:'找人递话', r:s => { s.add({wealth:-3,fame:2}); if (s.chance(0.5)) { s.careerTier = 3; s.flag('bureau_chief'); return '话递到了。位置到手，你也欠了一份人情。'; } return '钱花了，话没递到。位置给了别人。'; } },
        { t:'不争，等下一次', r:s => { s.add({will:3,know:1}); return '你没争。下一次空位是两年后，那时候你已经不想走了。'; } }
      ]
    },
{
      id:'ursus_after_purge', w:7, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.has('purged') && inYears(1094, 1103)(s) && s.age>=18,
      text:s => '那天清掉的「污染点」里，有一间屋子，桌上还摆着没吃完的饭。你回到营地，洗手洗了三遍，还是觉得有味道。',
      choices:[
        { t:'跟人去喝酒', r:s => { s.add({ will:-3, wealth:-1, vit:-1 }); return '你喝到半夜。有人开始说笑，你跟着笑，笑完更难受。'; } },
        { t:'找个人把过程说一遍', r:s => { s.add({ will:-2, know:2 }); return '你说了一遍。听的人没插话，最后只说：以后别说这些。'; } },
        { t:'什么也不说，照常睡', r:s => { s.add({ will:-4 }); return '你躺下，闭眼。那间屋子里的桌子，比什么都清楚。'; } }
      ]
    }
];


                                                  




/* 乌萨斯事件：整合运动（招募、进维多利亚、回乌萨斯、切城、1102）（17 个事件） */
const URSUS_EVENTS_REUNION             = [
{
      id:'reunion_join', w:8, once:true,
      cond:s => s.country==='乌萨斯' && s.infected && inYears(1096, 1099)(s) && s.age>=14 && !s.has('reunion') && !careerIn(['整合运动','游击队员','图林追随者'])(s),
      text:s => '营地外来了几个人，袖子上缝着橙色的布条。他们说，感染者不该这样活着，问你要不要一起走。',
      choices:[
        { t:'跟他们走', r:s => { s.setCareer('整合运动',0); s.flag('reunion'); s.place = (s.year >= 1096 ? '切尔诺伯格' : '乡下'); s.add({fame:4,will:3,wealth:-1}); if (s.chance(0.25)) { s.add({vit:-6}); return '你跟着走了。第一场冲突里你丢了半只耳朵，也第一次觉得自己不是一个人。'; } return '你跟着走了。队伍里什么人都有，很多人连名字都不说。'; } },
        { t:'留下来，家里还有人', r:s => { s.add({will:3,fame:-1}); return '你没走。他们也没多劝，只是留了一小袋药。'; } },
        { t:'去纠察那儿说一声', r:s => { s.add({wealth:2,fame:-5,will:-2}); s.flag('informer'); return '你说了。那几个人第二天就没再出现。赏钱不多，够吃两个月。'; } }
      ]
    },

    {
      id:'reunion_recruit', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.infected && s.age>=14 && inYears(1094, 1096)(s) && !s.has('reunion') && !careerIn(['整合运动','游击队员','图林追随者'])(s),
      text:s => s.place === '切尔诺伯格'
        ? '巷子里有人递给你一张纸，上面画着一个橙色的袖标。他说：他们要把我们清出去，你打算怎么办。'
        : '有人在你门口放了一张纸，上面画着一个橙色的袖标。下面写着一行字：感染者也有活路。',
      choices:[
        { t:'去', r:s => { s.setCareer('整合运动',0); s.flag('reunion'); s.place = (s.year >= 1096 ? '切尔诺伯格' : '乡下'); s.add({will:4,fame:2,wealth:-1}); return '你去了。领到的第一件东西是一个橙色袖标，第二件是一把刀。'; } },
        { t:'不去，但把纸收着', r:s => { s.add({know:2,will:1}); s.flag('reunion_symp'); return '你把纸叠好，塞进墙缝。那张纸后来一直没扔。'; } },
        { t:'把纸交给纠察', r:s => { s.add({wealth:1,fame:-3}); s.flag('informer'); return '纠察收下纸，问了几个名字。你说了两个，第三个咽了回去。'; } }
      ]
    },

    {
      id: 'reunion_selfhelp', w: 9, once: true, pri: 1,
      cond: s => s.country === '乌萨斯' && s.infected && inYears(1093, 1094)(s) && s.age >= 14 && !s.has('reunion'),
      text: s => '起初不是什么组织。几个感染者凑钱租了间屋子，轮流买药、互相看着别死。门上没挂牌，来的人先问一句：你也是？',
      choices: [
        { t: '留下来帮忙', r: s => { s.flag('reunion'); s.setCareer('整合运动', 0); s.place = (s.year >= 1096 ? '切尔诺伯格' : '乡下'); s.add({ will: 3, fame: 2, wealth: -1 }); return '你留下了。药不够分，就先给咳得最厉害的那个。冬天过去时，屋里少了两张床。'; } },
        { t: '只送药，不入伙', r: s => { s.add({ know: 2, will: 2, wealth: -1 }); return '你把药送到门口就走。后来有人来找你，说屋里的人都被带走了。'; } },
        { t: '不沾这些事', r: s => { s.add({ fars: 2, will: 1 }); return '你退了出来。那间屋子的灯还亮过一阵子，再后来就黑了。'; } }
      ]
    },

    {
      id: 'reunion_camp', w: 9, once: true, pri: 1,
      cond: s => s.has('reunion') && s.career === '整合运动' && inYears(1094, 1096)(s) && s.age >= 14,
      text: s => '营地扎在废矿的背风处。来的人越来越多，有矿工、有学生、有从收治区跑出来的。白天练队形、修弩，晚上有人念名单——念的是这几个月死掉的人。',
      choices: [
        { t: '跟着塔露拉', r: s => { s.add({ will: 3, fame: 2, vit: 1 }); s.place = (s.year >= 1096 ? '切尔诺伯格' : '乡下'); s.flag('reunion_core'); return '你被编进了她的直属队。她走过队列时不看人，只看鞋。有人小声说，她眼睛里有时候不像她自己。'; } },
        { t: '做后勤，抬伤员', r: s => { s.add({ know: 2, will: 2 }); s.place = (s.year >= 1096 ? '切尔诺伯格' : '远北矿区'); return '你留在后队。担架不够，就把门板卸下来。名单上的人名，有一半是你记的。'; } },
        { t: '找机会脱队', r: s => { s.add({ fars: 3, will: 1 }); if (s.chance(0.45)) { s.flag('deserter'); s.add({ vit: -4 }); s.setCareer('流民', 0); s.place = '乡下'; return '你半夜走了。走到第三天，被巡逻队追上来，打了一顿，扔在路边。'; } s.flag('left_reunion'); s.leaveCareer(); s.setCareer('流民', 0); s.place = '乡下'; return '你走了。没有告别，也没人拦你。'; } , when:s => s.place!=='乡下' }
      ]
    },

    {
      id: 'reunion_chernobog', w: 10, once: true, pri: 1, month: 12, must: 1096,
      cond: s => s.has('reunion') && s.career === '整合运动' && s.place === '切尔诺伯格' && s.year === 1096 && s.age >= 15,
      text: s => '十二月，命令下来了：进城，破坏动力层。有人问城里的人怎么办，传令的人说：那不是我们要管的事。你后来才知道，下这道命令的时候，说话的人已经不是原来那个人了。',
      choices: [
        { t: '照命令做', r: s => { s.add({ fame: 3, will: -3, vit: 1 }); s.place = '切尔诺伯格'; s.flag('reunion_fire'); s.startCampaign('chernobog'); return '你做了。动力室的门被炸开时，整座城的灯一起灭了一下。后来你听说，城没能挪开。'; }},
        { t: '只放火，不拦人', r: s => { s.add({ will: 2, fame: -1 }); s.place = '切尔诺伯格'; return '你在巷口放火，把跑出来的人往城外推。名单上没有这些人的名字，也没有你的。'; } , when:s => s.place!=='切尔诺伯格' },
        { t: '带着自己人先出城', r: s => { s.add({ fars: 3, will: 2, fame: -2 }); s.setCareer('流民', 0); s.place = '乡下'; s.flag('left_reunion'); return '你带着十几个人走了。走出很远还能看见那根黑柱。'; } , when:s => s.place!=='乡下' }
      ]
    },

    {
      id: 'reunion_collapse', w: 9, once: true, pri: 1,
      cond: s => s.has('reunion') && s.career === '整合运动' && inYears(1097, 1098)(s) && s.age >= 15,
      text: s => '那一夜之后，队伍散了。有人说塔露拉被抓了，有人说她被什么东西附了很多年、现在才被赶出来。九把还愿意走的人聚到一起，说：想走的走，想留的，跟我去下一个城。',
      choices: [
        { t: '跟九走', r: s => { s.add({ will: 3, fame: 2 }); s.place = '乡下'; s.flag('reunion_second'); return '你站到了九那边。她不多话，只问了一遍：还信这个吗。你点了头。队伍往西走，过边境的时候还在减人。'; } },
        { t: '留下，守着这块地', r: s => { s.setCareer('流民', 0); s.place = '乡下'; s.flag('left_reunion'); s.add({ will: 3 }); return '你留下了。城里后来立了碑，碑上没写你们的名字。'; } , when:s => s.place!=='乡下' },
        { t: '散伙，各过各的', r: s => { s.setCareer('流民', 0); s.place = '乡下'; s.flag('left_reunion'); s.add({ fars: 3 }); return '你走了。走的时候没人问你去哪，你也没问别人。'; } , when:s => s.place!=='乡下' }
      ]
    },

    {
      id:'reunion_to_victoria', w:8, once:true, pri:1,
      cond: s => s.has('reunion_second') && s.career === '整合运动' && s.country === '乌萨斯' && s.year === 1098 && s.age >= 16,
      text: s => '夏天，队伍进了维多利亚。九说：先找伦蒂尼姆，那里在打仗，打仗的地方总缺人。',
      choices: [
        { t: '跟着进城', r: s => { s.country = '维多利亚'; s.district = ''; s.place = '伦蒂尼姆'; s.settlement = 'town'; s.add({ will: 2 }); return '你们进了城。城墙上站着的不是维多利亚的旗。'; } },
        { t: '留在边境接应', r: s => { s.place = '乌卡边境'; s.add({ fars: 2, know: 1 }); return '你留在边境。每天有人来，每天也有人走。'; } },
        { t: '在这里散伙', r: s => { s.leaveCareer(); s.setCareer('流民', 0); s.flag('left_reunion'); s.add({ fars: 3 }); return '你把袖标摘了。九看了你一眼，没说什么。'; } }
      ]
    },

    {
      id:'reunion_return', w:8, once:true, pri:1,
      cond: s => (s.country === '乌萨斯' || s.country === '维多利亚') && s.has('reunion_second') && s.career === '整合运动' && inYears(1098, 1099)(s) && s.age >= 16,
      text: s => s.country === '维多利亚'
        ? '维多利亚的仗打完了。这座城留不住人——城里的人怕你们，城外的人躲你们。'
          + (s.has('reunion_rescue') ? '塔露拉被接回来之后，话比从前少。' : '')
          + '九说：回乌萨斯吧，乌卡边境还有一块没人要的地。'
        : '边境的冬天过去了，队伍还在原地打转。九说：回乌卡边境吧，那里还有一块没人要的地。',
      choices: s => {
        const vic = s.country === '维多利亚';
        const out = [];
        if (vic) {
          out.push({ t: '跟着回乌萨斯', r: st => { st.country = '乌萨斯'; st.district = ''; st.place = '乌卡边境'; st.settlement = 'wild'; st.flag('uk_farm'); st.flag('new_reunion'); st.add({ will: 3, know: 2 }); return '你们往东走了一个冬天。到乌卡边境的时候，塔露拉和雷德已经在那里了。'; } });
          out.push({ t: '留在维多利亚', r: st => { st.flag('new_reunion'); st.add({ will: 2, fars: 2 }); return '你留下了。九没劝，只把袖标给你留了一块。'; } });
        } else {
          out.push({ t: '留在乌卡边境', r: st => { st.place = '乌卡边境'; st.settlement = 'wild'; st.flag('uk_farm'); st.flag('new_reunion'); st.add({ will: 2, fars: 2 }); return '你留在了乌卡边境。九的队伍往东去了，你站在路口看到最后一面旗。'; } });
          out.push({ t: '回农庄去', r: st => { st.place = '乡下'; st.settlement = 'wild'; st.flag('left_reunion'); st.leaveCareer(); st.setCareer('流民', 0); st.add({ fars: 3, will: 2 }); return '你回了农庄。路过的人问你是不是当过兵，你说没有。'; } });
        }
        out.push({ t: '散伙', r: st => { st.leaveCareer(); st.setCareer('流民', 0); st.place = st.country === '维多利亚' ? '伦蒂尼姆' : '乡下'; st.flag('left_reunion'); st.add({ fars: 3, will: 2 }); return '你把袖标摘了。九点了点头，什么也没说。'; } });
        return out;
      }
    },

    {
      id:'reunion_guerrilla', w:9, once:true, pri:1,
      cond:s => s.has('reunion') && s.career==='整合运动' && inYears(1094, 1095)(s) && s.age>=14,
      text:s => '这半年你们没在一个地方待满过十天。白天藏在废窑里，晚上走。有人在墙上画了橙色的记号，第二天就被刮掉了，第三天又画上去。',
      choices:[
        { t:'跟着小队走', r:s => { s.add({vit:-1,will:3,fame:1}); s.place='乡下'; return '你们走过七个村子。有人给饭，有人关门，有人去报了官。'; } },
        { t:'留下来做联络', r:s => { s.add({know:2,fars:2}); s.place='远北矿区'; s.flag('reunion_contact'); return '你留下做联络。名单记在脑子里，不落纸。'; } },
        { t:'趁还没闹大，走', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.flag('left_reunion'); s.add({fars:3,will:2}); s.place='乡下'; return '你走了。后来听说那支小队没剩几个人。'; } }
      ]
    },

    {
      id:'reunion_rescue', w:9, once:true, pri:1,
      cond:s => s.has('reunion_second') && s.career==='整合运动' && s.year===1098 && s.age>=16,
      /* 语料：1098 年九率残部袭击罗德岛本舰，把被羁押的塔露拉夺走；她此后的身份是整合运动的「囚犯」，要给感染者一个交代。 */
      text:s => '九说要去做一件事，成了就还有得打，不成就是白死。后来才知道那件事是去夺人——塔露拉还被罗德岛羁押着。船太大，能上去的人不多，能下来的更少。',
      choices:[
        { t:'跟着去', r:s => { s.flag('reunion_rescue'); s.add({vit:-3,will:4,fame:3}); if (s.chance(0.35)) { s.add({vit:-5}); s.expose(6); return '你去了。回来的路上少了四个人，其中一个替你挡了一下。'; } return '你去了。人是夺回来了，可她走下舷梯的时候，眼睛把每个人都过了一遍，像在认罪人。'; } },
        { t:'不去，留下看家', r:s => { s.add({will:2,know:1}); return '你留下看营地。回来的人没说话，先把旗子收了下来。'; } },
        { t:'趁这一夜走掉', r:s => { s.flag('left_reunion'); s.leaveCareer(); s.setCareer('流民',0); s.add({fars:4,will:2}); return '你走了。第二天听说他们成了，也听说死了不少人。'; } }
      ]
    },

    {
      id:'reunion_talulah', w:9, once:true, pri:2, after:['E:reunion_guerrilla'],
      /* 先有乡野游击（reunion_guerrilla），才有「往城里去」 */
      cond:s => s.country==='乌萨斯' && inYears(1095, 1096)(s) && s.age>=15 &&
                s.career==='整合运动' &&
                atPlace(['乡下', '无名村庄', '无名小镇', '远北矿区', '布列斯克', '乌卡边境'])(s),
      text:s => '队伍里传开一件事：塔露拉要带人往城里去。有人说她会把感染者聚起来，有人说她只是想找个能活的地方。出发那天，她把名字一个个念过去。',
      choices:[
        { t:'跟着她走', r:s => { s.flag('talulah'); s.place='切尔诺伯格'; s.add({will:3,fame:1}); return '你跟着走了。走到城下的时候，队伍已经比出发时多了三倍。'; } },
        { t:'留在原地，继续联络', r:s => { s.add({fars:2,know:1}); s.flag('reunion_contact'); return '你留了下来。后来城里的消息一条条传回来，都是坏消息。'; } },
        { t:'退出队伍', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.flag('left_reunion'); s.add({fars:3,will:1}); return '你把袖标摘了下来。谁也没拦你。'; } }
      ]
    },

    {
      id:'reunion_longmen', w:8, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.has('talulah') && s.place==='切尔诺伯格' && s.year===1097 && s.month===1 && s.age>=15,
      text:s => '城里的事完了，队伍分成两拨：一拨要往龙门去，那边有接应；一拨留下来，把还困在废墟里的人往外挖。塔露拉没说话，只让各人自己选。',
      choices:[
        { t:'跟着去龙门', r:s => { s.flag('longmen'); s.add({fars:2,will:2}); return '你跟着去了龙门。边境线上查得很严，队伍又少了一半。'; } },
        { t:'留下来挖人', r:s => { s.flag('relief'); s.add({vit:-2,fame:3,will:3}); if (s.risk(0.2)) { s.add({vit:-4}); return '你在废墟里挖了半个月，被落石砸断了一根骨头。'; } return '你挖出来二十几个人。有人问你叫什么，你说不用记。'; } },
        { t:'去投罗德岛', r:s => { s.leaveCareer(); s.setCareer('干员',0); s.flag('rhodes'); s.flag('rhodes_join'); s.add({know:3,will:2,fame:1}); return '你找到那家医药公司。他们先问你有没有病，再问你会做什么。你说会走路、会搬东西、会闭嘴。'; } },
        { t:'离开队伍', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.flag('left_reunion'); s.add({fars:3}); return '你走了。后来听说那两拨人各走各的路，都没走成。'; } }
      ]
    },

    {
      id:'reunion_patriot', w:8, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.place==='切尔诺伯格' && s.has('talulah') && (s.has('longmen') || s.has('relief')) && s.year===1097 && s.month===1 && s.age>=15,
      text:s => '城前，爱国者一个人挡住整条街。他手里一把长兵器，身后是列好阵的感染者；街那头是罗德岛的阵线。有人喊他的名字，他没应。后来才知道，他早就不打算活着走出这片雪。',
      choices:[
        { t:'跟着往上冲', r:s => { s.add({vit:-4,fame:4,will:4}); if (s.risk(0.35)) { s.die('死在阵线上'); return '你跟着往前冲。对面的阵线压过来时，你没退开。'; } return '你们冲了三次。第三次，他倒下了。'; } },
        { t:'绕开他，去控制塔', r:s => { s.flag('saw_patriot'); s.add({fars:3,know:2}); return '你们从侧翼绕过去。回头时，他还在原地，一个人对着一整片人。'; } },
        { t:'带着伤号往后撤', r:s => { s.add({fame:2,will:2}); return '你把人一个个拖回来。那边还在打，打到天黑。'; } }
      ]
    },

    {
      id:'reunion_black_snake', w:7, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.place==='切尔诺伯格' && s.has('talulah') && (s.has('longmen') || s.has('relief')) && s.year===1097 && s.month===1,
      text:s => '爱国者倒下之后，队伍一路退到城中心。控制塔顶上的光变了颜色。你抬头看见一个女孩举着剑，塔露拉站在她对面——可塔露拉说话的声音不像她自己的。那不是塔露拉，那是盘在她身上的东西。',
      choices:[
        { t:'往火光那边去', r:s => { s.flag('saw_black_snake'); s.add({vit:-3,know:3,will:2}); if (s.risk(0.3)) { s.die('死在切城的火里'); return '你往那边走。走到一半，整条街塌了下来。'; } return '你走近了一点，看见一个女孩举着剑，另一个身影在火里笑。你没有再往前。'; } },
        { t:'先救附近的人', r:s => { s.add({fame:3,will:3,vit:-1}); return '你没往那边去。你把楼里的人一个个拖出来，天亮时，城中心那边已经没有声音了。'; } },
        { t:'离开，这已经不是我的仗了', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:1}); return '你走了。走出城门的时候，背后还在响。'; } }
      ]
    },

{ id:'reunion_oath_early', w:5, once:false, cond:s => s.country==='乌萨斯' && s.career==='整合运动' && inYears(1096, 1099)(s) && s.age>=16,
      text:s => '入队要念一段话。念完，有人把橙色布条系在你手腕上，说：别弄丢。',
      choices:[
        { t:'系紧一点', r:s => { s.add({will:3,fame:1}); return '你系得很紧。布条磨手，但没掉过。'; } },
        { t:'问这段话是谁写的', r:s => { s.add({know:2,fars:2}); return '有人说是塔露拉写的，有人说是抄来的。你也没再问。'; } },
        { t:'不系，揣进兜里', r:s => { s.add({fars:2,will:1}); return '你把布条收起来。需要的时候再拿出来。'; } }
      ] }
  ,

  /* 泽尔格勒之后：乌卡边境的农庄（1102 年二月起） */
  {
    id:'reunion_merged_force', w:7, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && s.has('reunion_merge') && s.career==='整合运动' && s.year===1102 && s.month>=2 && s.age>=16
      && atPlace(['泽尔格勒','乌卡边境','乡下','苔原','无名村庄','新城'])(s),
    text:s => '泽尔格勒之后，乌卡边境的农庄被集团军捣毁了。九带着剩下的人退进西边的山林，被围了十几天；塔露拉回援的时候，雪已经开始化了。有人问：接下来去哪。',
    choices:[
      { t:'跟着去圣骏堡', r:s => { s.flag('to_capital'); s.place='圣骏堡'; s.add({will:3,fame:2}); return '队伍往圣骏堡走。路上有人加入，也有人悄悄离开。'; } },
      { t:'留在农庄种地', r:s => { s.flag('farm_life'); s.place='乌卡边境'; s.add({will:2,know:2,vit:1}); return '你留下了。第二年开春，农庄的麦子出得比想象中好。'; } },
      { t:'带自己的人走', r:s => { s.flag('reunion_splinter'); s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({fars:3,fame:1}); return '你带走了十几个人。塔露拉看着你们走，没有拦。'; } }
    ]
  }
  ,

  /* 新乌萨斯成立之后：这面旗往哪放（1102 年春） */
  {
    id:'reunion_exodus', w:7, once:true, pri:2,
    cond:s => s.country==='乌萨斯' && s.year===1102 && s.month>=4 && s.month<=6 && s.age>=16
      && (s.has('to_capital') || s.has('farm_life') || s.has('uk_farm') || s.has('left_reunion') || s.has('reunion_splinter') || s.has('new_reunion')),
    text:s => {
      if (s.has('to_capital')) return '新乌萨斯的牌子挂上去了。图林站到台前，底下有人喊她的名字，也有人喊她从前用过的称呼。整合运动的袖标还没收——有人说该收，有人说收了就什么都没有了。';
      if (s.has('farm_life') || s.has('uk_farm')) return '新乌萨斯成立的消息传到农庄。有人想回去，有人不想。地里的麦子刚出苗，谁走了都要少一双手。';
      return '新乌萨斯成立之后，旧旗子不知道该往哪里挂。有人来问过你：还认不认这个袖标。';
    },
    choices:[
      { t:'去新政府做事', r:s => { s.leaveCareer(); s.setCareer('文官',0); s.district=''; s.place='圣骏堡'; s.settlement='town'; s.flag('new_ursus_join'); s.add({fame:2,know:3}); return '你去了。登记的人看到你袖子上的旧颜色，什么也没问。'; } },
      { t:'留在农庄', r:s => { s.place='乡下'; s.flag('farm_life'); s.add({will:3,fars:2,vit:1}); return '你留下了。春天犁地的时候，没人再提圣骏堡。'; } },
      { t:'把袖标收起来', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.flag('left_reunion'); s.add({fars:3,will:2}); return '你把袖标叠好，放进包底。后来它跟着你搬了三次家。'; } }
    ]
  }
  ,

  /* 见过那一战的人，后来听到的版本 */
  {
    id:'reunion_what_you_saw', w:6, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && s.career==='整合运动' && inYears(1098, 1099)(s) && s.age>=16 && (s.has('saw_patriot') || s.has('saw_black_snake')),
    text:s => s.has('saw_black_snake')
      ? '营地里在传那一夜的事，传的版本和你看见的不一样。有人说是一条龙烧了整座塔，也有人说塔上什么也没有。你没说话。'
      : '有人在讲爱国者是怎么倒下的，讲得比你知道的壮烈。你想说不是那样，可你也说不清到底是怎么样的。',
    choices:[
      { t:'把看见的说出来', r:s => { s.add({will:3,fame:2}); return '你说了。听的人沉默了一会儿，说：那也挺好。'; } },
      { t:'什么也不说', r:s => { s.add({fars:3,will:1}); return '你没说。后来那些版本越传越远，你也就懒得再纠正。'; } },
      { t:'离开这群人', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.flag('left_reunion'); s.add({fars:2,will:2}); return '你收拾了东西。走的时候，他们还在讲。'; } }
    ]
  }
  ,


  /* 整合运动：你在队伍里的位置 */
  {
    id:'reunion_positions', w:6, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && s.career==='整合运动' && inYears(1098, 1099)(s) && s.age>=16 && (s.has('reunion_contact') || s.has('reunion_core') || s.has('reunion_fire') || s.has('reunion_rear') || s.has('reunion_symp')),
    text:s => s.has('reunion_contact')
      ? '你做联络的这条线断过一次，又接上了。新来的名单里，有一半的名字你不认识。'
      : s.has('reunion_core')
        ? '你被叫去开会。会上说的都是别人听不懂的话：谁守哪条街，谁去换谁。'
        : s.has('reunion_fire')
          ? '火的事有人问起。你说你只是站在旁边看，问你的人笑了一下。'
          : '你一直在后面，抬伤员、搬东西。前面的人换了好几批，你还在。',
    choices:[
      { t:'继续做下去', r:s => { s.add({will:3,fame:1}); return '你继续做。名字没变，位置也没变。'; } },
      { t:'要求去前面', r:s => { s.add({vit:-2,fame:2,will:2}); if (s.risk(0.25)) { s.add({vit:-4}); return '你去了前面，也挂了彩。'; } return '你去了前面，干得比想的好。'; } },
      { t:'退到队伍外面', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.flag('left_reunion'); s.add({fars:3,will:1}); return '你退了出来。没有人来问你为什么。'; } }
    ]
  }

  ,

  /* 泽尔格勒：合流与入城（联合战役入口，1102.1 必发） */
  {
    /* 1102 年一月的泽尔格勒之战是史实：只要你在这个身份/地点里，就一定会撞上它（不该靠抽签）。 */
    id:'zerograd_joint_entry', w:12, once:true, pri:2, must:1102, month:1, jobs:['整合运动','矿工','工人','起义矿工','图林追随者'],
    /* 三种身份并列：塔露拉旗下的整合成员 / 城里的矿工工人 / 图林队伍的人。
       矿工一线要求在北原到新城一带；整合与图林本来就是流动队伍，不额外卡地点。 */
    cond:s => s.country==='乌萨斯' && s.age>=16 && s.year===1102 && s.month===1
      && (
        (s.career==='整合运动' && s.has('talulah'))
        || (s.career==='图林追随者' && s.has('tulin'))
        || (careerIn(['矿工','工人','起义矿工'])(s) && atPlace(['泽尔格勒','远北矿区','新城','乌卡边境','乡下','无名小镇'])(s))
      ),
    text:s => {
      if (s.career === '整合运动') return '一月，图林带着北原的矿工进了泽尔格勒。下午，两拨人在安置房碰了头。「受压迫的不只是感染者」这句话传到这儿，多了一批人肯说。';
      if (s.career === '图林追随者') return '一月，图林带着你们进了泽尔格勒。安置房里另一支队伍的人已经等在那里，袖标是橙色的——塔露拉的人。';
      return '泽尔格勒在收人。你跟着招工的队伍到了城外的接驳区。安置房那边，两拨人正在碰头：橙色袖标的，和矿工打扮的。有人问你是哪一边的。';
    },
    choices:[
      { t:'跟塔露拉的人进城', r:s => { s.place='泽尔格勒'; s.flag('reunion_merge'); s.flag('zg_joint'); if (s.career==='图林追随者') s.flag('tulin_merge'); s.startCampaign('zerograd_joint'); s.add({will:2}); return '你跟着进了城。接驳区之后，就是城区了。'; } },
      { t:'跟矿工那一队走', r:s => { s.place='泽尔格勒'; s.flag('reunion_merge'); s.flag('zg_joint'); if (s.career==='图林追随者') s.flag('tulin_merge'); s.startCampaign('zerograd_joint'); s.add({vit:1,fars:1}); return '你跟着矿工走。他们认得每一条巷道。'; } },
      { t:'不进城，留在路口等消息', r:s => { s.add({fars:3,will:1}); return '你留在路口。傍晚的时候，城里开始响。'; } }
    ]
  },
{
      id:'reunion_uka_farm', w:14, once:true, pri:3, month:2, must:1102,
      cond:s => s.country==='乌萨斯' && s.year===1102 && s.age>=16 && s.place!=='圣骏堡' && (s.has('uk_farm') || (s.place==='乌卡边境' && careerIn(['整合运动','起义矿工','流民','农人'])(s))),
      text:s => '二月，乌卡边境的农庄里多了一批从远北来的人，带着圣像和伤员。有人说集团军已经出了营地，正往这边来。',
      choices:[
        { t:'留下来，把能搬的都搬进地窖', r:s => { s.add({will:2,fame:1}); s.startCampaign('uka_farm'); return '你留了下来。地窖的门很窄，人一个一个往里走。'; } },
        { t:'带人先往南撤', r:s => { s.add({fars:3,will:2}); return '你带着人往南走了。走出很远，还能看见农庄方向的烟。'; } },
        { t:'一个人走', r:s => { s.add({fars:3,will:1}); return '你一个人走。没有人问你为什么走。'; } },
      ]
    }

];


                                                  





/* 乌萨斯事件：季节与迁移（解冻、风暴、收获、寒冷、雪封）（6 个事件） */
const URSUS_EVENTS_SEASON             = [
makeMigrationEvent({
      id: 'ursus_move',
      country: '乌萨斯',
      cooldownYears: 3,
      abroad: {
        country: '维多利亚', place: '伦蒂尼姆', settlement: 'town', label: '维多利亚',
        transit: '你先南下到边境，再搭商队的车，绕了很久才到伦蒂尼姆。',
        text: '回头的时候，雪已经化成了雨。'
      }
    }),
{
      id:'season_thaw', settlement:['town', 'wild'], w:5, once:true, season:[0], climate:['cold'],
      cond:s => s.age>=12,
      text:s => '开春的路全化成了泥。前面一辆车的轮子陷进去了，车夫在骂，后面堵了很长一串。',
      choices:[
        { t:'下去帮着推', r:s => { s.add({vit:2,fame:2,will:1}); return '你们一起把车推了出来。车夫道了谢，塞给你一块干粮。'; } },
        { t:'绕路走', r:s => { s.add({fars:2,know:1}); return '你绕了一大圈，到镇上时天已经黑了。'; } },
        { t:'趁乱搭车', r:s => { if (s.stats.wealth>=1) { s.add({wealth:-1,know:1}); return '你付了钱，坐在车尾。一路颠得骨头疼。'; } s.add({will:1}); return '你摸了摸口袋，还是自己走吧。'; } }
      ]
    },
{
      id:'season_storm', settlement:['town', 'wild'], w:5, once:true, season:[1], climate:['temperate','warm','hot','ocean'],
      cond:s => s.age>=10,
      text:s => '雨下了三天，屋顶开始漏水。邻居家的孩子跑来敲门，说他家的墙塌了一角。',
      choices:[
        { t:'过去帮忙', r:s => { s.add({vit:1,fame:3,will:2}); return '你们用木板和绳子撑了一夜。第二天，墙没再塌。'; } },
        { t:'先把自家的盆摆好', r:s => { s.add({will:-1,know:1,wealth:1}); return '你把所有能接水的东西都摆了出来。隔壁的事，你后来听说他们自己修好了。'; } },
        { t:'带他们去别处躲', r:s => { s.add({fame:2,fars:1,wealth:-1}); return '你带着两家人去了地势高的地方。雨停以后回来，房子还在，东西没了一半。'; } }
      ]
    },
{
      id:'season_harvest', settlement:['town', 'wild'], w:5, once:true, season:[2], climate:['temperate','warm'],
      cond:s => s.age>=12,
      text:s => '打场的季节缺人手。有人在地头喊，管饭，给一半工钱。',
      choices:[
        { t:'去干几天', r:s => { s.add({vit:2,wealth:2,will:1}); return '你干了六天，手上全是泡。拿到钱的时候，觉得值。'; } },
        { t:'要全份工钱', r:s => { s.add({will:2,fame:-1}); if (s.chance(0.3)) { s.add({wealth:-1}); return '人家不要你了。你在地头站了一会儿，走了。'; } return '他想了想，答应了。剩下的人看你的眼神不太一样。'; } },
        { t:'不去，在家歇着', r:s => { s.add({will:1,vit:1}); return '你没去。那几天连着下雨，地里的人都在骂。'; } }
      ]
    },
{
      id:'season_cold', settlement:['town', 'wild'], w:6, once:true, season:[3], climate:['cold','temperate'],
      cond:s => s.age>=10,
      text:s => '今年冬天比往年冷。柴价翻了一倍，有人开始拆自家的篱笆。',
      choices:[
        { t:'把柴分一些给邻居', roles:['civilian','student','noble','infected','retired'], r:s => { s.add({fame:2,will:2,wealth:-1}); return '你分了三捆出去。那个冬天，你家烧得比往年短，但没有一天彻底断过。'; } },
        { t:'提前囤柴', r:s => { s.add({wealth:-2,know:1,will:1}); return '你在入冬前把柴房塞满了。后来柴价又涨了一轮，你庆幸了好几天。'; } },
        { t:'去城里找活干，熬过这几个月', r:s => { s.add({fars:2,will:1,wealth:1}); if (s.chance(0.3)) { s.add({vit:-3}); return '城里的活不好找。你在街上冻了两天，最后在一家酒馆刷了半个月盘子。'; } return '你在城里找了份零活，一直干到开春。'; } }
      ]
    },
{
      id:'season_ursus_snow', w:6, once:true, season:[3],
      cond:s => s.country==='乌萨斯' && s.age>=12,
      text:s => '雪封了路。往镇上去的那条道整整一周没人走过，有人在自家门口挖了条沟，怕屋顶压塌。',
      choices:[
        { t:'跟着去铲路', r:s => { s.add({vit:2,fame:2,will:1}); if (s.chance(0.25)) { s.add({vit:-4}); return '你铲了两天，手冻裂了口子。路通的那天，第一辆过去的车是运粮的。'; } return '你们把路铲开了。镇上的人说，今年总算没断粮。'; } },
        { t:'待在家里烧柴', r:s => { s.add({wealth:-1,will:1,vit:1}); return '你把柴省着烧。窗外的雪一直没停。'; } },
        { t:'去看独居的那几户', r:s => { s.add({fame:3,will:2,wealth:-1}); if (s.chance(0.2)) { s.add({will:-1}); return '有一户已经没动静了。你把门撞开的时候，屋里的火早就灭了。'; } return '你走了六户，都还在。最后一户的老人给你倒了半杯热水。'; } }
      ]
    }
];


                                                  




/* 乌萨斯事件：社会与市井（贵族、舞会、酒馆、面包、边境镇、盘铺子）（11 个事件） */
const URSUS_EVENTS_SOCIETY             = [
{
      id:'rhodes', careerEntry:true, w:4, once:true,
      cond:s => s.country!=='乌萨斯' && s.country!=='谢拉格' && s.year>=1094 && s.age>=16 && s.career!=='干员'
                && (s.infected || s.stats.arts>=68 || s.stats.fame>=45 || s.stats.know>=68),
      text:s => '罗德岛的办事处开到了这里。来人穿着白外套，说话很慢，问得却很细。他说完正事，又补了一句：「如果你愿意，我们可以给你一个位置。」',
      choices:[
        { t:'签。', r:s => { s.setCareer('干员',0); s.add({know:3,fame:4}); s.flag('rhodes'); if (s.infected) s.cure(12); return '你签了字。制服合身，宿舍很小。你第一次有了「档案」这种东西。'; } },
        { t:'先问问能治到什么程度', r:s => { s.add({know:2}); if (s.infected) s.cure(8); return '他们没给承诺，只给了方案和一张价目表。你看了很久。'; } },
        { t:'拒绝。我不欠谁的。', r:s => { s.add({will:3,fame:-2}); return '你谢过他们，说自己还有事没做完。他们没多问。'; } }
      ]
    },
{
      id:'ursus_ball', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.estate==='贵族' && s.year<=1102 && s.age>=16 && s.age<=28,
      text:s => '舞会在旧厅。所有人都在看谁和谁跳第一支——那不是跳舞，是把两家的田、两家的军功、两家的名字放在一起称。',
      choices:[
        { t:'按家里的意思跳', r:s => { s.add({wealth:3,fame:4,will:-2}); return '你跳了。第二天，家里的账上多了一笔嫁妆，少了一个可以自己决定的事。'; } },
        { t:'装病离席', r:s => { s.add({will:3,fame:-2}); return '你在走廊上站了半夜，听里面的音乐。回去时父亲没问你身体怎么样。'; } },
        { t:'去后厅听人说话', r:s => { s.add({know:4,will:2}); if (s.chance(0.3)) { s.add({fame:-3}); return '你听到了两个名字，还有一句「等过了这个冬天」。之后有人在门口拦过你一次。'; } return '后厅的人只谈钱和地。你听了一晚，学会了一套说话的方式。'; } },
  { t:'请人替你跳第一支', r:s => { if (s.stats.wealth>=2) { s.add({wealth:-2,fame:1,will:1}); return '你花了钱，找了个体面的替身。第二天的闲话里没有你的名字——这也算一种成功。'; } s.add({will:2,fame:-2}); return '你拿不出那笔钱。第一支还是落在了你手上。'; } }
      ]
    },
{
      id:'ursus_estate', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.estate==='贵族' && s.year<=1104 && s.age>=18,
      text:s => '家里来信说今年收成不好，佃户求减租。信里夹了一页账，抄得很整齐——你家的仓库是满的。',
      choices:[
        { t:'减租', r:s => { s.add({fame:5,wealth:-2,will:3}); return '你减了三成。管事说这样下去不行，你说那就先这样。那年冬天，佃户家的孩子没少。'; } },
        { t:'照账收', r:s => { s.add({wealth:3,fame:-2}); return '你按账本收。数字很好看。开春的时候，有两户人家不见了。'; } },
        { t:'亲自去田里看看', r:s => { s.add({know:3,will:2}); if (s.chance(0.4)) { s.add({fame:2,wealth:-1}); return '你在田埂上站了一下午。回来之后你改了账，没跟任何人解释。'; } return '你去了，什么也没看出来。田就是田，人就是人。'; } },
  { t:'把仓库开一半', r:s => { s.add({wealth:-3,fame:4,will:2}); return '你开了仓。管事的脸都白了，但那年冬天没人来借粮——因为他们不用借。'; } }
      ]
    },
{
      id:'ursus_tavern', w:6, once:true,
      cond:s => s.country==='乌萨斯' && s.age>=17,
      text:s => '酒馆里三张桌子吵成了一桌：一边是自由民，一边是退伍的兵，一边是个穿得还算体面的年轻人。他们吵的是同一件事——这片地到底该听谁的。',
      choices:[
        { t:'站在自由民这边', r:s => { s.add({fame:2,will:2}); if (s.chance(0.25)) { s.add({vit:-4}); return '你说了两句，被人一拳打在桌上。老板把你们全赶了出去，酒钱照收。'; } return '你说完，那个退伍兵沉默了一会儿，给自己倒了一杯。'; } },
        { t:'谁都不帮，喝酒', r:s => { s.add({will:1,wealth:-1}); return '你喝到打烊。出门的时候，雪已经埋到脚踝。'; } },
        { t:'站到那个年轻人那边', r:s => { s.add({wealth:2,fame:-2}); if (s.chance(0.3)) { s.add({fame:3}); return '他记住了你，第二天让人送来一张名片。'; } return '他笑了笑，替你付了酒钱，什么也没说。'; } },
  { t:'替两边各买一轮酒', r:s => { if (s.stats.wealth>=1) { s.add({wealth:-1,fame:2,will:1}); return '酒一上桌，气氛就软了。后半夜他们开始一起骂上头。'; } s.add({will:1}); return '你摸出几个钱，不够一轮。于是你只是听着。'; } }
      ]
    },
{
      id:'ursus_freeholder', w:6, once:true,
      cond:s => s.country==='乌萨斯' && careerIn(['农人','流民','工人','牧民'])(s) && s.age>=15,
      text:s => '移动城市停在二十里外，收皮子、收粮、收人手。管事把价压到一半，说今年就这个价，卖不卖随你。',
      choices:[
        { t:'卖了，换点盐和铁', r:s => { s.add({wealth:1,know:2}); return '你换了盐、铁和一盒火柴。皮子没了，冬天还得再打。'; } },
        { t:'不卖，自己想办法', r:s => { s.add({will:3,wealth:-1}); if (s.chance(0.3)) { s.add({wealth:2}); return '你走了三天，把皮子卖给了另一个城的贩子，价钱高了一倍。'; } return '皮子压在手里，发霉了一半。'; } },
        { t:'跟着城市走', r:s => { s.add({fars:2,know:2}); s.place='某座移动城市'; s.add({will:1}); return '你跟着城市走了。城里的日子不好过，但至少有灯。'; } }
      ]
    },
{
      id:'ursus_death_notice', w:7, once:true,
      cond:s => s.country==='乌萨斯' && s.age>=10,
      text:s => '穿军装的人敲开了隔壁的门，递过去一张纸和一个铁盒。隔壁的女人看了很久，问他：这上面写的是他吗。',
      choices:[
        { t:'过去陪她坐一会儿', r:s => { s.add({will:3,fame:1}); return '你陪她坐到天黑。她一句话也没说，只是一直在叠那张纸。'; } },
        { t:'把门关上', r:s => { s.add({will:1}); return '你关上了门。那天晚上，你听见隔壁有很小的声音。'; } },
        { t:'去问那个人，怎么死的', r:s => { s.add({know:2,will:2}); if (s.chance(0.3)) { s.add({fame:-2}); return '他说了四个字：「执行任务」。然后让你别再问。'; } return '他说是在边境。再多的，他自己也不知道。'; } },
        { t:'把自家的柴分一半过去', r:s => { s.add({wealth:-1,will:2,fame:2}); return '你劈了半垛柴放在她门口。第二天，柴少了一半，门口多了一碗汤。'; } }
      ]
    },
{
      id:'ursus_grain_deal', w:6, once:false,
      cond:s => s.country==='乌萨斯' && s.career==='商人' && s.age>=18 && inYears(1085, 1103)(s),
      text:s => '粮价又涨了。仓库里那批货，现在出手能赚三成；再压一压，也许能赚五成——如果城里不乱的话。',
      choices:[
        { t:'现在出手', r:s => { s.add({wealth:3,know:1}); return '你出了手。价钱不算最高，但钱到了手里。'; } },
        { t:'再压一压', r:s => { s.add({wealth:5,fame:-1}); if (s.chance(0.35)) { s.add({wealth:-6,fame:-2}); return '城里先乱了。货砸在仓库里，最后按官价收走了一半。'; } return '你又等了半个月。等到了价钱，也等到了一句「发国难财的」。'; } },
        { t:'按官价卖给官仓', r:s => { s.add({fame:3,wealth:-1}); return '你把货卖给了官仓。管事的人多看了你一眼，说不容易。'; } }
      ]
    },
{
      id:'ursus_woman_soldier', w:6, once:true,
      cond:s => s.country==='乌萨斯' && s.gender==='女' && s.career==='军人' && s.age>=18 && s.age<=26,
      text:s => '连里只有你们几个女的。分装备的时候总是先紧着别人，轮到你们，剩下的尺码都不对。',
      choices:[
        { t:'自己改，改到能穿', r:s => { s.add({know:3,will:3,vit:1}); return '你把靴子改了两寸，护具的带子重缝了一遍。后来全连的女兵都来找你改。'; } },
        { t:'去找上面要说法', r:s => { s.add({fame:3,will:2}); if (s.chance(0.3)) { s.add({fame:-2}); return '上面说「记下了」。第二年，装备表上多了一栏女式尺码，但没有实物。'; } return '你要到了。虽然只是几双靴子，但那是你自己要来的。'; } },
        { t:'忍着', r:s => { s.add({vit:-2,will:2}); return '你忍着。行军的时候，脚上的泡一层压一层。'; } },
  { t:'找军需官换一批合身的', r:s => { if (s.stats.wealth>=1) { s.add({wealth:-1,know:2}); return '你自掏腰包，找军需官换了一批。他不情愿，但收了钱。'; } s.add({will:1}); return '军需官把柜门一关，说没有就是没有。'; } }
      ]
    },
{
      id:'ursus_border_town', w:7, once:true,
      cond:s => s.country==='乌萨斯' && s.age>=13 && atPlace(['乌卡边境','无名小镇','无名村庄','苔原'])(s),
      text:s => '这边境小镇两边都管，两边又都不管。驻军换防的日子，是全镇唯一能做生意的时候。',
      choices:[
        { t:'做驻军的生意', r:s => { s.add({wealth:2,know:2}); return '你卖给他们酒、烟和消息。他们给的价钱不算公道，但从不拖欠。'; } },
        { t:'替对岸的人带路', r:s => { s.add({fars:3,wealth:2,fame:-3}); if (s.chance(0.3)) { s.add({vit:-5}); return '你被抓过一次，挨了顿打，货也没了。但这行还是有人干。'; } return '你带过几趟。路是雪上的，第二天就没了。'; } },
        { t:'去当兵', roles:['civilian','student','noble','infected','retired'], when:s => !careerIn(['军人','内卫'])(s), r:s => { s.setCareer('军人',0); s.add({vit:3}); return '你当兵了，驻守的是这座边境小镇。'; } }
      ]
    },
{
      id:'ursus_zamos', w:7, once:true,
      cond:s => s.country==='乌萨斯' && inYears(1102, 1102)(s) && s.career!=='军人' &&
                (careerIn(['游击队员', '流民'])(s) || !s.career) && (s.infected || s.has('reunion')) && s.age>=16,
      text:s => '扎莫列斯的动力层坏了，整座城动不了。上头说，先把人送出去；也有人说，守着城，让城里的人先走。',
      choices:[
        { t:'护送平民出城', r:s => { s.add({fame:3,will:4,vit:-2}); if (s.chance(0.3)) { s.add({vit:-7}); return '你护着队伍走出城墙，回头时天已经亮了。有人在你背上哭了一路。'; } return '队伍走出去了。你们在城外分了最后一点水。'; } },
        { t:'留下修动力层', r:s => { s.add({know:4,will:3}); if (s.chance(0.35)) { s.add({vit:-6}); s.expose(8); return '动力层没修好，你们的命先折进去一半。最后是有人拿自己的源石技艺烧了它。'; } return '动力层还是没起来，但你们把时间拖到了足够长。'; } },
        { t:'走，别管这城了', r:s => { s.add({will:-2,wealth:1}); s.exile(); return '你走了。后来听说那座城最后撞在了要塞上，也听说有人活着出来了。'; } }
      ]
    },
{
      id:'ursus_shop', careerEntry:true, w:6, once:true,
      cond:s => s.country==='乌萨斯' && s.estate==='贵族' && s.age>=16 && s.age<=40 && s.stats.wealth>=1 && s.career!=='商人' && !careerIn(['军人','内卫','整合运动','自救军','深池','学生','图林追随者','起义矿工'])(s),
      text:s => '街口那间铺子空了半年。房东听说你家的名号，态度立刻软了——在乌萨斯，铺子得挂在某个贵族的名字底下才开得下去。你算了算手头的钱：够盘下来，但撑不过三个月。',
      choices:[
        { t:'盘下来试试', r:s => { s.leaveCareer(); s.setCareer('商人',0); s.add({wealth:-2,will:2,know:1}); return '你盘下了铺子。头一个月卖出去的东西，比你想的少。'; } },
        { t:'先给人跑腿看看门路', r:s => { s.add({know:2,fars:3,wealth:1}); return '你替人跑了半年腿，摸清了进货的门路——也摸清了哪些人不该惹。'; } },
        { t:'不盘，钱留着', r:s => { s.add({wealth:1,will:1}); return '你没盘。半年后那铺子改成了仓库。'; } }
      ]
    }
];


                                                  




/* 乌萨斯事件：学生与学校（彼得海姆、传单、抓捕、游行、卡托加）（9 个事件） */
const URSUS_EVENTS_STUDENT             = [
{
      id:'ursus_peterheim', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.place==='切尔诺伯格' && s.year===1096 && s.month===12 && s.age>=13 && s.age<=19,
      text:s => '学校的门被人从外面钉死了，说是「为了安全」。楼里的粮食按人头分，第三天开始有人抢。有人提议把教室改成据点，把楼梯口守住。',
      choices:[
        { t:'守住楼梯口', r:s => { s.add({fame:4,will:4,vit:-2}); if (s.chance(0.3)) { s.add({vit:-7}); return '你们守了六天。第七天，门被打开了，但里面已经不像学校了。'; } return '你们守住了。后来有人在楼梯上刻了一行字，被新来的学生磨掉了。'; } },
        { t:'一个人躲进锅炉房', roles:['civilian','student','noble','infected','retired'], r:s => { s.add({fars:3,will:2}); return '你在锅炉房躲到最后。出来时，楼里安静得不像话。'; } },
        { t:'去问外面的人要吃的', r:s => { s.add({fame:2,know:2}); if (s.chance(0.35)) { s.add({vit:-5}); return '你隔着门求了很久。外面的人给了一袋面，也记住了你的脸。'; } return '你把门底下塞进来的东西捡了回来，一句话也没说。'; } }
      ]
    },
{
      id:'ursus_lockdown_child', w:6, once:true,
      cond:s => s.country==='乌萨斯' && s.age>=12 && s.age<=18 && (s.estate==='贫民' || s.infected),
      text:s => '封锁区的门开了一条缝，有人往外塞东西——不是给你的，是给门里还活着的人。你挤在缝里，看见外面的雪。',
      choices:[
        { t:'挤出去', r:s => { s.add({fars:4,will:4,vit:-3}); if (s.chance(0.3)) { s.add({vit:-7}); return '你挤出去了。身后有人抓住你的衣角，你没回头。'; } return '你挤出去了。外面很冷，但雪是干净的。'; } },
        { t:'把东西先分给更小的孩子', r:s => { s.add({fame:4,will:3}); return '你分完了。那天晚上，你饿着，但睡得比平时好。'; } },
        { t:'留在门里，替大家看着缝', r:s => { s.add({will:4,know:2}); return '你守在缝边上，一有动静就喊。后来这条缝成了一个消息口。'; } }
      ]
    },
{
      id:'student_line', w:7, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && inYears(1100, 1102)(s) && s.age>=16 && s.age<=22 && s.stats.know>=42 && (!s.career || s.career === '学生'),
      text:s => '学校停了课，人没散。有人把印好的纸塞进你手里，说下周三在旧礼堂，来不来自己看。纸上的字很硬，写的是谁该为饿死的人负责。',
      choices:[
        { t:'去，坐第一排', r:s => { s.setCareer('学生',0); s.flag('student_movement'); s.add({know:3,will:3,fame:2}); return '你去了。礼堂里挤了三百人，站着的比坐着的多。散会时有人开始念名单。'; } },
        { t:'站门外听', r:s => { s.add({know:2,fars:2}); return '你在门外听了一个小时。散会的人从你身边过，没人看你。'; } },
        { t:'把纸交给纠察', r:s => { s.flag('informer'); s.add({wealth:2,fame:-5,will:-2}); return '你把纸交了出去。那个星期三，礼堂门口停了三辆车。'; } }
      ]
    },
{
      id:'student_leaflet', w:6, once:false,
      cond:s => s.country==='乌萨斯' && s.career==='学生' && s.age>=16,
      text:s => '油印机在楼下响了一夜。天亮前要把传单发出去，可印刷所的人说纸只够印一半。',
      choices:[
        { t:'只印最要紧的那段', r:s => { s.add({know:3,will:2}); return '你把长文章删成半页。有人说太短，你说够用。'; } },
        { t:'去别的印刷所再要一点纸', r:s => { s.add({fars:2,fame:1}); return '你跑了三家。最后一家给了纸，也问了你的名字。'; } },
        { t:'不印了，改成口头传', r:s => { s.add({fame:2,will:1}); return '你把内容背下来，在食堂里讲了三遍。第三遍的时候有人在门口记笔记。'; } }
      ]
    },
{
      id:'student_missing', w:6, once:false,
      cond:s => s.country==='乌萨斯' && s.career==='学生' && s.age>=16,
      text:s => '有人两天没来上课。宿舍里他的东西还在，被子叠得很整齐。同屋的人说：昨晚有几辆盖着篷布的车停在楼下。',
      choices:[
        { t:'去问教务处', r:s => { s.add({know:2,will:1}); return '教务处说他是「自愿退学」。问是谁办的，答：档案上没写。'; } },
        { t:'去他家里看看', r:s => { s.add({fars:3,fame:2}); if (s.risk(0.15)) { s.add({fame:-2}); return '你去了。门口有人等着，问了你的名字和学校。'; } return '他母亲说他没回来过。你留下地址，走了。'; } },
        { t:'把这件事写进下一期', r:s => { s.add({fame:3,know:2,will:2}); if (s.risk(0.2)) { s.die('被带走后下落不明'); return '你写了。第三天，来的人比预想的多。'; } return '你写了。传单发出去之后，他的名字开始被人念。'; } }
      ]
    },
{ id:'student_print', w:5, once:false, cond:s => s.country==='乌萨斯' && s.career==='学生' && s.age>=16,
      text:s => '印刷所的纸用完了。有人提议用旧报纸的背面，也有人说那样一眼就会被认出来。',
      choices:[
        { t:'用背面', r:s => { s.add({know:2,fame:1}); return '你们印了一夜。发出去的时候，有人笑着念出声。'; } },
        { t:'换个地方印', r:s => { s.add({fars:2,vit:-1}); return '你们搬到城边一间空屋。机器响了半宿。'; } },
        { t:'这次算了', r:s => { s.add({will:1}); return '你们把蜡纸收起来。下一次用的时候，纸已经硬了。'; } }
      ] },
{
    id:'student_aftermath2', w:6, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && s.career==='学生' && inYears(1101, 1103)(s) && s.age>=16 && (s.has('student_council') || s.has('student_movement') || s.has('student_organizer')),
    text:s => s.has('student_organizer')
      ? '名单上有你的名字。来通知你的人是同学，他把通知放在桌上就走了，一句话也没说。'
      : s.has('student_movement')
        ? '运动散了之后，宿舍里安静得不像话。有人在墙上写了一句，第二天被刮掉了。'
        : '你在学生会待过。现在有人拿这份履历问你：当时是谁牵的头。',
    choices:[
      { t:'说清楚', r:s => { s.add({will:2,know:2}); return '你说清楚了。记录的人写完，抬头看了你一眼。'; } },
      { t:'把责任揽下来', r:s => { s.add({fame:3,will:3,fars:-1}); if (s.risk(0.3)) { s.flag('student_arrested'); s.add({wealth:-3}); return '你揽了下来。之后有几个月，没人见过你。'; } return '你揽了下来。名单上你的名字被圈了一圈。'; } },
      { t:'不承认', r:s => { s.add({fars:2,will:-1,fame:-1}); return '你说你只是旁听过。问的人没再说什么。'; } }
    ]
  },
{
      id:'student_dance', w:9, once:true, pri:1, month:12,
      cond:s => s.country==='乌萨斯' && s.career==='学生' && s.year===1101 && s.age>=16 && s.place==='圣骏堡',
      text:s => '十二月的舞会，他们打算在门口举牌。名单已经分好了，谁站哪一边、谁负责喊第一句。有人把校徽摘下来，放在桌上，说：从今天起我们不是学生了。',
      choices:[
        { t:'站到最前面去', r:s => { s.flag('student_arrested'); s.startCampaign('katorga'); s.add({fame:5,will:4,vit:-3}); s.place='圣骏堡'; return '你喊了第一句。军警来得比想象中快，你被按在地上的时候，看见牌子还在别人手里。'; } },
        { t:'在后面发牌子', r:s => { s.flag('student_organizer'); s.add({know:3,fame:2,will:2}); s.place='圣骏堡'; s.startCampaign('katorga'); return '你一张一张地发。发到最后一张，前面已经打起来了；军警从街两头包过来。'; } },
        { t:'那天晚上不去', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:4,will:-2}); return '你没去。第二天，学校的名单上有一半的名字被划掉了。'; } }
      ]
    },
{
      id:'student_katorga', w:9, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.has('student_arrested') && s.year===1102 && s.month<=3 && s.age>=16,
      text:s => '卡托加区的墙很高，可墙外堆着的东西更高——有人把伊戈尔的雕像推过来，一层层垫在墙角。等到夜里，第一批人踩着雕像往上爬。',
      choices:[
        { t:'跟着爬上去', r:s => { s.flag('katorga_break'); s.add({vit:-4,will:5,fame:4}); s.expose(6); s.place='圣骏堡'; return '你爬上去了。墙头上一排人，下面有人在喊你的名字。'; } , when:s => s.place!=='圣骏堡' },
        { t:'在下面扶墙', r:s => { s.add({will:3,know:2}); s.expose(4); return '你在下面扶着人往上送。天亮时，你手上全是血，不是自己的。'; } },
        { t:'留在里面照看伤号', r:s => { s.add({know:3,will:4}); s.expose(8); return '你留下了。后来那些出去的人，有的回来接人，有的再没回来。'; } }
      ]
    }
];


                                                  




/* 乌萨斯事件：图林追随者（泽尔格勒、炮轰之后、护灯、名单）（7 个事件） */
const URSUS_EVENTS_TULIN             = [
{
      id:'tulin_zerograd', w:9, once:true, pri:1,
      /* 走联合战役入口的人，不再重复打一场图林视角的泽尔格勒；只有错过入口的人才从这里补。 */
      cond:s => s.country==='乌萨斯' && s.career==='图林追随者' && s.year===1102 && s.month===1 && s.age>=16 && !s.has('zg_joint'),
      text:s => '你们装成感染者混进泽尔格勒。安置房里有人住过的痕迹，桌上的药盒开着，人不见了。半夜，地下层里另一支队伍上来接头——袖标是橙色的。',
      choices:[
        { t:'跟整合运动一起干', r:s => { s.place='泽尔格勒'; s.flag('tulin_merge'); s.add({fame:3,will:3}); s.startCampaign('tulin_camp'); return '两边的人握了手。他们说石墙里是燃料工厂，我们去看看。'; }},
        { t:'只查自己的事', r:s => { s.place='泽尔格勒'; s.flag('tulin_truth'); s.add({know:4,fars:3}); return '你没跟他们走。你只想弄清那些「怪病」的人被送去了哪里。'; } , when:s => s.place!=='泽尔格勒' },
        { t:'带人先撤出去', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({fars:4,will:2}); return '你带着十几个人出了城。第二天，城被自己的军队轰了一遍。'; } , when:s => s.place!=='乡下' }
      ]
    },
{
      id:'tulin_after', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='图林追随者' && s.has('tulin') && s.year===1102 && s.month===1 && s.age>=16 && atPlace(['泽尔格勒','乡下','新城'])(s),
      text:s => '第一集团军炮轰泽尔格勒的时候，你们正在往外撤。队伍里的人回头看，城还在，只是不会再动了。',
      choices:[
        { t:'把活着的人带出去', r:s => { s.add({fame:3,will:4}); s.place='乡下'; return '你带出去四十几个人。名字没记全，可都活着。'; } , when:s => s.place!=='乡下' },
        { t:'回去找没出来的人', r:s => { s.add({vit:-5,fame:4,will:3}); s.expose(10); if (s.chance(0.3)) { s.die('死在泽尔格勒的废墟里'); return '你进去了，没出来。'; } return '你从废墟里背出来三个人，其中一个没撑到医院。'; } },
        { t:'把名字记下来，往后再说', r:s => { s.add({know:4,will:3,fame:1}); s.flag('tulin_names'); return '你把名字写在布上，缝进衣里。后来这块布被人拿去抄了很多份。'; } }
      ]
    },
{
      id:'tulin_lamp', w:6, once:false,
      cond:s => s.country==='乌萨斯' && s.career==='图林追随者' && s.age>=16,
      text:s => '安置点的灯要灭了。灯一灭，夜里来的人就找不到门。有人问：油还够不够撑到天亮。',
      choices:[
        { t:'把自己的份匀出去', r:s => { s.add({will:3,fame:2,vit:-1}); return '你把油匀了一半出去。灯亮到天亮。'; } },
        { t:'去外面找油', r:s => { s.add({fars:3,wealth:-1}); if (s.risk(0.15)) { s.add({vit:-3}); return '你翻了几家空屋，回来的时候摔了一跤。'; } return '你找到半桶油，还有一包盐。'; } },
        { t:'把灯留给最需要的那间', r:s => { s.add({know:2,will:1}); return '你只留了一盏，放在产房门口。别的屋子黑着。'; } }
      ]
    },
{
      id:'tulin_extra', w:6, once:false,
      cond:s => s.country==='乌萨斯' && s.career==='图林追随者' && s.age>=16,
      text:s => '运人的车装满了。名单上还剩两个名字，一个是老人，一个抱着孩子。车门关不上。',
      choices:[
        { t:'让自己的位置让出来', r:s => { s.add({will:4,fame:2,vit:-2}); return '你下了车。车开走的时候，孩子在里面看着你。'; } },
        { t:'把孩子先塞上去', r:s => { s.add({fame:3,will:2}); return '你把孩子递上去，母亲跟着爬了上去。老人留在下面，没说话。'; } },
        { t:'去求司机再跑一趟', r:s => { s.add({fars:2,fame:1}); if (s.risk(0.2)) { return '司机说没油。你去求了队长，队长说：下一趟。'; } return '车队多跑了一趟。回来的时候天已经黑了。'; } }
      ]
    },
{ id:'tulin_queue', w:5, once:false, cond:s => s.country==='乌萨斯' && s.career==='图林追随者' && s.age>=16,
      text:s => '领药的队伍排到街口。有人插队，后面的人开始骂。发药的人抬头看了一眼，又低下去。',
      choices:[
        { t:'去把队伍理清楚', r:s => { s.add({fame:2,will:2}); return '你把人按号排好。插队的那个骂了一句，退回去了。'; } },
        { t:'让老人先领', r:s => { s.add({fame:3,will:2,vit:-1}); return '你扶了几个老人到前面。后面有人不满，但没闹起来。'; } },
        { t:'站在一边看', r:s => { s.add({fars:1,will:-1}); return '你看着。最后药不够，后面十几个人空手走了。'; } }
      ] },
{
    id:'tulin_aftermath2', w:7, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && inYears(1101, 1103)(s) && s.age>=16 && (s.has('tulin_merge') || s.has('tulin_names') || s.has('tulin_truth')),
    text:s => s.has('tulin_truth')
      ? '知道真相的人不多，你算一个。有人劝你别再提图林这个名字，说再提下去，队伍就散了。'
      : s.has('tulin_names')
        ? '名册在你手上。每添一个名字，你就多一分说不清的责任。'
        : '合流之后，口号换了，可你还是习惯说「图林那边」。有人纠正你：现在没有那边了。',
    choices:[
      { t:'把名单交出去', r:s => { s.add({will:1,fame:-1}); return '你交了。接手的人翻了翻，说：这些人以后归我们管。'; } },
      { t:'自己留着', r:s => { s.flag('tulin_kept_list'); s.add({fars:3,will:2}); return '你把名册缝进衣里。后来它救过几个人，也害过你。'; } },
      { t:'把名字一个个念一遍', r:s => { s.add({will:3,fame:2}); return '你念了一遍。念完之后，把册子合上。'; } }
    ]
  },
{
      id:'ursus_tulin', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.year===1102 && s.month<=2 && s.age>=16 && careerIn(['矿工','流民','拾荒','整合运动','游击队员'])(s),
      text:s => '队伍里那个女孩说自己叫图林。有人笑，说图林是个死人，是个传说。她说不——图林是一个位置，谁站在那里，谁就是图林。',
      choices:[
        { t:'跟着她走', r:s => { s.setCareer('图林追随者',0); s.flag('tulin'); s.add({fame:4,will:4,vit:-2}); return '你跟着她走了。她走路很快，说话时下巴抬着，一句是一句。'; } },
        { t:'问她真名', r:s => { s.add({know:3,fame:1}); return '她看了你一眼，说：我叫米拉娜。'; } },
        { t:'不信，走开', r:s => { s.add({will:2}); return '你走了。后来你再听到这个名字时，它已经印在传单上了。'; } }
      ]
    }
];


/* 乌萨斯事件汇总：按类型分文件 */















const EV39 = [
  ...URSUS_EVENTS_REUNION,
  ...URSUS_EVENTS_TULIN,
  ...URSUS_EVENTS_HILDA,
  ...URSUS_EVENTS_BLADE,
  ...URSUS_EVENTS_MINE,
  ...URSUS_EVENTS_ARMY,
  ...URSUS_EVENTS_FALL,
  ...URSUS_EVENTS_CITY,
  ...URSUS_EVENTS_INFECTED,
  ...URSUS_EVENTS_MISC,
  ...URSUS_EVENTS_STUDENT,
  ...URSUS_EVENTS_SEASON,
  ...URSUS_EVENTS_SOCIETY,
  ...URSUS_EVENTS_ETHNIC,
];


/* 维多利亚事件：战后与 1099–1100。分片由原来的 events/维多利亚.ts 拆出。 */
                                                  


const VIC_EVENTS_AFTER             = [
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


/* 维多利亚事件：王庭军与萨卡兹。分片由原来的 events/维多利亚.ts 拆出。 */
                                                  


const VIC_EVENTS_COURT             = [
{
    id:'sarkaz_born_choice', w:9, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.race.n==='萨卡兹' && inYears(1097, 1098)(s) && s.age>=15,
    text:s => '王庭的人在街上招人，说萨卡兹该回自己人的队伍里；同一条街上，自救军的人也在贴名单，说这座城不分种族，只分谁还活着。两边都在看你。',
    choices:[
      { t:'跟王庭走', r:s => { s.leaveCareer(); s.setCareer('王庭军',0); s.flag('court_army'); s.place='伦蒂尼姆'; s.add({vit:2,will:2,fame:1}); return '你报了名。发下来的袖章是黑的，没有花纹。'; } },
      { t:'跟自救军走', r:s => { s.leaveCareer(); s.setCareer('自救军',0); s.place='伦蒂尼姆'; s.add({will:3,fars:1}); return '你在名单上写了名字。登记的洛洛看了你一眼，说：欢迎。'; } },
      { t:'谁都不跟', r:s => { s.add({fars:3,will:1}); s.flag('sarkaz_alone'); return '你说你谁的人都不是。两边都没再问第二遍。'; } }
    ]
  },
{
    id:'court_forage', w:6, once:false,
    cond:s => s.country==='维多利亚' && s.career==='王庭军' && s.year<=1098 && s.age>=16,
    text:s => '上面要粮。你们这一队分到三个街区。带路的人说，塔拉人那一片好说话，维多利亚人那一片要硬一点。',
    choices:[
      { t:'先走塔拉人那一片', r:s => { s.add({will:1,fame:1}); return '那边的人把粮搬出来了，没说一句。'; } },
      { t:'按顺序来，谁都一样', r:s => { s.add({fame:2,will:2}); if (s.risk(0.2)) { s.add({vit:-3}); return '你在维多利亚人那一片碰了钉子，挨了一下。'; } return '你按顺序收。有人关门，你就站着等。'; } },
      { t:'能少收就少收', r:s => { s.add({will:2,fars:2}); s.flag('court_soft'); return '你少记了两袋。回去交差的时候，报的数字和单子对不上。'; } }
    ]
  },
{
    id:'court_kindred', w:6, once:false,
    cond:s => s.country==='维多利亚' && s.career==='王庭军' && s.year<=1098 && s.age>=16,
    text:s => '巡逻时遇到一队萨卡兹，不是王庭的人，是逃出来的。他们认识你身上的袖章，你也认识他们眼里的东西。',
    choices:[
      { t:'按规矩押走', r:s => { s.add({will:2,fame:1}); return '你把人押走了。路上没人说话。'; } },
      { t:'放他们走', r:s => { s.flag('court_mercy'); s.add({will:-2,fars:3}); return '你让开了半步。他们过去的时候，最后一个回头看了你一眼。'; } },
      { t:'问他们从哪来', r:s => { s.add({know:3,will:2}); s.flag('court_heard'); return '他们说了几个地名。你记住了，也记住了他们说话时的样子。'; } }
    ]
  },
{
    id:'court_aftermath', w:6, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.career==='王庭军' && s.year===1098 && s.month>=10 && s.age>=16 && (s.has('court_mercy') || s.has('court_soft')),
    text:s => s.has('court_mercy')
      ? '巡逻时你又路过那条街。有人从门缝里看你，没关门，也没出声。后来你在门口捡到一小袋盐。'
      : '上面查账，发现你那一队交的数目和单子对不上。问话的人没提名字，只把册子推过来。',
    choices:[
      { t:'把盐收下', r:s => { s.add({will:2,fame:1}); return '你把盐收进兜里。那天剩下的路，你走得很慢。'; } },
      { t:'把账补上', r:s => { s.add({wealth:-2,know:2,will:1}); return '你自己掏钱把差额填了。册子合上，没人再问。'; } },
      { t:'去找那个问话的人', r:s => { s.add({fars:2,fame:-1}); return '他说：这事到此为止。你听懂了。'; } }
    ]
  },
{
    id:'court_withdraw', w:8, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.career==='王庭军' && s.year===1098 && s.month>=10 && s.place==='伦蒂尼姆',
    text:s => '撤军的命令下来了：王庭的军队要离开伦蒂尼姆。有人跟着走，有人把徽记摘了，混进了城里。',
    choices:[
      { t:'跟着队伍撤', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({will:2,fars:2}); return '你跟着队伍往边境走。走到一半，队伍就散了。'; } },
      { t:'留下来，把徽记摘了', roles:['noble'], r:s => { s.leaveCareer(); s.setCareer('流民',0); s.place='伦蒂尼姆'; s.add({will:3,know:2}); return '你把徽记扔进河里。城里的风一吹，谁也不知道你从前跟着谁。'; } },
      { t:'留下，等王庭回来', r:s => { s.add({will:2,fars:1}); return '你留在了城里。每天早上还是习惯往营房的方向看一眼。'; } }
    ]
  }
];


/* 维多利亚事件：公爵领与贵族。分片由原来的 events/维多利亚.ts 拆出。 */
                                                  


const VIC_EVENTS_DUKES             = [
{
    id:'windermere_death', w:8, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.year===1098 && s.month>=7 && s.month<=9 && s.age>=14,
    text:s => '消息是从前线传回来的：温德米尔公爵战死了，突然，没有多少细节。领内的人一时不知道该怎么办——她的女儿还在城里，军队没了主帅。',
    choices:[
      { t:'去领内帮一把', r:s => { s.place='温德米尔'; s.add({will:2,fame:2,vit:-1}); s.flag('wd_help'); return '你去了温德米尔。领内到处在等人下令，没人知道该听谁的。'; } },
      { t:'去投军，补上缺口', roles:['civilian','student','noble','infected','retired'], when:s => !careerIn(['军人','内卫','干员'])(s), r:s => { s.setCareer('军人',0); s.place='温德米尔'; if (s.career === '军人') s.army='温德米尔公爵领'; s.add({vit:2,will:2,fame:1}); s.flag('wd_army'); return '你去报了名。征兵的人连名字都没问全，只把你的名字记在温德米尔那一栏。'; } },
      { t:'只在心里记一下', r:s => { s.add({know:1,will:1}); return '你记住了这件事。街上的人第二天就不再提了。'; } }
    ]
  },
{
    id:'windermere_heiress', w:7, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.has('wd_help') && inYears(1099, 1101)(s) && s.place.startsWith('温德米尔'),
    text:s => '新的公爵从伦蒂尼姆回来，带着那把剑的传闻和一身没换的旧衣服。她没有召见乡绅，先去了军营。',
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
    id:'vic_duke_choice', w:9, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.career==='军人' && s.age>=18 && s.year<=1099 && !s.army,
    text:s => '各公爵都在招人。文书摊在桌上，你可以在上面写一个名字——写谁，以后就跟着谁吃饭。',
    choices:[
      { t:'写温德米尔', r:s => { s.army='温德米尔公爵领'; s.add({vit:2,fame:1}); return '你写了温德米尔。招兵的人说：那就上车，营里缺人。'; } },
      { t:'写威灵顿', r:s => { s.army='威灵顿公爵领'; s.add({vit:2,will:2}); return '你写了威灵顿。招兵的人看了你一眼，说：铁公爵不问出身，只问能不能站住。'; } },
      { t:'写高多汀', r:s => { s.army='高多汀公爵领'; s.add({know:2,wealth:1}); return '你写了高多汀。那边缺的不是兵，是守厂子的人。'; } },
      { t:'写开斯特', r:s => { s.army='开斯特公爵领'; s.add({know:2,fars:1}); return '你写了开斯特。港口城来的军官说：先学认旗，再学认人。'; } },
      { t:'留在城防军', r:s => { s.army='城防军'; s.add({vit:1,will:1}); return '你没写公爵的名字。城防军的册子上多了你一个，守的是城，不是谁家的门。'; } }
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
    cond:s => s.country==='维多利亚' && s.army==='开斯特公爵领' && inYears(1096, 1102)(s) && s.age>=18 && atPlace(['开斯特','港口城'])(s),
    text:s => '港口城的码头上停着一队不常见的货车：谢拉格来的商队，走的山口，带着毛皮和矿石。领内的人说，这条线是开斯特家的老关系。',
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
      { t:'离开维多利亚', r:s => { s.exile(); s.add({fars:3,wealth:-2}); return '你过了边境。回头看的时候，那边还在打。'; } }
    ]
  }
];


/* 维多利亚事件：日常、职业与社会。分片由原来的 events/维多利亚.ts 拆出。 */
                                                  



const VIC_EVENTS_MISC             = [
{
    id:'victoria_strike', w:8, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.career==='工人' && s.age>=16,
    text:s => '厂门口站满了人，谁都不说话。有人递给你一块木牌，上面写着停工两个字，字是新的。',
    choices:[
      { t:'举起来', r:s => { s.add({fame:4,will:3,wealth:-2}); if (s.chance(0.25)) { s.add({vit:-5}); return '第三天来了城防军。你的门牙掉了一颗，木牌被折成两段踩进泥里。'; } return '你们站了九天。厂主最后加了半成工钱，也记住了几副脸。'; } },
      { t:'从后门进厂', r:s => { s.add({wealth:2,fame:-4}); return '你照常上班。那天车间里只有你一个人的声音，很响。'; } },
      { t:'站远点看着', r:s => { s.add({will:2,know:1}); return '你站在街对面看了一天。回家路上你想，明年大概还会这样。'; } },
      { t:'给罢工的人送饭', r:s => { s.add({wealth:-1,fame:2,will:1}); return '你每天煮两锅土豆送过去。没人把你当英雄，但也没人饿着。'; } }
    ]
  },
{
    id:'londinium_1098', w:8, once:true,
    cond:s => s.country==='维多利亚' && s.year===1098 && s.month>=7 && s.month<=10 && s.age>=14,
    text:s => '伦蒂尼姆那边打起来了。先是几路大公的军队围了过来，后来是城里自己人打自己人。面粉涨了三倍，报上每天都有新的说法。',
    choices:[
      { t:'去当兵', roles:['civilian','student','noble','infected','retired'], when:s => !careerIn(['军人','内卫','干员'])(s) && s.age>=16, r:s => { s.setCareer('军人',0); s.place='伦蒂尼姆'; s.settlement='town'; s.add({vit:3,fame:2}); if (s.month===7 && !s.has('fought_'+s.year)) s.startCampaign('londinium_joint'); if (s.month>7) { s.add({will:2}); return '你赶到时，城里的仗已经打到最后了。你补进守城队，没赶上最初那几场。'; } if (s.chance(0.3)) { s.add({vit:-8}); return '你上了前线，也活了下来。耳朵里那声闷响，跟了你很多年。'; } return '你守了四个月的城墙。城没破，你也没破。'; } },
      { t:'跟着厂里的人去要面粉', r:s => { s.add({fame:3,will:2,wealth:-2}); if (s.chance(0.25)) { s.add({vit:-5}); return '队伍被冲散了。你带着一袋面粉跑回家，手指被踩断了一根。'; } return '你们要到了。分面粉的时候，谁也没多拿。'; } },
      { t:'关门，谁也不见', r:s => { s.add({will:2,wealth:-2}); return '你们把门钉死，把窗户糊上。外面的事，就当没听见。'; } }
    ]
  },
{
    id:'victoria_floor', w:8, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.career==='工人' && s.age>=15,
    text:s => '机器卡住了。伸手去掏的是老汤姆，回来的只有半条胳膊。工头说这是他自己不注意，赔偿按最低档算。',
    choices:[
      { t:'签联名信，要个说法', r:s => { s.add({fame:4,will:3,wealth:-1}); if (s.chance(0.3)) { s.add({vit:-5}); s.flag('blacklisted'); return '第二天名单就贴出来了。你的名字在第一行，往后三个月没有厂肯要你。'; } return '赔的钱涨了两档。老汤姆没说什么，只是不再看那台机器。'; } },
      { t:'把机器修好，别耽误工', r:s => { s.add({know:3,wealth:1,will:-1}); return '你把卡住的东西掏了出来。工头拍了拍你的肩，说这才是明白人。'; } },
      { t:'辞工不干了', r:s => { s.add({will:2,wealth:-2}); s.setCareer('流民',0); return '你交了工牌走了。走出厂门的时候，正听见下一班的人在做安全宣誓。'; } }
    ]
  },
{
    id:'victoria_quarantine', w:8, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.infected && s.age>=16 && !careerIn(['军人','内卫','干员'])(s),
    text:s => '区里的治安官带着名册来了。名单上有你，也有替你签过字的那位邻居——按律，包庇感染者是重罪。',
    choices:[
      { t:'自己走进去', r:s => { s.flag('quarantined'); s.add({will:3,wealth:-2}); return '你进了隔离区。门在身后关上，墙上刷着「请勿外出」。至少那位邻居没事。'; } },
      { t:'求他把签字撤了', r:s => { s.add({fame:2,will:1}); if (s.chance(0.3)) { s.add({fame:-3,vit:-3}); return '他把你的话记了下来，也把邻居带走了。你站在门口，看着车开远。'; } return '他犹豫了很久，最后把那一页撕了。'; } },
      { t:'连夜搬走', r:s => { s.exile(); s.add({will:2,wealth:-3,fame:-1}); return '你收拾了一个包袱就走。房子留在那儿，名单也留在那儿。'; } }
    ]
  },
{
    id:'victoria_tenant', w:7, once:true, settlement:['town','wild'],
    cond:s => s.country==='维多利亚' && s.age>=15 && !careerIn(['军人','内卫'])(s) && careerIn(['农人','流民','商人','工人',''])(s) && atPlace(['小丘郡','乡下','无名村庄','无名小镇','斯塔福德','卡拉顿'])(s),
    text:s => '大公的管事来量地。尺子比去年短了一截，管事说尺子没换，是地「缩了」。',
    choices:[
      { t:'认了', r:s => { s.add({wealth:-2,will:1}); return '你在单子上按了手印。管事走的时候，把尺子夹在腋下。'; } },
      { t:'自己拿绳子量一遍', r:s => { s.add({know:3,will:2}); if (s.chance(0.3)) { s.add({fame:-3,wealth:-2}); return '你量出来的数跟单子差了三成。管事把单子收了回去，说改天再谈。改天没来。'; } return '你把量出来的数报给了村里。大家凑在一起，去找管事说了话。'; } },
      { t:'半夜把界石挪回去', r:s => { s.add({fars:2,will:1}); if (s.chance(0.25)) { s.flag('wanted'); return '第二天一早，界石被挪回去了，还多了一块新的。'; } return '你挪了回去。没有人发现。'; } }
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
{
    id:'chain_victoria_mp', w:6, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.career==='议员' && s.careerTier>=1 && s.stats.fame>=25 && s.age>=28,
    text:s => '议会要表决一项法案：工厂的工时与赔偿。两边都在数票，数到你这里。',
    choices:[
      { t:'投给工人', r:s => { s.add({fame:4,will:3,wealth:-2}); s.flag('mp_reform'); return '投完了。散会时有人握你的手，握得很用力。'; } },
      { t:'投给厂主', r:s => { s.add({wealth:4,fame:1,will:-2}); return '投完了。第二天，你的账户里多了一笔「咨询费」。'; } },
      { t:'弃权，回去听选区怎么说', r:s => { s.add({know:2,fame:-1}); return '你弃权了。法案一票之差没过。有人记下了这一票。'; } }
    ]
  },
{
    id:'chain_victoria_union', w:6, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.career==='工人' && s.careerTier>=1 && s.stats.fame>=28,
    text:s => '厂里死了人。工友们问你要不要停工，厂主问你要不要「谈谈」。',
    choices:[
      { t:'停工', r:s => { s.add({fame:4,will:3,wealth:-2}); s.flag('union_lead'); if (s.chance(0.35)) { s.add({vit:-4}); s.flag('wanted'); return '停工了三天。第四天，名单上多了一个名字，你也在上面。'; } return '停了三天。厂主最后答应了赔偿，也答应了不再开夜班。'; } },
      { t:'只谈，不停工', r:s => { s.add({know:2,fame:1,wealth:-1}); return '你谈了。赔偿拿到了，夜班照旧。'; } },
      { t:'不掺和', r:s => { s.add({will:1,wealth:1}); return '你没掺和。厂里后来换了几个工头，你照旧上工。'; } }
    ]
  },
{
    id:'vic_duke_levy', w:6, once:true,
    cond:s => s.country==='维多利亚' && s.age>=16 && s.age<=30 && inYears(1070, 1097)(s),
    text:s => '公爵的征兵官在广场上支了桌子。他说这是义务，也说这是机会——后面那句他说得比较轻。桌上的册子已经写满了两页。',
    choices:[
      { t:'报名', roles:['civilian','student','noble','infected','retired'], r:s => { s.setCareer('军人',0); s.add({vit:3,will:2}); return '你被编进了本地的一个连。发的靴子是旧的，但还能穿。'; } },
      { t:'交钱免役', r:s => { s.add({wealth:-3,will:1}); return '你交了钱。征兵官在册子上画了个记号，说这样就行了。'; } },
      { t:'躲到乡下去', r:s => { s.place='乡下'; s.lastMoveYear=s.year; s.add({fars:3,vit:-1}); return '你连夜去了乡下。后来征兵官换了几茬，你没有再回去。'; } , when:s => s.place!=='乡下' }
    ]
  },
makeMigrationEvent({
    id: 'victoria_move',
    country: '维多利亚',
    cooldownYears: 3,
    excludeAfter: { '纳斯尔纱': 1099, '威灵顿': 1099 },
    abroad: {
      country: '乌萨斯', place: '乌卡边境', settlement: 'wild', label: '乌萨斯',
      text: '你辗转走了很久，到了乌卡边境。回头的时候，风把来路盖住了。'
    }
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
    id:'vic_parliament', w:6, once:false,
    cond:s => s.country==='维多利亚' && s.career==='议员' && s.age>=25,
    text:s => '议会要表决一份法案。名字很长，内容简单：把几个地区的驻军费用摊到地方税里。有人来找你，说投赞成有好处；也有人来说，投反对才有人记住你。',
    choices:[
      { t:'投赞成', r:s => { s.add({wealth:2,know:2,fame:-1}); return '法案通过了。散会时有人拍你的肩，说你是明白人。'; } },
      { t:'投反对', r:s => { s.add({fame:3,will:2,wealth:-1}); return '法案还是通过了。但你的名字被记在了反对票里。'; } },
      { t:'弃权', r:s => { s.add({know:2,fars:1}); return '你弃权了。两边都不满意，但也都记下了你。'; } }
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
      { t:'去乡下', r:s => { s.place='乡下'; s.lastMoveYear=s.year; s.add({vit:1,will:1,fars:1}); return '你回了乡下。地不多，活不少，天黑得比城里早。'; } , when:s => s.place!=='乡下' },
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
    id:'vic_sarkaz_patrol', w:7, once:false,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && inYears(1098, 1099)(s) &&
              careerIn(['自救军','军人','佣兵','深池'])(s),
    text:s => '一队萨卡兹从街那头过来，走得不快。他们也在看你们。领头的抬手，说了句听不懂的话。',
    choices:[
      { t:'先动手', r:s => { s.add({vit:-3,fame:3,will:2}); if (s.risk(0.3)) { s.die('死在伦蒂尼姆的巷战里'); return '你先动了手。对面比你想的多。'; } return '你先动了手。打完清点，少了两个自己人。'; } },
      { t:'把路让开，等他们过去', r:s => { s.add({fars:3,will:1}); return '你们退到墙边。他们过去时，其中一个一直看着你。'; } },
      { t:'带人绕后', r:s => { s.add({fars:3,know:2,fame:2}); if (s.risk(0.15)) { s.die('死在伦蒂尼姆的后巷'); return '绕后的时候被发现了。'; } return '你们绕到后面，先占了拐角。等他们发现的时候，已经晚了。'; } }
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
    text:s => '秋天，消息一个接一个地来：萨卡兹进了伦蒂尼姆，小丘郡出了事，各处都在调兵。街上贴了告示，说要人。',
    choices:[
      { t:'去伦蒂尼姆', r:s => { s.place='伦蒂尼姆'; s.add({will:2,fars:1}); return '你去了伦蒂尼姆。进城那天，城门只开了一扇。'; } , when:s => s.place!=='伦蒂尼姆' },
      { t:'去小丘郡', r:s => { s.place='小丘郡'; s.add({will:2}); if (s.has('fought_' + s.year)) return '今年你已经打过一场了。这边的事，你只听说。'; s.startCampaign('small_hill'); return '你去了小丘郡。街上有人在搬东西，也有人往相反的方向走。'; } , when:s => s.place!=='小丘郡' },
      { t:'留在小丘郡，去街上看看', r:s => { s.add({will:1}); if (s.has('fought_' + s.year)) return '今年你已经打过一场了。这边的事，你只听说。'; s.startCampaign('small_hill'); return '你上了街。街上有人在搬东西，也有人往相反的方向走。'; } , when:s => s.place==='小丘郡' },
      { t:'去报名参军', roles:['civilian','student','noble','infected','retired'], when:s => !careerIn(['军人','内卫','干员'])(s), r:s => { s.setCareer('军人',0); s.place='小丘郡'; s.add({vit:2,will:2}); if (s.has('fought_' + s.year)) return '今年你已经打过一场了。这边的事，你只听说。'; s.startCampaign('small_hill_siege'); return '你在征兵处写了名字，当天就被编进了一个连。'; } , when:s => s.career!=='军人' },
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
      { t:'去报名参军', roles:['civilian','student','noble','infected','retired'], r:s => { s.setCareer('军人',0); s.add({vit:2,will:2}); if (s.has('fought_' + s.year)) return '今年你已经打过一场了。这边的事，你只听说。'; return '你报了名。编队的时候，你被分到了守城的那一批。'; } , when:s => s.career!=='军人' },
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
    }
];


                                                  


/* 维多利亚政治线：议员入口。原先议员只有本地职业表和两个议员事件，却没有入职入口。 */
const VIC_EVENTS_POLITICS             = [
{
  id:'vic_mp_entry', careerEntry:true, w:10, once:true, pri:2,
  cond:s => s.country==='维多利亚' && inYears(1097,1103)(s) && s.age>=26 && s.stats.fame>=18 && careerIn(['文官','学者','商人','军人','工人'])(s),
  text:s => { const where = s.career==='军人' ? '军中' : s.career==='学者' ? '学院' : s.career==='商人' ? '商行' : '工厂'; return '新议会补选，有人提起你的名字。推荐人说，你在' + where + '里有人认得，票不一定多，但至少不是空白。'; },
  choices:[
    { t:'接受提名，进议会', r:s => { s.setCareer('议员',0); s.add({fame:4,know:2,wealth:-1}); return '你进了议会。第一次坐在那张长桌前，你发现自己代表的不是自己。'; } },
    { t:'先替别人做幕僚', r:s => { s.setCareer('文官',0); s.add({know:2,fame:1}); return '你没接提名，去给一位议员做幕僚。议会里的路，你从侧门先走一遍。'; } },
    { t:'拒绝，继续做原来的事', r:s => { s.add({will:2,fame:-1}); return '你拒绝了。推荐人没再劝，只说：下一次未必还有位置。'; } }
  ]
}
];


/* 维多利亚事件：整合运动在维多利亚。分片由原来的 events/维多利亚.ts 拆出。 */
                                                  


const VIC_EVENTS_REUNION             = [
{
    id:'reunion_londinium', w:8, once:true, pri:1, month:8, must:1098,
    cond:s => s.country==='维多利亚' && s.year===1098 && s.month===8 && s.age>=16 && !careerIn(['干员','军人','内卫'])(s) && (s.has('reunion') || careerIn(['整合运动','游击队员'])(s) || s.infected),
    text:s => '九带着人进了伦蒂尼姆。他们说这次收的不只是感染者：城里的穷人、被赶出厂的工人，都算。口号也换了——受压迫的不只是感染者。',
    choices:[
      { t:'跟着进城', r:s => { s.place='伦蒂尼姆'; s.leaveCareer(); s.setCareer('整合运动',0); s.flag('reunion'); s.add({will:3,fame:2}); s.startCampaign('reunion_londinium_camp'); return '你进了城。袖标是橙色的，戴的人比你想的多。'; }},
      { t:'留在城外接应', r:s => { s.add({fars:3,know:2}); s.flag('reunion_rear'); return '你留在城外。进出的人，都要先在你这儿过一遍。'; } },
      { t:'脱下袖标', r:s => { s.flag('left_reunion'); s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:1}); return '你把袖标折起来收进包里。走出去两百步，才敢回头。'; } }
    ]
  },
{
    id:'reunion_vic_selfsave', w:6, once:false,
    cond:s => s.country==='维多利亚' && (s.has('reunion') || s.career==='整合运动') && !s.has('left_reunion') && inYears(1098, 1100)(s) && s.age>=16 && atPlace(['伦蒂尼姆','卡拉顿','小丘郡'])(s),
    text:s => '药只有一批。先到的是自救军，后到的是你们。管药的人说：都是感染者，你们自己商量。两边的人都看着你。',
    choices:[
      { t:'按人头分', r:s => { s.add({will:2,fame:1}); return '你按人头把药分了。自救军那边有人点头，也有人一直盯着你的手。'; } },
      { t:'抢下来', r:s => { s.add({fame:2,vit:-2,will:1}); if (s.risk(0.25)) { s.add({vit:-4,fame:-2}); return '你动手了。对方也动手了。最后药撒了一半。'; } return '你把药拿走了。没人追上来。'; } },
      { t:'让给他们', r:s => { s.add({fars:2,fame:-1,will:1}); return '你退了半步。管药的人看了你一眼，说：你们那边的人怎么办。'; } }
    ]
  },
{
    id:'reunion_vic_court', w:6, once:false,
    cond:s => s.country==='维多利亚' && (s.has('reunion') || s.career==='整合运动') && !s.has('left_reunion') && s.year===1098 && s.month<=10 && s.age>=16 && atPlace(['伦蒂尼姆'])(s),
    text:s => '王庭军的人在街口设了卡，查袖标。轮到你们的时候，带队的看了一眼橙色，说：这不是萨卡兹的东西。',
    choices:[
      { t:'把袖标摘了，过去', r:s => { s.add({will:-1,fars:2}); return '你把袖标摘了，塞进兜里。过去之后，没人再提。'; } },
      { t:'站着不动', r:s => { s.add({will:3,fame:2,vit:-2}); if (s.risk(0.3)) { s.add({vit:-4}); return '你没动。对方把棍子举起来，又放下。'; } return '你没动。对方看了很久，让开了半步。'; } },
      { t:'说我们也是来打维多利亚人的', r:s => { s.add({know:2,fars:1,fame:-1}); return '带队的人笑了一声，说：那就进去吧。你们进去的时候，后面有人啐了一口。'; } }
    ]
  },
{
    id:'reunion_vic_split', w:6, once:false,
    cond:s => s.country==='维多利亚' && s.career==='整合运动' && inYears(1098, 1100)(s) && s.age>=16,
    text:s => '营地里分成两拨：一拨跟着九，说要在这座城里站住；一拨是塔露拉那时候的老人，说站住也没用。他们问你站哪边。',
    choices:[
      { t:'站九这边', r:s => { s.flag('reunion_nine'); s.add({fars:2,will:2}); return '你说：先活下来。九的人点头，老人那边没说话。'; } },
      { t:'站老人这边', r:s => { s.flag('reunion_old'); s.add({will:3,fame:1}); return '你说：她带我们走到这里。老人拍了拍你的肩。'; } },
      { t:'不站队', r:s => { s.add({fars:3,will:1}); return '你说哪边都不站。两拨人都不再问你。'; } }
    ]
  },
{
    id:'reunion_after_vic', w:6, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.career==='整合运动' && inYears(1099, 1103)(s) && s.age>=16,
    text:s => '仗打完了，整合运动在维多利亚就尴尬起来。城里的人记得橙色袖标，也记得他们在打仗的时候做过什么。有人说该走，有人说该留下来做事。',
    choices:[
      { t:'留下来，把袖标摘了做事', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({will:3,know:2}); return '你把袖标收进包里。城里的事，可以不用袖标去做。'; } },
      { t:'回乌萨斯', r:s => { s.district=''; s.country='乌萨斯'; s.place='乌卡边境'; s.settlement='wild'; s.add({fars:3,will:2}); return '你上了路。走到边境，风就变了。'; } },
      { t:'继续跟着队伍', r:s => { s.add({fame:2,will:2}); return '你留了下来。队伍比从前小，理由还是那些理由。'; } },
    ]
  }
];


/* 维多利亚事件：自救军。分片由原来的 events/维多利亚.ts 拆出。 */
                                                  


const VIC_EVENTS_SELFS             = [
{
    id:'vic_selfsave_swear', w:8, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.has('joint_selfsave') && inYears(1098, 1099)(s) && s.career!=='自救军',
    text:s => '费斯特把一份名单摊在桌上。上面的名字有一半被划掉了。他说：现在退出去还来得及，名字划掉就划掉了。',
    choices:[
      { t:'留下，把名字写上', r:s => { s.leaveCareer(); s.setCareer('自救军',0); s.add({will:4,fame:2}); return '你把名字写在最后。洛洛看了一眼，说：那就这么定了。'; } },
      { t:'只做外围的事', r:s => { s.add({fars:3,know:1}); s.flag('ss_outer'); return '你说你只做外围。费斯特点了点头，说这也够了。'; } },
      { t:'退出', r:s => { s.add({will:-2,fars:1}); return '你把名字从名单上划掉。划的时候，笔尖顿了一下。'; } }
    ]
  },
{
    id:'vic_selfsave_move', w:7, once:false,
    cond:s => s.country==='维多利亚' && s.career==='自救军' && s.age>=16,
    text:s => '今晚要转移。路线是三天前定下的，可今天早上那条街多了两个岗。带路的人问：走原路，还是绕。',
    choices:[
      { t:'走原路，赌他们没换防', r:s => { s.add({fars:2,vit:-2}); if (s.risk(0.2)) { s.die('死在转移的路上'); return '你们走原路。走到一半，岗哨亮了灯。'; } return '你们贴着墙过去。没有灯亮。'; } },
      { t:'绕远路', r:s => { s.add({fars:3,vit:-1,will:1}); return '你们绕了两条街。到地方时天快亮了，人一个没少。'; } },
      { t:'先把人分散藏起来', r:s => { s.add({know:2,will:2}); return '你把队伍拆成三股，藏在三个不同的地方。第二天再合。'; } }
    ]
  },
{
    id:'vic_selfsave_list', w:6, once:false,
    cond:s => s.country==='维多利亚' && s.career==='自救军' && s.age>=16,
    text:s => '名单又长了。新添的名字里有几个是上周才见过的，也有几个是别人替你写上去的——写的人说，他们已经不在了。',
    choices:[
      { t:'把名字一个个核过去', r:s => { s.add({know:3,will:2}); return '你核到半夜。有三个名字重复了，两个写错了。'; } },
      { t:'去问写名字的人', r:s => { s.add({fars:2,will:2}); return '对方说：我也是听说的。你们对了一遍，谁也没见过那几个人。'; } },
      { t:'先不写了，把人救出来再说', r:s => { s.add({will:3,fame:1}); return '你把册子合上。第二天，又有两个名字被添了上去。'; } }
    ]
  },
{ id:'vic_selfsave_doctor', w:5, once:false, cond:s => s.country==='维多利亚' && s.career==='自救军' && s.age>=16,
    text:s => '药快没了。医生说还能撑半个月，也可能三天。名单上要换药的人排了十七个。',
    choices:[
      { t:'按伤重排', r:s => { s.add({know:2,will:2}); return '你排了次序。排到最后几个的时候，笔停了很久。'; } },
      { t:'去黑市换', r:s => { s.add({wealth:-2,fame:1,fars:2}); if (s.risk(0.15)) { s.add({vit:-3}); return '换到了药，也挨了一顿打。'; } return '你换回两盒。卖的人说下次别来。'; } },
      { t:'把药留给能走的人', r:s => { s.add({will:3,fame:-1}); return '你把药给了还能跑的人。走不动的那几个，谁也没说什么。'; } }
    ] },
{ id:'vic_selfsave_radio', w:5, once:false, cond:s => s.country==='维多利亚' && s.career==='自救军' && s.age>=16,
    text:s => '那台旧收音机还能响。有人说用它发消息，也有人说一开机就会被测到。',
    choices:[
      { t:'发一次短的', r:s => { s.add({fame:2,know:2}); if (s.risk(0.2)) { s.flag('ss_radio'); return '消息发出去了。第二天，那条街被搜了一遍。'; } return '消息很短：我们还在这。'; } },
      { t:'只听不发', r:s => { s.add({know:3,fars:1}); return '你听了一夜。广播里在念名字，念到一半断了。'; } },
      { t:'把机器拆了，留着零件', r:s => { s.add({know:1,wealth:1}); return '你把机器拆了。零件能换药。'; } }
    ] },
{ id:'vic_selfsave_kid', w:5, once:false, cond:s => s.country==='维多利亚' && s.career==='自救军' && s.age>=16,
    text:s => '一个孩子跟着队伍走了三天。问他家在哪，他说不知道；问他叫什么，他说了个假名。',
    choices:[
      { t:'带着他', r:s => { s.add({will:2,fame:1,vit:-1}); return '你带着他。他走不动的时候你背一段。'; } },
      { t:'送去收容点', r:s => { s.add({know:2,fars:1}); return '你把他送到收容点。登记的人问名字，你说不知道。'; } },
      { t:'让他自己选', r:s => { s.add({fars:2,will:1}); return '你问他跟不跟。他点头，又摇头，最后还是跟着。'; } }
    ] },
{
    id:'vic_selfsave_after_veterans', w:8, once:true, pri:2, month:12,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1098 && careerIn(['军人','自救军'])(s),
    text:s => '亚历山德莉娜议长在酒馆里见了典范军的退役兵，答应永久保留他们的番号。有人拍了桌子，也有人只是坐着。同一天，她与替停工工厂请愿的工厂主马修争执，一拳打在他鼻梁上。',
    choices:[
      { t:'去酒馆听', r:s => { s.add({know:2,fars:2,will:1}); return '你站在门口。里面的人说：番号保住了，死的人也算有个交代。'; } },
      { t:'递一份名册过去', r:s => { s.add({fame:2,know:1,will:2}); return '你把记得的名字写下来递过去。接的人看了很久，说了声谢谢。'; } },
      { t:'不去', r:s => { s.add({will:1,fars:1}); return '你没去。酒馆的方向亮到很晚。'; } },
    ]
  },
{
    id:'vic_selfsave_after', w:14, once:true, pri:3, month:12, must:1098,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.career==='自救军' && s.year===1098 && s.age>=16,
    text:s => '十二月，战争结束后的第一个冬天。自救军的人聚在原来的厂房里，讨论以后是继续干，还是各自回家。城里的配给、药和王冠，一件件压下来。',
    choices:[
      { t:'留下来，继续做事', r:s => { s.add({will:2,fame:1}); s.startCampaign('londinium_after'); return '你留了下来。厂房里坐满了人，没人先开口。'; } },
      { t:'先回家看看', r:s => { s.add({fars:2,will:2}); return '你回了家。家里人说：回来就好。'; } },
      { t:'把袖标收起来', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:2}); return '你把袖标收进包里。走出厂房，街上很安静。'; } }
    ]
  },
{
    id:'vic_selfsave_1099', w:14, once:true, pri:3, month:1, must:1099,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.career==='自救军' && s.year===1099 && s.age>=16,
    text:s => '1099 年的第一个月，自救军的人还留在原来的厂房里。战争结束了，可配给、药和安置都还缺人做。',
    choices:[
      { t:'留下来，做下去', r:s => { s.add({will:2,fame:1}); s.startCampaign('londinium_1099'); return '你留了下来。厂房里坐满了人，没人先开口。'; } },
      { t:'回家，做自己的事', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:2}); return '你回了家。家里人问你在外面做了什么，你说没什么。'; } },
      { t:'去帮安置的人登记', r:s => { s.add({fame:2,know:2,vit:-1}); return '你登记了一下午名字。名单很长，纸不够用。'; } },
    ]
  }
];


/* 维多利亚事件：塔拉与深池。分片由原来的 events/维多利亚.ts 拆出。 */
                                                  


const VIC_EVENTS_TARA             = [
{
    id:'victoria_tara', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='维多利亚' && s.age>=16,
    text:s => '酒馆里有人唱塔拉的老歌。唱到一半，穿制服的人推门进来，歌就停了。',
    choices:[
      { t:'跟着唱完', r:s => { s.add({fame:2,will:3}); if (s.chance(0.3)) { s.flag('wanted'); s.add({vit:-4}); return '你们被带走了三个。你在里面待了一夜，第二天被放出来，名字已经记上了。'; } return '你们唱完了。穿制服的人站了一会儿，最后什么也没说，走了。'; } },
      { t:'低头喝完自己的', r:s => { s.add({will:1,know:1}); return '你把杯子喝完了。歌停之后，酒馆安静得能听见炉子响。'; } },
      { t:'去把门关上，让他们唱', r:s => { s.add({fame:3,will:2}); return '你把门带上，站在门边。歌一直唱到打烊。'; } }
    ]
  },
{
    id:'vic_tara_neighbor', w:6, once:true,
    cond:s => s.country==='维多利亚' && inYears(1097, 1103)(s) && s.age>=14,
    text:s => '巷子那头在砸门。被砸的是个塔拉人，平时在货场扛包，说话带口音。砸门的人说：这种人早该搬走。',
    choices:[
      { t:'把他藏到自家柴房', r:s => { s.add({will:3,fame:2,vit:-1}); s.flag('hid_tara'); if (s.chance(0.25)) { s.add({wealth:-4,fame:-3}); return '搜的人进来看了柴房。你说是自家杂物，他们翻了翻，走了——顺手拿走了你半袋面。'; } return '他在柴房待了两天，趁夜走了。走时说了句你听不懂的话。'; } },
      { t:'装作不认识', r:s => { s.add({fars:2,will:-1}); return '你把门关上。砸门的声音持续了大概十分钟。'; } },
      { t:'去叫巡警', r:s => { s.add({wealth:2,fame:-2}); s.flag('informer'); return '巡警来得很快。他们把人带走的时候，巷子里没人说话。'; } }
    ]
  },
{
    id:'vic_tara_rise', w:8, once:true, pri:1, month:9,
    cond:s => s.country==='维多利亚' && s.year===1098 && s.month===9 && s.age>=15 && atPlace(['小丘郡', '乡下', '无名小镇', '斯塔福德'])(s),
    text:s => '街坊在传：威灵顿公爵要宣布塔拉独立。也有人说，独立了又怎样，工钱还是那么点。',
    choices:[
      { t:'上街看看', r:s => { s.startCampaign('tara_rise'); s.add({will:2}); return '你上了街。街上的人比你想的多。'; } },
      { t:'回家，把门关好', r:s => { s.add({fars:2,will:1}); return '你把门关好。外面响了一夜，第二天照常上工。'; } },
      { t:'收拾东西，准备走', r:s => { s.place='开斯特'; s.add({fars:3,wealth:-2}); return '你走了。走到半路，听见后面有人放焰火。'; } , when:s => s.place!=='开斯特' }
    ]
  },
{
    id:'tara_refugee', w:6, once:true,
    cond:s => s.country==='维多利亚' && inYears(1097, 1099)(s) && s.age>=14 &&
              atPlace(['乡下', '无名村庄', '无名小镇', '小丘郡', '卡拉顿'])(s),
    text:s => '路上遇到一队塔拉流民。领头的是个背账本的医生，他说：做了亏心事，我就总觉得要记下来。后面跟着的人里，有孩子，也有伤员。',
    choices:[
      { t:'给他们指条能走的路', r:s => { s.add({fame:2,will:2,know:1}); return '你告诉他们哪条路没有卡子。医生说谢谢，把一包药塞给你。'; } },
      { t:'把家里的吃的分一些', r:s => { s.add({will:3,fame:2,wealth:-2}); return '你分了一半出去。他们走的时候，孩子在门口站了很久。'; } },
      { t:'关门', r:s => { s.add({fars:2,will:-2}); return '你把门关上。外面的人敲了两下，就没再敲。'; } }
    ]
  },
{
    id:'tara_deep_pool', w:7, once:true, pri:1,
    cond:s => s.country==='维多利亚' && inYears(1095, 1098)(s) && !(s.year===1098 && s.month>=11) && s.age>=16 &&
              atPlace(['小丘郡', '卡拉顿', '乡下', '无名小镇', '斯塔福德'])(s) && s.career!=='深池',
    text:s => '有人带话给你：城外的林子里有场集会，去的人都是塔拉人。带话的人说，他们自称深池。',
    choices:[
      { t:'去，加入他们', r:s => { s.setCareer('深池',0); s.add({will:4,fame:2,vit:1}); s.flag('deep_pool'); return '你去了。林子里点着火，讲话的人说：我们要烧穿的，是那座虚假的庞然大物。'; } },
      { t:'只帮着递消息', r:s => { s.add({fars:3,know:2}); s.flag('deep_contact'); return '你答应递消息。他们给了你一个词，说以后有人问起，就答这个词。'; } },
      { t:'不去', r:s => { s.add({will:1,fars:1}); return '你没去。那天夜里，林子的方向亮了一下。'; } }
    ]
  },
{
    id:'tara_return', w:8, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.year===1098 && s.month>=9 && s.age>=15 &&
              atPlace(['小丘郡', '卡拉顿', '乡下', '无名小镇', '斯塔福德'])(s) && !careerIn(['军人','内卫','干员','深池'])(s) && !s.has('fought_' + s.year),
    text:s => '塔拉光复了。报童在街口喊：塔拉领土全部光复，夏末节前全境恢复和平。有人当场就哭了，也有人在收拾行李。',
    choices:[
      { t:'回塔拉去', r:s => { s.place='纳斯尔纱'; s.startCampaign('tara_home'); s.add({will:2}); return '你跟着人流往回走。路上的人越来越多，说的话你也听得懂。'; }},
      { t:'留在这里', r:s => { s.add({will:1,know:1}); return '你留下了。广播里天天说塔拉的事，你听着，没动。'; } },
      { t:'去伦蒂尼姆看看', r:s => { s.place='伦蒂尼姆'; s.add({fars:3,wealth:-1}); return '你去了伦蒂尼姆。城还没修好，街上的人换了口音。'; } , when:s => s.place!=='伦蒂尼姆' }
    ]
  },
{
    id:'deep_pool_call', lifecycle:{ from: [1098, 6], to: [1098, 8] }, w:9, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.career==='深池' && s.year===1098 && s.month>=6 && s.month<=8 && !s.has('fought_' + s.year),
    text:s => '上头传话：轮到你动了。地点在城里的塔拉街区，任务不在纸上。',
    choices:[
      { t:'去', r:s => { s.place='伦蒂尼姆'; s.startCampaign('deep_pool_camp'); s.add({will:2}); return '你去了。接头的人只说了一句：名单在你手里。'; }},
      { t:'推说自己走不开', r:s => { s.add({fars:2,will:1}); return '你说走不开。对方看了你一眼，说：那就等下一次。'; } }
    ]
  },
{
    id:'deep_pool_deadmire', lifecycle:{ to: [1100, 12] }, w:8, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.career==='深池' && inYears(1098, 1100)(s) && s.age>=18,
    text:s => '见面时她没穿礼服，桌上摊着一张塔拉地图。她说：在深池，叫我首领就行。然后她抬手，指尖亮起一小簇火。',
    choices:[
      { t:'把手伸过去', r:s => { s.add({arts:8,vit:-3,will:3,fame:2}); s.flag('dp_fire'); s.infect(6); return '火苗燎过掌心，烫了一下就灭了。从那天起，掌心那块烫痕一直没有消。'; } },
      { t:'问她这火要什么', r:s => { s.add({know:3,will:2}); s.flag('dp_asked'); return '她说：要你们。说完她笑了，火没有熄。'; } },
      { t:'退后一步', r:s => { s.add({fars:3,will:1}); if (s.risk(0.3)) { s.die('被红龙的火焰烧尽'); return '你退后，火却先到了。'; } return '你退后一步。她没有追，只是把火收回掌心。'; } }
    ]
  },
{
    id:'dead_mire_reckoning', lifecycle:{ from: [1099, 1], to: [1102, 12] }, w:7, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.has('dp_fire') && s.age>=16 && inYears(1099, 1102)(s),
    text:s => '伤口一直不好。白天还能压住，夜里发烫，像有火在皮下走。你开始分不清哪些念头是自己的，哪些是深池要你变成的样子。',
    choices:[
      { t:'让它继续烧', r:s => { s.flag('dp_fire_high'); s.add({arts:6,vit:-5,will:3}); s.infect(8); if (s.risk(0.2)) { s.die('被自己的火燃尽'); return '你没有停。火从里面烧到了外面。'; } return '你没让它停。火更亮了，你也更轻了。'; } },
      { t:'去找守灵人，把火还回去', r:s => { s.flags.delete('dp_fire'); s.flags.delete('dp_fire_high'); s.add({fame:-2,arts:-5,vit:2,will:2}); s.flag('fire_returned'); return '守灵人让你把手伸进火里。火被一点点引出去，你吐了很久的血，但活下来了。掌心那块白，慢慢褪了。'; } },
      { t:'离开塔拉，走得越远越好', r:s => { if (s.careerTier >= 1 || s.stats.fame >= 30) s.flag('dp_officer'); s.flag('dp_fled'); s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({fars:4,will:2,vit:1}); return '你往北走。走得越远，火越小。到最后只剩一点，藏在指缝里。'; } }
    ]
  },
{
    id:'tara_nasrsha_call', w:9, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.year===1098 && s.month>=10 && s.age>=16 && !s.has('fought_' + s.year) &&
              atPlace(['小丘郡', '卡拉顿', '乡下', '无名小镇', '纳斯尔纱', '斯塔福德'])(s),
    text:s => '号外喊得比往常响：塔拉领土全部光复，夏末节前全境恢复和平。街上又传另一件事——纳斯尔纱要办还火仪式。据说那位殿下会亲自到场；也有人说，从北边回来的那条红龙才是今晚要等的人。',
    choices:[
      { t:'去纳斯尔纱', r:s => { s.place='纳斯尔纱'; s.flag('ns_go'); s.add({will:2,know:1}); return '你往首府走。路上的人越来越多，说的都是同一个名字。'; } },
      { t:'留在原地，等消息', r:s => { s.add({fars:2,will:1}); return '你留下了。消息一条条来，一条比一条含糊。'; } },
      { t:'趁乱去小丘郡找活', r:s => { s.place='小丘郡'; s.add({wealth:2,fars:1}); return '你去了小丘郡。那边在收拾，缺人。'; } }
    ]
  },
{
    id:'tara_nasrsha_rite', w:9, once:true, pri:2, month:12,
    cond:s => s.country==='维多利亚' && s.has('ns_go') && s.year===1098 && s.month===12 && s.place==='纳斯尔纱',
    text:s => '纳斯尔纱的街上挂满了旧旗。守灵人抬着棺椁走过广场，把火举到每一扇窗前：这是还火，把借来的火还给死者。守灵人说，还火不是为了让死者回来，是让火照亮他们往前走的路。围观的人手里也举着火，火苗不大，但一直没灭。',
    choices:[
      { t:'跟着队伍走完还火', r:s => { s.add({will:3,know:2,fame:1}); s.flag('ns_rite'); return '你跟着走完一整条街。最后一家窗前的火灭了，你的火还在。'; } },
      { t:'去找那个从北边回来的红龙', r:s => { s.add({fars:2,know:3}); s.flag('ns_find_laft'); return '你在一间旧屋外看见她。白发上落着灰，她站在门口，没有进去。'; } },
      { t:'站在广场边上看', r:s => { s.add({fars:2,will:1}); return '你站到火快熄。守灵人的歌一句没听懂，调子却记住了。'; } },
      { t:'走到队伍里，把火还回去', when:s => s.has('dp_fire'), r:s => {
          const high = s.has('dp_fire_high') || s.stats.arts >= 85;
          if (high) {
            if (s.risk(0.45)) { s.die('在还火仪式上被自己的火反噬'); return '你跟着队伍走进火里。火从里面烧出来，守灵人的歌没能压住它。'; }
            s.flags.delete('dp_fire'); s.flags.delete('dp_fire_high');
            s.add({arts:-8, vit:-4, will:3});
            return '火被一点点引出去。你吐了很久的血，但活下来了。掌心那块白，慢慢褪了。';
          }
          s.flags.delete('dp_fire'); s.flags.delete('dp_fire_high');
          s.add({arts:-3, vit:2, will:3, fame:1});
          return '你把手伸进队列的火里。火苗认得你，走得很轻。守灵人看了你一眼，说：还回去了。';
        } }
    ]
  },
{
    id:'tara_nasrsha_handover', w:9, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.has('ns_go') && (s.has('ns_rite') || s.has('ns_find_laft')),
    text:s => '仪式最后，两个德拉克女人在堡垒的阶前对看，都是白发；一个身上的紫火还旺着，一个刚从北边回来，衣角带着黑林的灰。她们隔着一堆将熄的火看对方，谁也没有先开口。守灵人退到一边——两条红龙之间的事，他们不介入。',
    choices:[
      { t:'站进送葬的队伍，把仪式看完', r:s => { s.add({will:2,fame:1}); s.flag('ns_laft'); return '你跪下的时候，看见她接过去的手在抖。'; } },
      { t:'站在原地看着', r:s => { s.add({fars:3,know:2}); s.flag('ns_watch'); return '你没跪。也没人要求你跪。'; } },
      { t:'退到人群后面', r:s => { s.add({fars:2,will:-1}); return '你退回人群。阶前的话你只听见半句。'; } }
    ]
  },
{
    id:'fire_return_rite', lifecycle:{ to: [1102, 12] }, w:9, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.has('dp_fire') && s.age>=16 && inYears(1099, 1102)(s) &&
              atPlace(['纳斯尔纱', '小丘郡', '乡下', '无名小镇', '卡拉顿', '斯塔福德'])(s),
    text:s => '你打听到守灵人的聚落。他们不问你来做什么，只等你说完，才开口：还火是给死人的。你要还，就等下一场葬礼——跟着走完，别出声，也别回头看。',
    choices:[
      { t:'等下一场葬礼，跟着送葬队伍走完', r:s => {
          const high = s.has('dp_fire_high') || s.stats.arts >= 85;
          if (high) {
            if (s.risk(0.45)) { s.die('在还火仪式上被自己的火反噬'); return '你跟着队伍走进去。火先动了，守灵人的歌没能压住它。'; }
            s.flags.delete('dp_fire'); s.flags.delete('dp_fire_high');
            s.add({arts:-8, vit:-4, will:3});
            return '火被一点点引出去。你吐了很久的血，但活下来了。';
          }
          s.flags.delete('dp_fire'); s.flags.delete('dp_fire_high');
          s.add({arts:-3, vit:2, will:3, fame:1});
          return '火走得比你想的轻。守灵人把灰收起来，说：还回去了。';
        } },
      { t:'不跟了，在门口站一会儿走开', r:s => { s.add({fars:2,will:1}); return '你在门口站了一会儿，听见里面的歌。你没有进去。'; } },
      { t:'把火再握住一会儿', r:s => { s.flag('dp_fire_high'); s.add({arts:4,vit:-3,will:2}); s.infect(5); return '你没等那场葬礼。火在掌心亮了一下，像在笑。'; } }
    ]
  },
{
    id:'dead_mire_execution', w:3, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.has('dp_fled') && s.has('dp_officer') && inYears(1099, 1103)(s),
    text:s => '夜里有人敲门。门口站着两个穿深色外套的人，没带武器。他们说：首领要见你，只问几句话。巷口有人提着一盏灯等。',
    choices:[
      { t:'跟他们走', r:s => { if (s.risk(0.8)) { s.die('被深池处理'); return '你跟着灯走。走进巷子深处，灯灭了。'; } s.add({will:-3,fame:-3,wealth:-2}); s.flag('dp_spared'); return '你被带到一间没有窗的屋子。首领坐在桌后，问了几个名字。最后说：走吧，别再回来。'; } },
      { t:'从后窗跑', r:s => { if (s.risk(0.5)) { s.die('被深池处理'); return '你从后窗翻出去，巷口有人在等。'; } s.place='乡下'; s.add({fars:4,vit:-2,will:1}); s.flag('dp_escaped'); return '你从后窗翻出去，跑了一夜。天亮时回头看，那栋楼已经空了。'; } },
      { t:'报上自己的名字，不跑', r:s => { s.die('被深池处理'); return '你报了自己的名字，包括当年那个番号。对面的人把它记了下来。之后没有消息。'; } }
    ]
  },
{ id:'deep_pool_oath', w:5, once:false, cond:s => s.country==='维多利亚' && s.career==='深池' && s.year<=1098 && s.age>=16,
    text:s => '夜里有人念誓词，念到一半停下来，问你要不要把手按在火盆边。',
    choices:[
      { t:'放上去', r:s => { s.add({will:3,arts:3,vit:-2}); return '火苗燎过来，手背烫了一下，留下了一块浅白的印。'; } },
      { t:'只念，不放', r:s => { s.add({know:2,will:1}); return '你念完了。念的人看了你一眼，没说什么。'; } },
      { t:'问他为什么', r:s => { s.add({know:3,fars:1}); return '他说：因为火记得。你记住了这句话。'; } }
    ] },
{ id:'deep_pool_letter', w:5, once:false, cond:s => s.country==='维多利亚' && s.career==='深池' && s.year<=1098 && s.age>=16,
    text:s => '一封从纳斯尔纱来的信，封口压着一小块紫蜡。送信的人说：看完就烧。',
    choices:[
      { t:'看，然后烧', r:s => { s.add({know:3,will:1}); return '信里只有几行字。你烧了，灰倒进水里。'; } },
      { t:'抄一份再烧', r:s => { s.flag('dp_copy2'); s.add({know:2,fars:2}); return '你抄了一份，藏起来。烧的时候手有点抖。'; } },
      { t:'不看，直接烧', r:s => { s.add({will:2,fars:1}); return '你没看。火烧得很快。'; } }
    ] },
{ id:'deep_pool_burn', w:5, once:false, cond:s => s.country==='维多利亚' && s.career==='深池' && s.year<=1098 && s.age>=16,
    text:s => '任务是把一间仓库清空。里面堆着的不是货，是别人攒了一辈子的东西。',
    choices:[
      { t:'照做', r:s => { s.add({will:2,fame:1}); return '你点了火。站在外面看的时候，没人说话。'; } },
      { t:'先把能用的搬走', r:s => { s.add({wealth:2,fame:-1}); return '你搬了两车。火起来的时候，车上还堆着。'; } },
      { t:'只烧一半', r:s => { s.add({will:1,know:2}); if (s.risk(0.2)) { s.add({fame:-2}); return '你留了一半。上面的人问起来，你说没找到钥匙。'; } return '你烧了一半。剩下的一半，后来被人搬空了。'; } }
    ] },
{
    id:'deep_pool_ledger', lifecycle:{ from: [1098, 11], to: [1098, 12] }, w:7, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.career==='深池' && s.has('deep_pool') && inYears(1098, 1098)(s) && s.age>=16 && (s.has('dp_spared') || s.has('dp_escaped') || s.has('dp_copy2') || s.has('dp_asked') || s.has('deep_contact')),
    text:s => {
      if (s.has('dp_spared')) return '有人来找你，是你放走过的那一个。他说名单上有你的名字，是他自己划掉的。';
      if (s.has('dp_escaped')) return '你逃出来的那条路，现在被堵上了。有人在墙上画了一个记号，是深池的。';
      if (s.has('dp_copy2')) return '你抄的那份信，有人知道它还在。来的人没说要什么，只说：烧了它。';
      return '有人问起你那天在仓库里看见了什么。问得很细，连箱子摆在哪都问。';
    },
    choices:[
      { t:'照他说的做', r:s => { s.add({will:2,fame:-1}); return '你照做了。之后没人再提这件事，但你也再没睡踏实。'; } },
      { t:'留一手', r:s => { s.flag('dp_kept'); s.add({fars:3,know:2}); return '你留了一手。留的那点东西，后来救过你一次。'; } },
      { t:'离开深池', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:2,will:2}); return '你把紫蜡和袖标都留在桌上，走了。'; } }
    ]
  },
{
    id:'deep_pool_disband', w:8, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.career==='深池' && s.year===1098 && s.month>=11,
    text:s => '话传下来了：爱布拉娜死后，深池的目标已经完成，队伍要散。旧部把她的遗言带出来：剩下的人各自去找活路。也有人说，那是拉芙希妮让人带的话。',
    choices:[
      { t:'把袖标收进箱底', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({will:3,fars:2}); return '你把袖标收好，后来再没戴过。'; } },
      { t:'跟着剩下的人回塔拉', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.place='小丘郡'; s.add({fars:2,will:2}); return '你跟着人流往塔拉走。队伍里没人再提那个名字。'; } },
      { t:'留下来，等消息', r:s => { s.add({will:2,know:2}); return '你留下来了。有人说还会有人来，也许吧。'; } }
    ]
  },
{
      id:'deep_pool_small_hill', w:14, once:true, pri:3, month:9, must:1097,
      cond:s => s.country==='维多利亚' && s.career==='深池' && s.age>=16 && atPlace(['小丘郡','卡拉顿','纳斯尔纱','乡下','无名小镇','斯塔福德'])(s),
      text:s => '小丘郡的宴会上，炸弹响了。驻军把街区围了，说是搜人。有人从人堆里挤过来，递给你一张纸条：今晚动手。',
      choices:[
        { t:'按计划动手', r:s => { s.add({will:2,fame:1}); s.place='小丘郡'; s.startCampaign('small_hill_deep'); return '你把纸条烧了。天黑之后，巷子里开始有人走动。'; } },
        { t:'留在城外接应', r:s => { s.add({fars:2,know:1}); return '你留在城外。天亮的时候，城里出来的人比进去的少。'; } },
        { t:'把消息送回去', r:s => { s.add({know:2,fars:2,fame:-1}); return '你把消息送回去了。送信的人没有回来。'; } },
      ]
    },
{
      id:'deep_pool_nasrsha', lifecycle:{ from: [1098, 11], to: [1098, 11] }, w:14, once:true, pri:3, month:11, must:1098,
      cond:s => s.country==='维多利亚' && s.career==='深池' && s.age>=16 && atPlace(['小丘郡','纳斯尔纱','卡拉顿','乡下','无名小镇','伦蒂尼姆'])(s),
      text:s => '夏末节前的守灵夜，上面传下话：回纳斯尔纱。今晚全城的火都要点起来，别问为谁点的。你放下手里的活，往首府赶。',
      choices:[
        { t:'跟着队伍去纳斯尔纱', r:s => { s.add({will:2}); s.place='纳斯尔纱'; s.startCampaign('tara_coup'); return '你往首府走。路上的人越来越多，说的都是同一个名字。'; } },
        { t:'留在小丘郡', r:s => { s.add({fars:2,will:1}); return '你留在了小丘郡。首府的消息，第二天才传过来。'; } },
        { t:'把袖标收起来，先看着', r:s => { s.add({know:2,fars:2}); return '你把袖标收进包里。街上的人从你身边走过去。'; } },
      ]
    },
{
    id:'deep_pool_after', lifecycle:{ from: [1098, 12], to: [1098, 12] }, w:6, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.has('deep_pool') && s.year===1098 && s.month>=12 && s.age>=16 && atPlace(['小丘郡','纳斯尔纱','卡拉顿','伦蒂尼姆','乡下','无名小镇','斯塔福德'])(s),
    text:s => '深池散了。有人说爱布拉娜走了，也有人说她带着死去的人离开了。塔拉独立了，可塔拉人的日子没有一下子变好：税还在，矿还在，只是收税和开矿的人换了名字。',
    choices:[
      { t:'回塔拉去', r:s => { s.place='纳斯尔纱'; s.add({will:3,fars:2}); return '你回了塔拉。纳斯尔纱的墙还没修完，街上多了新旗子。'; } },
      { t:'留在伦蒂尼姆', r:s => { s.add({fars:2,will:2}); return '你留在了伦蒂尼姆。这里的口音慢慢变了。'; } },
      { t:'把过去收起来', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:2}); return '你把袖标收进箱底。后来再没戴过。'; } },
    ]
  },
{
    id:'tara_after', w:6, once:true, pri:1,
    cond:s => s.country==='维多利亚' && inYears(1099, 1103)(s) && s.age>=16 && s.month>=3 && s.month<=5 && atPlace(['小丘郡','纳斯尔纱','卡拉顿','乡下','无名小镇','斯塔福德'])(s),
    text:s => { const n = Math.max(1, s.year - 1098); const nth = ['第一个','第二个','第三个','第四个','第五个'][Math.min(4, n - 1)]; return '塔拉独立后的' + nth + '春天。威灵顿公爵的人来清点田亩，数目和从前差不多，只是换了一面旗。老兵在酒馆里说：独立是独立了，地还是那些地。'; },
    choices:[
      { t:'下地干活', r:s => { s.add({vit:2,will:2,wealth:1}); return '你下地干了一季。收成不好不坏。'; } },
      { t:'去城里听听', r:s => { s.add({know:2,fars:2}); return '城里的人说得很热闹。你听着，觉得有些话听过很多遍了。'; } },
      { t:'去考据那段历史', r:s => { s.add({know:3,fame:1,will:1}); return '你记下一些名字和日子。写的时候，窗外有人放了一串焰火。'; } },
    ]
  }
];


/* 维多利亚事件：伦蒂尼姆战争与战役入口。分片由原来的 events/维多利亚.ts 拆出。 */
                                                  


const VIC_EVENTS_WAR             = [
{
    id:'vic_small_hill', w:9, once:true, pri:1, month:9,
    cond:s => s.country==='维多利亚' && s.place==='小丘郡' && s.year===1097 && s.month===9 && s.age>=14 && !s.has('fought_' + s.year),
    text:s => '驻军把街区围了，说是在搜「窝藏暴徒的人」。街上的人被赶到墙根下，一个一个地查证件。有人开始往后巷跑。',
    choices:[
      { t:'跟着人群往后巷', r:s => { if (s.has('fought_' + s.year)) return '今年你已经打过一场了。这边的事，你只听说。'; s.startCampaign('small_hill'); s.add({fars:2}); return '你跟着人挤进后巷。前面有人在砸锁。'; } },
      { t:'站在原地，把证件举好', r:s => { s.add({will:2,know:1}); if (s.chance(0.3)) { s.add({vit:-3,wealth:-2}); return '他们把你从头到脚看了一遍，证件扔回你脸上，说滚。'; } return '他们看了证件，挥手让你走。你走的时候听见后面有人在喊。'; } },
      { t:'翻墙出城', r:s => { s.place='乡下'; s.add({fars:3,vit:-2}); return '你翻墙的时候划破了手。回头看，街区那边起了烟。'; } , when:s => s.place!=='乡下' }
    ]
  },
{
    id:'vic_sarkaz_retreat', w:9, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1098 && s.month===10 && s.age>=15 &&
              (s.race.n==='萨卡兹' || careerIn(['佣兵','王庭军'])(s)),
    text:s => '十月，营地里开始烧东西。撤退令下来了，能走的都走，走不了的留下。有人在问：骸骨够不够。',
    choices:[
      { t:'跟着队伍撤', r:s => { s.startCampaign('sarkaz_retreat'); s.add({will:1}); return '你收拾了东西。队伍已经在往城外排了。'; } },
      { t:'先送走伤员再走', r:s => { s.startCampaign('sarkaz_retreat'); s.add({fame:1,will:2}); return '你留下帮伤员。队伍走得很慢，慢得让人心慌。'; } },
      { t:'不关我的事，回城里去', r:s => { s.add({fars:2,will:-1}); return '你回了城里。街上空了，岗哨也换了人。'; } }
    ]
  },
{
    id:'vic_karatown', w:10, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.place==='卡拉顿' && s.year===1097 && s.month>=10 && s.age>=15 && !s.has('fought_' + s.year),
    text:s => '晚上九点，感染者工厂换班。工人们把破旧的防护设备交给来接班的人，街上一下子挤满了人。有人往夏栎小姐的店走，也有人直接回社区。',
    choices:[
      { t:'去店里坐坐', r:s => { s.startCampaign('karatown'); s.add({will:1}); return '你推门进去。里面比外面暖和，也比外面安静。'; } },
      { t:'去社区看看', r:s => { s.startCampaign('karatown'); s.add({fars:1}); return '你往社区走。路灯坏了两盏，剩下的那盏忽明忽暗。'; } },
      { t:'直接回家，不掺和', r:s => { s.add({vit:2,will:1}); return '你回了家。锅炉的声音隔着两条街还能听见。'; } }
    ]
  },
{
    id:'vic_small_hill_siege', w:8, once:true, pri:1, month:9,
    cond:s => s.country==='维多利亚' && s.place==='小丘郡' && s.year===1097 && s.month===9 && s.career==='军人' && !s.has('fought_' + s.year),
    text:s => '你在小丘郡驻了快十年。城不大，靠农业和几个轻工把人养着，平时没多少外人来——直到深池的人出现。通讯断了以后，能听见的只有零星的交火声。',
    choices:[
      { t:'按命令守住', r:s => { if (s.has('fought_' + s.year)) return '今年你已经打过一场了。这边的事，你只听说。'; s.startCampaign('small_hill_siege'); s.add({will:2}); return '你把命令传下去。街上已经没什么人了。'; } },
      { t:'先把平民疏散', r:s => { if (s.has('fought_' + s.year)) return '今年你已经打过一场了。这边的事，你只听说。'; s.startCampaign('small_hill_siege'); s.add({fame:1,will:1}); return '你打开仓库和学校，把人往里塞。'; } },
      { t:'脱了军装，混进人流', roles:['soldier'], r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:1}); return '你换了衣服，从后街走了。后来的事，你是听说的。'; } }
    ]
  },
{
      id:'student_royal_tomb', w:12, once:true, pri:3, month:7,
      cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1098 && careerIn(['学者','学生','文官','商人'])(s) && s.age>=16 && !s.has('fought_' + s.year),
      text:s => '阿勒黛把地图摊在桌上：诸王长眠之所就在城里，国剑也在下面。她说：要去，就趁现在。',
      choices:[
        { t:'跟着下去', r:s => { s.add({will:3}); s.startCampaign('royal_tomb'); return '你跟着下了墓道。下面的路比上面窄。'; } },
        { t:'留在上面望风', r:s => { s.add({fars:2,will:2}); return '你留在入口。下面传来的声音，很久才停。'; } },
        { t:'先把家里人送出城', r:s => { s.add({will:3,fars:2,wealth:-1}); return '你把家里人送走了。回来时，城门口已经戒严。'; } },
      ]
    },
{
      id:'vic_ghost_hat', w:12, once:true, pri:3, month:9,
      cond:s => s.country==='维多利亚' && s.year===1098 && careerIn(['商人','文官','议员'])(s) && s.age>=16 && atPlace(['伦蒂尼姆','开斯特','高多汀','港口城','乡下','无名小镇','某座移动城市'])(s),
      text:s => '一个戴灰礼帽的人找到你，说开斯特公爵有一封信要送出城，问你要不要接这趟。',
      choices:[
        { t:'接这趟', r:s => { s.add({know:1}); s.startCampaign('ghost_hat'); return '你接了信。信封上没有名字。'; } },
        { t:'问他为什么找你', r:s => { s.add({know:3,fars:1}); return '他说：因为你认识路，也认识人。'; } },
        { t:'不接', r:s => { s.add({fars:2,will:1}); return '你走了。那人也不拦，只把帽子压低了一点。'; } },
      ]
    },
{
      id:'student_steamknight', w:14, once:true, pri:3, month:10,
      cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1098 && careerIn(['工人','学者','学生','商人'])(s) && s.age>=16,
      text:s => '十月的伦蒂尼姆，各方的人都在往圣王会西部大堂前赶。工坊里最后两副蒸汽甲胄还立在原处。',
      choices:[
        { t:'跟着队伍往大堂走', r:s => { s.add({will:2,fame:1}); s.startCampaign('steam_knight'); return '你跟着走。街上的人比你想的多。'; } },
        { t:'先去工坊', r:s => { s.add({know:2,fars:2}); return '你去了工坊。甲胄上的纹章已经磨平了。'; } },
        { t:'把家里人送走', r:s => { s.add({fars:2,will:2}); return '你把家里人送出城。回来时，城门已经关了半边。'; } },
      ]
    },
{
      id:'vic_parliament_vote', w:12, once:true, pri:3, month:12,
      cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1098 && careerIn(['议员','文官','商人','学者'])(s) && s.age>=18,
      text:s => '十二月，西涅塞德大堂要开一场大会。有人说王冠不见了，有人说王冠从来就不算什么。',
      choices:[
        { t:'去大堂外听', r:s => { s.add({will:2,know:1}); s.startCampaign('parliament_vote'); return '你去了。大堂外面站满了人。'; } },
        { t:'去问议会的熟人', r:s => { s.add({know:3,fars:1}); return '你的熟人只说了一句：今天会很长。'; } },
        { t:'回乡下避一避', r:s => { s.place='乡下'; s.add({fars:3,will:1}); return '你回了乡下。城里的事，你是从报纸上看的。'; } },
      ]
    },
{
      id:'vic_king_sleep_news', w:7, once:true, pri:1, month:7,
      cond:s => s.country==='维多利亚' && s.year===1098 && s.age>=14,
      text:s => '七月，城里传开一件事：有人进了诸王长眠之所，把国剑「诸王之息」带了出来。也有人说，那下面还站着最后一个蒸汽骑士。',
      choices:[
        { t:'把这件事记下来', r:s => { s.add({know:2,will:1}); return '你记下了。后来听说这件事的人越来越多。'; } },
        { t:'听听就过', r:s => { s.add({fars:1,will:1}); return '你听完就过去了。街上的传单第二天就换了。'; } },
      ]
    },
{
      id:'vic_norbert_news', w:7, once:true, pri:1, month:8,
      cond:s => s.country==='维多利亚' && s.year===1098 && s.age>=14,
      text:s => '诺伯特区和主城区断开的那天，广播说这是「临时措施」。城里的粮食当天就涨了一倍。',
      choices:[
        { t:'去粮店排队', r:s => { s.add({wealth:-1,vit:1,fars:1}); return '你排了半天，买到半袋面。'; } },
        { t:'去打听那边的消息', r:s => { s.add({know:2,fars:2}); return '你打听到几个名字。没有人知道他们还在不在。'; } },
      ]
    },
{
      id:'vic_ridge_news', w:7, once:true, pri:1, month:9,
      cond:s => s.country==='维多利亚' && s.year===1098 && s.age>=14,
      text:s => '银石崖那边打了一仗。开斯特的旗舰被击毁了。报纸上只登了三行字。',
      choices:[
        { t:'把三行字看完', r:s => { s.add({know:2,will:1}); return '你看完把报纸折好。三行字下面，是一整版广告。'; } },
        { t:'去问从前线回来的人', r:s => { s.add({know:3,fars:2}); return '回来的人说了很久。最后一句是：别去。'; } },
      ]
    },
{
      id:'vic_final_news', w:7, once:true, pri:1, month:10,
      cond:s => s.country==='维多利亚' && s.year===1098 && s.age>=14,
      text:s => '十月，圣王会西部大堂前的决战结束了。萨卡兹的旗子降下来，城外的军队开始往边境撤。',
      choices:[
        { t:'去街上看看', r:s => { s.add({fars:2,will:2}); return '你上了街。街上的人比你想的多，也比你想的安静。'; } },
        { t:'留在家里', r:s => { s.add({will:1,wealth:1}); return '你留在家里。外面的声音一直响到后半夜。'; } },
      ]
    },
{
      id:'vic_dinner_news', w:7, once:true, pri:1, month:12,
      cond:s => s.country==='维多利亚' && s.year===1098 && s.age>=14,
      text:s => '十二月，西涅塞德大堂的演说传遍了全城：维多利亚将废除君主制。王冠据说被人偷走，放在了议长的办公室里。',
      choices:[
        { t:'把演说听完', r:s => { s.add({will:2,know:1}); return '你听完了。人群安静了一下，然后有人开始鼓掌。'; } },
        { t:'回去过日子', r:s => { s.add({wealth:1,will:1}); return '你回去了。日子比演说长。'; } },
      ]
    },
{
    id:'vic_joint_1098', w:14, once:true, pri:3, month:7, must:1098,
    cond:s => s.country==='维多利亚' && s.year===1098 && s.age>=16 &&
              (s.place==='伦蒂尼姆' || s.career==='军人' || (s.career==='深池' && atPlace(['小丘郡','卡拉顿','纳斯尔纱','乡下','无名小镇','斯塔福德'])(s))) &&
              careerIn(['军人','自救军','深池','王庭军','工人','学生','流民','商人','学者','文官','议员','整合运动',''])(s),
    text:s => s.career==='军人'
      ? '七月，命令下来了：伦蒂尼姆要打。你的部队正往城里开，路上不断有别的番号汇进来。城外的公爵军、城里的萨卡兹、巷子里的自救军——每个人都在等第一声炮响。'
      : '七月，伦蒂尼姆的仗要打起来了。城外公爵的军队越聚越多，城里的萨卡兹岗哨没有撤，自救军在巷子里发名单，深池的人从塔拉来，城防军的名册被重新翻了出来，王庭的军团还守在原来的营房里。这座城里的每一个人，都在从自己的位置上看这场仗。',
    choices:s => {
      const start = st => { if (!st.has('fought_' + st.year)) st.startCampaign('londinium_joint'); };
      if (s.career === '军人') return [
        { t:'随部队开拔，进城', roles:['soldier'], r:s => { s.place='伦蒂尼姆'; s.add({will:2,fame:1}); start(s); return '你跟着队伍进了城。街上的人贴着墙走，没人抬头看旗。'; } },
        { t:'先把家里人送出城，再归队', r:s => { s.place='伦蒂尼姆'; s.add({will:2,fars:2}); start(s); return '你把家里人送走，回到队伍里。城门口已经戒严。'; } },
        { t:'申请留守城外', r:s => { s.add({fars:2,will:1}); return '你留在了城外。城里的消息一条条传出来，一条比一条坏。'; } }
      ];
      return [
        { t:'上街去，看看会发生什么', r:s => { s.place='伦蒂尼姆'; s.add({will:2,fame:1}); start(s); return '你出了门。街上的人比平时多，也比平时安静。'; } },
        { t:'先把家里人送出城', r:s => { s.place='伦蒂尼姆'; s.add({will:2,fars:2}); start(s); return '你把家里人送走了。回来时，城门口已经戒严。'; } },
        { t:'留在家里，把门关好', r:s => { s.add({will:1,fars:2}); s.flag('skipped_londinium'); return '你把门关好。外面一直响，响了很多天。'; } }
      ];
    }
  },
{
    id:'vic_steam_armor', w:2, once:true, pri:1, month:10,
    cond:s => s.country==='维多利亚' && s.place==='伦蒂尼姆' && s.year===1098 && s.age>=16,
    text:s => '十月，城里的仗还没停。你在一间工坊里看见一副旧蒸汽甲胄。老工匠说，这是查尔斯·林奇爵士的备用甲——林奇是维多利亚最后一位受封的蒸汽骑士，二十多年没有新的了；议会把这副甲胄算作旧军产，一直封在这里。',
    choices:[
      { t:'帮老工匠把它修起来', r:s => { s.add({know:2,will:1}); s.startCampaign('steam_armor'); return '你留了下来。老工匠说：修好了也未必用得上，但总比让它烂在这里强。'; } },
      { t:'问林奇是个什么样的人', r:s => { s.add({know:3,fars:1}); return '老工匠说了很多：奥克特里格区出身，陛下亲手册封的最后一位，后来就再没有过了。'; } },
      { t:'别碰议会的旧军产', r:s => { s.add({fars:2,will:1}); return '你退了出去。甲胄的影子在墙上，比人还高。'; } }
    ]
  }
];


/* 维多利亚事件汇总：按主题分片 */
                                                  










const EV49 = [
  ...VIC_EVENTS_MISC,
  ...VIC_EVENTS_DUKES,
  ...VIC_EVENTS_WAR,
  ...VIC_EVENTS_TARA,
  ...VIC_EVENTS_SELFS,
  ...VIC_EVENTS_COURT,
  ...VIC_EVENTS_REUNION,
  ...VIC_EVENTS_AFTER,
  ...VIC_EVENTS_POLITICS,
];


const EVENTS = [...EV0, ...EV1, ...EV2, ...EV3, ...EV4, ...EV5, ...EV6, ...EV7, ...EV8, ...EV9, ...EV10, ...EV11, ...EV12, ...EV13, ...EV14, ...EV15, ...EV16, ...EV17, ...EV24, ...EV39, ...EV49];

/* 种子随机数：同 seed + 同选择 = 同人生 */

function hashSeed(str        )         {
  let h = 2166136261 >>> 0;
  const s = String(str);
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(a        )               {
  return function ()         {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
















                                                                                  

/* 按国家的聚落构成抽一个 */
function rollSettlement(rng              , country        )                             {
  const c = COUNTRIES[country];
  const mix = (c && c.settlements) || null;
  if (!mix) return c && c.mobileCity ? 'mobile' : 'town';
  const total = Object.values(mix).reduce((a, b) => a + (b || 0), 0);
  let r = rng() * total;
  for (const k of Object.keys(mix)                                     ) {
    r -= mix[k] || 0;
    if (r <= 0) return k;
  }
  return 'town';
}

/* 此刻这个人待的地方属于哪一类 */
function settlementOf(s       )                             {
  const pack = getPack(s.country);
  if (pack?.geography?.settlementOf) {
    const v = pack.geography.settlementOf(s.place, s);
    if (v) return v;
  }
  /* 地名本身就说明了聚落类型：别让「乡下」抽到移动城市的日常 */
  const place = s.place;
  if (place.endsWith('·某座移动城市')) return 'mobile';
  if (['乡下', '无名村庄', '苔原', '乌卡边境', '远北矿区', '海边的镇子', '雪原', '山口', '营地', '矿镇', '沙里的镇子', '海底的城'].includes(place)) return 'wild';
  if (place.endsWith('·无名小镇')) return 'town';
  return s.settlement;
}

function countryDanger(c        )         {
  return (COUNTRIES[c] || { danger: 3 }).danger;
}

/* 出身地决定常见的种族：本地人为绝对主体，只有开放地区才有较多外来者。
   封闭社会（阿戈尔、卡兹戴尔）几乎没有异族。 */
function pickRace(rng              , country         )       {
  const w = country.races;
  const open = typeof country.open === 'number' ? country.open : 0.15;
  if (w && rng() >= open) {
    const keys = Object.keys(w);
    let total = 0;
    for (const k of keys) total += w[k];
    let r = rng() * total;
    for (const k of keys) {
      r -= w[k];
      if (r <= 0) {
        const f = RACES.find(x => x.n === k);
        if (f) return f;
      }
    }
  }
  const n = WANDERERS[Math.floor(rng() * WANDERERS.length)];
  return RACES.find(x => x.n === n) || RACES[Math.floor(rng() * RACES.length)];
}

function makeName(rng              , group        , gender           )         {
  const pool = NAME_POOL[group] || NAME_POOL.west;
  const g = gender === '女' ? pool.female : pool.male;
  const given = g[Math.floor(rng() * g.length)];
  const famPool = gender === '女' && pool.familyFemale ? pool.familyFemale : pool.family;
  const fam = famPool[Math.floor(rng() * famPool.length)];
  return group === 'east' ? fam + given : given + '·' + fam;
}

function birthText(s       )         {
  const w = s.stats.wealth;
  const wealthWord =
    w <= 0 ? '几乎一无所有' :
    w <= 2 ? '勉强糊口' :
    w <= 4 ? '寻常人家' :
    w <= 6 ? '还算殷实' :
    w <= 8 ? '体面' : '很有家底';
  const familyLine = s.family
    ? (s.family === '山民'
      ? '你家在雪线以上的山民聚落。'
      : s.estate === '贵族'
        ? (s.district === '图里卡姆'
          ? `家里属于${s.family}家这一边。`
          : `家里是${s.family}家的旁支。`)
        : (s.district === '图里卡姆'
          ? `家里依附于${s.family}家。`
          : `家里依附于${s.family}家。`))
    : '';
  return `${s.year} 年，你出生在${s.birthCountry}${s.district ? '的' + s.district : ''}。${s.race.d}家里${wealthWord}。` +
    familyLine +
    (s.estate === '贵族' && !s.family ? '你的姓氏很旧，庄园在城外。' : '');
}

/* 特殊职业：一旦进入，普通转职事件不能覆盖 */
const SPECIAL_CAREERS = ['整合运动', '图林追随者', '起义矿工', '学生', '内卫', '自救军', '深池', '希尔达追随者', '王庭军'];


/* 日常句的细微影响：按词性给 ±1（很少 ±2），不给就不给 */
const FLAVOR                                     = [
  [/病了|受伤|发烧|咳|疼|冻|塌了|烧穿了|烧了|摔|染了病/, { vit: -1 }],
  [/搬|挖|扛|爬|修缮|干活|走了半天|站了一天|清路/, { vit: 1 }],
  [/帮他|帮她把|送他|守着|教他|分他|扶|救|忍住|没有开口/, { will: 1 }],
  [/吵架|骂|被偷|罚|退回来|没考上|把你卖了|斗/, { will: -1 }],
  [/卖了|工钱|捡到|赚|多给|生意|放了一回粮|换成/, { wealth: 1 }],
  [/涨价|贵|税|付了|赔|欠|收成不好|扣了/, { wealth: -1 }],
  [/孩子|喜|娶|新生|暖和|晒太阳|娶媳妇/, { fame: 1 }]
];

function flavorEffect(text        )                         {
  const out                         = {};
  let total = 0;
  for (const [re, fx] of FLAVOR) {
    if (!re.test(text)) continue;
    for (const [k, v] of Object.entries(fx)) {
      if (total >= 2) break;
      out[k] = (out[k] || 0) + (v          );
      total += Math.abs(v          );
    }
  }
  return out;
}

/* 非乌萨斯国家没有细分地区，但也要有个落脚点 */
const DEFAULT_PLACES                         = {
  '卡西米尔': '乡下', '维多利亚': '乡下', '拉特兰': '城里', '莱塔尼亚': '乡下',
  '哥伦比亚': '乡下', '伊比利亚': '海边的镇子', '阿戈尔': '海底的城', '东': '乡下',
  '炎': '乡下', '叙拉古': '乡下', '萨尔贡': '沙里的镇子', '萨米': '雪原',
  '谢拉格': '山口', '卡兹戴尔': '乡下', '雷姆必拓': '矿镇', '玻利瓦尔': '乡下', '荒地': '营地'
};

function createLife(opts              = {})        {
  const seed = opts.seed || String(Date.now() + Math.random());
  const rng = mulberry32(hashSeed(seed));

  const pick =    (arr     )    => arr[Math.floor(rng() * arr.length)];
  const rnd = (a        , b        )         => a + Math.floor(rng() * (b - a + 1));

  const countryName = opts.country && COUNTRIES[opts.country]
    ? opts.country
    : pick(PLAYABLE_COUNTRIES                       );
  const country = COUNTRIES[countryName];

  const gender            = opts.gender || (rng() < 0.5 ? '男' : '女');

  /* 国家身份/出身由 CountryPack 提供；没有 pack 的国家仍走旧默认。 */
  const pack = getPack(countryName);
  const birth = pack?.identity?.rollBirth
    ? pack.identity.rollBirth(rng, pick, { birthYear: opts.birthYear, place: opts.place })
    : null;
  let district = birth?.district || DEFAULT_PLACES[countryName] || '乡下';
  let kjeragFamily = birth?.family || '';
  let kjeragEstate                 = birth?.estate || '平民';
  let kjeragWealth = birth?.wealthLevel || 0;
  let kjeragPlace = birth?.place || '';

  /* 外部指定的地点优先 */
  if (opts.place) district = opts.place;

  /* 家庭底子：0-5（决定起始财富与部分事件） */
  let wealthLevel = rng() < 0.15 ? 0 : (rng() < 0.55 ? rnd(1, 2) : rnd(3, 5));
  if (pack?.geography?.wealthBias) wealthLevel = Math.max(0, Math.min(5, wealthLevel + pack.geography.wealthBias(district)));
  let estate                  = wealthLevel >= 5 ? '贵族' : (wealthLevel <= 1 ? '贫民' : '平民');
  if (birth?.wealthLevel !== undefined) wealthLevel = kjeragWealth;
  if (birth?.estate) estate = kjeragEstate;

  /* 乌萨斯的贵族几乎只有乌萨斯族血统，混血是极少数 */
  const forcedRace = pack?.identity?.forcedRace ? pack.identity.forcedRace(rng, estate) : '';

  const race = opts.race
    ? (RACES.find(r => r.n === opts.race) || pickRace(rng, country))
    : (forcedRace ? (RACES.find(r => r.n === forcedRace)        ) : pickRace(rng, country));

  /* 初始属性：五维是能力，声望与财富是社会量，从 0 起 */
  /* 无名聚落：随机抽一个城市标签（乡下/村庄由档案固定为 farm） */
  const randomTags = pack?.identity?.birthTags ? pack.identity.birthTags(rng, district) : [];

  const stats = {}         ;
  const baseKeys            = ['vit', 'fars', 'arts', 'know', 'will'];
  for (const k of baseKeys) stats[k] = 30 + Math.floor(rng() * 18);
  for (const k of Object.keys(race.m)             ) {
    if (baseKeys.includes(k)) stats[k] += race.m[k]          ;
  }
  for (const k of Object.keys(country.mods)             ) {
    if (baseKeys.includes(k)) stats[k] += country.mods[k]          ;
  }
  for (const k of baseKeys) stats[k] = clamp(stats[k], 5, 92);
  stats.fame = clamp((race.m.fame || 0) + (country.mods.fame || 0) + Math.floor(rng() * 4), 0, 30);
  stats.wealth = clamp(wealthLevel + (country.mods.wealth || 0), -3, 12);

  /* 出身地加成：有档案的城市都有自己的起手数值（乌萨斯 / 维多利亚） */
  {
    const mods = birthMods(district);
    for (const k of Object.keys(mods)             ) stats[k] += (mods       )[k] || 0;
  }

  const s        = {
    seed, rng, pick, rnd,
    name: opts.name || makeName(rng, country.group, gender),
    gender,
    country: countryName,
    birthCountry: countryName,
    district,
    place: opts.place || birth?.place || district,
    countryGroup: country.group,
    race,
    family: kjeragFamily,
    age: 0,
    birthYear: opts.birthYear || rnd(1044, 1090),
    year: 0,
    season: 0,
    month: 1,
    settlement: 'town',
    stats,
    infection: 0,
    infected: false,
    career: '',
    retiredFrom: '',
    careerTier: 0,
    careerSince: 0,
    lastCareerChangeYear: 0,
    lastMoveYear: 0,
    careerCountry: '',
    army: '',
    flags: new Set        ([...randomTags.map(t => 'tag_' + t)]),
    fired: new Set        (),
    achievements: [],
    firedAge: {},
    log: [],
    trace: [],
    alive: true,
    deathCause: '',
    pending: null,
    estate,
    wealthLevel,
    lifespan: 0,

    chance: (p        ) => rng() < p,
    danger: () => {
      /* 国家底子 × 城市难度 × 感染者政策（只对感染者本人加压） */
      const base = countryDanger(s.country) * cityDifficulty(s.place, s.country);
      const pol = (COUNTRIES[s.country] || {}).infectedPolicy || 'mixed';
      return base * policyPressure(pol, s.infected);
    },
    has: (k        ) => s.flags.has(k),
    flag: (k        ) => { s.flags.add(k); },
    add: (o                ) => {
      for (const k of Object.keys(o)             ) {
        let v = o[k]          ;
        /* 意志涨得太快了：所有正向意志加成按七折算（向下取整，至少 1） */
        if (k === 'will' && v > 1) v = Math.max(1, Math.round(v * 0.7));
        if (k === 'wealth') s.stats.wealth = clamp(s.stats.wealth + v, -9, 40);
        else s.stats[k] = clamp((s.stats[k] || 0) + v, 0, 99);
      }
    },
    /* 内卫是改造过的，矿石病对他们不成立 */
    infect: (n        ) => {
      if (s.career === '内卫') return;
      const first = !s.infected;
      s.infected = true;
      s.infection = clamp(s.infection + n, 0, 100);
      if (first) s.logYear('你开始咳嗽，手背上出现第一颗结晶。', 'milestone');
    },
    /* 环境暴露：本身不是「确诊」，只有一定概率真的感染上 */
    expose: (n        , p         ) => {
      if (s.career === '内卫') return; /* 内卫不会感染矿石病 */
      /* 军人与内卫有防护装具，暴露打折 */
      let chance = p === undefined ? 0.55 : p;
      if (s.career === '军人') { n = Math.max(1, Math.round(n * 0.6)); chance *= 0.6; }
      if (!s.infected && s.rng() > chance) return;
      s.infect(n);
    },
    cure: (n        ) => { s.infection = clamp(s.infection - n, 0, 100); },
    leaveCareer: () => {
      /* 皇帝的刀没有「辞职」：内卫只能被收走或用坏，主动脱离一律无效 */
      if (s.career === '内卫') return;
      if (s.career) s.careerLeft = s.career;
      s.career = '';
      s.careerTier = 0;
      s.army = '';
      s.careerSince = s.year;
    },

    retireBlade: () => {
      if (s.career !== '内卫') return;
      s.career = '';
      s.careerTier = 0;
      s.army = '';
      s.careerSince = s.year;
      s.flags.add('blade_retired');
    },
    setCareer: (key        , tier         ) => {
      /* 退休后不再进入新职业；战争/事件也不能把退休者重新拉回编制 */
      if (s.has('retired')) return;
      if (!CAREERS[key]) return;
      /* 特殊职业可以转出，但不能用一条普通转职悄悄覆盖；内卫是唯一例外。 */
      if (SPECIAL_CAREERS.includes(s.career) && s.career !== key) {
        if (s.career === '内卫') return;
        s.careerLeft = s.career;
        s.career = '';
        s.careerTier = 0;
        s.army = '';
        s.careerSince = s.year;
      }
      /* 还在特殊职业里：普通转职一律无效，必须先 leaveCareer() */
      if (SPECIAL_CAREERS.includes(s.career) && s.career !== key) return;
      /* 同一行当重复调用：不把等级打回去（否则会出现「升了两次跑单帮」） */
      if (s.career === key) {
        if (tier !== undefined && tier > s.careerTier) s.careerTier = tier;
        return;
      }
      /* 离开军队就不再挂番号：流民不该显示「第七集团军」 */
      if (key !== '军人') s.army = '';
      /* 重新入伍，逃兵的记录就不再挂在身份上（日志里还在） */
      if (key === '军人') s.flags.delete('deserter');
      if (s.career !== key) {
        s.careerCountry = s.country;
        const before = s.career || s.careerLeft;
        s.careerSince = s.year;
        if (before && before !== key) s.logYear(`你转行了：${before} → ${key}`, 'milestone');
        s.careerLeft = undefined;
      }
      let t = tier === undefined ? 0 : tier;
      /* 国家身份加成：如乌萨斯贵族进军中序列从军官候补起 */
      const startTier = getPack(s.country)?.identity?.careerStartTier?.(key, s.estate) || 0;
      if (t === 0 && startTier > 0) t = startTier;
      s.career = key;
      s.careerTier = t;
      s.lastCareerChangeYear = s.year;
      /* 成为内卫：旧感染被压住（tick 不再推进、也不会病死），但不抹掉感染标记——保持「感染不可逆」的存档一致性 */
    },
    setCareerIfEmpty: (key        , tier         ) => { if (!s.career) s.setCareer(key, tier); },
    promote: (force          ) => {
      if (s.careerTier >= 3) return false;
      if (CAREERS[s.career] && CAREERS[s.career].flat) return false;
      if (force) { s.careerTier++; return true; }
      if (CAREERS[s.career] && CAREERS[s.career].flat) return false;
      /* 十八岁之前不给出「正式」头衔：见习就是见习 */
      if (s.careerTier === 0 && s.age < 18) return false;
      /* 年限闸门：同一档至少要待够 6*(tier+1) 年 */
      const step = SPECIAL_CAREERS.includes(s.career) ? 4 : 6;
      if (s.year - s.careerSince < step * (s.careerTier + 1)) return false;
      /* 等级越高，主属性要求越高：属性是闸门，不是工资 */
      const lc = localCareer(s.country, s.career);
      if (lc) {
        const need = [0, lc.gate.min - 5, lc.gate.min + 10, lc.gate.min + 25][s.careerTier + 1];
        if ((s.stats[lc.stat] || 0) < need) return false;
      }
      s.careerTier++;
      return true;
    },
    exile: () => {
      s.flags.add('exiled');
      /* exile 是「被赶走/躲一阵」的本地流离，不负责跨国。
         跨国只能走 ursus_move / victoria_move 这类明确写边境的选择。 */
      const exilePlace = getPack(s.country)?.geography?.exilePlace;
      if (exilePlace) {
        /* 有 pack 的国家自己决定流离落脚点；district 是出生地，不抹掉。 */
        s.place = exilePlace;
        s.settlement = 'wild';
      } else {
        s.place = '乡下';
        s.district = '';
        s.settlement = rollSettlement(rng, s.country);
      }
    },
    die: (cause         ) => {
      if (!s.alive) return;
      /* 身板硬的人，有一两次能从鬼门关爬回来 */
      const saves = (s       )._saves || 0;
      if (saves < 3 && s.stats.vit >= 40 && !/此后的事|阵亡|急病|老死|测试|处决/.test(cause || '') && s.rng() < 0.45) {
        (s       )._saves = saves + 1;
        s.add({ vit: -6, will: -1 });
        s.logYear('你活下来了，但落下了病根。', 'event');
        return;
      }
      s.alive = false;
      s.deathCause = cause || '不明';
      s.logYear('你死了。' + (s.deathCause ? '死因：' + s.deathCause : ''), 'milestone');
    },
    /* 危险判定：体魄与源石技艺越高，越不容易死 */
    risk: (p        ) => {
      /* 体魄与技艺都算数：普通人 0 减免，老兵能减到 45% */
      const skill = s.stats.vit * 0.7 + s.stats.arts * 0.6;
      const cut = Math.min(0.45, Math.max(0, (skill - 45) / 110));
      const mul = s.campaign && s.campaignIntensity ? s.campaignIntensity : 1;
      return s.rng() < p * (1 - cut) * mul;
    },

    startCampaign: (id        ) => {
      const priorMonth = s.month;
      const priorYear = s.year;
      /* 战役有固定的年份与月份：启动时对齐到它自己的月份，但绝不把时间往回拨。 */
      const cdef = CAMPAIGNS[id];
      if (cdef && cdef.year && cdef.month >= 1 && cdef.month <= 12) {
        const target = cdef.year * 12 + cdef.month - 1;
        const current = s.year * 12 + s.month - 1;
        if (current > target) {
          s.logYear('你到的时候，这件事已经过去了。', 'milestone');
          return;
        }
        if (current < target) {
          s.year = cdef.year;
          s.month = cdef.month;
          s.age = s.year - s.birthYear;
        }
      }
      /* 同一月只允许开一场战役：防止塔拉双线/泽尔格勒多线这类重叠。
         zerograd_mutation 是 zerograd_taint 结束后的同一场战役延续，例外放行。 */
      const monthKey = 'campaign_' + s.year + '_' + s.month;
      if (s.flags.has(monthKey) && id !== 'zerograd_mutation') return;
      /* 烈度 1–5 → 死亡系数 0.85–1.45 */
      s.campaignIntensity = 0.8 + 0.1 * ((cdef && cdef.intensity) || 2);
      s.campaign = { id, stage: 0, day: 0, startedYear: s.year, startedMonth: s.month, entry: true }       ;
      s.flags.add('fought_' + s.year);
      s.flags.add(monthKey);
      /* 战役可能把月份回拨到该战役的史实月：把刚触发的入口日志也改到那个月，
         否则日志会出现 6 月入口→2 月战役的倒序标签。 */
      if (priorMonth !== s.month || priorYear !== s.year) {
        let moved = 0;
        for (let i = s.log.length - 1; i >= 0 && moved < 2; i--) {
          const e = s.log[i];
          if (e.year === priorYear && e.month === priorMonth && (e.kind === 'event' || e.kind === 'choice')) {
            e.year = s.year;
            e.month = s.month;
            e.season = Math.floor((s.month - 1) / 3);
            moved++;
          }
        }
      }
      s.log.sort((a, b) => (a.year * 12 + a.month) - (b.year * 12 + b.month));
      const op = OPENERS[id];
      const opText = op && op[campaignPerspective(cdef, s.career, s)];
      if (opText) s.logYear(opText, 'milestone');
    },

    careerProgress: () => {
      if (s.has('retired')) return null;
      if (!s.career) return null;
      const lc = localCareer(s.country, s.career);
      const need = (SPECIAL_CAREERS.includes(s.career) ? 4 : 6) * (s.careerTier + 1);
      const years = Math.max(0, s.year - s.careerSince);
      const statKey = lc ? lc.stat : 'will';
      const needStat = lc ? [0, lc.gate.min - 5, lc.gate.min + 10, lc.gate.min + 25][Math.min(3, s.careerTier + 1)] : 0;
      const have = s.stats[statKey] || 0;
      return { tier: s.careerTier, years, need, statKey, needStat, have, next: lc ? lc.stages[Math.min(3, s.careerTier + 1)] : '' };
    },

    careerName: () => {
      if (s.has('retired')) return '退休';
      if (!s.career) return '无业';
      if (s.career === '图林追随者' && s.stats.will >= 95) return '伊凡·图林';
      const lc = localCareer(s.country, s.career);
      if (lc) return lc.stages[s.careerTier];
      const c = CAREERS[s.career];
      if (c && c.flat) return c.stages[0];
      return c ? c.stages[s.careerTier] : s.career;
    },
    logYear: (text        , kind                               ) => {
      /* 战役期间按天推进：日志前标出第几天，否则一屏全是同一个月 */
      const inCampaign = s.campaign && !(s.campaign       ).entry;
      const body = inCampaign && kind !== 'milestone' && kind !== 'world' ? '（第' + s.campaign.day + '阶段）' + text : text;
      const entry = { age: s.age, year: s.year, season: s.season, month: s.month, text: body, kind: kind || 'daily' };
      const key = s.year * 12 + s.month;
      const at = s.log.findIndex(x => x.year * 12 + x.month > key);
      if (at < 0) s.log.push(entry); else s.log.splice(at, 0, entry);
    }
  };

  s.year = s.birthYear;
  const initialSettlement = pack?.geography?.initialSettlement?.(s.place);
  s.settlement = initialSettlement || rollSettlement(rng, s.country);
  if (s.estate === '贵族') {
    s.stats.fame = clamp(s.stats.fame + 8, 0, 99);
    s.stats.wealth += 2;
  }
  s.lifespan = clamp(58 + (race.life || 0) + rnd(-6, 16) + Math.floor(s.wealthLevel * 1.5), 40, 96);

  s.logYear(birthText(s), 'birth');
  if (s.birthYear < TIMELINE[0].y) {
    s.logYear('编年史从 ' + TIMELINE[0].y + ' 年才有可靠记录。在那之前，世界只留下零散传闻；在那之前，你的生活还不会和编年史交叉。', 'world');
  }

  /* 出生前那几年的世道：给孩子一个「你来的时候世界是什么样」的开头。
     只保留本国/邻国/global 条目；不要让谢拉格孩子出生前满耳都是乌萨斯内战。 */
  const birthPack = getPack(countryName);
  const birthNeighbors = birthPack?.timeline?.neighbors || [];
  const preReach = (x                         )          => {
    if (x.personal) return false;
    if (!x.c) return true;
    if (x.c.includes(countryName)) return true;
    if (x.scope === 'global') return true;
    if (x.scope === 'local') return false;
    if (x.scope === 'regional') return x.c.some(c => birthNeighbors.includes(c));
    return x.c.some(c => birthNeighbors.includes(c));
  };
  const pre = TIMELINE.filter(t => t.y < s.birthYear && t.y >= s.birthYear - 3 && preReach(t))
    .sort((a, b) => a.y - b.y)
    .slice(-3);
  for (const t of pre) {
    const text = (t.c && !t.c.includes(s.country)) ? (t.alt || t.t) : t.t;
    s.logYear('你出生前那几年：' + text, 'world');
  }
  return s;
}

/* 日常句 */
function dailyLine(s       )         {
  /* 彩蛋：年份对得上时，偶尔听到一句和世界大事有关的闲话 */
  if (s.rng() < 0.02) {
    const pool = WORLD_EGGS.filter(e => e.y === s.year && (!e.c || e.c.includes(s.country)));
    if (pool.length) return pool[Math.floor(s.rng() * pool.length)].t;
  }

  const pool           = [];
  const baby = s.age <= 3;
  const child = s.age <= 5;
  if (baby) pool.push(...DAILY_BABY);
  else if (s.age <= 12) pool.push(...DAILY_YOUNG);
  else if (s.age <= 50) pool.push(...DAILY_ADULT);
  else pool.push(...DAILY_OLD);
  /* 幼儿不该看到「纠察查证件」「矿上念名单」这类事 */
  if (!child) for (const d of (COUNTRIES[s.country] || { daily: [] }).daily) pool.push(d);
  /* 乌萨斯：当前地区有自己的说法 */
  const climateSet = SEASON_DAILY[(COUNTRIES[s.country] || {}).climate || 'temperate'] || SEASON_DAILY.temperate;
  if (!child) for (const d of (climateSet[s.season] || [])) pool.push(d);
  if (!child) {
    const extras = getPack(s.country)?.geography?.dailyLines?.(s) || [];
    for (const d of extras) pool.push(d);
  }
  /* 城市标签的日常句：同类城市有同类的一天。幼儿不读城市标签，避免 1 岁看到港口/账房/征兵。 */
  if (!child) {
    /* tagsOf 返回的是 CITY_PROFILES 里的共享数组，必须拷贝再 push（否则跨局污染） */
    const cityTags = [...tagsOf(s.place)];
    for (const t of RANDOM_TAG_POOL) if (s.has('tag_' + t)) cityTags.push(t);
    for (const tag of cityTags) for (const d of (TAG_DAILY[tag] || [])) pool.push(d);
  }

  if (!child && s.age >= 13) {
    const settle = settlementOf(s);
    const lines = (SETTLEMENT_DAILY[settle] || []);
    /* 荒野不排面包队：把城市味太重的句子挡掉 */
    const urban = /面包|排队|街区|巷子|码头|路灯|电车|告示|账房/;
    for (const d of lines) {
      if (settle === 'wild' && urban.test(d)) continue;
      /* 谢拉格没有沙漠：荒野句里别出现沙和帐篷 */
      if (settle === 'wild' && (s.country === '谢拉格' || s.country === '乌萨斯') && /沙|帐篷/.test(d)) continue;
      pool.push(d);
    }
    /* 国家日常句同理 */
    if (settle === 'wild') {
      for (let i = pool.length - 1; i >= 0; i--) {
        if (urban.test(pool[i]) && !/村|田|地|雪|风/.test(pool[i])) pool.splice(i, 1);
      }
    }
    if (s.rng() < 0.45) pool.push(...DAILY_WORLD);
  }

  let line = pool[Math.floor(s.rng() * pool.length)];
  s._recent = s._recent || [];
  let guard = 0;
  while (s._recent.includes(line) && guard++ < 20) {
    line = pool[Math.floor(s.rng() * pool.length)];
  }
  s._recent.push(line);
  if (s._recent.length > 16) s._recent.shift();
  return line;
}













                                                                 

function lifecycleOk(e          , s       )          {
  const l = e.lifecycle;
  if (!l) return true;
  const key = s.year * 12 + s.month;
  if (l.from && key < l.from[0] * 12 + l.from[1]) return false;
  if (l.to && key > l.to[0] * 12 + l.to[1]) return false;
  if (l.minAge !== undefined && s.age < l.minAge) return false;
  if (l.maxAge !== undefined && s.age > l.maxAge) return false;
  return true;
}

/* 叙事约束：'Y1103' / 'E:事件id' / 'F:标记' */
/* before 的语义和 after 相反：Y 表示「还没到那年」，E:/F: 表示「还没发生」 */
function meetsBefore(s       , tokens                      )          {
  if (!tokens || !tokens.length) return true;
  return tokens.every(t => {
    if (t.startsWith('Y')) return s.year < Number(t.slice(1));
    if (t.startsWith('E:')) return !s.fired.has(t.slice(2));
    if (t.startsWith('F:')) return !s.flags.has(t.slice(2));
    return true;
  });
}

function meets(s       , tokens                      )          {
  if (!tokens || !tokens.length) return true;
  return tokens.every(t => {
    if (t.startsWith('Y')) return s.year >= Number(t.slice(1));
    if (t.startsWith('E:')) return s.fired.has(t.slice(2));
    if (t.startsWith('F:')) return s.flags.has(t.slice(2));
    return true;
  });
}

/* 按国家分桶：条件里点名的国家才进这个桶，没提国家的进全局桶。
   带否定（s.country!=='X'）的事件不做分桶，宁可多扫也不漏。 */
const COUNTRY_NAMES = Object.keys(COUNTRIES);
const BUCKET = new Map                    ();
const GLOBAL             = [];
for (const e of EVENTS) {
  const src = e.cond.toString();
  const named = COUNTRY_NAMES.filter(c => src.includes("'" + c + "'"));
  const negated = named.some(c => src.includes("s.country!=='" + c + "'") || src.includes('s.country!=="' + c + '"'));
  if (!named.length || negated) { GLOBAL.push(e); continue; }
  for (const c of named) {
    const arr = BUCKET.get(c) || [];
    arr.push(e);
    BUCKET.set(c, arr);
  }
}
/* 哪些事件的选项里会 startCampaign：同一月已经开过战役后，不再给第二条战役入口。 */
const STARTS_CAMPAIGN = new Map                   ();
function eventChoiceSource(ev          )         {
  try {
    if (typeof ev.choices === 'function') return ev.choices.toString();
    return (ev.choices || []).map(c => {
      try { return typeof c.r === 'function' ? c.r.toString() : ''; } catch (err) { return ''; }
    }).join('\n');
  } catch (err) { return ''; }
}
for (const ev of EVENTS) STARTS_CAMPAIGN.set(ev, /startCampaign\b/.test(eventChoiceSource(ev)));
function startsCampaign(e          )          {
  return STARTS_CAMPAIGN.get(e) || false;
}

/* 顺序必须与 EVENTS 原顺序一致，否则加权抽签的结果会变 */
const ORDER = new Map                  ();
EVENTS.forEach((e, i) => ORDER.set(e, i));
const CANDIDATES = new Map                    ();
for (const c of COUNTRY_NAMES) {
  const list = GLOBAL.concat(BUCKET.get(c) || []);
  list.sort((a, b) => (ORDER.get(a)          ) - (ORDER.get(b)          ));
  CANDIDATES.set(c, list);
}

/* must 事件按年份建索引：每 tick 不必扫全部事件 */
const MUST_BY_YEAR = new Map                    ();
for (const e of EVENTS) {
  if (e.must === undefined) continue;
  const arr = MUST_BY_YEAR.get(e.must) || [];
  arr.push(e);
  MUST_BY_YEAR.set(e.must, arr);
}

/** 选项可能是数组，也可能是按状态生成数组的函数 */
function resolveChoices(ev                 , s       )           {
  if (!ev) return [];
  try {
    const list = typeof ev.choices === 'function' ? (ev.choices(s) || []) : (ev.choices || []);
    /* 条件不成立的选项直接不显示（比如人已经在伦蒂尼姆，就别再出现「去伦蒂尼姆」） */
    const roles = actorOf(s);
    const out = list.filter(c => (!c.roles || c.roles.some(r => roles.has(r))) && (ev.roles ? rolesAllow(ev.roles, s) : true) && (!c.when || c.when(s)));
    /* 兜底：条件把选项筛到只剩一条时，给一条「什么也不做」，别让玩家没有选择 */
    if (out.length < 2) {
      out.push({
        t: '（什么也不做，等这段过去）',
        r: (st       ) => { st.add({ will: 1 }); return '你什么也没做。日子照样过去了。'; }
      });
    }
    return out;
  } catch (err) {
    return [];
  }
}

/* 完整选项表：可选的与置灰的都返回，交给 UI 决定怎么画 */
function choiceList(ev                 , s       )                                            {
  const list = resolveChoices(ev, s);
  return list.map(c => ({
    c,
    ok: !c.req || !!c.req(s),
    why: (c.reqText || '条件不满足')
  }));
}

/* 选出本年事件 */
/* 世界线写到 1103 年为止：此后不再有历史事件，只有日子 */
const LAST_EVENT_YEAR = 1103;

/* 1103 是过渡年：只放行条件里明确写死 1103 的事件（新乌萨斯已前移到 1102），其余帝国时期的日常事不再发生 */
function careerEntryOpen(s       , e          )          {
  return !e.careerEntry || (!s.has('retired') && s.year - (s.lastCareerChangeYear || 0) >= 3);
}

function lateOnly(e          )          {
  const c = e.cond.toString();
  /* 1103 只留明确写 year===1103 的事件（目前基本只剩收尾），且不含 1102 */
  return /1103/.test(c) && !/1102/.test(c);
}


/* 特殊职业的人，不再被「择业/第一份活/搬家/征兵」这类通用市民事件找上门 */
const SPECIAL_JOBS = new Set(['整合运动', '自救军', '深池', '学生', '内卫', '图林追随者', '起义矿工', '王庭军']);
/* 这些是「体面人才能碰上」的机会：感染者 + 严苛政策下不刷 */
const BRIGHT_EVENTS = new Set(['promo_ceremony', 'promo_exam', 'gododdin_envoy', 'kastrel_ledger',
  'ursus_grain_deal', 'trader_house', 'child_market', 'teen_first_job']);
const HOSTILE_POLICY = new Set(['purge', 'quarantine', 'restricted']);

/* 希尔达追随者：只能跟着队伍行动，其他事件一律不刷 */
const HILDA_EVENTS = new Set(['echo_hilda', 'hilda_convoy', 'hilda_kingdom', 'hilda_leave', 'hilda_move', 'hilda_song', 'hilda_child', 'hilda_winter', 'hilda_mourn', 'hilda_search', 'hilda_march_1101', 'infected_sweep',
  'body_breakdown', 'payday_feast', 'witness_death', 'arts_work']);

/* 阵营事件的白名单前缀；特殊职业只刷这些 + 少数个人事件 */
const FACTION_EVENT = /^(echo_|reunion_|tulin_|tara_|deep_pool|hilda_|miner_|student_|blade_|court_|vic_selfsave|vic_sarkaz|deep_pool_|dead_mire|fire_return|tara_nasrsha|zerograd_joint_|ursus_saint_enters|time_forward|ursus_1102_capital)/;
const PERSONAL_OK = new Set(['body_breakdown', 'payday_feast', 'witness_death', 'med_cost',
  'old_body', 'friend_death', 'infected_checkup', 'infected_jobless', 'infected_sweep']);

const CIVIL_EVENTS = new Set(['teen_work', 'teen_first_job', 'child_crew', 'victim_market', 'conscript', 'vic_move', 'ursus_ushop', 'ursus_shop', 'ursus_1096_call', 'ursus_1101_trouble', 'ursus_1102_call', 'vic_duke_levy', 'vic_war_news', 'vic_war_1098', 'vic_war_outbreak', 'tag_military_levy']);

function pickEvent(s       )                  {
  /* 1104 之后：只有日子，没有事件 */
  if (s.has('postcanon')) return null;

  /* 战役进行中：时间按天走，只出战役阶段 */
  if (s.campaign) {
    const def = CAMPAIGNS[s.campaign.id];
    const stage = def && def.stages[s.campaign.stage];
    if (!stage) { s.campaign = undefined; return null; }
    return {
      id: 'camp_' + s.campaign.id + '_' + s.campaign.stage,
      w: 1,
      once: false,
      cond: () => true,
      text: () => stage.text,
      choices: () => {
        const persp = campaignPerspective(def, s.career, s);
        const base = (stage.choicesBy && stage.choicesBy[persp]) || stage.choices;
        const tbl = STAGE_EXTRAS[s.campaign.id];
        const ex = tbl && (tbl[s.campaign.stage + 1] || tbl[s.campaign.stage]);
        const extra = ex && ex[persp];
        const list = extra ? [...base, extra] : base;
        const actor = actorOf(s);
        return list.filter((c     ) => !c.roles || c.roles.length === 0 || c.roles.some((r     ) => actor.has(r)));
      }
    }            ;
  }
  if (s.year > LAST_EVENT_YEAR) return null;
  if (s.age < 3) return null;

  const pack = getPack(s.country);

  /* 史书上写明的事：到了那一年一定发生（按年份索引，只查这一年的） */
  const musts = MUST_BY_YEAR.get(s.year);
  if (musts) {
    for (const e of musts) {
      if (e.once && s.fired.has(e.id)) continue;
      if (s.flags.has('campaign_' + s.year + '_' + s.month) && startsCampaign(e)) continue;
      if (!lifecycleOk(e, s)) continue;
      if (pack?.eventAllowed && !pack.eventAllowed(e, s)) continue;
      if (!careerEntryOpen(s, e)) continue;
      if (e.month !== undefined && s.month !== e.month) continue;
      try { if (e.cond(s)) return e; } catch (err) { /* 条件写错就当不满足 */ }
    }
  }

  /* 童年：最多两次大事，而且整体要稀疏——不该每个孩子都经历饥荒、瘟疫、火灾、战乱全套 */
  if (s.age < 13) {
    const early = s.log.filter(x => x.kind === 'event' && x.age < 13).length;
    if (early >= 2) return null;
    if (s.rng() > 0.4) return null;
  }

  /* 在移动城市里，天灾撞上来的概率低得多 */
  const mobile = pack?.geography?.isMobile
    ? pack.geography.isMobile(s.place)
    : ((s.country === '乌萨斯' && MOBILE_PLACES.includes(s.place))
      || (s.country !== '乌萨斯' && !!(COUNTRIES[s.country] || {}).mobileCity));

  /* 这两个值在本轮里不会变，只算一次 */
  const place = settlementOf(s);
  /* 当前城市的标签：有名城市手写，无名地点看出生时抽到的那个 */
  const cityTags = [...tagsOf(s.place)];
  if (!cityTags.length) {
    for (const t of RANDOM_TAG_POOL) if (s.has('tag_' + t)) cityTags.push(t);
  }

  const cands = (CANDIDATES.get(s.country) || EVENTS).filter(e => {
    /* 带 must 的事件只在它那一年出现，绝不进普通池 */
    if (e.must) return false;
    if (s.flags.has('campaign_' + s.year + '_' + s.month) && startsCampaign(e)) return false;
    if (!lifecycleOk(e, s)) return false;
    if (pack?.eventAllowed && !pack.eventAllowed(e, s)) return false;
    /* 退休后不再进入新职业；同一年也不连续择业 */
    if (!careerEntryOpen(s, e)) return false;
    /* 感染者 + 严苛政策：机会类事件不刷 */
    if (s.infected) {
      const pol = (COUNTRIES[s.country] || {}).infectedPolicy || 'mixed';
      if (HOSTILE_POLICY.has(pol) && BRIGHT_EVENTS.has(e.id) && s.rng() < 0.7) return false;
    }
    /* 希尔达追随者：只刷队伍相关的事 */
    if (s.career === '希尔达追随者' && !HILDA_EVENTS.has(e.id)) return false;
    /* 特殊职业：只刷阵营事件与少数个人事件，别的都不刷 */
    if (SPECIAL_JOBS.has(s.career) && !FACTION_EVENT.test(e.id) && !PERSONAL_OK.has(e.id)) return false;
    /* 穿制服的：不再被招工、征召、工厂短工这类事找上门 */
    if (['军人','内卫'].includes(s.career) &&
        (CIVIL_EVENTS.has(e.id) || /^tag_(industry|farm|trade|noble|court)/.test(e.id))) return false;
    /* 内卫只做内卫的事：其余事件一律不刷 */
    if (s.career === '内卫' && !/^blade_|^body_breakdown$|^payday_feast$/.test(e.id)) return false;
    /* 城市标签：有标签要求的事件只在该类城市出现 */
    if (e.cityTags && !e.cityTags.some((t        ) => cityTags.includes(t))) return false;
    /* 城市黑名单：城市带这些标签就不出现 */
    if (e.notTags && e.notTags.some((t        ) => cityTags.includes(t))) return false;
    /* 指定城市：按地名前缀匹配（组合地名取前缀） */
    if (e.cities) {
      const base = s.place.indexOf('·') === -1 ? s.place : s.place.slice(0, s.place.indexOf('·'));
      if (!e.cities.includes(base)) return false;
    }
    /* 季节限制 */
    if (e.season && !e.season.includes(s.season)) return false;
    /* 聚落类型限制：移动城市里不会有倒塌的院墙 */
    if (e.settlement && !e.settlement.includes(place)) return false;
    /* 指定了月份的事件，只在那个月出现 */
    if (e.month !== undefined && s.month !== e.month) return false;

    /* 1103 年只剩过渡性的那几件事 */
    if (s.year === 1103 && !lateOnly(e)) return false;

    /* 职业限定：精确职业或大类 */
    if (e.jobs && !e.jobs.includes(s.career)) return false;
    if (e.types && !e.types.includes(careerTypeOf(s.career || '流民'))) return false;

    /* 叙事顺序：前一件还没发生，就不该轮到这里 */
    if (!meets(s, e.after)) return false;
    if (!meetsBefore(s, e.before)) return false;

    /* 气候限制：拉特兰不会下雪 */
    if (e.climate) {
      const cl = (COUNTRIES[s.country] || {}).climate || 'temperate';
      if (!e.climate.includes(cl)) return false;
    }
    if (e.once && s.fired.has(e.id)) return false;
    /* 可重复事件有冷却，避免同一件事年年找上门 */
    const last = s.firedAge[e.id];
    if (!e.once && last !== undefined && s.age - last < 9) return false;
    try { return !!e.cond(s); } catch (err) { return false; }
  });
  if (!cands.length) return null;

  /* 招牌事件：出身地×职业绑定的那些优先出现 */
  const pri = cands.filter(e => e.pri);
  if (pri.length && s.rng() < 0.20) {   /* 每个月 */
    return pri[Math.floor(s.rng() * pri.length)];
  }

  if (s.rng() > 0.18) return null;   // 大多数月份是平淡的

  /* 番号对口：同一个集团军的战役，撞上的概率高三倍 */
  const effW = (e          )         => {
    let w = e.w;
    if (e.army && s.army && e.army.includes(s.army)) w *= 3;
    /* 自己行当的事更容易遇上 */
    if (e.jobs && e.jobs.includes(s.career)) w *= 2.5;
    if (e.disaster && mobile) w *= 0.1;   // 移动城市会自己挪开
    return w;
  };

  const total = cands.reduce((a, e) => a + effW(e), 0);
  let r = s.rng() * total;
  for (const e of cands) {
    r -= effW(e);
    if (r <= 0) return e;
  }
  return cands[cands.length - 1];
}

function choose(s       , idx        , list           )                                         {
  const ev = s.pending;
  if (!ev) return null;
  /* 动态选项的列表里含随机（比如洗牌），必须用渲染时那一份，
     否则「看见的是军人、点下去变成工人」 */
  const opts = (list && list.length) ? list : resolveChoices(ev, s);
  const ch = opts[idx];
  if (!ch) return null;
  /* 置灰的选项点了也不生效 */
  if (ch.req && !ch.req(s)) return null;
  s.pending = null;
  const tr = s.trace[s.trace.length - 1];
  if (tr && tr.eventId === ev.id && !tr.choice) {
    tr.choices = opts.map(c => c.t);
    tr.choice = ch.t;
  }
  s.logYear('▸ ' + ch.t, 'choice');
  const camp = s.campaign;
  let campaignEnded = false;
  if (camp) {
    const def = CAMPAIGNS[camp.id];
    camp.stage++;
    if (!def || camp.stage >= def.stages.length) {
      campaignEnded = true;
      const spent = camp.day || 1;
      s.campaign = undefined;
      /* 战役按天算，收尾时把用掉的天数折算成月份，别让时间凭空跳走 */
      s.skipMonths = (s.skipMonths || 0) + Math.max(0, Math.round(spent / 30));
      /* 感染者线：感染太重的人，在泽尔格勒会开始变异 */
      if (camp.id === 'zerograd_taint' && s.alive && s.infected && s.infection >= 60 && !s.has('zt_mutated')) {
        s.flags.add('zt_mutated');
        s.startCampaign('zerograd_mutation');
      }
      try { def?.onEnd?.(s); } catch (err) { /* 收尾失败不影响主流程 */ }
    }
  }
  let result = '';
  try { result = ch.r(s) || ''; } catch (err) { result = '（……）'; }
  s.logYear(result, 'choice'           );
  if (campaignEnded) s.logYear('战役结束了。', 'milestone');
  if (s.campaign && (s.campaign       ).entry) (s.campaign       ).entry = false;
  return { text: result, dead: !s.alive };
}

/* ── 选项效果预览：从选项函数源码里反推 ── */
const STAT_CN                         = {
  vit: '体魄', fars: '远见', arts: '源石技艺', know: '学识',
  will: '意志', fame: '声望', wealth: '财富'
};

function describeChoice(ch        )         {
  if (!ch || typeof ch.r !== 'function') return '';
  let src = '';
  try { src = ch.r.toString(); } catch (e) { return ''; }

  const seen                                                 = {};
  const re = /\.add\(\{([^}]*)\}\)/g;
  let m                        ;
  while ((m = re.exec(src))) {
    /* depth > 1 说明这次 add 在 if / else 分支里 */
    let depth = 0;
    for (let i = 0; i < m.index; i++) {
      if (src[i] === '{') depth++;
      else if (src[i] === '}') depth--;
    }
    const cond = depth > 1;
    const pairs = m[1].match(/(vit|fars|arts|know|will|fame|wealth)\s*:\s*(-?\d+)/g) || [];
    for (const p of pairs) {
      const [k, v] = p.split(':');
      (seen[k.trim()] = seen[k.trim()] || []).push({ v: parseInt(v, 10), cond });
    }
  }

  const bits           = [];
  for (const k of Object.keys(seen)) {
    const arr = seen[k];
    const vals = [...new Set(arr.map(x => x.v))];
    const mark = arr.some(x => x.cond) ? '?' : '';
    if (vals.length === 1) {
      const v = vals[0];
      if (v === 0) continue;
      bits.push(mark + STAT_CN[k] + (v > 0 ? '+' : '') + v);
    } else {
      const min = Math.min(...vals), max = Math.max(...vals);
      if (min === max) { bits.push(mark + STAT_CN[k] + (min > 0 ? '+' : '') + min); continue; }
      bits.push(mark + STAT_CN[k] + (min >= 0 ? '+' : '') + min + '~' + (max > 0 ? '+' : '') + max);
    }
  }

  const ch1 = /s\.chance\(([0-9.]+)\)/.exec(src);
  if (ch1) bits.push('⚠ ' + Math.round(parseFloat(ch1[1]) * 100) + '% 出岔子');
  if (/\.die\(/.test(src)) bits.push('☠ 可能死');

  return bits.join(' · ');
}



                                      

/** 每年检查一次，返回今年新解锁的成就名 */
function checkAchievements(s       )           {
  const got           = [];
  for (const a of ACHIEVEMENTS) {
    if (s.achievements.includes(a.id)) continue;
    let ok = false;
    try { ok = !!a.cond(s); } catch (err) { ok = false; }
    if (!ok) continue;
    s.achievements.push(a.id);
    s.logYear('【成就】' + a.name + ' —— ' + a.desc, 'achv');
    /* 达成本身就是一种名声，给一点点回馈，但不多 */
    s.stats.fame = Math.min(99, s.stats.fame + 2);
    got.push(a.name);
  }
  return got;
}

function achievementNames(s       )           {
  return s.achievements
    .map(id => (ACHIEVEMENTS.find(a => a.id === id) || { name: id }).name);
}











/* 这些行当绑死在地方上：换座城，资历就得重新攒 */
const SITE_BOUND = ['矿工', '工人', '文官', '农人', '渔民', '研究员', '医者', '教师', '牧民', '猎人', '修士'];
const FREE_MOVE = ['商人', '工匠', '信使', '镖师', '流民', '拾荒', '佣兵', '匪徒'];

const FLAVOR_CN                         = { vit: '体魄', will: '意志', wealth: '财富', fame: '声望', know: '学识', fars: '远见', arts: '源石技艺' };


                                                  

function checkDeath(s       )          {
  /* 内卫是改造过的：不患矿石病，也不会死于急病/意外这类普通死因；只可能倒在任务里或意志坍缩 */
  const blade = s.career === '内卫';
  if (!blade && s.infection >= 100) { s.die('矿石病走到了最后一步'); return !s.alive; }
  if (s.stats.vit <= 0) { s.die('身体先垮了'); return !s.alive; }
  if (s.age >= s.lifespan) { s.die('寿终'); return !s.alive; }
  if (blade) return false;

  const d = s.danger();
  let p = 0.002 + (d - 1) * 0.0025;
  if (['矿工', '佣兵', '军人', '匪徒', '渔民', '猎人'].includes(s.career)) p += 0.005;
  if (s.infected) p += 0.004;
  if (s.age > 60) p += (s.age - 60) * 0.002;
  if (s.stats.vit < 15) p += 0.02;
  if (s.rng() < p) {
    let causes = s.age < 12
      ? ['一场没来由的急病', '一次意外']
      : s.age < 30
        ? ['一场没来由的急病', '一次意外', '天灾边缘的余波']
        : ['一场没来由的急病', '一次意外', '荒野里的劫匪', '天灾边缘的余波', '旧伤复发'];
    /* 谢拉格在 1101.12 之前没有天灾：这段年代只可能死于雪崩、失温或普通事故。 */
    if (s.country === '谢拉格' && (s.year < 1101 || (s.year === 1101 && s.month < 12))) {
      causes = s.age < 30
        ? ['一场没来由的急病', '一次雪崩', '失温', '一次意外']
        : ['一场没来由的急病', '一次雪崩', '失温', '一次意外', '旧伤复发'];
    }
    s.die(causes[Math.floor(s.rng() * causes.length)]);
    return !s.alive;
  }
  return false;
}

/** 推进一个季度 */

/* 世界线写入：按条目的年月补写；某月过去了还没写的，下一次调用时补上 */
/* 世界线正文里的「N月N日」参与同月排序，避免 24 日排在 8 日之前。 */
const CN_DIGIT                         = { 一:1, 二:2, 三:3, 四:4, 五:5, 六:6, 七:7, 八:8, 九:9, 十:10 };
function cnNumber(x        )         {
  if (/^\d+$/.test(x)) return Number(x);
  if (x === '十') return 10;
  if (x.startsWith('十')) return 10 + (CN_DIGIT[x[1]] || 0);
  if (x.endsWith('十')) return (CN_DIGIT[x[0]] || 0) * 10;
  if (x.includes('十')) return (CN_DIGIT[x[0]] || 0) * 10 + (CN_DIGIT[x[2]] || 0);
  return CN_DIGIT[x] || 0;
}
function textDay(text        )         {
  const clean = text.replace(/^\d{4}\s*年：/, '');
  const m = clean.match(/^(?:(?:[一二三四五六七八九十]+|\d+)月)?((?:[一二三四五六七八九十]+|\d+)日)/);
  return m ? cnNumber(m[1]) : 1;
}

function logWorld(s       )       {
  const done = (i        , y        ) => s.has('tl' + i + '_' + y);
                                                                                                                                
  const due        = [];
  for (let i = 0; i < TIMELINE.length; i++) {
    const tl = TIMELINE[i];
    if (tl.y > s.year) continue;
    if (tl.y === s.year && tl.m && tl.m > s.month) continue;
    /* 没写月份的年度事件不要在该年年初就提前补进日志，等到十二月 */
    if (tl.y === s.year && !tl.m && s.month < 12) continue;
    if (tl.y < s.birthYear) continue;
    if (tl.personal) continue;
    if (done(i, tl.y)) continue;
    const own = !!(tl.c && tl.c.includes(s.country));
    const month = tl.m || (tl.y < s.year ? 12 : (s.month || 1));
    const age = Math.max(0, tl.y - s.birthYear);
    const text = (tl.y === s.year ? '' : tl.y + ' 年：') + (own ? tl.t : (tl.alt || tl.t));
    due.push({ i, tl, own, month, day: textDay(text), age, text });
  }
  if (!due.length) return;

  /* 重要度：只用于给「别的国家」挑几条，不改变本国视角 */
  const important = (x     ) => /战争|独立|政变|陷落|撤军|登基|被杀|刺杀|王冠|建国|废除|天灾|起义|革命|条约|合并|分裂|元首|皇帝|国王/.test(x.tl.t);
  const hash = (x     ) => {
    let h = 2166136261;
    const src = s.seed + ':' + x.i + ':' + x.tl.y + ':' + x.month;
    for (let i = 0; i < src.length; i++) h = Math.imul(h ^ src.charCodeAt(i), 16777619);
    return h >>> 0;
  };

  const picked        = [];
  const own = due.filter(x => x.own);
  picked.push(...own);
  /* 非本国：按国家开放度控制年度上限；邻国事件优先于远方大事。
     scope=local 只在own国播；regional 只给邻国；global 给所有人。
     缺 scope 时：有 c 且不在邻国表内，只有重要事件才当作 global。 */
  const pack = getPack(s.country);
  const infoOpen = pack?.timeline?.openness ?? 0.2;
  const neighbors = pack?.timeline?.neighbors ?? [];
  const FOREIGN_PER_CALL = 3;
  const FOREIGN_PER_YEAR = Math.max(3, Math.min(7, Math.round(3 + infoOpen * 5)));
  const near = (x     ) => !!(x.tl.c && x.tl.c.some(c => neighbors.includes(c)));
  const foreignVisible = (x     )          => {
    const scope = x.tl.scope;
    if (scope === 'local') return false;
    if (scope === 'regional') return near(x);
    if (scope === 'global') return true;
    if (x.tl.c && !near(x) && !important(x)) return false;
    return true;
  };
  if (s.worldTlYear !== s.year) { s.worldTlYear = s.year; s.worldTlForeign = 0; }
  let foreignLeft = Math.max(0, FOREIGN_PER_YEAR - (s.worldTlForeign || 0));
  const groups = new Map               ();
  for (const x of due.filter(x => !x.own && foreignVisible(x))) {
    const k = String(x.tl.y);
    (groups.get(k) || groups.set(k, []).get(k)).push(x);
  }
  for (const arr of groups.values()) {
    if (!arr.length || foreignLeft <= 0) continue;
    arr.sort((a, b) => (near(b) ? 1 : 0) - (near(a) ? 1 : 0) || (important(b) ? 1 : 0) - (important(a) ? 1 : 0) || hash(a) - hash(b));
    const take = Math.min(FOREIGN_PER_CALL, arr.length, foreignLeft);
    picked.push(...arr.slice(0, take));
    foreignLeft -= take;
    s.worldTlForeign = (s.worldTlForeign || 0) + take;
  }

  /* 所有到期条目都标记为已读；没被选中的别国消息以后也不再补。 */
  for (const x of due) s.flag('tl' + x.i + '_' + x.tl.y);

  /* 按年月插入；同月保留重要条目在前。 */
  picked.sort((a, b) => (a.tl.y * 12 + a.month) - (b.tl.y * 12 + b.month) || a.day - b.day || (important(a) ? -1 : 1));
  for (const x of picked) {
    const entry = {
      age: x.age,
      year: x.tl.y,
      season: Math.floor((x.month - 1) / 3),
      month: x.month,
      day: x.day,
      text: x.text,
      kind: x.own ? 'worldSelf' : 'world'
    }                        ;
    const key = x.tl.y * 12 + x.month;
    let at = s.log.findIndex(y => (y.year * 12 + y.month) > key || ((y.year * 12 + y.month) === key && (y.day || 1) > x.day));
    if (at < 0) at = s.log.length;
    s.log.splice(at, 0, entry);
  }
}

/* 战役阶段正文常以「十月」「十二月八日」开头。战役按天推进时，
   如果阶段文本已经跳到后面的月份，日志标签也要跟着跳，不能整场都标开局月。 */
function stageMonth(text        )         {
  const CN                         = { 一:1, 二:2, 三:3, 四:4, 五:5, 六:6, 七:7, 八:8, 九:9, 十:10, 十一:11, 十二:12 };
  let m = text.match(/^(十二|十一|十|九|八|七|六|五|四|三|二|一)月/);
  if (!m) m = text.match(/(十二|十一|十|九|八|七|六|五|四|三|二|一)月/);
  if (m) return CN[m[1]];
  const n = text.match(/^(\d{1,2})月/);
  return n ? Number(n[1]) : 0;
}

function tick(s       )             {
  if (!s.alive) return { kind: 'dead' };
  if (s.pending) return { kind: 'pending' };

  /* 换了国家，原来的军职和官职就不作数了 */
  if (s.career && s.careerCountry && s.careerCountry !== s.country &&
      ['军人', '文官', '议员', '骑士', '铳骑', '卫士', '藩士', '镖师', '王庭侍从', '公证人'].includes(s.career)) {
    const before = s.career;
    const oldCountry = s.careerCountry;
    s.career = '';
    s.careerTier = 0;
    s.army = '';
    s.setCareer(before === '军人' || before === '骑士' ? '佣兵' : '流民', 0);
    s.logYear('离开了' + oldCountry + '，你的' + before + '身份不再作数。', 'milestone');
  }

  /* 加入整合运动的人，职业就是整合运动；除非已经脱队 */
  if (s.has('reunion') && s.year < 1103 && !s.has('left_reunion') &&
      s.career !== '整合运动' && s.career !== '图林追随者' && s.career !== '流民' && s.career !== '内卫') {
    s.leaveCareer();
    s.setCareer('整合运动', 0);
  }

  /* 深池与王庭军是 1098 年的编制：1099 年起不再存在（没走解散事件的兜底） */
  if (s.alive && ['深池', '王庭军'].includes(s.career) && s.year >= 1099) {
    const before = s.career;
    s.leaveCareer();
    s.setCareer('流民', 0);
    s.logYear(before + '的编制没有了。你把徽记收进箱底，开始用别的名字找活。', 'milestone');
  }

  /* 国家历史/地理：由 CountryPack 接管（乌萨斯泽尔格勒等） */
  getPack(s.country)?.history?.normalizePlace?.(s, 'early');

  /* 换了城市：绑地方的差事要从头做起（调令除外） */
  if (s.alive && s.career && SITE_BOUND.includes(s.career) && s.prevPlace && s.place !== s.prevPlace) {
    if (s.has('transferred')) {
      s.flags.delete('transferred');
    } else {
      const lost = s.careerTier > 0 ? 1 : 0;
      if (s.careerTier > 0) s.careerTier--;
      s.careerSince = s.year;
      s.logYear('换了地方，' + s.career + '这行的资历得重新攒' + (lost ? '，你掉了一档。' : '。'), 'milestone');
    }
  }
  if (s.alive) s.prevPlace = s.place;

  getPack(s.country)?.history?.normalizePlace?.(s, 'late');

  /* 整合运动的人不可能住进首都 */
  if (s.has('reunion') && s.place === '圣骏堡') s.place = '乡下';

  /* 换了国家：地名归属从 pack 取，别让乌萨斯人住在维多利亚的公爵领里 */
  const owner = placeOwner(s.place, s.country);
  if (owner && owner !== s.country) s.place = '乡下';
  /* 地点空了：落回乡下，别留一个空字符串 */
  if (s.alive && !s.place) s.place = '乡下';

  /* 战役期间按天推进。世界线先不在阶段前插入：
     阶段正文本身就在讲这段时间，先插会与正文重复，甚至把“结束”排在“开始”前；
     战役结束后下一次正常 tick 会一次性补录。 */
  if (s.campaign) {
    s.campaign.day++;
    /* 战役期间的日常风险：暴露、伤病、力竭 */
    if (s.alive && s.campaign) {
      const day = s.campaign.day;
      const dmg = s.chance(0.06) ? 1 : 0;
      if (dmg) {
        s.add({ vit: -1 });
        s.expose(2);
        s.logYear(day % 3 === 0 ? '又有一个人倒下，你们把他抬到墙根后面。' : '烟一直没有散，嗓子像塞了把沙子。', 'daily');
      }
      if (s.stats.vit <= 6 && s.chance(0.15)) {
        s.die('死在战役里，力竭');
      }
    }
    const r = pickEvent(s);
    if (!r) return { kind: 'none' };
    /* 战役的正文也要进日志 */
    const def = CAMPAIGNS[s.campaign.id];
    const stage = def && def.stages[s.campaign.stage];
    s.trace.push({
      eventId: r.id,
      year: s.year,
      month: s.month,
      age: s.age,
      career: s.career,
      place: s.place,
      settlement: settlementOf(s),
      army: s.army,
      campaign: s.campaign.id
    });
    if (stage) {
      const sm = stageMonth(stage.text);
      if (sm) {
        /* 卡托加跨年：12 月底开战，1 月 3 日才破墙。 */
        if (sm < s.month && s.month === 12 && s.campaign.id === 'katorga') {
          s.year++;
          s.age = s.year - s.birthYear;
          s.month = sm;
          s.season = Math.floor((sm - 1) / 3);
        } else if (sm > s.month) {
          s.month = sm;
          s.season = Math.floor((sm - 1) / 3);
        }
      }
      s.logYear(stage.text, 'event');
    }
    s.pending = r;
    return { kind: 'event', ev: r };
  }

  s.month = (s.month % 12) + 1;
  s.season = Math.floor((s.month - 1) / 3);
  const newYear = s.month === 1;
  logWorld(s);

  if (newYear) {
    s.age++;
    s.year = s.birthYear + s.age;

    /* 年号变化后立刻检查消失的城市 */
    getPack(s.country)?.history?.normalizePlace?.(s, 'year');

    /* 过了编年史的最后一页：这一生到此为止 */
    if (s.year >= 1104 && !s.flags.has('postcanon')) {
      s.flags.add('postcanon');
      s.logYear('此后的事，史书上还没有写。', 'milestone');
      s.alive = false;
      s.deathCause = '此后的事，史书上还没有写';
      return { kind: 'death' };
    }

    /* 军人在战时的阵亡风险：由 pack 的历史规则决定 */
    {
      const cause = getPack(s.country)?.history?.yearWar?.(s);
      if (cause) {
        s.logYear('你所在的部队被派上前线。名单贴出来的时候，有人开始收东西。', 'event');
        s.die(cause);
        return { kind: 'death' };
      }
    }

    /* 内卫：意志撑不住就会坍缩 */
    if (s.alive && s.career === '内卫' && s.stats.will < 35) {
      const p = (35 - s.stats.will) * 0.012;
      if (s.chance(p)) { s.die('意志坍缩'); }
      else if (s.stats.will < 25) s.logYear('你开始分不清哪个声音是自己的。', 'event');
    }

    /* 环境越差、感染政策越严，矿石病的年感染风险越高 */
    if (s.alive && !s.infected && s.age >= 6 && s.career !== '内卫') {
      const diff = cityDifficulty(s.place);
      const pol = (COUNTRIES[s.country] || {}).infectedPolicy || 'mixed';
      const polMul = pol === 'purge' ? 1.6 : pol === 'quarantine' ? 1.3 : pol === 'open' ? 0.5 : 1;
      const p = Math.max(0, (diff - 0.85) * 0.006 * polMul);
      if (p > 0 && s.chance(p)) {
        s.infect(8);
        s.logYear('你开始咳嗽。医生说这片地方的空气里有东西。', 'event');
      }
    }

    /* 手头宽裕的人吃得比旁人好一点：每年有机会把体魄养回来 */
    if (s.alive && s.stats.wealth >= 6 && s.age < 55 && s.stats.vit < 80 && s.chance(0.35)) {
      s.add({ vit: 1 });
    }

    /* 意志高位会磨：年纪上来以后，硬撑的那股劲会往下掉 */
    if (s.alive && s.stats.will >= 80 && s.age >= 30 && s.chance(0.5)) {
      s.add({ will: -1 });
    }
    if (s.alive && s.stats.will >= 92 && s.chance(0.3)) {
      s.add({ will: -1 });
    }

    /* 一年一次的身体与处境变化 */
    if (s.age > 40 && s.age % 3 === 0) s.add({ vit: -1 });
    if (s.age > 60 && s.age % 2 === 0) s.add({ vit: -1 });
    /* 感染者的源石技艺会慢慢长出来 */
    if (s.infected && s.stats.arts < 95 && s.age >= 14) {
      s.add({ arts: 1 });
    }
    if (s.infected && s.career !== '内卫') {
      /* 源石技艺越高，越能把感染压住一点 */
      const artsHelp = s.stats.arts >= 70 ? 1 : 0;
      const slow = Math.max(0, (s.has('rhodes') ? 1 : (s.stats.wealth >= 3 ? 1 : 2)) - artsHelp);
      s.infection = clamp(s.infection + slow + Math.floor(s.rng() * 2), 0, 100);
    }
    if (s.career && s.rng() < 0.55) {
      const st = (CAREERS[s.career] || { stat: '' }).stat;
      if (st) s.add({ [st]: 1 });
    }
    /* 1103 年战事结束：游击、匪帮这些战时的身份收束掉 */
    if (s.year >= 1103 && ['游击队员', '整合运动', '匪徒'].includes(s.career)) {
      const before = s.career;
      s.leaveCareer();
      s.setCareer('流民', 0);
      s.logYear('战事结束了。' + (before === '游击队员' ? '游击队散了，你交回了那盏矿灯。' : '队伍散了，你回到了没有名分的日子里。'), 'milestone');
    }

    /* 在行当里待够年头、本事也够，就自然往上走一格 */
    if (s.career && s.careerTier < 3 && s.age >= 20) {
      const need = 6 * (s.careerTier + 1);
      const years = s.year - s.careerSince;
      const lc = localCareer(s.country, s.career);
      const statOk = !lc || (s.stats[lc.stat] || 0) >= [0, lc.gate.min - 5, lc.gate.min + 10, lc.gate.min + 25][s.careerTier + 1];
      if (years >= need && statOk) {
        const before = s.careerName();
        s.careerTier++;
        s.careerSince = s.year;
        s.logYear('在' + ((lc && lc.local) || s.career) + '这一行待了' + years + '年，你升了一级：' + before + ' → ' + s.careerName(), 'milestone');
      }
    }

    /* 军人不能没有番号：由 pack 的军队分配规则决定 */
    {
      const assigned = getPack(s.country)?.history?.assignArmy?.(s);
      if (assigned) {
        s.army = assigned.army;
        s.logYear(assigned.log, 'milestone');
      }
    }

    /* 工资：等级越高越多，但要扣生活开销 */
    if (s.career) {
      const lc = localCareer(s.country, s.career);
      const pay = lc ? lc.pay[s.careerTier] : ((CAREERS[s.career] || {}).pay || 1);
      const upkeep = 1 + (s.careerTier >= 2 ? 1 : 0);
      const net = pay - upkeep;
      if (net !== 0) s.add({ wealth: net });
    } else if (s.stats.wealth > 8) {
      s.add({ wealth: 1 });        // 无业但有钱：利息
    }
    if (s.stats.wealth < 0) s.add({ wealth: 1 });   // 还债

    /* 成就：数值达标就记一笔（每年结算一次） */
    checkAchievements(s);

    /* 死亡判定也是一年一次 */
    if (checkDeath(s)) return { kind: 'death', cause: s.deathCause };
  }

  /* 维多利亚战事：按月结算，由 pack 的历史规则决定 */
  {
    const cause = getPack(s.country)?.history?.monthlyWar?.(s);
    if (cause) {
      s.logYear('你所在的部队被派上前线。名单贴出来的时候，有人开始收东西。', 'event');
      s.die(cause);
      return { kind: 'death' };
    }
  }

  /* 战役刚结束：把用掉的天数当作「在路上」，这一段不刷事件 */
  if (s.skipMonths && s.skipMonths > 0) {
    s.skipMonths--;
    /* 平滑时间也要真的过月份：否则世界线会整段漏掉 */
    s.month = (s.month % 12) + 1;
    s.season = Math.floor((s.month - 1) / 3);
    if (s.month === 1) {
      s.age++;
      s.year = s.birthYear + s.age;
    }
    logWorld(s);
    s.logYear('这一段时间都在路上。', 'daily');
    return { kind: 'daily', line: '这一段时间都在路上。' };
  }

  /* 事件：每个季度都可能发生 */
  const ev = pickEvent(s);
  if (ev) {
    s.fired.add(ev.id);
    s.trace.push({
      eventId: ev.id,
      year: s.year,
      month: s.month,
      age: s.age,
      career: s.career,
      place: s.place,
      settlement: settlementOf(s),
      army: s.army,
      campaign: s.campaign && s.campaign.id
    });
    s.firedAge[ev.id] = s.age;
    s.pending = ev;
    let et = '';
    try { et = typeof ev.text === 'function' ? ev.text(s) : ev.text; } catch (err) { et = ''; }
    if (et) s.logYear(et, 'event');
    /* 自动播报事件：不弹选项，直接结算 */
    if (ev.auto) {
      try { ev.auto(s); } catch (err) { /* 坏效果不拖垮整局 */ }
      s.pending = null;
      if (!s.alive) return { kind: 'death', cause: s.deathCause || '意外' };
      return { kind: 'daily', line: et };
    }
    return { kind: 'event', ev };
  }

  /* 日常句一年只写一条，否则日志会被四个季度灌满 */
  if (!newYear) return { kind: 'daily', line: '' };

  const raw = dailyLine(s);
  let line = raw;
  /* 日常句的细微影响：只对活着的人生效，幅度很小，并在句尾标出来 */
  if (s.alive) {
    const fx = flavorEffect(raw);
    const parts = Object.entries(fx).filter(([, v]) => v !== 0).map(([k, v]) => FLAVOR_CN[k] + (v > 0 ? ' +' : ' -') + Math.abs(v));
    if (parts.length) {
      s.add(Object.fromEntries(Object.entries(fx).filter(([, v]) => v !== 0))                          );
      line = raw + '（' + parts.join('、') + '）';
    }
  }
  s.logYear(line, 'daily');
  return { kind: 'daily', line };
}


                                              

                      
             
                              
                
               
 

const ENDINGS               = [
  /* 禁档：只在活着时读取，死亡时不压过阵亡/意外 */
  { id: 'death_war', test: s => !s.alive && /阵亡|战死|牺牲|死在|倒在|没回来|断后|推进里/.test(s.deathCause), title: '阵亡', text: '你死在战场上。名单上你的名字后面画了一个圈，后来那个圈也被雨水泡花了。' },
  { id: 'death_clearance', test: s => !s.alive && /清算|处理|处决|叛军|俘虏|判死/.test(s.deathCause), title: '被清算的人', text: '你被从名单上划掉了。没有人来解释为什么，也没有人来收走你的名字。' },
  { id: 'death_acute', test: s => !s.alive && /急病/.test(s.deathCause), title: '一场急病', text: '病来得没有道理。最后几天，你听见的声音越来越远。' },
  { id: 'death_illness', test: s => !s.alive && /病|感染|伤口|肺|矿石/.test(s.deathCause), title: '死于病与伤', text: '伤口或病没有给你更多时间。最后几天，你听见的声音越来越远。' },
  { id: 'death_mine', test: s => !s.alive && /塌方|矿井|矿难/.test(s.deathCause), title: '死在矿上', text: '石头落下来的时候，你还在想着下一班怎么换。矿井没有给你留下名字。' },
  { id: 'death_disaster', test: s => !s.alive && /天灾|余波|崩塌|埋住|火里|烧尽/.test(s.deathCause), title: '死在天灾里', text: '天灾没有名字，也没有名单。你只是被它顺手带走的其中一个。' },

  { id: 'forbidden_burned', test: s => s.alive && s.has('forbidden_burned'), title: '烧掉的那一页', text: '你把那一页烧了。后来很多年，你都记得火苗卷过纸边时，那个名字最后消失的样子。' },
  { id: 'forbidden_seeking', test: s => s.alive && s.has('forbidden_seeking'), title: '查到底的人', text: '你查到了没有人想让你查到的地方。最后的记录停在一个没有编号的房间里。' },
  { id: 'forbidden_turned_in', test: s => s.alive && s.has('forbidden_turned_in'), title: '配合调查', text: '档案交上去之后，你的名字被写进了另一本册子。那本册子没有编号，也没有归还日期。' },

  /* 55 岁的“最后一件事”优先于 45/48 岁的退休安排 */
  { id: 'last_person', test: s => s.alive && s.has('retired') && s.has('last_person'), title: '最后见到的人', text: '你去找了那个人。他到门口的时候，你先认出了他的脚步声。' },
  { id: 'last_work', test: s => s.alive && s.has('retired') && s.has('last_work'), title: '做完的那件事', text: '你把那件事做完了。没有人要求，你只是不想让它半途而废。' },
  { id: 'last_stay', test: s => s.alive && s.has('retired') && s.has('last_stay'), title: '留在原地', text: '你留在了原地。日子一天天过去，没有哪一天特别重要。' },
  { id: 'retired_home', test: s => s.alive && s.has('retired') && s.has('last_home'), title: '回到起点', text: '你绕了一大圈，最后又回到了出生地。房子比记忆里小，但门还认得你。' },

  /* 48 岁“留下什么” */
  { id: 'retired_taught', test: s => s.alive && s.has('retired') && s.has('legacy_taught'), title: '教出来的人', text: '你收了手，但手艺没有跟着收。那些学会的人散在各处，偶尔会想起你。' },
  { id: 'retired_written', test: s => s.alive && s.has('retired') && s.has('legacy_written'), title: '留下的字', text: '你退了休，把剩下的日子写成了几本册子。后来有人翻到，读得很慢。' },
  { id: 'legacy_given', test: s => s.alive && s.has('retired') && s.has('legacy_given'), title: '交出去的人', text: '你把手上剩下的东西交了出去。交出去那天，你在门口站了很久。' },
  { id: 'legacy_none', test: s => s.alive && s.has('retired') && s.has('legacy_none'), title: '什么也不留', text: '你把东西处理干净。你不欠谁，也不想让谁欠你。' },

  /* 45 岁“住哪” */
  { id: 'retired_city', test: s => s.alive && s.has('retired') && s.has('retire_city'), title: '城里的余生', text: '你留在城里，替人跑腿、修东西，偶尔帮人看一页账。钱不多，但每天有人跟你说话。' },
  { id: 'retired_country', test: s => s.alive && s.has('retired') && s.has('retire_country'), title: '乡下的地', text: '你在乡下租了一小块地。第一年种得不好，第二年就知道了。' },
  { id: 'retired_friend', test: s => s.alive && s.has('retired') && s.has('retire_friend'), title: '还有人在', text: '你去找了几个老朋友。有的人还在，有的人只留下一个地址。' },

  { id: 'elite', test: s => s.alive && s.has('elite') && (s.career === '干员' || s.has('retired')), title: '精英干员', text: '你的名字被写进了一份不公开的名单。名单上的人，都不在了。' },
  { id: 'retired', test: s => s.alive && s.has('retired'), title: '收了手的人', text: '你活到了不用再赶路的时候。没有仪式，没有名单，只有一天接一天的早晨。' },

  { id: 'champ', test: s => s.career === '骑士' && s.careerTier >= 3, title: '冠军骑士', text: '竞技场的灯灭之后，你听见的掌声比任何时候都久。' },
  { id: 'tycoon', test: s => s.career === '商人' && s.careerTier >= 3, title: '商队之主', text: '你的车队过境时，关卡的人会提前把杆抬起来。' },
  { id: 'master', test: s => s.stats.arts >= 85 && s.career === '术师', title: '大术师', text: '你留下的笔记，后来被人抄了很多遍。抄的人大多活不过三十岁。' },
  { id: 'op', test: s => s.career === '干员', title: '罗德岛干员', text: '你的档案在人事部排到了第三排。上面写着：可用，需随访。' },

  /* ── 职业线结局 ── */
  { id: 'foreman', test: s => s.career === '工头', title: '带班的人', text: '你带了半辈子的班。有人恨你，也有人在你走的那天，把安全帽放在你的工位上。' },
  { id: 'midlevel', test: s => s.career === '公司职员' && s.careerTier >= 2, title: '中层', text: '你有一间带窗的工位，一份不薄不厚的退休金，和一柜子没再打开过的报告。' },
  { id: 'courier', test: s => s.career === '信使' && s.careerTier >= 2, title: '走过所有路', text: '你走过的路加起来，能绕这片大地好几圈。没有一条是你的。' },
  { id: 'pit', test: s => s.career === '矿工' && s.careerTier >= 2 && s.age >= 45, title: '一辈子下井', text: '你从井口下来，又从井口上去。最后一次上去的时候，你没有回头看。' },
  { id: 'healer', test: s => s.career === '医者' && s.careerTier >= 2, title: '看过的病人', text: '你记不清救过多少人。你记得的是那些没救回来的，一个不落。' },
  { id: 'scholar', test: s => (s.career === '学者' || s.career === '研究员') && s.careerTier >= 2, title: '留下的笔记', text: '你的笔记被收进了某个书架。有人会翻到，也可能一辈子没有人翻到。' },
  { id: 'knight_any', test: s => s.career === '骑士', title: '上过场的人', text: '你上过场。有赢有输。退役之后，膝盖比你记得更清楚那些日子。' },
  { id: 'merc_vet', test: s => s.career === '佣兵' && s.careerTier >= 2 && s.age >= 50, title: '活得够久', text: '这一行里，活得久本身就是一种本事。你不太愿意提那些没活下来的人。' },
  { id: 'shopkeeper', test: s => s.career === '商人' && s.careerTier >= 2 && s.stats.wealth >= 8, title: '有铺子的人', text: '你的铺子不大，但开了很多年。街坊都认得你，也都知道你不太爱讲价。' },
  { id: 'survivor', test: s => s.infected && s.age >= 60, title: '带病活到老', text: '医生说过很多次「你该住院了」。你每次都答应，然后照旧回家。' },
  { id: 'fieldworker', test: s => ['农人', '牧民', '渔民'].includes(s.career) && s.careerTier >= 2, title: '守着这块地', text: '你没离开过这片地。它养了你一辈子，最后也收下了你。' },
  { id: 'pioneer', test: s => s.has('pioneer') && s.age >= 50, title: '自己开的地', text: '这块地是你一锄头一锄头开出来的。合同上写满了字，但没有一条是你写的。' },
  { id: 'soldier', test: s => s.career === '军人' && s.careerTier >= 3, title: '军官', text: '你带过的兵，有几个活到了退役。这在你这一行算体面。' },
  { id: 'mom', test: s => s.has('parent') && s.age > 55, title: '一个人的家', text: '孩子们都走了。房子空下来，你反而睡得踏实些。' },
  { id: 'drift', test: s => s.has('exiled') && s.country !== s.birthCountry && s.age > 40 && s.careerTier <= 1, title: '荒地上的人', text: '你没有国籍，也没有墓碑。风把你的痕迹抹得比你预想的快。' },

  /* ── 兜底之前的宽分类 ── */
  { id: 'postcanon', test: s => s.deathCause === '此后的事，史书上还没有写', title: '史书之外',
    text: '1103 年冬天之后，正经的编年史就断了页。你后来活成什么样，没有人记下来。这不算坏结局——大多数人本来就进不了史书。' },
  { id: 'young', test: s => s.age < 22, title: '太早', text: '你还没来得及决定要成为什么人。名字留在了某本册子上，很快就没人翻了。' },
  { id: 'fallen', test: s => /阵亡|战死|牺牲/.test(s.deathCause), title: '阵亡', text: '你死在战场上。名单上你的名字后面画了一个圈，后来那个圈也被雨水泡花了。' },
  { id: 'accident', test: s => /意外|劫匪|余波|旧伤|急病|天灾|崩塌|埋住/.test(s.deathCause), title: '一场意外', text: '没有什么征兆，也没有告别。那天之后，你的名字只在熟人之间被提起过几次。' },
  { id: 'factory', test: s => s.career === '工人', title: '厂里的人', text: '你在同一个车间里干了很多年。机器换过三批，人换过更多。' },
  { id: 'miner_any', test: s => s.career === '矿工', title: '下过井的人', text: '你下过井。上来的次数多了，就记不清哪一次是真的最后一次。' },
  { id: 'farmer_any', test: s => ['农人', '牧民', '渔民'].includes(s.career), title: '靠天吃饭', text: '你看了大半辈子的天。天有天的脾气，你有你的办法。' },
  { id: 'soldier_any', test: s => s.career === '军人', title: '退伍兵', text: '你退了伍。军装收在箱底，肩章上有一道划痕，你不知道是哪年弄的。' },
  { id: 'hired', test: s => s.career === '佣兵', title: '拿过钱的人', text: '你替很多人打过很多次。钱都花掉了，人也都散了。' },
  { id: 'merchant_any', test: s => s.career === '商人', title: '生意人', text: '你做了半辈子生意。账目清楚，人情糊涂。' },
  { id: 'unknown', test: s => !s.career || s.career === '流民', title: '没留下名字的人', text: '你在这个世界上待了几十年，没有一行字记着你做过什么。' }
];

const BY_CAUSE                                                  = {
  '矿石病走到了最后一步': {
    title: '死于矿石病',
    text: '到最后，皮肤下面的光已经能透过衣服看见。你没有喊疼，只是问了一句几点了。'
  },
  '寿终': {
    title: '老死',
    text: '他们说你走的时候很安静。窗外正在下雨，雨声盖住了最后那口气。'
  }
};

const POSTCANON_CAUSE = '此后的事，史书上还没有写';
const DEATH_IDS = new Set(['fallen', 'accident', 'death_war', 'death_illness', 'death_clearance', 'death_disaster', 'death_mine', 'death_acute', 'death_unknown']);

function makeEnding(s       )         {
  let e                                         = null;
  const deathOnly = !s.alive && s.deathCause !== POSTCANON_CAUSE;
  for (const x of ENDINGS) {
    if (deathOnly && !DEATH_IDS.has(x.id)) continue;
    try { if (x.test(s)) { e = { title: x.title, text: x.text }; break; } } catch (err) { /* 跳过坏规则 */ }
  }
  if (!e) {
    e = BY_CAUSE[s.deathCause] || {
      title: s.alive ? '仍在路上' : '普通的终点',
      text: s.deathCause ? `你死于${s.deathCause}。` : '你还活着，故事没有结束。'
    };
  }

  /* 分数：把各项折算成一个更大的数字，不做字母评级 */
  const score = Math.round(
    s.stats.fame * 6 + s.stats.wealth * 12 + s.age * 4 +
    (s.careerTier + 1) * 45 + (s.has('elite') ? 120 : 0) +
    (s.stats.arts + s.stats.know) * 1.6 + s.stats.will * 1.2
  );
  const rank = '';

  return {
    title: e.title,
    text: e.text,
    score,
    rank: '',
    rankText: '',
    career: s.careerName(),
    age: s.age,
    year: s.year
  };
}


                                      



const esc = (s        )         => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]          ));
const COUNTRY_CLASS                         = { 乌萨斯: 'ursus', 维多利亚: 'victoria', 谢拉格: 'kjerag' };

function countryIcon(country        , x        , y        )         {
  const href = country === '乌萨斯' ? MAP_ICON_URSUS : country === '维多利亚' ? MAP_ICON_VICTORIA : MAP_ICON_KJERAG;
  return '<image class="map-flag" href="' + href + '" x="' + (x - 23) + '" y="' + (y - 23) + '" width="46" height="46" preserveAspectRatio="xMidYMid meet"/>';
}

function hexPoints(cx        , cy        , r        )         {
  const out           = [];
  for (let i = 0; i < 6; i++) {
    const a = Math.PI / 180 * (30 + 60 * i);
    out.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1));
  }
  return out.join(' ');
}

function hexGridPath()         {
  const R = 18;
  const W = Math.sqrt(3) * R;
  const H = 1.5 * R;
  let d = '';
  for (let row = 0, y = 22; y <= 640; row++, y += H) {
    for (let col = 0, x = 220 + (row % 2 ? W / 2 : 0); x <= 940; col++, x += W) {
      d += 'M' + hexPoints(x, y, R).split(' ').join(' L') + ' Z ';
    }
  }
  return d;
}
function hexVerts(cx        , cy        , r        )                             {
  const out                             = [];
  for (let i = 0; i < 6; i++) {
    const a = Math.PI / 180 * (30 + 60 * i);
    out.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) });
  }
  return out;
}

const HEX_GRID = hexGridPath();

function renderMap(s       , local = false)         {
  const here = findMapNode(s.place, s.district, s.country);
  const all = local ? MAP_NODES.filter(n => n.country === s.country) : MAP_NODES;
  const nodes = all.filter(n => !n.hidden);
  const fallback = MAP_COUNTRY_CENTERS[s.country] || { x: 500, y: 350 };
  const duchy = s.country === '维多利亚' ? findDuchyForPlace(s.place, s.district) : undefined;
  const generic = !here || ['乡下', '无名村庄', '无名小镇', '某座移动城市'].includes(s.place);
  const hx = duchy && generic ? duchy.cx : (here ? here.x : fallback.x);
  const hy = duchy && generic ? duchy.cy : (here ? here.y : fallback.y);
  /* 缩略图以玩家当前位置为中心，不再把整个国家缩成一张小图。 */
  const localW = s.country === '谢拉格' ? 290 : 380;
  const localH = localW * 310 / 380;
  const view = local ? (hx - localW / 2) + ' ' + (hy - localH / 2) + ' ' + localW + ' ' + localH : '0 0 1200 620';
  const cx = local ? hx : 600;
  const cy = local ? hy : 295;
  const ring = local ? 70 : 82;
  const parts           = [];
  parts.push('<svg class="map-svg" viewBox="' + view + '" role="img" aria-label="泰拉关系地图">');
  parts.push('<defs><pattern id="mapgrid" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M34 0H0V34" fill="none" stroke="rgba(157,255,184,.055)" stroke-width="1"/></pattern>');
  parts.push('<radialGradient id="mapglow" cx="50%" cy="50%" r="60%"><stop offset="0%" stop-color="rgba(57,255,116,.10)"/><stop offset="100%" stop-color="rgba(57,255,116,0)"/></radialGradient>');
  parts.push('<linearGradient id="radarsweep" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="rgba(57,255,116,.18)"/><stop offset="100%" stop-color="rgba(57,255,116,0)"/></linearGradient>');
  for (const o of MAP_OUTLINES) {
    const cls = COUNTRY_CLASS[o.country] || '';
    parts.push('<clipPath id="clip-' + cls + '"><path d="' + o.path + '"/></clipPath>');
  }
  parts.push('<g id="hex-tex"><path class="hex-grid-path" d="' + HEX_GRID + '"/></g>');
  const vHexPaths = MAP_HEX_CELLS.filter(c => c.country === '维多利亚').map(c => 'M' + hexPoints(c.x, c.y, 30).split(' ').join(' L') + ' Z').join(' ');
  parts.push('<clipPath id="duchy-clip"><path d="' + vHexPaths + '"/></clipPath>');
    parts.push('<filter id="map-pulse"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>');
  parts.push('<rect x="-2200" y="-2200" width="4400" height="4400" class="map-bg"/><rect x="-2200" y="-2200" width="4400" height="4400" fill="url(#mapgrid)" opacity=".8"/>');
  /* 雷达底纹：同心圆 + 十字轴 + 旋转扫描线 */
  parts.push('<g class="map-radar">');
  for (let i = 1; i <= 5; i++) parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + (ring * i) + '" class="radar-ring"/>');
  parts.push('<line x1="' + (cx - ring * 5) + '" y1="' + cy + '" x2="' + (cx + ring * 5) + '" y2="' + cy + '" class="radar-axis"/>');
  parts.push('<line x1="' + cx + '" y1="' + (cy - ring * 5) + '" x2="' + cx + '" y2="' + (cy + ring * 5) + '" class="radar-axis"/>');
  parts.push('<line x1="' + cx + '" y1="' + (cy - ring * 5) + '" x2="' + cx + '" y2="' + (cy - ring * 4.5) + '" class="radar-mark"/>');
  parts.push('</g>');
  const cells = MAP_HEX_CELLS.filter(cell => !local || cell.country === s.country);
  const sparseK = cells.filter(cell => cell.country === '谢拉格').length < 6;
  const keepKLabels = new Set(['图里卡姆', '蔓珠院', '布里格关口', '布朗陶货栈']);
  for (const cell of cells) {
    parts.push('<polygon class="map-hex terr-' + (COUNTRY_CLASS[cell.country] || '') + '" points="' + hexPoints(cell.x, cell.y, 30) + '"/>');
  }
  for (const cell of cells) {
    const verts = hexVerts(cell.x, cell.y, 30);
    for (let i = 0; i < 6; i++) {
      const a = verts[i], b = verts[(i + 1) % 6];
      const mx = (a.x + b.x) / 2, my = (b.y + a.y) / 2;
      const nx = cell.x + 2 * (mx - cell.x), ny = cell.y + 2 * (my - cell.y);
      const neighbor = cells.find(c => Math.abs(c.x - nx) < 1.2 && Math.abs(c.y - ny) < 1.2);
      if (!neighbor) parts.push('<line class="map-hex-border terr-' + (COUNTRY_CLASS[cell.country] || '') + '" x1="' + a.x.toFixed(1) + '" y1="' + a.y.toFixed(1) + '" x2="' + b.x.toFixed(1) + '" y2="' + b.y.toFixed(1) + '"/>');
    }
  }
  /* 维多利亚公爵领：裁剪在维多利亚六边形范围内，避免画到国境外。 */
  if (!(local && s.country !== '维多利亚')) {
    parts.push('<g clip-path="url(#duchy-clip)">');
    for (const d of MAP_DUCHIES) {
      const dn = nodes.find(n => n.id === d.name);
      const dx = dn ? dn.x : d.cx;
      const dy = dn ? dn.y : d.cy;
      parts.push('<circle class="map-duchy' + (duchy && d.name === duchy.name ? ' current' : '') + '" cx="' + dx + '" cy="' + dy + '" r="' + d.r + '"><title>' + d.name + '公爵领</title></circle>');
    }
    parts.push('</g>');
    for (const d of MAP_DUCHIES) {
      if (!duchy || d.name !== duchy.name) continue;
      const dn = nodes.find(n => n.id === d.name);
      const dx = dn ? dn.x : d.cx;
      const dy = dn ? dn.y : d.cy;
      parts.push('<text class="map-duchy-label current" x="' + dx + '" y="' + (dy - d.r - 5) + '">' + d.name + '</text>');
    }
  }
  if (!local) {
    parts.push('<ellipse cx="390" cy="286" rx="150" ry="130" fill="url(#mapglow)" opacity=".55"/><ellipse cx="566" cy="446" rx="150" ry="115" fill="url(#mapglow)" opacity=".45"/><ellipse cx="744" cy="216" rx="170" ry="145" fill="url(#mapglow)" opacity=".55"/>');
    for (const l of MAP_LABELS) parts.push('<text class="map-neighbor" x="' + l.x + '" y="' + l.y + '">' + esc(l.name) + '</text>');
  }
  for (const e of MAP_EDGES) {
    const a = nodes.find(n => n.id === e.a); const b = nodes.find(n => n.id === e.b);
    if (!a || !b) continue;
    parts.push('<line class="map-edge' + (e.kind === 'route' ? ' map-route' : '') + '" x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '"/>');
  }
  for (const n of nodes) {
    if (n.fromYear && s.year < n.fromYear) continue;
    const ruined = !!n.ruinAfter && s.year >= n.ruinAfter;
    const active = !!here && n.id === here.id && n.country === s.country;
    const nearHere = Math.hypot(n.x - hx, n.y - hy) < 22;
    const cls = 'map-node ' + (COUNTRY_CLASS[n.country] || '') + (n.major ? ' major' : '') + (active ? ' here' : '') + (ruined ? ' ruin' : '');
    const r = n.major ? 4.2 : 2.6;
    const nodeName = ruined ? (n.label || n.id) + '（废墟）' : (n.label || n.id);
    const lx = n.x + (n.labelDx ?? 7);
    const ly = n.y + (n.labelDy ?? 3.5);
    const anchor = n.labelAnchorEnd ? ' text-anchor="end"' : '';
    const label = (active || nearHere || (sparseK && n.country === '谢拉格' && !n.major && !keepKLabels.has(n.id))) ? '' : '<text class="map-node-label" x="' + lx + '" y="' + ly + '"' + anchor + '>' + esc(nodeName) + '</text>';
    parts.push('<g class="' + cls + '"><circle cx="' + n.x + '" cy="' + n.y + '" r="' + r + '"/>' + label + '</g>');
  }
  for (const d of MAP_DECOR) {
    if (local && d.country !== s.country) continue;
    parts.push('<circle class="map-decor" cx="' + d.x + '" cy="' + d.y + '" r="1.6"><title>' + esc(d.id) + '</title></circle>');
  }
  const rawPlace = here ? (here.label || here.id) : (s.place || s.country);
  const placeLabel = String(rawPlace).split('·').pop() || rawPlace;
  parts.push('<g class="map-here" transform="translate(' + hx + ',' + hy + ')" filter="url(#map-pulse)"><circle r="11" class="here-ring"/><circle r="3.5" class="here-dot"/><text x="0" y="18" text-anchor="middle" class="here-label">' + esc(placeLabel) + '</text></g>');
  if (!local) { parts.push(countryIcon('乌萨斯', 925, 58)); parts.push(countryIcon('维多利亚', 700, 588)); parts.push(countryIcon('谢拉格', 330, 141)); }
  parts.push('</svg>');
  return parts.join('');
}






                                               


const STAT_LABEL                         = {
  vit: '体魄', fars: '远见', arts: '源石技艺', know: '学识',
  will: '意志', fame: '声望', wealth: '财富'
};

function startApp(doc           = document, win         = window)       {
  const $ = (sel        )              => doc.querySelector(sel)               ;
  const $$ = (sel        )                => Array.from(doc.querySelectorAll(sel))                 ;

  let life               = null;
  let timer                = null;
  let speed = 1;
  let paused = false;
  let finished = false;
  let rendered = 0;
  let mapKey = '';
  let overlayKey = '';
  let pendingList                              = [];
let pendingOk            = [];
let pendingWhy           = [];

  /* 出身地下拉 */
  const countrySel = $('#f-country')                     ;
  for (const c of PLAYABLE_COUNTRIES) {
    const o = doc.createElement('option');
    o.value = c;
    o.textContent = c;
    countrySel.appendChild(o);
  }

  function careerHtml()         {
    if (!life) return '';
    const p = life.careerProgress();
    if (!p) return '';
    const STAT = { vit: '体魄', fars: '远见', arts: '技艺', know: '学识', will: '意志', fame: '声望', wealth: '财富' }                          ;
    const yearPct = Math.min(100, (p.years / p.need) * 100);
    const statPct = Math.min(100, (p.have / Math.max(1, p.needStat)) * 100);
    const ready = p.years >= p.need && p.have >= p.needStat;
    return p.tier >= 3 ? '' : `<div class="cb-block">
      <div class="cb-row"><span>下一级 ${p.next}</span><b>${p.years}/${p.need} 年</b></div>
      <div class="track cb-year"><i class="${ready ? 'ready' : ''}" style="width:${yearPct}%"></i></div>
      <div class="cb-row"><span>${STAT[p.statKey] || p.statKey}</span><b>${p.have}/${p.needStat}</b></div>
      <div class="track cb-stat"><i class="${p.have >= p.needStat ? 'ready' : ''}" style="width:${statPct}%"></i></div></div>`;
  }

  let lastDelta                         = {};

  function renderStats(delta                         )       {
    if (!life) return;
    if (delta) lastDelta = delta;
    const career = careerHtml();
    $('#stats').innerHTML = career + Object.keys(STAT_LABEL).map(k => {
      const v = life .stats[k           ];
      const shown = k === 'wealth' ? (v >= 0 ? '+' + v : String(v)) : v;
      const pct = k === 'wealth' ? Math.min(100, Math.abs(v) * 8) : v;
      const d = lastDelta[k] || 0;
      const tag = d === 0 ? '' : (d > 0 ? `<i class="dl up">+${d}</i>` : `<i class="dl down">${d}</i>`);
      return `<div class="stat ${k}${d > 0 ? ' flash-up' : d < 0 ? ' flash-down' : ''}">
        <div class="row"><span>${STAT_LABEL[k]}${tag}</span><b>${shown}</b></div>
        <div class="track"><i style="width:${pct}%"></i></div>
      </div>`;
    }).join('');
  }

  const DUCHY_NAMES = new Set(VICTORIA_DUCHIES.map(d => d.name));
  function placeLabel(p        )         {
    return p && DUCHY_NAMES.has(p) ? p + '·某座移动城市' : p;
  }

  function renderHeader()       {
    if (!life) return;
    $('#h-name').textContent = life.name;
    $('#h-age').textContent = life.age + ' 岁';
    $('#h-year').textContent = life.campaign ? `战役·第 ${life.campaign.day} 阶段` : String(life.year) + ' · ' + (life.month || 1) + '月';
    const here = life.place
      ? life.country + (life.country === '谢拉格' && life.district && life.district !== life.place ? ' · ' + life.district : '') + ' · ' + placeLabel(life.place)
      : life.country;
    $('#h-country').textContent = (life.birthCountry !== life.country)
      ? life.birthCountry + ' → ' + here
      : here;
    const familyLabel = life.country === '谢拉格'
      ? (life.family ? (life.family === '山民' ? '山民' : life.family + '家') : '山民')
      : '';
    $('#h-estate').textContent = (familyLabel ? familyLabel + ' · ' : '') + life.estate;
    $('#h-race').textContent = life.race.n;
    $('#h-career').textContent = life.careerName() + (life.army ? ' · ' + life.army : '');
    const inf = $('#h-inf');
    const lab = $('#h-inf-label');
    if (!life.infected) {
      lab.textContent = '未感染';
      inf.style.width = '0%';
      inf.className = 'ok';
    } else {
      lab.textContent = '感染 ' + Math.round(life.infection) + '%';
      inf.style.width = life.infection + '%';
      inf.className = life.infection > 60 ? '' : 'ok';
    }
    const key = life.country + '|' + (life.place || '') + '|' + (life.district || '');
    const mapBox = $('#map-svg');
    if (mapBox) {
      if (key !== mapKey) {
        mapBox.innerHTML = renderMap(life, true);
        mapKey = key;
      }
      $('#map-year').textContent = String(life.year) + '.' + (life.month || 1);
      $('#map-place').textContent = life.country + ' · ' + (life.place || '—');
    }
    const overlay = $('#map-overlay');
    if (overlay && !overlay.classList.contains('hidden')) {
      const box = $('#map-overlay-svg');
      if (box && overlayKey !== key) {
        box.innerHTML = renderMap(life);
        overlayKey = key;
      }
      $('#map-overlay-place').textContent = life.country + ' · ' + (life.place || '—') + ' · ' + life.year + '.' + (life.month || 1);
    }
  }

  function renderNew()       {
    if (!life) return;
    const box = $('#log');
    for (let i = rendered; i < life.log.length; i++) {
      const e = life.log[i];
      const el = doc.createElement('div');
      el.className = 'entry k-' + e.kind;
      const yr = doc.createElement('div');
      yr.className = 'yr';
      yr.textContent = e.age === 0 ? '出生' : e.age + ' 岁 · ' + (e.month || 1) + '月';
      const p = doc.createElement('p');
      p.textContent = e.text;
      el.appendChild(yr);
      el.appendChild(p);
      box.appendChild(el);
    }
    rendered = life.log.length;
    box.scrollTop = box.scrollHeight;
  }


  let minInstalled = false;
  function installMinButton()       {
    const box = $('#choice');
    if (!box || minInstalled) return;
    minInstalled = true;
    const btn = doc.createElement('button');
    btn.id = 'choice-min';
    btn.textContent = '─';
    btn.title = '收起选择框（观察进度）';
    btn.onclick = (ev) => {
      ev.stopPropagation();
      box.classList.toggle('collapsed');
      btn.textContent = box.classList.contains('collapsed') ? '□' : '─';
    };
    box.appendChild(btn);
  }

  function showChoice(ev = life .pending)       {
    if (!life || !ev) return;
    const list = resolveChoices(ev, life);
    if (!list.length) {
      /* 兜底：没有任何可选项时直接跳过，绝不能让面板空着卡住 */
      life .logYear('（这件事没有可选项，翻过去了）', 'daily');
      life .pending = null;
      renderNew();
      return;
    }
    const rows = choiceList(ev, life);
    /* 可选的排前面，置灰的排后面 */
    rows.sort((a, b) => Number(b.ok) - Number(a.ok));
    pendingList = rows.map(r => r.c);
    pendingOk = rows.map(r => r.ok);
    pendingWhy = rows.map(r => r.why);
    $('#choice-text').textContent = typeof ev.text === 'function' ? ev.text(life) : String(ev.text);
    const opts = $('#choice-opts');
    opts.innerHTML = '';
    rows.forEach((row, i) => {
      const c = row.c;
      const b = doc.createElement('button');
      if (!row.ok) b.className = 'off';
      const meta = describeChoice(c);
      const label = row.ok ? (meta || '') : row.why;
      if (label) {
        const t = doc.createElement('span');
        t.className = 'ct';
        t.textContent = c.t;
        const m = doc.createElement('span');
        m.className = 'cm';
        m.textContent = label;
        b.appendChild(t);
        b.appendChild(m);
      } else {
        b.textContent = c.t;
      }
      b.onclick = () => pick(i);
      opts.appendChild(b);
    });
    installMinButton();
    $('#choice').classList.remove('hidden');
  }

  function pick(i        )       {
    if (!life) return;
    if (!pendingOk[i]) return;   // 置灰的选项点了不消耗任何东西
    const before                         = {};
    for (const k of Object.keys(STAT_LABEL)) before[k] = life.stats[k           ];
    const r = choose(life, i, pendingList);
    $('#choice').classList.add('hidden');
    const delta                         = {};
    for (const k of Object.keys(STAT_LABEL)) {
      const d = life.stats[k           ] - before[k];
      if (d !== 0) delta[k] = d;
    }
    renderNew();
    renderStats(delta);
    renderHeader();
    win.setTimeout(() => { lastDelta = {}; if (life) renderStats(); }, 1800);
    if (r && r.dead) finish();
  }

  function loop()       {
    if (!life || finished || paused || life.pending) return;
    const r = tick(life);
    renderNew();
    if (r.kind === 'death' || !life.alive) { finish(); return; }
    if (r.kind === 'event') showChoice(r.ev);
    renderHeader();
    renderStats();
  }

  function restartTimer()       {
    if (timer !== null) win.clearInterval(timer);
    timer = win.setInterval(loop, Math.max(90, Math.round(650 / speed)));
  }

  function setSpeed(n        )       {
    speed = n;
    $$('[data-speed]').forEach(b => b.classList.toggle('on', Number(b.dataset.speed) === n));
    restartTimer();
  }

  function startLife()       {
    const name = ($('#f-name')                    ).value.trim();
    const gender = (($('#f-gender')                     ).value || undefined)                         ;
    const country = ($('#f-country')                     ).value || undefined;
    const seed = ($('#f-seed')                    ).value.trim()
      || ('S' + Date.now().toString(36) + Math.floor(Math.random() * 1e4));

    life = createLife({ name: name || undefined, gender, country, seed });
    rendered = 0;
    mapKey = '';
    overlayKey = '';
    finished = false;
    paused = false;
    speed = 1;
    $('#log').innerHTML = '';
    $('#seedbox').textContent = 'seed · ' + seed;
    $('#start').classList.add('hidden');
    $('#end').classList.add('hidden');
    $('#game').classList.remove('hidden');
    $('#btn-pause').textContent = '暂停';
    $('#btn-pause').classList.add('on');
    $$('[data-speed]').forEach(b => b.classList.toggle('on', b.dataset.speed === '1'));
    renderStats();
    renderHeader();
    renderNew();
    restartTimer();
  }

  function finish()       {
    if (!life) return;
    finished = true;
    if (timer !== null) win.clearInterval(timer);
    const e = makeEnding(life);
    $('#e-rank').textContent = String(e.score);
    $('#e-title').textContent = e.title;
    $('#e-text').textContent = e.text + (life.deathCause ? '（死因：' + life.deathCause + '）' : '');
    $('#e-span').textContent = life.birthYear + ' — ' + life.year + '　·　' + life.birthCountry;
    $('#e-age').textContent = life.age + ' 岁';
    $('#e-career').textContent = e.career;
    $('#e-fame').textContent = String(life.stats.fame);
    $('#e-rankword').textContent = e.rankText;

    /* 成就 */
    const got = achievementNames(life);
    $('#e-achv').innerHTML = got.length
      ? got.map(n => `<span class="tag">${n}</span>`).join('')
      : '<span class="none">这一生没有留下什么标签。</span>';

    const marks = life.log.filter(x => x.kind !== 'daily').slice(-16);
    $('#e-tl').innerHTML = marks
      .map(x => `<div><b>${x.age === 0 ? '出生' : x.age + '岁'}</b>${x.text}</div>`)
      .join('');

    $('#game').classList.add('hidden');
    $('#end').classList.remove('hidden');
    win.scrollTo(0, 0);
  }

  function toText()         {
    if (!life) return '';
    const head = `《泰拉一生》${life.name}｜${life.birthCountry}${life.birthCountry !== life.country ? ' → ' + life.country : ''}｜${life.race.n}｜${life.careerName()}\n`;
    const body = life.log.map(x => `[${x.age}岁] ${x.text}`).join('\n');
    const e = makeEnding(life);
    return head + body + `\n\n—— ${e.title}（评分 ${e.score}，${life.age} 岁）`;
  }

  /* 事件绑定 */
  $('#btn-start').onclick = startLife;
  $('#btn-pause').onclick = () => {
    paused = !paused;
    $('#btn-pause').textContent = paused ? '继续' : '暂停';
    $('#btn-pause').classList.toggle('on', !paused);
  };
  $$('[data-speed]').forEach(b => { b.onclick = () => setSpeed(Number(b.dataset.speed)); });
  $('#btn-abandon').onclick = () => {
    if (!life) return;
    life.die('你放下了这一生');
    finish();
  };
  $('#btn-again').onclick = () => {
    ($('#f-seed')                    ).value = '';
    startLife();
  };
  $('#btn-home').onclick = () => {
    $('#end').classList.add('hidden');
    $('#game').classList.add('hidden');
    $('#start').classList.remove('hidden');
  };
  $('#btn-copy-replay').onclick = async () => {
    const btn = $('#btn-copy-replay');
    if (!life) return;
    const data = {
      v: 1,
      seed: life.seed,
      country: life.birthCountry,
      currentCountry: life.country,
      birthYear: life.birthYear,
      name: life.name,
      gender: life.gender,
      choices: life.trace.filter(t => t.choice).map(t => ({ id: t.eventId, choice: t.choice }))
    };
    try {
      await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
      btn.textContent = '已复制';
    } catch (err) {
      btn.textContent = '复制失败';
    }
    win.setTimeout(() => { btn.textContent = '复制回放 JSON'; }, 1600);
  };

  $('#btn-copy').onclick = async () => {
    const btn = $('#btn-copy');
    try {
      await navigator.clipboard.writeText(toText());
      btn.textContent = '已复制';
    } catch (err) {
      btn.textContent = '复制失败';
    }
    win.setTimeout(() => { btn.textContent = '复制这一生'; }, 1600);
  };

  $('#map-panel').onclick = () => { if (life) $('#btn-map').click(); };
  $('#btn-map').onclick = () => {
    if (!life) return;
    $('#map-overlay').classList.remove('hidden');
    $('#map-overlay-svg').innerHTML = renderMap(life);
    overlayKey = life.country + '|' + (life.place || '') + '|' + (life.district || '');
    $('#map-overlay-place').textContent = life.country + ' · ' + (life.place || '—') + ' · ' + life.year + '.' + (life.month || 1);
  };
  $('#btn-map-close').onclick = () => $('#map-overlay').classList.add('hidden');
  $('#map-overlay').onclick = (e            ) => { if (e.target === $('#map-overlay')) $('#map-overlay').classList.add('hidden'); };

  doc.addEventListener('keydown', (e               ) => {
    if (e.code === 'Space' && !$('#game').classList.contains('hidden')) {
      e.preventDefault();
      $('#btn-pause').click();
    }
  });

  /* URL 参数：?seed=&name=&country=&auto=1&speed=8&ff=20 */
  const qs = new URLSearchParams(win.location.search);
  if (qs.get('seed')) ($('#f-seed')                    ).value = qs.get('seed') ;
  if (qs.get('name')) ($('#f-name')                    ).value = qs.get('name') ;
  if (qs.get('country') && (PLAYABLE_COUNTRIES                     ).includes(qs.get('country') )) countrySel.value = qs.get('country') ;
  if (qs.get('gender')) ($('#f-gender')                     ).value = qs.get('gender') ;

  if (qs.get('auto')) {
    startLife();
    if (qs.get('speed')) setSpeed(Number(qs.get('speed')));
    let ff = Math.min(80, Math.max(0, Number(qs.get('ff')) || 0));
    let guard = 0;
    while (ff > 0 && life && life.alive && !life.pending && guard++ < 400) {
      tick(life);
      ff--;
      let inner = 0;
      while (life.pending && life.alive && inner++ < 12) {
        const list = resolveChoices(life.pending, life);
        pick(Math.floor(Math.random() * list.length));
      }
    }
    renderNew();
    renderStats();
    renderHeader();
    if (qs.get('map')) $('#btn-map').click();
  }
}




startApp(document, window);


})();
