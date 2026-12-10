import { createLife } from '../dist/engine/index.js';
const s=createLife({country:'乌萨斯',seed:'noble-nofamily',birthYear:1070});
s.estate='贵族';s.family='';s.familyStatus=undefined;s.career='';
s.migrateTo('维多利亚','伦蒂尼姆','town','test');
if(s.estate!=='平民')throw new Error('无家族 U 贵族未降');
s.migrateTo('乌萨斯','圣骏堡','town','return');
if(s.estate!=='贵族')throw new Error('无家族 U 贵族回国未恢复');
console.log('✓ 无家族贵族跨国恢复');
