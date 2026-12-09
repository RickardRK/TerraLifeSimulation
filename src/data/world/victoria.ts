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
    note: '把萨卡兹请进伦蒂尼姆的那位；1094 年斯塔福德叛乱中与斯塔福德公爵同亡。',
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

/* 维多利亚政体：王廷时期 → 1098 战争 → 1099 后新议会。 */
export type VictoriaEra = 'crown' | 'interregnum' | 'war' | 'republic';

export function victoriaEra(s: { year: number }): VictoriaEra {
  if (s.year < 1072) return 'crown';
  if (s.year < 1098) return 'interregnum';
  if (s.year === 1098) return 'war';
  return 'republic';
}

export function victoriaAuthority(s: { year: number }): string {
  const era = victoriaEra(s);
  return era === 'crown' ? '王廷' : era === 'interregnum' ? '王位空悬的议会' : era === 'war' ? '临时政府' : '议会';
}

/* 未指明归属的乡野与无名地点：维多利亚的底色 */
export const VICTORIA_RETREAT_PLACE = '温德米尔·乡下';
export const VICTORIA_COMMON = {
  rural: '乡下',
  village: '无名村庄',
  town: '无名小镇',
  mobile: '某座移动城市'
};

export interface VictoriaRegion {
  name: string;
  kind: 'capital' | 'duchy' | 'city' | 'common';
  duchy?: string;
  namedPlaces: string[];
  prefixed: boolean;
  places: string[];
}

const VICTORIA_CITY_REGIONS: VictoriaRegion[] = [
  { name: '卡拉顿', kind: 'city', namedPlaces: ['卡拉顿'], prefixed: false, places: ['卡拉顿'] },
  { name: '小丘郡', kind: 'city', namedPlaces: ['小丘郡'], prefixed: false, places: ['小丘郡'] },
  { name: '纳斯尔纱', kind: 'city', namedPlaces: ['纳斯尔纱'], prefixed: false, places: ['纳斯尔纱'] }
];

function duchyRegion(d: Duchy): VictoriaRegion {
  const named = d.name === '开斯特' ? ['港口城'] : [];
  const prefixed = ['某座移动城市', '无名小镇', '乡下', '无名村庄'].map(x => d.name + '·' + x);
  return {
    name: d.name, kind: 'duchy', duchy: d.name, namedPlaces: named, prefixed: true,
    places: [...named, ...prefixed]
  };
}

export const VICTORIA_REGIONS: VictoriaRegion[] = [
  { name: '伦蒂尼姆', kind: 'capital', namedPlaces: ['伦蒂尼姆'], prefixed: false, places: ['伦蒂尼姆'] },
  ...VICTORIA_DUCHIES.map(duchyRegion),
  ...VICTORIA_CITY_REGIONS
];

export const VICTORIA_ALL_PLACES = [...new Set(VICTORIA_REGIONS.flatMap(r => r.places))];
export const VICTORIA_REGION_NAMES = VICTORIA_REGIONS.map(r => r.name);
export const VICTORIA_NAMED_CITIES = [...new Set(VICTORIA_REGIONS.filter(r => r.kind === 'capital' || r.kind === 'city').flatMap(r => r.namedPlaces))];
export const VICTORIA_DUCHY_PREFIXES = VICTORIA_DUCHIES.map(d => d.name);
export const VICTORIA_DUCHY_PLACES = VICTORIA_REGIONS.filter(r => r.kind === 'duchy').flatMap(r => r.places);
export const VICTORIA_PLACE_REGION: Record<string, string> = Object.fromEntries(
  VICTORIA_REGIONS.flatMap(r => r.places.map(place => [place, r.name] as [string, string]))
);

/** 出生地：具名城市 + 公爵领前缀聚落。 */
export const VICTORIA_PLACES: string[] = [
  ...VICTORIA_NAMED_CITIES.flatMap(x => [x, x]),
  ...VICTORIA_REGIONS.filter(r => r.kind === 'duchy').flatMap(r => r.places)
];

/** 返回地点所属区域；带前缀的旧地点也能识别。 */
export function regionOf(place: string): string {
  const mapped = VICTORIA_PLACE_REGION[place];
  if (mapped) return mapped;
  const i = place.indexOf('·');
  if (i !== -1) return place.slice(0, i);
  return place;
}

export const VICTORIA_DAILY: Record<string, string[]> = Object.fromEntries(
  VICTORIA_DUCHIES.map(d => [d.name, d.daily])
);

