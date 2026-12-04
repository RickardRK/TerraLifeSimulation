/* C 类 flag 必须有后续读取点；B 类已由结局测试覆盖。 */
import { EVENTS } from '../dist/data/events/index.js';
const C = ['registered','mutiny','fire_returned','dp_kept','hid_tara','reunion_nine','reunion_old','new_ursus_hidden','new_ursus_join','hilda_north','hilda_stay','glasgow_ally','ss_outer','ss_radio','ks_copy','ks_ledger2','wl_names','cv_listen','mp_reform','union_lead'];
const B = ['last_person','last_stay','last_work','legacy_given','legacy_none','forbidden_burned','forbidden_seeking','forbidden_turned_in','retire_city','retire_country','retire_friend'];
const problems=[];
for(const f of C){const hit=EVENTS.some(e=>{try{return String(e.cond).includes("has('"+f+"')");}catch{return false;}});if(!hit)problems.push('C flag 没有读取：'+f);}
if(!EVENTS.some(e=>e.id.startsWith('echo_')))problems.push('缺少回声事件');
if(problems.length){console.log('✗ flag 读取回归');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ flag 读取回归通过：C 类 20 个都有后续事件读取，B 类 11 个由结局测试覆盖');
