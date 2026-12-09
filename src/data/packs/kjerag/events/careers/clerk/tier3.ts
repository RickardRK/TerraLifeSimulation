import type { EventDef } from "../../../../../../types";
import { atCareerPlace, inYears } from "../../../../../core/cond";

/* 谢拉格职业：clerk / tier3。1090 前在族中的账房，1090 后在喀兰贸易的总裁办公室。 */

export const CLERK_TIER3: EventDef[] = [
{
  id:'kjerag_clerk_tier3', w:6, pri:1, once:true, jobs:['公司职员'],
  cond:s => s.country==='谢拉格' && s.career==='公司职员' && s.careerTier>=0 && s.age>=22 && s.year>=1090 && s.year<=1101 && atCareerPlace(s),
  after:['E:kjerag_clerk_aftermath'],
  text:s => {
    const opening = s.has('kj_clerk_family_name')
      ? '希瓦艾什那张矿单压在最上面。'
      : s.has('kj_clerk_paleroche_name')
        ? '佩尔罗契那张粮单压在最上面，边角还留着酒渍。'
        : s.has('kj_clerk_refused_name')
          ? '蔓珠院那张单子已经被取走，桌上只剩三族的三张。'
          : '三张货单都在桌上，谁也没有先动。';
    const why = s.has('kj_clerk_refused_name')
      ? '唯一经手过这批货单的人'
      : s.has('kj_clerk_manifest_signed')
        ? '唯一见过那队圣山货、又在货单上签过字的人'
        : s.has('kj_clerk_manifest_checked')
          ? '唯一开箱核对过那队货、又在货单上签过字的人'
          : '唯一去蔓珠院问过那队货、又在货单上签过字的人';
    const back = s.has('kj_clerk_demoted') ? '你刚从文员的侧桌被叫回来，' : '';
    if (s.year < 1090) return s.estate==='贵族' ? '你被叫进族中的议事厅。三族的管事坐了一排，蔓珠院的执事最后才到。' + back + '因为你是' + why + '，也因为你是家里的人。桌上摊着今年冬天的账：车马、草料、灯油、盐铁，还有往圣山送的供物；三家都想少摊一份，账房把总账推到你面前。' + opening + '今天要定的不是哪批货，是以后谁替三家记这笔账。' : ('你被叫进族中的议事厅。三族的管事坐了一排，蔓珠院的执事最后才到。' + back + '因为你是' + why + '。桌上摊着今年冬天的账：车马、草料、灯油、盐铁，还有往圣山送的供物；三家都想少摊一份，账房把总账推到你面前。' + opening + '今天要定的不是哪批货，是以后谁替三家记这笔账。');
    const intro = back
      ? '你被叫进喀兰贸易的总裁办公室。' + back + '因为你是' + why + '。'
      : '你被叫进喀兰贸易的总裁办公室，因为你是' + why + '。';
    return s.estate==='贵族' ? '你被叫进喀兰贸易的总裁办公室。' + back + '因为你是' + why + '，也因为你是家里的人。窗子结了霜。恩希欧迪斯把三张单子并排摊开，诺希斯站在桌边翻一份车厢图。' + opening + '恩希欧迪斯要试三族谁先退，诺希斯要车皮和铁路的独立账。今天要定的不是哪批货，是以后谁替谁签字。' : (intro + '窗子结了霜。恩希欧迪斯把三张单子并排摊开，诺希斯站在桌边翻一份车厢图。' + opening + '恩希欧迪斯要试三族谁先退，诺希斯要车皮和铁路的独立账。今天要定的不是哪批货，是以后谁替谁签字。');
  },
  choices:s => s.year < 1090 ? [
    { t:'留在族中账房，把签字权收回来', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({know:3,will:3,fame:1}); return '你留在账房。族中管事把三张单子收进同一个匣子，没有说以后归你；他只把匣子往你这边推了半寸：三家以后还会来，你能让他们先看谁，才算坐稳这个位置。'; } },
    { t:'转去商队（转商人，从行商做起）', r:s => { s.leaveCareer(); s.setCareer('商人',1); s.add({wealth:3,fame:2,know:1}); return '你转去商队，从行商做起，不再走族里的账。'; } },
    { t:'转去货栈的搬运线（转工人，从长工做起）', r:s => { s.leaveCareer(); s.setCareer('工人',1); s.add({know:4,fars:2,will:1}); return '你转去货栈，从长工做起。管事把一叠货单推给你：账可以慢慢学。一车货少一件，关口就少一份凭据。'; } }
  ] : [
    { t:'留在账目课，把签字权收回来', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({know:3,will:3,fame:1}); return '你留在账目课。恩希欧迪斯把三张单子收进同一个匣子，没有说以后归你；他只把匣子往你这边推了半寸：三家以后还会来，你能让他们先看谁，才算坐稳这个位置。诺希斯抬头看了你一眼：连车厢都看不明白，就敢替三家分矿？'; } },
    { t:'转去外贸线（转商人，从行商做起）', r:s => { s.leaveCareer(); s.setCareer('商人',1); s.add({wealth:3,fame:2,know:1}); return '你转去外贸线，从行商做起，不再走内部账。诺希斯没有抬头，只在车厢图上圈了一处轨距，圈得很重。'; } },
    { t:'转铁路技术线（转工人，从铁路工做起）', r:s => { s.leaveCareer(); s.setCareer('工人',1); s.add({know:4,fars:2,will:1}); return '你转去铁路技术线，从铁路工做起。诺希斯把一叠车厢图推给你：账可以慢慢学。轨距差一指，车就翻在雪里。'; } }
  ]
},

