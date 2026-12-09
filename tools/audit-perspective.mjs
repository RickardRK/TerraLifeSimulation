/* 视角一致性抽查：把每场战役 × 每个职业都过一遍，看看给出的选项有没有「与你身份不符」的说辞。
   用法：node tools/audit-perspective.mjs */
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';
import { CAREERS } from '../dist/data/career/careers.js';
import { campaignPerspective } from '../dist/data/career/perspective.js';

/* 阵营词：玩家不属于这个阵营时，选项里出现「去给X报信」这类话就不对 */
const FACTIONS = ['深池', '整合运动', '自救军', '格拉斯哥帮', '王庭'];

/* 职业 → 所属阵营（用于判断自称） */
const BELONGS = {
  '深池': '深池',
  '整合运动': '整合运动',
  '自救军': '自救军'
};

const problems = [];
for (const [id, c] of Object.entries(CAMPAIGNS)) {
  for (const career of Object.keys(CAREERS)) {
    const mine = BELONGS[career] || '';
    const persp = campaignPerspective(c, career);
    for (let i = 0; i < c.stages.length; i++) {
      const st = c.stages[i];
      const list = (st.choicesBy && st.choicesBy[persp]) || st.choices;
      for (const ch of list) {
        for (const f of FACTIONS) {
          if (!ch.t.includes(f) || f === mine) continue;
          /* 只挑真正冲突的写法：给某阵营报信、为某阵营办事、加入某阵营 */
          if (/(给|向|替)[^，。]{0,8}(报信|汇报|通风|办事)/.test(ch.t) || /加入/.test(ch.t)) {
            problems.push(`${id}#${i + 1} [${career}] 选项「${ch.t}」提到 ${f}，但你不属于它`);
          }
        }
      }
    }
  }
}

/* 另一项：不能出现「去当前所在地」的选项 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices } from '../dist/engine/index.js';
const PLACES = ['伦蒂尼姆','小丘郡','卡拉顿','圣骏堡','切尔诺伯格','开斯特','高多汀','乡下','泽尔格勒'];
for (const ev of EVENTS) {
  for (const place of PLACES) {
    const st = createLife({ seed: 'auditp', place });
    st.place = place; st.age = 20; st.year = 1098; st.month = 5;
    if (ev.cond && !ev.cond(st)) continue;
    for (const c of resolveChoices(ev, st)) {
      if (c.t === '去' + place || c.t === '回' + place) {
        problems.push(`${ev.id} 在 ${place} 时仍出现「${c.t}」`);
      }
    }
  }
}

const uniq = [...new Set(problems)];
console.log(`检查 ${Object.keys(CAMPAIGNS).length} 场战役 × ${Object.keys(CAREERS).length} 个职业`);
if (!uniq.length) {
  console.log('✓ 没有发现视角冲突');
} else {
  console.log(`✗ 发现 ${uniq.length} 处：`);
  uniq.slice(0, 40).forEach(p => console.log('  ' + p));
}
