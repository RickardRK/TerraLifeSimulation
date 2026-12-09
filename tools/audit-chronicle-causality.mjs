/* 编年史因果审计：事件正文引用编年史时，不应早于编年史条目的写入月份。 */
import fs from 'node:fs';
const tl=fs.readFileSync('src/data/core/timeline.ts','utf8').replace(/\r\n/g,'\n');
const entries=[];
for(const m of tl.matchAll(/\{\s*y:\s*(\d{4})(?:,\s*m:\s*(\d+))?,\s*t:\s*'([^']+)'/g))entries.push({y:+m[1],m:m[2]?+m[2]:12,t:m[3]});
function grams(s){s=s.replace(/[，。！？、；：「」『』（）()0-9A-Za-z]/g,'');const g=new Set();for(let i=0;i<s.length-1;i++)g.add(s.slice(i,i+2));return g;}
const files=[];function walk(d){for(const f of fs.readdirSync(d)){const p=d+'/'+f;if(fs.statSync(p).isDirectory())walk(p);else if(f.endsWith('.ts'))files.push(p);}}walk('src/data/events');
const out=[];
for(const file of files){const src=fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n');const marks=[...src.matchAll(/id:'([^']+)'/g)];for(let k=0;k<marks.length;k++){const id=marks[k][1];const start=marks[k].index;const end=k+1<marks.length?marks[k+1].index:src.length;const block=src.slice(start,end);const cond=block.match(/cond:s\s*=>\s*([^\n]+)/)?.[1]||'';const lits=[...block.matchAll(/'([^'\n]{12,})'/g)].map(m=>m[1]).filter(s=>/[\u4e00-\u9fa5]/.test(s));for(const e of entries){const bg=grams(e.t);for(const lit of lits){const lg=grams(lit);if(!lg.size)continue;let inter=0;for(const x of lg)if(bg.has(x))inter++;const score=inter/Math.min(lg.size,bg.size);if(score<=0.34)continue;const sameYear=cond.match(/year\s*===\s*(\d{4})/);const mprop=block.match(/month:\s*(\d+)/)?.[1];let risk=0;
 if(sameYear&&+sameYear[1]===e.y&&!mprop&&!cond.includes('month==='))risk=e.m>2?1:0;
 else if(sameYear&&+sameYear[1]===e.y&&mprop&&+mprop<e.m)risk=2;
 if(risk)out.push({risk,file,id,timelineYear:e.y,timelineMonth:e.m,eventMonth:+(mprop||0),score:+score.toFixed(2)});
 break;}}}}
if(out.length){console.log('✗ 编年史因果风险 '+out.length+' 条：');for(const x of out.slice(0,10))console.log('  · '+x.file+' '+x.id+' 事件月 '+x.eventMonth+' / 编年史 '+x.timelineYear+'.'+x.timelineMonth);process.exit(1);}
console.log('✓ 编年史因果审计通过：引用条目的新闻不早于编年史月份');
