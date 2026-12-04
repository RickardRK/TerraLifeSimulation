/* 三国示意地图：坐标是从大地巡旅世界图估出的“关系位置”，不是精确国界。
   地图只用于 UI 观测，不参与规则判定；place 字符串仍是唯一状态。 */
export interface MapNode {
  id: string;
  country: string;
  x: number;
  y: number;
  major?: boolean;
  /** 只用于当前标记的落点，不在常规图面上显示 */
  hidden?: boolean;
  label?: string;
  labelDx?: number;
  labelDy?: number;
  labelAnchorEnd?: boolean;
  /** 新建：此前不画 */
  fromYear?: number;
  /** 毁灭/废弃：此后画废墟 */
  ruinAfter?: number;
  /** 灰色不可达装饰点 */
  ghost?: boolean;
}

export interface MapEdge {
  a: string;
  b: string;
  kind?: 'road' | 'rail' | 'route';
}

export const MAP_NODES: MapNode[] = [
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

export const MAP_EDGES: MapEdge[] = [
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

export const MAP_TERRITORIES = [
  { country: '乌萨斯', path: 'M540 250 L560 170 L620 110 L700 70 L800 55 L880 80 L900 150 L890 230 L850 300 L780 335 L700 335 L615 310 Z' },
  { country: '维多利亚', path: 'M468 442 L510 400 L575 388 L638 415 L676 456 L682 516 L638 556 L556 580 L496 555 L464 505 Z' },
  { country: '谢拉格', path: 'M335 300 L340 250 L370 210 L420 190 L470 205 L495 250 L490 300 L460 345 L410 365 L360 350 Z' }
];

/* 按世界图描出的三国简化外轮廓；只作示意，不追求精确国界。 */
export const MAP_OUTLINES = [
  { country: '乌萨斯', path: 'M420 120 L430 80 L500 60 L600 45 L720 40 L820 45 L885 70 L900 140 L885 205 L845 245 L780 275 L700 285 L620 275 L560 190 L530 140 L500 110 L460 100 Z' },
  { country: '维多利亚', path: 'M450 455 L480 415 L535 392 L600 388 L650 405 L682 440 L695 490 L685 540 L655 580 L610 605 L555 615 L505 595 L470 560 L452 515 Z' },
  { country: '谢拉格', path: 'M330 300 L340 245 L370 205 L420 185 L470 200 L495 245 L492 300 L470 345 L430 365 L380 355 L345 330 Z' }
];

export const MAP_DECOR: { id: string; country: string; x: number; y: number }[] = [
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

export interface MapDuchy { name: string; cx: number; cy: number; path: string; r: number; }
export const MAP_DUCHIES: MapDuchy[] = [
  { name: '温德米尔', cx: 603.7, cy: 406.0, path: '', r: 34 },
  { name: '威灵顿', cx: 473.8, cy: 451.0, path: '', r: 30 },
  { name: '开斯特', cx: 629.7, cy: 451.0, path: '', r: 32 },
  { name: '高多汀', cx: 603.7, cy: 496.0, path: '', r: 24 },
  { name: '卡文迪许', cx: 499.8, cy: 496.0, path: '', r: 28 },
  { name: '坎伯兰', cx: 551.8, cy: 496.0, path: '', r: 20 },
  { name: '斯塔福德', cx: 655.7, cy: 496.0, path: '', r: 23 }
];

export function findDuchyForPlace(place: string, district?: string): MapDuchy | undefined {
  const text = String(place || '') + '|' + String(district || '');
  return MAP_DUCHIES.find(d => text.includes(d.name + '·') || text.startsWith(d.name + '|') || text.includes('|' + d.name));
}

/* 国家范围直接由下面的字符网格控制，改这里就能挪六边形区块。
 * U = 乌萨斯，V = 维多利亚，K = 谢拉格，. = 空地。
 * 13 行 × 18 列；行 r 的格心 y = 46 + r * 45；列 c 的格心 x = 240 + c * 51.96（奇数行再右移半格）。
 * 改完运行 node build.mjs 即可看到地图变化；也可以让六个框编辑器导出。
 */
export const MAP_HEX_MASK = [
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

export const HEX_R = 30;
export const HEX_W = Math.sqrt(3) * HEX_R;
export const HEX_H = 1.5 * HEX_R;
export const HEX_X0 = 240;
export const HEX_Y0 = 46;

export interface MapHex { country: string; x: number; y: number; q: number; r: number; }

const MASK_COUNTRY: Record<string, string> = { U: '乌萨斯', V: '维多利亚', K: '谢拉格' };

export const MAP_HEX_CELLS: MapHex[] = (() => {
  const out: MapHex[] = [];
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

export const MAP_LABELS = [
  { name: '萨米', x: 380, y: 62 },
  { name: '卡西米尔', x: 540, y: 104 },
  { name: '哥伦比亚', x: 226, y: 250 },
  { name: '莱塔尼亚', x: 690, y: 330 },
  { name: '乌萨斯', x: 860, y: 78 },
  { name: '炎', x: 1150, y: 300 },
  { name: '谢拉格', x: 388, y: 131 },
  { name: '维多利亚', x: 566, y: 605 },
  { name: '拉特兰', x: 750, y: 398 },
  { name: '玻利瓦尔', x: 198, y: 470 }
];

export const MAP_COUNTRY_CENTERS: Record<string, { x: number; y: number }> = {
  谢拉格: { x: 395.9, y: 226.0 },
  维多利亚: { x: 577.7, y: 451.0 },
  乌萨斯: { x: 889.5, y: 181.0 }
};

/* 有些通用地点不在图面上单独画点，但当前标记仍应落在合理位置。 */
export const MAP_ALIASES: Record<string, { id: string; country: string; x: number; y: number }> = {
  '乌萨斯:乡下': { id: '乡下', country: '乌萨斯', x: 759.6, y: 316.0 },
  '乌萨斯:无名村庄': { id: '无名村庄', country: '乌萨斯', x: 759.6, y: 316.0 },
  '乌萨斯:无名小镇': { id: '无名小镇', country: '乌萨斯', x: 759.6, y: 316.0 },
  '乌萨斯:某座移动城市': { id: '某座移动城市', country: '乌萨斯', x: 759.6, y: 316.0 },
  '维多利亚:乡下': { id: '乡下', country: '维多利亚', x: 499.8, y: 496.0 },
  '维多利亚:无名村庄': { id: '无名村庄', country: '维多利亚', x: 499.8, y: 496.0 },
  '维多利亚:无名小镇': { id: '无名小镇', country: '维多利亚', x: 577.7, y: 541.0 },
  '维多利亚:某座移动城市': { id: '某座移动城市', country: '维多利亚', x: 577.7, y: 541.0 }
};

export function findMapNode(place: string, district?: string, country?: string): MapNode | undefined {
  if (!place) return undefined;
  if (country && MAP_ALIASES[country + ':' + place]) return MAP_ALIASES[country + ':' + place];
  return MAP_NODES.find(n => n.id === place && (!country || n.country === country))
    || MAP_NODES.find(n => n.id === district && (!country || n.country === country))
    || undefined;
}

export function mapNodeLabel(n: MapNode): string {
  return n.label || n.id;
}
