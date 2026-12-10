/* 一致性审计：静态检查 + 200 局运行时抽样
   目的：不让「职业×地区」错配、重复 id、越界关键词混进来 */
import { EVENTS } from '../dist/data/events/index.js';
import { CAREERS } from '../dist/data/career/careers.js';
import { COUNTRIES } from '../dist/data/core/countries.js';
import { RACES } from '../dist/data/core/races.js';
import { ARMIES } from '../dist/data/core/armies.js';
import { TIMELINE } from '../dist/data/core/timeline.js';
import { DAILY_YOUNG, DAILY_ADULT, DAILY_OLD, DAILY_WORLD, DISTRICTS_DAILY, URSUS_DISTRICTS, SEASON_DAILY, SETTLEMENT_DAILY } from '../dist/data/world/misc.js';
import { createLife, tick, choose, resolveChoices } from '../dist/engine/index.js';

const JOBS = Object.keys(CAREERS);
const COUNTRY_NAMES = Object.keys(COUNTRIES);
const RACE_NAMES = RACES.map(r => r.n);

/* 条件里合法、但不在国家/职业/种族清单里的词 */
const ESTATES = ['贵族', '平民', '贫民'];
const DISTRICTS = URSUS_DISTRICTS;   // 从数据里取，新增城市不用改测试
const GENDERS = ['男', '女'];
const ARMY_IDS = ARMIES.map(a => a.id);
/* 其他国家的城市名：条件里允许出现 */
const OTHER_CITIES = ['伦蒂尼姆','小丘郡','圣骏堡','切尔诺伯格','泽尔格勒','开斯特','高多汀','温德米尔','威灵顿','卡文迪许','坎伯兰','斯塔福德','卡拉顿','纳斯尔纱','港口城','图里卡姆','圣山','蔓珠院','矿区','谷地','银心湖','弗根山','三号站台','科林斯镇'];
const KJ = ['希瓦艾什','佩尔罗契','布朗陶','山民','图里卡姆','希瓦艾什领地','佩尔罗契领地','布朗陶领地','山区','圣山','蔓珠院','谷地','矿区','银心湖','弗根山','三号站台','科林斯镇','佩尔罗契山麓','布朗陶货栈','布朗陶湖畔','布里格关口','雪线猎村','猎场','图里卡姆工业区','图里卡姆关口','佩尔罗契平原','溪地','佩尔罗契湖区','布朗陶林地'];
const HISTORICAL_COUNTRIES = ['高卢','米诺斯'];
const KZ = ['卡瓦莱利亚基','茨沃涅克','滴水村','卡西米尔','竞技场','竞技骑士团','商业联合会','玫瑰报业','无胄盟','监正会','联合城'];
const EXTRA = new Set([...ESTATES, ...DISTRICTS, ...GENDERS, ...ARMY_IDS, ...OTHER_CITIES, ...KJ, ...KZ]);

/* 例外清单 */
const ALLOW_SINGLE = new Set(['child']);                 // 强制事件，只有一个选项
const ALLOW_JOB_WORD_EVENTS = new Set(['karlan_trade', 'rim_mine_crew', 'kjerag_reform_1090']); // 选项本身就是转职
/* 「说他出海了」是主角替邻居撒的谎，不是在做出海这个动作 */
const ALLOW_JOB_WORD_EXTRA = new Set(['iberia_tribunal']);
/* 少年视角的事件：条件按年龄，不按职业；选项内部的职业改动自带 age 判断 */
const ALLOW_CAREER_EVENTS = new Set(['ursus_rebellion']);
/* 正文里的军装是送信人的，不是主角的 */
const ALLOW_MIL_TEXT = new Set(['ursus_death_notice']);

const JOB_WORDS = /下井|矿灯|矿井|深潜|渔船|出海|走镖|放牧|羊群|收账|病房|手术|琴房|车间|渔网|牧场/;

const problems = [];
const warn = (msg) => problems.push(msg);

/* 1) id 唯一 */
const ids = new Set();
for (const e of EVENTS) {
  if (!e.id) warn('事件缺 id');
  if (ids.has(e.id)) warn('重复 id: ' + e.id);
  ids.add(e.id);
}

/* 2) 每条事件都有可解析的选项，且每个选项有文字和效果 */
for (const e of EVENTS) {
  if (e.auto || typeof e.choices === 'function') continue;
  const min = ALLOW_SINGLE.has(e.id) ? 1 : 2;
  if (!Array.isArray(e.choices) || e.choices.length < min) warn(e.id + ': 选项少于 ' + min + ' 个');
  for (const c of e.choices || []) {
    if (!c.t) warn(e.id + ': 选项缺文字');
    if (typeof c.r !== 'function') warn(e.id + ': 选项缺效果函数');
  }
}

