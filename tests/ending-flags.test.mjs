/* 退休/禁档 flag 必须真正进入结局。 */
import { createLife } from '../dist/engine/index.js';
import { makeEnding } from '../dist/engine/ending.js';
const CASES=[
 ['retire_city','城里的余生'],['retire_country','乡下的地'],['retire_friend','还有人在'],
 ['last_person','最后见到的人'],['last_work','做完的那件事'],['last_stay','留在原地'],
 ['legacy_given','交出去的人'],['legacy_none','什么也不留']
];
const problems=[];
for(const [flag,title] of CASES){const s=createLife({country:'乌萨斯',seed:'ending-'+flag,birthYear:1050});s.age=60;s.year=1110;s.career='';s.flag('retired');s.flag(flag);const e=makeEnding(s);if(e.title!==title)problems.push(flag+' -> '+e.title+'（期望 '+title+'）');}
for(const [flag,title] of [['forbidden_burned','烧掉的那一页'],['forbidden_seeking','查到底的人'],['forbidden_turned_in','配合调查']]){const s=createLife({country:'乌萨斯',seed:'ending-'+flag,birthYear:1040});s.age=40;s.year=1110;s.career='';s.flag(flag);const e=makeEnding(s);if(e.title!==title)problems.push(flag+' -> '+e.title+'（期望 '+title+'）');}
// 死亡不能被退休/禁档结局压过
{const s=createLife({country:'乌萨斯',seed:'ending-dead',birthYear:1050});s.age=60;s.year=1110;s.career='';s.alive=false;s.deathCause='一场意外';s.flag('retired');s.flag('retire_city');const e=makeEnding(s);if(e.title!=='一场意外')problems.push('死亡被退休结局覆盖：'+e.title);}
// 禁档死亡不覆盖阵亡/意外
{const s=createLife({country:'乌萨斯',seed:'ending-forbidden-dead',birthYear:1050});s.age=40;s.year=1110;s.career='';s.alive=false;s.deathCause='一场意外';s.flag('forbidden_seeking');const e=makeEnding(s);if(e.title!=='一场意外')problems.push('死亡被禁档结局覆盖：'+e.title);}
// 死亡不能落到职业结局
for(const [career,cause] of [['军人','阵亡于伦蒂尼姆的巷战'],['骑士','阵亡于银石崖'],['干员','阵亡于伦蒂尼姆']]){
 const s=createLife({country:'维多利亚',seed:'ending-death-'+career,birthYear:1050});s.age=40;s.year=1110;s.career=career;s.careerTier=3;s.alive=false;s.deathCause=cause;const e=makeEnding(s);if(!['阵亡','上过场的人'].includes(e.title)&&e.title!=='阵亡')problems.push(career+' 死亡落到职业结局：'+e.title);
}
{const s=createLife({country:'乌萨斯',seed:'ending-death-ill',birthYear:1050});s.age=60;s.year=1110;s.career='矿工';s.alive=false;s.deathCause='矿石病走到了最后一步';const e=makeEnding(s);if(!['死于病与伤','死于矿石病'].includes(e.title))problems.push('病死落到职业结局：'+e.title);}
// 优先级：55 岁最后一件事 > 48 岁遗产 > 45 岁住哪
{const s=createLife({country:'乌萨斯',seed:'ending-priority',birthYear:1050});s.age=60;s.year=1110;s.career='';s.flag('retired');s.flag('retire_city');s.flag('last_work');const e=makeEnding(s);if(e.title!=='做完的那件事')problems.push('last_work 未压过 retire_city：'+e.title);s.flag('legacy_given');const e2=makeEnding(s);if(e2.title!=='做完的那件事')problems.push('legacy 压过 last_work：'+e2.title);}
{const s=createLife({country:'乌萨斯',seed:'ending-legacy',birthYear:1050});s.age=60;s.year=1110;s.career='';s.flag('retired');s.flag('retire_country');s.flag('legacy_given');const e=makeEnding(s);if(e.title!=='交出去的人')problems.push('legacy_given 未压过 retire_country：'+e.title);}
{const s=createLife({country:'乌萨斯',seed:'ending-elite',birthYear:1050});s.age=60;s.year=1110;s.career='';s.flag('retired');s.flag('elite');const e=makeEnding(s);if(e.title!=='精英干员')problems.push('elite 被退休覆盖：'+e.title);}
if(problems.length){console.log('✗ 结局 flag 回归');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ 结局 flag 回归通过：11 个 B 类 flag 都进入结局');
