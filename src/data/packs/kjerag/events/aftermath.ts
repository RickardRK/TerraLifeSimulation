import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../core/cond";
import { localCareer } from "../../../career/careerTables";

const canWorkAt = (s: any, place: string): boolean => {
  const lc: any = s.career ? localCareer('谢拉格', s.career) : null;
  return !lc?.places?.length || lc.places.includes(place);
};

export const KJ_EVENTS_AFTERMATH: EventDef[] = [
{
  id:'kjerag_reform_1090', careerEntry:true, w:7, once:true,
  cond:s => s.country==='谢拉格' && (!s.career || s.career==='流民') && inYears(1090,1091)(s) && s.age>=14, settlement:['wild','town'],
  text:s => '山口开了以后，喀兰贸易的货车开进了这一带。老人站在路边看，年轻人围着车轮摸了一下午。',
  choices:[
    { t:'去喀兰贸易找活', r:s => { s.setCareer('公司职员',0); s.place='图里卡姆'; s.district='图里卡姆'; s.settlement='town'; s.add({know:2,wealth:2,fame:1}); return '你进了喀兰贸易的货栈。管事发给你一支笔，说：先把自己的名字写小一点。'; } },
    { t:'留下放牧，不凑这个热闹', r:s => { s.setCareer('牧民',0); s.add({will:3,vit:1}); return '你没去。车队走的时候，你正在山上找走散的驮兽。'; } },
    { t:'去山口看看外面的人', r:s => { s.add({fars:3,know:2}); return '你在山口站了一天。外面的人说话很快，衣服很薄。'; } }
  ]
},

{
  id:'kjerag_mine_1094', careerEntry:true, w:6, once:true,
  cond:s => s.country==='谢拉格' && s.family==='希瓦艾什' && inYears(1091,1096)(s) && s.age>=16 && careerIn(['流民','工人'])(s) && atPlace(['矿区','谷地','图里卡姆','无名小镇'])(s),
  text:s => '矿区又招人了。管事说矿脉还能挖十年，矿上的人说，十年以后的事十年以后再说。',
  choices:[
    { t:'下矿', r:s => { s.place='矿区'; s.district='希瓦艾什领地'; s.setCareer('工人',0); s.add({vit:2,wealth:2}); if (s.chance(0.2)) { s.add({vit:-5}); s.expose(6); return '第一天下井，你就知道这不是长久的活。'; } return '你下了井。井口的雪光在背后一点点缩小。'; } },
    { t:'在矿口卖热汤', r:s => { s.setCareer('商人',0); s.add({wealth:3,know:1,fame:1}); return '矿区雇工上来时，你的汤锅已经见底。'; } },
    { t:'去矿上问工钱', r:s => { s.add({know:2,will:2,fame:-1}); return '管事把工钱念了一遍。你记住了，也记住了他念漏的那一项。'; } }
  ]
},

{
  id:'kjerag_saint_1096', w:6, once:true,
  cond:s => s.country==='谢拉格' && inYears(1095,1096)(s) && s.age>=14 && atPlace(['圣山','蔓珠院','乡下','无名村庄'])(s),
  text:s => '蔓珠院开始准备大典。老人们说这是千年来最重要的一次；也有人在廊下低声说，今年有人要把「圣女还政」摆上台面——那不是一场已经定好的交接，而是一件谁也不知道会走到哪一步的事。',
  choices:[
    { t:'去帮忙准备仪式', r:s => { s.add({will:2,fame:2,know:1}); return '你搬了三天经卷。手上全是纸灰。'; } },
    { t:'去问修士，圣女是谁选的', r:s => { s.add({know:3,will:2}); if (s.chance(0.25)) { s.add({fame:-2}); return '修士看了你很久，说：你不该问这个。'; } return '修士说：山选的。你又问：山怎么选？他没有回答。'; } },
    { t:'不去，山上太挤', r:s => { s.add({fars:2,will:1}); return '你没去。山上的钟声响了一夜。'; } }
  ]
},

{
  id:'kjerag_after_1097', w:7, once:true,
  cond:s => s.country==='谢拉格' && inYears(1098,1099)(s) && s.age>=16,
  text:s => s.has('kj_1097_saint') || s.has('kj_1097_peace')
    ? '大典之后，圣山上的雪没有化，山下的规矩却变了一点。圣女开始下山，喀兰贸易的车队也开得更远了。'
    : '大典之后，谢拉格安静了一阵。老人们说，山还是那座山；年轻人说，山口已经关不上了。',
  choices:[
    { t:'下山，去图里卡姆看看', when:s => canWorkAt(s, '图里卡姆'), r:s => { s.flag('transferred'); s.place='图里卡姆'; s.district=''; s.add({fars:2,know:2,wealth:1}); return '你到了图里卡姆。这里的楼比村里高，人也比村里多。'; } },
    { t:'留在山上，继续守圣山', when:s => (['修士','卫士'].includes(s.career) || s.family==='佩尔罗契') && canWorkAt(s, '圣山'), r:s => { s.flag('transferred'); s.place='圣山'; s.district='佩尔罗契领地'; s.add({will:3,fame:1}); return '你留在了山上。风还是那样，钟声比从前多了一次。'; } },
    { t:'回村里，把日子过下去', when:s => canWorkAt(s, '乡下'), r:s => { s.flag('transferred'); s.place='乡下'; s.district=''; s.add({will:2,vit:1}); return '你回了村。雪化得很慢，日子也过得很慢。'; } },
    { t:'先搬去还能干活的地方', when:s => !!s.career && !canWorkAt(s, s.place || ''), r:s => { const lc: any = localCareer('谢拉格', s.career); s.flag('transferred'); if (lc?.places?.length) { s.place = lc.places[0]; s.district = ''; } s.add({will:2}); return '你搬到了一个还能靠这门手艺吃饭的地方。'; } },
    { t:'留在原地，哪儿也不去', when:s => canWorkAt(s, s.place || ''), r:s => { s.flag('transferred'); s.add({will:2}); return '你没有搬。山下的消息一阵一阵传上来，你照旧过自己的日子。'; } }
  ]
}

,
];
