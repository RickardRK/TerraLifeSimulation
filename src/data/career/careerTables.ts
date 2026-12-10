import type { StatKey, CareerType } from '../../types';
import { VICTORIA_NAMED_CITIES, VICTORIA_DUCHY_PLACES } from '../world/victoria';
import { URSUS_REGIONS } from '../world/ursus';
import { KJ_REGIONS } from '../world/kjerag';
const U_REG = Object.fromEntries(URSUS_REGIONS.map(r => [r.name, r.places]));
const K_REG = Object.fromEntries(KJ_REGIONS.map(r => [r.name, r.places]));
const uPlaces = (...names: string[]) => names.flatMap(n => U_REG[n] || []);
const kPlaces = (...names: string[]) => names.flatMap(n => K_REG[n] || []);

/* 本地化职业表：每个国家的基础职业、本地叫法、四级晋升名、待遇与入门闸门。
   属性是闸门（达不到进不去 / 升不上去），收入按等级发。 */
export interface LocalCareer {
  id: string;                 // 对应 CAREERS 的键
  local: string;              // 本地叫法
  stages: [string, string, string, string];
  pay: [number, number, number, number];
  stat: StatKey;              // 主属性
  type: CareerType;
  gate: { stat: StatKey; min: number };   // 入门闸门
  /** 只招这一阶层（不给就是不限） */
  estate?: string;
  /** 只在这些地方招人（不给就是不限） */
  places?: string[];
  note: string;
}

/* 职业合法地点统一表：careerTables.places 与职业事件共用这一份。 */
export const CAREER_PLACES: Record<string, Record<string, string[]>> = {
  "乌萨斯": {
    "军人": uPlaces('圣骏堡','切尔诺伯格','新城','泽尔格勒','布列斯克','乌卡边境','乡野'),
    "矿工": uPlaces('远北矿区','乡野'),
    "农人": uPlaces('乡野'),
    "工人": uPlaces('圣骏堡','切尔诺伯格','新城','泽尔格勒','布列斯克','乡野'),
    "文官": uPlaces('圣骏堡','切尔诺伯格','新城','泽尔格勒','乡野'),
    "商人": uPlaces('圣骏堡','切尔诺伯格','新城','布列斯克','乡野'),
    "学者": uPlaces('圣骏堡','切尔诺伯格','新城','乡野'),
    "学生": uPlaces('圣骏堡','切尔诺伯格')
  },
  "维多利亚": {
    "工人": [...VICTORIA_NAMED_CITIES, ...VICTORIA_DUCHY_PLACES],
    "农人": ['小丘郡', ...VICTORIA_DUCHY_PLACES.filter(p => p.endsWith('·乡下') || p.endsWith('·无名村庄'))],
    "学者": [...VICTORIA_NAMED_CITIES],
    "商人": [...VICTORIA_NAMED_CITIES],
    "军人": [...VICTORIA_NAMED_CITIES, ...VICTORIA_DUCHY_PLACES],
    "议员": ['伦蒂尼姆','港口城','小丘郡'],
    "学生": ['伦蒂尼姆','港口城']
  },
  "谢拉格": {
    "牧民": kPlaces('佩尔罗契领地','山区'),
    "猎人": kPlaces('山区','佩尔罗契领地'),
    "工人": kPlaces('图里卡姆','希瓦艾什领地','布朗陶领地'),
    "商人": kPlaces('图里卡姆','布朗陶领地','希瓦艾什领地'),
    "修士": kPlaces('佩尔罗契领地'),
    "卫士": kPlaces('佩尔罗契领地','图里卡姆','山区'),
    "公司职员": kPlaces('图里卡姆','希瓦艾什领地')
  },
  "卡西米尔": {
    "骑士": ['卡瓦莱利亚基','茨沃涅克'],
    "军人": ['卡瓦莱利亚基'],
    "公司职员": ['卡瓦莱利亚基','茨沃涅克'],
    "竞技经纪": ['卡瓦莱利亚基','茨沃涅克'],
    "商人": ['卡瓦莱利亚基','茨沃涅克','滴水村'],
    "农人": ['滴水村','乡下','无名村庄'],
    "发言人": ['卡瓦莱利亚基','茨沃涅克'],
    "记者": ['卡瓦莱利亚基','茨沃涅克']
  }
};

