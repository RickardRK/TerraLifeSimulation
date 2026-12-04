import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../cond";
import { URSUS_DISTRICTS, placesAt } from "../../../misc";
import { ARMIES } from "../../../armies";

/* 乌萨斯事件：整合运动（招募、进维多利亚、回乌萨斯、切城、1102）（17 个事件） */
export const URSUS_EVENTS_REUNION: EventDef[] = [
{
      id:'reunion_join', w:8, once:true,
      cond:s => s.country==='乌萨斯' && s.infected && inYears(1096, 1099)(s) && s.age>=14 && !s.has('reunion') && !careerIn(['整合运动','游击队员','图林追随者'])(s),
      text:s => '营地外来了几个人，袖子上缝着橙色的布条。他们说，感染者不该这样活着，问你要不要一起走。',
      choices:[
        { t:'跟他们走', r:s => { s.setCareer('整合运动',0); s.flag('reunion'); s.place = (s.year >= 1096 ? '切尔诺伯格' : '乡下'); s.add({fame:4,will:3,wealth:-1}); if (s.chance(0.25)) { s.add({vit:-6}); return '你跟着走了。第一场冲突里你丢了半只耳朵，也第一次觉得自己不是一个人。'; } return '你跟着走了。队伍里什么人都有，很多人连名字都不说。'; } },
        { t:'留下来，家里还有人', r:s => { s.add({will:3,fame:-1}); return '你没走。他们也没多劝，只是留了一小袋药。'; } },
        { t:'去纠察那儿说一声', r:s => { s.add({wealth:2,fame:-5,will:-2}); s.flag('informer'); return '你说了。那几个人第二天就没再出现。赏钱不多，够吃两个月。'; } }
      ]
    },

    {
      id:'reunion_recruit', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.infected && s.age>=14 && inYears(1094, 1096)(s) && !s.has('reunion') && !careerIn(['整合运动','游击队员','图林追随者'])(s),
      text:s => s.place === '切尔诺伯格'
        ? '巷子里有人递给你一张纸，上面画着一个橙色的袖标。他说：他们要把我们清出去，你打算怎么办。'
        : '有人在你门口放了一张纸，上面画着一个橙色的袖标。下面写着一行字：感染者也有活路。',
      choices:[
        { t:'去', r:s => { s.setCareer('整合运动',0); s.flag('reunion'); s.place = (s.year >= 1096 ? '切尔诺伯格' : '乡下'); s.add({will:4,fame:2,wealth:-1}); return '你去了。领到的第一件东西是一个橙色袖标，第二件是一把刀。'; } },
        { t:'不去，但把纸收着', r:s => { s.add({know:2,will:1}); s.flag('reunion_symp'); return '你把纸叠好，塞进墙缝。那张纸后来一直没扔。'; } },
        { t:'把纸交给纠察', r:s => { s.add({wealth:1,fame:-3}); s.flag('informer'); return '纠察收下纸，问了几个名字。你说了两个，第三个咽了回去。'; } }
      ]
    },

    {
      id: 'reunion_selfhelp', w: 9, once: true, pri: 1,
      cond: s => s.country === '乌萨斯' && s.infected && inYears(1093, 1094)(s) && s.age >= 14 && !s.has('reunion'),
      text: s => '起初不是什么组织。几个感染者凑钱租了间屋子，轮流买药、互相看着别死。门上没挂牌，来的人先问一句：你也是？',
      choices: [
        { t: '留下来帮忙', r: s => { s.flag('reunion'); s.setCareer('整合运动', 0); s.place = (s.year >= 1096 ? '切尔诺伯格' : '乡下'); s.add({ will: 3, fame: 2, wealth: -1 }); return '你留下了。药不够分，就先给咳得最厉害的那个。冬天过去时，屋里少了两张床。'; } },
        { t: '只送药，不入伙', r: s => { s.add({ know: 2, will: 2, wealth: -1 }); return '你把药送到门口就走。后来有人来找你，说屋里的人都被带走了。'; } },
        { t: '不沾这些事', r: s => { s.add({ fars: 2, will: 1 }); return '你退了出来。那间屋子的灯还亮过一阵子，再后来就黑了。'; } }
      ]
    },

    {
      id: 'reunion_camp', w: 9, once: true, pri: 1,
      cond: s => s.has('reunion') && s.career === '整合运动' && inYears(1094, 1096)(s) && s.age >= 14,
      text: s => '营地扎在废矿的背风处。来的人越来越多，有矿工、有学生、有从收治区跑出来的。白天练队形、修弩，晚上有人念名单——念的是这几个月死掉的人。',
      choices: [
        { t: '跟着塔露拉', r: s => { s.add({ will: 3, fame: 2, vit: 1 }); s.place = (s.year >= 1096 ? '切尔诺伯格' : '乡下'); s.flag('reunion_core'); return '你被编进了她的直属队。她走过队列时不看人，只看鞋。有人小声说，她眼睛里有时候不像她自己。'; } },
        { t: '做后勤，抬伤员', r: s => { s.add({ know: 2, will: 2 }); s.place = (s.year >= 1096 ? '切尔诺伯格' : '远北矿区'); return '你留在后队。担架不够，就把门板卸下来。名单上的人名，有一半是你记的。'; } },
        { t: '找机会脱队', r: s => { s.add({ fars: 3, will: 1 }); if (s.chance(0.45)) { s.flag('deserter'); s.add({ vit: -4 }); s.setCareer('流民', 0); s.place = '乡下'; return '你半夜走了。走到第三天，被巡逻队追上来，打了一顿，扔在路边。'; } s.flag('left_reunion'); s.leaveCareer(); s.setCareer('流民', 0); s.place = '乡下'; return '你走了。没有告别，也没人拦你。'; } , when:s => s.place!=='乡下' }
      ]
    },

    {
      id: 'reunion_chernobog', w: 10, once: true, pri: 1, month: 12, must: 1096,
      cond: s => s.has('reunion') && s.career === '整合运动' && s.place === '切尔诺伯格' && s.year === 1096 && s.age >= 15,
      text: s => '十二月，命令下来了：进城，破坏动力层。有人问城里的人怎么办，传令的人说：那不是我们要管的事。你后来才知道，下这道命令的时候，说话的人已经不是原来那个人了。',
      choices: [
        { t: '照命令做', r: s => { s.add({ fame: 3, will: -3, vit: 1 }); s.place = '切尔诺伯格'; s.flag('reunion_fire'); s.startCampaign('chernobog'); return '你做了。动力室的门被炸开时，整座城的灯一起灭了一下。后来你听说，城没能挪开。'; }},
        { t: '只放火，不拦人', r: s => { s.add({ will: 2, fame: -1 }); s.place = '切尔诺伯格'; return '你在巷口放火，把跑出来的人往城外推。名单上没有这些人的名字，也没有你的。'; } , when:s => s.place!=='切尔诺伯格' },
        { t: '带着自己人先出城', r: s => { s.add({ fars: 3, will: 2, fame: -2 }); s.setCareer('流民', 0); s.place = '乡下'; s.flag('left_reunion'); return '你带着十几个人走了。走出很远还能看见那根黑柱。'; } , when:s => s.place!=='乡下' }
      ]
    },

    {
      id: 'reunion_collapse', w: 9, once: true, pri: 1,
      cond: s => s.has('reunion') && s.career === '整合运动' && inYears(1097, 1098)(s) && s.age >= 15,
      text: s => '那一夜之后，队伍散了。有人说塔露拉被抓了，有人说她被什么东西附了很多年、现在才被赶出来。九把还愿意走的人聚到一起，说：想走的走，想留的，跟我去下一个城。',
      choices: [
        { t: '跟九走', r: s => { s.add({ will: 3, fame: 2 }); s.place = '乡下'; s.flag('reunion_second'); return '你站到了九那边。她不多话，只问了一遍：还信这个吗。你点了头。队伍往西走，过边境的时候还在减人。'; } },
        { t: '留下，守着这块地', r: s => { s.setCareer('流民', 0); s.place = '乡下'; s.flag('left_reunion'); s.add({ will: 3 }); return '你留下了。城里后来立了碑，碑上没写你们的名字。'; } , when:s => s.place!=='乡下' },
        { t: '散伙，各过各的', r: s => { s.setCareer('流民', 0); s.place = '乡下'; s.flag('left_reunion'); s.add({ fars: 3 }); return '你走了。走的时候没人问你去哪，你也没问别人。'; } , when:s => s.place!=='乡下' }
      ]
    },

    {
      id:'reunion_to_victoria', w:8, once:true, pri:1,
      cond: s => s.has('reunion_second') && s.career === '整合运动' && s.country === '乌萨斯' && s.year === 1098 && s.age >= 16 && !s.has('reunion_stayed_uk') && !s.has('uk_farm'),
      text: s => '夏天，队伍进了维多利亚。九说：先找伦蒂尼姆，那里在打仗，打仗的地方总缺人。',
      choices: [
        { t: '跟着进城', r: s => { s.country = '维多利亚'; s.district = ''; s.place = '伦蒂尼姆'; s.settlement = 'town'; s.add({ will: 2 }); return '你们进了城。城墙上站着的不是维多利亚的旗。'; } },
        { t: '留在边境接应', r: s => { s.place = '乌卡边境'; s.flag('reunion_stayed_uk'); s.add({ fars: 2, know: 1 }); return '你留在边境。每天有人来，每天也有人走。'; } },
        { t: '在这里散伙', r: s => { s.leaveCareer(); s.setCareer('流民', 0); s.flag('left_reunion'); s.add({ fars: 3 }); return '你把袖标摘了。九看了你一眼，没说什么。'; } }
      ]
    },

    {
      id:'reunion_return', w:8, once:true, pri:1, must:1099,
      cond: s => (s.country === '乌萨斯' || s.country === '维多利亚') && s.has('reunion_second') && s.career === '整合运动' && inYears(1098, 1099)(s) && s.age >= 16,
      text: s => s.country === '维多利亚'
        ? '维多利亚的仗打完了。这座城留不住人——城里的人怕你们，城外的人躲你们。'
          + (s.has('reunion_rescue') ? '塔露拉被接回来之后，话比从前少。' : '')
          + '九说：回乌萨斯吧，乌卡边境还有一块没人要的地。'
        : '边境的冬天过去了，队伍还在原地打转。九说：回乌卡边境吧，那里还有一块没人要的地。',
      choices: s => {
        const vic = s.country === '维多利亚';
        const out = [];
        if (vic) {
          out.push({ t: '跟着回乌萨斯', r: st => { st.country = '乌萨斯'; st.district = ''; st.place = '乌卡边境'; st.settlement = 'wild'; st.flag('uk_farm'); st.flag('new_reunion'); st.flag('talulah'); st.flag('reunion_stayed_uk'); st.add({ will: 3, know: 2 }); return '你们往东走了一个冬天。到乌卡边境的时候，塔露拉和雷德已经在那里了。'; } });
          out.push({ t: '留在维多利亚', r: st => { st.flag('new_reunion'); st.add({ will: 2, fars: 2 }); return '你留下了。九没劝，只把袖标给你留了一块。'; } });
        } else {
          out.push({ t: '留在乌卡边境', r: st => { st.place = '乌卡边境'; st.settlement = 'wild'; st.flag('uk_farm'); st.flag('new_reunion'); st.flag('reunion_stayed_uk'); st.add({ will: 2, fars: 2 }); return '你留在了乌卡边境。九的队伍往东去了，你站在路口看到最后一面旗。'; } });
          out.push({ t: '回农庄去', r: st => { st.place = '乡下'; st.settlement = 'wild'; st.flag('reunion_stayed_uk'); st.flag('left_reunion'); st.leaveCareer(); st.setCareer('流民', 0); st.add({ fars: 3, will: 2 }); return '你回了农庄。路过的人问你是不是当过兵，你说没有。'; } });
        }
        out.push({ t: '散伙', r: st => { st.leaveCareer(); st.setCareer('流民', 0); st.place = st.country === '维多利亚' ? '伦蒂尼姆' : '乡下'; st.flag('left_reunion'); st.add({ fars: 3, will: 2 }); return '你把袖标摘了。九点了点头，什么也没说。'; } });
        return out;
      }
    },

    {
      id:'reunion_guerrilla', w:9, once:true, pri:1,
      cond:s => s.has('reunion') && s.career==='整合运动' && inYears(1094, 1095)(s) && s.age>=14,
      text:s => '这半年你们没在一个地方待满过十天。白天藏在废窑里，晚上走。有人在墙上画了橙色的记号，第二天就被刮掉了，第三天又画上去。',
      choices:[
        { t:'跟着小队走', r:s => { s.add({vit:-1,will:3,fame:1}); s.place='乡下'; return '你们走过七个村子。有人给饭，有人关门，有人去报了官。'; } },
        { t:'留下来做联络', r:s => { s.add({know:2,fars:2}); s.place='远北矿区'; s.flag('reunion_contact'); return '你留下做联络。名单记在脑子里，不落纸。'; } },
        { t:'趁还没闹大，走', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.flag('left_reunion'); s.add({fars:3,will:2}); s.place='乡下'; return '你走了。后来听说那支小队没剩几个人。'; } }
      ]
    },

    {
      id:'reunion_rescue', w:9, once:true, pri:1,
      cond:s => s.has('reunion_second') && s.career==='整合运动' && s.year===1098 && s.age>=16,
      /* 语料：1098 年九率残部袭击罗德岛本舰，把被羁押的塔露拉夺走；她此后的身份是整合运动的「囚犯」，要给感染者一个交代。 */
      text:s => '九说要去做一件事，成了就还有得打，不成就是白死。后来才知道那件事是去夺人——塔露拉还被罗德岛羁押着。船太大，能上去的人不多，能下来的更少。',
      choices:[
        { t:'跟着去', r:s => { s.flag('reunion_rescue'); s.add({vit:-3,will:4,fame:3}); if (s.chance(0.35)) { s.add({vit:-5}); s.expose(6); return '你去了。回来的路上少了四个人，其中一个替你挡了一下。'; } return '你去了。人是夺回来了，可她走下舷梯的时候，眼睛把每个人都过了一遍，像在认罪人。'; } },
        { t:'不去，留下看家', r:s => { s.add({will:2,know:1}); return '你留下看营地。回来的人没说话，先把旗子收了下来。'; } },
        { t:'趁这一夜走掉', r:s => { s.flag('left_reunion'); s.leaveCareer(); s.setCareer('流民',0); s.add({fars:4,will:2}); return '你走了。第二天听说他们成了，也听说死了不少人。'; } }
      ]
    },

    {
      id:'reunion_talulah', w:9, once:true, pri:2, after:['E:reunion_guerrilla'],
      /* 先有乡野游击（reunion_guerrilla），才有「往城里去」 */
      cond:s => s.country==='乌萨斯' && inYears(1095, 1096)(s) && s.age>=15 &&
                s.career==='整合运动' &&
                atPlace(['乡下', '无名村庄', '无名小镇', '远北矿区', '布列斯克', '乌卡边境'])(s),
      text:s => '队伍里传开一件事：塔露拉要带人往城里去。有人说她会把感染者聚起来，有人说她只是想找个能活的地方。出发那天，她把名字一个个念过去。',
      choices:[
        { t:'跟着她走', r:s => { s.flag('talulah'); s.place='切尔诺伯格'; s.add({will:3,fame:1}); return '你跟着走了。走到城下的时候，队伍已经比出发时多了三倍。'; } },
        { t:'留在原地，继续联络', r:s => { s.add({fars:2,know:1}); s.flag('reunion_contact'); return '你留了下来。后来城里的消息一条条传回来，都是坏消息。'; } },
        { t:'退出队伍', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.flag('left_reunion'); s.add({fars:3,will:1}); return '你把袖标摘了下来。谁也没拦你。'; } }
      ]
    },

    {
      id:'reunion_longmen', w:8, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.has('talulah') && s.place==='切尔诺伯格' && s.year===1097 && s.month===1 && s.age>=15,
      text:s => '城里的事完了，队伍分成两拨：一拨要往龙门去，那边有接应；一拨留下来，把还困在废墟里的人往外挖。塔露拉没说话，只让各人自己选。',
      choices:[
        { t:'跟着去龙门', r:s => { s.flag('longmen'); s.add({fars:2,will:2}); return '你跟着去了龙门。边境线上查得很严，队伍又少了一半。'; } },
        { t:'留下来挖人', r:s => { s.flag('relief'); s.add({vit:-2,fame:3,will:3}); if (s.risk(0.2)) { s.add({vit:-4}); return '你在废墟里挖了半个月，被落石砸断了一根骨头。'; } return '你挖出来二十几个人。有人问你叫什么，你说不用记。'; } },
        { t:'去投罗德岛', r:s => { s.leaveCareer(); s.setCareer('干员',0); s.flag('rhodes'); s.flag('rhodes_join'); s.add({know:3,will:2,fame:1}); return '你找到那家医药公司。他们先问你有没有病，再问你会做什么。你说会走路、会搬东西、会闭嘴。'; } },
        { t:'离开队伍', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.flag('left_reunion'); s.add({fars:3}); return '你走了。后来听说那两拨人各走各的路，都没走成。'; } }
      ]
    },

    {
      id:'reunion_patriot', w:8, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.place==='切尔诺伯格' && s.has('talulah') && (s.has('longmen') || s.has('relief')) && s.year===1097 && s.month===1 && s.age>=15,
      text:s => '城前，爱国者一个人挡住整条街。他手里一把长兵器，身后是列好阵的感染者；街那头是罗德岛的阵线。有人喊他的名字，他没应。后来才知道，他早就不打算活着走出这片雪。',
      choices:[
        { t:'跟着往上冲', r:s => { s.add({vit:-4,fame:4,will:4}); if (s.risk(0.35)) { s.die('死在阵线上'); return '你跟着往前冲。对面的阵线压过来时，你没退开。'; } return '你们冲了三次。第三次，他倒下了。'; } },
        { t:'绕开他，去控制塔', r:s => { s.flag('saw_patriot'); s.add({fars:3,know:2}); return '你们从侧翼绕过去。回头时，他还在原地，一个人对着一整片人。'; } },
        { t:'带着伤号往后撤', r:s => { s.add({fame:2,will:2}); return '你把人一个个拖回来。那边还在打，打到天黑。'; } }
      ]
    },

    {
      id:'reunion_black_snake', w:7, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.place==='切尔诺伯格' && s.has('talulah') && (s.has('longmen') || s.has('relief')) && s.year===1097 && s.month===1,
      text:s => '爱国者倒下之后，队伍一路退到城中心。控制塔顶上的光变了颜色。你抬头看见一个女孩举着剑，塔露拉站在她对面——可塔露拉说话的声音不像她自己的。那不是塔露拉，那是盘在她身上的东西。',
      choices:[
        { t:'往火光那边去', r:s => { s.flag('saw_black_snake'); s.add({vit:-3,know:3,will:2}); if (s.risk(0.3)) { s.die('死在切城的火里'); return '你往那边走。走到一半，整条街塌了下来。'; } return '你走近了一点，看见一个女孩举着剑，另一个身影在火里笑。你没有再往前。'; } },
        { t:'先救附近的人', r:s => { s.add({fame:3,will:3,vit:-1}); return '你没往那边去。你把楼里的人一个个拖出来，天亮时，城中心那边已经没有声音了。'; } },
        { t:'离开，这已经不是我的仗了', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:1}); return '你走了。走出城门的时候，背后还在响。'; } }
      ]
    },

