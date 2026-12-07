import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import http from 'node:http';

const REPO = 'G:\\dsh文本工作区\\TerraLifeSimulation';
const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const PORT = 9224;
const OUT = REPO + '\\docs\\review\\ui-smoke';
const PROFILE = REPO + '\\tmp\\ui-smoke-profile-' + Date.now();
mkdirSync(OUT, { recursive: true });
mkdirSync(PROFILE, { recursive: true });

function get(path) {
  return new Promise((resolve, reject) => {
    const req = http.get('http://127.0.0.1:' + PORT + path, r => {
      let d = ''; r.on('data', c => d += c); r.on('end', () => { try { resolve(JSON.parse(d)); } catch (e) { reject(e); } });
    });
    req.on('error', reject);
    req.setTimeout(2000, () => req.destroy(new Error('timeout')));
  });
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function waitEndpoint() {
  for (let i = 0; i < 60; i++) {
    try { const list = await get('/json/list'); const page = list.find(t => t.type === 'page'); if (page) return page; } catch {}
    await sleep(250);
  }
  throw new Error('Edge CDP endpoint not ready');
}

const child = spawn(EDGE, [
  '--headless=new',
  '--remote-debugging-port=' + PORT,
  '--user-data-dir=' + PROFILE,
  '--allow-file-access-from-files',
  '--disable-gpu',
  '--no-first-run',
  '--no-default-browser-check',
  'about:blank'
], { stdio: 'ignore' });

let ws;
let id = 0;
const pending = new Map();
function cdp(method, params = {}) {
  return new Promise((resolve, reject) => {
    const n = ++id;
    pending.set(n, { resolve, reject });
    ws.send(JSON.stringify({ id: n, method, params }));
    setTimeout(() => { if (pending.has(n)) { pending.delete(n); reject(new Error('CDP timeout: ' + method)); } }, 15000);
  });
}

const html = REPO + '\\泰拉一生.html';
const url = pathToFileURL(html).href;
const viewports = [
  { name: '1440x900', width: 1440, height: 900, mobile: false },
  { name: '1024x768', width: 1024, height: 768, mobile: false },
  { name: '768x1024', width: 768, height: 1024, mobile: true },
  { name: '390x844', width: 390, height: 844, mobile: true },
  { name: '320x568', width: 320, height: 568, mobile: true }
];

const metricsExpr = `(() => {
  const el = s => document.querySelector(s);
  const rect = e => { if (!e) return null; const r = e.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), b: Math.round(r.bottom), r: Math.round(r.right) }; };
  const choice = el('#choice'), footer = el('footer#ctrl'), min = el('#choice-min');
  const ch = rect(choice), ft = rect(footer), mn = rect(min);
  const visible = !!choice && !choice.classList.contains('hidden');
  const overlap = visible && ch && ft ? Math.max(0, Math.min(ch.b, ft.b) - Math.max(ch.y, ft.y)) : 0;
  let hit = null;
  if (mn) {
    const e = document.elementFromPoint(Math.min(innerWidth - 1, mn.x + mn.w / 2), Math.min(innerHeight - 1, mn.y + mn.h / 2));
    hit = e ? { id: e.id, cls: e.className, tag: e.tagName } : null;
  }
  return {
    url: location.href,
    w: innerWidth, h: innerHeight,
    overflow: document.documentElement.scrollWidth > innerWidth + 1,
    choiceVisible: visible,
    collapsed: !!choice && choice.classList.contains('collapsed'),
    choice: ch, footer: ft, min: mn,
    overlap,
    minHit: hit,
    title: document.title,
    pause: document.querySelector('#btn-pause') ? document.querySelector('#btn-pause').textContent : null,
    gameHidden: document.querySelector('#game') ? document.querySelector('#game').classList.contains('hidden') : null,
    endHidden: document.querySelector('#end') ? document.querySelector('#end').classList.contains('hidden') : null,
    birthHidden: document.querySelector('#birth') ? document.querySelector('#birth').classList.contains('hidden') : null,
    logs: document.querySelectorAll('#log .entry').length
  };
})()`;

const results = [];
try {
  const page = await waitEndpoint();
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) {
      const p = pending.get(m.id); pending.delete(m.id);
      if (m.error) p.reject(new Error(m.error.message)); else p.resolve(m.result);
    }
  };
  await cdp('Page.enable');
  await cdp('Runtime.enable');
  for (const vp of viewports) {
    await cdp('Emulation.setDeviceMetricsOverride', { width: vp.width, height: vp.height, deviceScaleFactor: 1, mobile: vp.mobile });
    await cdp('Page.navigate', { url });
    await sleep(1200);
    await cdp('Runtime.evaluate', { expression: `(() => { const seed=document.querySelector('#f-seed'); seed.value='UI-SMOKE'; seed.dispatchEvent(new Event('input',{bubbles:true})); const c=document.querySelector('#f-country'); c.value='维多利亚'; c.dispatchEvent(new Event('change',{bubbles:true})); document.querySelector('#btn-start').click(); return true; })()`, returnByValue: true });
    await sleep(1500);
    await cdp('Runtime.evaluate', { expression: "document.querySelector('#btn-birth-confirm').click()", returnByValue: true });
    await sleep(1200);
    await cdp('Runtime.evaluate', { expression: "document.querySelector('[data-speed=\"8\"]').click()", returnByValue: true });
    await sleep(2500);
    await cdp('Runtime.evaluate', { expression: `(() => {
      const box = document.querySelector('#choice');
      box.classList.remove('hidden'); box.classList.remove('collapsed');
      const ev = box.querySelector('.ev'); if (ev) ev.textContent = 'UI 布局回归测试：这段文字用于检查选择面板与底栏、最小化按钮的间距。'.repeat(2);
      const opts = box.querySelector('.opts');
      if (opts) { opts.innerHTML = ''; for (let i = 0; i < 4; i++) { const b = document.createElement('button'); b.textContent = '测试选项 ' + (i + 1) + '：一段足够长的选项文案'; opts.appendChild(b); } }
      let min = document.querySelector('#choice-min');
      if (!min) { min = document.createElement('button'); min.id = 'choice-min'; min.textContent = '收起'; box.appendChild(min); }
      min.onclick = () => { box.classList.toggle('collapsed'); min.textContent = box.classList.contains('collapsed') ? '展开' : '收起'; };
      return true;
    })()`, returnByValue: true });
    await sleep(400);
    const m = await cdp('Runtime.evaluate', { expression: metricsExpr, returnByValue: true, awaitPromise: true });
    const data = m.result.value || {};
    const shot = await cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
    writeFileSync(OUT + '\\' + vp.name + '.png', Buffer.from(shot.data, 'base64'));
    if (data.choiceVisible && data.min) {
      await cdp('Runtime.evaluate', { expression: "document.querySelector('#choice-min').click()", returnByValue: true });
      await sleep(350);
      const c1 = await cdp('Runtime.evaluate', { expression: metricsExpr, returnByValue: true });
      await cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false }).then(s => writeFileSync(OUT + '\\' + vp.name + '-collapsed.png', Buffer.from(s.data, 'base64')));
      await cdp('Runtime.evaluate', { expression: "document.querySelector('#choice-min').click()", returnByValue: true });
      await sleep(350);
      data.collapsed = c1.result.value || {};
    }
    results.push({ viewport: vp, data });
    console.log(vp.name, JSON.stringify(data));
  }
  writeFileSync(OUT + '\\summary.json', JSON.stringify(results, null, 2));
} catch (e) {
  console.error('UI smoke failed:', e.stack || e.message);
  process.exitCode = 1;
} finally {
  try { ws && ws.close(); } catch {}
  try { child.kill(); } catch {}
}
if (results.some(x => x.data.overflow)) process.exitCode = 1;
if (results.some(x => x.data.choiceVisible && x.data.overlap > 1)) process.exitCode = 1;
if (results.some(x => x.data.min && x.data.minHit && x.data.minHit.id !== 'choice-min')) process.exitCode = 1;
if (results.some(x => x.data.min && x.data.min.h < 24)) process.exitCode = 1;
