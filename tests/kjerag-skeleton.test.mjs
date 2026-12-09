/* 谢拉格数据骨架：国家/地点/职业/人物活跃期，暂不开放为可玩国家。 */
import { COUNTRIES, PLAYABLE_COUNTRIES } from '../dist/data/core/countries.js';
import { CAREERS } from '../dist/data/career/careers.js';
import { LOCAL_CAREERS } from '../dist/data/career/careerTables.js';
import { placesAt } from '../dist/data/world/misc.js';
import { TIMELINE } from '../dist/data/core/timeline.js';
import { CANON_PLACES, CANON_PEOPLE, personAlive } from '../dist/data/core/canon.js';
import { createLife } from '../dist/engine/index.js';
const problems=[];
const c=COUNTRIES['谢拉格'];
if(!c)problems.push('缺少谢拉格国家配置');
else{
 if(!PLAYABLE_COUNTRIES.includes('谢拉格'))problems.push('谢拉格应已进入可玩列表');
 const places=placesAt('谢拉格',1101);
 for(const p of ['图里卡姆','圣山','蔓珠院','银心湖','弗根山','三号站台'])if(!places.includes(p))problems.push('placesAt 缺少 '+p);
 for(const id of c.careers)if(!CAREERS[id])problems.push('国家职业表含未知职业 '+id);
}
const local=LOCAL_CAREERS['谢拉格']||[];
if(local.length<6)problems.push('谢拉格本地职业太少');
for(const l of local){if(!CAREERS[l.id])problems.push('localCareer 未知职业 '+l.id);if(c&&!c.careers.includes(l.id))problems.push('国家 careers 未列出 '+l.id);}
const years=[1090,1097,1100,1101];
for(const y of years)if(!TIMELINE.some(e=>e.y===y&&(e.c||[]).includes('谢拉格')))problems.push('编年史缺少谢拉格 '+y);
if(!CANON_PLACES['图里卡姆']||!CANON_PLACES['三号站台'])problems.push('canon 地点缺少图里卡姆/三号站台');
if(personAlive('大长老',1102,1))problems.push('大长老 1102 仍被判断活着');
if(personAlive('烈夏',1099,1))problems.push('烈夏 1099 提前活跃');
if(!personAlive('烈夏',1100,1))problems.push('烈夏 1100 未活跃');
const s=createLife({country:'谢拉格',seed:'kjerag-skeleton',birthYear:1080});
if(s.country!=='谢拉格')problems.push('createLife 不能用谢拉格');
if(problems.length){console.log('✗ 谢拉格数据骨架');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ 谢拉格数据骨架通过：国家/地点/职业/编年史/人物活跃期');
