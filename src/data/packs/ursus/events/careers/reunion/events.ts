import type { EventDef } from '../../../../../../types';
import { atPlace, inYears } from '../../../../../core/cond';

export const URSUS_CAREER_REUNION: EventDef[] = [
{
      id:'reunion_guerrilla', w:9, once:true, pri:1,
      cond:s => s.has('reunion') && s.career==='整合运动' && inYears(1094, 1095)(s) && s.age>=14,
      text:s => '这半年你们没在一个地方待满过十天。白天藏在废窑里，晚上走。有人在墙上画了橙色的记号，第二天就被刮掉了，第三天又画上去。',
      choices:[
        { t:'跟着小队走', r:s => { s.add({vit:-1,will:3,fame:1}); s.place='乡下'; return '你们走过七个村子。有人给饭，有人关门，有人去报了官。'; } },
        { t:'留下来做联络', r:s => { s.add({know:2,fars:2}); s.place='远北矿区'; s.flag('reunion_contact'); return '你留下做联络。名单记在脑子里，不落纸。'; } },
        { t:'趁还没闹大，走', r:s => { s.leaveToRefugee(); s.flag('left_reunion'); s.add({fars:3,will:2}); s.place='乡下'; return '你走了。后来听说那支小队没剩几个人。'; } }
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
        { t:'趁这一夜走掉', r:s => { s.flag('left_reunion'); s.leaveToRefugee(); s.add({fars:4,will:2}); return '你走了。第二天听说他们成了，也听说死了不少人。'; } }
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
        { t:'退出队伍', r:s => { s.leaveToRefugee(); s.flag('left_reunion'); s.add({fars:3,will:1}); return '你把袖标摘了下来。谁也没拦你。'; } }
      ]
    },
{ id:'reunion_oath_early', w:5, once:false, cond:s => s.country==='乌萨斯' && s.career==='整合运动' && inYears(1096, 1099)(s) && s.age>=16,
      text:s => '入队要念一段话。念完，有人把橙色布条系在你手腕上，说：别弄丢。',
      choices:[
        { t:'系紧一点', r:s => { s.add({will:3,fame:1}); return '你系得很紧。布条磨手，但没掉过。'; } },
        { t:'问这段话是谁写的', r:s => { s.add({know:2,fars:2}); return '有人说是塔露拉写的，有人说是抄来的。你也没再问。'; } },
        { t:'不系，揣进兜里', r:s => { s.add({fars:2,will:1}); return '你把布条收起来。需要的时候再拿出来。'; } }
      ] },
{
      id:'reunion_uka_arrival', w:10, once:true, pri:2, must:1099, month:2,
      cond: s => s.country==='乌萨斯' && s.career==='整合运动' && s.place==='乌卡边境' && s.year===1099 && s.has('uk_farm') && s.age>=16,
      text: s => '冬天走到头，乌卡边境的农庄终于有了个样子：几排修起来的屋子，一块翻过的地，和一口还没打到底的井。九说，先把人安顿下来，再谈别的。',
      choices: [
        { t:'跟着修屋子，先把冬天熬过去', r: s => { s.flag('reunion_farm_built'); s.add({vit:-2, will:2, fame:1}); return '你搬了几天木头。屋子不高，但能挡风；第一批住进去的人把门关上时，没有再出来道谢。'; } },
        { t:'去周围收拢还没走的人', r: s => { s.flag('reunion_farm_open'); s.add({fars:2, know:2, fame:2}); return '你走了几个村子。有人愿意来，有人只收下药，问你们什么时候走。'; } },
        { t:'先管药和伤员', r: s => { s.flag('reunion_farm_medicine'); s.add({know:2, will:2}); return '你把药按人头分下去。分到最后，自己的那份也放回了箱子里。'; } }
      ]
    },
    {
      id:'reunion_farm_winter', w:9, once:true, pri:2,
      cond: s => s.country==='乌萨斯' && s.career==='整合运动' && s.place==='乌卡边境' && s.year===1100 && s.has('uk_farm') && s.age>=16,
      text: s => '第二个冬天，农庄的人比去年多了一倍。粮仓见底，井水开始发苦；外面有人说，第一集团军正在往这一带调人。',
      choices: [
        { t:'先收人，粮不够再想办法', r: s => { s.flag('reunion_farm_refugees'); s.add({fame:3, will:2, wealth:-2}); return '你又收下一批人。粮不够，就把一天两顿改成一顿；没人说走。'; } },
        { t:'关上门，先保住农庄', r: s => { s.flag('reunion_farm_closed'); s.add({will:2, fars:2, fame:-2}); return '你把门关上了。外面的人敲了很久，后来不敲了。'; } },
        { t:'带人去镇上换粮', r: s => { s.flag('reunion_farm_trade'); s.add({fars:3, know:1, wealth:1}); return '你带人去了镇上。换回来的粮不多，但够撑到开春。'; } }
      ]
    },
    {
      id:'reunion_farm_1101', w:9, once:true, pri:2, month:9,
      cond: s => s.country==='乌萨斯' && s.career==='整合运动' && s.place==='乌卡边境' && s.year===1101 && s.has('uk_farm') && s.age>=16,
      text: s => '秋天，第一集团军的哨卡往前推了一截。农庄的井和粮仓都在他们眼皮底下；九说，再不走，就走不了了。',
      choices: [
        { t:'留下来，把最后一季收完', r: s => { s.flag('reunion_farm_last_harvest'); s.add({will:3, vit:-2, fame:2}); return '你们把最后一季收完了。粮装上车的时候，哨卡那边已经升了旗。'; } },
        { t:'带人先撤，地不要了', r: s => { s.flag('reunion_farm_left'); s.add({fars:3, will:2, fame:-1}); return '你带着人走了。地还在地里，井还在原处，没有人回头。'; } },
        { t:'去和军队谈，换一条路', r: s => { s.flag('reunion_farm_talk'); s.add({know:2, fame:1, will:-1}); return '你去谈了。对面的人听完，只说：你们能走，但得留下名字。'; } }
      ]
    },
{
    id:'reunion_merged_force', w:7, once:true, pri:1, must:1102, month:3,
    cond:s => s.country==='乌萨斯' && s.has('reunion_merge') && s.career==='整合运动' && s.year===1102 && s.month>=2 && s.age>=16
      && atPlace(['泽尔格勒','乌卡边境','乡下','苔原','无名村庄','新城'])(s),
    text:s => '泽尔格勒之后，乌卡边境的农庄被集团军捣毁了。九带着剩下的人退进西边的山林，被围了十几天；塔露拉回援的时候，雪已经开始化了。有人问：接下来去哪。',
    choices:[
      { t:'跟着去圣骏堡', r:s => { s.flag('to_capital'); s.place='圣骏堡'; s.add({will:3,fame:2}); return '队伍往圣骏堡走。路上有人加入，也有人悄悄离开。'; } },
      { t:'留在农庄种地', r:s => { s.flag('farm_life'); s.place='乌卡边境'; s.add({will:2,know:2,vit:1}); return '你留下了。第二年开春，农庄的麦子出得比想象中好。'; } },
      { t:'带自己的人走', r:s => { s.flag('reunion_splinter'); s.leaveToRefugee(); s.place='乡下'; s.add({fars:3,fame:1}); return '你带走了十几个人。塔露拉看着你们走，没有拦。'; } }
    ]
  },
{
    id:'reunion_what_you_saw', w:6, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && s.career==='整合运动' && inYears(1098, 1099)(s) && s.age>=16 && (s.has('saw_patriot') || s.has('saw_black_snake')),
    text:s => s.has('saw_black_snake')
      ? '营地里在传那一夜的事，传的版本和你看见的不一样。有人说是一条龙烧了整座塔，也有人说塔上什么也没有。你没说话。'
      : '有人在讲爱国者是怎么倒下的，讲得比你知道的壮烈。你想说不是那样，可你也说不清到底是怎么样的。',
    choices:[
      { t:'把看见的说出来', r:s => { s.add({will:3,fame:2}); return '你说了。听的人沉默了一会儿，说：那也挺好。'; } },
      { t:'什么也不说', r:s => { s.add({fars:3,will:1}); return '你没说。后来那些版本越传越远，你也就懒得再纠正。'; } },
      { t:'离开这群人', r:s => { s.leaveToRefugee(); s.flag('left_reunion'); s.add({fars:2,will:2}); return '你收拾了东西。走的时候，他们还在讲。'; } }
    ]
  },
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
      { t:'退到队伍外面', r:s => { s.leaveToRefugee(); s.flag('left_reunion'); s.add({fars:3,will:1}); return '你退了出来。没有人来问你为什么。'; } }
    ]
  },
{
      id:'ursus_black_snake', w:4, once:true,
      cond:s => s.country==='乌萨斯' && s.year>=1090 && s.age>=14 && (s.career==='整合运动' || s.has('saw_black_snake')),
      text:s => '你在说话，可那句话不是你想说的。它很稳，很有耐心，像蛇在草里挪动。',
      choices:[
        { t:'别让它继续替你说话', r:s => { s.add({will:5,vit:-2}); return '声音停了，但你整夜没敢合眼。'; } },
        { t:'顺着它说下去，看它到底要什么', r:s => { s.add({arts:4,will:-3}); return '你顺着说了下去。它给你看了一点东西：一场下了很多年的雪，一场还没烧起来的火。然后它满意地安静了。'; } },
        { t:'去找人驱它', r:s => { s.add({know:3,fame:1}); if (s.chance(0.3)) { s.add({fame:-2}); return '请来的萨满没敢说话，只是把火灰撒在你门口，走了。'; } return '明白人告诉你，想要对抗它，要有强大的意志。'; } }
      ]
    }
];