export const LOCAL_CAREERS: Record<string, LocalCareer[]> = {
  '乌萨斯': [
    { id: '军人', local: '军中序列', stages: ['新兵', '列兵', '军士', '军士长'], pay: [2, 3, 5, 8], stat: 'vit', type: 'combat',
      gate: { stat: 'vit', min: 45 }, places: CAREER_PLACES['乌萨斯']['军人'], note: '帝国养着太多兵，进得去，往上走要命。' },
    { id: '矿工', local: '矿上', stages: ['矿工', '带班', '工段长', '矿场管事'], pay: [1, 2, 3, 5], stat: 'vit', type: 'trade',
      gate: { stat: 'vit', min: 40 }, places: CAREER_PLACES['乌萨斯']['矿工'], note: '远北的矿吃人，也养人。' },
    { id: '农人', local: '村社', stages: ['佃农', '自耕农', '村社头人', '地主'], pay: [1, 1, 2, 4], stat: 'will', type: 'trade',
      gate: { stat: 'will', min: 35 }, places: CAREER_PLACES['乌萨斯']['农人'], note: '地不是你的，收成有一半也不是。' },
    { id: '工人', local: '厂里', stages: ['临时工', '工人', '技工', '车间主管'], pay: [1, 2, 3, 5], stat: 'vit', type: 'trade',
      gate: { stat: 'vit', min: 35 }, places: CAREER_PLACES['乌萨斯']['工人'], note: '圣骏堡的厂子按钟点算人。' },
    { id: '文官', local: '官署', stages: ['文书', '书记官', '主事', '司官'], pay: [2, 3, 5, 8], stat: 'know', type: 'politics',
      gate: { stat: 'fame', min: 4 }, places: CAREER_PLACES['乌萨斯']['文官'], note: '不靠血统，靠有人替你说话。' },
    { id: '商人', local: '铺子', stages: ['挑担的', '坐商', '行商', '大商'], pay: [1, 3, 5, 8], stat: 'fame', type: 'trade',
      estate: '贵族', gate: { stat: 'wealth', min: 1 }, places: CAREER_PLACES['乌萨斯']['商人'],
      note: '军需、粮行、皮货。在乌萨斯，铺子得挂在某个贵族的名字底下才开得下去。' },
    { id: '学者', local: '学院', stages: ['旁听生', '助教', '讲师', '教授'], pay: [1, 2, 4, 7], stat: 'know', type: 'trade',
      gate: { stat: 'know', min: 50 }, places: CAREER_PLACES['乌萨斯']['学者'], note: '讲台、讲义和一份不能问来源的目录。' },
    { id: '学生', local: '学校', stages: ['旁听生', '学生', '学生', '学生'], pay: [0, 0, 0, 0], stat: 'know', type: 'politics',
      gate: { stat: 'know', min: 0 }, places: CAREER_PLACES['乌萨斯']['学生'], note: '在校身份；三年课业，不靠晋升。' }
  ],

  '维多利亚': [
    { id: '工人', local: '厂里', stages: ['学徒', '工人', '技工', '工会干事'], pay: [1, 2, 3, 5], stat: 'vit', type: 'trade',
      gate: { stat: 'vit', min: 35 }, places: CAREER_PLACES['维多利亚']['工人'], note: '伦蒂尼姆的厂子会选代表，也会记名字。' },
    { id: '农人', local: '村社', stages: ['佃农', '自耕农', '村社头人', '地主'], pay: [1, 1, 2, 4], stat: 'will', type: 'trade',
      gate: { stat: 'will', min: 35 }, places: CAREER_PLACES['维多利亚']['农人'], note: '小丘郡的田，一半种粮，一半种给城里人看。' },
    { id: '学者', local: '学院', stages: ['旁听生', '助教', '讲师', '学会会员'], pay: [1, 3, 5, 8], stat: 'know', type: 'trade',
      gate: { stat: 'know', min: 50 }, places: CAREER_PLACES['维多利亚']['学者'], note: '学院的门开着，台阶上全是背书的人。' },
    { id: '商人', local: '商行', stages: ['伙计', '商人', '进出口商', '董事'], pay: [1, 3, 6, 10], stat: 'fame', type: 'trade',
      gate: { stat: 'wealth', min: 2 }, places: CAREER_PLACES['维多利亚']['商人'], note: '港口与铁路，两头都有人收钱。' },
    { id: '军人', local: '军中', stages: ['列兵', '中士', '上士', '军士长'], pay: [1, 2, 4, 7], stat: 'vit', type: 'combat',
      gate: { stat: 'vit', min: 45 }, places: CAREER_PLACES['维多利亚']['军人'], note: '大公们的兵，打谁要看谁出钱。' },
    { id: '议员', local: '议会', stages: ['候补议员', '议员', '资深议员', '大臣'], pay: [2, 4, 7, 12], stat: 'fame', type: 'politics',
      gate: { stat: 'fame', min: 4 }, places: CAREER_PLACES['维多利亚']['议员'], note: '议会里说话要有人听，先得有人认得你。' },
    { id: '学生', local: '学校', stages: ['旁听生', '学生', '学生', '学生'], pay: [0, 0, 0, 0], stat: 'know', type: 'politics',
      gate: { stat: 'know', min: 0 }, places: ['伦蒂尼姆'], note: '在校身份；三年课业，不靠晋升。' }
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
    { id:'牧民', local:'牧群', stages:['牧工','牧民','牧长','牧场主'], pay:[1,1,2,4], stat:'will', type:'trade',
      gate:{stat:'will',min:30}, places:CAREER_PLACES['谢拉格']['牧民'], note:'牧兽比人更认得山路。' },
    { id:'猎人', local:'猎队', stages:['猎户下手','猎人','老猎人','猎队长'], pay:[1,2,3,5], stat:'fars', type:'trade',
      gate:{stat:'fars',min:35}, places:CAREER_PLACES['谢拉格']['猎人'], note:'圣猎是仪式，也是真的会死人。' },
    { id:'工人', local:'铁路上', stages:['临时工','铁路工','技工','工段长'], pay:[1,2,3,5], stat:'vit', type:'trade',
      gate:{stat:'vit',min:35}, places:CAREER_PLACES['谢拉格']['工人'], note:'铁路把谢拉格从雪山里拖出来。' },
    { id:'商人', local:'商队', stages:['驮兽帮工','行商','商人','商队主'], pay:[1,3,5,8], stat:'know', type:'trade',
      gate:{stat:'wealth',min:1}, places:CAREER_PLACES['谢拉格']['商人'], note:'驮兽、盐、铁器，还有游客买的东西。' },
    { id:'修士', local:'蔓珠院', stages:['杂役','修士','执事','经师'], pay:[1,1,2,4], stat:'will', type:'trade',
      gate:{stat:'will',min:35}, places:CAREER_PLACES['谢拉格']['修士'], note:'经书里的答案，和雪山上的不一样。' },
    { id:'卫士', local:'领民战士', stages:['民兵','卫士','卫队长','山门守将'], pay:[1,2,3,5], stat:'vit', type:'combat',
      gate:{stat:'vit',min:40}, places:CAREER_PLACES['谢拉格']['卫士'], note:'三族的兵，守的是各自的门。' },
    { id:'公司职员', local:'喀兰贸易', stages:['文员','职员','部门主管','经理'], pay:[2,4,6,9], stat:'know', type:'trade',
      gate:{stat:'know',min:40}, places:CAREER_PLACES['谢拉格']['公司职员'], note:'账本、车皮、矿石，和一份不能问的合同。' }
  ],

  '卡西米尔': [
    { id:'骑士', local:'竞技骑士', stages:['侍从','竞技骑士','大骑士','封号骑士'], pay:[1,3,5,8], stat:'vit', type:'combat',
      gate:{stat:'vit',min:45}, places:['卡瓦莱利亚基','茨沃涅克'], note:'竞技场上的骑士。掌声、赞助和骨折，一样多；冠军要真赢下来才算。' },
    { id:'军人', local:'征战骑士', stages:['侍从','征战骑士','骑士团长','银枪天马'], pay:[2,4,7,10], stat:'will', type:'combat',
      gate:{stat:'vit',min:45}, places:['卡瓦莱利亚基'], note:'监正会的军队。边境、入城、调令，都是这一行的事。' },
    { id:'公司职员', local:'公司', stages:['文员','职员','部门主管','经理'], pay:[2,4,6,9], stat:'know', type:'trade',
      gate:{stat:'know',min:40}, places:['卡瓦莱利亚基','茨沃涅克'], note:'合同、预算、赞助和一场接一场的会。钱不流汗，签字的人流血。' },
    { id:'竞技经纪', local:'经纪行', stages:['跑腿','经纪人','大经纪人','合伙人'], pay:[1,3,5,8], stat:'know', type:'trade',
      gate:{stat:'fame',min:4}, places:['卡瓦莱利亚基','茨沃涅克'], note:'你签的不是骑士，是他还能打几年。' },
    { id:'商人', local:'商会', stages:['伙计','坐商','行商','大商'], pay:[1,3,5,8], stat:'fame', type:'trade',
      gate:{stat:'fame',min:3}, places:['卡瓦莱利亚基','茨沃涅克','滴水村'], note:'货、账、人情。骑士领的生意不只在场内。' },
    { id:'农人', local:'田庄', stages:['佃农','农户','田庄管事','农场主'], pay:[1,1,2,4], stat:'will', type:'trade',
      gate:{stat:'will',min:30}, places:['滴水村','乡下','无名村庄'], note:'骑士领的边缘。地不多，税不少，粮价看天。' },
    { id:'发言人', local:'商业联合会', stages:['发言人','商业联合会发言人','联合会常务董事','联合会主席'], pay:[3,6,10,14], stat:'fame', type:'politics',
      gate:{stat:'fame',min:4}, places:['卡瓦莱利亚基','茨沃涅克'], note:'公司让你说什么，你就说什么。说得够好，公司就让你说更多。' },
    { id:'记者', local:'报社', stages:['报童','见习记者','记者','主编'], pay:[1,2,4,7], stat:'know', type:'trade',
      gate:{stat:'know',min:30}, places:['卡瓦莱利亚基','茨沃涅克'], note:'头条比骑士更快决定谁上场。广告主比读者更快决定头条。' }
  ]
};

export function careerPlaces(country: string, career: string): string[] {
  return CAREER_PLACES[country]?.[career] || [];
}

export function localCareer(country: string, id: string): LocalCareer | undefined {
  const list = LOCAL_CAREERS[country];
  if (!list) return undefined;
  return list.find(c => c.id === id);
}
