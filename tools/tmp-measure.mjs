import http from 'node:http';
import { readFileSync } from 'node:fs';
const fixture=readFileSync('tests/fixtures/victoria-audit-9.json','utf8');
function j(path){return new Promise((res,rej)=>{const req=http.get('http://127.0.0.1:9223'+path,r=>{let d='';r.on('data',c=>d+=c);r.on('end',()=>{try{res(JSON.parse(d))}catch(e){rej(e)}})});req.on('error',rej)})}
const targets=await j('/json/list');const page=targets.find(t=>t.type==='page');const ws=new WebSocket(page.webSocketDebuggerUrl);await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej});
let id=0;const pending=new Map();ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id)}};
function send(method,params={}){return new Promise(res=>{const i=++id;pending.set(i,res);ws.send(JSON.stringify({id:i,method,params}))})}
async function ev(expr){const r=await send('Runtime.evaluate',{expression:expr,returnByValue:true,awaitPromise:true});return r.result?.result?.value}
async function wait(ms){return new Promise(r=>setTimeout(r,ms))}
await send('Page.enable');await send('Emulation.setDeviceMetricsOverride',{width:1440,height:1200,deviceScaleFactor:1,mobile:false});
for(let n=0;n<3;n++){await send('Page.navigate',{url:'file:///G:/dsh文本工作区/TerraLifeSimulation/泰拉一生.html?style='+n});await wait(1800);const expr='(()=>{const b=document.querySelector("#btn-import-open");if(!b)return "no";b.click();const t=document.querySelector("#import-json");t.value='+JSON.stringify(fixture)+';document.querySelector("#btn-import-run").click();return "ok"})()';await ev(expr);await wait(2400);const m=await ev('JSON.stringify({n:'+n+',sheet:document.querySelector(".dossier-sheet")?.getBoundingClientRect(),doc:document.querySelector(".dossier-sheet > div")?.getBoundingClientRect()})');console.log(m);}ws.close();