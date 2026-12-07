
import fs from 'node:fs';
import path from 'node:path';
const root = process.env.REPO;
const idx = fs.readFileSync(path.join(root,'src/data/packs/victoria/events/index.ts'),'utf8');
const orderM = idx.match(/VIC_EVENT_ORDER = \[([\s\S]*?)\];/);
const order = [...orderM[1].matchAll(/'([^']+)'/g)].map(m=>m[1]);
// collect ids from event files recursively
const files = [];
function walk(d){ for(const f of fs.readdirSync(d,{withFileTypes:true})){ const p=path.join(d,f.name); if(f.isDirectory()) walk(p); else if(f.name.endsWith('.ts')) files.push(p);} }
walk(path.join(root,'src/data/packs/victoria/events'));
const defined = [];
for(const f of files){
  if(f.endsWith('index.ts')) continue;
  const src = fs.readFileSync(f,'utf8');
  for(const m of src.matchAll(/\bid:\s*'([^']+)'/g)) defined.push({id:m[1], file:path.relative(root,f)});
}
const defIds = defined.map(d=>d.id);
const orderSet = new Set(order), defSet = new Set(defIds);
const missingFromOrder = defined.filter(d=>!orderSet.has(d.id));
const missingDef = order.filter(id=>!defSet.has(id));
const dupOrder = order.filter((x,i)=>order.indexOf(x)!==i);
const dupDef = defIds.filter((x,i)=>defIds.indexOf(x)!==i);
console.log('defined unique:', defSet.size, 'order unique:', orderSet.size, 'order len', order.length);
console.log('DEFINED BUT NOT IN ORDER (would be silently dropped):', JSON.stringify(missingFromOrder,null,1));
console.log('IN ORDER BUT NOT DEFINED:', JSON.stringify(missingDef));
console.log('DUP ORDER:', JSON.stringify(dupOrder), 'DUP DEF:', JSON.stringify(dupDef));