{ id:'reunion_oath_early', w:5, once:false, cond:s => s.country==='乌萨斯' && s.career==='整合运动' && inYears(1096, 1099)(s) && s.age>=16,
      text:s => '入队要念一段话。念完，有人把橙色布条系在你手腕上，说：别弄丢。',
      choices:[
        { t:'系紧一点', r:s => { s.add({will:3,fame:1}); return '你系得很紧。布条磨手，但没掉过。'; } },
        { t:'问这段话是谁写的', r:s => { s.add({know:2,fars:2}); return '有人说是塔露拉写的，有人说是抄来的。你也没再问。'; } },
        { t:'不系，揣进兜里', r:s => { s.add({fars:2,will:1}); return '你把布条收起来。需要的时候再拿出来。'; } }
      ] }
  ,

  /* 泽尔格勒之后：乌卡边境的农庄（1102 年二月起） */
  {
    id:'reunion_merged_force', w:7, once:true, pri:1, must:1102, month:2,
    cond:s => s.country==='乌萨斯' && s.has('reunion_merge') && s.career==='整合运动' && s.year===1102 && s.month>=2 && s.age>=16
      && atPlace(['泽尔格勒','乌卡边境','乡下','苔原','无名村庄','新城'])(s),
    text:s => '泽尔格勒之后，乌卡边境的农庄被集团军捣毁了。九带着剩下的人退进西边的山林，被围了十几天；塔露拉回援的时候，雪已经开始化了。有人问：接下来去哪。',
    choices:[
      { t:'跟着去圣骏堡', r:s => { s.flag('to_capital'); s.place='圣骏堡'; s.add({will:3,fame:2}); return '队伍往圣骏堡走。路上有人加入，也有人悄悄离开。'; } },
      { t:'留在农庄种地', r:s => { s.flag('farm_life'); s.place='乌卡边境'; s.add({will:2,know:2,vit:1}); return '你留下了。第二年开春，农庄的麦子出得比想象中好。'; } },
      { t:'带自己的人走', r:s => { s.flag('reunion_splinter'); s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({fars:3,fame:1}); return '你带走了十几个人。塔露拉看着你们走，没有拦。'; } }
    ]
  }
  ,

  /* 新乌萨斯成立之后：这面旗往哪放（1102 年春） */
  {
    id:'reunion_exodus', w:7, once:true, pri:2,
    cond:s => s.country==='乌萨斯' && s.year===1102 && s.month>=4 && s.month<=6 && s.age>=16
      && (s.has('to_capital') || s.has('farm_life') || s.has('uk_farm') || s.has('left_reunion') || s.has('reunion_splinter') || s.has('new_reunion')),
    text:s => {
      if (s.has('to_capital')) return '新乌萨斯的牌子挂上去了。图林站到台前，底下有人喊她的名字，也有人喊她从前用过的称呼。整合运动的袖标还没收——有人说该收，有人说收了就什么都没有了。';
      if (s.has('farm_life') || s.has('uk_farm')) return '新乌萨斯成立的消息传到农庄。有人想回去，有人不想。地里的麦子刚出苗，谁走了都要少一双手。';
      return '新乌萨斯成立之后，旧旗子不知道该往哪里挂。有人来问过你：还认不认这个袖标。';
    },
    choices:[
      { t:'去新政府做事', r:s => { s.leaveCareer(); s.setCareer('文官',0); s.district=''; s.place='圣骏堡'; s.settlement='town'; s.flag('new_ursus_join'); s.add({fame:2,know:3}); return '你去了。登记的人看到你袖子上的旧颜色，什么也没问。'; } },
      { t:'留在农庄', r:s => { s.place='乡下'; s.flag('farm_life'); s.add({will:3,fars:2,vit:1}); return '你留下了。春天犁地的时候，没人再提圣骏堡。'; } },
      { t:'把袖标收起来', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.flag('left_reunion'); s.add({fars:3,will:2}); return '你把袖标叠好，放进包底。后来它跟着你搬了三次家。'; } }
    ]
  }
  ,

  /* 见过那一战的人，后来听到的版本 */
  {
    id:'reunion_what_you_saw', w:6, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && s.career==='整合运动' && inYears(1098, 1099)(s) && s.age>=16 && (s.has('saw_patriot') || s.has('saw_black_snake')),
    text:s => s.has('saw_black_snake')
      ? '营地里在传那一夜的事，传的版本和你看见的不一样。有人说是一条龙烧了整座塔，也有人说塔上什么也没有。你没说话。'
      : '有人在讲爱国者是怎么倒下的，讲得比你知道的壮烈。你想说不是那样，可你也说不清到底是怎么样的。',
    choices:[
      { t:'把看见的说出来', r:s => { s.add({will:3,fame:2}); return '你说了。听的人沉默了一会儿，说：那也挺好。'; } },
      { t:'什么也不说', r:s => { s.add({fars:3,will:1}); return '你没说。后来那些版本越传越远，你也就懒得再纠正。'; } },
      { t:'离开这群人', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.flag('left_reunion'); s.add({fars:2,will:2}); return '你收拾了东西。走的时候，他们还在讲。'; } }
    ]
  }
  ,


  /* 整合运动：你在队伍里的位置 */
  {
    id:'reunion_positions', w:6, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && s.career==='整合运动' && inYears(1098, 1099)(s) && s.age>=16 && (s.has('reunion_contact') || s.has('reunion_core') || s.has('reunion_fire') || s.has('reunion_rear') || s.has('reunion_symp')),
    text:s => s.has('reunion_contact')
      ? '你做联络的这条线断过一次，又接上了。新来的名单里，有一半的名字你不认识。'
      : s.has('reunion_core')
        ? '你被叫去开会。会上说的都是别人听不懂的话：谁守哪条街，谁去换谁。'
        : s.has('reunion_fire')
          ? '火的事有人问起。你说你只是站在旁边看，问你的人笑了一下。'
          : '你一直在后面，抬伤员、搬东西。前面的人换了好几批，你还在。',
    choices:[
      { t:'继续做下去', r:s => { s.add({will:3,fame:1}); return '你继续做。名字没变，位置也没变。'; } },
      { t:'要求去前面', r:s => { s.add({vit:-2,fame:2,will:2}); if (s.risk(0.25)) { s.add({vit:-4}); return '你去了前面，也挂了彩。'; } return '你去了前面，干得比想的好。'; } },
      { t:'退到队伍外面', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.flag('left_reunion'); s.add({fars:3,will:1}); return '你退了出来。没有人来问你为什么。'; } }
    ]
  }

  ,

  /* 泽尔格勒：合流与入城（联合战役入口，1102.1 必发） */
  {
    /* 1102 年一月的泽尔格勒之战是史实：只要你在这个身份/地点里，就一定会撞上它（不该靠抽签）。 */
    id:'zerograd_joint_entry', w:12, once:true, pri:2, must:1102, month:1, jobs:['整合运动','矿工','工人','起义矿工','图林追随者'],
    /* 三种身份并列：塔露拉旗下的整合成员 / 城里的矿工工人 / 图林队伍的人。
       矿工一线要求在北原到新城一带；整合与图林本来就是流动队伍，不额外卡地点。 */
    cond:s => s.country==='乌萨斯' && s.age>=16 && s.year===1102 && s.month===1
      && (
        (s.career==='整合运动' && s.has('talulah'))
        || (s.career==='图林追随者' && s.has('tulin'))
        || (careerIn(['矿工','工人','起义矿工'])(s) && atPlace(['泽尔格勒','远北矿区','新城','乌卡边境','乡下','无名小镇'])(s))
      ),
    text:s => {
      if (s.career === '整合运动') return '一月，图林带着北原的矿工进了泽尔格勒。下午，两拨人在安置房碰了头。「受压迫的不只是感染者」这句话传到这儿，多了一批人肯说。';
      if (s.career === '图林追随者') return '一月，图林带着你们进了泽尔格勒。安置房里另一支队伍的人已经等在那里，袖标是橙色的——塔露拉的人。';
      return '泽尔格勒在收人。你跟着招工的队伍到了城外的接驳区。安置房那边，两拨人正在碰头：橙色袖标的，和矿工打扮的。有人问你是哪一边的。';
    },
    choices:[
      { t:'跟塔露拉的人进城', r:s => { s.place='泽尔格勒'; s.flag('reunion_merge'); s.flag('zg_joint'); if (s.career==='图林追随者') s.flag('tulin_merge'); s.startCampaign('zerograd_joint'); s.add({will:2}); return '你跟着进了城。接驳区之后，就是城区了。'; } },
      { t:'跟矿工那一队走', r:s => { s.place='泽尔格勒'; s.flag('reunion_merge'); s.flag('zg_joint'); if (s.career==='图林追随者') s.flag('tulin_merge'); s.startCampaign('zerograd_joint'); s.add({vit:1,fars:1}); return '你跟着矿工走。他们认得每一条巷道。'; } },
      { t:'不进城，留在路口等消息', r:s => { s.add({fars:3,will:1}); return '你留在路口。傍晚的时候，城里开始响。'; } }
    ]
  },
{
      id:'reunion_uka_farm', w:14, once:true, pri:3, month:2, must:1102,
      cond:s => s.country==='乌萨斯' && s.year===1102 && s.age>=16 && s.place!=='圣骏堡' && (s.has('uk_farm') || (s.place==='乌卡边境' && careerIn(['整合运动','起义矿工','流民','农人'])(s))),
      text:s => '二月，乌卡边境的农庄里多了一批从远北来的人，带着圣像和伤员。有人说集团军已经出了营地，正往这边来。',
      choices:[
        { t:'留下来，把能搬的都搬进地窖', r:s => { s.add({will:2,fame:1}); s.startCampaign('uka_farm'); return '你留了下来。地窖的门很窄，人一个一个往里走。'; } },
        { t:'带人先往南撤', r:s => { s.add({fars:3,will:2}); return '你带着人往南走了。走出很远，还能看见农庄方向的烟。'; } },
        { t:'一个人走', r:s => { s.add({fars:3,will:1}); return '你一个人走。没有人问你为什么走。'; } },
      ]
    }

];
