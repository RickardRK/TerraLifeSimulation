import type { EventDef } from "../../../../../../types";
import { atPlace, inYears } from "../../../../../cond";

/* 谢拉格职业：merchant / tier1 */

export const MERCHANT_TIER1: EventDef[] = [
{
  id:'kjerag_merchant_ledger', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.career==='商人' && s.age>=18 && inYears(1090,1103)(s) && atPlace(['图里卡姆','布朗陶货栈','布朗陶领地','科林斯镇','布里格关口','三号站台','银心湖','乡下','无名小镇'])(s),
  text:s => {
    const fromClerk = s.has('kj_clerk_family_name') || s.has('kj_clerk_paleroche_name') || s.has('kj_clerk_refused_name');
    const who = fromClerk
      ? '你在喀兰贸易替人看过太多承运单，现在第一次以自己的名义收货。'
      : '';
    const vet = s.careerTier>=2 ? '你在这行已经有些年头。' : '';
    return vet + who + '你不在喀兰贸易的编制里，只替它跑过几趟零货。你从布朗陶林地收了一批毛皮，到了图里卡姆才发现，喀兰贸易的收购价压得比去年低了三成；布朗陶货栈只替林牧产品找买家，不养车队。货在你手里，仓租在涨，能吃下这批货的却只有喀兰贸易。';
  },
  choices:[
    { t:'按喀兰贸易的价出货，先回本', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({wealth:2,know:2,will:-1}); return '你把毛皮按喀兰贸易的价出了。回本了，但这一趟几乎白跑；收货的人说，明年还可以这个价。'; } },
    { t:'绕开喀兰贸易，去三族铺子找买家', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({fars:3,fame:2,wealth:-1}); if (s.chance(0.25)) { s.add({fame:-2,wealth:-1}); return '你跑了三家铺子，两家只肯赊账，一家把价压得比喀兰贸易还低。货最后没出手。'; } return '你找到一家布朗陶的铺子，价钱比喀兰贸易高一点；对方说，以后有货先送来。'; } },
    { t:'把毛皮压在货栈，等雪化再卖', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({know:3,wealth:-1}); if (s.chance(0.3)) { s.add({wealth:-2}); return '雪化得比往年晚，仓租先吃掉了你的一半利润。你最后把货折给了货栈。'; } return '你压到雪化。图里卡姆的价涨了一点，你赚得不多，但第一次觉得价是自己等出来的。'; } }
  ]
}
];
