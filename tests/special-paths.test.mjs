/* 特殊路径回归：这几条都是玩家实际跑出来的问题，防止以后改文案/条件时再断。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';

import { placesAt } from '../dist/data/world/misc.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';
import { campaignPerspective } from '../dist/data/career/perspective.js';

const problems = [];
const fail = (m) => problems.push(m);

function mk(country, seed, birthYear, career, place, year, month, age) {
  const s = createLife({ country, seed, birthYear });
  s.career = career; s.careerTier = 0; s.careerCountry = country;
  s.place = place; s.district = place; s.settlement = 'town';
  s.age = age; s.year = year; s.month = month;
  return s;
}

/* 1) 深池：1098.11 在伦蒂尼姆也必须能接上纳斯尔纱还火战役 */
{
  const s = mk('维多利亚', 'special-dp', 1076, '深池', '伦蒂尼姆', 1098, 11, 22);
  const ev = EVENTS.find(e => e.id === 'deep_pool_nasrsha');
  if (!ev) fail('缺少 deep_pool_nasrsha');
  else if (!ev.cond(s)) fail('深池在伦蒂尼姆 1098.11 无法触发 deep_pool_nasrsha');
  else {
    const ch = resolveChoices(ev, s);
    const i = ch.findIndex(c => c.t.includes('跟着队伍去纳斯尔纱'));
    if (i < 0) fail('deep_pool_nasrsha 没有「跟着队伍去纳斯尔纱」');
    else {
      s.pending = ev; choose(s, i, ch);
      if (!s.campaign || s.campaign.id !== 'tara_coup') fail('深池没有进入 tara_coup 战役');
      if (s.place !== '纳斯尔纱') fail('深池没有把地点带到纳斯尔纱');
    }
  }
}

/* 2) 调令不能把维多利亚人送去乌萨斯地名（苔原等） */
{
  const s = mk('维多利亚', 'special-transfer', 1070, '工人', '卡拉顿', 1099, 6, 29);
  const ev = EVENTS.find(e => e.id === 'career_transfer');
  if (!ev) fail('缺少 career_transfer');
  else {
    const ch = resolveChoices(ev, s);
    const i = ch.findIndex(c => c.t === '服从调令');
    if (i < 0) fail('career_transfer 没有「服从调令」');
    else {
      s.pending = ev; choose(s, i, ch);
      const vic = placesAt('维多利亚', s.year);
      if (!vic.includes(s.place)) fail('调令把维多利亚人送去了非维多利亚地点：' + s.place);
    }
  }
}

/* 3) 内卫已在圣骏堡时，也能进入皇宫战役 */
{
  const s = mk('乌萨斯', 'special-blade', 1068, '内卫', '圣骏堡', 1102, 2, 34);
  const ev = EVENTS.find(e => e.id === 'blade_1102');
  if (!ev) fail('缺少 blade_1102');
  else if (!ev.cond(s)) fail('内卫在圣骏堡 1102.2 无法触发 blade_1102');
  else {
    const ch = resolveChoices(ev, s);
    const i = ch.findIndex(c => /回圣骏堡|进宫/.test(c.t));
    if (i < 0) fail('blade_1102 没有可进入皇宫的选项');
    else {
      s.pending = ev; choose(s, i, ch);
      if (!s.campaign || s.campaign.id !== 'blade_camp') fail('内卫没有进入 blade_camp 战役');
    }
  }
}


/* 4) 深池从塔拉也能进入联合战役，并拿到 deep 视角 */
{
  const s = mk('维多利亚', 'special-dp-joint', 1076, '深池', '小丘郡', 1098, 7, 22);
  const ev = EVENTS.find(e => e.id === 'vic_joint_1098');
  if (!ev) fail('缺少 vic_joint_1098');
  else if (!ev.cond(s)) fail('深池在小丘郡 1098.7 无法触发联合战役入口');
  else {
    const ch = resolveChoices(ev, s);
    const i = ch.findIndex(c => c.t.includes('上街去'));
    if (i < 0) fail('vic_joint_1098 没有「上街去」选项');
    else {
      s.pending = ev; choose(s, i, ch);
      if (!s.campaign || s.campaign.id !== 'londinium_joint') fail('深池没有进入 londinium_joint');
      if (s.place !== '伦蒂尼姆') fail('深池进入联合战役后不在伦蒂尼姆');
      const persp = campaignPerspective(CAMPAIGNS.londinium_joint, '深池', s);
      if (persp !== 'deep') fail('深池的联合战役视角不是 deep：' + persp);
      const st = CAMPAIGNS.londinium_joint.stages[0];
      if (!st.choicesBy || !st.choicesBy.deep) fail('londinium_joint 第一段没有 deep 选项');
    }
  }
}

