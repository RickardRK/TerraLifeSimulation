import http from 'node:http';
import { writeFileSync } from 'node:fs';
const [url,out,width='390',height='1200'] = process.argv.slice(2);
function j(path){return new Promise((res,rej)=>{const req=http.get('http://127.0.0.1:9223'+path,r=>{let d='';r.on('data',c=>d+=c);r.on('end',()=>{try{res(JSON.parse(d))}catch(e){rej(e)}})});req.on('error',rej)})}
const targets=await j('/json/list');
const page=targets.find(t=>t.type==='page');
if(!page) throw new Error('no page');
const ws=new WebSocket(page.webSocketDebuggerUrl);
await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej});
let id=0; const pending=new Map();
ws.onmessage=e=>{const m=JSON.parse(e.data); if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id)}};
function send(method,params={}){return new Promise(res=>{const i=++id;pending.set(i,res);ws.send(JSON.stringify({id:i,method,params}))})}
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride',{width:Number(width),height:Number(height),deviceScaleFactor:1,mobile:true});
await send('Page.navigate',{url});
await new Promise(r=>setTimeout(r,2500));
const shot=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
if(!shot.result?.data) throw new Error(JSON.stringify(shot));
writeFileSync(out,Buffer.from(shot.result.data,'base64'));
console.log('ok',out);
ws.close();
