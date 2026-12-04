/* 国家事件分片标准：ursus/victoria/kjerag 必须是 <slug>/index.ts，不能退回单文件。 */
import fs from 'node:fs';
import path from 'node:path';
const root='src/data/events';
const problems=[];
for(const [slug,relDir,names] of [['ursus','src/data/packs/ursus/events',['reunion','tulin','hilda','blade','mine','army','fall','city','infected','misc','student','season','society','ethnic']],['victoria','src/data/packs/victoria/events',['misc','dukes','war','tara','selfsave','court','reunion','after']],['kjerag','src/data/packs/kjerag/events',['identity','life','assembly','after']]]){
 const dir=path.join(process.cwd(),relDir);
 if(!fs.existsSync(dir)){problems.push(slug+' 缺少分片目录');continue;}
 const index=path.join(dir,'index.ts');
 if(!fs.existsSync(index))problems.push(slug+' 缺少 index.ts');
 for(const n of names)if(!fs.existsSync(path.join(dir,n+'.ts')))problems.push(slug+' 缺少分片 '+n+'.ts');
 const src=fs.existsSync(index)?fs.readFileSync(index,'utf8'):'';
 if(!/export const EVENTS/.test(src))problems.push(slug+' index 未导出 EVENTS');
}
for(const flat of ['ursus.ts','victoria.ts','谢拉格.ts'])if(fs.existsSync(path.join(root,flat)))problems.push('仍存在单文件 '+flat);
if(problems.length){console.log('✗ 国家事件分片标准');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ 国家事件分片标准通过：ursus/victoria/kjerag 均为目录 + index');
