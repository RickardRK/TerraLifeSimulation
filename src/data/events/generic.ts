import type { EventDef } from "../../types";
import { stableShuffle } from "../../util";
import { CAREERS } from "../career/careers";
import { careerChainActive } from "../career/careerChains";
import { canEnterCareer } from "../career/careerEligibility";
import { hasSchool } from "../career/education";
import { COUNTRIES } from "../core/countries";
import { LOCAL_CAREERS, localCareer, careerPlaces } from "../career/careerTables";
import { MESSENGER_ENABLED } from "../core/features";
import { careerTypeOf } from "../career/careerTypes";
import { placesAt, migrationPlacesAt } from "../world/misc";
import { settlementForPlace } from "../world/migrationEvent";
import { perspectiveOf } from "../career/perspective";
import { atPlace, careerIn, inYears } from "../core/cond";


/* ───────── 数值门槛事件：到高/低阈值时各来一次 ───────── */
type ThrRule = {
  id: string; stat: string; at: number; dir: 'high' | 'low';
  text: (s: any) => string;
  choices: { t: string; r: (s: any) => string }[];
};

function jobEntryLine(c: any): string {
  const id = String(c.id || '');
  const type = careerTypeOf(id);
  if (type === 'combat' || ['军人','佣兵','骑士','卫士','内卫'].includes(id)) {
    return '你领了衣服，先学站队和收队。带队的人说：别急着往前，先学会听命令。';
  }
  if (['矿工','工人','工匠','农人','牧民','渔民','猎人'].includes(id)) {
    return '带你的人递给你一盏灯，说：先跟三天，别抢在最前面。';
  }
  if (c.stat === 'know' || ['文官','学者','学生','议员'].includes(id)) {
    return '管事的先让你写自己的名字，又让你把一张表填一遍。写完了，他点点头，说：明天来。';
  }
  if (type === 'trade' || ['商人','信使','公司职员'].includes(id)) {
    return '掌柜让你先站柜台，看别人怎么收货、怎么报账；一天下来，你记住的不是价钱，是谁先开口。';
  }
  return '带你的那个人话不多，只把手上正在做的事分了一半给你。';
}

const THRESHOLDS: ThrRule[] = [
  {
    id: 'thr_vit_high', stat: 'vit', at: 58, dir: 'high',
    text: () => '这些年你扛过的活、走过的路，慢慢在身上攒成了别的东西。有人开始说：这事得叫上你。',
    choices: [
      { t: '教别人怎么干', r: s => { s.add({ fame: 3, will: 2 }); return '你教了几个人干活儿。他们学得慢，但学会了就不容易再忘。'; } },
      { t: '自己多接一份活', r: s => { s.add({ wealth: 4, vit: -2 }); return '你多接了一份。钱是多了，就是晚上躺下的时候，骨头咔咔响。'; } },
      { t: '推掉，说自己也一般', r: s => { s.add({ will: 2, fame: -1 }); return '你推了。过了几天，他们找了别人，事情办得也还行。'; } }
    ]
  },
  {
    id: 'thr_vit_low', stat: 'vit', at: 18, dir: 'low',
    text: () => '身体开始还账了。早上起来，得先坐一会儿才敢站起来。',
    choices: [
      { t: '歇一阵，少接活', r: s => { s.add({ wealth: -3, vit: 4 }); return '你歇了半个月。钱是少了，但人缓过来一点。'; } },
      { t: '硬撑', r: s => { s.add({ vit: -3, will: 3, wealth: 1 }); return '你照旧干。夜里咳得停不下来，你就用被子蒙住头，假装没听见。'; } },
      { t: '去看医生，抓点药', r: s => { s.add({ wealth: -2, vit: 2, know: 1 }); return '医生说没什么大毛病，就是「身体用得太久了」，给你抓了两包药。'; } }
    ]
  },
  {
    id: 'thr_know_high', stat: 'know', at: 70, dir: 'high',
    text: () => '你读的东西比周围的人多一点，慢慢就有人来问你。先是问字，后来问事。',
    choices: [
      { t: '替人写东西', r: s => { s.add({ wealth: 3, fame: 2 }); return '你替人写信、写状子、写申请。写得多了，字也变得更漂亮了。'; } },
      { t: '去教书', r: s => { s.add({ fame: 3, know: 2, wealth: 1 }); return '你教了几个孩子认字。有一个学得特别快，后来走了很远。'; } },
      { t: '谁也不帮，自己看自己的', r: s => { s.add({ know: 3, fame: -2 }); return '你把书搬到里屋，每晚点灯看到后半夜。有人说你是个怪人，你并不解释。'; } }
    ]
  },
  {
    id: 'thr_will_high', stat: 'will', at: 99, dir: 'high',
    text: () => '出了事，所有人都会看你的眼色。不是因为你官大，是因为你不会逃避。',
    choices: [
      { t: '接下这件事', r: s => { s.add({ fame: 4, will: 2, vit: -2 }); return '你接了。接下来那段时间，你每天睡不满四个小时。'; } },
      { t: '把事分给别人', r: s => { s.add({ know: 2, fame: 1 }); return '你把事情拆成几份，分给几个靠得住的人。有人不服你的安排，但事情还是办成了。'; } },
      { t: '推掉，说自己不合适', r: s => { s.add({ will: 1, fame: -2 }); return '你推了这件事。没人说什么，只是以后有事不再来问你。'; } }
    ]
  },
  {
    id: 'thr_will_low', stat: 'will', at: 22, dir: 'low',
    text: () => '你开始觉得什么事都没意思。不是不想活，是提不起劲去做任何一件具体的事。',
    choices: [
      { t: '找个人说说话', r: s => { s.add({ will: 4, fame: 1 }); return '你找了个还算熟的人，说了半个晚上。他没给什么建议，但你在他旁边睡着了。'; } },
      { t: '喝一场', r: s => { s.add({ wealth: -2, vit: -1, will: 2 }); return '你喝到打烊。第二天头疼欲裂，但心里那块石头变轻了不止一点。'; } },
      { t: '什么也不做，躺着', r: s => { s.add({ will: -2, vit: -1 }); return '你就那样无所事事地躺了几天，屋子里的东西慢慢落了灰。'; } }
    ]
  },
  {
    id: 'thr_fame_high', stat: 'fame', at: 55, dir: 'high',
    text: () => '慢慢地街上有人认出你，叫得出名字。你不记得他，他记得你；这种人越来越多。',
    choices: [
      { t: '帮人办事', r: s => { s.add({ fame: 3, will: 2, wealth: -1 }); return '你帮了几个人。有的道谢，有的觉得理所当然。'; } },
      { t: '借名声换点实惠', r: s => { s.add({ wealth: 4, fame: -2 }); return '你替人站了一次台。钱到手的时候，你听见背后有人笑了一声。'; } },
      { t: '尽量不出门', r: s => { s.add({ fars: 2, fame: -2 }); return '你开始少出门。名声这东西，晾一晾就淡了。'; } }
    ]
  },
  {
    id: 'thr_fame_low', stat: 'fame', at: 0, dir: 'low',
    text: () => '出了事，第一个被想起来的是你。不是因为你干了，是因为没人会替你说话。',
    choices: [
      { t: '那就认了', r: s => { s.add({ will: 3, fame: -1 }); return '你认了。事情过去以后，你还是那个不怎么说话的人。'; } },
      { t: '当街闹一次', r: s => { s.add({ vit: -2 }); if (s.chance(0.4)) { s.add({ fame: 3 }); return '你争了。有人开始听你说话，也有人记住了你的脸。'; } return '你争了。没人听，最后是旁人把你们拉开的。'; } },
      { t: '换个地方住', r: s => { s.add({ fars: 3, wealth: -2 }); return '你搬走了。新地方没人认识你，也没人替你说话——但至少没人先想到你。'; } }
    ]
  },
  {
    id: 'thr_wealth_high', stat: 'wealth', at: 26, dir: 'high',
    text: () => '你手头宽裕了，消息传得比你想的快。先是亲戚，然后是亲戚的朋友。',
    choices: [
      { t: '借出去一些', r: s => { s.add({ wealth: -4, fame: 3 }); return '你借了。借条写了两张，一张后来没讨回来。'; } },
      { t: '一分不借', r: s => { s.add({ fame: -2, will: 2 }); return '你说了不借。有人说你变了，你没解释。'; } },
      { t: '拿去做点买卖', r: s => { s.add({ wealth: 3, know: 2 }); if (s.chance(0.35)) { s.add({ wealth: -8 }); return '买卖赔了。你把剩下的钱数了两遍，还是少。'; } return '买卖不大，但挣了。你开始学着看账。'; } }
    ]
  },
  {
    id: 'thr_wealth_low', stat: 'wealth', at: -8, dir: 'low',
    text: () => '债主上门了。他没喊，也不坐，就站在门口，让你自己想清楚什么时候还。',
    choices: [
      { t: '把东西卖了还上', r: s => { s.add({ wealth: 2, vit: -1, will: 2 }); return '你卖了几件还能用的东西。他收了钱，走的时候点了下头。'; } },
      { t: '拖一拖', r: s => { s.add({ wealth: -1, fame: -1, fars: 2 }); return '你说再宽限几天。他没说话，转身走了。你知道他还会来。'; } },
      { t: '换个地方躲一阵', r: s => { s.add({ fars: 3, wealth: -1, fame: -2 }); return '你收拾了东西，换了个住处。躲得了一时。'; } }
    ]
  },
  {
    id: 'thr_fars_high', stat: 'fars', at: 70, dir: 'high',
    text: () => '你比旁人早看出事要来了。先是货价、然后是路上的人，最后连风都像在往一个方向吹。说不清，但你知道。',
    choices: [
      { t: '提醒身边的人', r: s => { s.add({ fame: 3, will: 1 }); if (s.chance(0.4)) return '有人听了你的，提前走了。后来他回来找你道谢。'; return '你提醒了。有人听了，有人笑你多心。'; } },
      { t: '自己先做准备', r: s => { s.add({ wealth: 2, know: 2, vit: 1 }); return '你没说什么，把该备的都备好了。事到临头，别人乱成一团，你比他们少慌一点。'; } },
      { t: '报告上去', r: s => { s.add({ know: 2, fame: 1 }); return '你写了一份东西递上去。过了很久，才有人回了一句：知道了。'; } }
    ]
  }
];

export const THRESHOLD_EVENTS = THRESHOLDS.map(t => ({
  id: t.id, w: 5, once: true, pri: 2,
  cond: (s: any) => s.age >= 16 && (t.dir === 'high' ? (s.stats as any)[t.stat] >= t.at : (s.stats as any)[t.stat] <= t.at) && !s.has('thr_' + t.id),
  text: (s: any) => t.text(s),
  choices: t.choices
}));

