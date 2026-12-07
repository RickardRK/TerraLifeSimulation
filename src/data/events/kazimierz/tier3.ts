import type { EventDef } from "../../../types";

/* 卡西米尔事件：KZ_EVENTS_TIER3。id 与顺序由 index.ts 固定。 */

export const KZ_EVENTS_TIER3: EventDef[] = [
{
    id:'kazimierz_retire', w:6, once:true, settlement:['town'],
    cond:s => s.country==='卡西米尔' && s.career==='骑士' && s.age>=32,
    text:s => '赞助商换了人。新的经纪人把你的合同放在桌上，说这个年纪，观众想看的是「告别」。',
    choices:[
      { t:'办一场告别赛', r:s => { s.retiredFrom='骑士'; s.leaveCareer(); s.flag('retired'); s.add({wealth:3,fame:4,will:-2}); return '你在满场的掌声里离开了赛场。散场之后，看台空得很快。'; } },
      { t:'不办，直接退役', r:s => { s.retiredFrom='骑士'; s.leaveCareer(); s.flag('retired'); s.add({will:3,fame:-2,wealth:-1}); return '你没开告别赛。有人骂你不懂规矩，也有人说这才像你。'; } },
      { t:'转去带新人', r:s => { s.setCareer('佣兵',1); s.add({know:3,fame:2}); return '你去了训练场。那些年轻人看你的眼神，跟你当年看别人一样。'; } }
    ]
  }
];
