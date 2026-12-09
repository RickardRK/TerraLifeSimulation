import type { EventDef } from "../../../../../../types";
import { atCareerPlace } from "../../../../../core/cond";

/* 谢拉格职业：hunter / tier2 */

export const HUNTER_TIER2: EventDef[] = [
{
  id:'kjerag_hunter_tier2', w:7, once:true, settlement:['wild'],
  after:['E:kjerag_hunter_tracks'],
  cond:s => s.country==='谢拉格' && s.career==='猎人' && s.careerTier>=1 && s.age>=20 && s.year<=1103 && atCareerPlace(s),
  text:s => {
    const who = s.family==='佩尔罗契'
      ? '你是佩尔罗契家迁进山里的旁支。'
      : s.family==='布朗陶'
        ? '你出身布朗陶，却在佩尔罗契的猎村里带新猎手；族里有人仍不认你。你父亲那一支早被从布朗陶猎户名册上划掉了。'
        : '雪线猎村的人，多半是佩尔罗契家迁进山里的旁支。';
    const common = (tail: string) => '你第一次被队里推去带新猎手。' + who + '猎场上的脚印比往年多，位置也比往年低。老猎人说，是' + tail + '正把兽往山下赶；可眼前这串脚印不是兽的，走得太直，像有人认着路走。脚印一直通到圣猎的猎场方向的旧猎道。追不追、封不封、报不报，都由你定；出了事，这个位置也得你来担。';
    if (s.year < 1090) return s.estate==='贵族' ? '家里把你安排进山里的猎队，让你跟着老人认路；队里让你带几个新猎手。猎场上的脚印比往年多，位置也比往年低。老猎人说，是山下的牧群和货队正把兽往山下赶；可眼前这串脚印不是兽的，走得太直，像有人认着路走。脚印一直通到圣猎的猎场方向的旧猎道。追不追、封不封、报不报，都由你定；出了事，家里在猎队里的这一点名分也得你来担。' : common('山下的牧群和货队');
    return s.estate==='贵族' ? '家里把你安排进山里的猎队，让你跟着老人认路；队里让你带几个新猎手。猎场上的脚印比往年多，位置也比往年低。老猎人说，是南边的铁路和工地正把兽往山下赶；可眼前这串脚印不是兽的，走得太直，像有人认着路走。脚印一直通到圣猎的猎场方向的旧猎道。追不追、封不封、报不报，都由你定；出了事，家里在猎队里的这一点名分也得你来担。' : common('南边的铁路和工地');
  },
  choices:[
    { t:'带人追下去', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_hunt_chased'); s.add({fars:3,vit:2,will:1}); if (s.chance(0.3)) { s.add({vit:-4}); return '你们追到旧猎道尽头，只找到一堆冷灰。回程时，队伍里少了一个人。'; } return '你们追到旧猎道尽头，脚印消失了。雪地上留着一小块布，不是谢拉格的织法。'; } },
    { t:'先回村报信，封住猎场', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_hunt_sealed'); s.add({will:3,fame:2,know:1}); return '你回村封了猎场。有人骂你胆小，但那年冬天，猎队没有一个人死在山上。'; } },
    { t:'一个人去旧猎道尽头等', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_old_hunting_road'); s.add({fars:3,will:2,know:1}); if (s.chance(0.25)) { s.add({vit:-5}); return '你在旧猎道尽头等到后半夜。有人从雪里走出来，和你擦肩而过，没有停。'; } return '你在旧猎道尽头等到天亮。什么也没等到，只看见圣山方向的雪落得比别处慢。'; } }
  ]
},

{
  id:'kjerag_hunter_aftermath', w:6, once:true, settlement:['wild'],
  cond:s => s.country==='谢拉格' && s.career==='猎人' && s.careerTier>=1 && s.age>=22 && s.year<=1103 && atCareerPlace(s) && (s.has('kj_hunt_chased') || s.has('kj_hunt_sealed') || s.has('kj_old_hunting_road')),
  text:s => s.estate==='贵族' ? (s.has('kj_hunt_sealed') ? '封猎场之后，村里的肉价涨了。有人开始偷偷上山，也有人在夜里把猎物挂到你门口。佩尔罗契旁支的族人问：今年冬天，猎场到底开不开？家里让人带话，说猎场的事由你答。' : s.has('kj_old_hunting_road') ? '旧猎道尽头的那串脚印又出现了，这次一直走到猎村外。族里的人把猎队交给你，也把一句话放在桌上：再追不到，猎队长换人。家里没有替你说一句话。' : '你追过的那条旧猎道被封了。猎队里少人的那家没有闹，只把一双旧靴子放在你门口。族里说，这件事总得有人给个说法；家里让你自己去给。') : (s.has('kj_hunt_sealed')
    ? '封猎场之后，村里的肉价涨了。有人开始偷偷上山，也有人在夜里把猎物挂到你门口。佩尔罗契旁支的族人问：今年冬天，猎场到底开不开？'
    : s.has('kj_old_hunting_road')
      ? '旧猎道尽头的那串脚印又出现了，这次一直走到猎村外。族里的人把猎队交给你，也把一句话放在桌上：再追不到，猎队长换人。'
      : '你追过的那条旧猎道被封了。猎队里少人的那家没有闹，只把一双旧靴子放在你门口。族里说，这件事总得有人给个说法。'),
  choices:[
    { t:'按耶拉冈德的规矩重开猎场，只取够过冬的', r:s => { s.add({will:3,know:2,fame:2,wealth:-1}); if (s.chance(0.3)) { s.add({fame:-2}); return '你按老规矩开了猎场：每户只取需要的，多打一头就收回猎牌。村里过了一个有肉的冬天；开春时，猎队的名字被写在族里的告示上。'; } return '你按老规矩开了猎场，每户只取需要的。村里过了一个有肉的冬天，猎队也开始听你的。'; } },
    { t:'继续封山，把猎队交给族里', r:s => { s.flag('kj_hunter_stepped_down'); s.add({will:2,fame:-1,wealth:-1}); return '你继续封山，也把猎队长交了出去。族里保留了你猎人的身份，但下一个冬天，没人再来问你。'; } },
    { t:'带猎队去旧猎道尽头追到底', r:s => { s.add({fars:3,vit:2,will:2}); if (s.chance(0.25)) { s.add({vit:-5,wealth:-2}); return '你带人追到旧猎道尽头。雪里埋着半截旧路标，不是谢拉格的样式。回程时，你让人把路标带回去。'; } return '你带人追到旧猎道尽头。脚印在那里断了，雪落在你们肩上，像有人在上面撒了一把灰。'; } }
  ]
}
];
