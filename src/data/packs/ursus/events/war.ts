import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../cond";
import { URSUS_DISTRICTS, placesAt } from "../../../misc";
import { ARMIES } from "../../../armies";

export const URSUS_EVENTS_WAR: EventDef[] = [
{
      id:'ursus_rebellion', w:7, once:true,
      cond:s => s.country==='乌萨斯' && inYears(1074, 1076)(s) && s.age>=10,
      text:s => s.career === '军人'
        ? '第六集团军反了，围攻圣骏堡。命令下来，让你所在的部队去守南门。传令兵说完就走了，没等任何人回答。'
        : '第六集团军反了，围攻圣骏堡。城外的路被封了，粮价一天三跳，街上的人都在打听哪边能赢。你只知道，今年的税照收。',
      choices: s => s.career === '军人' ? [
        { t:'守南门', r:st => { st.add({vit:-3,will:3,fame:3}); if (st.chance(0.25)) { st.die('死在大叛乱中的圣骏堡南门'); return '你没有守到最后。'; } return '你守住了。战后清点，你们连只剩一半人。'; } },
        { t:'夜里带人走', r:st => { st.add({fars:3,will:2,fame:-5}); st.flag('deserter'); st.setCareer('流民',0); return '你带着七个人往北走。军籍上你们从此是「失踪」。'; } },
        { t:'跟着第六集团军干', r:st => { st.add({fame:2,will:-2,vit:-2}); if (st.chance(0.35)) { st.die('作为叛军的一员，被清算在城墙下'); return '叛乱被镇压，你没有走脱。'; } return '你赌了一把。叛乱最后被镇压，你活了下来，从此学会了不赌。'; } },
        { t:'装病，留在后方修工事', r:st => { st.add({will:2,vit:-1,fame:-1}); return '你留在了后方，每天搬石头、修墙、听前线的炮声。部队回来的时候，少了很多人。'; } }
      ] : [
        { t:'把粮藏起来', r:st => { st.add({fars:2,will:3,wealth:-1}); if (st.chance(0.25)) { st.flag('wanted'); return '粮藏进了地窖。第三天，征粮的人来了，把家里翻了一遍。'; } return '你把粮藏进了地窖。那年冬天，村里饿死的人比你记得的少。'; } },
        { t:'去城门口看', r:st => { st.add({know:2,will:1}); if (st.chance(0.2)) { st.add({vit:-3}); return '你挤到前面，被溃兵撞倒，踩了几脚。爬起来时，城门已经换了旗。'; } return '你远远看着。鼓声、烟火、传令的人。谁赢了，你在三天后才知道。'; } },
        { t:'跟着队伍走，管饭就行', r:st => { st.setCareer('军人',0); st.add({vit:2,will:1}); if (st.chance(0.3)) { st.die('被编进一支后来被清算的部队'); return '你被编进去了。那支部队后来被清算，你没能回家。'; } return '你被编进了一支守备队。打了三年，你学会了一件事：站远一点。'; } }
      ]
    },
{
      id:'ursus_infected_enlist', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.infected && s.age>=16 && s.age<=30 && !s.career && !s.has('deserter'),
      text:s => '征兵告示贴在墙上，底下多了一行小字：感染者不得应征。你把手缩进袖子，盖住手背上的结晶。',
      choices:[
        { t:'瞒下去，去报名', roles:['civilian','student','noble','infected','retired'], r:s => { s.flag('hidden_infected'); s.setCareer('军人',0); s.add({fars:2,will:3}); if (s.chance(0.25)) { s.add({vit:-5}); return '你过了体检——那位医生看了一眼你的手，把单子翻了过去。你成了一名士兵，也成了一个随时会爆的雷。'; } return '你混进去了。同班的人只觉得你总是穿长袖。'; } },
        { t:'算了，回去', r:s => { s.add({will:2,know:1}); return '你把告示看完了，转身回家。这一年镇上走了七个人，回来的有三个。'; } },
        { t:'去举报另一个隐瞒的人', r:s => { s.add({wealth:1,fame:-4}); s.flag('informer'); return '你说了一个名字。第二天他就不在镇上了，你拿到了赏钱。'; } }
      ]
    },


















    
    

{
    /* 1102 年一月的泽尔格勒之战是史实：只要你在这个身份/地点里，就一定会撞上它（不该靠抽签）。 */
    id:'zerograd_joint_entry', w:12, once:true, pri:2, must:1102, month:1, jobs:['整合运动','矿工','工人','起义矿工','图林追随者'],
    /* 三种身份并列：塔露拉旗下的整合成员 / 城里的矿工工人 / 图林队伍的人。
       矿工一线要求在北原到新城一带；整合与图林本来就是流动队伍，不额外卡地点。 */
    cond:s => s.country==='乌萨斯' && s.age>=16 && s.year===1102 && s.month===1
      && (
        (s.career==='整合运动' && s.has('talulah'))
        || (s.career==='图林追随者')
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
      id:'ursus_tulin', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && ((s.year===1101 && s.month>=12) || (s.year===1102 && s.month<=2)) && s.age>=16 && careerIn(['矿工','流民','拾荒','整合运动','游击队员'])(s),
      text:s => '队伍里那个女孩说自己叫图林。有人笑，说图林是个死人，是个传说。她说不——图林是一个位置，谁站在那里，谁就是图林。',
      choices:[
        { t:'跟着她走', r:s => { s.setCareer('图林追随者',0); s.flag('tulin'); s.add({fame:4,will:4,vit:-2}); return '你跟着她走了。她走路很快，说话时下巴抬着，一句是一句。'; } },
        { t:'问她真名', r:s => { s.add({know:3,fame:1}); return '她看了你一眼，说：我叫米拉娜。'; } },
        { t:'不信，走开', r:s => { s.add({will:2}); return '你走了。后来你再听到这个名字时，它已经印在传单上了。'; } }
      ]
    },
{
      id:'blade_1102', w:14, once:true, pri:3,
      cond:s => s.country==='乌萨斯' && s.year===1102 && ((s.career==='内卫' && s.month>=2 && s.month<=3) || (s.career==='军人' && s.month===2 && (s.place==='圣骏堡' || s.has('guard')))),
      text:s => s.career==='内卫'
        ? '指令到了：回圣骏堡，守皇宫。传令的人念完就收起纸，自己也在收拾东西。城里在换主人；刀不需要知道换的是谁。'
        : '命令到了：回圣骏堡，守皇宫。传令的人念完就收起纸，自己也在收拾东西。城里在换主人，当兵的只知道该站在哪。',
      choices:[
        { t:'回圣骏堡', r:s => { s.place='圣骏堡'; s.startCampaign('blade_camp'); s.add({will:2}); return '你回了城。岗哨换了面孔，宫墙没有换。'; } , when:s => s.place!=='圣骏堡' },
        { t:'进宫，守在阶前', r:s => { s.startCampaign('blade_camp'); s.add({will:2}); return '你进了宫。阶前已经站满了人。'; } , when:s => s.place==='圣骏堡' },
        { t:'说自己在外面有任务', r:s => { s.add({fars:2,will:1}); return '你说有任务。传令的人看了你一眼，把纸收回去，没再问。'; } }
      ]
    },
{
      id:'ursus_purity', w:7, once:true,
      cond:s => s.country==='乌萨斯' && s.infected && s.year<=1102 && s.age>=18 && careerIn(['军人','术师'])(s),
      text:s => '部队做了一次例行筛查。名单贴在连部门口，你的名字在最后一页，后面画了个圈。',
      choices:[
        { t:'连夜走', r:s => { s.exile(); s.add({will:3,fame:-2,wealth:-2}); s.leaveCareer(); s.setCareer('流民',0); s.flag('deserter'); return '你把军装脱下来叠好，放在床板上，然后走了。哨兵看见了你，但没喊。'; } },
        { t:'去找长官', r:s => { s.add({will:1}); if (s.chance(0.4)) { s.add({vit:-6,wealth:-2}); s.setCareer('矿工',0); return '他听完，写了一张条子。你被除名，送去了矿上的劳役队。'; } s.setCareer('流民',0); return '他叹了口气，把名单压了三天。三天后名单还是交上去了，但他替你改成了「退伍」。'; } },
        { t:'主动交还装备', r:s => { s.setCareer('流民',0); s.add({will:3,wealth:-2,fame:1}); return '你把械交到军械库，签了字。走出营门的时候，没人看你一眼。'; } }
      ]
    }
];
