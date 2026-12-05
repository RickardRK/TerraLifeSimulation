import http from 'node:http';
import { readFileSync, writeFileSync } from 'node:fs';
const fixture=readFileSync('tests/fixtures/victoria-audit-9.json','utf8');
const out='/mnt';
const W=Number(process.argv[3]||390), H=Number(process.argv[4]||1200);
function j(path){return new Promise((res,rej)=>{const req=http.get('http://127.0.0.1:9223'+path,r=>{let d='';r.on('data',c=>d+=c);r.on('end',()=>{try{res(JSON.parse(d))}catch(e){rej(e)}})});req.on('error',rej)})}
const targets=await j('/json/list');const page=targets.find(t=>t.type==='page');const ws=new WebSocket(page.webSocketDebuggerUrl);await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej});
let id=0;const pending=new Map();ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id)}};
function send(method,params={}){return new Promise(res=>{const i=++id;pending.set(i,res);ws.send(JSON.stringify({id:i,method,params}))})}
async function evalx(expr){const r=await send('Runtime.evaluate',{expression:expr,returnByValue:true,awaitPromise:true});return r.result?.result?.value}
async function wait(ms){return new Promise(r=>setTimeout(r,ms))}
await send('Page.enable');await send('Emulation.setDeviceMetricsOverride',{width:W,height:H,deviceScaleFactor:1,mobile:true});await send('Page.navigate',{url:'file:///G:/dsh文本工作区/TerraLifeSimulation/泰拉一生.html'});await wait(2500);
console.log('start',await evalx('JSON.stringify({w:innerWidth,h:innerHeight})'));
const expr='(()=>{const b=document.querySelector("#btn-import-open"); if(!b) return "no import button"; b.click(); const t=document.querySelector("#import-json"); if(!t) return "no import field"; t.value='+JSON.stringify(fixture)+'; document.querySelector("#btn-import-run").click(); return "ok";})()';
console.log('import',await evalx(expr));await wait(3000);
console.log('end',await evalx('JSON.stringify({end:!document.querySelector("#end").classList.contains("hidden"),game:!document.querySelector("#game").classList.contains("hidden")})'));
console.log('relclick',await evalx('(()=>{const b=document.querySelector("#btn-relations"); if(!b) return "no rel"; b.click(); return document.querySelector("#relations-overlay").classList.contains("hidden")?"hidden":"open";})()'));await wait(1000);
console.log('metrics',await evalx('JSON.stringify({overlay:document.querySelector("#relations-overlay").getBoundingClientRect(),stage:document.querySelector("#rel-stage")?.getBoundingClientRect(),nodes:document.querySelector("#rel-nodes")?.getBoundingClientRect(),scrollW:document.documentElement.scrollWidth,innerW:innerWidth})'));
const shot=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});writeFileSync(process.argv[2],Buffer.from(shot.result.data,'base64'));console.log('saved',process.argv[2]);ws.close();