/* 5) 联合战役入口：军人送家人进入；市民留在家只记录，不强行拉进战役 */
{
  const s = mk('维多利亚', 'special-joint-military', 1075, '军人', '卡拉顿', 1098, 7, 23);
  const ev = EVENTS.find(e => e.id === 'vic_joint_1098');
  if (!ev) fail('缺少 vic_joint_1098');
  else if (!ev.cond(s)) fail('军人 1098.7 在外地无法触发联合战役入口');
  else {
    const ch = resolveChoices(ev, s);
    const i = ch.findIndex(c => c.t.includes('家里人'));
    if (i < 0) fail('军人版 vic_joint_1098 缺少「先把家里人送出城，再归队」');
    else {
      s.pending = ev; choose(s, i, ch);
      if (!s.campaign || s.campaign.id !== 'londinium_joint') fail('军人送家人后没有进入 londinium_joint');
      if (s.place !== '伦蒂尼姆') fail('军人送家人后不在伦蒂尼姆');
    }
  }
}
{
  const s = mk('维多利亚', 'special-joint-civil', 1075, '工人', '伦蒂尼姆', 1098, 7, 23);
  const ev = EVENTS.find(e => e.id === 'vic_joint_1098');
  if (!ev) fail('缺少 vic_joint_1098');
  else if (!ev.cond(s)) fail('市民 1098.7 在伦蒂尼姆无法触发联合战役入口');
  else {
    const ch = resolveChoices(ev, s);
    const i = ch.findIndex(c => c.t.includes('留在家里'));
    if (i < 0) fail('市民版 vic_joint_1098 缺少「留在家里，把门关好」');
    else {
      s.pending = ev; choose(s, i, ch);
      if (s.campaign) fail('市民留在家里却被拉进 londinium_joint');
      if (!s.has('skipped_londinium')) fail('市民留在家里没有记录 skipped_londinium');
      if (s.place !== '伦蒂尼姆') fail('市民留在家里后地点被改动');
    }
  }
}

/* 6) 军人不应再被市民视角的 1098 战争抉择找上门 */
{
  const s = mk('维多利亚', 'special-war-filter', 1075, '军人', '卡拉顿', 1098, 5, 23);
  const ev = EVENTS.find(e => e.id === 'vic_war_1098');
  if (!ev) fail('缺少 vic_war_1098');
  else if (ev.cond(s)) fail('军人仍会触发市民视角的 vic_war_1098');
}

/* 6b) 军人不应再触发「城防征用民居、招短工」的市民事件 */
{
  const s = mk('维多利亚', 'special-levy-filter', 1075, '军人', '温德米尔', 1100, 5, 25);
  const ev = EVENTS.find(e => e.id === 'tag_military_levy');
  if (!ev) fail('缺少 tag_military_levy');
  else if (ev.cond(s)) fail('军人仍会触发市民视角的 tag_military_levy');
}

/* 6c) 「有几条路」是青年择城事件，不能拖到 1100/25 岁还刷 */
{
  const s = mk('维多利亚', 'special-move-age', 1075, '流民', '小丘郡', 1100, 5, 25);
  const ev = EVENTS.find(e => e.id === 'vic_move');
  if (!ev) fail('缺少 vic_move');
  else if (ev.cond(s)) fail('26 岁 / 1100 年仍会触发青年择城 vic_move');
}

/* 7) 外勤干员不应再触发普通市民的搬家事件 */
{
  const s = mk('维多利亚', 'special-move-filter', 1075, '干员', '小丘郡', 1100, 5, 25);
  const ev = EVENTS.find(e => e.id === 'vic_move');
  if (!ev) fail('缺少 vic_move');
  else if (ev.cond(s)) fail('干员仍会触发市民视角的 vic_move');
}

