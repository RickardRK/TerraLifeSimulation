import type { EventDef } from "../../../../../../types";
import { atCareerPlace, inYears } from "../../../../../core/cond";

/* 谢拉格职业：guard / tier3。1090 前只有三族和圣山，1090 后有锏/魏斯与山雪鬼。 */

export const GUARD_TIER3: EventDef[] = [
{
  id:'kjerag_guard_tier3', w:5, once:true,
  cond:s => s.country==='谢拉格' && s.career==='卫士' && s.careerTier>=2 && s.age>=28 && s.year<=1101 && atCareerPlace(s),
  after:['E:kjerag_guard_aftermath'],
  text:s => {
    const back = s.has('kj_guard_transferred') ? '你从领地调回山门，甲还没换。' : '';
    if (s.year < 1090) return s.estate==='贵族' ? back + '族里把你叫到山门议事厅，要你接守将——从前坐在这个位置上的，是你家的长辈。山门的日常守卫按旧例由佩尔罗契家出人，粮饷和轮值都从佩尔罗契来；三族却把旗送到你面前。希瓦艾什的管事说山口迟早要开，佩尔罗契的老人说山门不能改旧例，布朗陶只问货从哪道门过；圣山的长老坐在角落里，没有先开口。升错一面，家里在山门的名分和这身甲都得交出去。' : (back + '族里把你叫到山门议事厅，要你接守将。山门的日常守卫按旧例由佩尔罗契家出人，粮饷和轮值都从佩尔罗契来；三族却把旗送到你面前。希瓦艾什的管事说山口迟早要开，佩尔罗契的老人说山门不能改旧例，布朗陶只问货从哪道门过；圣山的长老坐在角落里，没有先开口。升错一面，你这身甲和山门的钥匙都得交出去。');
    return s.estate==='贵族' ? back + '族里把你叫到山门议事厅，要你接守将——从前坐在这个位置上的，是你家的长辈。山门的日常守卫按旧例由佩尔罗契家出人，粮饷和轮值都从佩尔罗契来；三族却把旗送到你面前。锏来山门挑山雪鬼的苗子，顺带把你排好的队形打散了，说守山门不是摆给人看的。希瓦艾什家的车队停在坡下，魏斯站在车辕边，手里压着一封没有拆的信；升错一面，家里在山门的名分和这身甲都得交出去。' : (back + '族里把你叫到山门议事厅，要你接守将。山门的日常守卫按旧例由佩尔罗契家出人，粮饷和轮值都从佩尔罗契来；三族却把旗送到你面前。锏来山门挑山雪鬼的苗子，顺带把你排好的队形打散了，说守山门不是摆给人看的。希瓦艾什家的车队停在坡下，魏斯站在车辕边，手里压着一封没有拆的信；升错一面，你这身甲和山门的钥匙都得交出去。');
  },
  choices:s => s.year < 1090 ? [
    { t:'三面旗都不升', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({will:4,fame:1}); if (s.chance(0.3)) { s.leaveToRefugee(); return '你谁也没升。三族都没有当场发作，但第二天，山门的钥匙换了人。'; } return '你谁也没升。山门前空了一整天，三族的车队都停在坡下。'; } },
    { t:'先升佩尔罗契家的旗', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({fame:2,wealth:1,will:-2}); return '你升了佩尔罗契家的旗。另外两家的车队没有进山门，只把名字记了下来。'; } },
    { t:'先升希瓦艾什家的旗，先接管事递来的那封信', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({fars:3,know:2,fame:1,will:-1}); return '你升了希瓦艾什家的旗。希瓦艾什的管事没有拆信，只把信递给你：这封不是给山门的，是给你自己的。'; } },
    { t:'让三面旗一起升', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({fame:3,fars:2,know:1,will:-2}); return '你让人把三面旗一起升上去。风从山口灌进来，三面旗缠在一起，谁也没比谁高。'; } }
  ] : [
    { t:'三面旗都不升', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({will:4,fame:1}); if (s.chance(0.3)) { s.leaveToRefugee(); return '你谁也没升。三族都没有当场发作，但第二天，山门的钥匙换了人。'; } return '你谁也没升。山门前空了一整天，三族的车队都停在坡下。'; } },
    { t:'先升佩尔罗契家的旗', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({fame:2,wealth:1,will:-2}); return '你升了佩尔罗契家的旗。另外两家的车队没有进山门，只把名字记了下来。'; } },
    { t:'先升希瓦艾什家的旗，先看魏斯那封信', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({fars:3,know:2,fame:1,will:-1}); return '你升了希瓦艾什家的旗。魏斯没有拆信，只把信递给你：这封不是给山门的，是给你自己的。'; } },
    { t:'让三面旗一起升', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({fame:3,fars:2,know:1,will:-2}); return '你让人把三面旗一起升上去。风从山口灌进来，三面旗缠在一起，谁也没比谁高。'; } }
  ]
}
,
{
  id:'kjerag_guard_tier3_late', w:5, once:true, lateOnly:true,
  cond:s => s.country==='谢拉格' && s.career==='卫士' && s.careerTier>=2 && s.age>=28 && inYears(1102,1103)(s) && atCareerPlace(s),
  after:['E:kjerag_guard_aftermath'],
  before:['E:kjerag_guard_tier3'],
  text:s => s.estate==='贵族' ? '雪崩之后，山门换了新守将。锏不在，魏斯也不在；佩尔罗契的粮饷早断了，家里也拿不出粮来补山门的缺，山雪鬼的去处还没定，也还没接住山门。三族的车队先到了，新立的规矩还没刻上木牌，谁先过、谁后过，又落回你手里。' : '雪崩之后，山门换了新守将。锏不在，魏斯也不在；佩尔罗契的粮饷早断了，山雪鬼虽转成官军，却还没接住山门。三族的车队先到了，新立的规矩还没刻上木牌，谁先过、谁后过，又落回你手里。',
  choices:[
    { t:'凭记忆里的旧例守门（粮饷早已断了）', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({will:4,fame:2}); return '你按旧例守了门。粮饷早就断了，规矩还在你脑子里；三族的车队都过了，但每一辆都被你记了下来。'; } },
    { t:'让三族自己接管山门，自己退到领界', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({will:2,fars:2,wealth:-1}); return '你退到领界。山门换了人，雪地上少了你的脚印。'; } },
    { t:'去问圣女恩雅，山门的事她怎么看', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({know:3,fars:2,fame:1}); return '恩雅没有立刻回答。她只让人传话给三族：山门的事，她看着；又让你把这一夜的哨报留下。第二天，议会被叫去议事，蔓珠院没有接管防务。'; } }
  ]
}
,
{
  id:'kjerag_guard_snow_ghost', w:4, once:true, // 山雪鬼组建/活跃窗口 1093–1096；1102–1103 另有 late 后续
  cond:s => s.country==='谢拉格' && s.career==='卫士' && s.careerTier>=3 && s.age>=30 && inYears(1093,1096)(s) && atCareerPlace(s),
  text:s => s.estate==='贵族' ? '恩希欧迪斯要在山门之外挑一队人：名字不进三族名册，也不归山门调。魏斯把名单送到你手里，说这队人由锏带训，叫「山雪鬼」。你已经是山门守将，族里为着这份名单已经问过两回；接不接、交不交，都由你定；接了，山门名册上就没有你。' : '恩希欧迪斯要在山门之外挑一队人：名字不进三族名册，也不归山门调。魏斯把名单送到你手里，说这队人由锏带训，叫「山雪鬼」。你已经是山门守将，接不接、交不交，都由你定；接了，山门名册上就没有你。',
  choices:[
    { t:'接下山雪鬼的名单', r:s => { s.flag('kj_snow_ghost'); s.add({vit:3,will:4,fame:2,wealth:1}); return '你接过名单，在最后一页签了字。从那天起，你不再只是山门名册上的守将；恩希欧迪斯的人里，多了一个名字。'; } },
    { t:'拒绝，继续守山门', r:s => { s.add({will:4,fame:1}); return '你把名单推了回去。魏斯没有劝，只把纸收进袖子里。恩希欧迪斯没有再来找你，山门也还在你手里。'; } },
    { t:'把名单交给蔓珠院', r:s => { s.add({know:3,fars:2,will:2}); if (s.chance(0.4)) { s.leaveToRefugee(); return '你把名单送了出去。蔓珠院收下了，山门的名册上也很快没有了你的名字。'; } return '你把名单送了出去。蔓珠院没有公开，但山门此后多了一把不属于三族的锁。'; } }
  ]
}
,
{
  id:'kjerag_guard_snow_ghost_late', w:4, once:true, lateOnly:true,
  cond:s => s.country==='谢拉格' && s.career==='卫士' && s.careerTier>=3 && s.age>=30 && inYears(1102,1103)(s) && atCareerPlace(s) && s.has('kj_snow_ghost'),
  after:['E:kjerag_guard_snow_ghost'],
  text:s => s.estate==='贵族' ? '雪山事变之后，山雪鬼的去处还没定。雪崩之后，魏斯把一份新名单送到你手里：这支队伍不能再挂在山门名下，名单上的人有一半在雪里没了。他说：你不是山雪鬼的总教头，但这些人，你来定去处——族里想留下几个，也得由你替他们挑。' : '雪山事变之后，山雪鬼的去处还没定。雪崩之后，魏斯把一份新名单送到你手里：这支队伍不能再挂在山门名下，名单上的人有一半在雪里没了。他说：你不是山雪鬼的总教头，但这些人，你来定去处。',
  choices:[
    { t:'把剩下的人安置到山门和边防', r:s => { s.add({will:4,fame:2,wealth:-1}); return '你把剩下的人安置进了山门和边防。名册换了封面，编制也换了，但人还是那些人。'; } },
    { t:'烧掉名单，让活着的人自己走', r:s => { s.add({fars:3,will:3,fame:1}); return '名单烧了。雪地上留了一串脚印，往不同的方向走了。'; } },
    { t:'把名单交给蔓珠院和佩尔罗契共同点验', r:s => { s.add({know:3,will:2,fame:-1}); if (s.chance(0.25)) { s.leaveToRefugee(); return '名单交了出去。山雪鬼保住了名册，你的名字却从山门名册上被划掉了。'; } return '名单交了出去。蔓珠院和佩尔罗契共同点验，山门也收下了你。'; } }
  ]
}
];
