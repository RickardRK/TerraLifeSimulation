import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../core/cond";
import { URSUS_DISTRICTS, placesAt } from "../../../world/misc";
import { ARMIES } from "../../../core/armies";

export const URSUS_EVENTS_FACTIONS: EventDef[] = [
{
      id:'reunion_join', w:8, once:true,
      cond:s => s.country==='乌萨斯' && s.infected && inYears(1096, 1099)(s) && s.age>=14 && !s.has('reunion') && !careerIn(['整合运动','游击队员','图林追随者'])(s),
      text:s => '营地外来了几个人，袖子上缝着橙色的布条。他们说，感染者不该这样活着，问你要不要一起走。',
      choices:[
        { t:'跟他们走', r:s => { s.setCareer('整合运动',0); s.flag('reunion'); s.place = (s.year === 1096 ? '切尔诺伯格' : '乡下'); s.add({fame:4,will:3,wealth:-1}); if (s.chance(0.25)) { s.add({vit:-6}); return '你跟着走了。第一场冲突里你丢了半只耳朵，也第一次觉得自己不是一个人。'; } return '你跟着走了。队伍里什么人都有，很多人连名字都不说。'; } },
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
        { t: '找机会脱队', r: s => { s.add({ fars: 3, will: 1 }); if (s.chance(0.45)) { s.flag('deserter'); s.add({ vit: -4 }); s.leaveToRefugee(); s.place = '乡下'; return '你半夜走了。走到第三天，被巡逻队追上来，打了一顿，扔在路边。'; } s.flag('left_reunion'); s.leaveToRefugee(); s.place = '乡下'; return '你走了。没有告别，也没人拦你。'; } , when:s => s.place!=='乡下' }
      ]
    },

    {
      id: 'reunion_chernobog', w: 10, once: true, pri: 1, month: 12, must: 1096,
      cond: s => s.has('reunion') && s.career === '整合运动' && s.place === '切尔诺伯格' && s.year === 1096 && s.age >= 15,
      text: s => '十二月，命令下来了：进城，破坏动力层。有人问城里的人怎么办，传令的人说：那不是我们要管的事。你后来才知道，下这道命令的时候，说话的人已经不是原来那个人了。',
      choices: [
        { t: '照命令做', r: s => { s.add({ fame: 3, will: -3, vit: 1 }); s.place = '切尔诺伯格'; s.flag('reunion_fire'); s.startCampaign('chernobog'); return '你做了。动力室的门被炸开时，整座城的灯一起灭了一下。后来你听说，城没能挪开。'; }},
        { t: '只放火，不拦人', r: s => { s.add({ will: 2, fame: -1 }); s.place = '切尔诺伯格'; return '你在巷口放火，把跑出来的人往城外推。名单上没有这些人的名字，也没有你的。'; } },
        { t: '带着自己人先出城', r: s => { s.add({ fars: 3, will: 2, fame: -2 }); s.leaveToRefugee(); s.place = '乡下'; s.flag('left_reunion'); return '你带着十几个人走了。走出很远还能看见那根黑柱。'; } }
      ]
    },

    {
      id: 'reunion_collapse', w: 9, once: true, pri: 1,
      cond: s => s.has('reunion') && s.career === '整合运动' && inYears(1097, 1098)(s) && s.age >= 15,
      text: s => '那一夜之后，队伍散了。有人说塔露拉被抓了，有人说她被什么东西附了很多年、现在才被赶出来。九把还愿意走的人聚到一起，说：想走的走，想留的，跟我去下一个城。',
      choices: [
        { t: '跟九走', r: s => { s.add({ will: 3, fame: 2 }); s.place = '乡下'; s.flag('reunion_second'); return '你站到了九那边。她不多话，只问了一遍：还信这个吗。你点了头。队伍往西走，过边境的时候还在减人。'; } },
        { t: '留下，守着这块地', r: s => { s.leaveToRefugee(); s.place = '乡下'; s.flag('left_reunion'); s.add({ will: 3 }); return '你留下了。城里后来立了碑，碑上没写你们的名字。'; } , when:s => s.place!=='乡下' },
        { t: '散伙，各过各的', r: s => { s.leaveToRefugee(); s.place = '乡下'; s.flag('left_reunion'); s.add({ fars: 3 }); return '你走了。走的时候没人问你去哪，你也没问别人。'; } , when:s => s.place!=='乡下' }
      ]
    },

    {
      id:'reunion_to_victoria', w:8, once:true, pri:1,
      cond: s => s.has('reunion_second') && s.career === '整合运动' && s.country === '乌萨斯' && s.year === 1098 && s.age >= 16 && !s.has('reunion_stayed_uk') && !s.has('uk_farm'),
      text: s => '夏天，队伍进了维多利亚。九说：先找伦蒂尼姆，那里在打仗，打仗的地方总缺人。',
      choices: [
        { t: '跟着进城', r: s => { s.migrateTo('维多利亚','伦蒂尼姆','town','跟着队伍进入维多利亚', 'career'); s.add({ will: 2 }); return '你们进了城。城墙上站着的不是维多利亚的旗。'; } },
        { t: '留在边境接应', r: s => { s.place = '乌卡边境'; s.flag('reunion_stayed_uk'); s.add({ fars: 2, know: 1 }); return '你留在边境。每天有人来，每天也有人走。'; } },
        { t: '在这里散伙', r: s => { s.leaveToRefugee(); s.flag('left_reunion'); s.add({ fars: 3 }); return '你把袖标摘了。九看了你一眼，没说什么。'; } }
      ]
    },

    {
      id:'reunion_london_med', w:9, once:true, pri:2,
      cond: s => s.country==='维多利亚' && s.career==='整合运动' && s.place==='伦蒂尼姆' && s.year===1098 && s.month>=9 && s.month<=10 && s.has('reunion_second') && !s.has('left_reunion'),
      text: s => '城外的旧厂房重新开了工。九把第一批抑制药交给你，说海布里区有人在等；凯瑟琳的工人会在路口接货。城里的人怕你们，但药总是要有人送。',
      choices: [
        { t:'把药送进海布里区', r: s => { s.flag('rl_medicine'); s.add({know:2, fame:2, will:1}); return '你把药送到路口。接货的人没问名字，只问下一批什么时候到。'; } },
        { t:'留在城外厂房守夜', r: s => { s.flag('rl_factory'); s.add({will:3, know:1, vit:-1}); return '你在厂房守了一夜。机器响到天亮，门外一直有人走动。'; } },
        { t:'先把名单上的伤员送走', r: s => { s.flag('rl_evac'); s.add({fame:3, will:2, fars:1}); return '你按名单把人一个个送上车。最后一个上车时，天已经黑了。'; } }
      ]
    },
    {
      id:'reunion_london_leave', w:9, once:true, pri:2, month:11,
      cond: s => s.country==='维多利亚' && s.career==='整合运动' && s.place==='伦蒂尼姆' && s.year===1098 && s.month===11 && s.has('reunion_second') && !s.has('left_reunion'),
      text: s => '十一月，九把还愿意走的人集合起来。塔露拉站在一边，没有多说；珀茜瓦尔说城外的厂和运输线总得有人留下。九问：还有谁要走，还有谁要留。',
      choices: [
        { t:'跟九走，回乌萨斯', r: s => { s.flag('reunion_london_return'); s.add({will:3, fame:1}); return '你站到了要走的那边。九点了点头，让人开始收拾东西。'; } },
        { t:'留下，跟珀茜瓦尔守厂', r: s => { s.flag('reunion_london_stay'); s.add({fars:3, know:2, will:2}); return '你留了下来。珀茜瓦尔没说什么，只把一串仓库钥匙放在你手里。'; } },
        { t:'自己走，不再跟队伍', r: s => { s.flag('left_reunion'); s.leaveToRefugee(); s.add({fars:3, will:2}); return '你谁也没告诉，第二天一早就出了城。'; } }
      ]
    },
    {
      id:'reunion_return_victoria', w:10, once:true, pri:2, must:1098, month:12,
      cond: s => s.country==='维多利亚' && s.career==='整合运动' && s.place==='伦蒂尼姆' && s.year===1098 && s.month===12 && s.has('reunion_second'),
      text: s => '十二月，伦蒂尼姆的仗打完了。九带着能走的人离开；城里的人怕你们，城外的人躲你们。珀茜瓦尔和一部分人留下，继续守着城外的厂房。'
        + (s.has('reunion_london_return') ? '你先前已说要跟九走，行李早就收好了。' : s.has('reunion_london_stay') ? '你先前已说要留下，珀茜瓦尔把厂房的钥匙给了你。' : ''),
      choices: [
        { t:'跟着回乌萨斯', r: s => { s.migrateTo('乌萨斯','乌卡边境','wild','跟着队伍回乌萨斯', 'career'); s.flag('uk_farm'); s.flag('new_reunion'); s.flag('talulah'); s.flag('reunion_stayed_uk'); s.add({ will:3, know:2 }); return '你们往东走了一个冬天。到乌卡边境的时候，塔露拉和雷德已经在那里了。'; } },
        { t:'留在维多利亚，跟珀茜瓦尔守厂', r: s => { s.flag('new_reunion'); s.flag('reunion_london_stay'); s.add({ will:2, fars:2, know:1 }); return '你留下了。厂房还在，药还在做；只是城里再没人叫你们“整合运动”。'; } },
        { t:'散伙，自己找出路', r: s => { s.leaveToRefugee(); s.flag('left_reunion'); s.add({ fars:3, will:2 }); return '你把袖标摘了。九看了你一眼，没有拦。'; } }
      ]
    },
    {
      id:'reunion_return', w:8, once:true, pri:1, must:1099,
      cond: s => s.country === '乌萨斯' && s.has('reunion_second') && s.career === '整合运动' && inYears(1098, 1099)(s) && s.age >= 16,
      text: s => '边境的冬天过去了，队伍还在原地打转。九说：回乌卡边境吧，那里还有一块没人要的地。',
      choices: s => [
        { t: '留在乌卡边境', r: st => { st.place = '乌卡边境'; st.settlement = 'wild'; st.flag('uk_farm'); st.flag('new_reunion'); st.flag('reunion_stayed_uk'); st.add({ will: 2, fars: 2 }); return '你留在了乌卡边境。九的队伍往东去了，你站在路口看到最后一面旗。'; } },
        { t: '回农庄去', r: st => { st.place = '乡下'; st.settlement = 'wild'; st.flag('reunion_stayed_uk'); st.flag('left_reunion'); st.leaveCareer(); st.leaveToRefugee(); st.add({ fars: 3, will: 2 }); return '你回了农庄。路过的人问你是不是当过兵，你说没有。'; } },
        { t: '散伙', r: st => { st.leaveCareer(); st.leaveToRefugee(); st.place = '乡下'; st.flag('left_reunion'); st.add({ fars: 3, will: 2 }); return '你把袖标摘了。九点了点头，什么也没说。'; } }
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
        { t:'离开队伍', r:s => { s.leaveToRefugee(); s.flag('left_reunion'); s.add({fars:3}); return '你走了。后来听说那两拨人各走各的路，都没走成。'; } }
      ]
    },

    {
      id:'reunion_patriot', w:8, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.place==='切尔诺伯格' && s.has('talulah') && (s.has('longmen') || s.has('relief')) && s.year===1097 && s.month===2 && s.age>=15,
      text:s => '城前，爱国者一个人挡住整条街。他手里一把长兵器，身后是列好阵的感染者；街那头是罗德岛的阵线。有人喊他的名字，他没应。后来才知道，他早就不打算活着走出这片雪。',
      choices:[
        { t:'跟着往上冲', r:s => { s.add({vit:-4,fame:4,will:4}); if (s.risk(0.35)) { s.die('死在阵线上'); return '你跟着往前冲。对面的阵线压过来时，你没退开。'; } return '你们冲了三次。第三次，他倒下了。'; } },
        { t:'绕开他，去控制塔', r:s => { s.flag('saw_patriot'); s.add({fars:3,know:2}); return '你们从侧翼绕过去。回头时，他还在原地，一个人对着一整片人。'; } },
        { t:'带着伤号往后撤', r:s => { s.add({fame:2,will:2}); return '你把人一个个拖回来。那边还在打，打到天黑。'; } }
      ]
    },

    {
      id:'reunion_black_snake', w:7, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && (s.place==='切尔诺伯格' || (s.place==='新城' && s.month===3)) && s.has('talulah') && (s.has('longmen') || s.has('relief')) && s.year===1097 && s.month===3,
      text:s => '爱国者倒下之后，队伍一路退到城中心。控制塔顶上的光变了颜色。你抬头看见一个女孩举着剑，塔露拉站在她对面——可塔露拉说话的声音不像她自己的。那声音不像她，你一直记得那个声音。',
      choices:[
        { t:'往火光那边去', r:s => { s.flag('saw_black_snake'); s.add({vit:-3,know:3,will:2}); if (s.risk(0.3)) { s.die('死在切城的火里'); return '你往那边走。走到一半，整条街塌了下来。'; } return '你走近了一点，看见一个女孩举着剑，另一个身影在火里笑。你没有再往前。'; } },
        { t:'先救附近的人', r:s => { s.add({fame:3,will:3,vit:-1}); return '你没往那边去。你把楼里的人一个个拖出来，天亮时，城中心那边已经没有声音了。'; } },
        { t:'离开，这已经不是我的仗了', r:s => { s.leaveToRefugee(); s.add({fars:3,will:1}); return '你走了。走出城门的时候，背后还在响。'; } }
      ]
    },



  /* 泽尔格勒之后：乌卡边境的农庄（1102 年二月起） */
  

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
      { t:'把袖标收起来', r:s => { s.leaveToRefugee(); s.place='乡下'; s.flag('left_reunion'); s.add({fars:3,will:2}); return '你把袖标叠好，放进包底。后来它跟着你搬了三次家。'; } }
    ]
  }


  /* 见过那一战的人，后来听到的版本 */
  


  /* 整合运动：你在队伍里的位置 */
  

  /* 泽尔格勒：合流与入城（联合战役入口，1102.1 必发） */,
{
    id:'tulin_aftermath2', w:7, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && inYears(1101, 1103)(s) && s.age>=16 && (s.has('tulin_merge') || s.has('tulin_names') || s.has('tulin_truth')),
    text:s => s.has('tulin_truth')
      ? '知道真相的人不多，你算一个。有人劝你别再提图林这个名字，说再提下去，队伍就散了。'
      : s.has('tulin_names')
        ? '名册在你手上。每添一个名字，你就多一分说不清的责任。'
        : '合流之后，口号换了，可你还是习惯说「图林那边」。有人纠正你：现在没有那边了。',
    choices:[
      { t:'把名单交出去', r:s => { s.add({will:1,fame:-1}); return '你交了。接手的人翻了翻，说：这些人以后归我们管。'; } },
      { t:'自己留着', r:s => { s.flag('tulin_kept_list'); s.add({fars:3,will:2}); return '你把名册缝进衣里。后来它救过几个人，也害过你。'; } },
      { t:'把名字一个个念一遍', r:s => { s.add({will:3,fame:2}); return '你念了一遍。念完之后，把册子合上。'; } }
    ]
  },
{
      id:'hilda_join', w:9, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.infected && inYears(1101, 1103)(s) && s.age>=16 && (s.birthCountry==='乌萨斯' || s.year - (s.lastMoveYear || 0) >= 3) &&
                atPlace(['远北矿区', '乌卡边境', '苔原', '新城', '泽尔格勒', '乡下', '无名村庄', '无名小镇', '某座移动城市'])(s) &&
                s.career!=='希尔达追随者' && !s.has('retired'),
      text:s => '营地里有人在讲道。讲的是一个卡特斯女孩，说她不让人叫先知、智者、圣徒，只要记住她的名字——希尔达。她讲的是：同胞不该烂在这片雪里，还有别的活法。',
      choices:[
        { t:'留下，听她把话说完', r:s => { s.leaveCareer(); s.setCareer('希尔达追随者',0); s.flag('hilda'); s.add({will:4,fame:1}); return '你留下了。散场时有人递给你一碗热水，说：明天还来吗。你说来。'; } },
        { t:'只听这一场', r:s => { s.add({know:2,will:1}); return '你听完就走。走出很远，还听见他们在唱歌。'; } },
        { t:'去问他们要去哪', r:s => { s.add({fars:2,know:1}); return '有人说：离开乌萨斯。你问怎么走，他指了指北边。'; } }
      ]
    },

    

    

    

    









  /* 泽尔格勒撤离后：往北找那个卡特斯 */
  {
    id:'hilda_search', w:8, once:true, pri:2,
    cond:s => s.country==='乌萨斯' && s.has('followed_hilda') && inYears(1102, 1102)(s) && s.age>=16 && atPlace(['乡下','无名村庄','新城','苔原','远北矿区'])(s),
    text:s => '你往北走了十几天，才打听到那支队伍。带队的确实是个卡特斯，年纪不大，说话很慢。她问你：你是从那座城出来的？那边还剩多少人？',
    choices:[
      { t:'照实说', r:s => { s.add({will:3,know:2}); return '你说了。她听完，很久没说话，然后让人给你腾了个位置。'; } },
      { t:'跟她走', r:s => { s.leaveCareer(); s.setCareer('希尔达追随者',0); s.add({fame:2,will:3}); return '你留了下来。她只问了你一句：你叫什么名字。没有问职级，也没有问编号。'; } },
      { t:'只带到路口，然后回头', r:s => { s.add({fars:3,will:1}); return '你把人带到路口，指了方向，转身走了。她的人没有拦你。'; } }
    ]
  },
];
