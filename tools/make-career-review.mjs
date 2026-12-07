#!/usr/bin/env node
/* 生成单个职业的紧凑 review packet。
   用法：node tools/make-career-review.mjs --career=clerk
   输出：docs/review/<career>.md
   目的：代理只读一个文件，不再读整个项目。 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const careerArg = (args.find(a => a.startsWith('--career=')) || '').split('=')[1] || 'clerk';
const CAREERS = {
  clerk: { local: '公司职员', chain: 'docs/谢拉格职业链-公司职员.md' },
  worker: { local: '工人', chain: 'docs/谢拉格职业链-工人.md' },
  merchant: { local: '商人', chain: 'docs/谢拉格职业链-商人.md' },
  monk: { local: '修士', chain: 'docs/谢拉格职业链-修士.md' },
  herder: { local: '牧民', chain: 'docs/谢拉格职业链-牧民.md' },
  hunter: { local: '猎人', chain: 'docs/谢拉格职业链-猎人.md' },
  guard: { local: '卫士', chain: 'docs/谢拉格职业链-卫士.md' }
};
const cfg = CAREERS[careerArg];
if (!cfg) {
  console.error('未知职业目录：' + careerArg);
  process.exit(2);
}
const careerDir = join(ROOT, 'src/data/packs/kjerag/events/careers', careerArg);
if (!existsSync(careerDir)) {
  console.error('职业目录不存在：' + careerDir);
  process.exit(2);
}
const files = ['tier1.ts', 'tier2.ts', 'tier3.ts']
  .map(f => join(careerDir, f))
  .filter(existsSync);
const sources = files.map(f => {
  const rel = f.replace(ROOT + '\\', '').replaceAll('\\', '/');
  return '### ' + rel + '\n\n```ts\n' + readFileSync(f, 'utf8') + '\n```';
}).join('\n\n');
const all = files.map(f => readFileSync(f, 'utf8')).join('\n');
const ids = [...new Set([...all.matchAll(/id:'([^']+)'/g)].map(m => m[1]))];
const flagsSet = [...new Set([...all.matchAll(/s\.flag\('([^']+)'\)/g)].map(m => m[1]))];
const flagsRead = [...new Set([...all.matchAll(/s\.has\('([^']+)'\)/g)].map(m => m[1]))];
const chainPath = join(ROOT, cfg.chain);
const chain = existsSync(chainPath) ? readFileSync(chainPath, 'utf8') : '（还没有职业链文档）';
const out = `# Review Packet：${cfg.local}

> 只审这一个职业。不要读整个项目，不要改文件。  
> 输出格式：第一行 PASS 或 FAIL；FAIL 时最多 3 条 blocker；每条写 event id + 问题 + 一句话改法。

## 一、职业链

${chain}

## 二、事件清单

${ids.map(id => '- ' + id).join('\n')}

## 三、Flag 读写表

- 写入：${flagsSet.length ? flagsSet.map(x => '`' + x + '`').join('、') : '无'}
- 读取：${flagsRead.length ? flagsRead.map(x => '`' + x + '`').join('、') : '无'}
- 没有被读取的写入：${flagsSet.filter(x => !flagsRead.includes(x)).map(x => '`' + x + '`').join('、') || '无'}

## 四、谢拉格人物窗口

- 恩希欧迪斯 / 诺希斯 / 锏：1090–1101
- 菈塔托丝：1101 前后按假死线
- 恩雅：1097 大典后
- 魏斯 / 角峰 / 恩希亚：1090 后，按身份出场

## 五、气质硬规则

- 谢拉格不是通用职场/宫斗；写雪线、三族、蔓珠院、铁路、货栈、驮兽、经卷、面子
- 三族至少要有具体利益，不是货物标签
- 核心人物只做事件 NPC，不替代玩家
- 早期可等，后期要有 late 版本
- 失业/转职必须让玩家在选项里看懂

## 六、必答四问

1. 玩家知道自己在干什么吗？哪一步会困惑？
2. 三个选择有参与感吗？有没有假选项/只能看数值？
3. 这条线无聊吗？哪一段像报表？
4. 恩希欧迪斯/诺希斯等人物 OOC 吗？他们是否影响选择？

## 七、事件源码

${sources}
`;
mkdirSync(join(ROOT, 'docs/review'), { recursive: true });
const outPath = join(ROOT, 'docs/review', careerArg + '.md');
writeFileSync(outPath, out, 'utf8');
console.log('review packet →', outPath);
console.log('events', ids.length, '| flags set', flagsSet.length, '| flags read', flagsRead.length);
