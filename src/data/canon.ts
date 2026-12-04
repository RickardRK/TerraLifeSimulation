/* 可执行的 canon 约束：地名/人物/阵营的活跃期。
   这些数据只用于审计和引擎兜底，不替代事件正文。 */
export interface CanonSpan {
  from?: [number, number];
  to?: [number, number];
  fallback?: string;
  note?: string;
}

const key = (y: number, m = 1): number => y * 12 + (m - 1);
export function spanAllows(sp: CanonSpan | undefined, y: number, m = 1): boolean {
  if (!sp) return true;
  if (sp.from && key(y, m) < key(sp.from[0], sp.from[1])) return false;
  if (sp.to && key(y, m) > key(sp.to[0], sp.to[1])) return false;
  return true;
}
export function spanContainsYear(sp: CanonSpan | undefined, y: number): boolean {
  if (!sp) return true;
  return spanAllows(sp, y, 1) || spanAllows(sp, y, 12);
}

/* 地名寿命：到 to 之后 fallback 生效。 */
export const CANON_PLACES: Record<string, CanonSpan> = {
  '切尔诺伯格': { to: [1096, 12], fallback: '新城', note: '1096.12 被毁，1097 起迁新城' },
  '新城': { from: [1097, 1], note: '切尔诺伯格旧城旁的安置城' },
  '泽尔格勒': { from: [1101, 1], to: [1102, 12], fallback: '乡下', note: '1101 起出现，1102 年后废弃' },
  '图里卡姆': { from: [1090, 1], note: '1090 后成为希瓦艾什的贸易港/新城（原文《银心湖列车》“十年前”回推）' },
  '三号站台': { from: [1100, 1], note: '1100 银心湖列车的车站' }
};

/* 人物活跃期：只登记“在正文中出现时通常仍活着”的关键人物。
   追忆/名单/死后清算类文字由审计脚本放行。 */
export const CANON_PEOPLE: Record<string, CanonSpan> = {
  '阿勒黛': { to: [1098, 10], note: '维多利亚战后死亡；1099 起只能被追忆' },
  '爱国者': { to: [1097, 1], note: '切城之战阵亡' },
  '爱布拉娜': { to: [1098, 11], note: '纳斯尔纱守灵夜后离场' },
  '特蕾西娅': { to: [1094, 12], note: '1094.12 之后只应被追忆' },
  '大长老': { to: [1101, 12], note: '1101 雪山降临中去世' },
  '雅儿': { to: [1101, 12], note: '1101 结局揭示身份后告别' },
  '烈夏': { from: [1100, 1], note: '1100 银心湖列车才到谢拉格' },
  '哈洛德': { from: [1100, 1], note: '1100 才随维多利亚访问团到谢拉格' }
};

/* 给定地点/年月，返回应该迁移到的 fallback；不需要迁移返回 null。 */
export function placeFallback(place: string, y: number, m = 1): string | null {
  const sp = CANON_PLACES[place];
  if (!sp || !sp.fallback) return null;
  if (sp.from && key(y, m) < key(sp.from[0], sp.from[1])) return sp.fallback;
  if (sp.to && key(y, m) > key(sp.to[0], sp.to[1])) return sp.fallback;
  return null;
}

export function personAlive(name: string, y: number, m = 1): boolean {
  return spanAllows(CANON_PEOPLE[name], y, m);
}

/* 只有在特定时间之后才成立的剧情短语：防止把 act55side 等后期细节写进早期事件。 */
export const CANON_PHRASES: Array<{ phrase: string; from?: [number, number]; note: string }> = [
  { phrase: '第七集团军的会计', from: [1102, 1], note: 'act55side 的卡德尔身份，不能出现在 1097 军队事件里' },
  { phrase: '一号项目', from: [1100, 12], note: '1100 银心湖列车结尾才暗示高速战舰' },
  { phrase: '高速战舰', from: [1100, 12], note: '1100 前不能公开' },
  { phrase: '耶拉冈德不是神', from: [1101, 12], note: '1101 结局才揭示巨兽真相' }
];
