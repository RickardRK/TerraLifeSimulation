/* 全部共享类型。数据层只依赖这里，引擎与 UI 也都只依赖这里。 */

export type Settlement = 'mobile' | 'town' | 'wild';
export type CareerType = 'combat' | 'trade' | 'politics' | 'other';
export type Climate = 'cold' | 'temperate' | 'warm' | 'hot' | 'ocean';

export type ActorRole = 'civilian' | 'soldier' | 'student' | 'noble' | 'infected' | 'retired';
export type StatKey = 'vit' | 'fars' | 'arts' | 'know' | 'will' | 'fame' | 'wealth';
export type Stats = Record<StatKey, number>;

export interface Race {
  n: string;
  m: Partial<Stats>;
  d: string;
  life?: number;
}

export interface Country {
  danger: number;
  group: string;
  mods: Partial<Stats>;
  /** 种族 → 权重 */
  races: Record<string, number>;
  /** 外来者比例 0–1 */
  open?: number;
  /** 国家内部地点；placesAt 会直接用这个列表 */
  places?: string[];
  careers: string[];
  desc: string;
  daily: string[];
  /** 气候：cold 寒带 / temperate 温带 / warm 暖温带 / hot 干热 / ocean 海洋 */
  climate?: Climate;
  /** 城市本身是移动城市（天灾少） */
  mobileCity?: boolean;
  /** 聚落构成：不填则按 mobileCity / 地理默认 */
  settlements?: { mobile?: number; town?: number; wild?: number };
  /** 感染者政策：purge 就地处决 / quarantine 强制隔离 / insurance 保险与收治区 / restricted 限行 / mixed 一般 / open 宽松 */
  infectedPolicy?: 'purge' | 'quarantine' | 'insurance' | 'restricted' | 'mixed' | 'open';
}

export interface Career {
  stages: [string, string, string, string];
  stat: StatKey;
  pay: number;
  desc: string;
  /** 稀有职业：不进随机池，只能由事件「选中」 */
  rare?: 1;
  /** 不设级别：只有一档，永远不会晋升 */
  flat?: 1;
}

export interface TimelineEntry {
  y: number;
  t: string;
  /** 只在列出的出身地显示本地版 */
  c?: string[];
  /** 外地人听到的版本 */
  alt?: string;
  /** 可见范围：local 本国 / regional 邻国 / global 全世界；缺省按 c 与重要度推断 */
  scope?: 'local' | 'regional' | 'global';
  /** 非重要历史人物的个人事迹：只留数据，不进入世界线播报 */
  personal?: boolean;
}

export interface NameGroup {
  family: string[];
  /** 有性别词尾变化的姓氏（如乌萨斯 -ov/-ova） */
  familyFemale?: string[];
  male: string[];
  female: string[];
  /** 父称表：男名 -> [男性父称, 女性父称]。仅用于需要三节姓名的文化。 */
  patronymic?: Record<string, [string, string]>;
}

export interface Army {
  id: string;
  desc: string;
  trait: string;
  /** 到这个年份之后就不存在了（例如大叛乱后被裁撤的集团军） */
  until?: number;
}

export interface Achievement {
  id: string;
  name: string;
  desc: string;
  /** 独立于 cond 的生命周期硬窗：防止文案条件漏写年龄/年份 */
  lifecycle?: EventLifecycle;
  cond: (s: State) => boolean;
}

export type LogKind = 'birth' | 'daily' | 'event' | 'choice' | 'world' | 'worldSelf' | 'death' | 'milestone' | 'achv';

export interface LogEntry {
  age: number;
  season?: number;
  year: number;
  month?: number;
  day?: number;
  text: string;
  kind: LogKind;
}

export interface Choice {
  /** 稳定选项 id；缺省时由 eventId + 序号生成 */
  id?: string;
  /** 按钮文字 */
  t: string;
  /** 执行效果，返回结果文本 */
  r: (s: State) => string;
  /** 真正的预付费代价（购买/供奉/垫资）。结果里可能掉钱不算 cost。 */
  cost?: number;
  /** 是否可选（不满足时置灰，而不是隐藏） */
  req?: (s: State) => boolean;
  /** 置灰时给玩家的理由 */
  reqText?: string;
  /** 不满足条件时直接隐藏 */
  when?: (s: State) => boolean;
  /** 允许的行动者角色；不写表示不限制 */
  roles?: ActorRole[];
}

