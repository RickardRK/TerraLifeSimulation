/* 跨国职业流动性底表：Phase A 只建模，不改迁移行为。 */

export type MobilityKind = 'portable' | 'licensed' | 'special' | 'study';

export interface CareerMobilityDef {
  kind: MobilityKind;
  /** 允许合法国别转移的最低 tier；未设置则不可转移 */
  transferAtTier?: number;
  /** 可否作为临时 travel 身份出国 */
  travel?: boolean;
  /** 可否作为外派 assignment */
  assignment?: boolean;
}

const SPECIAL = ['整合运动', '图林追随者', '起义矿工', '内卫', '自救军', '深池', '希尔达追随者', '王庭军', '无胄盟'];

const LICENSED = ['文官', '议员', '学者', '医者', '公司职员', '军人', '骑士', '发言人'];
const PORTABLE = ['工人', '矿工', '农人', '渔民', '工匠', '猎人', '牧民', '流民', '信使', '拾荒', '匪徒', '佣兵', '修士', '乐师', '研究员', '术师', '天师', '萨满', '公证人', '铳骑', '浪人', '藩士', '镖师', '游击队员', '王庭侍从', '拓荒者', '沙民', '清道夫', '竞技经纪', '深潜员', '水手', '深海猎人', '干员', '记者'];

const defs: Record<string, CareerMobilityDef> = {};

for (const id of SPECIAL) defs[id] = { kind: 'special' };
for (const id of PORTABLE) defs[id] = { kind: 'portable' };
for (const id of LICENSED) defs[id] = { kind: 'licensed', travel: true };
defs['学生'] = { kind: 'study', travel: true };
defs['商人'] = { kind: 'licensed', transferAtTier: 3, travel: true };
defs['学者'] = { kind: 'licensed', transferAtTier: 3, travel: true };
defs['文官'] = { kind: 'licensed', travel: true, assignment: false };
defs['议员'] = { kind: 'licensed', travel: true, assignment: false };
defs['军人'] = { kind: 'licensed', travel: true, assignment: true };
defs['骑士'] = { kind: 'licensed', travel: true, assignment: true };
defs['公司职员'] = { kind: 'licensed', travel: true, assignment: false };
defs['卫士'] = { kind: 'licensed', travel: false, assignment: false };

export const CAREER_MOBILITY: Record<string, CareerMobilityDef> = defs;

export function mobilityOf(id: string): CareerMobilityDef {
  return CAREER_MOBILITY[id] || { kind: 'portable' };
}

export function isWhiteCollar(id: string): boolean {
  return mobilityOf(id).kind === 'licensed';
}
