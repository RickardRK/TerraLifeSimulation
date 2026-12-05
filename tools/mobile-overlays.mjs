import http from 'node:http';
import { readFileSync, writeFileSync } from 'node:fs';
const fixture=readFileSync('tests/fixtures/victoria-audit-9.json','utf8');
const prefix=process.argv[2]; const W=Number(process.argv[3]||390), H=Number(process.argv[4]||1200);
function j(path){return new Promise((res,rej)=>{const req=http.get('http://127.0.0.1:9223'+path,r=>{let d='';r.on('data',c=>d+=c);r.on('end',()=>{try{res(JSON.parse(d))}catch(e){rej(e)}})});req.on('error',rej)})}
const targets=await j('/json/list');const page=targets.find(t=>t.type==='page');const ws=new WebSocket(page.webSocketDebuggerUrl);await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej});
let id=0;const pending=new Map();ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id)}};
function send(method,params={}){return new Promise(res=>{const i=++id;pending.set(i,res);ws.send(JSON.stringify({id:i,method,params}))})}
async function ev(expr){const r=await send('Runtime.evaluate',{expression:expr,returnByValue:true,awaitPromise:true});return r.result?.result?.value}
async function wait(ms){return new Promise(r=>setTimeout(r,ms))}
async function shot(name){const s=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});writeFileSync(prefix+name+'.png',Buffer.from(s.result.data,'base64'));console.log('saved',prefix+name+'.png');}
await send('Page.enable');await send('Emulation.setDeviceMetricsOverride',{width:W,height:H,deviceScaleFactor:1,mobile:true});await send('Page.navigate',{url:'file:///G:/dsh文本工作区/TerraLifeSimulation/泰拉一生.html'});await wait(2200);
await ev('document.querySelector("#btn-import-open").click()');await wait(300);await shot('import');await ev('document.querySelector("#btn-import-close")?.click()');
const expr='(()=>{const t=document.querySelector("#import-json");t.value='+JSON.stringify(fixture)+';document.querySelector("#btn-import-run").click();return 1})()';await ev(expr);await wait(2600);
for(const [id,close,file] of [['#btn-map-mobile','#btn-map-close','map'],['#btn-career-route','#btn-career-close','career']]){await ev('document.querySelector("'+id+'").click()');await wait(500);await shot(file);console.log(file,await ev('JSON.stringify({w:innerWidth,h:innerHeight,sw:document.documentElement.scrollWidth,overlay:document.querySelector("#'+file+'-overlay")?.getBoundingClientRect()})'));await ev('document.querySelector("'+close+'").click()');await wait(200);}
ws.close();