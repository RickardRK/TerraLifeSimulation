/* 专名核对：逐个查我们使用的专有名词是否出现在官方剧情语料里。
   语料：corpus/text_data.json（ArknightsSearch 导出，zh_CN）
   用法：node tools/canon-check.mjs */
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FILE = join(ROOT, 'corpus', 'text_data.json');
if (!existsSync(FILE)) {
  console.log('缺少 corpus/text_data.json，先运行 tools/fetch-corpus.ps1');
  process.exit(0);
}
const raw = readFileSync(FILE, 'utf8');
const corpus = JSON.parse(raw.charCodeAt(0) === 0xFEFF ? raw.slice(1) : raw).zh_CN;
const chapters = Object.entries(corpus);

/* 我们在正文里用到的专名（人工维护：新增专名时往这里加） */
const NAMES = [
  // 人物
  '塔露拉', '图林', '米拉娜', '雷尔金', '阿丽娜', '霜星', '九', '弑君者', '爱德华', '雅特利亚斯',
  '费奥多尔', '沃尔金娜', '叶莉莎', '纳斯塔霞', '伊戈尔', '索尼娅', '真理', '伯塔尼', '特辖局', '扎莫列斯',
  // 组织与势力
  '整合运动', '罗德岛', '巴别塔', '莱茵生命', '喀兰贸易', '企鹅物流', '黑钢',
  '皇帝的利刃', '内卫', '纠察', '圣愚', '第一集团军', '第三集团军', '第四集团军', '第五集团军', '第六集团军', '第八集团军',
  // 地名
  '乌萨斯', '切尔诺伯格', '圣骏堡', '泽尔格勒', '布列斯克', '远北矿区', '乌卡边境',
  '卡西米尔', '维多利亚', '莱塔尼亚', '拉特兰', '谢拉格', '萨米', '伊比利亚', '哥伦比亚',
  '玻利瓦尔', '卡兹戴尔', '雷姆必拓', '阿戈尔', '萨尔贡', '叙拉古', '龙门', '伦蒂尼姆',
  // 器物与概念
  '石棺', '源石', '矿石病', '天灾', '大叛乱', '血峰', '万国峰会', '大地巡旅', '皇帝的利刃'
];

let hit = 0;
const miss = [];
for (const name of NAMES) {
  let count = 0;
  let sample = '';
  for (const [, text] of chapters) {
    if (!text || !text.includes(name)) continue;
    count++;
    if (!sample) {
      const i = text.indexOf(name);
      sample = text.slice(Math.max(0, i - 24), i + 36).replace(/\s+/g, ' ');
    }
  }
  if (count) { hit++; console.log(`✓ ${name.padEnd(8)} 出现于 ${count} 章　${sample}`); }
  else { miss.push(name); console.log(`✗ ${name.padEnd(8)} 未在语料中出现`); }
}

console.log(`\n共 ${NAMES.length} 个专名：命中 ${hit}，未命中 ${miss.length}`);
if (miss.length) console.log('未命中：' + miss.join('、'));
console.log('未命中的含义：要么是我们自造的词（无名小镇、泽尔格勒郊区之类），要么是写错了名字。');
