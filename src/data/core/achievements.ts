import type { Achievement } from '../../types';

/* 数值达标就解锁。数值不再是摆设——它们会变成这个人一生的标签。 */
export const ACHIEVEMENTS: Achievement[] = [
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