{
  id:'kjerag_clerk_tier3_late', w:6, pri:1, once:true, lateOnly:true, jobs:['公司职员'],
  cond:s => s.country==='谢拉格' && s.career==='公司职员' && s.careerTier>=0 && s.age>=22 && inYears(1102,1103)(s) && atCareerPlace(s),
  after:['E:kjerag_clerk_aftermath'],
  before:['E:kjerag_clerk_tier3'],
  text:s => {
    const past = s.has('kj_clerk_family_name')
      ? '希瓦艾什那张矿单还压在桌角，边角被雪水泡软了。'
      : s.has('kj_clerk_paleroche_name')
        ? '佩尔罗契那张粮单还压在桌角，酒渍已经发黑。'
        : s.has('kj_clerk_refused_name')
          ? '蔓珠院那张单子早被取走了，三族的三张还压在桌角。'
          : '三张承运单都还在，谁也没有先动。';
    const back = s.has('kj_clerk_demoted') ? '你从文员的侧桌被叫了回来，' : '';
    return s.estate==='贵族' ? '雪崩之后，喀兰贸易搬进了一间临时办公室。雪水从屋檐滴在木箱上，' + back + '家里派来的人没有进门，只把灾后承运单放在桌上。' + past + '旧账都压在车站的雪里了，这一页要从头写。' : ('雪崩之后，喀兰贸易搬进了一间临时办公室。雪水从屋檐滴在木箱上，' + back + '管事把灾后承运单推到你面前。' + past + '旧账都压在车站的雪里了，这一页要从头写。');
  },
  choices:[
    { t:'留任账目课（升经理）', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({know:4,will:3,fame:1}); return '你留在账目课，升了经理。管事把临时办公室的钥匙交给了你。'; } },
    { t:'转外贸线（转商人，从行商做起）', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.leaveCareer(); s.setCareer('商人',1); s.add({wealth:3,fars:3,know:1}); return '你转去外贸线，从行商做起。山口还没有完全通，但第一支商队已经在坡下等了。'; } },
    { t:'转铁路技术线（转工人，从铁路工做起）', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.leaveCareer(); s.setCareer('工人',1); s.add({know:4,fars:2,will:1}); return '你转去铁路技术线，从铁路工做起。诺希斯没有来，但图纸上多了一行他写的批注。'; } }
  ]
}
];
