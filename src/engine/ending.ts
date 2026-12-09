import type { State, Ending } from '../types';
import { TIMELINE } from '../data/core/timeline';
import { CAMPAIGNS } from '../data/campaigns/index';
import { EVENTS } from '../data/events/index';

interface EndingRule {
  id: string;
  test: (s: State) => boolean;
  title: string;
  text: string;
}

const ENDINGS: EndingRule[] = [
  { id: 'abandoned', test: s => s.has('abandoned'), title: '合上的后半生', text: '你把后半生合上了。后面的路没有人替你走，也没有人替你记。' },
  /* 禁档：只在活着时读取，死亡时不压过阵亡/意外 */
  { id: 'death_war', test: s => !s.alive && /阵亡|战死|牺牲|没回来|断后|推进里/.test(s.deathCause), title: '阵亡', text: '你死在战场上。名单上你的名字后面画了一个圈，后来那个圈也被雨水泡花了。' },
  { id: 'death_clearance', test: s => !s.alive && /清算|处理|处决|叛军|俘虏|判死/.test(s.deathCause), title: '被清算的人', text: '你被从名单上划掉了。没有人来解释为什么，也没有人来收走你的名字。' },
  { id: 'death_acute', test: s => !s.alive && /急病/.test(s.deathCause), title: '一场急病', text: '病来得没有道理。最后几天，你听见的声音越来越远。' },
  { id: 'death_illness', test: s => !s.alive && /病|感染|伤口|肺|矿石/.test(s.deathCause), title: '死于病与伤', text: '伤口或病没有给你更多时间。最后几天，你听见的声音越来越远。' },
  { id: 'death_mine', test: s => !s.alive && /塌方|矿井|矿难/.test(s.deathCause), title: '死在矿上', text: '石头落下来的时候，你还在想着下一班怎么换。矿井没有给你留下名字。' },
  { id: 'death_disaster', test: s => !s.alive && /天灾|余波|崩塌|埋住|火里|烧尽/.test(s.deathCause), title: '死在天灾里', text: '天灾没有名字，也没有名单。你只是被它顺手带走的其中一个。' },

  { id: 'forbidden_burned', test: s => s.alive && s.has('forbidden_burned'), title: '烧掉的那一页', text: '你把那一页烧了。后来很多年，你都记得火苗卷过纸边时，那个名字最后消失的样子。' },
  { id: 'forbidden_seeking', test: s => s.alive && s.has('forbidden_seeking'), title: '查到底的人', text: '你查到了没有人想让你查到的地方。最后的记录停在一个没有编号的房间里。' },
  { id: 'forbidden_turned_in', test: s => s.alive && s.has('forbidden_turned_in'), title: '配合调查', text: '档案交上去之后，你的名字被写进了另一本册子。那本册子没有编号，也没有归还日期。' },

  /* 55 岁的“最后一件事”优先于 45/48 岁的退休安排 */
  { id: 'last_person', test: s => s.alive && s.has('retired') && s.has('last_person'), title: '最后见到的人', text: '你去找了那个人。他到门口的时候，你先认出了他的脚步声。' },
  { id: 'last_work', test: s => s.alive && s.has('retired') && s.has('last_work'), title: '做完的那件事', text: '你把那件事做完了。没有人要求，你只是不想让它半途而废。' },
  { id: 'last_stay', test: s => s.alive && s.has('retired') && s.has('last_stay'), title: '留在原地', text: '你留在了原地。日子一天天过去，没有哪一天特别重要。' },
  { id: 'retired_home', test: s => s.alive && s.has('retired') && s.has('last_home'), title: '回到起点', text: '你绕了一大圈，最后又回到了出生地。房子比记忆里小，但门还认得你。' },

  /* 48 岁“留下什么” */
  { id: 'retired_taught', test: s => s.alive && s.has('retired') && s.has('legacy_taught'), title: '教出来的人', text: '你收了手，但手艺没有跟着收。那些学会的人散在各处，偶尔会想起你。' },
  { id: 'retired_written', test: s => s.alive && s.has('retired') && s.has('legacy_written'), title: '留下的字', text: '你退了休，把剩下的日子写成了几本册子。后来有人翻到，读得很慢。' },
  { id: 'legacy_given', test: s => s.alive && s.has('retired') && s.has('legacy_given'), title: '交出去的人', text: '你把手上剩下的东西交了出去。交出去那天，你在门口站了很久。' },
  { id: 'legacy_none', test: s => s.alive && s.has('retired') && s.has('legacy_none'), title: '什么也不留', text: '你把东西处理干净。你不欠谁，也不想让谁欠你。' },

  /* 45 岁“住哪” */
  { id: 'retired_city', test: s => s.alive && s.has('retired') && s.has('retire_city'), title: '城里的余生', text: '你留在城里，替人跑腿、修东西，偶尔帮人看一页账。钱不多，但每天有人跟你说话。' },
  { id: 'retired_country', test: s => s.alive && s.has('retired') && s.has('retire_country'), title: '乡下的地', text: '你在乡下租了一小块地。第一年种得不好，第二年就知道了。' },
  { id: 'retired_friend', test: s => s.alive && s.has('retired') && s.has('retire_friend'), title: '还有人在', text: '你去找了几个老朋友。有的人还在，有的人只留下一个地址。' },

  { id: 'elite', test: s => s.alive && s.has('elite') && (s.career === '干员' || s.has('retired')), title: '精英干员', text: '你的名字被写进了一份不公开的名单。名单上的人，都不在了。' },
  { id: 'retired', test: s => s.alive && s.has('retired'), title: '收了手的人', text: '你活到了不用再赶路的时候。没有仪式，没有名单，只有一天接一天的早晨。' },

  { id: 'champ', test: s => s.career === '骑士' && s.careerTier >= 3, title: '冠军骑士', text: '竞技场的灯灭之后，你听见的掌声比任何时候都久。' },
  { id: 'tycoon', test: s => s.career === '商人' && s.careerTier >= 3, title: '商队之主', text: '你的车队过境时，关卡的人会提前把杆抬起来。' },
  { id: 'master', test: s => s.stats.arts >= 85 && s.career === '术师', title: '大术师', text: '你留下的笔记，后来被人抄了很多遍。抄的人大多活不过三十岁。' },
  { id: 'op', test: s => s.career === '干员', title: '罗德岛干员', text: '你的档案在人事部排到了第三排。上面写着：可用，需随访。' },

  /* ── 职业线结局 ── */
  { id: 'foreman', test: s => s.career === '工人' && s.has('foreman'), title: '带班的人', text: '你带了半辈子的班。有人恨你，也有人在你走的那天，把安全帽放在你的工具柜上。' },
  { id: 'midlevel', test: s => s.career === '公司职员' && s.careerTier >= 2, title: '中层', text: '你有一间带窗的桌子，一份不薄不厚的退休金，和一柜子没再打开过的报告。' },
  { id: 'courier', test: s => s.career === '信使' && s.careerTier >= 2, title: '走过所有路', text: '你走过的路加起来，能绕这片大地好几圈。没有一条是你的。' },
  { id: 'pit', test: s => s.career === '矿工' && s.careerTier >= 2 && s.age >= 45, title: '一辈子下井', text: '你从井口下来，又从井口上去。最后一次上去的时候，你没有回头看。' },
  { id: 'healer', test: s => s.career === '医者' && s.careerTier >= 2, title: '看过的病人', text: '你记不清救过多少人。你记得的是那些没救回来的，一个不落。' },
  { id: 'scholar', test: s => (s.career === '学者' || s.career === '研究员') && s.careerTier >= 2, title: '留下的笔记', text: '你的笔记被收进了某个书架。有人会翻到，也可能一辈子没有人翻到。' },
  { id: 'knight_any', test: s => s.career === '骑士', title: '上过场的人', text: '你上过场。有赢有输。退役之后，膝盖比你记得更清楚那些日子。' },
  { id: 'merc_vet', test: s => s.career === '佣兵' && s.careerTier >= 2 && s.age >= 50, title: '活得够久', text: '这一行里，活得久本身就是一种本事。你不太愿意提那些没活下来的人。' },
  { id: 'shopkeeper', test: s => s.career === '商人' && s.careerTier >= 2 && s.stats.wealth >= 8, title: '有铺子的人', text: '你的铺子不大，但开了很多年。街坊都认得你，也都知道你不太爱讲价。' },
  { id: 'survivor', test: s => s.infected && s.age >= 60, title: '带病活到老', text: '医生说过很多次「你该住院了」。你每次都答应，然后照旧回家。' },
  { id: 'fieldworker', test: s => ['农人', '牧民', '渔民'].includes(s.career) && s.careerTier >= 2, title: '守着这块地', text: '你没离开过这片地。它养了你一辈子，最后也收下了你。' },
  { id: 'pioneer', test: s => s.has('pioneer') && s.age >= 50, title: '自己开的地', text: '这块地是你一锄头一锄头开出来的。合同上写满了字，但没有一条是你写的。' },
  { id: 'soldier', test: s => s.career === '军人' && s.careerTier >= 3, title: '老军士', text: '你带过的兵，有几个活到了退役。这在你这一行算体面。' },
  { id: 'mom', test: s => s.has('parent') && s.age > 55, title: '一个人的家', text: '孩子们都走了。房子空下来，你反而睡得踏实些。' },
  { id: 'drift', test: s => s.has('exiled') && s.country !== s.birthCountry && s.age > 40 && s.careerTier <= 1 && s.estate !== '贵族' && s.stats.wealth <= 2, title: '荒地上的人', text: '你没有国籍，也没有墓碑。风把你的痕迹抹得比你预想的快。' },

  /* ── 兜底之前的宽分类 ── */
  { id: 'postcanon', test: s => s.deathCause === '此后的事，史书上还没有写', title: '史书之外',
    text: '1103 年冬天之后，正经的编年史就断了页。你后来活成什么样，没有人记下来。这不算坏结局——大多数人本来就进不了史书。' },
  { id: 'young', test: s => s.age < 22, title: '太早', text: '你还没来得及决定要成为什么人。名字留在了某本册子上，很快就没人翻了。' },
  { id: 'fallen', test: s => /阵亡|战死|牺牲/.test(s.deathCause), title: '阵亡', text: '你死在战场上。名单上你的名字后面画了一个圈，后来那个圈也被雨水泡花了。' },
  { id: 'accident', test: s => /意外|劫匪|余波|旧伤|急病|天灾|崩塌|埋住/.test(s.deathCause), title: '一场意外', text: '没有什么征兆，也没有告别。那天之后，你的名字只在熟人之间被提起过几次。' },
  { id: 'factory', test: s => s.career === '工人', title: '厂里的人', text: '你在同一个车间里干了很多年。机器换过三批，人换过更多。' },
  { id: 'miner_any', test: s => s.career === '矿工', title: '下过井的人', text: '你下过井。上来的次数多了，就记不清哪一次是真的最后一次。' },
  { id: 'farmer_any', test: s => ['农人', '牧民', '渔民'].includes(s.career), title: '靠天吃饭', text: '你看了大半辈子的天。天有天的脾气，你有你的办法。' },
  { id: 'soldier_any', test: s => s.career === '军人', title: '退伍兵', text: '你退了伍。军装收在箱底，肩章上有一道划痕，你不知道是哪年弄的。' },
  { id: 'hired', test: s => s.career === '佣兵', title: '拿过钱的人', text: '你替很多人打过很多次。钱都花掉了，人也都散了。' },
  { id: 'merchant_any', test: s => s.career === '商人', title: '生意人', text: '你做了半辈子生意。账目清楚，人情糊涂。' },
  { id: 'unknown', test: s => !s.career || s.career === '流民', title: '没留下名字的人', text: '你在这个世界上待了几十年，没有一行字记着你做过什么。' }
];

