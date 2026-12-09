/* CountryPack 注册表：可玩国家必须有 pack；U/V/K 均已是 active pack。 */
import { PLAYABLE_COUNTRIES } from '../dist/data/core/countries.js';
import { PACKS, getPack } from '../dist/data/packs/index.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';
const problems=[];
const seen=new Set();
const campaignOwner=new Map();
for(const c of PLAYABLE_COUNTRIES){const p=getPack(c);if(!p){problems.push(c+' 没有 CountryPack');continue;}if(p.name!==c)problems.push(p.id+' name 不匹配 '+c);if(seen.has(p.id))problems.push('重复 pack id '+p.id);seen.add(p.id);
  for(const cid of p.campaignIds||[]){if(!CAMPAIGNS[cid])problems.push(p.name+' campaignIds 含未知战役 '+cid);if(campaignOwner.has(cid))problems.push('战役重复归属 '+cid);campaignOwner.set(cid,p.name);}}
const kj=getPack('谢拉格');
if(!kj)problems.push('谢拉格缺少 pack');
if(!kj.identity)problems.push('谢拉格 pack 缺少 identity');
if(!kj.geography)problems.push('谢拉格 pack 缺少 geography');
if(kj&&kj.geography){const places=kj.geography.placesAt(1101);for(const x of ['图里卡姆','希瓦艾什领地','佩尔罗契领地','布朗陶领地','山区'])if(!places.includes(x))problems.push('谢拉格 pack placesAt 缺少 '+x);}
for(const c of ['乌萨斯','维多利亚']){const p=getPack(c);if(!p)problems.push(c+' 缺少 pack');else{if(!p.identity||!p.identity.rollBirth)problems.push(c+' pack 缺少 identity.rollBirth');if(!p.geography||!p.geography.placesAt)problems.push(c+' pack 缺少 geography.placesAt');if(!p.campaignIds||!p.campaignIds.length)problems.push(c+' pack 缺少 campaignIds');}}
for(const cid of Object.keys(CAMPAIGNS))if(!campaignOwner.has(cid))problems.push('战役未归属 pack：'+cid);
if(problems.length){console.log('✗ CountryPack 注册表');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ CountryPack 注册表通过：'+PLAYABLE_COUNTRIES.length+' 个可玩国家｜全部 active');
