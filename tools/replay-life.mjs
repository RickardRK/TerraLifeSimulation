/* 回放一局：读取 UI「复制回放 JSON」或 tests/fixtures 里的 {seed,country,name,gender,choices}。
   用法：node tools/replay-life.mjs tests/fixtures/xxx.json [输出日志.json] */
import { readFileSync, writeFileSync } from 'node:fs';
import { createLife, tick, resolveChoices, choose, choiceIdFor } from '../dist/engine/index.js';

export function replayLife(data) {
  const s = createLife({
    country: data.country,
    seed: data.seed,
    birthYear: data.birthYear
    /* name/gender 不传入：原局的名字/性别也是由 seed 消耗 RNG 生成的，传入会少消耗两次随机数，后续事件全部错位 */
  });
  let i = 0;
  let guard = 0;
  while (s.alive && guard++ < 12000) {
    const r = tick(s);
    if (r.kind !== 'event') continue;
    const list = resolveChoices(r.ev, s);
    if (!list.length) { s.pending = null; continue; }
    const want = data.choices[i];
    if (!want) break;
    if (want.id && want.id !== r.ev.id) {
      throw new Error('回放事件不一致：第 ' + (i + 1) + ' 个选择期望 ' + want.id + '，实际 ' + r.ev.id);
    }
    for (let d = 0; d < (want.draws || 0); d++) s.rng();
    let idx = -1;
    if (want.choiceId) idx = list.findIndex((c, i) => (c.id || choiceIdFor(r.ev.id, i)) === want.choiceId);
    if (idx < 0) idx = list.findIndex(c => c.t === want.choice);
    if (idx < 0) {
      throw new Error('回放选项不存在：' + r.ev.id + ' 中的「' + want.choice + '」');
    }
    choose(s, idx, list);
    i++;
  }
  if (i !== data.choices.length) {
    throw new Error('回放提前结束：只消费了 ' + i + '/' + data.choices.length + ' 个选择');
  }
  return s;
}

const file = process.argv[2];
if (file) {
  const data = JSON.parse(readFileSync(file, 'utf8'));
  const s = replayLife(data);
  const campaigns = [...new Set(s.trace.filter(t => t.campaign).map(t => t.campaign))];
  console.log(JSON.stringify({
    seed: s.seed,
    country: s.country,
    age: s.age,
    year: s.year,
    career: s.career,
    place: s.place,
    choices: data.choices.length,
    trace: s.trace.length,
    campaigns
  }, null, 2));
  if (process.argv[3]) {
    writeFileSync(process.argv[3], JSON.stringify({ meta: { seed: data.seed, age: s.age, campaigns }, trace: s.trace, log: s.log }, null, 2));
  }
}
