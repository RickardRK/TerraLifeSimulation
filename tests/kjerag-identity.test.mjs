/* 谢拉格身份/地理：三大家族为主，山民/非家族为辅；首都+三领地+山区。 */
import { createLife, resolveChoices } from '../dist/engine/index.js';
import { EVENTS } from '../dist/data/events/index.js';
import { KJ_REGIONS, KJ_PLACE_REGION, kjeragFamilyLabel } from '../dist/data/world/kjerag.js';
const problems=[];const allowed=new Set(['希瓦艾什','佩尔罗契','布朗陶','山民','']);
const counts={};let familyN=0,mountain=0,plain=0,nobleHouse=0,commonerHouse=0,sacredBirth=0;
for(let i=0;i<500;i++){
 const s=createLife({country:'谢拉格',seed:'kj-id-'+i,birthYear:1080});
 counts[s.family||'']=(counts[s.family||'']||0)+1;
 if(!allowed.has(s.family||''))problems.push('未知族属：'+s.family);
 if(s.family==='山民')mountain++;else if(!s.family)plain++;else {familyN++;if(s.estate==='贵族')nobleHouse++;else commonerHouse++;}
 if(['圣山','蔓珠院'].includes(s.place))sacredBirth++;
 const regions=KJ_REGIONS.map(r=>r.name);
 if(!regions.includes(s.district))problems.push('未知地区：'+s.district);
 if(s.family==='山民' && s.estate==='贵族')problems.push('山民成了贵族');
 if(s.family&&s.family!=='山民'&&s.name.endsWith('·'+s.family))problems.push('家族名被直接拼进姓名：'+s.name);
 if(KJ_PLACE_REGION[s.place] && s.district && KJ_PLACE_REGION[s.place]!==s.district && !(s.district==='图里卡姆'))problems.push('地点与地区错位：'+s.place+' / '+s.district);
}
if(familyN/500<0.5)problems.push('三大家族占比不足：'+familyN);
if(nobleHouse===0)problems.push('家族嫡系从未生成贵族');
if(commonerHouse===0)problems.push('家族依附民从未生成');
if(sacredBirth>0)problems.push('出生点落在圣山/蔓珠院：'+sacredBirth);
if(mountain===0)problems.push('从未生成山民');
if(plain!==0)problems.push('不应再有非家族分类');
for(const f of ['希瓦艾什','佩尔罗契','布朗陶','山民','']){
 const e=EVENTS.find(x=>x.id==='kjerag_family_path');const s=createLife({country:'谢拉格',seed:'kj-path-'+f,birthYear:1070});s.year=1090;s.month=1;s.age=20;s.place='图里卡姆';s.district='图里卡姆';s.career='';s.family=f;
 if(!e.cond(s))problems.push('族属路径事件 cond 不成立：'+kjeragFamilyLabel(f));
 else if(!resolveChoices(e,s).length)problems.push('族属路径事件无选项：'+kjeragFamilyLabel(f));
}
for(const [id,family,place,want] of [['kjerag_silverash_worker','希瓦艾什','矿区','矿'],['kjerag_paleroche_worker','佩尔罗契','佩尔罗契山麓','圣山'],['kjerag_ratatos_worker','布朗陶','布朗陶货栈','货']]){
 const e=EVENTS.find(x=>x.id===id);const s=createLife({country:'谢拉格',seed:'kj-work-'+id,birthYear:1070});s.year=1095;s.month=1;s.age=25;s.career='';s.setCareer('工人',0);s.family=family;s.district=family==='希瓦艾什'?'希瓦艾什领地':family==='佩尔罗契'?'佩尔罗契领地':'布朗陶领地';s.place=place;
 if(!e)problems.push('缺少职业事件 '+id);else{if(!e.cond(s))problems.push(id+' cond 不成立');else if(!(typeof e.text==='function'?e.text(s):e.text).includes(want))problems.push(id+' 文本缺少 '+want);}
}
if(problems.length){console.log('✗ 谢拉格身份/地理');for(const p of problems.slice(0,20))console.log(' · '+p);process.exit(1);}
console.log('✓ 谢拉格身份/地理通过：三族 '+familyN+'（贵族 '+nobleHouse+' / 依附民 '+commonerHouse+'）/ 山民 '+mountain+' / 非家族 '+plain);
