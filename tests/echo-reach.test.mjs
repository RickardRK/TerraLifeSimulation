/* 新 echo 必须能在真实职业/flag 路径下被 pickEvent 抽到，而不是只在夹具里可达。 */
import { createLife, pickEvent } from '../dist/engine/index.js';
const problems=[];
const cases=[
 ['echo_hilda','乌萨斯',1102,6,'乌卡边境','希尔达追随者',['hilda_south']],
 ['echo_selfsave','维多利亚',1099,1,'伦蒂尼姆','自救军',['ss_radio']],
 ['echo_mutiny','乌萨斯',1102,6,'圣骏堡','矿工',['mutiny']],
 ['echo_new_ursus','乌萨斯',1102,6,'圣骏堡','文官',['new_ursus_join']],
 ['echo_dp_kept','维多利亚',1100,6,'小丘郡','流民',['dp_kept']]
];
for(const [id,country,y,m,place,career,flags] of cases){
 let hit=0;
 for(let n=0;n<20&&!hit;n++){
  const s=createLife({country,seed:'reach-'+id+'-'+n,birthYear:y-25});s.year=y;s.month=m;s.age=25;s.place=place;s.district=place;s.setCareer(career,0);for(const f of flags)s.flag(f);s.stats.vit=50;s.stats.will=50;
  for(let i=0;i<300;i++){const e=pickEvent(s);if(!e)continue;if(e.id===id){hit++;break;}s.fired.add(e.id);}
 }
 if(!hit){problems.push(id+' 在 20 个种子 × 300 次 pickEvent 中未出现');}
}
if(problems.length){console.log('✗ echo 可达性回归');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ echo 可达性回归通过：希尔达/自救军/矿工/文官/流民都能抽到对应 echo');
