import { createLife, resolveChoices } from '../dist/engine/index.js';
import { EVENTS } from '../dist/data/events/index.js';
import { careerEntryOpen } from '../dist/engine/events.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';
const p=[];
const ev=id=>EVENTS.find(e=>e.id===id);
// 1) 职业入口 3 年冷却
const s=createLife({country:'谢拉格',seed:'p0-sync-career',birthYear:1075});
s.year=1090;s.age=15;s.lastCareerChangeYear=1088;
const familyPath=ev('kjerag_family_path');
if(!familyPath)p.push('缺少 kjerag_family_path');
else if(careerEntryOpen(s,familyPath))p.push('职业入口 2 年内仍可再次转职');
s.lastCareerChangeYear=1085;
if(!careerEntryOpen(s,familyPath))p.push('职业入口 5 年后仍被误封');
// 2) 看家不进大典战役
const entry=ev('kjerag_assembly_entry');
if(!entry)p.push('缺少 kjerag_assembly_entry');
else{
 const stay=entry.choices.find(c=>c.t==='留在村里看家');
 if(!stay)p.push('大典入口没有留在村里看家');
 else{const st=createLife({country:'谢拉格',seed:'p0-sync-assembly',birthYear:1075});st.year=1097;st.month=12;st.age=22;st.career='牧民';stay.r(st);if(st.campaign)p.push('选择留在村里看家却进入战役');if(!st.has('skipped_assembly'))p.push('看家没有设置 skipped_assembly');}
}
// 3) 卡托加/希尔达/黑蛇不再对外来新移民敞开
const native=createLife({country:'乌萨斯',seed:'p0-sync-native',birthYear:1075});native.year=1101;native.month=10;native.age=26;
const foreign=createLife({country:'乌萨斯',seed:'p0-sync-foreign',birthYear:1075});foreign.year=1101;foreign.month=10;foreign.age=26;foreign.birthCountry='谢拉格';foreign.lastMoveYear=1099;
const trouble=ev('ursus_1101_trouble');
if(trouble&&!trouble.cond(native))p.push('本地乌萨斯人无法触发 1101 卡托加');
if(trouble&&trouble.cond(foreign))p.push('刚来两年的外来者仍可进入卡托加');
foreign.lastMoveYear=1097;
if(trouble&&!trouble.cond(foreign))p.push('来乌萨斯满三年仍不能进入卡托加');
const snake=ev('ursus_black_snake');
if(snake){const common=createLife({country:'乌萨斯',seed:'p0-snake',birthYear:1075});common.year=1102;common.age=27;common.infected=true;if(snake.cond(common))p.push('普通感染者仍会遇见黑蛇');}
// 4) 卡托加递工具不再直接感染
const kt=CAMPAIGNS.katorga;
if(!kt)p.push('缺少 katorga 战役');
else{
 const base=createLife({country:'乌萨斯',seed:'p0-kt',birthYear:1075});
 const before=base.infection;
 const st3=kt.stages[3].choices.find(c=>c.t==='在下面递工具');
 if(!st3)p.push('卡托加第 4 段缺少递工具');
 else{st3.r(base);if(base.infection!==before)p.push('卡托加递工具仍然直接增加感染');}
}
// 5) 菈塔托丝账房需要阶层/职业门槛
const politics=ev('kjerag_family_politics');
if(politics){
 const w=createLife({country:'谢拉格',seed:'p0-politics',birthYear:1075});w.year=1096;w.age=21;w.family='布朗陶';w.career='工人';w.careerTier=0;w.estate='平民';
 if(politics.cond(w))p.push('普通工人仍可进入菈塔托丝账房');
 const noble=createLife({country:'谢拉格',seed:'p0-politics-n',birthYear:1075});noble.year=1096;noble.age=21;noble.family='布朗陶';noble.career='商人';noble.careerTier=1;noble.estate='贵族';
 if(!politics.cond(noble))p.push('布朗陶商人/贵族不能进入账房');
}
if(p.length){console.log('✗ P0 状态同步回归');for(const x of p)console.log(' · '+x);process.exit(1);}console.log('✓ P0 状态同步回归通过：职业冷却/看家互斥/卡托加门槛/黑蛇门槛/感染场景/账房权限');
