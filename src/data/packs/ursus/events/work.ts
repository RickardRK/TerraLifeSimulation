import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../cond";
import { URSUS_DISTRICTS, placesAt } from "../../../misc";
import { ARMIES } from "../../../armies";

export const URSUS_EVENTS_WORK: EventDef[] = [
{
      id:'place_farwell_collapse', cities:['远北矿区'], settlement:['town','wild'], w:7, once:true, season:[3,0],
      cond:s => s.country==='乌萨斯' && s.place==='远北矿区' && s.age>=16,
      text:s => '井口那边一声闷响，接着是哨子。有人喊三号巷道塌了，下面还有人。',
      choices:[
        { t:'跟着下去挖', r:s => { s.add({vit:2,will:4,fame:2}); if (s.chance(0.25)) { s.add({vit:-8}); s.expose(5); return '你被抬上来的时候，耳朵里全是嗡嗡声。挖出来三个人，活着两个。'; } return '你们挖了一夜。最后抬上来的人，有一个还在动。'; } },
        { t:'去叫救护', r:s => { s.add({fars:2,know:2,fame:1}); return '你跑去叫人，来回跑了四趟。救护车到的时候，井口已经围满了人。'; } },
        { t:'别下去，等专业的人', r:s => { s.add({will:-2,know:1}); return '你站在井口边上。下面有人在喊，声音越来越小。'; } }
      ]
    },













{
    id:'miner_aftermath', w:7, once:true, pri:2,
    cond:s => s.country==='乌萨斯' && atPlace(['远北矿区','新城','无名小镇','布列斯克','乡下'])(s) && (s.has('strike_martyr') || s.has('strike_scatter') || s.has('left_strike')) && inYears(1101, 1103)(s) && s.age>=16,
    text:s => s.has('strike_martyr')
      ? '涅瓦湖那一场之后，活下来的人各自散了。通缉的名单贴在各个矿区的墙上，你的名字在第三张。有人劝你往南走，说那边查得松。'
      : '你们从冰面上绕出来，走了三天才敢生火。后来听说正面冲的人没剩几个。回去的路上，没人愿意提那天的事。',
    choices:[
      { t:'往南走，改名换姓', r:s => { s.place='乡下'; s.add({fars:3,will:2,wealth:-2}); s.flag('left_strike'); return '你往南走了。新的地方没人问你从哪来，你也就不提。'; } },
      { t:'回去把活着的人找齐', r:s => { s.add({fame:3,will:3,vit:-2}); if (s.chance(0.25)) { s.add({vit:-4}); return '你找了半个月，找齐十一个人，其中一个伤重没撑住。'; } return '你把人一个个找回来。名册上，最后是二十三个。'; } },
      { t:'不干了，回矿上去', r:s => { s.leaveCareer(); s.setCareer('矿工',0); s.add({will:1,fars:1}); return '你回去下井。工头看了你一眼，说：就当没这回事。'; } }
    ]
  },

{
    id:'miner_heard', w:7, once:true, pri:2,
    cond:s => s.country==='乌萨斯' && atPlace(['乡下','无名村庄','新城','远北矿区'])(s) && s.has('left_strike') && inYears(1101, 1103)(s) && s.age>=16,
    text:s => '你带着家人往南走，走到第三个村子时，听到了涅瓦湖的事。说的人讲得很乱：有人说是屠杀，有人说是冲过去了。你问是谁带的头，他说：不知道，反正没回来。',
    choices:[
      { t:'回去看看', r:s => { s.place='远北矿区'; s.add({fars:3,will:3,vit:-2}); if (s.chance(0.2)) { s.add({vit:-4,fame:-1}); return '你回去了。矿区的墙上贴着名单，你的名字不在上面。'; } return '你回去了一趟。井口还封着，有人在拆设备。'; } },
      { t:'接着往南走', r:s => { s.add({fars:2,will:2}); return '你没回头。后来的很多年，你都记得那个说消息的人的语气。'; } },
      { t:'把听到的记下来', r:s => { s.add({know:3,fame:1}); s.flag('strike_record'); return '你找了个识字的，把听来的都写下来。写到一半，他说不敢再写了。'; } }
    ]
  },
{
      id:'ursus_mine_1101', w:8, once:true, must:1101, month:7,
      cond:s => s.country==='乌萨斯' && s.year>=1101 && careerIn(['矿工','流民','拾荒','工人'])(s) && !s.has('strike'),
      text:s => '矿脉枯了。是真的枯了——井下的灯还亮着，可石头里已经没有东西了。上头说这是谣言，说再造谣就送去北方。',
      choices:[
        { t:'去北方，听说那边还在挖', r:s => { s.add({vit:-4,will:3}); s.expose(10); if (s.chance(0.2)) { s.die('死在北方的矿井里，没人把名字带回来'); return '你没能回来。'; } return '你去了北方。那里确实还在挖，挖的是人。'; } },
        { t:'跟着罢工的人走', r:s => {
          if (s.age < 15) { s.add({will:2,fars:1}); return '队伍里有人回头看了你一眼，把你拦下：你还太小，留下。你站在矿口，看他们走远。'; }
          s.flag('strike'); s.setCareer('起义矿工',0); s.startCampaign('miner_camp'); s.place='远北矿区'; s.add({fame:5,will:4,wealth:-2}); if (s.chance(0.3)) { s.add({vit:-8,fame:-2}); return '第四军把队伍截住了。你活了下来，但那一夜之后，你不太愿意说起。'; } return '你们走了一路，喊了一路。后来上面改了说法，说是「误会」。从那天起，你不再下井。'; } },
        { t:'收拾东西，换个地方活', r:s => { s.exile(); s.add({will:3,wealth:-3}); return '你把能卖的都卖了，买了一张往南的车票。矿上的事，从此跟你没关系。'; } }
      ]
    },
{
      id:'ursus_miners_guerrilla', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.year===1101 && careerIn(['矿工','流民','拾荒'])(s) && s.age>=17 && atPlace(['远北矿区','新城','乡下','乌卡边境','无名小镇'])(s),
      text:s => '矿上把人分成了两拨：一拨往南走，一拨留下。留下的人把矿灯改成了信号灯，挂在没人走的矿道口。',
      choices:[
        { t:'留下，跟着走', r:s => { s.setCareer('游击队员',0); s.flag('miners'); s.add({fame:4,will:4,vit:-2}); return '你留下了。第一次出击只炸了一段铁轨，回来的时候少了一个人。'; } },
        { t:'往南走', r:s => { s.exile(); s.add({will:2,wealth:-2}); return '你跟着队伍往南。走的时候回头看，矿灯还在一闪一闪。'; } }
  ]
    },
{
      id:'ursus_far_north_night', w:7, once:true,
      /* 下井是矿上的活：学生、贵族、坐办公室的都不该触发 */
      cond:s => s.country==='乌萨斯' && atPlace(['苔原', '远北矿区'])(s) && s.age>=14 &&
                s.estate!=='贵族' && careerIn(['矿工','工人','流民','拾荒'])(s),
      text:s => '极夜里看不见太阳，只有矿灯和换班的时间。有人说这地方一年只有两种天：黑的，和不太黑的。',
      choices:[
        { t:'下井，多挣一班', r:s => { s.add({wealth:2,vit:-3}); s.expose(8); return '你多下了一班。上来的时候，有人问你今天是几号，你答不上来。'; } },
        { t:'跟人换班，去地面透口气', r:s => { s.add({will:3,know:1}); return '你在地面站了半小时。天上什么都没有，但你知道那是天。'; } },
        { t:'去听那个讲道的人', r:s => { s.add({will:2,fame:1}); return '矿上那个讲道的人说，极夜总会过去。你听了，没全信，但记住了。'; } }
      ]
    },
{
      id:'miner_uprising', w:8, once:true, pri:1, settlement:['town','wild'],
      cond:s => s.country==='乌萨斯' && careerIn(['矿工','工人'])(s) && atPlace(['远北矿区','新城','无名小镇','布列斯克','乡下'])(s) && s.year===1101 && s.age>=18 && !s.has('strike'),
      text:s => '定额又提了，塌方也没人管。井口有人站出来说话，说再这样下去一个都活不成。他说自己叫雷尔金——后来大家才知道，那是个化名，谁站在那个位置，谁就叫雷尔金。',
      choices:[
        { t:'跟着罢工', r:s => { s.setCareer('起义矿工',0); s.flag('strike'); if (s.month === 10) s.startCampaign('miner_camp'); s.add({will:4,fame:3,wealth:-2}); s.place='远北矿区'; return '你把矿灯挂在井口，没有再下去。三天后，来的人比你们想的多得多。'; }},
        { t:'不掺和，照常下井', r:s => { s.add({wealth:1,will:-2}); return '你照常下井。罢工的人被记了名字，你没被记。'; } },
        { t:'去告发那个带头的人', r:s => { s.flag('informer'); s.add({wealth:3,fame:-4,will:-2}); return '你说了。第二天井口的哨子响得比平时早，名单上少了几个名字。'; } }
      ]
    },
{
      id:'relkin_rumor', w:7, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.year===1101 && s.age>=16 &&
                careerIn(['矿工','工人','流民','拾荒'])(s) && !s.has('strike'),
      text:s => '矿上有人传话：远北那边有个叫雷尔金的，带着人往边境走，说再这样下去一个都活不成。也有人说那名字是假的，谁站到那个位置，谁就叫雷尔金。',
      choices:[
        { t:'跟着去', r:s => { s.leaveCareer(); s.setCareer('起义矿工',0); s.flag('strike'); s.flag('strike_strict'); s.add({will:3,fame:2,wealth:-2}); s.place='乌卡边境'; return '你收拾了两件衣服就走了。走的时候没人送你，也没人拦你。'; } , when:s => s.place!=='乌卡边境' },
        { t:'先去看看再说', r:s => { s.add({fars:3,know:2}); return '你去了两天，看了两天，回来的时候什么也没说。'; } },
        { t:'去报告纠察', r:s => { s.flag('informer'); s.add({wealth:3,fame:-4}); return '你把话说了。第二天矿上多了两道岗，问的都是同一件事。'; } }
      ]
    },
{
      id:'ursus_collapse_witness', w:6, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && careerIn(['矿工','工人','起义矿工'])(s) && s.age>=16,
      text:s => '井下塌了一段。挖开的时候，里面三个人，两个还热着。你认识其中一个，上周还借过他的镐。',
      choices:[
        { t:'帮忙把人抬出来', r:s => { s.add({ will:-4, vit:-2, fame:1 }); return '你抬的是认识的那个。抬到井口，你才发现自己一直在跟他说话。'; } },
        { t:'站在井口看着', r:s => { s.add({ will:-3, fars:2 }); return '你站在井口，看着人一个个被抬上来。那天你没下去。'; } },
        { t:'回去接着干', r:s => { s.add({ will:-2, wealth:1, vit:-1 }); return '你回去接着干。工头说这才对，人死了，活还得有人干。'; } }
      ]
    },
{
    id:'miner_after_close', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='乌萨斯' && careerIn(['矿工','起义矿工','工人'])(s) && atPlace(['远北矿区','新城'])(s) && inYears(1102, 1103)(s) && s.age>=16,
    text:s => s.has('strike')
      ? '井口封了。你从北边回来，身上还穿着那件没换的棉衣。矿上的人看见你，先是没认出来，然后低下头。管事说：回来的先去登记，写过保证书的才能留下。'
      : '井口封了，牌子还挂着。留下的人改去拆设备，一天算半天的工钱。有人问以后怎么办，管事说：等通知。',
    choices:[
      { t:'留下拆设备', r:s => { s.add({wealth:1,vit:-1}); return '你拆了半个月。拆下来的东西装车运走，没人说运去哪。'; } },
      { t:'去别的矿碰运气', r:s => { s.add({fars:2,wealth:-1}); return '你走了三个矿区，两个也封了，一个只要熟练工。'; } },
      { t:'不干了，另找活路', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:2}); return '你把矿灯交了回去。交的时候，灯还是热的。'; } }
    ]
  },
{
    id:'miner_blacklist', w:6, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && s.has('strike') && careerIn(['矿工','起义矿工'])(s) && atPlace(['远北矿区','新城','无名小镇','布列斯克'])(s) && inYears(1102, 1103)(s) && s.age>=16,
    text:s => '矿区开始登记：去年冬天不在矿上的人，一律要写一份说明。写不完的，名字被划到另一张纸上。',
    choices:[
      { t:'照实写', r:s => { s.add({will:2,wealth:-1}); return '你写了。交上去之后，工头把你的班次往后调了一格。'; } },
      { t:'说自己一直在矿上', r:s => { s.add({know:2,fars:2}); if (s.chance(0.3)) { s.add({fame:-3,wealth:-2}); return '有人替你作证，也有人当场指出来。最后罚了钱。'; } return '没人追问。那张纸被压在最底下。'; } },
      { t:'不写，收拾东西走', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({fars:3,will:2}); return '你没写。第二天早上，你背着包出了矿区。'; } }
    ]
  },
{
      id:'ursus_north_mine', w:9, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.year===1101 && s.month===10 && s.age>=16 &&
                careerIn(['矿工','工人','学者','术师'])(s) && !atPlace(['切尔诺伯格','泽尔格勒'])(s),
      text:s => '远北中心矿区那边出了事：一个矿场十几天没往上报数。矿上的车来招人，说去清点设备、接人回来，工钱按三倍算。听说罗德岛的医疗队也派了人，带着仪器先行了一步。',
      choices:[
        { t:'上车', r:s => { s.place='远北矿区'; s.startCampaign('north_mine'); s.add({will:1}); return '车开了两天。越往北，路越白。'; } },
        { t:'问清楚那边到底出了什么事', r:s => { s.add({know:3,fars:2}); return '招工的人说：矿场十几天没报数。别的一句也不肯多说。'; } },
        { t:'不去', r:s => { s.add({will:1,fars:1}); return '你没去。后来那趟车回来的人，少了一半。'; } }
      ]
    }
];
