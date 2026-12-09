import type { EventDef } from "../../../../../../types";
import { atCareerPlace } from "../../../../../core/cond";

/* 谢拉格职业：guard / tier2 */

export const GUARD_TIER2: EventDef[] = [
{
  id:'kjerag_guard_tier2', w:7, once:true,
  after:['E:kjerag_guard_watch'],
  cond:s => s.country==='谢拉格' && s.career==='卫士' && s.careerTier>=1 && s.age>=22 && s.year<=1103 && atCareerPlace(s),
  text:s => s.estate==='贵族' ? '家里让你到山门当值，带一队人。按旧例，山门的粮饷和轮值都从佩尔罗契来；今晚三族的车队却一前一后到了，都说自己有急事，都让你先放。名册上只写了人数，没写谁家的货。你是今晚当值的人，名字还挂在族里的名册上；放错一队，山门这身甲和家里的脸面都保不住。' : '你带一队人守在山门。按旧例，山门的粮饷和轮值都从佩尔罗契来；今晚三族的车队却一前一后到了，都说自己有急事，都让你先放。名册上只写了人数，没写谁家的货。你是今晚当值的人；放错一队，山门和这身甲都保不住。',
  choices:[
    { t:'按名册一辆一辆查', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_guard_searched'); s.add({will:3,know:2,fame:1}); if (s.chance(0.3)) { s.add({fame:-2,vit:-2}); return '你查了第一辆，第二辆车上的人就动了手。你按住刀柄，等对方先松手。'; } return '你一辆一辆查完。最后一辆车上的管事下车，把名册拿过去看了很久，才签字。'; } },
    { t:'先放佩尔罗契家的车', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_guard_favored_pearlrochi'); s.add({fame:1,wealth:1,will:-1}); return '你放了佩尔罗契家的车。另一家的管事没有吵，只把你的名字记了下来。'; } },
    { t:'去请圣山的长老来定', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_guard_asked_elder'); s.add({will:2,know:1,fars:1}); return '你去请长老。长老来得不快，两家的车在关口外等了一个下午，谁也没再催。'; } },
    { t:'从队形看出哪一家在藏人', req:s => s.stats.fars>=35, reqText:'远见不足（需 35）', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_guard_foresaw'); s.add({fars:3,know:2,will:1}); return '你看见最后一辆车的辙比前面深，车帘后面有人影。你让那辆车单独停在火把下，没有惊动其他人。'; } }
  ]
},

{
  id:'kjerag_guard_aftermath', w:6, once:true,
  cond:s => s.country==='谢拉格' && s.career==='卫士' && s.careerTier>=1 && s.age>=24 && s.year<=1103 && atCareerPlace(s) && (s.has('kj_guard_searched') || s.has('kj_guard_favored_pearlrochi') || s.has('kj_guard_asked_elder') || s.has('kj_guard_foresaw')),
  text:s => s.estate==='贵族' ? (s.has('kj_guard_foresaw') ? '你那一晚没让车队进山门，也没死人。族里查了半个月，最后把那辆车的货主叫来问话；你交出的是一份队形记录，不是名册。家里没有出面，也没有让人来传话。' : s.has('kj_guard_favored_pearlrochi') ? '被你放行的那家车队出了事：车上搜出了不该有的东西。另一家的管事把你那晚的名字递到了族里，说你收了佩尔罗契家的钱——家里把这句原话带给了你，让你自己去说清。' : s.has('kj_guard_asked_elder') ? '长老那天没有当场定下谁对谁错。现在两家的车都堵在山门，族里让你去把门重新开一遍，也把话说清楚；家里只送来一句：别把长老拖进来。' : '你查过的那队人里，有一个再没从山门回来。族里问你那晚到底查到了什么，另一个人却让你把名册烧了；家里没有表态。') : (s.has('kj_guard_foresaw')
    ? '你那一晚没让车队进山门，也没死人。族里查了半个月，最后把那辆车的货主叫来问话；你交出的是一份队形记录，不是名册。'
    : s.has('kj_guard_favored_pearlrochi')
    ? '被你放行的那家车队出了事：车上搜出了不该有的东西。另一家的管事把你那晚的名字递到了族里，说你收了佩尔罗契家的钱。'
    : s.has('kj_guard_asked_elder')
      ? '长老那天没有当场定下谁对谁错。现在两家的车都堵在山门，族里让你去把门重新开一遍，也把话说清楚。'
      : '你查过的那队人里，有一个再没从山门回来。族里问你那晚到底查到了什么，另一个人却让你把名册烧了。'),
  choices:[
    { t:'把名册和实情全部交出去', r:s => { if (s.has('kj_guard_foresaw')) { s.add({will:4,know:2,fame:2}); return '你把队形记录交了上去。族里顺着那辆车的辙查到了货主，当值的人一个也没有被推出去。'; } s.add({will:4,know:2,fame:2}); if (s.has('kj_guard_favored_pearlrochi') && s.chance(0.4)) { s.leaveToRefugee(); return '你把名册交了出去。族里收回了你的甲，也收回了你守山门的资格。你从侧门离开，没人送。'; } return '你把名册交了出去。族里没有收回你的甲，但从那晚起，山门的钥匙换了人管。'; } },
    { t:'把名册烧了，保下当值的人', r:s => { s.add({know:2,will:-2,fame:1}); if (s.chance(0.3)) { s.leaveToRefugee(); return '你烧了名册。族里查了半个月，最后把你的名字从当值名册上划掉了。'; } return '你烧了名册。族里没有查到你，但另一个当值的人被调去了最远的矿点。'; } },
    { t:'调去领地当差（仍是卫士，不再守山门）', roles:['civilian','noble','infected','retired'], r:s => { s.flag('kj_guard_transferred'); s.add({will:2,fars:2,wealth:-1}); return '你调去领地，仍是卫士，只是不再守山门。佩尔罗契家的老人把你安排在领界上，说那里不需要名册。'; } }
  ]
}
];