const BY_CAUSE: Record<string, { title: string; text: string }> = {
  '矿石病走到了最后一步': {
    title: '死于矿石病',
    text: '到最后，皮肤下面的光已经能透过衣服看见。你没有喊疼，只是问了一句几点了。'
  },
  '寿终': {
    title: '老死',
    text: '他们说你走的时候很安静。窗外正在下雨，雨声盖住了最后那口气。'
  }
};

const POSTCANON_CAUSE = '此后的事，史书上还没有写';
const DEATH_IDS = new Set(['fallen', 'accident', 'death_war', 'death_illness', 'death_clearance', 'death_disaster', 'death_mine', 'death_acute', 'death_unknown', 'abandoned']);


/* ── 人生总结：把一局的状态和日志压成一段可读的编年史 ── */
const SUMMARY_IMPORTANT = /战争|独立|政变|陷落|撤军|登基|被杀|刺杀|王冠|建国|废除|天灾|起义|革命|条约|合并|分裂|元首|皇帝|国王|大典|审判|清算|灾难|围城|封锁|迁移|迁徙/;

function summaryClean(text: string, max = 88): string {
  let s = String(text || '')
    .replace(/^(?:泰拉历\s*)?[0-9]{3,4}\s*年\s*(?:[春夏秋冬]|[0-9一二三四五六七八九十]+月)?\s*[，,：:]?\s*/, '')
    .replace(/^（第[0-9一二三四五六七八九十百]+阶段）\s*/, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (s.length > max) s = s.slice(0, max).replace(/[，。；、：\s]+$/, '') + '…';
  return s;
}

function summarySentence(text: string): string {
  const s = summaryClean(text);
  return s && !/[。！？…]$/.test(s) ? s + '。' : s;
}

function summaryBirth(s: State): string {
  const race = s.race && s.race.n ? s.race.n : '';
  const gender = s.gender === '女' ? '女孩' : '男孩';
  const who = race + gender;
  const family = s.family
    ? (s.family === '山民' ? '山民家庭' : s.family + '家')
    : (s.estate === '贵族' ? '贵族之家' : s.estate === '贫民' ? '贫苦人家' : '平民之家');
  const place = s.birthCountry + (s.birthDistrict ? '·' + s.birthDistrict : '');
  return `${s.name}于泰拉历${s.birthYear}年，在${place}，作为${who}出生于${family}。`;
}

function summaryCareers(s: State): string {
  const seq: string[] = [];
  const add = (v: string) => {
    const x = String(v || '').trim();
    if (x && x !== '无业' && x !== '退休' && seq[seq.length - 1] !== x) seq.push(x);
  };
  for (const e of s.log) {
    if (e.kind !== 'milestone') continue;
    const m = /你转行了：(.+?) → (.+)/.exec(e.text);
    if (m) { add(m[1]); add(m[2]); }
  }
  if (s.has('retired')) add(s.retiredFrom || '');
  else add(s.career || '');
  if (!seq.length) {
    const c = s.careerName();
    if (c !== '无业' && c !== '退休') add(c);
  }
  const list = seq.slice(0, 5);
  if (!list.length) return '';
  if (list.length === 1) return `一生以${list[0]}为业。`;
  return `曾以${list.join('、')}的身份工作。`;
}

function summaryCampaigns(s: State): string {
  const ids = new Set<string>();
  for (const tr of s.trace || []) if (tr.campaign) ids.add(tr.campaign);
  if (s.campaign) ids.add(s.campaign.id);
  const names = [...ids].map(id => CAMPAIGNS[id] && CAMPAIGNS[id].name).filter(Boolean) as string[];
  if (!names.length) return '';
  /* 战役名是活动标题，直接塞进人生总结很像在报菜名。这里只保留「经历过几场风波」的叙述，
     具体战役由事件/档案里的行动记录承担。 */
  return names.length === 1 ? '曾卷入一场被写进史书的风波。' : `曾卷入${names.length}场被写进史书的风波。`;
}

interface SummaryTimelineItem { year: number; month: number; age: number; text: string; }

function summaryChoiceCount(s: State): string {
  const n = (s.trace || []).filter(t => t.choice).length;
  return n ? `一生做过${n}次选择。` : '';
}

function summaryChoiceItems(s: State): SummaryTimelineItem[] {
  const traces = (s.trace || []).filter(t => t.choice);
  if (!traces.length) return [];
  const picked: typeof traces = [];
  const seen = new Set<string>();
  const add = (t: typeof traces[number]) => {
    const key = t.year + ':' + t.eventId + ':' + t.choice;
    if (seen.has(key) || picked.length >= 4) return;
    seen.add(key);
    picked.push(t);
  };
  for (const t of traces) if (t.campaign) { add(t); break; }
  const PIVOT = /conscript|army_pick|army_rebellion|army_bloodpeak|war_front|ursus_officer|ursus_purge|blade_select|blade_trial|blade_after_empire|blade_rebel_legion|blade_chernobog|blade_1102/;
  for (const t of traces) if (!t.campaign && PIVOT.test(t.eventId)) add(t);
  add(traces[traces.length - 1]);
  return picked.map(t => {
    const where = summaryTraceContext(t, s);
    return {
      year: t.year,
      month: t.month || 1,
      age: t.age,
      text: `${where ? where + '，' : ''}你选择「${summaryClean(t.choice || '', 26).replace(/[。；，、]+$/, '')}」`
    };
  });
}

function summaryEventItems(s: State): SummaryTimelineItem[] {
  const all = s.log.filter(e => (e.kind === 'worldSelf' || e.kind === 'world') && e.year > s.birthYear && e.age > 0 && e.year <= s.year && e.text);
  /* 先本国的 worldSelf，再本国的普通记录；只有本国没有可写内容时才从外国事件补。
     战役/大典这类本国大事由 SUMMARY_IMPORTANT 命中，排在最前。 */
  const own = all.filter(e => e.kind === 'worldSelf');
  const foreign = all.filter(e => e.kind === 'world');
  const picks: typeof all = [];
  for (const e of own) if (SUMMARY_IMPORTANT.test(e.text)) { picks.push(e); if (picks.length >= 2) break; }
  if (picks.length < 2) for (const e of own) if (!picks.includes(e)) { picks.push(e); if (picks.length >= 2) break; }
  /* 本国至少有一条可写记录时，不再用外国新闻凑数；只有完全没有本国记录才补外国。 */
  if (!picks.length && foreign.length) picks.push(foreign[0]);
  return picks.map(e => ({
    year: e.year,
    month: e.month || 1,
    age: e.age,
    text: summarySentence(e.text)
  }));
}

function summaryTimeline(s: State): string {
  const items = [...summaryChoiceItems(s), ...summaryEventItems(s)]
    .sort((a, b) => a.year - b.year || a.month - b.month);
  return items.map(x => {
    const text = /[。！？…]$/.test(x.text) ? x.text : x.text + '。';
    return `泰拉历${x.year}年，${x.age}岁时，${text}`;
  }).join('');
}

function summaryCause(cause: string): string {
  if (!cause) return '';
  if (/寿终|老死/.test(cause)) return '衰老';
  return cause.replace(/^死于/, '').replace(/^死在/, '').replace(/[。！？]+$/, '');
}

function summaryDeath(s: State): string {
  if (s.has('abandoned')) return `故事停在泰拉历${s.year}年，${s.age}岁。`;
  if (s.deathCause === '此后的事，史书上还没有写') return '';
  if (!s.alive) {
    const raw = s.deathCause || '';
    if (/^(死在|阵亡|战死|牺牲|倒在)/.test(raw)) return `泰拉历${s.year}年，${s.age}岁时，你${raw}。`;
    const cause = summaryCause(raw);
    return `泰拉历${s.year}年，${s.age}岁时，你去世了。${cause ? '死因是' + cause + '。' : ''}`;
  }
  return `故事停在泰拉历${s.year}年，${s.age}岁。`;
}

function summaryFuture(s: State): string {
  if (s.alive || s.has('abandoned') || s.deathCause === '此后的事，史书上还没有写') return '';
  const future: typeof TIMELINE = [];
  let prev = s.year;
  for (const t of TIMELINE) {
    if (t.personal || t.y <= prev || t.y > 1103 || !SUMMARY_IMPORTANT.test(t.t)) continue;
    future.push(t);
    prev = t.y;
    if (future.length >= 2) break;
  }
  prev = s.year;
  return future.map((t, i) => {
    const gap = t.y - prev;
    prev = t.y;
    return `${i === 0 ? '其' : '又过了'}${gap}年后的泰拉历${t.y}年，${summarySentence(t.t)}`;
  }).join('');
}

function summaryClause(text: string, max = 36): string {
  const s = summaryClean(text, max * 2);
  const parts = s.match(/[^。；]+[。；]?/g) || [s];
  let out = '';
  for (const part of parts) {
    if (out && out.length + part.length > max) break;
    out += part;
    if (out.length >= max * 0.75) break;
  }
  return summaryClean(out || s, max).replace(/[。；，、]+$/, '');
}

function summaryTraceContext(t: State['trace'][number], s: State): string {
  if (t.campaign) {
    const camp = CAMPAIGNS[t.campaign];
    if (!camp) return '';
    const label = /战役|事件|行动$/.test(camp.name) ? camp.name : camp.name + '战役';
    const m = /^camp_.+_(\d+)$/.exec(t.eventId);
    const stage = m ? camp.stages[Number(m[1])] : null;
    const detail = stage ? summaryClause(stage.text, 30) : '';
    return detail ? `在${label}中，${detail}` : `在${label}中`;
  }
  const ev = EVENTS.find(e => e.id === t.eventId);
  if (!ev) return '';
  try {
    const txt = typeof ev.text === 'function' ? ev.text(s) : String(ev.text || '');
    return summaryClause(txt, 36);
  } catch {
    return '';
  }
}

function makeLifeSummary(s: State): string {
  return [summaryBirth(s), summaryCareers(s), summaryCampaigns(s), summaryChoiceCount(s), summaryTimeline(s), summaryDeath(s), summaryFuture(s)]
    .filter(Boolean).join('');
}

export function makeEnding(s: State): Ending {
  let e: { title: string; text: string } | null = null;
  const deathOnly = !s.alive && s.deathCause !== POSTCANON_CAUSE;
  for (const x of ENDINGS) {
    if (deathOnly && !DEATH_IDS.has(x.id)) continue;
    try { if (x.test(s)) { e = { title: x.title, text: x.text }; break; } } catch (err) { /* 跳过坏规则 */ }
  }
  if (!e) {
    e = BY_CAUSE[s.deathCause] || {
      title: s.alive ? '仍在路上' : '普通的终点',
      text: s.deathCause ? `你死于${s.deathCause}。` : '你还活着，故事没有结束。'
    };
  }

  /* 分数：把各项折算成一个更大的数字，不做字母评级 */
  const score = Math.round(
    s.stats.fame * 6 + s.stats.wealth * 12 + s.age * 4 +
    (s.careerTier + 1) * 45 + (s.has('elite') ? 120 : 0) +
    (s.stats.arts + s.stats.know) * 1.6 + s.stats.will * 1.2
  );
  const rank = '';

  return {
    title: e.title,
    text: e.text,
    score,
    rank: '',
    rankText: '',
    career: s.careerName(),
    age: s.age,
    year: s.year,
    summary: makeLifeSummary(s)
  };
}