export interface EventLifecycle {
  /** 允许的最早/最晚年月：[年, 月] */
  from?: [number, number];
  to?: [number, number];
  minAge?: number;
  maxAge?: number;
}

export interface EventDef {
  id: string;
  /** 这个事件面向的行动者角色；不写表示不限制 */
  roles?: ActorRole[];
  /** 权重 */
  w: number;
  /** 只触发一次 */
  once?: boolean;
  /** 择业/转职入口：退休后、或同一年已转过职时不触发 */
  careerEntry?: boolean;
  /** 招牌事件：条件满足时优先出现 */
  pri?: 1;
  /** 史实事件：只在这一年发生，不进普通池 */
  must?: number;
  /** 这个番号的人更容易撞上（权重 ×3） */
  army?: string[];
  /** 只在某些季节出现：0 春 1 夏 2 秋 3 冬 */
  season?: number[];
  /** 天灾类事件：在移动城市里权重下降 */
  disaster?: 1;
  /** 只在这些标签的城市里出现；命中标签时权重更高 */
  cityTags?: string[];
  /** 只在这些城市（按地名前缀匹配，如「圣骏堡」「温德米尔」） */
  cities?: string[];
  /** 城市带这些标签时，不出现 */
  notTags?: string[];
  /** 只在这些聚落类型里出现 */
  settlement?: Settlement[];
  /** 只在这些气候下出现 */
  climate?: Climate[];
  /** 只有这些职业会遇到（精确到职业） */
  jobs?: string[];
  /** 只有这些大类会遇到（战斗/经营/政治） */
  types?: CareerType[];
  /** 只在这个月份发生（1-12） */
  month?: number;
  /** 叙事前置：'Y1103' 年份、'E:事件id' 已发生过、'F:标记' 已拥有 */
  after?: string[];
  /** 叙事上限：满足则不出现 */
  before?: string[];
  cond: (s: State) => boolean;
  text: (s: State) => string;
  /** 自动播报事件：不弹选项，选中后立即执行效果 */
  auto?: (s: State) => void;
  choices?: Choice[] | ((s: State) => Choice[]);
}

export interface DeathResult {
  kind: 'death';
  cause: string;
}

export type TickResult =
  | { kind: 'dead' }
  | { kind: 'pending' }
  | { kind: 'death'; cause: string }
  | { kind: 'event'; ev: EventDef }
  | { kind: 'daily'; line: string }
  | { kind: 'none' };

export interface Ending {
  title: string;
  text: string;
  /** 结算页的人生总结，按出生、职业、参与事件、死亡与身后事自动生成 */
  summary: string;
  score: number;
  rank: string;
  rankText: string;
  career: string;
  age: number;
  year: number;
}

export interface CampaignStage {
  text: string;
  choices: { t: string; r: (s: State) => string; when?: (s: State) => boolean }[];
  /** 按职业视角替换的选项（不给就用默认 choices） */
  choicesBy?: Record<string, { t: string; r: (s: State) => string }[]>;
}

export interface CampaignState {
  id: string;
  stage: number;
  day: number;
  startedYear: number;
  startedMonth: number;
}

export interface TraceEntry {
  eventId: string;
  year: number;
  month: number;
  age: number;
  career: string;
  place: string;
  settlement?: string;
  army: string;
  campaign?: string;
  choices?: string[];
  choiceIds?: string[];
  choiceId?: string;
  choice?: string;
}

export interface State {
  seed: string;
  rng: () => number;
  pick: <T>(arr: T[]) => T;
  rnd: (a: number, b: number) => number;

