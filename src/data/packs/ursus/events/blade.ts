import type { EventDef } from "../../../../types";
import { atPlace, inYears } from "../../../cond";
import { URSUS_DISTRICTS, placesAt } from "../../../misc";
import { ARMIES } from "../../../armies";

/* 乌萨斯事件：内卫——皇帝留下的刀。少用「人」的写法：编号、指令、校准、处理、记录。 */
export const URSUS_EVENTS_BLADE: EventDef[] = [
{
      id:'ursus_emperor_blade', settlement:['town', 'wild'], w:4, once:true,
      cond:s => s.country==='乌萨斯' && s.year>=1095 && s.age>=16 && (s.stats.vit>=66 || s.stats.arts>=70 || s.infection>=55),
      text:s => '村口那户人家被围了三天。第四天来了一队人，穿黑衣，脸上扣着面具——内卫。他们不喊话，也不听解释，只处理「高危」。其中一个抬头看了你一眼：那不是看人，是在核对名单上有没有你。',
      choices:[
        { t:'退到看不见的地方', r:s => { s.add({will:2,fame:-1}); return '你退到坡后。声音停了以后，那户人家的门还锁着。'; } },
        { t:'趁没人注意，把孩子带走', r:s => { s.add({will:4,fame:2}); if (s.chance(0.3)) { s.add({vit:-8}); s.flag('hunted'); return '你抱走了孩子。此后三年，你总觉得有一道没有表情的视线落在背后。'; } return '孩子在你家地窖里躲了两个月，后来被送去了南边。'; } },
        { t:'去告诉他们人在哪', r:s => { s.add({wealth:2,fame:-5,will:-2}); return '你说完，为首的黑衣人点了下头。当天下午，村子安静得能听见雪落。'; } }
      ]
    },
{
      id:'blade_select', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.stats.will>=78 && s.stats.vit>=62 && s.age>=20 && s.year<=1098,
      text:s => '来的人不穿军装，也没有军衔。档案被翻到最后一页，有人用指节敲了敲桌面。院子里站了一个下午。天黑时，其中一把「刀」开口：从今天起，你没有名字，只有编号。',
      choices:[
        { t:'跟着走', r:s => { s.flag('blade_candidate'); s.add({will:2}); return '你在册子上按了手印。按完，那人把档案抽走，换了一张空白纸。'; } },
        { t:'问一句：要去做什么', r:s => { s.add({know:2,will:2}); if (s.chance(0.5)) { s.flag('blade_candidate'); return '回答只有三个字：清干净。你去了。'; } s.add({fame:-3}); return '他们合上册子走了。第二天，你的档案被退回原部队。'; } },
        { t:'拒绝', r:s => { s.add({will:3,fame:-2}); s.flag('blade_refused'); return '你说不去。没有人劝，也没有人为难你。之后你的调令总往最远的地方走。'; } }
      ]
    },
{
      id:'blade_duty', w:9, once:true, pri:1,
      cond:s => s.career==='内卫' && inYears(1096, 1103)(s) && s.age>=20,
      text:s => '第一次任务是十一个名字。没有原因，没有期限，只有一句：不留记录。带队的刀走在前面，脚步很轻，像在数什么。',
      choices:[
        { t:'按名单走完', r:s => { s.flag('blade_blood'); s.add({will:-4,fame:0,vit:1}); return '你按顺序走完。回来时，编号还在，名字不在了。'; } },
        { t:'从名单上划掉一个', r:s => { s.flag('blade_mercy'); s.add({will:3,fame:-1}); if (s.chance(0.35)) { s.add({vit:-6,fame:-4}); return '你划掉了一个。三个月后，复核的刀来问了你三个问题。'; } return '你划掉了一个。没有人问。那一行空了很久。'; } },
        { t:'把名单烧了，报「目标转移」', r:s => { s.flag('blade_lie'); s.add({will:4,fars:3}); if (s.chance(0.3)) { s.die('被内卫内部处决'); return '谎没有圆住。处理你的刀比你更懂什么叫干净。'; } return '名单烧了。报告写「目标已转移」。复核的人看了你很久，没有追问。'; } }
      ]
    },
{
      id:'blade_trial', w:9, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.has('blade_candidate') && s.career==='军人' && s.age>=20 &&
                (s.year < 1102 || (s.year === 1102 && s.month <= 11)),
      text:s => '旧设施在地下。台上的人被拆开又装回去；能站起来的，就换一张空白档案。轮到你的时候，没有人问你要不要。器械的声音先响起来。',
      choices:[
        { t:'自己走上去', r:s => {
            let hurt = false;
            if (s.chance(0.35)) {
              s.die('死在转化实验的手术台上');
              if (!s.alive) return '骨骼先响了一轮。然后你什么都听不见了。';
              hurt = true;
            }
            s.leaveCareer(); s.setCareer('内卫', 0); s.army = '';
            s.add({ vit: 3, will: 3, fame: -2 });
            return hurt ? '你活下来了，但身体已经不像原来那样听话。他们还是给了你编号。' : '你从台上下来，走路的节律被重新校准过。他们开始叫你「三号」。';
          } },
        { t:'问一句：失败的人去哪了', r:s => {
            s.add({ know: 2, will: 2 });
            if (s.chance(0.4)) { s.flag('blade_refused'); s.add({ fame: -3 }); return '问完，他们把你的档案从名单上抽走。你被调去守仓库。'; }
            let hurt2 = false;
            if (s.chance(0.35)) {
              s.die('死在转化实验的手术台上');
              if (!s.alive) return '没有回答。器械照常响。';
              hurt2 = true;
            }
            s.leaveCareer(); s.setCareer('内卫', 0); s.army = '';
            s.add({ vit: 3, will: 3, fame: -2 });
            return hurt2 ? '他们没有回答，器械也没有停。你活了下来，拿到了编号，也落下了病根。' : '他们没回答，也没有停。你活下来，从此不再问这种问题。';
          } },
        { t:'临阵反悔，翻下台去', r:s => {
            s.flag('blade_refused');
            s.add({ vit: -3, fame: -4, will: 3 });
            if (s.chance(0.3)) { s.flag('wanted'); return '你翻下台，跑出去了。门口的刀没有追，只在册子上写了一个记号。'; }
            return '你跑出去了。没有人追。他们在名单上划掉了你，像划掉一个没到货的编号。';
          } }
      ]
    },
{
      id:'blade_1102', w:14, once:true, pri:3,
      cond:s => s.country==='乌萨斯' && s.year===1102 && ((s.career==='内卫' && s.month>=2) || (s.career==='军人' && s.month===2 && (s.place==='圣骏堡' || s.has('guard')))),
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
      id:'blade_patrol', w:8, once:false,
      cond:s => s.country==='乌萨斯' && s.place==='圣骏堡' && s.career==='内卫' && s.age>=18,
      text:s => '巡夜。宫墙下有人跪着，双手托着一个布包，说要呈给陛下。布包是热的。面甲里只有你自己的呼吸声。',
      cities:['圣骏堡'],
      choices:[
        { t:'打开看', r:s => { s.add({know:3,will:2}); s.expose(6); if (s.risk(0.2)) { s.add({vit:-4}); return '布里是一块还在发热的源石。你封好铅盒；手没有抖。'; } return '是一块还在发热的源石。你把它封进铅盒，编了号。'; } },
        { t:'连人带物押走', r:s => { s.add({will:3,fame:2}); return '你把人押进值房。他一路没喊，只问：陛下还好吗。你没有回答。'; } },
        { t:'照规矩退回', r:s => { s.add({fars:2,will:1}); return '你说：明日再来。他跪了一会儿，起身走了。'; } }
      ]
    },
{
      id:'blade_hunt', w:7, once:true,
      cond:s => s.country==='乌萨斯' && s.career==='内卫' && inYears(1094, 1103)(s) && s.age>=20,
      text:s => '目标：一名失控术师。评级：高危。已烧掉半条街。命令：处理，不留消息。街上的人往两边退，像水让开一块铁。',
      choices:[
        { t:'按命令处理', r:s => { s.add({vit:-3,will:4,fame:1}); if (s.risk(0.3)) { s.die('死在高危单位的火里'); return '你找到了他。火比预估的旺。'; } return '你处理完，按规程把现场也烧干净。报告只有两行。'; } },
        { t:'先疏散周边', r:s => { s.add({fame:3,will:2}); return '你先把人清走，再动手。上面记了一笔：延误。'; } },
        { t:'放他走', r:s => { s.flag('blade_mercy'); s.add({will:-2,fars:3}); return '你放走了他。报告写的是：目标自焚，尸骨无存。'; } }
      ]
    },
{
      id:'blade_shadow', w:7, once:false,
      cond:s => s.country==='乌萨斯' && s.career==='内卫' && s.age>=18,
      text:s => '面甲里出现一段不属于你的声音。它报出你的编号，报出你处理过的人，报出你睡前会想起的一小块地方。你按住手——不是害怕，是校准。',
      choices:[
        { t:'咬住舌头，撑住', r:s => { s.add({will:3,vit:-2}); return '你把自己压回去。嘴里有血。声音退到面甲后面，像一段没删干净的旧记录。'; } },
        { t:'跟它说话', r:s => { s.add({know:3,will:-3}); return '你回答了它。它安静了一会儿，然后换了一种说法。你知道它还会回来。'; } },
        { t:'去找同僚，把事说出去', r:s => { s.add({will:2,fame:-1,fars:2}); return '同僚听完，把面甲转向别处。你注意到他的手指也在敲同一种节奏。'; } }
      ]
    },
{ id:'blade_ledger', w:5, once:false, cond:s => s.country==='乌萨斯' && s.career==='内卫' && s.age>=18,
      text:s => '值房的册子没有名字，只有编号和处理记录。今天轮到你往上写。笔尖落在纸上，声音很轻。',
      choices:[
        { t:'照实写', r:s => { s.add({will:2,know:2}); return '你照实写完。合上册子，手停在封皮上。'; } },
        { t:'少写两笔', r:s => { s.add({will:-2,fars:2}); s.flag('blade_omitted'); return '你省掉一行。册子不会说话，但会记住。'; } },
        { t:'把册子翻回去看', r:s => { s.add({know:3,will:-1}); return '你往前翻。有些编号被划掉了，划得很平。'; } }
      ] },
{ id:'blade_drill', w:5, once:false, cond:s => s.country==='乌萨斯' && s.career==='内卫' && s.age>=18,
      text:s => '操练场只有两把刀。对面那把和你一样，不说话，不列军衔。指令：打到一方倒下。',
      choices:[
        { t:'认真打', r:s => { s.add({vit:2,will:2}); if (s.risk(0.15)) { s.add({vit:-3}); return '你赢了，外壳上多了一道痕。'; } return '你赢了。对方站起来，点了下头——和你的动作一模一样。'; } },
        { t:'留手', r:s => { s.add({fars:2,will:1}); return '你留了手。对方也留了。你们互相看了一眼，像在照镜子。'; } },
        { t:'先问为什么', r:s => { s.add({know:2,fars:1}); return '回答只有一句：总有一天要打真的。'; } }
      ] },
{ id:'blade_watch', w:5, once:false, cities:['圣骏堡'], cond:s => s.country==='乌萨斯' && s.career==='内卫' && s.age>=18,
      text:s => '宫门外站了一整夜。天亮时换班的刀来了，说：昨夜进去三个，出来两个。',
      choices:[
        { t:'照规矩不问', r:s => { s.add({will:2,fars:1}); return '你没有问。'; } },
        { t:'去查出入记录', r:s => { s.add({know:3,will:1}); if (s.risk(0.15)) { s.flag('blade_suspect'); return '记录齐全：进去三个，签字也是三个。你把这件事记在编号后面。'; } return '记录齐全：三个人都有签字。你把它记在编号后面。'; } },
        { t:'和换班的人换一句话', r:s => { s.add({fars:2,fame:1}); return '他想了想，说：别问。面甲下面，他的声音也很平。'; } }
      ] },
{
    id:'blade_aftermath', w:6, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && s.career==='内卫' && inYears(1100, 1103)(s) && s.age>=18 && (s.has('blade_mercy') || s.has('blade_suspect') || s.has('blade_omitted')),
    text:s => s.has('blade_mercy')
      ? '夜里有人敲窗。是那个被从名单上划掉的人。他说有人要动你，名单上有你的编号。'
      : '册子上的事被翻出来。来问话的人不看你，只念纸上的行。念到你的编号时，停了一下。',
    choices:[
      { t:'听他说完', r:s => { s.add({fars:3,know:2}); s.flag('blade_warned'); return '他说完就走。你坐到天亮，把该带的东西收进包里——其实没有多少。'; } },
      { t:'照规矩上报', r:s => { s.add({will:3,fame:1}); return '你写了报告。交上去的时候，手很稳。'; } },
      { t:'什么也不做', r:s => { s.add({will:2,vit:-2}); return '你没有动。冬天很长。你不再需要睡眠，但夜里还是醒着。'; } }
    ]
  },
{
    id:'blade_debts', w:6, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && s.career==='内卫' && inYears(1101, 1103)(s) && s.age>=18 && (s.has('blade_blood') || s.has('blade_lie') || s.has('blade_refused') || s.has('blade_warned')),
    text:s => s.has('blade_warned')
      ? '那句警告应验了一半。有人在查那夜值房的记录。'
      : s.has('blade_refused')
        ? '你推掉的事，后来由别的刀做了。做得比你干净。'
        : s.has('blade_lie')
          ? '你说过的话，现在需要第二句来圆。'
          : '处理过的事多了。你不再洗手——不是洗不干净，是没有那个必要。',
    choices:[
      { t:'去把记录改了', r:s => { s.add({know:3,fars:2,will:-2}); if (s.risk(0.3)) { s.flag('blade_caught'); s.add({fame:-4,wealth:-4}); return '你改了。第二天，册子被收走，换了一本新的。'; } return '你改了。那本册子后来没人再提。'; } },
      { t:'照旧值夜', r:s => { s.add({will:3,vit:-1}); return '你照旧值夜。冬天很长，刀在等指令。'; } },
      { t:'把编号牌放回值房', r:s => { s.add({will:3,know:1,fars:1}); return '你把编号牌放在值房桌上。第二天它还在原处——刀没有「不干了」这一说，只能被收走，或者被用坏。'; } }
    ]
  },
{
      id:'blade_chernobog', w:16, once:true, pri:4, month:12, must:1096,
      cond:s => s.country==='乌萨斯' && s.career==='内卫' && s.year===1096 && s.age>=18,
      text:s => '十二月，南边传来消息：一座城市的天没亮。命令只有一行：保住档案，别让任何一页落到整合运动手里。',
      choices:[
        { t:'进城，先找档案库', r:s => { s.place='切尔诺伯格'; s.flag('blade_chernobog'); s.add({know:3,will:2}); if (s.risk(0.3)) { s.add({vit:-6}); return '档案库烧了一半。你把剩下的塞进箱子，箱子很沉。'; } return '档案库还没有被翻过。你把关键几页抽出来，剩下的按规程烧了。'; } },
        { t:'守住动力区，等人来', r:s => { s.place='切尔诺伯格'; s.flag('blade_chernobog_hold'); s.add({fame:3,will:4,vit:-3}); if (s.risk(0.35)) { s.die('死在切尔诺伯格的动力区'); return '动力区的灯一盏盏灭下去。你没有退。'; } return '你守到第三天。来的是清场队，不是敌人。'; } },
        { t:'绕开主路，先把编号名册送出去', r:s => { s.place='乡下'; s.flag('blade_chernobog_list'); s.add({fars:4,will:2}); return '你没有进城。名册送到了城外的临时安置点，薄薄几页，比一座城重。'; } }
      ]
    },
{
      id:'blade_talulah', w:9, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.career==='内卫' && inYears(1096, 1098)(s) && s.age>=20,
      text:s => '任务：一个红龙。地点在移动城市的旧工业区，目标身边有人，也有雾。命令写着「活口优先」，后面又补了一句：「若不可控，处理」。',
      choices:[
        { t:'按命令推进，先清外围', r:s => { s.flag('blade_talulah'); s.add({fame:3,will:3}); if (s.risk(0.4)) { s.add({vit:-8}); return '外围清完了。雾里那个影子比报告里高。你没有追进去。'; } return '你推进到旧厂房。目标已经不在那里，只留下一段烧焦的墙。'; } },
        { t:'不追她，先把名单上的人带走', r:s => { s.add({know:3,will:2,fame:-1}); return '你带走了三个名字。塔露拉的消息后来从别的渠道传回来。'; } },
        { t:'放走一个替她带路的人', r:s => { s.flag('blade_talulah_mercy'); s.add({fars:3,will:2}); if (s.risk(0.35)) { s.add({fame:-4,vit:-4}); return '那个人回头看了你一眼。几天后，复核的刀找上门。'; } return '那个人走进雾里。你没有上报。'; } }
      ]
    },
{
      id:'blade_patriot', w:9, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.career==='内卫' && inYears(1097, 1098)(s) && s.age>=20,
      text:s => '目标是一个温迪戈，整合运动的指挥官。前线报告说他一个人挡住了一条街。给你的命令是：不必带回尸体，只要确认他停下。',
      choices:[
        { t:'调重弩，按死角推', r:s => { s.flag('blade_patriot'); s.add({fame:4,will:3,vit:-3}); if (s.risk(0.45)) { s.die('死在爱国者的长兵器下'); return '你们推到最后一道街口。他还在那里。'; } return '他停下来了。你们没有靠近去确认。'; } },
        { t:'让普通连队先上，自己观察', roles:['soldier'], r:s => { s.add({know:2,fars:3,fame:-2}); return '连队上去了。你记下了他每一次抬手。后来那些记录被收走。'; } },
        { t:'违令，先撤走还活着的人', r:s => { s.flag('blade_patriot_mercy'); s.add({will:4,fame:-3}); if (s.risk(0.3)) { s.add({vit:-6,fame:-4}); return '你撤走了一半人。回头时，那条街已经平了。'; } return '你撤走了还活着的人。报告上写：目标未确认。'; } }
      ]
    },
{
      id:'blade_rebel_legion', w:9, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.career==='内卫' && s.year===1102 && s.month>=2 && s.age>=20,
      text:s => '命令短得像一张旧纸：有一支不肯换番号的军团正在向首都靠拢，处理掉。你认得那个番号——它曾经也是帝国的。',
      choices:[
        { t:'按命令截住他们', r:s => { s.flag('blade_rebel'); s.add({fame:4,will:3,vit:-4}); if (s.risk(0.35)) { s.die('死在旧军团的阵地前'); return '对面先开了火。你倒下时，看见他们的旗还是旧的。'; } return '你截住了他们。番号被从册子上划掉，没有人再提。'; } },
        { t:'先劝降，再动手', r:s => { s.add({know:3,fars:2,will:2}); if (s.risk(0.25)) { s.die('死在旧军团的阵前'); return '你走到半路，对面有人先动了手。'; } s.flag('blade_rebel_talk'); return '有一半人放下了武器。另一半人没有。'; } },
        { t:'把命令压下去，晚两天再报', r:s => { s.flag('blade_rebel_delay'); s.add({will:-2,fars:3}); if (s.risk(0.3)) { s.add({fame:-5}); return '晚两天改变不了什么。复核的人记住了你的编号。'; } return '晚两天，那支军团已经不在了。'; } }
      ]
    },
{
      id:'blade_collapsal', w:8, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.career==='内卫' && inYears(1099, 1103)(s) && s.age>=20,
      text:s => '北方的观测点失联了三天。最后传回来的画面里，雪在往天上落。你的命令是：去看一眼，确认那不是天灾。',
      choices:[
        { t:'一个人进去，按规程记录', r:s => { s.flag('blade_collapsal'); s.add({know:4,will:4,vit:-4}); if (s.risk(0.4)) { s.die('消失在北方的雪里'); return '你记录到第七分钟。第八分钟，记录也停了。'; } return '你出来了。报告只有一句：不是天灾。'; } },
        { t:'带一队人，把观测点烧掉', r:s => { s.add({fame:2,will:2,vit:-2}); if (s.risk(0.25)) { s.add({vit:-8}); return '火烧起来的时候，雪停了。你们没有回头。'; } s.flag('blade_collapsal_burn'); return '观测点烧了。地下的东西没有出来。'; } },
        { t:'在边界停下，不进去', r:s => { s.add({fars:3,will:-2}); return '你在边界站了一夜。第二天，雪把脚印盖住了。'; } }
      ]
    },
{
      id:'blade_after_empire', w:16, once:true, pri:4, month:4,
      cond:s => s.country==='乌萨斯' && s.career==='内卫' && inYears(1102, 1103)(s) && s.age>=20,
      text:s => '新乌萨斯的告示贴到了旧宫门外。旧编号还挂在册子上，册子已经没有人收了。你站在阶前，刀还在手里；这一次，没有命令。',
      choices:[
        { t:'走进雪原深处', r:s => { s.die('走进雪原深处，没有回来', true); return '你把刀留在阶前，往北走。雪很快盖住了脚印。'; } },
        { t:'把刀留在阶前，去新军登记', r:s => { s.retireBlade(); s.setCareer('军人',0); s.flag('blade_new_ursus'); s.add({will:3,fame:1}); return '登记的人看了你的旧编号，又看了一眼你的脸。他收下了那把刀。'; } },
      ]
    }
  ];