export const EVENTS: EventDef[] = [

{
    id:'arts_awaken', w:6, once:true,
    cond:s => s.age>=6 && s.age<=14 && s.stats.arts>=52,
    text:s => '你在打水时，水桶自己飘了起来。它悬在半空，抖得厉害，然后"啪"地摔在地上。母亲看着地上的水，没有骂你，只是把门关上了。',
    choices:[
      { t:'告诉母亲，说想学', r:s => { s.add({arts:5,will:2}); return '母亲沉默了很久，第二天带你去了城里。那是你第一次看见术师。'; } },
      { t:'把这件事烂在肚子里', r:s => { s.add({will:4,know:1}); return '你学会了控制。也学会了不说。'; } },
      { t:'偷偷练，练到能控制它', r:s => { s.add({arts:8,vit:-3}); s.expose(10); return '你练成了，也疲劳了整整一个月。'; } }
    ]
  },

{
    id:'school', w:5, once:true, settlement:['town','mobile'],
    cond:s => hasSchool(s.country) && s.age>=8 && s.age<=12 && s.estate!=='贵族',
    text:s => '镇上来了个识字的先生，说愿意教孩子认字，一个月四十个铜板。家里掏不出来，也没说不掏。',
    choices:[
      { t:'去旁听，蹲在窗外', r:s => { s.flag('school_enrolled'); s.add({know:5,will:2}); return '你蹲了两年窗根。先生后来会故意把书页翻慢一点。'; } },
      { t:'不去了，帮家里干活', r:s => { s.add({vit:3,wealth:1}); return '你成了家里的一把好手，但是字没认全。'; } },
      { t:'去货场搬货换学费', r:s => { s.flag('school_enrolled'); s.add({know:6,vit:-2,wealth:-1}); return '你攒够了钱。搬货搬出的手茧，比铅笔磨出来的厚。'; } }
    ]
  },

{
    id:'family_loss', w:5, once:true, season:[3],
    cond:s => s.age>=5 && s.age<=14,
    text:s => '家里有人没能熬过这个冬天。葬礼很短，短到你还没想明白"没了"是什么意思，就已经结束了。',
    choices:[
      { t:'哭一场，然后照常过日子', r:s => { s.add({will:3}); return '日子不等人。你第二天照常起来了。'; } },
      { t:'一个人跑到城外坐到天黑', r:s => { s.add({will:4,fars:1,fame:-1}); return '你在城外坐到看不见路，才摸黑走回来。'; } }
    ]
  },

{
    id:'teen_work', careerEntry:true, w:7, once:true, pri:1,
    cond:s => s.age>=13 && s.age<=19 && !s.career && !(s.age < 16 && (s.has('school_enrolled') || s.has('home_tutored'))),
    text:s => {
      const table = LOCAL_CAREERS[s.country];
      const where = s.settlement === 'mobile' ? '城里' : s.settlement === 'wild' ? '这一带' : '镇上';
      const t = s.estate==='贵族'
        ? '你到了该给自己找条路的年纪。家里给了几个选项，每一个都写着「为你好」。'
        : '你到了该给自己找条路的年纪。' + where + '能干的活不多，能选的路更少。';
      const locked = table ? table.filter(c => s.stats[c.gate.stat] < c.gate.min).length : 0;
      return t + (locked ? '街口的告示贴了几张，其中几张你看完就挪开了眼——上面写的门槛，你够不着。' : '');
    },
    choices: s => {
      const table = LOCAL_CAREERS[s.country];
      const out = [];
      if (s.estate === '贵族') {
        /* 谢拉格的贵族不走乌萨斯/维多利亚的军中-学院-商铺三选一；
           三族各有自己的位置：佩尔罗契的护卫、希瓦艾什的贸易、布朗陶的货栈。 */
        if (s.country === '谢拉格') {
          const nobleOptions = [
            { t:'去领民战士里挂个名', r: st => { st.setCareer('卫士', 0); st.add({ vit:2, will:1 }); return '你去了领民战士的营地，挂了个名。佩尔罗契家的老人说，先学会在雪里站住，再谈别的。'; } },
            { t:'去蔓珠院', r: st => { st.setCareer('修士', 0); st.place='蔓珠院'; st.district='佩尔罗契领地'; st.settlement='wild'; st.add({ will:2, know:1 }); return '你去了蔓珠院。家里没有拦你，只让带路的仆人把行李放在山门外。'; } },
            { t:'接手家里的货栈', r: st => { st.setCareer('商人', 0); st.add({ wealth:2, know:2 }); return '你接过了家里的货栈。布朗陶家的老人把钥匙交给你，说货从哪来可以问，账从哪来不要问。'; } }
          ];
          /* 喀兰贸易在 1090 后才成形；此前不给出这个入口，避免贵族绕过通用时间窗。 */
          if (s.year >= 1090) {
            nobleOptions.splice(2, 0, { t:'进喀兰贸易', r: st => { st.setCareer('公司职员', 0); st.place='图里卡姆'; st.district='图里卡姆'; st.settlement='town'; st.add({ know:2, wealth:1 }); return '你进了喀兰贸易。图里卡姆的账本比家里的族谱还厚，你从最下面的一页开始认。'; } });
          }
          return nobleOptions;
        }
        out.push({ t:'进军中序列', roles:['civilian','student','noble','infected','retired'], r: st => { if (st.stats.vit < 40) { st.add({will:1}); return '体检没过。招兵的人说：回去养两年再来。'; } st.setCareer('军人', 0); st.add({ vit:1, will:1 }); return '你进了军中序列，挂了个候补的名。报到那天，连队里没人问你姓什么。'; } });
        out.push({ t:'去学院读书', r: st => { st.setCareer('学者', 0); st.add({ know:3 }); if (st.estate === '贵族') return st.country==='维多利亚' ? '家里请了私教，你从小在书房里上课；学院只是去挂个名。你读的是维多利亚史，厚得能压死人。' : st.country==='乌萨斯' ? '家里请了私教，你从小在书房里上课；学院只是去挂个名。你读的是帝国史，厚得能压死人。' : '家里请了私教，你从小在书房里上课；学院只是去挂个名。你读的是本国史，厚得能压死人。'; return st.country==='维多利亚' ? '你去了学院，读的是维多利亚史，厚得能压死人。' : st.country==='乌萨斯' ? '你去了学院，读的是帝国史，厚得能压死人。' : '你去了学院，读的是本国史，厚得能压死人。'; } });
        out.push({ t:'接手家里的买卖', r: st => { st.setCareer('商人', 0); st.add({ wealth:2, know:1 }); return '你接过了家里的账本。铺子挂着祖上的名号，生意好坏另说，门面得撑着。'; } });
        return out;
      }
      /* 没有本地表的国家，退回原来的职业池（用通用职业定义） */
      const fallback = (COUNTRIES[s.country] || { careers: ['工匠', '商人', '矿工'] }).careers
        .filter(k => !CAREERS[k] || !CAREERS[k].rare)
        .map(k => ({ id: k, local: (CAREERS[k] || { stages: [k] }).stages[0], stages: (CAREERS[k] || { stages: [k, k, k, k] }).stages,
                     pay: [1, 2, 3, 4], stat: ((CAREERS[k] || { stat: 'will' }).stat || 'will'),
                     type: 'trade', gate: { stat: ((CAREERS[k] || { stat: 'will' }).stat || 'will'), min: 0 }, note: '' }));
      /* 职业不再按所在地硬性过滤：本地说得通就地入行，说不通就说明你被这条路带去了别处 */
      const here = new Set([s.place, s.district]);
      const pool = (table || fallback).filter(c => {
        const eligible = canEnterCareer(s, c.id, { allowGlobal: !table, ignorePlace: true, ignoreGate: true });
        if (!eligible.ok) return false;
        if (c.id === '公司职员' && s.country === '谢拉格' && s.year < 1090) return false;
        if (c.id === '骑士' && s.infected && s.country === '卡西米尔' && s.year < 1094) return false;
        /* 文官/学者/军人/议员不是 13 岁的童工路线 */
        if (s.age < 16 && ['军人','文官','议员','学者'].includes(c.id)) return false;
        return true;
      });
      for (const c of stableShuffle(pool, s.seed + ':teen-work:' + s.country + ':' + s.year + ':' + s.month)) {
        const need = c.gate.min;
        const needStat = c.gate.stat;
        out.push({
          t: `去${c.local}当${c.stages[0]}`, 
          req: (st: any) => st.stats[needStat] >= need,
          reqText: `${({vit:'体魄',fars:'远见',arts:'技艺',know:'学识',will:'意志',fame:'声望',wealth:'财富'} as any)[needStat] || needStat}不足（需 ${need}）`,
          r: st => {
            /* 当地没有这一行：把落脚点挪过去（只挑此刻还存在的城） */
            let moved = '';
            if ((c as any).places && !(c as any).places.some((p: string) => here.has(p))) {
              const alive = (c as any).places.filter(p => {
                if (p === '新城') return st.year >= 1097;
                if (p === '切尔诺伯格') return st.year <= 1096;
                if (p === '泽尔格勒') return st.year >= 1101 && st.year <= 1102;
                return true;
              });
              if (alive.length) {
                /* 行当的 local 本身就是地名时（如蔓珠院/喀兰贸易），优先去那里，
                   避免出现「去蔓珠院当杂役」却落在谷地的按钮/结果错位。 */
                const preferred = alive.includes(c.local) ? c.local : alive[Math.floor(st.rng() * alive.length)];
                st.place = preferred;
                st.settlement = settlementForPlace(st.country, st.place);
                st.lastMoveYear = st.year;
                moved = '你跟着招工的人去了' + st.place + '。';
              }
            }
            st.setCareer(c.id, 0);
            st.add({ will: 1, know: 1 });
            return moved + '你入了' + c.local + '这一行。' + jobEntryLine(c);
          }
        });
      }
      /* 信使是全球职业：暂缓开放，保留定义与事件，等国家覆盖足够再打开。 */
      if (MESSENGER_ENABLED) {
        out.push({
          t: '去当信使',
          req: st => st.stats.fars >= 35,
          reqText: '远见不足（需 35）',
          r: st => {
            st.setCareer('信使', 0);
            st.add({ fars: 2, will: 1 });
            return '你跟着驿车跑了几趟。路怎么走、天亮前该到哪一站，慢慢都记住了。';
          }
        });
      }
      out.push({
        t: '离开这里，去别处找活',
        r: st => {
          const list = migrationPlacesAt(st.country, st.year).filter(p => p !== st.place);
          const to = list.length ? list[Math.floor(st.rng() * list.length)] : st.place;
          st.place = to;
          st.settlement = settlementForPlace(st.country, to);
          st.lastMoveYear = st.year;
          st.add({ fars: 2, will: 1, vit: -1 });
          return '你收拾了东西，去了' + to + '。那边没人认识你，也没人问你会什么。';
        }
      });
      out.push({ t: '哪也不去，混着', r: st => { st.leaveToRefugee(); st.add({ fars: 2, will: -1 }); return '你成了街上那种「看着眼熟但叫不出名字」的人。'; } });
      return out;
    }
  },

  {
    id:'teen_infect', w:7, once:true,
    cond:s => s.age>=12 && s.age<=24 && !s.infected && !careerIn(['军人','内卫'])(s) && (s.danger()>=4 || careerIn(['矿工','佣兵','术师','匪徒'])(s)),
    text:s => '体检那天，医生在你的小臂上按了按，又看了看灯。他没说话，先把单子翻了过去。你等着他开口，等到手心出汗。',
    choices:[
      { t:'问清楚', r:s => { const was = s.infected; s.expose(6); return s.infected
          ? '他说是早期，能控制。但是他说这两句话的时候眼睛瞟向别处。'
          : '他说：目前看没事，半年后再来复查。你走出去的时候，腿有点软。'; } },
      { t:'装作没这回事', r:s => { const was = s.infected; s.expose(4); s.add({will:2}); return s.infected
          ? '你走出门，把手缩进袖子里。那天风很大，你走得很慢。'
          : '你没多问就走了。手上什么也没有，可你还是把手缩进了袖子。'; } },
      { t:'当场问：能治吗，多少钱', r:s => { const was = s.infected; s.expose(4); s.add({know:2}); return s.infected
          ? '他报了个数。你听完，笑了一下，说谢谢。'
          : '他报了个数，又补了一句：现在用不上。你把那个数记住了。'; } }
    ]
  },

{
    id:'promote', w:6, once:false,
    cond:s => s.career && s.age>=18 && s.careerTier<3 && !careerIn(['流民','拾荒'])(s) && !careerChainActive(s),
    text:s => s.career === '干员'
      ? '人事部的人把你叫去，话说得很短：往后的活怎么排，你说了算。你从办公室出来，过了一阵才反应过来，这不是在问你愿不愿意。'
      : s.career === '军人'
        ? '上头的人把你叫去，话说得很短：这摊事以后交给你。你站在门口，先想到的不是升了，是以后真出了事，签字的人就是自己。'
        : '管你的那个人把你叫去，话说得很短：往后这块归你管。你回到工位，坐了一会儿，才慢慢琢磨出这话里到底有多少活。',
    choices:[
      { t:'接。', r:s => {
          const ok = s.promote(true);
          if (!ok) {
            const lc = localCareer(s.country, s.career);
            const need = lc ? [0, lc.gate.min - 5, lc.gate.min + 10, lc.gate.min + 25][s.careerTier + 1] : 0;
            return lc
              ? `你接了。可这回轮到别人看你——${lc.local}往上走要${lc.stat === 'vit' ? '体魄' : lc.stat === 'fars' ? '远见' : lc.stat === 'arts' ? '源石技艺' : lc.stat === 'know' ? '学识' : lc.stat === 'will' ? '意志' : lc.stat === 'fame' ? '声望' : '财富'}到 ${need}，你还差一截。`
              : '你接了，然后发现自己其实还没准备好。';
          }
          return '你接了。从今天起，别人叫你：' + s.careerName() + '。';
      } },
      { t:'推掉，说现在还不行', r:s => { s.add({ will:2, know:1 }); return '你把话推了。有人说你不识抬举，也有人说你聪明。'; } }
    ]
  },

  {
    id:'injury', w:6, once:false,
    cond:s => careerIn(['矿工','军人','佣兵','骑士','渔民','水手','猎人'])(s) && s.age>=18,
    text:s => '出事的时候没有预兆；你只记得一声闷响，然后是自己身上发生的变化：手心是热的，喉咙里是腥的。',
    choices:[
      { t:'撑住，别让人看出来', r:s => { s.add({vit:-4,will:3}); return '你自己包了一下。那条腿在阴天会提醒你。'; } },
      { t:'去诊所', r:s => { s.add({vit:-2,wealth:-2}); return '医生缝了十一针，收了你半个月工钱。'; } },
      { t:'就这样吧，听天由命', r:s => { if (s.chance(0.3)) { s.die('伤口烂了，没能撑过那个月'); return '你没能撑过去。'; } s.add({vit:-6}); return '命大。伤口长歪了，人还在。'; } }
    ]
  },

{
    id:'mine_collapse', w:5, once:true,
    cond:s => s.career==='矿工' && s.age>=16,
    text:s => '巷道里先是一阵粉尘味，然后灯全灭了。有人在黑暗里喊你的名字，喊了两声就没声了。',
    choices:[
      { t:'往回摸，找出口', r:s => { s.add({fars:2}); if (s.chance(0.4)) { s.add({vit:-8}); s.expose(12); return '你出来了，肋骨断了两根，肺里像是灌了沙子。'; } return '你摸到了出口。外面的人在数人数，数到你时停了一下。'; } },
      { t:'留下来扶伤员', r:s => { s.add({will:4,fame:3}); if (s.chance(0.35)) { s.die('在第二次塌方里，为了把一个后生推出去'); return '你把人推出去了。'; } s.expose(8); return '你们一个个爬出来。矿上给你记了一功，发了一块铜牌子；钱的事，谁也没提。'; } }
    ]
  },

{
    id:'catastrophe', disaster:1, w:5, once:true,
    cond:s => s.danger()>=3 && s.age>=14 && !['谢拉格','阿戈尔'].includes(s.country),
    text:s => {
      const mobile = s.settlement === 'mobile' || /移动城市$/.test(s.place || '');
      const city = ['圣骏堡','切尔诺伯格','伦蒂尼姆','卡拉顿','港口城','小丘郡','高多汀','开斯特','温德米尔','威灵顿','斯塔福德','卡文迪许','坎伯兰','新城','泽尔格勒'].includes(s.place || '');
      if (mobile) return '天灾来了。城里的警报先响，整座城开始调整航向；远处的楼像被从地下顶了一下，成片塌下去。';
      if (city) return '天灾来了。城里的警报先响，街口开始封路；地面像被什么东西从下面顶起来，成片塌下去。';
      return '天灾来了。先是一阵低鸣，接着地面从中间裂开，远处的天边亮了一下，然后黑了。';
    },
    choices:s => {
      const mobile = s.settlement === 'mobile' || /移动城市$/.test(s.place || '');
      return [
        { t: mobile ? '跟着城市转移' : '往城外跑', r:st => { st.add({vit:-2,wealth:-2}); return mobile ? '你跟着城市转移。回头看见原来的地面裂开了一条黑缝。' : '你挤上了最后一班车。回头看见地平线上冒着一根黑柱。'; } },
        { t:'留下来救人', r:st => { st.add({will:4,fame:4}); if (st.chance(0.28)) { st.die('在天灾的边缘，被第二次崩塌埋住'); return '你救出了三个人。第四次回头的时候，天黑了。'; } st.expose(6); return '你们挖了整整一夜。天亮时，活下来的有九个。'; } }
      ];
    }
  },

{
    id:'bandit', w:3, once:true, pri:1, settlement:['town','wild'], notTags:['court','noble'],
    cond:s => s.age>=14 && s.age<=60,
    text:s => '路上有人拦住了你。三个人亮出两把刀，一把还是豁口的，上面沾着锈斑。他们嚷着要钱，也要你身上的东西。',
    choices:[
      { t:'把钱给他们', cost:2, r:s => { s.add({wealth:-2,will:1}); return '你把钱包递过去。他们没打你，这已经算运气好。'; } },
      { t:'找打', r:s => { if (s.stats.vit + s.stats.fars >= 70) { s.add({vit:-2,fame:3,wealth:1}); return '你打断了其中一个人的手腕。另外两个跑了。你捡回了自己的钱。'; } s.add({vit:-7,wealth:-2}); return '你打输了。躺了半个月，钱也没了。'; } },
      { t:'转身就跑', r:s => { s.add({fars:2}); if (s.chance(0.25)) { s.add({vit:-4,wealth:-1}); return '你跑掉了，但背上挨了一刀。'; } return '你跑得比他们想象中快，没人追得上。'; } }
    ]
  },

{
    id:'rhodes_elite', w:3, once:true,
    cond:s => s.has('rhodes') && s.career==='干员' && s.careerTier>=1 && s.stats.fame>=12,
    text:s => '人事部把你叫去，桌上放着一份没盖章的调令。对面的人说：「接下来要做的事，不会有记录，你也可以拒绝。」',
    choices:[
      { t:'盖章', r:s => { s.promote(true); s.add({fame:8,will:4}); s.flag('elite'); return '你成了精英干员。档案里关于你的部分，从此只有一页。'; } },
      { t:'我说不', r:s => { s.add({will:2}); return '你拒绝了。对方点点头，把调令收进抽屉，像什么都没发生。'; } }
    ]
  },

{
    id:'love', w:4, once:true, climate:['temperate','warm','ocean'],
    cond:s => s.age>=17 && s.age<=40 && !s.has('married'),
    text:s => '你在店铺门口等雨停，她也在等。你们因为一句听错的价钱一起笑了；雨停之后，谁也没先走。',
    choices:[
      { t:'走下去', r:s => { if (s.chance(0.75)) { s.flag('married'); s.add({will:3,fame:1}); return '你们在一起了。日子并没有变好，但变得不那么难熬。'; } s.add({will:-2}); return '你们没能走下去，原因后来你自己也说不清。'; } },
      { t:'算了，我这样的不适合拖累人', r:s => { s.add({will:2,fame:-1}); return '你没有开口。她走的时候回头看了一眼，你正好在看别处。'; } }
    ]
  },

  {
    id:'love_cold', w:4, once:true, climate:['cold'],
    cond:s => s.age>=17 && s.age<=40 && !s.has('married'),
    text:s => '你在店铺门口等雪小一点，她也在等。你们因为一句听错的价钱一起笑了；雪小下去之后，谁也没先走。',
    choices:[
      { t:'走下去', r:s => { if (s.chance(0.75)) { s.flag('married'); s.add({will:3,fame:1}); return '你们在一起了。日子并没有变好，但变得不那么难熬。'; } s.add({will:-2}); return '你们没能走下去，原因后来你自己也说不清。'; } },
      { t:'算了，我这样的不适合拖累人', r:s => { s.add({will:2,fame:-1}); return '你没有开口。她走的时候回头看了一眼，你正好在看别处。'; } }
    ]
  },

  {
    id:'love_hot', w:4, once:true, climate:['hot'],
    cond:s => s.age>=17 && s.age<=40 && !s.has('married'),
    text:s => '你在店铺门口等日头过去，她也在等。你们因为一句听错的价钱一起笑了；日头过去之后，谁也没先走。',
    choices:[
      { t:'走下去', r:s => { if (s.chance(0.75)) { s.flag('married'); s.add({will:3,fame:1}); return '你们在一起了。日子并没有变好，但变得不那么难熬。'; } s.add({will:-2}); return '你们没能走下去，原因后来你自己也说不清。'; } },
      { t:'算了，我这样的不适合拖累人', r:s => { s.add({will:2,fame:-1}); return '你没有开口。她走的时候回头看了一眼，你正好在看别处。'; } }
    ]
  },

{
    id:'child', w:4, once:true,
    cond:s => s.has('married') && s.age>=20 && s.age<=40,
    text:s => '家里多了一个人。他很小，很吵，抱在怀里的时候你不敢动。',
    choices:[
      { t:'给他起个名字', r:s => { s.flag('parent'); s.add({will:4,wealth:-2}); return '你们商量了很久，写名字的时候手有点抖。'; } }
    ]
  },

{
    id:'betray', w:3, once:true,
    cond:s => s.age>=20 && !!s.career,
    text:s => '你信任的人把你卖了。价钱不高，甚至不够他喝半年酒。',
    choices:[
      { t:'去问个明白', r:s => { s.add({will:2}); return '他承认了。他说他也没办法。你发现你居然能理解他，这让你更难受。'; } },
      { t:'算了，翻篇', r:s => { s.add({will:3,know:2}); return '你没去找他。有些人不用再见，自然就没了。'; } },
      { t:'让他付出代价', r:s => { s.add({fame:-3,will:1}); if (s.chance(0.3)) { s.exile(); s.add({vit:-5}); return '你动了手。事情闹大了，你不得不换个地方住。'; } return '他再也没在这一带出现过。'; } }
    ]
  },

{
    id:'med_cost', w:5, once:false,
    cond:s => s.infected && s.age>=12,
    text:s => '药又快吃完了。药房的伙计把账本推过来，指了指上面的数字，然后看着你。',
    choices:[
      { t:'付钱', r:s => { if (s.stats.wealth>=2) { s.add({wealth:-2}); s.cure(8); return '你付了。药有效，只是这个月又得省着吃。'; } s.add({vit:-3}); return '你付不出。你只买了一周的量。'; } },
      { t:'赊账', r:s => { s.add({wealth:-3,fame:-2}); s.cure(6); return '你赊了。伙计记下你的名字，那个本子上有很多你这样的名字。'; } },
      { t:'不买了', r:s => { s.add({will:2}); s.expose(4); return '你走出药房。外面的天空阴沉沉的，你觉得这样也挺好。'; } }
    ]
  },

{
    id:'quarantine', w:3, once:true,
    /* 有登记制度的国家才会出现；乌萨斯是直接抓人，萨米/阿戈尔没有这套 */
    cond:s => s.infected && s.age>=16 && !careerIn(['军人','内卫','干员'])(s) &&
              ['维多利亚','炎','哥伦比亚','卡西米尔','莱塔尼亚','叙拉古','玻利瓦尔','伊比利亚','东','雷姆必拓','萨尔贡','拉特兰','卡兹戴尔'].includes(s.country),
    text:s => '城里贴了告示：感染者要集中登记。字很小，最后一行写着，不登记按流民处理。',
    choices:[
      { t:'去登记', r:s => { s.add({fame:-2,will:2,wealth:-1}); s.flag('registered'); return '你按了手印，领了一块牌子。从此别人看你，总要先看牌子。'; } },
      { t:'不登记，往城外走', r:s => { s.exile(); s.add({vit:-3,will:3,wealth:-2}); return '你去了城外。城外的规矩少一些，就是命也短一些。'; } },
      { t:'花钱换个身份', r:s => { s.add({wealth:-4}); if (s.chance(0.7)) return '你换了张纸。从此你叫另一个名字，连自己都要想一下才反应得过来。'; s.add({fame:-4}); return '你被骗了。钱没了，牌子还是得挂。'; } }
    ]
  },

{
    id:'debt', w:4, once:true,
    cond:s => s.stats.wealth<=0 && s.age>=18,
    text:s => '债主来了第三趟。他说他也不想这样，但他的上面也有上面。',
    choices:[
      { t:'把能卖的都卖了', r:s => { s.add({wealth:-2,will:1}); return '你卖了工具，卖了床，最后卖了家里的旧照片。'; } },
      { t:'接一件脏活', r:s => { s.add({wealth:3,fame:-3,will:-1}); return '钱到手了。但那件事你后来从没跟人提过。'; } },
      { t:'连夜搬走', r:s => { s.exile(); s.add({fame:-4,fars:2}); return '你连夜搬走。第一次逃债，连该先带什么都想不起来；第二次，你已经知道只拿能换钱的东西。'; } }
    ]
  },

{
    id:'old_body', w:4, once:false,
    cond:s => s.age>=40,
    text:s => '身体开始不听话了。先是膝盖，然后是腰，后来是早上起床这件事本身。',
    choices:[
      { t:'去看医生', r:s => { s.add({wealth:-2,vit:2}); return '医生说没什么大毛病，就是"用得太久了"。'; } },
      { t:'不管，照旧', r:s => { s.add({vit:-2,will:2}); return '你照旧干活。疼的时候咬咬牙，到最后连牙都懒得咬。'; } }
    ]
  },

{
    id:'talent_arts', careerEntry:true, w:4, once:true,
    cond:s => s.age>=12 && s.age<=32 && s.stats.arts>=62 && s.career!=='术师',
    text:s => '一个过路的人在集市上停了很久，一直在看你搬东西。他说：你身上有东西没被用起来，跟我走三年，回来能顶你现在干三十年。',
    choices:[
      { t:'跟他走', r:s => { s.setCareer('术师',1); s.add({arts:6}); return '你跟他走了。他教的东西很难，也很伤人。三年后你回来，手指上多了几道驱不掉的纹。'; } },
      { t:'留下来', r:s => { s.add({will:3}); return '你说家里离不开人。他没劝，只留了一句话和一枚旧戒指。'; } }
    ]
  },

{
    id:'friend_death', w:4, once:true,
    cond:s => s.age>=16,
    text:s => '你认识的人里，有一个死了，消息是别人带来的。',
    choices:[
      { t:'去送他', r:s => { s.add({will:2,fame:1,wealth:-1}); return '你去了。到场的人不多，念名字的时候有个人念错了。'; } },
      { t:'不去。去了也没用。', r:s => { s.add({will:3,fame:-1}); return '你那天照常干活。晚上收工，你在门口站了很久，想起那个人的脸来。'; } }
    ]
  },

{
    id:'plague', w:4, once:true,
    cond:s => s.danger()>=3 && s.age>=8,
    text:s => '城里开始有人病倒。先是发热，然后是咳血。诊所挂出了拒诊的牌子，街上空了一半。',
    choices:[
      { t:'闭门不出', r:s => { s.add({will:2,wealth:-1}); return '你们把门窗钉上，靠存粮撑了几周。出来的时候，隔壁已经换了人家。'; } },
      { t:'去帮忙抬人', r:s => { s.add({will:3,fame:3}); if (s.chance(0.3)) { s.add({vit:-8}); return '你抬了二十几个人。最后抬的是你自己。'; } return '你没病。你把这个归结于运气，别人说是因为你心好。'; } }
    ]
  },

{
    id:'gamble', w:4, once:true, settlement:['town','mobile'], notTags:['noble'],
    cond:s => s.age>=18 && s.stats.wealth<=1,
    text:s => '牌桌边有人招呼你，说今天手气好，说输了算他的。你知道他在说谎，你还是坐下了。',
    choices:[
      { t:'赌一把', r:s => { if (s.chance(0.35)) { s.add({wealth:4,fame:1}); return '你赢了。钱揣在怀里，一路走回家都没敢回头。'; } s.add({wealth:-3,will:-1}); return '你输光了。出门的时候，风把门帘吹到了你脸上。'; } },
      { t:'走开', r:s => { s.add({will:2}); return '你走开。身后的笑跟了几步，停在拐角。'; } }
    ]
  },

{
    id:'fire', w:4, once:true, settlement:['town','mobile'],
    cond:s => s.age>=10,
    text:s => '半夜起了火。谁喊的第一声没人记得，等所有人跑出来，一排房子已经烧穿了屋顶。',
    choices:[
      { t:'冲回去拿东西', r:s => { s.add({fars:2}); if (s.chance(0.25)) { s.add({vit:-7}); return '你抱出了那口箱子，也烧掉了半条胳膊上的皮。'; } s.add({wealth:-2});
        return s.estate === '贵族' ? '你抢出了家里的账本和一张母亲的画像。别的都没了。' : '你只抢出来一床被子。别的都没了。'; } },
      { t:'先救人', r:s => { s.add({will:4,fame:3,wealth:-2}); return '你把隔壁的老人背了出来。回头时，自己家的屋顶正好塌下去。'; } }
    ]
  },

{
    id:'child_grow', w:3, once:true,
    cond:s => s.has('parent') && s.age>=36,
    text:s => '孩子长大了，要走。他说外面的地方更大，说你会理解的。',
    choices:[
      { t:'让他走', r:s => { s.add({will:3,fame:1}); return '你替他收拾了行李，塞了点钱。送到路口，想说的话到了嘴边，最后也没说出来。'; } },
      { t:'把话说完', r:s => { s.add({will:2}); return '你说了很多。他听完，还是走了。你知道你只是想说给年轻时的自己听。'; } }
    ]
  },

{
    id:'adult_drift', careerEntry:true, w:6, once:true, pri:1,
    cond:s => s.age>=18 && s.age<=34 && !s.career,
    text:s => s.estate==='贵族' ? '你已经成年了，却还没接过家里的任何一件事。管事开始用另一种眼神看你。' : '你已经成年了，但没有一行是正经的。房东开始用另一种眼神看你，同龄人有的已经能往家里寄钱了。',
    choices: s => {
      if (s.estate === '贵族') {
        if (s.country === '谢拉格') {
          const opts = [
            { t:'去领民战士里挂个名', r: st => { st.setCareer('卫士', 0); st.add({ vit:2, will:1 }); return '你去了领民战士的营地，挂了个名。佩尔罗契家的老人说，先学会在雪里站住，再谈别的。'; } },
            { t:'去蔓珠院', r: st => { st.setCareer('修士', 0); st.place='蔓珠院'; st.district='佩尔罗契领地'; st.settlement='wild'; st.add({ will:2, know:1 }); return '你去了蔓珠院。家里没有拦你，只让带路的仆人把行李放在山门外。'; } },
            { t:'接手家里的货栈', r: st => { st.setCareer('商人', 0); st.add({ wealth:2, know:2 }); return '你接过了家里的货栈。布朗陶家的老人把钥匙交给你，说货从哪来可以问，账从哪来不要问。'; } }
          ];
          if (s.year >= 1090) opts.splice(2, 0, { t:'进喀兰贸易', r: st => { st.setCareer('公司职员', 0); st.place='图里卡姆'; st.district='图里卡姆'; st.settlement='town'; st.add({ know:2, wealth:1 }); return '你进了喀兰贸易。图里卡姆的账本比家里的族谱还厚，你从最下面的一页开始认。'; } });
          return opts;
        }
        return [
          { t:'进军中序列', roles:['civilian','student','noble','infected','retired'], r: st => { st.setCareer('军人', 0); st.add({ vit:1, will:1 }); return '你进了军中序列，挂了个候补的名。报到那天，连队里没人问你姓什么。'; } },
          { t:'去学院读书', r: st => { st.setCareer('学者', 0); st.add({ know:3 }); return '家里请了私教，你从小在书房里上课；学院只是去挂个名。你读的是本国史，厚得能压死人。'; } },
          { t:'接手家里的买卖', r: st => { st.setCareer('商人', 0); st.add({ wealth:2, know:1 }); return '你接过了家里的账本。铺子挂着祖上的名号，生意好坏另说，门面得撑着。'; } }
        ];
      }
      const pool = stableShuffle(((COUNTRIES[s.country] || {}).careers || ['工匠', '商人', '矿工'])
        .filter(k => !CAREERS[k] || !CAREERS[k].rare)
        .filter(k => !(k === '公司职员' && s.country === '谢拉格' && s.year < 1090))
        .slice(), s.seed + ':adult-drift:' + s.country + ':' + s.year + ':' + s.month);
      const out = pool.map(c => ({
        t: '总得干点什么，去当' + c,
        r: st => { st.setCareer(c, 0); st.add({ will: 1 }); return '你去了。' + jobEntryLine({ id: c, local: c, stat: (CAREERS[c] || {}).stat || 'will' }); }
      }));
      out.push({ t: '继续混', r: st => { st.leaveToRefugee(); st.add({ fars: 1, will: -1 }); return '你继续混着。混久了，也就没人再问你干什么了。'; } });
      return out;
    }
  },

{
    id:'retire', w:3, once:true,
    cond:s => s.age>=40 && s.career && s.career!=='内卫' && !s.has('retired'),
    text:s => '你干不动了。或者说，你不确定自己还想干。手上的事还做得下来，只是每天起床都要多花十分钟说服自己。',
    choices:[
      { t:'收手', r:s => { s.retireCareer('收手'); s.add({vit:2,fame:-2,will:2}); return '你把东西收拾好，该交的交回去。最后一天结束的时候，没人给你办什么仪式。'; } },
      { t:'再干几年', r:s => { s.add({wealth:2,vit:-3}); return '你留下了。你说再过几年就收，这话你说了一年又一年。'; } }
    ]
  }
  ,

  /* ───────── 后果：通缉令上的人 ───────── */
  {
    id:'wanted_knock', w:7, once:true, pri:1,
    cond:s => s.has('wanted') && s.age>=16,
    text:s => '门口贴着新的通缉令，画得不太像你，但下面那行字是你干过的事。有人在门外站了一会儿，又走了。',
    choices:[
      { t:'搬家，换个名字', r:s => { s.exile(); s.add({wealth:-2,fars:2,will:2}); return '你换了名字，也换了住处。新邻居只知道你不太爱说话。'; } },
      { t:'花钱把这事压下去', r:s => { if (s.stats.wealth>=3) { s.add({wealth:-3,will:1}); s.flags.delete('wanted'); return '钱递出去，通缉令第二天就撕了。你破财免灾，心里清楚没有第二次。'; } s.add({will:2}); return '你拿着钱袋站了很久，最后还是收了回去。'; } },
      { t:'听天由命', r:s => { s.add({will:4}); if (s.chance(0.35)) { s.add({vit:-6}); s.flag('katorga'); return '他们半夜来的，没敲门。你被带走时，桌上那碗汤还热着。'; } return '一个月没人来。你把通缉令揭下来，烧了。'; } }
    ]
  },

  /* ───────── 后果：被你举报的那家人 ───────── */
  {
    id:'informer_returns', w:6, once:true,
    cond:s => s.has('informer') && s.age>=18,
    text:s => '街上有人拦住你。她没骂，也没动手，只是问你：那天晚上你为什么去报告。',
    choices:[
      { t:'说实话：我也害怕', r:s => { s.add({will:3,fame:1}); return '她听完，看了你很久。她只是叹气，然后走了。'; } },
      { t:'不承认', r:s => { s.add({will:1,fame:-2}); if (s.chance(0.3)) { s.add({vit:-4}); return '她抬手给了你一巴掌，然后被人拉走了。你站在原地，脸上火辣辣的。'; } return '你说她认错人了。她没再说话，转身走了。'; } },
      { t:'给她一点钱', r:s => { if (s.stats.wealth>=1) { s.add({fame:-1,will:1}); return '她把钱摔在地上，走了。你蹲下去一张张捡起来。'; } s.add({will:1}); return '你摸遍口袋，什么也没有。她看了一会儿，走了。'; } }
    ]
  },

  /* ───────── 后果：一直跟着你的人 ───────── */
  {
    id:'hunted_shadow', w:6, once:true, pri:1,
    cond:s => s.has('hunted') && s.age>=16,
    text:s => '这几年你总觉得有人在跟着你。今天你停下来，转过身，看见街对面那个人也停下了。',
    choices:[
      { t:'走过去问他', r:s => { s.add({will:4}); if (s.chance(0.35)) { s.add({vit:-6}); return '他先动的手。你的肋骨断了一根，他也挂了彩，最后被路人拉开。'; } return '他说：我只是在等你做点什么。然后转身走了。你站在原地很久。'; } },
      { t:'换一座城市', r:s => { s.exile(); s.add({wealth:-2,will:2}); return '你搬走了。第一年你还会回头看，第三年就忘了。'; } },
      { t:'不再回头', r:s => { s.add({will:3,fars:1}); return '你继续往前走。身后的脚步声跟了两条街，然后不知什么时候就消失了。'; } }
    ]
  }
  ,

  /* ───────── 通用：寄错的信 ───────── */
  {
    id:'wrong_letter', w:5, once:true,
    cond:s => s.age>=15,
    text:s => '信差把你的名字念错了一个字，但把信留下了。信封上的地址不是你的，笔迹很用力。',
    choices:[
      { t:'拆开看看', r:s => { s.add({know:2}); if (s.chance(0.3)) { s.add({fame:-2,will:-1}); return '里面是一封求救信。你把它折好，放回信封，第二天才送回去。'; } return '里面写着一笔欠款的数目和一个日期。你把信送回了正确的地方。'; } },
      { t:'原样退回去', r:s => { s.add({will:1,know:1}); return '你把信交还信使。他道了谢，说这两天出错的信不止一封。'; } },
      { t:'按地址送过去', r:s => { s.add({will:2,fame:1,fars:1}); return '你走了半天把信送到。开门的人愣了一下，说这封信他等了好几年。'; } }
    ]
  },

  /* ───────── 通用：集市上的骗子 ───────── */
  {
    id:'market_shark', w:5, once:true, settlement:['town','mobile'],
    cond:s => s.age>=12,
    text:s => '集市上有人围了一圈。中间那个人说，这瓶药能让矿石病「停下来」，价钱是普通药的三倍。',
    choices:[
      { t:'当场戳穿他', r:s => { s.add({will:2,fame:2}); if (s.chance(0.3)) { s.add({vit:-3}); return '他被说急了，动了手。你们被巡街的人一起拉开。'; } return '围观的人散了。他把剩下的半瓶药泼在你的袖子上。'; } },
      { t:'不吭声，走开', r:s => { s.add({know:1}); return '你走开。拐过两条街，叫卖声还追在背后。'; } },
      { t:'跟着学一手', r:s => { s.add({know:3,will:-1}); if (s.chance(0.25)) { s.add({wealth:-2}); return '你花了钱听他说完。到最后发现他自己也不信。'; } return '你听他讲了半小时。他讲的那套话术，后来你听过很多次。'; } }
    ]
  },

  /* ───────── 通用：天灾的预兆 ───────── */
  {
    id:'catastrophe_sign', disaster:1, w:5, once:true,
    cond:s => s.age>=14 && s.country!=='谢拉格',
    text:s => '地面开始有规律地颤。老人说是天灾要来，也有人说是远处的矿炸了。',
    choices:[
      { t:'收拾东西就走', r:s => { s.add({fars:2,wealth:-2,will:2}); return '你连夜走了。三天后回来，房子还在，仓库却空了。'; } },
      { t:'留下看情况', r:s => { s.add({will:3}); if (s.chance(0.3)) { s.add({vit:-6,wealth:-2}); return '天灾擦着边上过去了，你的仓库屋顶没了一半。'; } return '什么都没发生。你白紧张了两天。'; } },
      { t:'挨家敲门，叫大家走', r:s => { s.add({fame:3,will:2,wealth:-1}); return '你敲了十几户。走了一半，另一半说你疯了。'; } }
    ]
  },

  /* ───────── 通用：旧识重逢 ───────── */
  {
    id:'old_acquaintance', w:5, once:true,
    cond:s => s.age>=22,
    text:s => '街上有人叫住你，说你不记得他了。你想了想，认出来了——那年你们一起排过队。',
    choices:[
      { t:'请他喝一杯', r:s => { s.add({wealth:-1,fame:1,will:1}); return '你们喝到打烊。他说的事你有一半不记得。'; } },
      { t:'借他一笔钱', r:s => { if (s.stats.wealth>=2) { s.add({wealth:-2,will:2}); return '他收下钱，说下个月还。下个月他没来，再也没来。'; } s.add({will:1}); return '你摸了摸口袋，说手头也紧。他点点头，说理解。'; } },
      { t:'说认错人了', r:s => { s.add({will:1,fame:-1}); return '他看了你一会儿，说对不起，然后走了。'; } }
    ]
  },

  /* ───────── 通用：名字被写错 ───────── */
  {
    id:'wrong_name', w:4, once:true,
    cond:s => s.age>=16,
    text:s => '办事的窗口把你的名字写错了一个字。他说没关系，反正念起来一样。',
    choices:[
      { t:'要求改回来', r:s => { s.add({will:2,know:1}); return '你等了两个小时，改回来了。窗口后面的人一句话没说。'; } },
      { t:'算了，反正一样', r:s => { s.add({know:1}); return '你就这么拿着走了。后来这份文书你用了很多年。'; } },
      { t:'从此用这个错名字', r:s => { s.add({fars:2,know:2,will:-1}); return '你把这个名字记住了。办事的人叫号时，你愣了一下才应。'; } }
    ]
  }
  ,

  /* ───────── 职业线：老兵当教官 ───────── */
  {
    id:'arc_instructor', w:6, once:true,
    cond:s => s.career==='军人' && s.careerTier>=2 && s.age>=34,
    text:s => '部队让你去带新兵。你带的第一批人里，有一个人的站姿跟你当年一模一样。',
    choices:[
      { t:'认真带人', r:s => { s.add({fame:3,will:3,know:2}); return '你把能教的都教了。结业那天，那个新兵跑来问：教官，你打过仗吗。'; } },
      { t:'按老规矩，先把人练服', r:s => { s.add({fame:2,vit:1,will:-1}); return '你把他们练到吐。有人恨你，也有人后来专门回来道谢。'; } },
      { t:'申请回前线', r:s => { s.add({will:2,vit:1,fame:-1}); return '你递了申请。批下来的时候，第三批新兵都带完了。'; } }
    ]
  },

  /* ───────── 职业线：医者的账 ─────────（目前好像实现不了） */
  {
    id:'arc_doctor', w:6, once:true,
    cond:s => s.career==='医者' && s.age>=26,
    text:s => '诊室外面排了很长的队。有个感染者排在最后，手里攥着几张皱巴巴的票子。',
    choices:[
      { t:'照价收', r:s => { s.add({wealth:2,will:-1}); return '他数了三遍，还差一点。你说算了，他反而更难受。'; } },
      { t:'免费看，药也送', r:s => { s.add({fame:3,will:3,wealth:-2}); return '你送了药。他走的时候鞠了一躬，你没敢受。'; } },
      { t:'只看病，不开药', r:s => { s.add({know:2,will:1}); return '你写了方子，告诉他去哪能领到便宜的药。他点点头，走了。'; } }
    ]
  },

  /* ───────── 职业线：商队领队 ───────── */
  {
    id:'arc_caravan_lead', w:6, once:true,
    cond:s => s.career==='商人' && s.careerTier>=2 && s.age>=28,
    text:s => '有人找你合伙走一趟远路。利润开得很高，路线要穿过两片天灾区，还有一段没有名字的地界。',
    choices:[
      { t:'接了', r:s => { s.add({wealth:4,fame:2}); if (s.chance(0.35)) { s.add({wealth:-6,vit:-4}); return '车队在第二片灾区折了一半。你回来的时候，货没剩多少，但至少人还在。'; } return '你们走通了。那一趟的利润，够你歇几年了。'; } },
      { t:'只走一半，到第一个城就折返', r:s => { s.add({wealth:2,know:2,will:1}); return '你在第一个城把货出了。合伙人不高兴，但也没说什么。'; } },
      { t:'不接，把路让给别人', r:s => { s.add({fame:1,will:2}); return '你把消息给了另一队人。半年后，听说他们没回来。'; } }
    ]
  },

  /* ───────── 职业线：为谁演奏 ───────── （目前没有）*/
  {
    id:'arc_musician', w:5, once:true,
    cond:s => s.career==='乐师' && s.age>=22,
    text:s => '有人出钱请你在一场宴会上演奏。他说，来的人都是「说得上话的人」。',
    choices:[
      { t:'去', r:s => { s.add({wealth:3,fame:2,will:-1}); return '你弹了一整晚。散场时有人拍了拍你的肩，说下次还请你。'; } },
      { t:'不去，去街口给普通人弹', r:s => { s.add({fame:1,will:3,arts:2}); return '你在街口弹到天黑。有人放下了几枚铜币，也有人只是站着听。'; } },
      { t:'去，但弹自己想弹的', r:s => { s.add({arts:3,fame:-1,will:2}); if (s.chance(0.3)) { s.add({wealth:-2}); return '主人家听了一半就让人把帘子拉上了。钱只付了一半。'; } return '你弹完，厅里很安静。有人小声说：这人不太懂事。'; } }
    ]
  },

  /* ───────── 职业线：矿工的肺 ───────── */
  {
    id:'arc_miner_lung', w:6, once:true,
    cond:s => s.career==='矿工' && s.age>=30 && (s.country!=='乌萨斯' || s.place==='远北矿区'),
    text:s => '矿井的医官给你拍了片子。他说，你这肺，不能再下了。',
    choices:[
      { t:'继续下井，钱要紧', r:s => { s.add({wealth:3,vit:-5}); if (s.chance(0.3)) { s.expose(6); return '你又下了几年。第四年开春，你在井口咳出一口带黑丝的痰，看了一眼，没敢再看第二眼。'; } return '你继续下。咳得越来越厉害，但工钱一分没少。'; } },
      { t:'转地面工', r:s => { s.setCareer(['乌萨斯','维多利亚'].includes(s.country) ? '工人' : '工匠',0); s.add({vit:-1,know:2,wealth:-1}); return '你转到地面，修绞车、看轨道。钱少了，咳得也少了。'; } },
      { t:'离矿，去别处找活', r:s => { s.exile(); s.add({will:3,wealth:-2}); return '你离开了矿上。走出矿区那天，风把煤灰吹得漫天都是。'; } }
    ]
  }
  ,

  /* ───────── 兜底：总得找口饭吃 ───────── */
  {
    id:'no_career_fallback', careerEntry:true, w:8, once:true, pri:1,
    cond:s => s.age>=22 && (!s.career || s.career==='流民') && !s.has('retired'),
    text:s => '你已经不算年轻了，还没有一行是正经的。帮你的人托关系问了几处，回话都差不多：先干着，别挑了。',
    choices: s => {
      const pool = ((COUNTRIES[s.country] || {}).careers || ['工匠'])
        .filter(k => k !== '流民' && k !== '拾荒')
        .filter(k => canEnterCareer(s, k, { allowGlobal: !LOCAL_CAREERS[s.country] }).ok);
      const pick = pool;
      const c = pick[Math.floor(s.rng() * pick.length)] || '流民';
      const out = [];
      if (c === '学者') {
        out.push({ t: '去学院旁听', r: st => { st.setCareer('学者', 0); st.add({ will: 1, wealth: 1 }); return '你进了学院，坐在最后几排。讲义很难，但没有人赶你走。'; } });
        out.push({ t: '去旁听生', r: st => { st.setCareer('学生', 0); st.add({ know: 2, will: 1 }); return '你坐进了教室最后一排。点名的先生跳过了你，下课后有人把一张油印的纸塞进你手里。'; } });
      } else {
        out.push({ t: '去' + (CAREERS[c] ? CAREERS[c].stages[0] : c), r: st => { st.setCareer(c, 0); st.add({ will: 1, wealth: 1 }); return '你去了。' + jobEntryLine({ id: c, local: c, stat: (CAREERS[c] || {}).stat || 'will' }) + '第一天没出什么岔子，第二天也没有。'; } });
      }
      out.push({ t: '再等等，看有没有别的', r: st => { st.add({ will: 2, wealth: -1 }); return '你等了半年。托人问过的那些地方，都换了人。'; } });
      out.push({ t: '自己找活，不靠人介绍', r: st => { st.leaveToRefugee(); st.add({ fars: 2, will: 2 }); return '你开始自己找活。哪里有活就往哪里去，一天一结。'; } });
      return out;
    }
  }
  ,

  /* ───────── 体检单上的结晶 ───────── */
  {
    id:'infected_checkup', w:6, once:true,
    cond:s => s.infected && s.age>=16,
    text:s => '卫生所让你每季度来一次。这次医生看片子看了很久，说：比上次严重了一点。',
    choices:[
      { t:'按医嘱吃药', r:s => { s.cure(6); s.add({wealth:-2,will:2}); return '药很苦，你按时吃。但片子上的阴影没有再大。'; } },
      { t:'问还能撑多久', r:s => { s.add({know:2,will:-1}); return '医生没有给数字，只说看你怎么过。'; } },
      { t:'不治了，把钱留给家里', r:s => { s.add({wealth:2,will:-2}); return '你拿了药出门，转头就退了。那笔钱最后买了过冬的柴。'; } }
    ]
  },

  /* ───────── 转型：工人带班 ───────── */
  {
    id:'switch_foreman', careerEntry:true, w:5, once:true,
    cond:s => s.career==='工人' && s.age>=30,
    text:s => '车间要选一个带班的人。上头看中了你，工友们也在看你。',
    choices:[
      { t:'当，按上头的规矩来', r:s => { s.setCareer('工人',1); s.flag('foreman'); s.add({wealth:2,fame:1,will:-1}); return '你戴上了不一样的帽子。第一天，就有人在你面前把该说的咽了回去。'; } },
      { t:'当，但替工友说话', r:s => { s.setCareer('工人',1); s.flag('foreman'); s.add({fame:3,will:3,wealth:-1}); if (s.chance(0.3)) { s.add({wealth:-2}); return '你替他们争了一次停工，被扣了一个月奖金。工友们自己凑钱补给了你。'; } return '你定了一条规矩：出事先停手。上面不满意，但事故少了一半。'; } },
      { t:'不当，还是干活省心', r:s => { s.add({will:1,know:1}); return '你推了。第二天，位置给了别人，你照旧站在原来的工位上。'; } }
    ]
  }
  ,

  /* ───────── 罗德岛医疗队 ───────── */
  {
    id:'arc_medic_rhodes', w:5, once:true,
    cond:s => s.career==='医者' && s.age>=24 && !s.has('rhodes'),
    text:s => '一支医疗队路过这里。他们给感染者看病，不收钱，只登记名字。带队的问你，要不要跟他们一起走走看。',
    choices:[
      { t:'跟他们走', r:s => { s.flag('rhodes'); s.add({know:3,will:3,fame:2}); return '你跟着走了三个月。学到的比过去三年多，见到的也比过去三年多。'; } },
      { t:'不去，但留下帮忙几天', r:s => { s.add({know:2,fame:1,will:1}); return '你帮了五天。他们走的时候，留了一箱药和一本手抄的册子。'; } },
      { t:'问他们图什么', r:s => { s.add({know:2,will:1}); return '带队的人想了想，说：图有一天不用再登记名字。'; } }
    ]
  }
  ,

  /* ───────── 晋升：授衔 ───────── */
  {
    id:'promo_ceremony', w:7, once:true, pri:1,
    cond:s => s.career && s.careerTier>=1 && s.careerTier<3 && s.age>=20 && (s.careerTier+1)*6 <= s.year - s.careerSince && !careerIn(['流民','拾荒'])(s) && !careerChainActive(s),
    text:s => careerIn(['军人','骑士','卫士','藩士'])(s)
      ? '授衔的仪式很短。念到你的名字时，你出列，站定，接过那副新的肩章。台下的人鼓掌，也有人在看手表。'
      : '评级的单子贴在墙上。念到你的名字时，你走过去，在一栏空格里签了字，换了一张新的工牌。旁边的人低头看自己的手。',
    choices:[
      { t:'照规矩来', r:s => { if (s.promote(true)) { s.add({fame:2,will:1}); return careerIn(['军人','骑士','卫士','藩士'])(s) ? '你敬了礼。仪式结束后，旧肩章被收走，谁也没多看一眼。' : '你签了字。旧工牌被收走，新的那张压在桌上，还带着塑封的味道。'; } s.add({will:2}); return '你照规矩做了。后来名单改了，这次没轮到你。'; } },
      { t:'说两句，谢一下带你的人', r:s => { s.add({fame:1,will:2,know:1}); if (s.promote(true)) return '你说了三句话。带你的人站在后排，没抬头。'; s.add({fame:1}); return '你说了几句。台下有人点头，名单还是没动。'; } }
    ]
  },

  /* ───────── 晋升：考核 ───────── */
  {
    id:'promo_exam', w:6, once:true, pri:1,
    cond:s => s.career && s.careerTier>=1 && s.careerTier<3 && s.age>=22 && (s.careerTier+1)*6 <= s.year - s.careerSince && !careerIn(['流民','拾荒'])(s) && !careerChainActive(s),
    text:s => careerIn(['军人','骑士','卫士','藩士'])(s)
      ? '上头要考一次：理论、实操，还有一场面试。考过的人往前挪一格，考不过的回去再干一年。'
      : '厂里要评一次级：考工、看活，再加一场面试。评上去的换牌子，评不上去的明年再来。',
    choices:[
      { t:'认真准备', r:s => { s.add({know:2,will:1}); return s.promote(true) ? '你考过了。卷子后来被人翻出来，说你那道题答得比标准答案还细。' : '你没考过。差的不多，但也没人告诉你差在哪。'; } },
      { t:'托人打听考题', r:s => { s.add({wealth:-2,fame:1}); if (s.chance(0.55) && s.promote(true)) return '题目提前拿到了。你答得很顺，考官多看了你一眼。'; s.add({will:1}); return '钱花了，题没拿到。考场上你看见的题目和听说的一点都不一样。'; } }
    ]
  }
  ,

  /* ───────── 日常：面包房前排队 ───────── */
  {
    id:'daily_bread_queue', w:4, once:true, notTags:['farm'],
    cond:s => s.age>=8 && s.age<=70 && ['town','mobile'].includes(s.settlement || 'town'),
    text:s => s.country==='谢拉格'
      ? '粮店门口排了半条街。轮到你时，柜台上只剩最后一袋干粮，排在后面的人还没散。你前面那个人回头看了一眼，又转回去。'
      : '面包房前排了半条街。轮到你时，柜台上只剩最后一份，排在后面的人还没散。你前面那个人回头看了一眼，又转回去。',
    choices: s => [
      { t:'把手里那份分他一半', r:s => { s.add({ will:2, fame:1, vit:-1 }); return '他接过去，说了声谢谢，然后掰了一半又塞回给你。'; } },
      { t:'挤到前面去问还有没有', r:s => { s.add({ vit:1, will:1, fame:-1 }); if (s.chance(0.4)) return '伙计从底下摸出两个，塞给你，让你别声张。'; return '伙计说真没了，把窗板放下来。你站了一会儿才走。'; } },
      { t: s.country==='谢拉格' ? '转身去货栈门口' : '转身去别家', r:s => { s.add({ fars:1, wealth:-1 }); return s.country==='谢拉格' ? '你走了三条街，总算在货栈门口买到一袋更贵的。' : '你走了三条街，但总算在另一家买到更贵的。'; } }
    ]
  },

  /* ───────── 日常：走失的孩子 ───────── */
  {
    id:'daily_lost_child', w:3, once:true,
    cond:s => s.age>=12 && s.age<=70,
    text:s => '一个孩子在路口站着，不哭，也不动。你问他家在哪，他指了指西边，又说不是。',
    choices:[
      { t:'带他挨条街找', r:s => { s.add({ will:3, vit:-1, fame:1 }); return '找到第二条街，一个女人从门里冲出来，抱着他就打了两下屁股。'; } },
      { t:'带他沿路问人', r:s => { s.add({ know:1, fars:1 }); return '你带他沿路问了几个人。有人摇头，有人往西边指；最后是一个赶车的人认出了他。'; } },
      { t:'给他买个饼，先走开', r:s => { s.add({ wealth:-1, will:1 }); return '你走开十几步，回头看，他还站在原地啃饼。'; } }
    ]
  },

  /* ───────── 日常：发工钱 ───────── */
  {
    id:'daily_payday', w:4, once:false,
    cond:s => careerIn(['工人','工匠','矿工'])(s) && s.age>=16,
    text:s => '发工钱的时候，账房说这个月要扣「工具磨损」。扣下来的数，比一个月的饭钱还多。',
    choices:[
      { t:'当场问清楚', r:s => { s.add({ will:3, fame:1 }); if (s.chance(0.45)) { s.add({ wealth:3 }); return '账房翻了两页账，说算错了，把钱补给你。'; } s.add({ wealth:-1 }); return '账房把笔一放，说下个月再说。旁边的人拉了你一把。'; } },
      { t:'不吭声，领了就走', r:s => { s.add({ wealth:-2, will:-1 }); return '你把钱收进衣里。回家路上算了三遍，还是差好几个子儿。'; } },
      { t:'拉着几个人一起去找工头', r:s => { s.add({ will:2, fame:2, wealth:1 }); if (s.chance(0.4)) { s.add({ fame:-2 }); return '工头答应了，第二天名单上你的名字被圈了一下。'; } return '工头把磨损费免了，说是「下不为例」。'; } }
    ]
  },

  /* ───────── 日常：牙兽进村 ───────── */
  {
    id:'daily_stray_beast', w:3, once:false, notTags:['court','noble','industry'],
    cond:s => ['wild','town'].includes(s.settlement || 'wild') && s.age>=10,
    text:s => '一头牙兽在村边的垃圾堆里翻东西。它瘦得能看见肋骨，看见人也不跑，只是抬起头。',
    choices:[
      { t:'把它赶走', r:s => { s.add({ vit:1, will:1 }); return '你扔了块石头。它退了两步，又回来，最后还是走了。'; } },
      { t:'扔点吃的过去', r:s => { s.add({ wealth:-1, will:2 }); return s.country==='谢拉格' ? '它吃完，在门口趴了一夜。天亮时候它不见了，但你的门口多了一片被磨亮的牙兽骨。' : '它吃完，在门口趴了一夜。天亮时候它不见了，但你的门口多了一个精致的源石虫壳。'; } },
      { t:'叫上几个人一起处理', r:s => { s.add({ vit:2, fame:1, will:-1 }); return '你们把它围到墙角。有人动了手，你没看。'; } }
    ]
  },

  /* ───────── 维多利亚：换班 ───────── */
  {
    id:'daily_vic_shift', w:4, once:false,
    cond:s => s.country==='维多利亚' && careerIn(['工人','工匠'])(s) && s.age>=16,
    text:s => '工头问谁愿意接夜班。夜班多给三成，代价是白天睡不着。举手的只有两个，其中一个第二天没来。',
    choices:[
      { t:'接夜班', r:s => { s.add({ wealth:3, vit:-3, will:1 }); return '你接了。第三个星期开始，白天躺在床上，听见机器声就以为自己在车间。'; } },
      { t:'不接，按时下班', r:s => { s.add({ vit:1, will:1 }); return '你按时走了。第二天工头把夜班排给了别人。'; } },
      { t:'提议两个人轮着来', r:s => { s.add({ know:2, fame:2, will:1 }); if (s.chance(0.5)) return '工头想了想，同意了。后来这个办法被别的车间学去了。'; s.add({ fame:-1 }); return '工头说你多事。夜班还是排给了你。'; } }
    ]
  },

  /* ───────── 莱塔尼亚：琴房 ───────── */
  {
    id:'daily_lei_lesson', w:3, once:false,
    cond:s => s.country==='莱塔尼亚' && careerIn(['乐师','学者','学生','术师'])(s) && s.age>=14,
    text:s => '一个孩子趴在琴房窗外听了半个下午。他的手指在窗台上按着，像在按键。',
    choices:[
      { t:'开门让他进来', r:s => { s.add({ will:2, fame:2, wealth:-1 }); return '他弹得比你想的好。走的时候鞠了一躬，说下次还来。'; } },
      { t:'把窗关上', r:s => { s.add({ know:1, will:-1 }); return '你把窗关上，安静了。练到天黑，那段总觉得少了点什么。'; } },
      { t:'给他一张谱子', r:s => { s.add({ know:2, fame:1 }); return '他捧着谱子跑回家。第二天，那张纸被折得起了毛边。'; } }
    ]
  },

  /* ───────── 哥伦比亚：试药 ───────── */
  {
    id:'daily_col_trial', w:3, once:false,
    cond:s => s.country==='哥伦比亚' && s.age>=16 && !s.infected,
    text:s => '实验室在招「健康志愿者」。报酬是三个月的工钱，条件是一周内不能离开观察室。',
    choices:[
      { t:'报名', roles:['civilian','student','noble','infected','retired'], r:s => { s.add({ wealth:4, vit:-3 }); s.expose(4); return '你在观察室待了七天。出来时手背上多了个针眼，账上多了三个月的钱。'; } },
      { t:'打听一下之前的人', r:s => { s.add({ know:2, fars:2 }); if (s.chance(0.5)) { s.add({ vit:-1 }); return '你问到的两个人都不肯细说，其中一个说话时一直在抖腿。'; } s.add({ wealth:1 }); return '你打听下来，觉得还算靠谱，报了名。'; } },
      { t:'不接', r:s => { s.add({ will:1 }); return '你没去。那天晚上隔壁一直有动静，天没亮就有人去排队了。'; } }
    ]
  },

  /* ───────── 谢拉格：山路 ───────── */
  {
    id:'daily_she_road', w:3, once:false,
    cond:s => s.country==='谢拉格' && s.age>=14,
    text:s => '山口的路被雪压塌了一段。商队堵在下面，有人说绕路要多走三天，有人说干脆等雪化。',
    choices:[
      { t:'帮着清路', r:s => { s.add({ vit:-2, will:2, fame:1 }); return '你们挖了半天。雪下面是一整块滑下来的冻土，只能用镐一点点敲。'; } },
      { t:'带商队走小路', r:s => { s.add({ fars:3, know:1, wealth:2 }); return '你带他们从旧路绕。三天后到镇口，领队的多给了你一份钱。'; } },
      { t:'掉头回镇', r:s => { s.add({ wealth:-1, will:1 }); return '你回了镇子。等山口通了，已经是半个月以后。'; } }
    ]
  }
  ,

  /* ───────── 源石技艺：觉醒 ───────── */
  {
    id:'arts_work', w:4, once:false,
    cond:s => s.stats.arts>=70 && s.age>=16 && s.age<=60,
    text:s => '有人找上门，说矿上有个地方「不干净」，想请你去看一眼。价钱开得不低，只是没人愿意跟你一起下去。',
    choices:[
      { t:'下去看', r:s => { s.add({ wealth:4, arts:2, vit:-2 }); s.expose(5); if (s.risk(0.15)) { s.die('死在矿下，源石技艺反噬'); return '你把手伸进那片黑里，然后黑顺着你的手爬上来了。'; } return '你下去，把那一小团东西引到废巷里烧了。上来时腿在抖。'; } },
      { t:'只收一半的定钱，不干活', r:s => { s.add({ wealth:2, fame:-1 }); return '你收了钱，说这活干不了。对方骂了几句，没追。'; } },
      { t:'带个人一起下去', r:s => { s.add({ wealth:3, fame:1, vit:-1 }); s.expose(4); return '你带了个胆子大的。他全程没说话，上来后说你俩谁也不欠谁。'; } }
    ]
  }
  ,
  ...THRESHOLD_EVENTS
  ,

  /* ───────── 看见一个人死 ───────── */
  {
    id:'witness_death', w:5, once:true,
    cond:s => s.age>=14 && s.age<=70,
    text:s => '一辆运货的车翻了，压住了路边一个人。他还在动，声音不大。围着的人越来越多，没有人上前。',
    choices:[
      { t:'上去把人拉出来', r:s => { s.add({ will:-3, vit:-2, know:1 }); if (s.chance(0.5)) { s.add({ will:-2 }); return '你拉的时候，他的手抓着你的袖子。但等你好不容易把他拖出来，人已经不动了。'; } return '你把人拖出来，他喘了两口气，又被抬走了。你手上一股铁味。'; } },
      { t:'转身走开', r:s => { s.add({ will:-2, fars:1 }); return '你转身走开。走出半条街，才发现自己一直在听那点声音还在不在。'; } },
      { t:'去叫人来抬', r:s => { s.add({ will:-1, fame:1 }); return '你跑去找人。回来的时候，围的人更多了，地上只剩一滩黑色。'; } }
    ]
  }
  ,

  /* ───────── 发工钱那天 ───────── */
  {
    id:'payday_feast', w:5, once:false,
    cond:s => careerIn(['工人','矿工','农人','工匠','军人','商人'])(s) && s.age>=16 && s.age<=60,
    text:s => '发工钱的日子。钱不多，但今天可以自己说了算——是存着，还是吃顿好的。',
    choices:[
      { t:'吃顿好的', r:s => { s.add({ vit:3, will:1, wealth:-1 }); return '你去了街角那家店，点了一份带肉的。吃完走回去的路上，觉得腿脚轻了些。'; } },
      { t:'存起来', r:s => { s.add({ wealth:3, vit:-1 }); return '你把钱收进罐子里。晚饭还是老样子。'; } },
      { t:'寄回家里', r:s => { s.add({ fame:2, will:2, wealth:-1 }); return '你把钱寄回去。回信只有一行字：收到了，不乱花。'; } }
    ]
  },

  /* ───────── 换个大点的房子 ───────── */
  {
    id:'trader_house', w:5, once:true,
    cond:s => s.country==='乌萨斯' && s.career==='商人' && s.stats.wealth>=8,
    text:s => '账上终于有余钱了。管事的问：是要换个大点的宅子，还是把钱再投进铺子。',
    choices:[
      { t:'换宅子', r:s => { s.add({ vit:3, fame:2, wealth:-3 }); return '新宅子有院子，冬天能晒到太阳。你发现自己睡得比以前沉。'; } },
      { t:'再投铺子', r:s => { s.add({ wealth:4, vit:-1 }); return '你添了两间铺面。夜里算账算到很晚。'; } },
      { t:'搬去乡下，图个清静', r:s => { s.place='乡下'; s.add({ vit:4, will:2 }); return '你把铺子交给别人，自己在乡下买了块地。'; } , when:s => s.place!=='乡下' }
    ]
  }
  ,

  /* ───────── 身体垮了 ───────── */
  {
    id:'body_breakdown', w:5, once:false,
    cond:s => s.stats.vit<=32 && s.age>=16 && s.age<=65 && (s.career !== '内卫' || s.country === '乌萨斯'),
    text:s => {
      if (s.career === '内卫') return '这具身体开始出故障。先是持续的咳，后来是视野边缘发黑。值房的医官只问了一句：还能不能用。';
      const who = perspectiveOf(s.career) === 'combat' ? '同伴'
        : perspectiveOf(s.career) === 'labor' ? '工友'
        : perspectiveOf(s.career) === 'trade' ? '同行'
        : s.career ? '熟人' : '邻居';
      return '你开始咳，先是早上，后来一整天。干重活的时候眼前会黑一下。' + who + '说：去看看，别拖着。';
    },
    choices:[
      { t:'去看大夫，抓药', r:s => { s.add({ wealth:-2, vit:4, know:1 }); return '大夫听了一会儿，说：肺里有声音。给你抓了药，让你少干重活。'; } },
      { t:'歇半个月', r:s => { s.add({ wealth:-3, vit:5, will:1 }); return '你歇了半个月。钱少了，人能喘上气了。'; } },
      { t:'硬撑', r:s => { s.add({ vit:-3, wealth:1, will:2 }); return '你继续干。晚上咳得更厉害，你把声音压在枕头里。'; } }
    ]
  }
  ,

  /* ───────── 职业日常：战斗类 ───────── */
  {
    id:'career_drill', w:6, once:false,
    cond:s => s.career && perspectiveOf(s.career) === 'combat' && s.age>=16 && s.age<=55,
    text:s => '队里加练。天没亮就集合，跑完再两人对练，练完还有人要求把动作拆开重来一遍。',
    choices:[
      { t:'跟着练到底', r:s => { s.add({ vit:3, will:2, fame:1 }); return '你练到最后。第二天起床时，浑身都疼。'; } },
      { t:'应付完就走', r:s => { s.add({ vit:1, fars:1, will:-1 }); return '你应付完就走了。教的人看了你一眼，没说什么。'; } },
      { t:'去带新来的', r:s => { s.add({ fame:2, will:2, vit:-1 }); return '你去带新兵。他们比你当年听话。'; } }
    ]
  },

  /* ───────── 职业日常：体力类 ───────── */
  {
    id:'career_shift', w:6, once:false,
    cond:s => s.career && perspectiveOf(s.career) === 'labor' && s.age>=16 && s.age<=58,
    text:s => '班里有人请假，位置空着。工头问：你顶不顶。顶了就多一份工钱，也少一夜觉。',
    choices:[
      { t:'顶这一班', r:s => { s.add({ wealth:2, vit:-2, will:1 }); return '你顶了。交班的时候，天已经亮了。'; } },
      { t:'不顶，回家睡', r:s => { s.add({ vit:2, wealth:-1 }); return '你没顶。回去睡了整整一天。'; } },
      { t:'顶半班，剩下叫人', r:s => { s.add({ fars:2, wealth:1 }); return '你顶了半班，又拉了个人来。工头没说什么。'; } }
    ]
  },

  /* ───────── 职业日常：行商类 ───────── */
  {
    id:'career_deal', w:6, once:false,
    cond:s => s.career && perspectiveOf(s.career) === 'trade' && s.age>=16 && s.age<=60,
    text:s => '有人上门谈生意：一批货，价钱压得很低，来路不太干净。他等着你点头。',
    choices:[
      { t:'接下来', r:s => { s.add({ wealth:4, fame:-1, will:-1 }); if (s.chance(0.2)) { s.add({ wealth:-3, fame:-2 }); return '货被扣了。你赔了钱，还挨了一顿问。'; } return '你接了。货转手很快，钱也来得快。'; } },
      { t:'压价，只接一半', r:s => { s.add({ wealth:2, know:1 }); return '你只接了一半，价钱还压了一成。对方笑着骂了一句。'; } },
      { t:'不接', r:s => { s.add({ fame:1, will:1 }); return '你没接。他走了，走之前说：你会后悔的。'; } }
    ]
  },

  /* ───────── 职业日常：文职类 ───────── */
  {
    id:'career_study', w:6, once:true,
    cond:s => s.career && perspectiveOf(s.career) === 'mind' && s.age>=16 && s.age<=60,
    text:s => '手头这份东西看不完。灯油还剩小半瓶，天亮之前，你要么看完，要么放下。',
    choices:[
      { t:'通宵看完', r:s => { s.add({ know:3, vit:-2, will:2 }); return '你看完了。天亮的时候，眼睛发花，但心里清楚。'; } },
      { t:'去问懂的人', r:s => { s.add({ know:2, fame:1 }); return '你去找人问。对方讲了两句，比你自己啃一夜管用。'; } },
      { t:'放下，睡觉', r:s => { s.add({ vit:1, will:-1 }); return '你放下了。第二天再看，还是那些字。'; } }
    ]
  },

  /* ───────── 职业日常：边缘类 ───────── */
  {
    id:'career_hustle', w:6, once:false,
    cond:s => s.career && perspectiveOf(s.career) === 'margin' && s.age>=14 && s.age<=55 && s.stats.wealth <= 3 && !s.has('retired'),
    text:s => '今天的钱还没着落。街上有活，也有坑；有人愿意带你一把，也要分你一半。',
    choices:[
      { t:'跟着干一天', r:s => { s.add({ wealth:2, vit:-1, fars:1 }); if (s.chance(0.15)) { s.add({ vit:-3, wealth:-1 }); return '活干完了，钱被抽走大半。你还挨了一下。'; } return '你干了一天，分到一点钱。够明天。'; } },
      { t:'自己去捡能卖的', r:s => { s.add({ wealth:1, fars:2, vit:-1 }); return '你翻了一天，捡到几样能卖的。'; } },
      { t:'去帮人跑腿', r:s => { s.add({ fame:2, know:1 }); return '你替人跑了几趟腿。钱不多，但认识了人。'; } }
    ]
  },

  /* ───────── 调令：工作变动就该跟着走 ───────── */
  {
    id:'career_transfer', w:5, once:false,
    cond:s => s.career && careerIn(['军人','文官','工人','矿工'])(s) && s.age>=18 && s.age<=52 && inYears(1085, 1103)(s),
    text:s => s.country==='谢拉格'
      ? '管事的把你叫去：山口那边缺人，让你去顶一阵。没有文书，也没有章，只有一句「家里安排的」。家里的事、手上的活，都得放下。'
      : '调令下来了：调你去别处。文书上写的是「工作需要」，落款盖着章。家里的事、手上的活，都得放下。',
    choices: s => [
      { t: s.country==='谢拉格' ? '收拾东西去顶这一阵' : '服从调令', r:s => {
          const rawList = migrationPlacesAt(s.country, s.year).filter(p => p !== s.place);
          const careerList = careerPlaces(s.country, s.career);
          const legal = careerList.length
            ? rawList.filter(p => careerList.some(c => p === c || p.startsWith(c + '·')))
            : [];
          const list = legal.length ? legal : rawList;
          const to = list[Math.floor(s.rng() * list.length)] || s.place;
          if (s.country !== '谢拉格') s.district = '';
          s.place = to;
          s.lastMoveYear = s.year;
          s.settlement = settlementForPlace(s.country, to);
          s.flag('transferred');
          if (s.career === '军人' && to === '圣骏堡') s.flag('guard');
          s.add({ wealth:1, will:2, fars:1 });
          return '你收拾了东西，去了' + to + '。到了才发现，这边的事和那边差不多。';
        } },
      { t:'找人说说，留下', r:s => { s.add({ wealth:-2, fame:1, will:-1 }); return s.country==='谢拉格' ? '你去找管事的说了几句，递了点东西。山口那边换了人，你留下了。' : '你去说了几句好话，递了点东西。调令撤了。'; } },
      { t:'不去了，辞掉这份差事', r:s => { const wasMilitary = s.career === '军人'; const wasClerk = s.career === '文官'; s.leaveToRefugee(); s.add({ will:2, wealth:-2 }); return wasMilitary ? '你把差事辞了。走出营门的时候，觉得轻，也空。' : wasClerk ? '你把差事辞了。走出衙门的时候，觉得轻，也空。' : '你把差事辞了。走出工棚的时候，觉得轻，也空。'; } }
    ]
  }
  ,

  /* ───────── 驻京调令：军人被调去圣骏堡 ───────── */
  {
    id:'career_guard_transfer', w:6, once:true, pri:2,
    cond:s => s.country==='乌萨斯' && s.career==='军人' && s.place!=='圣骏堡' && inYears(1098, 1102)(s) && s.age>=20,
    text:s => '调令下来了：抽调一批人进京驻防。文书上写的是「近卫军序列补员」，落款盖着章。去的人不多，回来的更少。',
    choices:[
      { t:'去圣骏堡', when:s => s.place!=='圣骏堡', r:s => { s.place='圣骏堡'; s.flag('guard'); s.add({will:3,fame:2,wealth:1}); return '你进了京。城比你想的干净，也比你想的冷。'; } },
      { t:'托人换成别处', r:s => { s.add({wealth:-2,fars:2}); return '你托了人，调令换成了别处。送信的人说：这算你欠我一个人情。'; } },
      { t:'退伍', r:s => { s.leaveCareer(); s.add({will:1,wealth:-1}); return '你不去了。军装脱下来的时候，比穿上时轻。'; } }
    ]
  }
  ,

  /* ───────── 标签 · 商队 ───────── */
  {
    id:'tag_trade_caravan', w:6, once:false, cityTags:['trade'],
    cond:s => ['乌萨斯','维多利亚'].includes(s.country) && s.age>=13 && s.age<=64,
    text:s => '一支商队在城里歇脚，缺人卸货。管事的人在街口喊：干一天，日结，管一顿饭。',
    choices:[
      { t:'去扛货', r:s => { s.add({wealth:2,vit:-1}); return '你扛了一天。晚上结钱的时候，手心磨破了。'; } },
      { t:'帮着记数', r:s => { s.add({know:2,wealth:1}); return '你记数。管事的人看你写得快，多给了一点。'; } },
      { t:'不去', r:s => { s.add({will:1}); return '你没去。商队第二天一早就走了，门口只剩下几道车辙。'; } }
    ]
  },

  /* ───────── 标签 · 工厂 ───────── */
  {
    id:'tag_industry_shift', w:6, once:false, cityTags:['industry'],
    cond:s => ['乌萨斯','维多利亚'].includes(s.country) && s.age>=14 && s.age<=60,
    text:s => '厂里赶工，临时招人。工头说：不用你会什么，跟着搬就行，别碰机器。',
    choices:[
      { t:'跟着搬', r:s => { s.add({wealth:2,vit:1}); s.expose(4); return '你搬了一夜。机器一直在响。'; } },
      { t:'多问一句这活干什么', r:s => { s.add({know:2,fars:1}); return '工头说：不该问的别问。你还是看了两眼。'; } },
      { t:'走开', r:s => { s.add({fars:1}); return '你没进厂。门里传出一声闷响，接着是工头的骂声；你继续往前走。'; } }
    ]
  },

  /* ───────── 标签 · 宫廷 ───────── */
  {
    id:'tag_court_case', w:6, once:false, cityTags:['court'],
    cond:s => ['乌萨斯','维多利亚'].includes(s.country) && s.age>=16,
    text:s => '今天开庭，门口围了人。说是审一个把名单交出去的人，也审一个不肯交的人。',
    choices:[
      { t:'挤进去听', r:s => { s.add({know:2,fars:1}); return '你听了一上午。判词很长，你只记住一句：依法。'; } },
      { t:'把听到的传给外面的人', r:s => { s.add({fame:2,fars:1}); if (s.chance(0.2)) { s.add({fame:-2}); return '你传得太快，被门口的人盯上了。'; } return '你把里面的话一句句传出去。外面的人越围越多。'; } },
      { t:'走开', r:s => { s.add({will:1}); return '你没留下。审到天黑才散，门口的人还在等消息。'; } }
    ]
  },

  /* ───────── 标签 · 军镇 ───────── */
  {
    id:'tag_military_levy', w:6, once:false, cityTags:['military'],
    cond:s => ['乌萨斯','维多利亚'].includes(s.country) && s.age>=16 && s.age<=50 && !careerIn(['军人','内卫'])(s) && (!s.career || s.careerTier <= 1),
    text:s => '城防要征用民居放东西，也顺便招几天短工。带队的人说：不白干，给钱。',
    choices:[
      { t:'去干几天', r:s => { s.add({wealth:2,vit:1,will:1}); return '你搬了三天箱子。箱子很沉，没人告诉你里面是什么。'; } },
      { t:'去问要征多久', r:s => { s.add({know:2,fars:1}); return '回答是：看情况。你把这个回答记住了。'; } },
      { t:'把自家门堵上', r:s => { s.add({will:2,fame:-1}); return '你把门堵了。他们没再来。'; } }
    ]
  },

  /* ───────── 标签 · 农庄 ───────── */
  {
    id:'tag_farm_harvest', w:6, once:false, cityTags:['farm'], settlement:['town','wild'],
    cond:s => ['乌萨斯','维多利亚'].includes(s.country) && s.age>=12,
    text:s => '到了收庄稼的时候，人手不够。地头上有人喊：来帮忙的，管饭，按天算钱。',
    choices:[
      { t:'下地', r:s => { s.add({vit:2,wealth:1}); return '你干到天黑。腰直不起来，但饭是热的。'; } },
      { t:'帮着看秤', r:s => { s.add({know:1,wealth:1,fars:1}); return '你看秤。有人想让你少报两斤，你没答应。'; } },
      { t:'不去', r:s => { s.add({will:1}); return '你没去。到傍晚，地头上还有人弯腰；割不完的麦子立在风里。'; } }
    ]
  }
  ,

  /* ───────── 标签 · 贵族宅邸 ───────── */
  {
    id:'tag_noble_salon', w:6, once:false, cityTags:['noble'],
    cond:s => ['乌萨斯','维多利亚'].includes(s.country) && s.age>=14,
    text:s => '宅邸今晚办沙龙，缺端盘子的、也缺站门口的。管事的人说：别乱看，别乱说话，工钱照给。',
    choices:[
      { t:'去端盘子', r:s => { s.add({wealth:2,fame:1,know:1}); return '你端了一晚上。听见的比看见的多——有人提了三个名字，语气都不太好。'; } },
      { t:'站门口听', r:s => { s.add({fars:2,know:1}); return '你站在门口。进来的人互相打量，出门的人互相点头。'; } },
      { t:'不去', r:s => { s.add({will:1}); return '你没去。半夜路过那条街，宅邸门口的车还没散，车夫靠在车辕上打盹。'; } }
    ]
  },

  /* ───────── 标签 · 提亲 ───────── */
  {
    id:'tag_noble_match', w:5, once:false, cityTags:['noble'],
    cond:s => ['乌萨斯','维多利亚'].includes(s.country) && s.age>=18 && s.age<=40,
    text:s => '有人在替两家说亲，说得热闹。媒人路过你身边，上下打量了一眼，问：你家里是做什么的。',
    choices:[
      { t:'照实说', r:s => { s.add({know:1,will:1}); return '你说完，她点点头，走了。第二天有人来打听你的名字。'; } },
      { t:'含糊过去', r:s => { s.add({fars:2,fame:1}); return '你说得含糊。她笑了一下，说：你倒会说话。'; } },
      { t:'走开', r:s => { s.add({will:1,fars:1}); return '你走开了。后面的话你没听见。'; } }
    ]
  },
  /* ───────── 毕业衔接：学生/学者走向社会 ───────── */
  {
    id:'scholar_graduation', careerEntry:true, w:8, once:true, pri:3,
    cond:s => s.country!=='谢拉格' && (s.career==='学者' || (s.career==='学生' && s.year - (s.careerSince || s.year) >= 3)) && s.age>=18 && s.age<=28,
    text:s => s.career === '学生'
      ? '结业的日子到了。学院没有办典礼，只把一张纸和一枚旧徽章放在桌上。窗外的街上，招工的、招兵的、招学徒的都支着摊子。'
      : '你在学院待了几年，论文、助教、旧书堆到天花板。现在轮到你决定：留下，还是出去。',
    choices:[
      { t:'留校，继续读书', r:s => { if (s.career !== '学者') { s.leaveCareer(); s.setCareer('学者',0); } s.add({know:3,fame:1,will:2}); return '你留下了。工资不高，书架够高；你知道每一层放的是什么。'; } },
      { t:'去商行做事', r:s => { s.leaveCareer(); s.setCareer('商人',0); s.add({wealth:3,know:2}); return '你去了商行。第一个月算错了两笔账，第三个月开始替别人看账。'; } },
      { t:'进官署', r:s => { s.leaveCareer(); s.setCareer('文官',0); s.add({know:2,fame:2,will:1}); return '你进了官署。公文比论文厚，改起来也比论文慢。'; } },
      { t:'离开学院，自己找路', r:s => { s.leaveToRefugee(); s.add({fars:3,will:2}); return '你把书卖了，换了一张车票。学院的门在身后合上，没有声音。'; } }
    ]
  },
  
/* ───────── 自动播报：不幸（无选项，直接大减） ───────── */
  {
    id:'bad_work_accident', w:1, once:true,
    choices:[],
    cond:s => s.age>=16 && s.age<=58 && !!s.career,
    text:s => {
      if (careerIn(['军人','佣兵'])(s)) return '训练结束往回走，脚下的踏板断了。你从坡上滚下去，带队的还扣了你三天的补给。（体魄 -8，财富 -3，意志 -2）';
      if (careerIn(['商人','文官','议员'])(s)) return '你去仓库验货，木梯断了一级。你摔在货箱角上，右肩先着地；货没坏，这趟生意的钱也垫进去了。（体魄 -8，财富 -3，意志 -2）';
      if (careerIn(['学者','学生'])(s)) return '你在档案馆搬一箱旧卷宗，梯子滑了。卷宗散了一地，你的胳膊也抬不起来了。（体魄 -8，财富 -3，意志 -2）';
      if (careerIn(['农人','牧民','渔民'])(s)) return '田埂塌了一角，你连人带工具摔进沟里。这个月的活，得花钱请人补。（体魄 -8，财富 -3，意志 -2）';
      if (careerIn(['矿工','工人','工匠'])(s)) return '活干到一半，脚下的架子断了。你被抬到门口，账上还记了三天旷工。（体魄 -8，财富 -3，意志 -2）';
      return '你从高处摔了下来。没有谁推你，也没有谁来得及拉住你。（体魄 -8，财富 -3，意志 -2）';
    },
    auto:s => { s.add({vit:-8,wealth:-3,will:-2}); }
  },
  {
    id:'bad_rent', w:1, once:true,
    choices:[],
    cond:s => s.age>=18 && s.estate!=='贵族' && atPlace(['圣骏堡','切尔诺伯格','伦蒂尼姆','卡拉顿','港口城','小丘郡','新城','泽尔格勒'])(s),
    text:s => '房东把门锁换了。你的东西被堆在楼道里，半个月的工钱抵了「违约金」。（财富 -5，意志 -2，体魄 -1）',
    auto:s => { s.add({wealth:-5,will:-2,vit:-1}); }
  },
  {
    id:'bad_debt', w:1, once:true,
    choices:[],
    cond:s => s.age>=18 && s.estate!=='贵族',
    text:s => '旧借条被翻了出来。来的人不吵，只把家里能搬的东西列了一张单子。（财富 -6，意志 -2，声望 -1）',
    auto:s => { s.add({wealth:-6,will:-2,fame:-1}); }
  },
  {
    id:'bad_theft', w:1, once:true,
    choices:[],
    cond:s => s.age>=16 && atPlace(['圣骏堡','切尔诺伯格','伦蒂尼姆','卡拉顿','港口城','小丘郡','新城'])(s),
    text:s => '你回到住处，锁被撬了，床板底下的盒子空了。追出去的时候，巷子两头都没有人。（财富 -5，体魄 -2，意志 -1）',
    auto:s => { s.add({wealth:-5,vit:-2,will:-1}); }
  },

  /* ───────── 自动播报：罕见好运（无选项，直接大加） ───────── */
  {
    id:'good_inheritance', w:1, once:true,
    choices:[],
    cond:s => s.age>=18 && s.estate!=='贵族',
    text:s => '一个多年没来往的远亲死了，留下一间旧铺子和一笔现钱。没有人跟你争。（财富 +8，声望 +2）',
    auto:s => { s.add({wealth:8,fame:2}); }
  },
  {
    id:'good_contract', w:1, once:true,
    choices:[],
    cond:s => s.age>=18 && careerIn(['商人','工人','工匠','文官','学者'])(s),
    text:s => {
      if (s.career === '学者') return '一笔拖了很久的研究经费忽然批了下来。不多，但够你把那套书买齐。（财富 +6，学识 +2）';
      if (s.career === '商人') return '一个老主顾把整年的单子交给了你，预付了一半。你第一次觉得，账本也可以这么轻。（财富 +6，学识 +2）';
      if (s.career === '文官') return '一份拖了很久的公文终于批了下来，附带一笔可以报销的经费。你把账目重新抄了一遍，心里踏实了些。（财富 +6，学识 +2）';
      return '一份长期订单落到了你手上，预付的定金够撑过这个冬天。你第一次觉得，手艺人也能有安稳日子。（财富 +6，学识 +2）';
    },
    auto:s => { s.add({wealth:6,know:2}); }
  },
  {
    id:'good_harvest', w:1, once:true,
    choices:[],
    cond:s => s.age>=16 && careerIn(['农人','牧民','渔民'])(s) && s.country==='乌萨斯',
    text:s => '今年风调雨顺，收成比往年多了三成。粮价也正好，你没有压价就卖出去了。（财富 +5，体魄 +2）',
    auto:s => { s.add({wealth:5,vit:2}); }
  },
  {
    id:'good_mentor', w:1, once:true,
    choices:[],
    cond:s => s.age>=16 && s.stats.know>=45,
    text:s => '一位老先生看了你写的东西，愿意把自己的旧书和笔记留给你。他没有别的要求。（学识 +4，声望 +3）',
    auto:s => { s.add({know:4,fame:3}); }
  },

/* ───────── 学者：看了不该看的东西 ───────── */
  {
    id:'scholar_forbidden', w:6, once:true, pri:2,
    cond:s => (s.country==='乌萨斯' || s.country==='维多利亚') && inYears(1094, 1103)(s) && s.age>=20 && s.career==='学者',
    text:s => '你在一份不该看到的档案里，看见了一个名字。那名字属于一个三年前被宣布「自愿退学」的人，后面还附着一串没有编号的实验记录。',
    choices:[
      { t:'把档案交上去', r:s => { s.flag('forbidden_turned_in'); s.add({know:1,will:1,wealth:1}); if (s.risk(0.25)) { s.die('被秘密处理'); return '你交了上去。几天后，有人来问你为什么看过那一页。'; } return '你交了上去。档案被收走，你的名字被记在「配合调查」一栏。'; } },
      { t:'把那一页烧掉', r:s => { s.flag('forbidden_burned'); s.add({fars:2,will:2}); if (s.risk(0.35)) { s.die('在实验室里出了事故'); return '火刚点着，通风口就响了。最后他们说是实验事故。'; } return '你烧了那一页。灰落进水池，没有人问。'; } },
      { t:'继续查下去', r:s => { s.flag('forbidden_seeking'); s.add({know:4,fars:3,will:2}); if (s.risk(0.45)) { s.die('被秘密处理'); return '你查到了第四个人。第五个人的名字还没写完，门就开了。'; } return '你查到了第四个人。第五个名字，你一直没敢写下来。'; } },
      { t:'装作没看见', r:s => { s.add({will:2,know:1}); return '你把档案放回原处，手上的粉笔灰擦了三次。'; } }
    ]
  },

  /* ───────── 退休后的终局：住哪 / 留下什么 / 最后想做的一件事 ───────── */
  {
    id:'retire_morning', w:7, once:true, pri:3,
    cond:s => s.has('retired') && s.age>=45,
    text:s => '不用上工的日子，你醒得比从前更早。屋里很静，静得能听见外面扫街的声音。你开始想：剩下的日子怎么过。',
    choices:[
      { t:'搬去乡下，种点东西', r:s => { s.place='乡下'; s.settlement=settlementForPlace(s.country,'乡下'); s.flag('retire_country'); s.add({vit:2,will:2,wealth:-2}); return '你在乡下租了一小块地。第一年种得不好，第二年就知道了。'; } },
      { t:'留在城里，找点零活', r:s => { s.flag('retire_city'); s.add({know:2,fars:2,wealth:1}); return '你留在城里，替人跑腿、修东西，偶尔帮人看一页账。钱不多，但每天有人跟你说话。'; } },
      { t:'去找老朋友', r:s => { s.flag('retire_friend'); s.add({will:3,fame:1}); return '你去找了几个老朋友。有的人还在，有的人只留下一个地址。'; } }
    ]
  },
  {
    id:'retire_legacy', w:6, once:true, pri:2,
    cond:s => s.has('retired') && s.age>=48,
    text:s => '有人来问你：你手上的东西，以后打算怎么办。铺子、账本、手艺，或者只是几句做人的道理。',
    choices:[
      { t:'把手艺教给年轻人', r:s => { s.flag('legacy_taught'); s.add({fame:3,will:2}); return '你带了两个年轻人。他们学得慢，但学会了就不会忘。'; } },
      { t:'把东西交给信得过的人', r:s => { s.flag('legacy_given'); s.add({wealth:-2,fame:2,will:1}); return '你把手上剩下的东西交了出去。交出去那天，你在门口站了很久。'; } },
      { t:'写下来，留给后来的人', r:s => { s.flag('legacy_written'); s.add({know:4,fame:1}); return '你写了很多页。字不漂亮，但每一页都是真的。'; } },
      { t:'什么也不留', r:s => { s.flag('legacy_none'); s.add({will:2,fars:2}); return '你把东西处理干净。你不欠谁，也不想让谁欠你。'; } }
    ]
  },
  {
    id:'retire_last', w:5, once:true, pri:2,
    cond:s => s.has('retired') && s.age>=55,
    text:s => '你开始想最后一件事。不是非做不可，只是如果现在不做，以后大概也不会做了。',
    choices:[
      { t:'回出生地看看', r:s => { const home=s.district||'乡下'; s.migrateTo(s.birthCountry, home, settlementForPlace(s.birthCountry, home), '回出生地'); s.flag('last_home'); s.add({will:3,fars:2}); return '你回了出生地。房子比记忆里小，路也比记忆里短。'; } },
      { t:'去找一个多年没见的人', r:s => { s.flag('last_person'); s.add({fame:1,will:2}); return '你去找了那个人。他到门口的时候，你先认出了他的脚步声。'; } },
      { t:'把手上的事做完', r:s => { s.flag('last_work'); s.add({know:2,will:2}); return '你把那件事做完了。没有人要求，你只是不想让它半途而废。'; } },
      { t:'留在原地，等日子过去', r:s => { s.flag('last_stay'); s.add({will:1,fars:1}); return '你留在了原地。日子一天天过去，没有哪一天特别重要。'; } }
    ]
  }

  ,
  /* ───────── 远方大事：别国玩家也能行动 ───────── */
  {
    id:'far_victoria_war', w:7, once:true, pri:2,
    cond:s => s.country!=='维多利亚' && inYears(1097, 1098)(s) && s.age>=16,
    text:s => '维多利亚的仗打到了第二年。商路断了，粮价跟着往上走；有人从那边逃过来，带着一两个没讲完的故事。你这里离战场很远，但消息一天比一天近。',
    choices:[
      { t:'去打听消息，囤点货', r:s => { s.add({know:2,fars:2,wealth:-2}); return '你囤了些粮和药。等到价格涨了，你没有全卖，留了一部分给熟人。'; } },
      { t:'帮逃过来的人', r:s => { s.add({fame:3,will:2,wealth:-2}); return '你给几家人腾了地方。他们说了很多遍谢谢，也说了很多遍那边的事。'; } },
      { t:'把门关上，等消息', r:s => { s.add({will:2,wealth:1}); return '你把门关上。仗离你很远，日子照旧，只是粮价贵了一点。'; } }
    ]
  },
  {
    id:'far_ursus_coup', w:7, once:true, pri:2,
    cond:s => s.country!=='乌萨斯' && s.year===1102 && s.age>=16 && !careerIn(['军人','内卫'])(s),
    text:s => '乌萨斯那边换了天。旧皇帝没了，新政府忙着清算旧账；边境上多了哨卡，也多了回不去的人。你这里能听见一些传闻，每个版本都不一样。',
    choices:[
      { t:'去边境看看，能不能做点生意', r:s => { s.add({fars:2,wealth:2,know:1}); if (s.risk(0.2)) { s.add({wealth:-3,vit:-3}); return '你去了边境。哨卡比想的严，货被扣了一半。'; } return '你跑了一趟。钱赚得不多，但知道了以后该避开哪条路。'; } },
      { t:'收留几个逃过来的人', r:s => { s.add({fame:3,will:2,wealth:-2}); return '你收留了几个人。他们不太说自己的事，只在吃饭的时候说谢谢。'; } },
      { t:'不掺和，照常过日子', r:s => { s.add({will:2,know:1}); return '你没动。乌萨斯的事在报纸上换了几个说法，你的日子还是那些日子。'; } }
    ]
  }


  ,{
    id: 'child_illness_after', w: 8, once: true, pri: 2,
    cond: s => s.has('child_illness') && s.age >= 6 && s.age <= 9 && ['乌萨斯','维多利亚','谢拉格'].includes(s.country),
    text: s => '你到了能下地跑的年纪。家里偶尔还提起你小时候那场病：有人说是一个游方医救的，有人说是你自己熬过来的。',
    choices: [
      { t: '去找那个游方医', r: s => { s.add({know:2,fars:1}); return '你打听到一点消息。那人早走了，只留下一张写满草药的纸。'; } },
      { t: '把这件事记在心里', r: s => { s.add({will:2,know:1}); return '你记住了家里那几夜的灯。以后生病，你不再那么怕。'; } },
      { t: '不再提它', r: s => { s.add({will:1}); return '你没有再问。病好了，日子接着过。'; } }
    ]
  }
];