/* 8) 深池打完联合战役、选择回塔拉后，身份不能洗成流民；11 月必须能接上 tara_coup */
{
  const s = mk('维多利亚', 'special-dp-chain', 1076, '深池', '伦蒂尼姆', 1098, 10, 22);
  const last = CAMPAIGNS.londinium_joint.stages[CAMPAIGNS.londinium_joint.stages.length - 1];
  const ch = last.choicesBy && last.choicesBy.deep && last.choicesBy.deep.find(c => c.t === '回塔拉去');
  if (!ch) fail('londinium_joint 最后一段没有深池的「回塔拉去」');
  else {
    ch.r(s);
    if (s.career !== '深池') fail('深池打完联合战役回塔拉后职业变成了 ' + s.career + '，应仍为深池');
    if (s.place !== '小丘郡') fail('深池回塔拉后不在小丘郡');
    s.year = 1098; s.month = 11; s.age = 23;
    const ev = EVENTS.find(e => e.id === 'deep_pool_nasrsha');
    if (!ev) fail('缺少 deep_pool_nasrsha');
    else if (!ev.cond(s)) fail('深池回塔拉后 1098.11 无法触发 deep_pool_nasrsha');
    else {
      const list = resolveChoices(ev, s);
      const i = list.findIndex(c => c.t.includes('跟着队伍去纳斯尔纱'));
      if (i < 0) fail('deep_pool_nasrsha 缺少「跟着队伍去纳斯尔纱」');
      else {
        s.pending = ev; choose(s, i, list);
        if (!s.campaign || s.campaign.id !== 'tara_coup') fail('深池回塔拉后没有进入 tara_coup 战役');
      }
    }
  }
}

/* 8b) 联合战役结束后，深池的巡街战役不能倒着开回 1098.8 */
{
  const s = mk('维多利亚', 'special-dp-call-guard', 1076, '深池', '小丘郡', 1098, 10, 22);
  s.fired.add('fought_1098'); s.flags.add('fought_1098');
  const ev = EVENTS.find(e => e.id === 'deep_pool_call');
  if (!ev) fail('缺少 deep_pool_call');
  else if (ev.cond(s)) fail('联合战役结束后 deep_pool_call 仍会倒回 1098.8 开战役');
}

/* 9) 深池解散后的余波只能发生在 1099，不能拖到 1100 */
{
  const late = mk('维多利亚', 'special-dp-after-late', 1075, '流民', '小丘郡', 1099, 3, 24);
  late.flags.add('deep_pool');
  const early = mk('维多利亚', 'special-dp-after-early', 1075, '流民', '小丘郡', 1098, 12, 23);
  early.flags.add('deep_pool');
  const ev = EVENTS.find(e => e.id === 'deep_pool_after');
  if (!ev) fail('缺少 deep_pool_after');
  else {
    if (ev.cond(late)) fail('deep_pool_after 仍会在 1100 年触发');
    if (!ev.cond(early)) fail('deep_pool_after 在 1099 年无法触发');
  }
}

/* 10) 还火仪式之后，通用「要办还火仪式」事件不应再来一次 */
{
  const s = mk('维多利亚', 'special-nasrsha-call', 1075, '深池', '小丘郡', 1098, 12, 23);
  s.flags.add('fought_1098');
  const ev = EVENTS.find(e => e.id === 'tara_nasrsha_call');
  if (!ev) fail('缺少 tara_nasrsha_call');
  else if (ev.cond(s)) fail('打过 tara_coup 后 tara_nasrsha_call 仍会再来一次');
}

/* 11) 已经求首领收回火后，fire_return_rite 不能再触发 */
{
  const s = mk('维多利亚', 'special-fire-return', 1075, '深池', '小丘郡', 1099, 11, 24);
  s.flags.add('dp_fire'); s.flags.add('dp_fire_high');
  const ev = EVENTS.find(e => e.id === 'dead_mire_reckoning');
  if (!ev) fail('缺少 dead_mire_reckoning');
  else {
    const ch = resolveChoices(ev, s);
    const i = ch.findIndex(c => c.t.includes('守灵人') && c.t.includes('火'));
    if (i < 0) fail('dead_mire_reckoning 缺少「去找守灵人，把火还回去」');
    else {
      s.pending = ev; choose(s, i, ch);
      if (s.flags.has('dp_fire')) fail('收回火后仍保留 dp_fire');
      const fire = EVENTS.find(e => e.id === 'fire_return_rite');
      if (fire && fire.cond(s)) fail('收回火后 fire_return_rite 仍会触发');
    }
  }
}

