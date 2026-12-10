import type { EventDef } from "../../types";
import { careerIn, inYears } from "../core/cond";
import { atPlace } from "../core/cond";
import { PLACE_GROUPS } from "../placeGroups";

/* D25 Phase C：临时出国 / 外派。只记录状态，不改变 careerCountry；到期由 tick 返回。 */
export const EVENTS: EventDef[] = [
  {
    id: 'career_travel_abroad', w: 7, once: false, cooldown: 8, climate: ['cold','temperate'],
    cond: s => ['乌萨斯', '维多利亚'].includes(s.country)
      && careerIn(['商人', '学者'])(s) && s.careerTier >= 3
      && s.age >= 24 && !s.travel && !s.assignment,
    text: s => s.career === '学者'
      ? '学院收到一封邻国的讲学邀请，期限一年。对方说，往返与住处都由他们安排；讲义要留下一份。'
      : '邻国的商行递来一封合作信，想请你过去看一年的货路。对方说，本钱他们出，账要两边各留一本。',
    choices: [
      { t: '去邻国一年', roles: ['civilian'], r: s => {
          const host = s.country === '乌萨斯' ? '维多利亚' : '乌萨斯';
          const home = s.country;
          s.enterTravel(host, host === '维多利亚' ? '伦蒂尼姆' : '圣骏堡', s.career === '学者' ? 'study' : 'tourism', s.year + 1);
          s.flag('career_travel_' + host);
          s.add({ know: 3, fars: 2, wealth: -1 });
          return '你收拾了行李，去了' + host + '。一年后回来，家里的事还得有人接着做。';
        } },
      { t: '去谢拉格·图里卡姆', roles: ['civilian'], when: s => inYears(1099, 1103)(s), r: s => {
          s.enterTravel('谢拉格', '图里卡姆', 'tourism', s.year + 1);
          s.flag('career_travel_谢拉格');
          s.add({ know: 3, fars: 2, wealth: -1 });
          return '你出了关口，在图里卡姆换乘上山的列车。站台上的人说话很轻，山就在车窗外面。';
        } },
      { t: '去谢拉格·银心湖', roles: ['civilian'], when: s => inYears(1100, 1103)(s), r: s => {
          s.enterTravel('谢拉格', '银心湖', 'tourism', s.year + 1);
          s.flag('career_travel_谢拉格');
          s.add({ know: 4, fars: 3, wealth: -2 });
          return '你坐了三天的火车，又换了上山的车。银心湖的冰面很亮，湖边的人说，今年冬天会有一场大典。';
        } },
      { t: '留在本地，把机会让给别人', roles: ['civilian'], r: s => { s.add({ will: 2, fame: 1 }); return '你把信收进抽屉。第二年，邻国那边换了人，这条路也就断了。'; } }
    ]
  },
  {
    id: 'career_assignment', w: 6, once: false, cooldown: 10,
    cond: s => ['乌萨斯', '维多利亚'].includes(s.country)
      && careerIn(['军人', '骑士'])(s) && s.careerTier >= 2
      && s.age >= 22 && !s.travel && !s.assignment,
    text: s => '上面要派一批人去邻国做联络和观察，期限两年。名单上有你的名字；去的人回来以后，原部队未必还留着位置。',
    choices: [
      { t: '接受外派', r: s => {
          const host = s.country === '乌萨斯' ? '维多利亚' : '乌萨斯';
          const home = s.country;
          s.enterAssignment(host, host === '维多利亚' ? '伦蒂尼姆' : '圣骏堡', s.year + 2);
          s.flag('career_assignment_' + host);
          s.add({ know: 2, fars: 2, fame: 1 });
          return '你去了' + host + '。两年里，你学会用另一种说法报告同一件事。';
        } },
      { t: '托人换下名字', roles: ['soldier'], r: s => { s.add({ wealth: -2, fame: -1, will: 1 }); return '你托了人。名单上换了另一个名字；那人走之前，看了你一眼。'; } }
    ]
  }

  ,{
    id: 'travel_host_kjerag', w: 7, once: false, cooldown: 3,
    cond: s => !!s.travel && s.travel.hostCountry === '谢拉格' && inYears(1099, 1103)(s),
    text: s => s.travel && s.travel.hostPlace === '银心湖'
      ? '湖面封着冰，岸边的工棚比看台多。耶拉冈德像还没有揭幕，工人说，像要在大典前立起来。'
      : '图里卡姆的站台上，山口的雪和列车一起到。往银心湖的车要等，站台上的人把行李放在脚边，没有人催。',
    choices: [
      { t: '去湖边看看', roles: ['civilian'], r: s => { s.add({know:3,fars:2}); return '你走到湖边。风把雪吹成一条一条的，远处有人在量冰面的厚度。'; } },
      { t: '在站台等下一班车', roles: ['civilian'], r: s => { s.add({will:2,fars:1}); return '你在站台等到天黑。车来的时候，雪已经盖住了轨道。'; } },
      { t: '跟本地人打听大典', roles: ['civilian'], r: s => { s.add({know:2,fame:1}); return '他们说了很多名字，你只记住一个：圣女。'; } }
    ]
  }

  ,{
    id: 'travel_host_letters', w: 7, once: false, cooldown: 3, cities: PLACE_GROUPS['维多利亚'].capital,
    cond: s => !!s.travel && s.travel.hostCountry === '维多利亚' && careerIn(['商人','学者'])(s) && inYears(1090,1103)(s),
    text: s => s.career === '学者'
      ? '你在这座城的学院里听了一场公开辩论。台上的人争的是关税，台下的人记的是名单；有人问你，乌萨斯的学院里怎么讲同一件事。'
      : '你在这座城的货场看了一季。这里的账目走的是另一套规矩；管事问你，乌萨斯的商队是不是也这样压价。',
    choices: [
      { t: '照实回答', roles: ['civilian'], r: s => { s.add({know:3,fame:1,fars:2}); return '你照实说了。第二天，有人把你的话写进了一份内部简报。'; } },
      { t: '只说一半', roles: ['civilian'], r: s => { s.add({fars:3,know:1}); return '你只说了一半。对方也没有追问；两个人都知道另一半是什么。'; } },
      { t: '不回答，先听完', roles: ['civilian'], r: s => { s.add({will:2,know:2}); return '你没有回答。散场时，台上的人看了你一眼，把名字记在了本子上。'; } }
    ]
  },
{
    id: 'career_transfer_abroad', w: 6, once: true, cooldown: 10,
    cond: s => ['乌萨斯','维多利亚'].includes(s.country)
      && careerIn(['商人','学者'])(s) && s.careerTier >= 3
      && s.age >= 26 && !s.travel && !s.assignment,
    text: s => s.career === '学者'
      ? '邻国的学院正式发来教职聘书，不是一年，是长期。去了，原来的学院大概不会再给你留位置；不去，这份聘书过完这季就作废。'
      : '邻国的商行提出合股，让你把生意整个搬过去。账可以带走，铺子和挂靠的名字带不走；这边的旧关系，也得重新打点。',
    choices: [
      { t: '接受，把职业迁过去', roles: ['civilian'], r: s => {
          const host = s.country === '乌萨斯' ? '维多利亚' : '乌萨斯';
          const place = host === '维多利亚' ? '伦蒂尼姆' : '圣骏堡';
          s.migrateTo(host, place, 'town', 'T3 合法职业迁移', 'career');
          s.flag('career_transferred_' + host);
          s.add({ know: 3, fars: 2, wealth: -2 });
          return '你把能带的都带走了。新地方的第一份账，是从零开始记的。';
        } },
      { t: '留下，把聘书退回去', roles: ['civilian'], r: s => { s.add({ will: 2, fame: 1 }); return '你把聘书退了。对方没有挽留，只说：以后还有机会。'; } }
    ]
  }

  ,{
    id: 'local_foreign_tourists', w: 6, once: false, cooldown: 6,
    cond: s => s.age >= 13 && !s.travel && !s.assignment && (
      (s.country === '维多利亚' && (atPlace(PLACE_GROUPS['维多利亚'].capital)(s) || (inYears(1098,1103)(s) && atPlace(['纳斯尔纱'])(s)))) ||
      (s.country === '乌萨斯' && atPlace([...PLACE_GROUPS['乌萨斯'].capital, '切尔诺伯格'])(s)) ||
      (s.country === '谢拉格' && inYears(1099, 1103)(s) && atPlace(['图里卡姆','银心湖'])(s))
    ),
    text: s => s.country === '维多利亚'
      ? '街口聚着一群外地游客，正围着一张地图争论。他们说的口音你听不太懂，只听见「银心湖」「列车」几个词。有人问你能不能带路，愿意付钱。'
      : s.country === '乌萨斯'
        ? '城里的市场来了几个外国客商，穿得比本地人薄，站在摊位前把价签翻来覆去地看。有人小声说，这些人不是来卖货的。'
        : '图里卡姆的站台上多了些背相机的游客，对着山和列车拍个不停。本地人从他们中间穿过去，没有人停下来。',
    choices: [
      { t: '带他们走一段', roles: ['civilian'], r: s => { s.add({fame:2,wealth:1,know:1}); return '你带他们走了一段。他们问了很多问题，你答了一半；临走时，其中一个人把一张折好的纸币塞进你手里。'; } },
      { t: '做点小生意', roles: ['civilian'], r: s => { s.add({wealth:2,know:1,fame:-1}); return '你把手里多余的东西卖给了他们。价开得不高，但比平时多赚了一点。'; } },
      { t: '不掺和，绕开走', roles: ['civilian'], r: s => { s.add({will:2,fars:1}); return '你绕开了。走出很远，还听见他们在为一张地图争。'; } }
    ]
  }

  ,{
    id: 'visitor_daily_market', w: 7, once: false, cooldown: 4,
    cond: s => !!s.travel && careerIn(['商人','学者'])(s),
    text: s => '你住的旅店在一条窄街里。早上出门，巷口的摊子已经摆开；摊主看你一眼，问你从哪里来，又问你住几天。',
    choices: [
      { t: '跟他聊几句当地的事', roles: ['civilian'], r: s => { s.add({know:2,fars:1}); return '他说了一些本地人才知道的事：哪条街晚上不能走，哪家铺子的账不能欠。'; } },
      { t: '买点路上吃的', roles: ['civilian'], r: s => { s.add({wealth:-1,vit:1}); return '你买了两块饼。摊主多给了你一小包盐。'; } },
      { t: '回旅店把今天的记录写完', roles: ['civilian'], r: s => { s.add({know:3,will:1}); return '你回去写记录。写到一半，楼下的街已经安静了。'; } }
    ]
  },
  {
    id: 'visitor_business_port', w: 7, once: false, cooldown: 5,
    cond: s => !!s.travel && careerIn(['商人'])(s),
    text: s => '你去了本地的货场。这里的人谈价不谈交情，账期比你家那边短一半；有人听说你是从邻国来的，问你能不能带一批货回去。',
    choices: [
      { t: '先看货，再谈价', roles: ['civilian'], r: s => { s.add({know:3,wealth:1}); return '你看了三批货。最后一批的成色最好，价也最高。'; } },
      { t: '只留名片，不接这单', roles: ['civilian'], r: s => { s.add({fars:2,fame:1}); return '你留了名片。对方收下，没有多问。'; } },
      { t: '把本地的价目抄一份', roles: ['civilian'], r: s => { s.add({know:2,fars:2,wealth:-1}); if (s.chance(0.2)) { s.add({fame:-1}); return '你抄价目时被人看见。对方没说什么，只是把账本合上了。'; } return '你把价目抄完。回去以后，这一页比任何礼物都值钱。'; } }
    ]
  },
  {
    id: 'visitor_academy_lecture', w: 7, once: false, cooldown: 5,
    cond: s => !!s.travel && careerIn(['学者'])(s),
    text: s => '你旁听了一场公开讲座。讲的人用了很多本地术语，台下的人听得认真；散场后，有人问你那边的学院怎么讲同一个问题。',
    choices: [
      { t: '照实讲自己知道的', roles: ['civilian'], r: s => { s.add({know:3,fame:1}); return '你讲了。有人记笔记，也有人皱眉；讲完以后，一个年轻学生追出来问了你两个问题。'; } },
      { t: '只谈方法，不谈结论', roles: ['civilian'], r: s => { s.add({know:2,fars:2}); return '你只讲了方法。对方点了点头，说这样稳妥。'; } },
      { t: '把讲稿要一份', roles: ['civilian'], r: s => { s.add({know:3,fars:1,wealth:-1}); return '你要了一份讲稿。回去以后，你把它和自家的讲义并排放在桌上。'; } }
    ]
  },
  {
    id: 'assignment_briefing', w: 7, once: false, cooldown: 5,
    cond: s => !!s.assignment && careerIn(['军人','骑士'])(s),
    text: s => '外派队每周有一次简报。桌上摊着地图和几份互相矛盾的电报；本地联络人坐在对面，说有些话只能在这里说，出了门就不认。',
    choices: [
      { t: '把听到的记下来，按原话报告', roles: ['soldier'], r: s => { s.add({know:2,will:2,fame:1}); return '你记完，把纸折好。联络人看了你一眼，说：你这个人，适合坐在这张桌子边。'; } },
      { t: '先问一句，这份简报给谁看', roles: ['soldier'], r: s => { s.add({know:3,fars:1}); if (s.chance(0.25)) { s.add({fame:-1}); return '联络人没有回答，只把地图收了起来。下一次简报，你被安排坐在门口。'; } return '联络人沉默了一会儿，说：给该看的人看。'; } },
      { t: '只旁听，不表态', roles: ['soldier'], r: s => { s.add({fars:2,will:1}); return '你没有说话。简报结束后，你把每一句话都在心里过了一遍。'; } }
    ]
  }

  ,{
    id: 'visitor_mission_1', w: 9, once: true, pri: 2,
    cond: s => !!s.assignment && !s.has('visitor_mission_1'),
    text: s => '外派队接到一项临时任务：去城外的联络点取一份名单，沿途不要停留。带队的军官把路线画在纸上，说如果天黑前回不来，就按第二套路线撤。',
    choices: [
      { t: '按路线去取名单', roles: ['soldier'], r: s => { s.flag('visitor_mission_1'); s.add({know:2,will:2,fars:1}); return '你取到了名单。回程时，城门口的哨兵多看了你一眼，没有拦。'; } },
      { t: '先绕去联络点附近看一眼', roles: ['soldier'], r: s => { s.flag('visitor_mission_1'); s.flag('visitor_mission_careful'); s.add({fars:3,know:1}); return '你绕了一圈。联络点门口有两拨人，一拨在等，一拨在记。你按第二套路线撤了。'; } }
    ]
  },
  {
    id: 'visitor_mission_2', w: 8, once: true, pri: 2, after: ['F:visitor_mission_1'],
    cond: s => !!s.assignment && !s.has('visitor_mission_2'),
    text: s => '名单上的人开始失踪。联络人把一张新的地址推给你，说这次不是取东西，是去确认一个人还在不在。',
    choices: [
      { t: '去地址确认', roles: ['soldier'], r: s => { s.flag('visitor_mission_2'); s.add({will:2,know:2,fame:1}); if (s.chance(0.2)) { s.add({vit:-2}); return '你去了。门开着，屋里没有人；桌上有一杯还没凉透的水。'; } return '你去了。那个人还在，只是不肯开门。你隔着门确认了他的声音。'; } },
      { t: '把地址交给本地联络人，自己不露面', roles: ['soldier'], r: s => { s.flag('visitor_mission_2'); s.flag('visitor_mission_hands_off'); s.add({fars:3,know:1}); return '你把地址交了出去。第二天，地址上的人不见了，联络人也没有再提。'; } }
    ]
  },
  {
    id: 'visitor_mission_3', w: 8, once: true, pri: 2, after: ['F:visitor_mission_2'],
    cond: s => !!s.assignment && !s.has('visitor_mission_3'),
    text: s => '外派期满前的最后一次简报。桌上多了一份没有抬头的文件：这次任务不会写进你的档案。联络人问你，回去以后打算怎么报告。',
    choices: [
      { t: '按原话报告', roles: ['soldier'], r: s => { s.flag('visitor_mission_3'); s.flag('visitor_mission_reported'); s.add({will:3,fame:1}); return '你按原话报告。文件被收走，你的名字留在另一本册子上。'; } },
      { t: '只报告能公开的部分', roles: ['soldier'], r: s => { s.flag('visitor_mission_3'); s.flag('visitor_mission_edited'); s.add({know:2,fars:2,will:-1}); return '你删掉了几行。联络人看完，说：这样也好。'; } },
      { t: '把文件留一份副本', roles: ['soldier'], r: s => { s.flag('visitor_mission_3'); s.flag('visitor_mission_copy'); s.add({fars:3,will:2}); if (s.chance(0.25)) { s.add({fame:-2}); return '副本被发现了。你被提前送回原部队，外派评价里多了一行「不适合继续外派」。'; } return '你把副本缝进外套。回去以后，你把它和旧地图放在一起。'; } }
    ]
  }

  ,{
    id: 'assignment_mission_return', w: 9, once: true, pri: 2, lateOnly: true,
    cond: s => s.has('assignment_returned') && !s.has('assignment_mission_debriefed'),
    text: s => '回原部队后的第一件事是交报告。桌上摆着你外派期间的全部记录；有人已经先看过一遍，页边留着铅笔痕。'
      + (s.has('visitor_mission_careful') ? ' 你绕开联络点的那一次，记录里写着「按第二套路线撤离」。' : '')
      + (s.has('visitor_mission_hands_off') ? ' 你把地址交出去的那一次，记录里只有一句「已转交」。' : '')
      + (s.has('visitor_mission_reported') ? ' 你按原话报告过一次；那份文件现在不在桌上。' : '')
      + (s.has('visitor_mission_edited') ? ' 你删过几行；铅笔痕正好停在删掉的地方。' : '')
      + (s.has('visitor_mission_copy') ? ' 你留过一份副本；没有人问起，但你知道它还在你的外套里。' : ''),
    choices: [
      { t: '按记录交报告，不提副本', roles: ['soldier'], r: s => { s.flag('assignment_mission_debriefed'); s.add({will:2,know:2}); return '你把报告交上去。对方翻到最后一页，签了字，没有问副本。'; } },
      { t: '把副本一起交出去', roles: ['soldier'], when: s => s.has('visitor_mission_copy'), r: s => { s.flag('assignment_mission_debriefed'); s.add({fame:1,know:3,will:-1}); return '你把副本放在桌上。对方看了很久，说：这不在记录里。然后收下了。'; } },
      { t: '只交一份空报告', roles: ['soldier'], r: s => { s.flag('assignment_mission_debriefed'); s.add({fars:3,will:2,fame:-1}); return '你交了一份空报告。对方没有追问，只在你的外派评价里写了一行字。'; } }
    ]
  }
];