/* 3) 条件里引用的名词必须存在 */
for (const e of EVENTS) {
  const src = e.cond.toString();
  for (const m of src.matchAll(/'([^']+)'/g)) {
    const v = m[1];
    if (v.length < 2) continue;
    if (COUNTRY_NAMES.includes(v) || JOBS.includes(v) || RACE_NAMES.includes(v) || EXTRA.has(v)) continue;
    if (/^[\u4e00-\u9fa5]{2,5}$/.test(v)) warn(`${e.id}: 条件里的「${v}」不是已知国家/职业/种族/阶层/出生地`);
  }
}

/* 4) 职业动作关键词 vs 职业限定 */
for (const e of EVENTS) {
  if (typeof e.choices === 'function') continue;
  if (ALLOW_JOB_WORD_EVENTS.has(e.id) || ALLOW_JOB_WORD_EXTRA.has(e.id)) continue;
  const hasCareerCond = JOBS.some(j => e.cond.toString().includes("'" + j + "'"));
  const labels = e.choices.map(c => c.t).join(' ');
  if (!hasCareerCond && JOB_WORDS.test(labels)) {
    warn(`${e.id}: 选项含职业动作但条件没限定职业 → ${JOB_WORDS.exec(labels)?.[0]}`);
  }
}

/* 4b) 正文提到军籍/部队/番号，条件必须限定职业或番号 */
const MIL_TEXT = /军籍|军装|你的连队|你的部队|你的排|你的班|第一梯队|番号|军令|军法|军需/;
for (const e of EVENTS) {
  if (typeof e.choices === 'function' || ALLOW_MIL_TEXT.has(e.id)) continue;
  const text = typeof e.text === 'function' ? e.text.toString() : String(e.text);
  const cond = e.cond.toString();
  if (MIL_TEXT.test(text) && !/career|army/.test(cond)) {
    warn(`${e.id}: 正文提到「${MIL_TEXT.exec(text)?.[0]}」，但条件不限职业/番号`);
  }
}

/* 5) must 事件年份合法、唯一、且只触发一次 */
const mustYears = new Map();
for (const e of EVENTS) {
  if (e.must === undefined) continue;
  if (typeof e.must !== 'number' || e.must < 1000 || e.must > 1200) warn(`${e.id}: must 年份异常 ${e.must}`);
  const prevMust = mustYears.get(e.must);
  /* 同一年允许多件 must，只要月份不同（比如 1102 的圣愚进宫与同月政变） */
  if (prevMust && prevMust.month === undefined && e.month === undefined) {
    warn(`must 年份重复: ${e.must}（${e.id} 与 ${prevMust.id}）`);
  }
  mustYears.set(e.must, e);
  if (!e.once) warn(`${e.id}: must 事件应设为 once`);
}

/* 6) 运行时抽样：must 事件只能在那一年触发 */
const mustMap = new Map(EVENTS.filter(e => e.must !== undefined).map(e => [e.id, e.must]));
let violations = 0, lives = 0;
for (let i = 0; i < 200; i++) {
  const s = createLife({ seed: 'audit' + i });
  let guard = 0;
  while (s.alive && guard++ < 200) {
    const r = tick(s);
    if (r.kind === 'event') {
      const expect = mustMap.get(r.ev.id);
      if (expect !== undefined && s.year !== expect) violations++;
      const ch = resolveChoices(r.ev, s);
      choose(s, Math.floor(s.rng() * ch.length));
    } else if (!s.alive) break;
  }
  lives++;
}
if (violations) warn(`must 事件在错误年份触发 ${violations} 次`);

/* 7) 泰拉没有「枪」：只有铳械、弩、炮 */
const BANNED = /枪|沙皇/;   // 泰拉没有「枪」；乌萨斯称皇帝，不称沙皇   // 泰拉只有铳械、弩、炮；「弹药」是铳械与火炮的通用词，不拦
const scan = (where, text) => { if (BANNED.test(text)) warn(`${where}: 出现禁用词「${BANNED.exec(text)?.[0]}」`); };

for (const e of EVENTS) {
  scan(e.id + '（正文）', typeof e.text === 'function' ? e.text.toString() : String(e.text));
  if (Array.isArray(e.choices)) {
    for (const c of e.choices) {
      scan(e.id + '（选项）', c.t + ' ' + c.r.toString());
    }
  }
}
for (const [name, c] of Object.entries(COUNTRIES)) {
  scan('国家·' + name, c.desc + ' ' + c.daily.join(' '));
}
for (const [name, c] of Object.entries(CAREERS)) {
  scan('职业·' + name, c.desc + ' ' + c.stages.join(' '));
}

