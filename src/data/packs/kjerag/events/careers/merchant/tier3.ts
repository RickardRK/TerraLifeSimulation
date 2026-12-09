import type { EventDef } from "../../../../../../types";
import { atCareerPlace, inYears } from "../../../../../core/cond";

/* 谢拉格职业：merchant / tier3。1090 前商队挂在布朗陶货栈下，1090 后挂在喀兰贸易名下。 */

export const MERCHANT_TIER3: EventDef[] = [
{
  id:'kjerag_merchant_tier3', w:5, once:true,
  cond:s => s.country==='谢拉格' && s.career==='商人' && s.careerTier>=2 && s.age>=28 && s.year<=1101 && atCareerPlace(s),
  after:['E:kjerag_merchant_tier2','E:kjerag_merchant_aftermath'],
  text:s => {
    const solo = s.has('kj_merchant_solo') ? '你从单帮重新攒起几辆车，才又挂回货栈的名下。' : '';
    if (s.year < 1090) return s.estate==='贵族' ? '家里把商队这一摊交到你手上，商队仍挂在布朗陶货栈名下，只有几辆自己的车。' + (s.has('kj_merchant_solo') ? '你离开家里的商队自己跑了两年单帮，才又挂回货栈的名下。' : '') + '布朗陶货栈要你把山口南线的业务优先权让出来：以后你的车队先运布朗陶的货，不接希瓦艾什的。作为交换，布朗陶给你货栈的长期合作和林地资源的优先权，还要在族中议事的桌上替你争一个特批。合同摆在你面前，货栈的账房在等。签下去，商队能走，家里的名字也从此挂在布朗陶的账上。' : ('你成了商队主，但商队仍挂在布朗陶货栈名下，只有几辆自己的车。' + solo + '布朗陶货栈要你把山口南线的业务优先权让出来：以后你的车队先运布朗陶的货，不接希瓦艾什的。作为交换，布朗陶给你货栈的长期合作和林地资源的优先权，还要在族中议事的桌上替你争一个特批。合同摆在你面前，货栈的账房在等。签下去，商队能走，你的名字也从此挂在布朗陶的账上。');
    const offer = s.year < 1097
      ? '菈塔托丝能给的，是布朗陶货栈的长期合作和林地资源的优先权；但这份合作要绕过喀兰贸易的垄断，只能走三族议会的特批。她肯不肯为你动这层关系，才是她真正押上的东西。'
      : '布朗陶已经向希瓦艾什低头；菈塔托丝能给的，只有「我在议会里还能说上几句话」。这合同踩着喀兰贸易垄断的边线，要她在议会里替你争一个特批——她肯不肯动这点残余影响力，才是她真正押上的东西。';
    const witness = s.year >= 1097
      ? '货栈的账房在等，旁边坐着休露丝·布朗陶——她说姐姐让她来看着，但她看合同的眼神，像是第一次见到这种东西。'
      : '货栈的账房在等。';
    return s.estate==='贵族' ? '家里把商队这一摊交到你手上，商队仍挂在喀兰贸易的货栈名下，只有几辆自己的车。' + (s.has('kj_merchant_solo') ? '你离开家里的商队自己跑了两年单帮，才又挂回货栈的名下。' : '') + '布朗陶货栈要你把山口南线的业务优先权让出来：以后你的车队先运布朗陶的货，不接希瓦艾什的。作为交换，' + offer + '合同摆在你面前，' + witness + '签下去，商队能走，家里的名字也从此挂在布朗陶的账上。' : ('你成了商队主，但商队仍挂在喀兰贸易的货栈名下，只有几辆自己的车。' + solo + '布朗陶货栈要你把山口南线的业务优先权让出来：以后你的车队先运布朗陶的货，不接希瓦艾什的。作为交换，' + offer + '合同摆在你面前，' + witness + '签下去，商队能走，你的名字也从此挂在布朗陶的账上。');
  },
  choices:s => s.year < 1090 ? [
    { t:'签下业务优先权，保住商队', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({wealth:4,know:2,will:-2}); if (s.chance(0.3)) { s.leaveToRefugee(); return '你签了。第二年关口换人查账，商队保住了，你的名字被从合同上裁了下来。'; } return '你签了。商队以后先运布朗陶的货，三家的货单第一次都排在坡下等你；账房说这条线上的生意归你。'; } },
    { t:'拒绝让出货源优先权', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({will:4,fame:2,wealth:-2}); return '你拒绝了。货栈的车位不再优先给你，但你手下的车夫一个也没少。'; } },
    { t:'把优先权转给另一家商队', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({fars:3,wealth:2,fame:-1,will:-1}); if (s.chance(0.3)) { s.add({fame:-3}); return '你把合同转了出去，从中抽了一笔。族里后来查到了中间人，你把名字换成了别人的。'; } return '你把业务优先权转了出去，从中抽了一笔。那家商队接下了布朗陶的货，你接下了他们的旧货栈；后来他们和布朗陶走得更近，你在货栈的位置被慢慢挤到了边缘。'; } }
  ] : [
    { t:'签下业务优先权，保住商队', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({wealth:4,know:2,will:-2}); if (s.chance(0.3)) { s.leaveToRefugee(); return '你签了。第二年关口换人查账，商队保住了，你的名字被从合同上裁了下来。'; } return '你签了。商队以后先运布朗陶的货，车皮第一次排满了三号站台；管事说这条线上的生意归你。' + (s.year >= 1097 ? '休露丝盯着你签字，像在记姐姐会怎么处理。' : ''); } },
    { t:'拒绝让出货源优先权', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({will:4,fame:2,wealth:-2}); return '你拒绝了。喀兰贸易的车皮不再优先走你的商队，但你手下的车夫一个也没少。' + (s.year >= 1097 ? '休露丝反而松了一口气。' : ''); } },
    { t:'把优先权转给另一家商队', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({fars:3,wealth:2,fame:-1,will:-1}); if (s.chance(0.3)) { s.add({fame:-3}); return '你把合同转了出去，从中抽了一笔。喀兰贸易后来查到了中间人，你把名字换成了别人的。'; } return '你把业务优先权转了出去，从中抽了一笔。那家商队接下了布朗陶的货，你接下了他们的旧货栈；后来他们和布朗陶走得更近，你在货栈的位置被慢慢挤到了边缘。' + (s.year >= 1097 ? '休露丝皱起眉，像是在算这是不是她要学的「为家族做事」。' : ''); } }
  ]
}
,
{
  id:'kjerag_merchant_tier3_late', w:5, once:true, lateOnly:true,
  cond:s => s.country==='谢拉格' && s.career==='商人' && s.careerTier>=2 && s.age>=28 && inYears(1102,1103)(s) && atCareerPlace(s),
  after:['E:kjerag_merchant_tier2'],
  before:['E:kjerag_merchant_tier3'],
  text:s => s.estate==='贵族' ? '宅邸那场火之后，菈塔托丝不再公开露面，布朗陶货栈换了新管事，管事是休露丝安排的；她自己没有来，只让人带了一句：这条线的生意你看着办。南线的业务账被翻出来，第一页没有签名，最后一页却写着你的名字。家里让你先避一避，你没有走。新管事把笔递给你：这条线的生意以后还做不做？' : '宅邸那场火之后，菈塔托丝不再公开露面，布朗陶货栈换了新管事，管事是休露丝安排的；她自己没有来，只让人带了一句：这条线的生意你看着办。南线的业务账被翻出来，第一页没有签名，最后一页却写着你的名字。新管事把笔递给你：这条线的生意以后还做不做？',
  choices:[
    { t:'接南线的生意，把账重新做一遍', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({wealth:3,know:3,will:1}); return '你接了南线的生意。新管事没有问旧账去哪了，只让你把每一车货都写成能查的名字。'; } },
    { t:'把货源让给三族，自己退到货栈', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({will:3,fame:1,wealth:-1}); return '你把货源让了出去。货栈的灯还亮着，但你从此只管仓里的货，不管路上的车。'; } },
    { t:'把旧账交给新管事，换一条干净的路', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({fars:3,know:2,fame:1}); return '你把旧账交了出去。新管事翻到最后一页，看了很久，最后把自己的名字划掉了。'; } }
  ]
}
];
