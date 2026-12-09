import type { EventDef } from "../../../../../../types";
import { atCareerPlace } from "../../../../../core/cond";

/* 谢拉格职业：merchant / tier1。1090 前只跟三族铺子和货栈打交道，1090 后才有喀兰贸易的收购价。 */

export const MERCHANT_TIER1: EventDef[] = [
{
  id:'kjerag_merchant_ledger', w:7, once:true,
  cond:s => s.country==='谢拉格' && s.career==='商人' && s.age>=18 && s.year<=1103 && atCareerPlace(s),
  text:s => {
    const fromClerk = s.has('kj_clerk_family_name') || s.has('kj_clerk_paleroche_name') || s.has('kj_clerk_refused_name');
    const who = fromClerk
      ? '你在族中的账房替人看过太多货单，现在第一次以自己的名义收货。'
      : '';
    const vet = (s.careerTier>=2 || s.age>=30) ? '你在这行已经有些年头。' : '';
    const companyWho = fromClerk ? '你在公司的账目课看过太多承运单，现在第一次以自己的名义收货。' : '';
    if (s.year < 1090) return s.estate==='贵族' ? vet + (fromClerk ? '你在家里的账房看过太多货单，现在第一次自己经手一票货。' : '') + '家里让你带一趟货，说是让你学着看价。你从布朗陶林地收了一批毛皮，到了图里卡姆才发现，三族铺子的收购价压得比去年低了三成；布朗陶货栈只替林牧产品找买家，不养车队。货在你手里，仓租在涨，能吃下这批货的却只有那几家铺子。' : (vet + who + '你不挂在任何一家的名下，只替三族跑过几趟零货。你从布朗陶林地收了一批毛皮，到了图里卡姆才发现，三族铺子的收购价压得比去年低了三成；布朗陶货栈只替林牧产品找买家，不养车队。货在你手里，仓租在涨，能吃下这批货的却只有那几家铺子。');
    return s.estate==='贵族' ? vet + (fromClerk ? '你在公司的账目课看过太多承运单，现在家里让你自己经手一票货。' : '') + '家里让你带一趟货，说是历练。你从布朗陶林地收了一批毛皮，到了图里卡姆才发现，喀兰贸易的收购价压得比去年低了三成；布朗陶货栈只替林牧产品找买家，不养车队。货在你手里，仓租在涨，能吃下这批货的却只有喀兰贸易。' : (vet + companyWho + '你不在喀兰贸易的名册里，只替它跑过几趟零货。你从布朗陶林地收了一批毛皮，到了图里卡姆才发现，喀兰贸易的收购价压得比去年低了三成；布朗陶货栈只替林牧产品找买家，不养车队。货在你手里，仓租在涨，能吃下这批货的却只有喀兰贸易。');
  },
  choices:s => s.year < 1090 ? [
    { t:'按铺子的价出货，先回本', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({wealth:2,know:2,will:-1}); return '你把毛皮按铺子的价出了。回本了，但这一趟几乎白跑；收货的人说，明年还可以这个价。'; } },
    { t:'绕开那几家铺子，去三族别的买家', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({fars:3,fame:2,wealth:-1}); if (s.chance(0.25)) { s.add({fame:-2,wealth:-1}); return '你跑了三家铺子，两家只肯赊账，一家把价压得更低。货最后没出手。'; } return '你找到一家布朗陶的铺子，价钱比那几家高一点；对方说，以后有货先送来。'; } },
    { t:'把毛皮压在货栈，等雪化再卖', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({know:3,wealth:-1}); if (s.chance(0.3)) { s.add({wealth:-2}); return '雪化得比往年晚，仓租先吃掉了你的一半利润。你最后把货折给了货栈。'; } return '你压到雪化。图里卡姆的价涨了一点，你赚得不多，但第一次觉得价是自己等出来的。'; } }
  ] : [
    { t:'按喀兰贸易的价出货，先回本', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({wealth:2,know:2,will:-1}); return '你把毛皮按喀兰贸易的价出了。回本了，但这一趟几乎白跑；收货的人说，明年还可以这个价。'; } },
    { t:'绕开喀兰贸易，去三族铺子找买家', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({fars:3,fame:2,wealth:-1}); if (s.chance(0.25)) { s.add({fame:-2,wealth:-1}); return '你跑了三家铺子，两家只肯赊账，一家把价压得比喀兰贸易还低。货最后没出手。'; } return '你找到一家布朗陶的铺子，价钱比喀兰贸易高一点；对方说，以后有货先送来。'; } },
    { t:'把毛皮压在货栈，等雪化再卖', r:s => { s.setCareerTier(Math.max(1, s.careerTier)); s.add({know:3,wealth:-1}); if (s.chance(0.3)) { s.add({wealth:-2}); return '雪化得比往年晚，仓租先吃掉了你的一半利润。你最后把货折给了货栈。'; } return '你压到雪化。图里卡姆的价涨了一点，你赚得不多，但第一次觉得价是自己等出来的。'; } }
  ]
}
];