  name: string;
  gender: '男' | '女';
  country: string;
  birthCountry: string;
  /** 曾居留过的国家（出生国在首位） */
  countryHistory?: string[];
  lastStampCountry?: string;
  district: string;      // 当前所在大区（部分国家会随迁移清空）
  birthDistrict: string; // 出生地（不变，用于出身分支）
  place: string;         // 当前所在地（会变）
  countryGroup: string;
  race: Race;
  /** 谢拉格族属/山民；其他国为空 */
  family?: string;

  age: number;
  birthYear: number;
  year: number;
  /** 0 春 1 夏 2 秋 3 冬 */
  season: number;
  /** 正在进行的战役：时间按天走 */
  campaign?: CampaignState;
  /** 战役结束后要空过的月份数（把用掉的天数折算掉） */
  skipMonths?: number;
  /** 上一次结算时的地点（用来判断「搬家」） */
  prevPlace?: string;
  /** 当前战役的死亡判定系数（烈度换算） */
  campaignIntensity?: number;
  /** 月份 1-12（成年后按月亮推进） */
  month: number;
  /** 当前聚落类型 */
  settlement: Settlement;

  stats: Stats;
  /** 每 10 年的属性快照，用于人生档案折线图 */
  statTimeline?: { age: number; stats: Stats }[];
  infection: number;
  infected: boolean;

  career: string;
  /** 退休前的职业，用于终局文本 */
  retiredFrom?: string;
  careerTier: number;
  /** 进入当前职业的年份（用于自动晋级） */
  careerSince: number;
  /** 最近一次真正转职的年份（用于阻止同年连续择业） */
  lastCareerChangeYear: number;
  /** 最近一次迁移年份（国内搬家或跨国） */
  lastMoveYear?: number;
  /** 刚离开的职业：leaveCareer 到下一次 setCareer 之间补转行日志 */
  careerLeft?: string;
  /** 入行时的国家：换了国家，原来的军职/官职就不作数 */
  careerCountry: string;
  army: string;   // 乌萨斯集团军番号，非军人或非乌萨斯为空

  flags: Set<string>;
  fired: Set<string>;
  achievements: string[];
  firedAge: Record<string, number>;
  log: LogEntry[];
  /** 日志发生中间插入/重排时递增，UI 用来决定是否全量重绘 */
  logRev: number;
  worldTlYear?: number;
  worldTlForeign?: number;
  /** 结构化事件轨迹：用于回放和自动审计，不显示在 UI */
  trace: TraceEntry[];

  alive: boolean;
  deathCause: string;
  pending: EventDef | null;

  estate: '贵族' | '平民' | '贫民';
  wealthLevel: number;
  lifespan: number;

  /* 方法 */
  chance: (p: number) => boolean;
  danger: () => number;
  has: (k: string) => boolean;
  flag: (k: string) => void;
  add: (o: Partial<Stats>) => void;
  infect: (n: number) => void;
  /** 接触性暴露：有概率真的感染（环境、矿难、瘟疫） */
  expose: (n: number, p?: number) => void;
  cure: (n: number) => void;
  setCareer: (key: string, tier?: number) => void;
  setCareerIfEmpty: (key: string, tier?: number) => void;
  /** 直接设定职业档位（T3 剧情晋升/降级统一入口，不绕过 careerSince） */
  setCareerTier: (tier: number) => void;
  promote: (force?: boolean) => boolean;
  exile: () => void;
  /** noSave=true 表示这次死亡不可被「体魄硬朗」的鬼门关检定救回 */
  die: (cause?: string, noSave?: boolean) => void;
  careerName: () => string;
  /** 离开特殊职业（整合、图林、起义、学生）——之后才能被普通转职覆盖 */
  leaveCareer: () => void;
  /** 内卫专用：帝国结束后交出编号（普通辞职对刀无效） */
  retireBlade: () => void;
  careerProgress: () => { tier: number; years: number; need: number; statKey: StatKey; needStat: number; have: number; next: string } | null;
  logYear: (text: string, kind?: LogKind) => void;

  /** 每日句去重窗口 */
  _recent?: string[];
}

export interface LifeOptions {
  seed?: string;
  name?: string;
  gender?: '男' | '女';
  country?: string;
  race?: string;
  birthYear?: number;
}