/* 8) 直接授予职业的事件，条件里必须提到 career（防止「已经当兵又被征兵」） */
for (const e of EVENTS) {
  if (typeof e.choices === 'function') continue;
  if (ALLOW_CAREER_EVENTS.has(e.id)) continue;
  const grants = e.choices.some(c => /\.setCareer\(/.test(c.r.toString()));
  if (!grants) continue;
  const condSrc = e.cond.toString();
  /* 条件里没写 career 也可以——只要授予职业的那个选项内部自己做了判断 */
  const guardedInside = e.choices.some(ch => /s\.career|c\.career/.test(ch.r.toString()));
  /* 一次性事件（入行、参军、入伙）允许直接改职业；只有可重复事件才担心来回转职 */
  if (e.once === true) continue;
  if (!/career/.test(condSrc) && !guardedInside) {
    warn(`${e.id}: 选项里 setCareer，但条件与选项都没检查 career（可能重复转职）`);
  }
}

/* 9) 正文提到某国（两个字以上），条件里必须有这个国家 */
for (const e of EVENTS) {
  if (typeof e.choices === 'function') continue;
  const text = typeof e.text === 'function' ? e.text.toString() : String(e.text);
  const cond = e.cond.toString();
  const mentioned = COUNTRY_NAMES.filter(n => n.length >= 2 && text.includes(n));
  if (!mentioned.length) continue;
  /* 条件里只要限定了任何一个国家，就算「有国别」——提到邻国是正常的（边境巡逻会提到萨米） */
  const condHasCountry = COUNTRY_NAMES.some(n => cond.includes("'" + n + "'"));
  if (!condHasCountry) warn(`${e.id}: 正文提到「${mentioned.join('/')}」，但条件不限国家`);
}

/* 10) 泰拉动物：鹿/羊/狗/马/鸟都不是本地物种（大地巡旅：驮兽、瘤兽、牙兽、羽兽） */
const BEAST = /鹿|羊|狗|马车|骑马|马匹|鸟群|一头鸟|牛群|狼群|蚂蚁|(?<!源石)虫/;
const scanBeast = (where, text) => {
  if (BEAST.test(text)) warn(`${where}: 出现非泰拉动物「${BEAST.exec(text)?.[0]}」（应用驮兽/瘤兽/牙兽/羽兽）`);
};
for (const e of EVENTS) {
  scanBeast(e.id + '（正文）', typeof e.text === 'function' ? e.text.toString() : String(e.text));
  if (Array.isArray(e.choices)) for (const c of e.choices) scanBeast(e.id + '（选项）', c.t + ' ' + c.r.toString());
}
for (const [name, c] of Object.entries(COUNTRIES)) scanBeast('国家·' + name, c.desc + ' ' + c.daily.join(' '));
scanBeast('通用日常', [...DAILY_YOUNG, ...DAILY_ADULT, ...DAILY_OLD, ...DAILY_WORLD].join(' '));
for (const [k, v] of Object.entries(DISTRICTS_DAILY)) scanBeast('地区日常·' + k, v.join(' '));

/* 11) 聚落类型：院墙、田地、村子这类叙述不该出现在移动城市 */
const RURAL = /墙塌|院墙|篱笆|田里|地头|村口|村里|井口/;
for (const e of EVENTS) {
  if (typeof e.choices === 'function') continue;
  const text = typeof e.text === 'function' ? e.text.toString() : String(e.text);
  if (!RURAL.test(text)) continue;
  if (!e.settlement) {
    warn(`${e.id}: 正文提到「${RURAL.exec(text)?.[0]}」，但没有声明聚落类型（可能出现在移动城市）`);
  } else if (e.settlement.includes('mobile')) {
    warn(`${e.id}: 正文提到「${RURAL.exec(text)?.[0]}」，却允许发生在移动城市`);
  }
}

/* 12) 国别词汇：别的国家不该出现某国专属词（纠察、内卫、铳骑、雪祀……） */
const COUNTRY_TERMS = {
  '乌萨斯': ['纠察', '内卫', '集团军', '圣骏堡', '切尔诺伯格', '远北', '乌卡', '苔原', '战争术师'],
  '拉特兰': ['铳骑', '公证所', '守护铳', '教宗'],
  '卡西米尔': ['竞技场', '骑士竞技', '赞助商', '特锦赛'],
  '萨米': ['雪祀'],
  '谢拉格': ['圣女', '喀兰贸易'],
  '阿戈尔': ['深海猎人', '拒斥'],
  '萨尔贡': ['帕夏', '王酋'],
  '炎': ['衙门', '天师']
};
for (const e of EVENTS) {
  if (typeof e.choices === 'function') continue;
  const text = typeof e.text === 'function' ? e.text.toString() : String(e.text);
  const cond = e.cond.toString();
  for (const [country, words] of Object.entries(COUNTRY_TERMS)) {
    if (cond.includes("'" + country + "'")) continue;
    for (const w of words) {
      if (text.includes(w)) { warn(`${e.id}: 含「${w}」，但条件不限 ${country}`); break; }
    }
  }
}

/* 13) 事件里 setCareer 引用的职业必须在职业表里 */
for (const e of EVENTS) {
  if (typeof e.choices === 'function') continue;
  for (const c of e.choices) {
    for (const m of c.r.toString().matchAll(/setCareer(?:IfEmpty)?\('([^']+)'/g)) {
      if (!CAREERS[m[1]]) warn(`${e.id}: 引用了不存在的职业「${m[1]}」`);
    }
  }
}

/* 14) 种族专属职业：铳骑只属于萨科塔，王庭侍从只属于萨卡兹 */
/* 铳骑可以跨种族（罕见），深海猎人是阿戈尔专属，王庭侍从是萨卡兹专属 */
const RACE_LOCKED = { '深海猎人': '阿戈尔', '王庭侍从': '萨卡兹' };
for (const [name, c] of Object.entries(COUNTRIES)) {
  for (const k of c.careers) {
    if (k === '铳骑') warn(`国家·${name} 的职业池里不该出现「铳骑」（只能由选拔事件授予）`);
  }
}
for (const e of EVENTS) {
  if (typeof e.choices === 'function') continue;
  const grants = e.choices.some(c => /setCareer(?:IfEmpty)?\('/.test(c.r.toString()));
  if (!grants) continue;
  const src = e.choices.map(c => c.r.toString()).join(' ');
  for (const [job, race] of Object.entries(RACE_LOCKED)) {
    if (src.includes("'" + job + "'") && !e.cond.toString().includes("'" + race + "'")) {
      warn(`${e.id}: 授予「${job}」，但条件没有限定种族「${race}」`);
    }
  }
}

/* 15) 气候：写雪的通用事件不能让暖温带/干热国家也遇到 */
const SNOWY = /雪|冰|寒潮|结冰/;
for (const e of EVENTS) {
  if (typeof e.choices === 'function') continue;
  const text = typeof e.text === 'function' ? e.text.toString() : String(e.text);
  const body = text + ' ' + (Array.isArray(e.choices) ? e.choices.map(ch => ch.t + ' ' + ch.r.toString()).join(' ') : '');
  if (!SNOWY.test(body)) continue;
  const cond = e.cond.toString();
  /* 条件里出现的所有国家都必须本身是寒带，才允许写雪 */
  const COLD = ['乌萨斯', '萨米', '谢拉格'];
  const listed = COUNTRY_NAMES.filter(c => cond.includes("'" + c + "'"));
  const allCold = listed.length > 0 && listed.every(c => COLD.includes(c));
  if (allCold) continue;
  if (!e.climate) { warn(`${e.id}: 正文写雪，但没有声明气候（暖温带国家也可能遇到）`); continue; }
  if (e.climate.some(c => ['warm', 'hot', 'ocean'].includes(c))) {
    warn(`${e.id}: 正文写雪，却允许暖温带/干热/海洋气候`);
  }
}

/* 16) 乌萨斯的地点词必须和所在地一致（圣骏堡不该报矿区） */
const PLACE_WORDS = [
  { re: /矿区|矿井|矿脉/, places: ['远北矿区', '布列斯克'], careerOk: ['矿工'], why: '矿区' },
  { re: /极夜/, places: ['苔原', '远北矿区'], why: '极夜' },
  { re: /宫墙|大学|宫廷/, places: ['圣骏堡'], why: '圣骏堡' },
  { re: /厂区|换班/, places: ['切尔诺伯格', '远北矿区'], why: '厂区' },
  { re: /施粥/, places: ['布列斯克'], why: '布列斯克' },
  { re: /研究所/, places: ['切尔诺伯格', '泽尔格勒'], why: '研究所' }
];
/* 部署类事件：说的是「被派去」，不是本地 */
const DEPLOY_EVENTS = new Set(['ursus_army_fourth']);
for (const e of EVENTS) {
  if (typeof e.choices === 'function' || DEPLOY_EVENTS.has(e.id)) continue;
  /* 已经用 cities / settlement 限定过的事件，不再按正文关键词要求重复限定 */
  if (e.cities || (e.settlement && e.settlement.length)) continue;
  const cond = e.cond.toString();
  if (!cond.includes('乌萨斯')) continue;
  const body = (typeof e.text === 'function' ? e.text.toString() : String(e.text)) +
    ' ' + (Array.isArray(e.choices) ? e.choices.map(c => c.t + ' ' + c.r.toString()).join(' ') : '');
  for (const { re, places, careerOk, why } of PLACE_WORDS) {
    if (!re.test(body)) continue;
    if (places.some(pl => cond.includes("'" + pl + "'"))) continue;
    if (careerOk && careerOk.some(k => cond.includes("'" + k + "'"))) continue;
    warn(`${e.id}: 正文提到「${why}」，但没有限定对应地区（${places.join('/')}）`);
  }
}

/* 17) 职业化文本：井下/矿灯/渔网这类词，条件里列出的职业必须同类 */
const JOB_VOCAB = [
  { name: '矿', re: /井下|矿灯|矿脉|下井/, allowed: ['矿工', '拾荒', '工匠', '工人', '流民', '佣兵', '起义矿工'] },
  { name: '渔', re: /渔船|渔网|渔获|打渔/, allowed: ['渔民', '水手', '商人', '流民'] }
];
for (const e of EVENTS) {
  if (typeof e.choices === 'function') continue;
  const body = (typeof e.text === 'function' ? e.text.toString() : String(e.text)) +
    ' ' + (Array.isArray(e.choices) ? e.choices.map(c => c.t + ' ' + c.r.toString()).join(' ') : '');
  const cond = e.cond.toString();
  for (const v of JOB_VOCAB) {
    if (!v.re.test(body)) continue;
    const named = JOBS.filter(j => cond.includes("'" + j + "'"));
    const bad = named.filter(j => !v.allowed.includes(j));
    if (bad.length) warn(`${e.id}: 正文是「${v.name}」的行当，却把职业 ${bad.join('/')} 也放进条件`);
  }
}

/* 18) 年份窗口：写了下限就该有上限，除非是持续状态 */
const OPEN_ENDED_OK = new Set([
  'rhodes',      // 罗德岛自 1094 年成立后一直存在
  'karlan_trade', // 喀兰贸易自 1090 年建立后一直在招人
  'chernobog_aftermath', // 切城废墟：1097 年之后一直是这个状态
  'blackflow', 'ursus_collective', 'ursus_miners_guerrilla', 'ursus_yurodstvo',
  'ursus_emperor_blade', 'ursus_katorga', 'ursus_katorga_wall', 'ursus_tulin',
  'ursus_black_snake', 'place_zerograd_offer', 'place_zerograd_sick', 'place_farwell_after'
]);
for (const e of EVENTS) {
  if (typeof e.choices === 'function' || e.must) continue;
  const c = e.cond.toString();
  if (!/s\.year>=/.test(c)) continue;
  if (/s\.year<=|s\.year===/.test(c)) continue;
  if (OPEN_ENDED_OK.has(e.id)) continue;
  warn(`${e.id}: 写了 year>= 却没有上限（战役/会议类事件必须给窗口）`);
}

/* 19) 史实锚点：正文提到某场已定年份的事件，时间窗必须与之相交 */
function condYearWindow(c){
  const inY = /inYears\(\s*(\d{4})\s*,\s*(\d{4})\s*\)/.exec(c);
  if (inY) return { from: Number(inY[1]), to: Number(inY[2]) };
  const ge = /s\.year\s*>=\s*(\d{4})/.exec(c);
  const le = /s\.year\s*<=\s*(\d{4})/.exec(c);
  const eq = /s\.year\s*===\s*(\d{4})/.exec(c);
  if (eq) return { from: Number(eq[1]), to: Number(eq[1]) };
  if (ge || le) return { from: ge ? Number(ge[1]) : null, to: le ? Number(le[1]) : null };
  return { from: null, to: null };
}

const ANCHORS = [
  { word: '血峰', from: 1072, to: 1092 },
  { word: '大叛乱', from: 1074, to: 1080 },
  { word: '石棺', from: 1070, to: 1085 },
  { word: '泽尔格勒', from: 1101, to: 1103 },
  { word: '扎莫列斯', from: 1102, to: 1103 },
  { word: '万国会议', from: 1099, to: 1099 },
  { word: '伦蒂尼姆', from: 1094, to: 1099 },
  { word: '特蕾西娅', from: 1094, to: 1096 },
  { word: '巴别塔', from: 1086, to: 1094 },
  { word: '圣愚', from: 1099, to: 1103 }
];
/* 明确跨年份的持续状态 */
const ANCHOR_OPEN_OK = new Set(['ursus_yurodstvo', 'ursus_nightmare']);
for (const e of EVENTS) {
  if (typeof e.choices === 'function') continue;
  const body = (typeof e.text === 'function' ? e.text.toString() : String(e.text));
  const c = e.cond.toString();
  const win = condYearWindow(c);
  const evFrom = win.from;
  const evTo = win.to;
  const mustY = e.must;
  for (const a of ANCHORS) {
    if (!body.includes(a.word)) continue;
    if (mustY !== undefined) {
      if (mustY < a.from || mustY > a.to) warn(`${e.id}: must ${mustY} 与「${a.word}」(${a.from}-${a.to}) 不符`);
      continue;
    }
    const hasWindow = evFrom !== null && evTo !== null;
    if (!hasWindow) {
      if (!ANCHOR_OPEN_OK.has(e.id)) warn(`${e.id}: 提到「${a.word}」，但没有年份窗口`);
      continue;
    }
    if (evTo < a.from || evFrom > a.to) {
      warn(`${e.id}: 时间窗 ${evFrom}-${evTo} 与「${a.word}」(${a.from}-${a.to}) 不相交`);
    }
  }
}

/* 20) 组织成立年份：提到组织就不能早于它成立 */
const ORGS = [
  { name: '喀兰贸易', from: 1090 },
  { name: '莱茵生命', from: 1090 },
  { name: '罗德岛', from: 1094 },
  { name: '巴别塔', from: 1086 },
  { name: '整合运动', from: 1094 },
  { name: '企鹅物流', from: 1093 },
  { name: '黑钢', from: 1026 }
];
for (const e of EVENTS) {
  if (typeof e.choices === 'function') continue;
  const body = typeof e.text === 'function' ? e.text.toString() : String(e.text);
  const cond = e.cond.toString();
  for (const o of ORGS) {
    if (!body.includes(o.name)) continue;
    if (e.must !== undefined) {
      if (e.must < o.from) warn(`${e.id}: must ${e.must} 早于「${o.name}」成立（${o.from}）`);
      continue;
    }
    const win = condYearWindow(cond);
    const y = win.from;
    if (y === null) warn(`${e.id}: 提到「${o.name}」但没有年份闸门`);
    else if (y < o.from) warn(`${e.id}: 提到「${o.name}」，时间窗从 ${y}，但它 ${o.from} 才成立`);
  }
}

/* 21) 叙事约束：after/before 指向的事件或标记必须存在；世界线本身要自洽 */
const EVENT_IDS = new Set(EVENTS.map(e => e.id));
const FLAG_IDS = new Set();
for (const e of EVENTS) {
  if (typeof e.choices === 'function') continue;
  for (const c of e.choices) for (const m of c.r.toString().matchAll(/flag\('([^']+)'\)/g)) FLAG_IDS.add(m[1]);
}
for (const e of EVENTS) {
  const tokens = [...(e.after || []), ...(e.before || [])];
  for (const t of tokens) {
    if (t.startsWith('E:') && !EVENT_IDS.has(t.slice(2))) warn(`${e.id}: after/before 引用了不存在的事件 ${t.slice(2)}`);
    if (t.startsWith('F:') && !FLAG_IDS.has(t.slice(2))) warn(`${e.id}: after/before 引用了不存在的标记 ${t.slice(2)}`);
    if (!/^(Y\d{4}|E:.+|F:.+)$/.test(t)) warn(`${e.id}: after/before 写法不对：${t}`);
  }
}

/* 22) 世界线自洽：年份非降、本地版必须给外地版、国家名合法 */
let lastYear = 0;
for (const tl of TIMELINE) {
  if (!tl.t || !tl.t.trim()) warn(`世界线 ${tl.y} 有空白条目`);
  if (tl.y < lastYear) warn(`世界线年份倒退：${tl.y} 在 ${lastYear} 之后`);
  lastYear = Math.max(lastYear, tl.y);
  if (tl.y < 1000 || tl.y > 1110) warn(`世界线年份异常：${tl.y}`);
  if (tl.c) {
    if (!tl.alt) warn(`世界线 ${tl.y} 有 c 却没有 alt（外地人听不到）`);
    for (const cn of tl.c) if (!COUNTRY_NAMES.includes(cn) && !HISTORICAL_COUNTRIES.includes(cn)) warn(`世界线 ${tl.y} 提到未知国家 ${cn}`);
  }
}

/* 23) 职业限定：jobs / types 引用的职业必须存在；强职业词必须有限定 */
for (const e of EVENTS) {
  for (const j of (e.jobs || [])) if (!CAREERS[j]) warn(`${e.id}: jobs 引用了不存在的职业 ${j}`);
  for (const t of (e.types || [])) if (!['combat', 'trade', 'politics', 'other'].includes(t)) warn(`${e.id}: types 写法不对 ${t}`);
}
const STRONG_JOB = [
  { re: /井下|矿灯|矿脉|下井/, need: ['矿工', '起义矿工', '拾荒', '工匠', '工人', '流民'] },
  { re: /渔船|渔网|渔获|打渔/, need: ['渔民', '水手'] },
  { re: /诊室|处方|门诊/, need: ['医者'] }
];
for (const e of EVENTS) {
  if (typeof e.choices === 'function') continue;
  const body = typeof e.text === 'function' ? e.text.toString() : String(e.text);
  for (const v of STRONG_JOB) {
    if (!v.re.test(body)) continue;
    const cond = e.cond.toString();
    const hasCond = v.need.some(k => cond.includes("'" + k + "'"));
    const hasJobs = (e.jobs || []).some(k => v.need.includes(k));
    /* 只要条件里限定了地点（place/startsWith/城市名），就不算无家可归的行当 */
    const hasPlace = /\.place|startsWith\(|cities/.test(cond) || !!e.cities || !!(e.settlement && e.settlement.length);
    if (!hasCond && !hasJobs && !hasPlace) warn(`${e.id}: 正文是「${v.re.source.slice(0, 6)}」的行当，却没有职业限定`);
  }
}

/* 23.5) 事件 id 必须唯一：重复会让 once / fired / after 全部错乱 */
{
  const seen = new Set();
  for (const e of EVENTS) {
    if (seen.has(e.id)) warn(`重复事件 id: ${e.id}`);
    seen.add(e.id);
  }
}

/* 25.5) 区块注释后面必须紧跟事件对象，防止「标题在、事件没了」 */
{
  const { readFileSync, readdirSync, statSync } = await import('node:fs');
  const { join, dirname } = await import('node:path');
  const { fileURLToPath } = await import('node:url');
  const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
  const walk = (d, out = []) => {
    for (const n of readdirSync(d)) {
      const p = join(d, n);
      if (statSync(p).isDirectory()) walk(p, out);
      else if (n.endsWith('.ts')) out.push(p);
    }
    return out;
  };
  for (const f of walk(join(ROOT, 'src/data/events'))) {
    const lines = readFileSync(f, 'utf8').split('\n');
    for (let i = 0; i < lines.length; i++) {
      const l = lines[i].trim();
      if (!l.startsWith('/*') || !l.includes('───')) continue;
      let j = i + 1;
      while (j < lines.length && !lines[j].trim()) j++;
      const next = (lines[j] || '').trim();
      const okNext = /^(\{|id:|export const|type |const |function |let |import |\/\/)/.test(next);
      if (!okNext) {
        warn(`${f}:${i + 1} 区块注释后没有事件对象（下一行是「${next.slice(0, 20)}」）`);
      }
    }
  }
}

/* 24) 日常句不能提到有成立年份的组织（日常句没有年份闸门） */
const DATED_ORGS = ['罗德岛', '巴别塔', '喀兰贸易', '莱茵生命', '整合运动', '企鹅物流', '黑钢'];
const dailyLines = [
  ...DAILY_YOUNG, ...DAILY_ADULT, ...DAILY_OLD, ...DAILY_WORLD,
  ...Object.values(DISTRICTS_DAILY).flat(),
  ...Object.values(SEASON_DAILY).flatMap(v => Object.values(v).flat()),
  ...Object.values(COUNTRIES).flatMap(c => c.daily)
];
for (const line of dailyLines) {
  for (const org of DATED_ORGS) {
    if (line.includes(org)) warn(`日常句提到「${org}」：「${line.slice(0, 20)}」`);
  }
}

/* 25) 通用日常池不得出现气候、地理、制度类词（它们没有地点/年份闸门） */
const GLOBAL_DAILY_BANNED = /雪|霜|极夜|矿|井|渔|稻田|港|感染者登记|移动城市|城墙|宫|沙皇|皇帝/;
for (const [name, pool] of Object.entries({ YOUNG: DAILY_YOUNG, ADULT: DAILY_ADULT, OLD: DAILY_OLD, WORLD: DAILY_WORLD })) {
  for (const line of pool) {
    if (GLOBAL_DAILY_BANNED.test(line)) warn(`通用日常 ${name} 含地点/气候词：「${line.slice(0, 20)}」`);
  }
}

/* 27) 地名闸门：正文点名乌萨斯某地，条件里就得限定在那里 */
const URSUS_PLACE_WORDS = ['圣骏堡', '切尔诺伯格', '泽尔格勒', '布列斯克', '远北矿区', '新城'];
const PLACE_OK = new Set(['ursus_army_first', 'reunion_recruit', 'place_farwell_after', 'army_zerograd', 'army_zamos', 'ursus_army_fourth', 'zerograd_offer', 'zerograd_truth', 'tulin_zerograd', 'tulin_after', 'soldier_zerograd']);
for (const e of EVENTS) {
  if (typeof e.choices === 'function') continue;
  const body = typeof e.text === 'function' ? e.text.toString() : String(e.text);
  const cond = e.cond.toString();
  for (const p of URSUS_PLACE_WORDS) {
    if (!body.includes(p)) continue;
    if (PLACE_OK.has(e.id)) continue;
    if (cond.includes("'" + p + "'")) continue;
    if (/s\.district|s\.place/.test(cond)) continue;
    warn(`${e.id}: 正文点名「${p}」，条件里没有对应地点`);
  }
}

/* 28) 聚落日常：城里/镇上才有的词，不该出现在荒地池 */
const CITYISH = /城|街|巷|工厂|车间|铺子|宫|广场/;
for (const line of SETTLEMENT_DAILY.wild || []) {
  if (CITYISH.test(line)) warn(`荒地日常含城市词：「${line.slice(0, 18)}」`);
}
for (const line of [...DAILY_YOUNG, ...DAILY_ADULT, ...DAILY_OLD, ...DAILY_WORLD]) {
  if (/进城|城里|城门|街上|巷子/.test(line)) warn(`通用日常含城市词：「${line.slice(0, 18)}」`);
}

/* 29) 日常句不得出现时代性词汇（纠察/帝国/皇帝/游击队）——它们只在某些年份成立 */
const ERA_WORDS = /纠察|帝国|皇帝|沙皇|游击队|集团军/;
const eraPools = [
  ...DAILY_YOUNG, ...DAILY_ADULT, ...DAILY_OLD, ...DAILY_WORLD,
  ...Object.values(DISTRICTS_DAILY).flat(),
  ...Object.values(SEASON_DAILY).flatMap(v => Object.values(v).flat()),
  ...Object.values(COUNTRIES).flatMap(c => c.daily)
];
for (const line of eraPools) {
  if (ERA_WORDS.test(line)) warn(`日常句含时代词：「${line.slice(0, 18)}」`);
}

/* 30) 国别日常不得含季节性词汇：热区不能下雪，任何地方不能全年「晒裂」 */
const SUMMER_ONLY = /晒裂|日头晒|酷热/;
const SNOW_ONLY = /雪|冰|霜冻/;
for (const [name, c] of Object.entries(COUNTRIES)) {
  const hot = ['hot', 'warm'].includes(c.climate);
  for (const line of c.daily) {
    if (SUMMER_ONLY.test(line)) warn(`${name} 的国别日常含夏季词：「${line.slice(0, 18)}」`);
    if (hot && SNOW_ONLY.test(line)) warn(`${name}（${c.climate}）的国别日常含雪/冰：「${line.slice(0, 18)}」`);
  }
}

/* 31) 时间性地点：新城 1097 才有，切城 1096 之后没了 */
for (const e of EVENTS) {
  if (typeof e.choices === 'function') continue;
  const body = typeof e.text === 'function' ? e.text.toString() : String(e.text);
  const cond = e.cond.toString();
  const ge = /s\.year\s*>=\s*(\d{4})/.exec(cond);
  const le = /s\.year\s*<=\s*(\d{4})/.exec(cond);
  const eq = /s\.year\s*===\s*(\d{4})/.exec(cond);
  const from = ge ? Number(ge[1]) : (eq ? Number(eq[1]) : null);
  const to = le ? Number(le[1]) : (eq ? Number(eq[1]) : null);
  if (body.includes('新城') && from !== null && from < 1097) {
    warn(`${e.id}: 提到新城，但时间窗从 ${from} 起（新城 1097 才有）`);
  }
  if (body.includes('泽尔格勒') && to !== null && to > 1102 && !PLACE_OK.has(e.id) && !e.id.includes('aftermath')) {
    warn(`${e.id}: 提到泽尔格勒，但时间窗到 ${to}（1102 年后城已毁）`);
  }
  if (body.includes('切尔诺伯格') && to !== null && to > 1096 && !PLACE_OK.has(e.id) && !e.id.includes('aftermath') && !e.id.includes('1096')) {
    warn(`${e.id}: 提到切尔诺伯格，但时间窗到 ${to}（城 1096 已毁）`);
  }
}

/* 32) 招募事件：给特殊职业的入口，必须同时检查「标记」和「职业」 */
const SPECIAL_JOBS = ['整合运动', '图林追随者', '起义矿工', '学生'];
for (const e of EVENTS) {
  if (typeof e.choices === 'function') continue;
  const grantsSpecial = e.choices.some(c => SPECIAL_JOBS.some(j => c.r.toString().includes("setCareer('" + j + "')")));
  if (!grantsSpecial) continue;
  const cond = e.cond.toString();
  const hasFlagGuard = /!s\.has\('/.test(cond);
  const hasJobGuard = SPECIAL_JOBS.some(j => cond.includes("'" + j + "'")) || /career/.test(cond);
  if (!hasFlagGuard) warn(`${e.id}: 招募特殊职业，却没有排除已有标记（!s.has(...)）`);
  if (!hasJobGuard) warn(`${e.id}: 招募特殊职业，却没有检查职业`);
}

/* 输出 */
if (problems.length) {
  console.log('✗ 一致性问题 ' + problems.length + ' 条：');
  problems.slice(0, 20).forEach(p => console.log('  · ' + p));
  process.exit(1);
}
console.log(`✓ 一致性通过：${EVENTS.length} 事件 / ${lives} 局抽样 / ${mustMap.size} 个必然事件`);
