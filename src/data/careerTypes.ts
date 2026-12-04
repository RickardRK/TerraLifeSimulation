import type { CareerType } from '../types';

/* 三大类：战斗、经营、政治。用于事件归属与成长权重，
   也是后面「成年后选职业 → 进事件链 → 出大事件」的地基。 */
export const CAREER_TYPE: Record<string, CareerType> = {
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

export function careerTypeOf(id: string): CareerType {
  return CAREER_TYPE[id] || 'other';
}
