import { COUNTRIES } from '../core/countries';
import { KJ_ALL_PLACES } from './kjerag';
import { URSUS_DISTRICTS, MOBILE_PLACES, DISTRICTS_DAILY } from './ursus';
export { URSUS_DISTRICTS, MOBILE_PLACES, DISTRICTS_DAILY } from './ursus';
import { VICTORIA_DAILY } from './victoria';
export { VICTORIA_DAILY } from './victoria';
import { getPack } from '../packs/index';


export const DAILY_BABY: string[] = [
  '你扶着墙站起来，走了两步，摔了，没哭。',
  '母亲把你裹在怀里，火塘里的柴噼啪响。',
  '你学会了叫一个称呼，大人们轮流让你再叫一遍。',
  '你把一只木勺敲得叮当响，敲了一整个下午。',
  '你病了几天，退烧的那天，母亲才吃了第一口饭。',
  '窗外有人在吵架，你听不懂，只觉得声音大。'
];

export const DAILY_YOUNG: string[] =  [
  '一起玩的孩子又打了一架，你是围观的那批。',
  '家里今天多了一口吃的，谁也没说是哪来的。',
  '你蹲在墙根看一队源石虫搬家，看了一下午。',
  '大人们压低声音说话，你一靠近他们就不说了。',
  '你在废纸上学会了写自己的名字。',
  '你捡到一枚生锈的硬币，藏在了枕头底下。',
  '隔壁的姐姐教你用草编了一只羽兽，你第二天就拆了。',
  '你第一次看见源石——大人说是"石头里的火"，你看不出火在哪。'
];

export const DAILY_ADULT: string[] =  [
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

export const DAILY_OLD: string[] =  [
  '膝盖比去年更不听使唤了。',
  '年轻人讲的事你已经听不懂，也不打算问。',
  '你把旧东西翻出来看了一遍，又收回去。',
  '你开始记不清上个月做过什么。',
  '你在门口坐了一下午，什么也没等。',
  '医生说少喝点酒，你说好，然后没做到。'
];

export const DAILY_WORLD: string[] =  [
  '听说北边又起了天灾，路上多了一批逃难的人。',
  '一支车队从这儿过，发了几张传单，没人当真。',
  '又有一支勘探队没回来，报纸只登了一小块。',
  '有传闻说某位大人物死了，第二天又说没死。',
  '今年收成不好，官仓放了一回粮，排了三天队。'
];

export const WANDERERS: string[] =  ['菲林','鲁珀','佩洛','沃尔珀','卡特斯','札拉克','萨卡兹','黎博利','丰蹄','斐迪亚'];


/* 按聚落分的日常句：城里、镇上、荒地各说各的 */
export const SETTLEMENT_DAILY: Record<string, string[]> = {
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

export const WORLD_EGGS                                           = [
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

export const SEASONS = ['春', '夏', '秋', '冬'];

/* 乌萨斯境内的移动城市：会自己挪开，天灾撞上的概率低得多 */
/* 季节专属日常句：按气候分，寒带才写雪 */
export const SEASON_DAILY_COLD                           = {
  0: ['开春了，路边的雪化成一摊一摊的黑水。', '种子涨价了，说是去年的收成不好。'],
  1: ['夏天短，人们把能做的事都挤在这几个月。', '午后的雷雨来得快，去得也快。'],
  2: ['入秋，粮价开始动了，买的人都在观望。', '风里已经有凉意，晚上要盖两层。'],
  3: ['冬天从北边压下来，天黑得越来越早。', '炉子烧了一整夜，早上的水缸还是结了一层。', '冬天很长，你把脸贴在窗上，看霜花一点点化开。']
};

export const SEASON_DAILY_WARM                           = {
  0: ['春天来得早，街上的花先开了。', '雨季还没到，天干得人嘴唇裂。'],
  1: ['夏天很闷，午后的石墙晒得发烫。', '晚风从海上过来，带着咸味。'],
  2: ['秋天是最好的季节，不冷也不热。', '果子熟了，集市上多了好几摊。'],
  3: ['冬天不太冷，只是雨多。', '早晚要加件外套，中午又用不上。']
};

export const SEASON_DAILY_HOT                           = {
  0: ['春天短得像没有，风里已经有热意。', '沙尘落了三天，窗台上积了一层。'],
  1: ['正午没人出门，街上空得像个空城。', '井水打上来是温的。', '日头毒得能把水囊晒裂。'],
  2: ['晚上终于凉快下来，人们把铺盖搬到屋顶。', '风开始转向，商人说该准备过冬了。'],
  3: ['冬天夜里冷得厉害，白天又晒。', '柴比粮贵，水比柴贵。']
};

export const SEASON_DAILY_TEMPERATE = {
  0: ['春天来得不稳，昨天还冷，今天就能穿单衣。', '雨下了两天，路边的泥还没干。'],
  1: ['夏天不算长，午后闷一阵，晚上就凉了。', '树荫下坐满了人，谁也不想动。'],
  2: ['秋天短，风一凉，叶子就落得很快。', '集市上开始卖过冬的东西。'],
  3: ['冬天不太下雪，冷是湿的，往骨头里钻。', '路上结了一层薄冰，走快了要滑。']
};

export const SEASON_DAILY                                           = {
  cold: SEASON_DAILY_COLD,
  temperate: SEASON_DAILY_TEMPERATE,
  warm: SEASON_DAILY_WARM,
  ocean: SEASON_DAILY_WARM,
  hot: SEASON_DAILY_HOT
};


/* 某个国家在某一年还存在哪些地方。country 可省略（兼容旧的 placesAt(year) 调用，默认乌萨斯）。 */
export function migrationPlacesAt(country: string, year: number): string[] {
  const pack = getPack(country);
  if (pack?.geography?.migrationPlaces) return pack.geography.migrationPlaces();
  return placesAt(country, year);
}

export function placesAt(countryOrYear                 , maybeYear         )           {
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

export const TAG_DAILY                           = {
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

