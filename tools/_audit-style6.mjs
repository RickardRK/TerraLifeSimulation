const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
async function main(){
  let tabs=[]; for(let i=0;i<20;i++){ try{ tabs=await fetch('http://127.0.0.1:9333/json').then(r=>r.json()); if(tabs.length)break; }catch(e){} await sleep(300); }
  const page=tabs.find(t=>t.type==='page'); if(!page) throw new Error('no page');
  const ws=new WebSocket(page.webSocketDebuggerUrl); let id=0; const pending=new Map();
  ws.onmessage=(m)=>{const d=JSON.parse(m.data); if(d.id&&pending.has(d.id)){pending.get(d.id)(d);pending.delete(d.id)}};
  await new Promise(r=>ws.onopen=r);
  const call=(method,params)=>new Promise((resolve,reject)=>{const n=++id;pending.set(n,(d)=>d.error?reject(new Error(JSON.stringify(d.error))):resolve(d.result));ws.send(JSON.stringify({id:n,method,params}))});
  await call('Runtime.enable',{});
  const expr=`(() => {
    const out={paper:null,issues:[],cells:[]};
    const paper=document.querySelector('.doc9-paper'); if(!paper) return {error:'no paper'};
    const pr=paper.getBoundingClientRect(); out.paper={x:pr.x,y:pr.y,w:pr.width,h:pr.height};
    const all=[...document.querySelectorAll('.doc9 *')];
    for(const el of all){
      const r=el.getBoundingClientRect(); if(r.width<1||r.height<1) continue;
      const cls=String(el.className||'').slice(0,80); const tag=el.tagName;
      if(r.left<pr.left-1||r.top<pr.top-1||r.right>pr.right+1||r.bottom>pr.bottom+1){
        out.issues.push({type:'outside-paper',tag,cls,left:+r.left.toFixed(1),top:+r.top.toFixed(1),right:+r.right.toFixed(1),bottom:+r.bottom.toFixed(1)});
      }
    }
    for(const el of [...document.querySelectorAll('.doc9-form th,.doc9-form td')]){
      const cs=getComputedStyle(el); const r=el.getBoundingClientRect();
      out.cells.push({text:(el.textContent||'').trim().slice(0,40),w:+r.width.toFixed(1),sw:el.scrollWidth,cw:el.clientWidth,overflow:cs.overflow,ws:cs.whiteSpace,left:+r.left.toFixed(1),top:+r.top.toFixed(1)});
    }
    return out;
  })()`;
  const res=await call('Runtime.evaluate',{expression:expr,returnByValue:true,awaitPromise:true});
  console.log(JSON.stringify(res.result.value,null,2));
  ws.close();
}
main().catch(e=>{console.error(e);process.exit(1)});
