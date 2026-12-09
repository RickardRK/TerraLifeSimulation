import { createLife } from '../dist/engine/index.js';
const s=createLife({country:'乌萨斯',seed:'refugee-api',birthYear:1074});
s.career='工人';s.setCareer('流民',0);
if(!s.has('refugee_transition'))process.exit(1);
const k=createLife({country:'乌萨斯',seed:'refugee-blade',birthYear:1074});k.setCareer('内卫',0);k.leaveToRefugee('test');
if(k.career!=='内卫')process.exit(1);
console.log('✓ 流民 API');
