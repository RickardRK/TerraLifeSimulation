import { createLife } from '../dist/engine/index.js';
import { renderMap } from '../dist/ui/map.js';
import { MAP_NODES, MAP_EDGES } from '../dist/data/world/map.js';
import { MAP_ICON_URSUS } from '../dist/data/world/mapIcons.js';
const p = [];
if (MAP_NODES.length < 40) p.push('地图节点过少：' + MAP_NODES.length);
if (!MAP_ICON_URSUS.startsWith('data:image/png;base64,')) p.push('国家图标没有内联');
for (const [country, place] of [['乌萨斯','圣骏堡'],['维多利亚','伦蒂尼姆'],['谢拉格','图里卡姆']]) {
  const s = createLife({ country, seed: 'map-test-' + country, birthYear: 1075 });
  s.place = place; s.district = place; s.year = 1098; s.month = 6;
  const full = renderMap(s);
  const local = renderMap(s, true);
  if (!full.includes('<svg')) p.push(country + ' 全图没有 SVG');
  if (!full.includes('data:image/png;base64,')) p.push(country + ' 全图没有国家图标');
  if (!local.includes('viewBox="') || local.includes('viewBox="0 0 900 590"')) p.push(country + ' 本地图没有裁剪 viewBox');
  if (!full.includes(place)) p.push(country + ' 全图没有当前位置：' + place);
  if (!local.includes(place)) p.push(country + ' 本地图没有当前位置：' + place);
}
for (const e of MAP_EDGES) {
  if (!MAP_NODES.some(n => n.id === e.a) || !MAP_NODES.some(n => n.id === e.b)) p.push('地图边指向不存在的节点：' + e.a + ' → ' + e.b);
}

/* 历史节点：新建/废墟要随年份变化 */
{
  const mk = (year) => { const s = createLife({ country:'乌萨斯', seed:'map-history-'+year, birthYear:1060 }); s.year=year; s.age=year-1060; s.place='圣骏堡'; return s; };
  const y1090 = renderMap(mk(1090));
  const y1101 = renderMap(mk(1101));
  const y1103 = renderMap(mk(1103));
  if (y1090.includes('泽尔格勒')) p.push('1090 年地图提前显示泽尔格勒');
  if (!y1101.includes('泽尔格勒')) p.push('1101 年地图缺少泽尔格勒');
  if (!y1103.includes('泽尔格勒（废墟）')) p.push('1103 年地图没有泽尔格勒废墟');
  const y1096 = renderMap(mk(1096));
  const y1097 = renderMap(mk(1097));
  if (y1096.includes('切尔诺伯格（废墟）')) p.push('1096 年地图过早显示切尔诺伯格废墟');
  if (!y1097.includes('切尔诺伯格（废墟）')) p.push('1097 年地图没有切尔诺伯格废墟');
}
/* 谢拉格：蔓珠院、两个有名关口、标签去前缀 */
{
  const s = createLife({ country:'谢拉格', seed:'map-kjerag-2', birthYear:1075 }); s.year=1098; s.age=23; s.place='图里卡姆';
  const local = renderMap(s, true);
  if (!local.includes('蔓珠院')) p.push('谢拉格本地图缺少蔓珠院');
  if (!local.includes('布里格')) p.push('谢拉格本地图缺少布里格关口');
  if (!local.includes('货栈')) p.push('谢拉格本地图缺少布朗陶货栈');
  if (local.includes('图里卡姆工业区')) p.push('谢拉格地图仍显示带前缀的工业区标签');
}
/* 维多利亚：通用地点落在公爵领中心 */
{
  const s = createLife({ country:'维多利亚', seed:'map-duchy-2', birthYear:1070 }); s.year=1098; s.age=28; s.place='某座移动城市'; s.district='温德米尔·某座移动城市';
  const local = renderMap(s, true);
  if (!local.includes('温德米尔')) p.push('维多利亚本地图缺少公爵领标签');
  if (!local.includes('map-duchy current')) p.push('维多利亚本地图没有高亮当前公爵领');
}

if (p.length) { console.log('✗ 地图回归'); for (const x of p) console.log(' · ' + x); process.exit(1); }
console.log('✓ 地图回归通过：节点/边/当前标记/本地视图/PRTS 图标');
