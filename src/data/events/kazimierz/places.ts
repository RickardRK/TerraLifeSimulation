import type { EventDef } from "../../../types";

/* 卡西米尔事件：KZ_EVENTS_PLACES。id 与顺序由 index.ts 固定。 */

export const KZ_EVENTS_PLACES: EventDef[] = [
{
    id:'kazimierz_bets', w:5, once:true, settlement:['town'],
    cond:s => s.country==='卡西米尔' && s.age>=18,
    text:s => '赛前，有人塞给你一张纸条，上面写着一个名字和一个数，说照这个买。',
    choices:[
      { t:'照买', r:s => { if (s.stats.wealth>=2) { s.add({wealth:-2}); if (s.chance(0.4)) { s.add({wealth:5}); return '你赢了。纸条上那个人确实赢了，赢得很干净。'; } return '你输了。赛后有人拍了拍你的肩，说下次还有机会。'; } s.add({will:1}); return '你连下注的钱都不够。'; } },
      { t:'把纸条交上去', r:s => { s.add({fame:2,will:1}); if (s.chance(0.3)) { s.add({vit:-4}); return '交上去的第三天，你在巷子里被人堵了。'; } return '赛场查了一批人。纸条的事没有再被提起。'; } },
      { t:'扔了，当没看过', r:s => { s.add({will:2}); return '你把纸条扔进了排水沟。那天晚上的比赛你照常看完了。'; } }
    ]
  }
];
