import type { StatKey, CareerType } from '../types';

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

export const LOCAL_CAREERS: Record<string, LocalCareer[]> = {
  '乌萨斯': [
    { id: '军人', local: '军中序列', stages: ['新兵', '列兵', '军士', '军士长'], pay: [2, 3, 5, 8], stat: 'vit', type: 'combat',
      gate: { stat: 'vit', min: 45 }, note: '帝国养着太多兵，进得去，往上走要命。' },
    { id: '矿工', local: '矿上', stages: ['矿工', '带班', '工段长', '矿场管事'], pay: [1, 2, 3, 5], stat: 'vit', type: 'trade',
      gate: { stat: 'vit', min: 40 }, places: ['远北矿区', '乡下', '新城', '无名村庄', '无名小镇'], note: '远北的矿吃人，也养人。' },
    { id: '农人', local: '村社', stages: ['佃农', '自耕农', '村社头人', '地主'], pay: [1, 1, 2, 4], stat: 'will', type: 'trade',
      gate: { stat: 'will', min: 35 }, places: ['乡下', '无名村庄'], note: '地不是你的，收成有一半也不是。' },
    { id: '工人', local: '厂里', stages: ['临时工', '工人', '技工', '车间主管'], pay: [1, 2, 3, 5], stat: 'vit', type: 'trade',
      gate: { stat: 'vit', min: 35 }, places: ['圣骏堡', '切尔诺伯格', '新城', '泽尔格勒', '布列斯克', '乌卡边境', '无名小镇', '某座移动城市'], note: '圣骏堡的厂子按钟点算人。' },
    { id: '文官', local: '官署', stages: ['文书', '书记官', '主事', '司官'], pay: [2, 3, 5, 8], stat: 'know', type: 'politics',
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
    { id: '军人', local: '军中', stages: ['列兵', '中士', '上士', '军士长'], pay: [1, 2, 4, 7], stat: 'vit', type: 'combat',
      gate: { stat: 'vit', min: 45 }, places: ['温德米尔', '威灵顿', '斯塔福德', '高多汀', '乡下'], note: '大公们的兵，打谁要看谁出钱。' },
    { id: '议员', local: '议会', stages: ['候补议员', '议员', '资深议员', '大臣'], pay: [2, 4, 7, 12], stat: 'fame', type: 'politics',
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
    { id:'牧民', local:'牧群', stages:['牧工','牧民','牧长','牧场主'], pay:[1,1,2,4], stat:'will', type:'trade',
      gate:{stat:'will',min:30}, places:['乡下','谷地','矿区','银心湖','弗根山','无名村庄','无名小镇'], note:'牧兽比人更认得山路。' },
    { id:'猎人', local:'猎队', stages:['猎户下手','猎人','老猎人','猎队长'], pay:[1,2,3,5], stat:'fars', type:'trade',
      gate:{stat:'fars',min:35}, places:['弗根山','圣山','布朗陶林地','乡下','无名村庄'], note:'圣猎是仪式，也是真的会死人。' },
    { id:'工人', local:'铁路上', stages:['临时工','铁路工','技工','工段长'], pay:[1,2,3,5], stat:'vit', type:'trade',
      gate:{stat:'vit',min:35}, places:['图里卡姆','三号站台','矿区','谷地','科林斯镇'], note:'铁路把谢拉格从雪山里拖出来。' },
    { id:'商人', local:'商队', stages:['驮兽帮工','行商','商人','商队主'], pay:[1,3,5,8], stat:'know', type:'trade',
      gate:{stat:'wealth',min:1}, places:['图里卡姆','三号站台','银心湖','乡下','无名小镇'], note:'驮兽、盐、铁器，还有游客买的东西。' },
    { id:'修士', local:'蔓珠院', stages:['杂役','修士','执事','经师'], pay:[1,1,2,4], stat:'will', type:'trade',
      gate:{stat:'will',min:35}, places:['圣山','蔓珠院'], note:'经书里的答案，和雪山上的不一样。' },
    { id:'卫士', local:'领民战士', stages:['民兵','卫士','卫队长','山门守将'], pay:[1,2,3,5], stat:'vit', type:'combat',
      gate:{stat:'vit',min:40}, places:['圣山','图里卡姆','谷地','矿区','科林斯镇'], note:'三族的兵，守的是各自的门。' },
    { id:'公司职员', local:'喀兰贸易', stages:['文员','职员','部门主管','经理'], pay:[2,4,6,9], stat:'know', type:'trade',
      gate:{stat:'know',min:40}, places:['图里卡姆','图里卡姆工业区','三号站台'], note:'账本、车皮、矿石，和一份不能问的合同。' }
  ],

  '卡西米尔': [
    { id:'骑士', local:'竞技场', stages:['侍从','竞技骑士','名骑士','冠军'], pay:[1,3,5,8], stat:'vit', type:'combat',
      gate:{stat:'vit',min:45}, places:['卡瓦莱利亚基','茨沃涅克'], note:'掌声、赞助和骨折，一样多。冠军只有一个，剩下的人得找别的活路。' },
    { id:'军人', local:'征战骑士团', stages:['见习骑士','征战骑士','骑士队长','银枪天马骑士'], pay:[2,3,5,8], stat:'will', type:'combat',
      gate:{stat:'vit',min:45}, places:['卡瓦莱利亚基'], note:'监正会的军队。加入征战骑士团要暂时放弃贵族身份。' },
    { id:'公司职员', local:'财团', stages:['文员','赞助专员','部门主管','财团经理'], pay:[2,4,6,9], stat:'know', type:'trade',
      gate:{stat:'know',min:40}, places:['卡瓦莱利亚基','茨沃涅克'], note:'合同、预算、赞助和一场接一场的会。钱不流汗，签字的人流血。' },
    { id:'竞技经纪', local:'训练场', stages:['跑腿','经纪人','大经纪人','合伙人'], pay:[1,3,5,8], stat:'know', type:'trade',
      gate:{stat:'fame',min:4}, places:['卡瓦莱利亚基','茨沃涅克'], note:'你签的不是骑士，是他还能打几年。' }
  ]
};

export function localCareer(country: string, id: string): LocalCareer | undefined {
  const list = LOCAL_CAREERS[country];
  if (!list) return undefined;
  return list.find(c => c.id === id);
}
