import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const html = readFileSync(new URL('../泰拉一生.html', import.meta.url), 'utf8');
let script = /<script>\n([\s\S]*?)\n<\/script>/.exec(html)[1];
/* 在 IIFE 结束前把内部符号挂出来，方便逐个事件试验 */
script = script.replace(/\}\)\(\);\s*$/, "globalThis.__probe = { EVENTS, resolveChoices, createLife };\n})();");
function makeEl(id='', cls='') {
  const classes = new Set(cls.split(/\s+/).filter(Boolean));
  return { id, children: [], style:{}, dataset:{}, value:'', textContent:'',
    get innerHTML(){return this._h||''}, set innerHTML(v){this._h=v; if(v==='') this.children=[];},
    scrollTop:0, scrollHeight:0, onclick:null,
    classList:{add:c=>classes.add(c),remove:c=>classes.delete(c),toggle:(c,o)=>{(o===undefined?!classes.has(c):o)?classes.add(c):classes.delete(c)},contains:c=>classes.has(c)},
    appendChild(c){this.children.push(c);return c}, addEventListener(){}, querySelector(){return makeEl()} };
}
const reg = new Map();
for (const tag of html.match(/<[a-z]+[^>]*\bid="[^"]+"[^>]*>/gi) || []) {
  const id = /id="([^"]+)"/.exec(tag)?.[1]; const cls = /class="([^"]*)"/.exec(tag)?.[1] || '';
  if (id) reg.set(id, makeEl(id, cls));
}
const document = { querySelector(sel){ const id=sel.slice(1); if(!reg.has(id)) reg.set(id, makeEl(id)); return reg.get(id); },
  querySelectorAll(){ return []; }, createElement(){ return makeEl(); }, addEventListener(){} };
const ctx = { document, navigator:{clipboard:{writeText:async()=>{}}}, URLSearchParams, Math, Date, Set, Map, JSON, console,
  parseInt, parseFloat, Number, String, Array, Object, isNaN, setTimeout:()=>1, setInterval:()=>1, clearInterval:()=>{},
  window:{ location:{search:''}, setInterval:()=>1, clearInterval:()=>{}, setTimeout:()=>1, scrollTo(){} } };
vm.createContext(ctx);
vm.runInContext(script, ctx, { timeout: 30000 });
const { EVENTS, resolveChoices, createLife } = ctx.__probe;
let bad = 0, checked = 0;
const countries = Object.keys(ctx.__probe ? {} : {});
const CS = ['乌萨斯','维多利亚','莱塔尼亚','拉特兰','萨米','玻利瓦尔','卡西米尔','哥伦比亚','阿戈尔','东','炎','叙拉古','萨尔贡','谢拉格','伊比利亚','卡兹戴尔','雷姆必拓','荒地'];
for (const country of CS) {
  const s = createLife({ country, seed: 'probe-' + country });
  s.career = '军人'; s.age = 25; s.year = 1100; s.infected = true;
  for (const e of EVENTS) {
    try { if (typeof e.text === 'function') e.text(s); } catch (err) { bad++; if (bad<=6) console.log('text 抛错', e.id, '|', err.message); }
    try { resolveChoices(e, s); checked++; } catch (err) { bad++; if (bad<=6) console.log('choices 抛错', e.id, '|', err.message); }
  }
}
console.log('单文件事件探针：事件', EVENTS.length, '｜检查', checked, '次｜抛错', bad);
process.exit(bad ? 1 : 0);