/* 12) 同一场 1098.11 纳斯尔纱：深池线和塔拉返乡线必须互斥 */
{
  const deep = mk('维多利亚', 'special-tara-overlap-deep', 1075, '深池', '小丘郡', 1098, 9, 23);
  const civilian = mk('维多利亚', 'special-tara-overlap-civil', 1075, '流民', '小丘郡', 1098, 9, 23);
  const ret = EVENTS.find(e => e.id === 'tara_return');
  if (!ret) fail('缺少 tara_return');
  else {
    if (ret.cond(deep)) fail('深池仍会触发塔拉返乡线 tara_return，可能与 tara_coup 双开');
    if (!ret.cond(civilian)) fail('普通塔拉流民无法触发 tara_return');
  }
}


/* 6) 整合运动：从维多利亚跟九回乌萨斯，必须能接泽尔格勒—圣骏堡战役，不能散成流民 */
{
  const s = mk('维多利亚', 'special-reunion-return', 1068, '整合运动', '伦蒂尼姆', 1098, 12, 21);
  s.flag('reunion'); s.flag('reunion_second'); s.flag('talulah'); s.flag('reunion_rescue');
  const ret = EVENTS.find(e => e.id === 'reunion_return_victoria');
  if (!ret || !ret.cond(s)) fail('整合运动 1098.12 在维多利亚无法触发 reunion_return_victoria');
  else {
    const ch = resolveChoices(ret, s);
    const i = ch.findIndex(c => c.t.includes('跟着回乌萨斯'));
    if (i < 0) fail('reunion_return 缺少「跟着回乌萨斯」');
    else {
      s.pending = ret; choose(s, i, ch);
      if (s.country !== '乌萨斯' || s.place !== '乌卡边境') fail('整合运动回乌萨斯后不在乌卡边境');
      if (!s.has('talulah')) fail('回乌萨斯后没有标记与塔露拉会合');
      s.year = 1102; s.month = 1; s.career = '整合运动'; s.place = '乌卡边境';
      const zg = EVENTS.find(e => e.id === 'zerograd_joint_entry');
      if (!zg || !zg.cond(s)) fail('回乌萨斯后无法接 1102 泽尔格勒合流');
      else {
        const zc = resolveChoices(zg, s);
        const zi = zc.findIndex(c => c.t.includes('跟塔露拉'));
        if (zi < 0) fail('zerograd_joint_entry 缺少跟塔露拉进城');
        else {
          s.pending = zg; choose(s, zi, zc);
          if (!s.campaign || s.campaign.id !== 'zerograd_joint') fail('没有进入 zerograd_joint');
          s.campaign = undefined; s.year = 1102; s.month = 2;
          const merged = EVENTS.find(e => e.id === 'reunion_merged_force');
          if (!merged || !merged.cond(s)) fail('泽尔格勒之后无法触发 reunion_merged_force');
          else {
            const mc = resolveChoices(merged, s);
            const mi = mc.findIndex(c => c.t.includes('圣骏堡'));
            if (mi < 0) fail('reunion_merged_force 缺少去圣骏堡');
            else {
              s.pending = merged; choose(s, mi, mc);
              s.year = 1102; s.month = 3;
              const tf = EVENTS.find(e => e.id === 'time_forward');
              if (!tf || !tf.cond(s)) fail('到圣骏堡后无法触发 time_forward');
              else {
                const tc = resolveChoices(tf, s);
                const ti = tc.findIndex(c => c.t.includes('上街'));
                if (ti < 0) fail('time_forward 缺少上街看');
                else { s.pending = tf; choose(s, ti, tc); if (!s.campaign || s.campaign.id !== 'forward') fail('没有进入圣骏堡 forward 战役'); }
              }
            }
          }
        }
      }
    }
  }
}

if (problems.length) {
  console.log('✗ 特殊路径回归问题：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 特殊路径回归通过：深池还火 / 调令 / 内卫 / 深池联合视角 / 战役入口兜底 / 军人市民事件过滤 / 深池战后还火链 / 塔拉双线互斥');
