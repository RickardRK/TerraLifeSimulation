import type { EventDef } from "../../../../../../types";
import { atCareerPlace } from "../../../../../core/cond";

/* 谢拉格职业：clerk / tier2。1090 前是族中管事的货单，1090 后是喀兰贸易的承运单。 */

export const CLERK_TIER2: EventDef[] = [
{
  id:'kjerag_clerk_tier2', w:8, pri:1, once:true, jobs:['公司职员'],
  cond:s => s.country==='谢拉格' && s.career==='公司职员' && s.careerTier>=1 && s.age>=20 && s.year>=1090 && s.year<=1102 && atCareerPlace(s),
  after:['E:kjerag_clerk_ledger'],
  text:s => {
    const hook = s.has('kj_clerk_manifest_checked')
      ? '那队没有编号兽皮的货又回来了，这次单子上写着「佩尔罗契的粮酒」。'
      : s.has('kj_clerk_manifest_signed')
        ? '那队写「圣山」的货没有回来，但它的号牌出现在今天的货单上。'
        : s.has('kj_clerk_temple_checked')
          ? '你上次去蔓珠院问过的那队货，今天换了另一张货单回来。'
        : '你上次问过的圣山货，今天又出现在货单上。';
    if (s.year < 1090) return s.estate==='贵族' ? '入冬前最后一批商队只有八匹驮兽的脚力，三族和蔓珠院各送来一张货单：希瓦艾什的矿务管事要矿石和锻刀，佩尔罗契的粮队管事要粮食和酒，布朗陶的货栈账房要毛皮和兽皮披肩，蔓珠院的灯油执事只要那盏酥油灯。四批货只赶得上一趟。' + hook + '族中管事把「这趟归谁」推到你面前，自己先退开半步，像是怕站在任何一家的名字旁边；这是你第一次以家里的名义在货单上签字。判给谁，谁就欠你一个人情；货压在关口，误期的账也算你的。' : ('入冬前最后一批商队只有八匹驮兽的脚力，三族和蔓珠院各送来一张货单：希瓦艾什的矿务管事要矿石和锻刀，佩尔罗契的粮队管事要粮食和酒，布朗陶的货栈账房要毛皮和兽皮披肩，蔓珠院的灯油执事只要那盏酥油灯。四批货只赶得上一趟。' + hook + '族中管事把「这趟归谁」推到你面前，自己先退开半步，像是怕站在任何一家的名字旁边；他第一次让你在货单上签字。判给谁，谁就欠你一个人情；货压在关口，误期的账也算你的。');
    const when = s.year <= 1097 ? '大典前' : '大典之后';
    return s.estate==='贵族' ? when + '，三族和蔓珠院各送来一张承运单：希瓦艾什的矿务管事要矿石和锻刀，佩尔罗契的粮队管事要粮食和酒，布朗陶的货栈账房要毛皮和兽皮披肩，蔓珠院的灯油执事只要那盏酥油灯。四批货只抢到一节车厢。' + hook + '承运的货栈只做转手，不想得罪任何一家；主管把「车厢归属」推到你面前，自己先退开半步，像是怕站在任何一家的名字旁边；这是你第一次以家里的名义在承运单上签字。判给谁，谁就欠货栈一个人情；车扣在关口，责任也算你的。' : (when + '，三族和蔓珠院各送来一张承运单：希瓦艾什的矿务管事要矿石和锻刀，佩尔罗契的粮队管事要粮食和酒，布朗陶的货栈账房要毛皮和兽皮披肩，蔓珠院的灯油执事只要那盏酥油灯。四批货只抢到一节车厢。' + hook + '承运的货栈只做转手，不想得罪任何一家；主管把「车厢归属」推到你面前，自己先退开半步，像是怕站在任何一家的名字旁边；他第一次让你签字。判给谁，谁就欠货栈一个人情；车扣在关口，责任也算你的。');
  },
  choices:s => s.year < 1090 ? [
    { t:'把这趟货判给希瓦艾什的矿石与锻刀', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_clerk_family_name'); s.add({wealth:2,know:1,fame:1}); return '你把这趟货判给了希瓦艾什。矿石和锻刀出了图里卡姆关口，佩尔罗契的粮队和布朗陶的管事在坡下站了很久。'; } },
    { t:'把这趟货判给佩尔罗契的粮食与酒', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_clerk_paleroche_name'); s.add({will:2,know:2,fame:1}); return '你把这趟货判给了佩尔罗契。粮包在雪里受了潮，酒从破桶里漏出来，一路滴到坡下。'; } },
    { t:'四张都写「暂扣」，把货压在关口等蔓珠院执事来', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_clerk_refused_name'); s.add({will:2,fars:2,fame:1}); return '你在四张单子上都写了「暂扣」。货停在关口，三家的人都在等，蔓珠院的人最后才到。'; } },
    { t:'从印信和蹄印看出这批货真正去哪', req:s => s.stats.fars>=35, reqText:'远见不足（需 35）', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_clerk_foresaw'); s.add({fars:3,know:2,will:1}); return '你把四张单子的印信和蹄印对在一起，发现它们都指向一条不在单子上的路。你把货扣下，没有签字。'; } }
  ] : [
    { t:'把车厢判给希瓦艾什的矿石与锻刀', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_clerk_family_name'); s.add({wealth:2,know:1,fame:1}); return '你把车厢判给了希瓦艾什。矿车出了图里卡姆关口，但矿石和锻刀在图里卡姆关外被扣下了一半；佩尔罗契的粮车和布朗陶的管事在坡下站了很久。'; } },
    { t:'把车厢判给佩尔罗契的粮食与酒', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_clerk_paleroche_name'); s.add({will:2,know:2,fame:1}); return '你把车厢判给了佩尔罗契。车在关口被扣下，酒从破桶里漏出来，一路滴到坡下。'; } },
    { t:'四张都写「暂扣」，把车扣下等蔓珠院执事来', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_clerk_refused_name'); s.add({will:2,fars:2,fame:1}); return '你在四张单子上都写了「暂扣」。车停在关口，三家的人都在等，蔓珠院的人最后才到。'; } },
    { t:'从车皮编号看出这批货真正去哪', req:s => s.stats.fars>=35, reqText:'远见不足（需 35）', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_clerk_foresaw'); s.add({fars:3,know:2,will:1}); return '你把四张单子的车皮编号排在一起，发现它们都指向同一个不在单子上的站台。你把车扣下，没有签字。'; } }
  ]
},

{
  id:'kjerag_clerk_aftermath', w:7, pri:1, once:true, jobs:['公司职员'],
  cond:s => s.country==='谢拉格' && s.career==='公司职员' && s.careerTier>=1 && s.age>=22 && s.year>=1090 && s.year<=1102 && atCareerPlace(s) && (s.has('kj_clerk_family_name') || s.has('kj_clerk_paleroche_name') || s.has('kj_clerk_refused_name') || s.has('kj_clerk_foresaw')),
  after:['E:kjerag_clerk_tier2'],
  text:s => {
    if (s.year < 1090) return s.estate==='贵族' ? (s.has('kj_clerk_foresaw') ? '你抄下的那条路对上了另一条不在货单上的线。蔓珠院和族中的账房都来问过一次；管事没有再提那趟货，家里也没有再问。' : s.has('kj_clerk_family_name') ? '货出了图里卡姆关口，矿石和锻刀在半路被截了一半。希瓦艾什要矿路照旧，佩尔罗契要粮酒的损失有人赔，布朗陶要兽皮披肩先走，蔓珠院只问酥油灯算谁的。族中管事把原始货单放在你桌上，说：现在不是问账，是问谁签的字——你签的是家里的名。' : s.has('kj_clerk_paleroche_name') ? '货在关口被扣了。佩尔罗契的粮食受了潮，酒渗进木箱；希瓦艾什要矿路先开，布朗陶要兽皮披肩先走，蔓珠院问酥油灯还算不算供物。族中管事把原始货单放在你桌上，没有替你说话。' : '货一直停在关口。希瓦艾什说矿路不能断，佩尔罗契说粮车不能烂在雪里，布朗陶说毛皮不能烂在雪里；蔓珠院最后把酥油灯取走，留下一个没有裁决的关口。族中管事说：你扣的货，你去把话说清楚，家里不会替你出面。') : ((s.has('kj_clerk_foresaw')
      ? '你抄下的那条路对上了另一条不在货单上的线。蔓珠院和族中的账房都来问过一次；管事没有再提那趟货。'
      : s.has('kj_clerk_family_name')
        ? '货出了图里卡姆关口，矿石和锻刀在半路被截了一半。希瓦艾什要矿路照旧，佩尔罗契要粮酒的损失有人赔，布朗陶要兽皮披肩先走，蔓珠院只问酥油灯算谁的。管事把原始货单放在你桌上，说：现在不是问账，是问谁签的字。'
        : s.has('kj_clerk_paleroche_name')
          ? '货在关口被扣了。佩尔罗契的粮食受了潮，酒渗进木箱；希瓦艾什要矿路先开，布朗陶要兽皮披肩先走，蔓珠院问酥油灯还算不算供物。管事把原始货单放在你桌上。'
          : '货一直停在关口。希瓦艾什说矿路不能断，佩尔罗契说粮车不能烂在雪里，布朗陶说毛皮不能烂在雪里；蔓珠院最后把酥油灯取走，留下一个没有裁决的关口。管事说：你扣的货，你去把话说清楚。'));
    return s.estate==='贵族' ? (s.has('kj_clerk_foresaw') ? '你抄下的车皮编号对上了另一条不在承运单上的线。蔓珠院和账目课都来问过一次；主管没有再提那节车厢，家里也没有再问。' : s.has('kj_clerk_family_name') ? '车出了图里卡姆关口，但矿石和锻刀在边境检查站被扣了一半。希瓦艾什要矿路照旧，佩尔罗契要粮酒的损失有人赔，布朗陶要兽皮披肩先走，蔓珠院只问酥油灯算谁的。主管把原始承运单放在你桌上，说：现在不是问账，是问谁签的字——你签的是家里的名。' : s.has('kj_clerk_paleroche_name') ? '车在关口被扣了。佩尔罗契的粮食受了潮，酒渗进木箱；希瓦艾什要矿路先开，布朗陶要兽皮披肩先走，蔓珠院问酥油灯还算不算供物。主管把原始承运单放在你桌上，没有替你说话。' : '车一直停在关口。希瓦艾什说矿路不能断，佩尔罗契说粮车不能烂在雪里，布朗陶说毛皮和兽皮披肩不能烂在雪里；蔓珠院最后把酥油灯取走，留下一个没有裁决的关口。主管说：你扣的车，你去把话说清楚，家里不会替你出面。') : ((s.has('kj_clerk_foresaw')
      ? '你抄下的车皮编号对上了另一条不在承运单上的线。蔓珠院和账目课都来问过一次；主管没有再提那节车厢。'
      : s.has('kj_clerk_family_name')
        ? '车出了图里卡姆关口，但矿石和锻刀在边境检查站被扣了一半。希瓦艾什要矿路照旧，佩尔罗契要粮酒的损失有人赔，布朗陶要兽皮披肩先走，蔓珠院只问酥油灯算谁的。主管把原始承运单放在你桌上，说：现在不是问账，是问谁签的字。'
        : s.has('kj_clerk_paleroche_name')
          ? '车在关口被扣了。佩尔罗契的粮食受了潮，酒渗进木箱；希瓦艾什要矿路先开，布朗陶要兽皮披肩先走，蔓珠院问酥油灯还算不算供物。主管把原始承运单放在你桌上。'
          : '车一直停在关口。希瓦艾什说矿路不能断，佩尔罗契说粮车不能烂在雪里，布朗陶说毛皮和兽皮披肩不能烂在雪里；蔓珠院最后把酥油灯取走，留下一个没有裁决的关口。主管说：你扣的车，你去把话说清楚。'));
  },
  choices:s => s.year < 1090 ? [
    { t:'交出原始货单', r:s => { if (s.has('kj_clerk_foresaw')) { s.add({will:3,know:2,fame:2}); return '你把抄件交了出去。蔓珠院顺着那条线查了一次，你没有降职，但管事从此不再让你碰货单。'; } s.flag('kj_clerk_demoted'); s.setCareerTier(0); s.add({will:3,know:2,fame:1}); return '你把原始货单交了出去。三家都没有再追，你从管事的长桌挪回了文员的侧桌。'; } },
    { t:'把责任推给管事（可能降为文员）', r:s => { s.add({know:2,wealth:1,will:-2}); if (s.chance(0.4)) { s.flag('kj_clerk_demoted'); s.setCareerTier(0); return '你把责任推回给管事。他保住了自己，也把你从管事名单上划掉了。'; } return '你把责任推回给管事。他什么也没说，只把原始单子锁进了柜子。'; } },
    { t:'辞去族中的差事，去布朗陶货栈（转商人，从行商做起）', r:s => { s.leaveCareer(); s.setCareer('商人',1); s.add({fars:3,will:2,wealth:-1}); return '你辞了差事，从行商做起。账本换了封面，路还是那几条。'; } }
  ] : [
    { t:'交出原始承运单', r:s => { if (s.has('kj_clerk_foresaw')) { s.add({will:3,know:2,fame:2}); return '你把编号抄件交了出去。蔓珠院顺着那条线查了一次，你没有降职，但主管从此不再让你碰承运单。'; } s.flag('kj_clerk_demoted'); s.setCareerTier(0); s.add({will:3,know:2,fame:1}); return '你把原始承运单交了出去。三家都没有再追，你从职员的长桌挪回了文员的侧桌。'; } },
    { t:'把责任推给主管（可能降为文员）', r:s => { s.add({know:2,wealth:1,will:-2}); if (s.chance(0.4)) { s.flag('kj_clerk_demoted'); s.setCareerTier(0); return '你把责任推回给主管。他保住了自己，也把你从主管名单上划掉了。'; } return '你把责任推回给主管。他什么也没说，只把原始单子锁进了柜子。'; } },
    { t:'辞去喀兰贸易，去布朗陶货栈（转商人，从行商做起）', r:s => { s.leaveCareer(); s.setCareer('商人',1); s.add({fars:3,will:2,wealth:-1}); return '你辞了职，从行商做起。账本换了封面，路还是那几条。'; } }
  ]
}
];
