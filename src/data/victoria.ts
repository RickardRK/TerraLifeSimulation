/* 维多利亚的公爵领：原文能查到的七位公爵 + 未指明的乡野。
   资料不足的只用一句话概括，不编细节；原文里的八个大公爵另有法夫、诺曼底等，未展开。 */
export interface Duchy {
  id: string;
  name: string;
  seat: string;
  /** 经济：trade 港埠贸易 / industry 工业 / military 军镇 / court 宫廷 / farm 农业 */
  economy: 'trade' | 'industry' | 'military' | 'court' | 'farm';
  /** 原文依据的简述 */
  note: string;
  daily: string[];
}

export const VICTORIA_DUCHIES: Duchy[] = [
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
export const VICTORIA_COMMON = {
  rural: '乡下',
  village: '无名村庄',
  town: '无名小镇',
  mobile: '某座移动城市'
};

/** 出生地权重：公爵领 70%，乡野与无名地 30% */
export const VICTORIA_PLACES: string[] = [
  /* 公爵领内的无名聚落：显示成「温德米尔·某座移动城市」 */
  ...VICTORIA_DUCHIES.flatMap(d => [d.name + '·' + VICTORIA_COMMON.mobile, d.name + '·' + VICTORIA_COMMON.town]),
  VICTORIA_COMMON.rural, VICTORIA_COMMON.village, VICTORIA_COMMON.town, VICTORIA_COMMON.mobile,
  '小丘郡', '小丘郡', '小丘郡', '伦蒂尼姆', '伦蒂尼姆', '伦蒂尼姆', '卡拉顿', '卡拉顿'
];

/** 「温德米尔·某座移动城市」→「温德米尔」；没有分隔符就原样返回 */
export function regionOf(place: string): string {
  const i = place.indexOf('·');
  return i === -1 ? place : place.slice(0, i);
}

export const VICTORIA_DAILY: Record<string, string[]> = Object.fromEntries(
  VICTORIA_DUCHIES.map(d => [d.name, d.daily])
);

