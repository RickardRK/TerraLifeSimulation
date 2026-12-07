import type { EventDef } from '../../../../../../types';
import { atPlace, inYears } from '../../../../../cond';
import { ARMIES } from '../../../../../armies';

export const URSUS_CAREER_SOLDIER: EventDef[] = [
{
      id:'blade_select', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.stats.will>=68 && s.stats.vit>=58 && s.age>=20 && s.year<=1098,
      text:s => '来的人不穿军装，也没有军衔。档案被翻到最后一页，有人用指节敲了敲桌面。院子里站了一个下午。天黑时，其中一把「刀」开口：从今天起，你没有名字，只有编号。',
      choices:[
        { t:'跟着走', r:s => { s.flag('blade_candidate'); s.add({will:2}); return '你在册子上按了手印。按完，那人把档案抽走，换了一张空白纸。'; } },
        { t:'问一句：要去做什么', r:s => { s.add({know:2,will:2}); if (s.chance(0.5)) { s.flag('blade_candidate'); return '回答只有三个字：清干净。你去了。'; } s.add({fame:-3}); return '他们合上册子走了。第二天，你的档案被退回原部队。'; } },
        { t:'拒绝', r:s => { s.add({will:3,fame:-2}); s.flag('blade_refused'); return '你说不去。没有人劝，也没有人为难你。之后你的调令总往最远的地方走。'; } }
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
      id:'ursus_officer', w:7, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.careerTier<=1 && s.age>=18 && s.age<=30,
      text:s => '军官学校的名额下来了：一半按血统，一半按战功。你在那一半里，但不知道是哪一个一半。',
      choices:[
        { t:'去考', r:s => { s.add({know:3,will:2}); if (s.chance(0.45)) { if (s.careerTier < 3) s.careerTier++; s.add({fame:2}); return '你考上了，回来就是高一档的军官。第一次穿上带肩章的制服时，你想起家里的门房也这样站过。'; } s.add({vit:-2}); return '你没考上。教官说你「差点」，差在哪他没说。'; } },
        { t:'托人递话', r:s => { s.add({wealth:-3,fame:2}); if (s.careerTier < 3) s.careerTier++; return '名额是买来的，这一点你清楚，卖的人更清楚。回来的时候，你已经比同批人高一档。'; } },
        { t:'不去，留在连队里', roles:['soldier'], r:s => { s.add({fame:2,will:3}); return '你留在了连队。后来那些去了学校的人，成了你的上司。'; } }
      ]
    },
{
      id:'ursus_army_pick', w:9, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && !s.army && s.age>=18,
      text:s => '军务处的人翻着册子，问你有没有想去的地方。他说得客气，但笔尖一直悬着没落。',
      choices: s => {
        const pool = ARMIES.slice(1).filter(a => !a.until || s.year <= a.until);   // 中央集团军不随便给人挑；已裁撤的不再出现
        const pick3 = [];
        while (pick3.length < 3) {
          const a = pool[Math.floor(s.rng() * pool.length)];
          if (!pick3.includes(a)) pick3.push(a);
        }
        const out = pick3.map(a => ({
          t: '申请' + a.id + '（' + a.trait + '）',
          r: st => { st.army = a.id; st.add({ will: 1 }); return '你被分到了' + a.id + '。' + a.desc; }
        }));
        out.push({ t: '随便，听调遣', r: st => {
          const alive = ARMIES.filter(x => !x.until || st.year <= x.until);
          const a = alive[Math.floor(st.rng() * alive.length)];
          st.army = a.id; st.add({ fame: 1 });
          return '你被分到了' + a.id + '。' + a.desc;
        } });
        return out;
      }
    },
{
      id:'ursus_army_first', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.year===1102 && s.age>=20,
      text:s => '第一集团军在乌萨斯中部的荒野里试一种新东西。你们连被调去外围警戒，离得够远，也够近，能看见那道白光。',
      choices:[
        { t:'记住白光的样子', r:s => { s.place='乡下'; s.add({know:4,will:2}); return '白光之后，那边安静了很久。后来通报说试验「达到了预期」。'; } },
        { t:'问一句：拿什么做的', r:s => { s.place='乡下'; s.add({will:2,fame:-2}); if (s.chance(0.3)) { s.add({vit:-4}); return '问话的人当场被带走了。你学乖了，剩下的连着咽了三天。'; } return '老兵低声说：别问，问就是不关你的事。'; } },
        { t:'趁乱离队，去看现场', r:s => { s.place='乡下'; s.add({fars:3,know:3}); if (s.chance(0.35)) { s.add({vit:-6}); s.expose(8); return '你走得太近了。回来后咳了半年，军医给你记了个「训练伤」。'; } return '现场什么都没有，只有一圈烧黑的石头。'; } }
      ]
    },
{
      id:'ursus_army_fifth', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.army==='第五集团军' && s.age>=18 && s.year===1102 && s.month>=2,
      text:s => '报纸头版登着一条红字：「第五集团军擅动，出兵占领奥姆斯卡」。营里没人解释这件事。上头的说法是奉命行事，可调令的编号对不上。',
      choices:[
        { t:'照命令进驻', r:s => { s.add({vit:1,will:2,fame:2}); return '你们进了奥姆斯卡。城里的人看着你们，像看一支不知道自己来干什么的军队。'; } },
        { t:'给家里写信', r:s => { s.add({will:2,fame:-1}); return '信寄不出去。你把它叠好，塞进了内衬。'; } },
        { t:'趁夜色脱离队伍', r:s => { s.add({fars:3,will:2,fame:-4}); s.leaveCareer(); s.setCareer('流民',0); s.flag('deserter'); return '你走的时候，营火还在。第二天他们大概会当你死了。'; } }
      ]
    },
{
      id:'army_bloodpeak', w:6, once:true, army:['第六集团军'],
      cond:s => s.country==='乌萨斯' && s.career==='军人' && inYears(1076, 1078)(s) && s.age>=18,
      text:s => '你们驻在血峰的旧战场上。雪化一层，露出下面一层；再化一层，又露出下面一层。收尸队一年来两次。',
      choices:[
        { t:'按命令把阵地修起来', roles:['soldier'], r:s => { s.add({vit:3,fame:3,will:-2}); return '你们在旧阵地上又挖了一遍。挖出来的东西没人愿意细看，都埋回去了。'; } },
        { t:'夜里带人下去看', r:s => { s.add({fars:3,know:2}); if (s.chance(0.3)) { s.add({vit:-6}); return '你们在雪里挖了半夜，挖出一整排没来得及撤的人。你把他们的编号抄了下来。'; } return '你只找到几块军牌。带回去，交给了文书。'; } },
        { t:'装病留在后方', r:s => { s.add({will:1,fame:-3,fars:1}); return '你留在了营地。收尸队回来的时候，你帮着烧了三天热水。'; } }
      ]
    },
{
      id:'army_dissolved', w:8, once:true, pri:1, after:['E:ursus_rebellion'],
      cond:s => s.country==='乌萨斯' && s.career==='军人' && ['第六集团军','第八集团军'].includes(s.army) && inYears(1076, 1078)(s),
      text:s => ['第六集团军','第八集团军'].includes(s.army)
        ? '大叛乱平定之后，清算轮到番号了。你们军旗被收走，营门口挂了新牌子：本番号裁撤。上头发了三条路，让各人自己挑。'
        : '大叛乱之后，全军整编。你们的番号没被裁，但营里来了新的参谋、新的册子，老兵被要求重新登记一次。',
      choices:[
        { t:'接受改编', r:s => { s.army = ['第六集团军','第八集团军'].includes(s.army) ? '第二集团军' : s.army; s.add({will:2,fame:-1}); return '你签了字。新的番号念起来很别扭，老兵们私下还是报旧番号。'; } },
        { t:'退役，回地方', r:s => { s.setCareer('流民',0); s.add({will:3,wealth:-1}); return '你脱了军装。走出营门的时候，有人在身后把军旗叠好，一声不响。'; } },
        { t:'替旧番号讨个说法', roles:['soldier'], r:s => { s.add({fame:2,will:3}); if (s.chance(0.35)) { s.add({vit:-4,fame:-2}); return '你去递了状子。三天后有人来找你谈话，谈完你就被送去北方「休养」。'; } return '你递了状子，没人回。第二年，那块新牌子也旧了。'; } }
      ]
    },
{
      id:'chain_ursus_coup', w:8, once:true, pri:1, month:3, must:1102, before:['Y1104'],
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.year===1102 && s.age>=20 && s.fired.has('ursus_capital_falls') &&
                (s.place==='圣骏堡' || ['中央集团军','第五集团军','第三集团军'].includes(s.army)),
      text:s => '三月，城里的旗子已经换过一轮。沃尔金娜公爵的卫戍没有拦，皇女的车驾从宫里出来，沿街的人跪了一半。命令还没下来，城里已经分成三边：中央军、纳斯塔霞的人、看风向的。',
      choices:[
        { t:'跟着中央军，守皇宫', roles:['soldier'], r:s => { s.add({fame:3,will:3,vit:-2}); s.flag('coup_loyal'); s.startCampaign('capital_coup'); if (s.chance(0.4)) { s.add({vit:-6}); return '你们守到第二天中午。援军没来，来的是劝降的人。'; } return '你们守住了皇宫。三天后，命令换了个签发的名字。'; } },
        { t:'跟着纳斯塔霞的人，走进广场', roles:['soldier'], r:s => { s.add({fame:4,will:2}); s.flag('coup_rebel'); s.startCampaign('capital_coup'); if (s.chance(0.35)) { s.add({vit:-5}); return '你走在纳斯塔霞的人里，前面的人被打倒了，后面的人接着走。'; } return '你站在广场上，听见有人念一份名单。名单上没有你。'; } },
        { t:'按兵不动，等命令', r:s => { s.add({know:3,fars:2,fame:-2}); return '你把营门关了一整天。晚上，两边都派人来问你的意思。你说：等命令。'; } }
      ]
    },
{
      id:'soldier_zerograd', w:9, once:true, pri:1, month:1,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.year===1102 && s.age>=18 && atPlace(['泽尔格勒', '圣骏堡', '新城', '布列斯克'])(s),
      text:s => '一月二十日，你们连奉命进入泽尔格勒。命令写得很干净：维持秩序，协助清点。进城的时候，街上几乎没有人抬头看你们。',
      choices:[
        { t:'跟着连队进城', roles:['soldier'], r:s => { s.place='泽尔格勒'; s.startCampaign('zerograd'); s.add({will:2}); return '你们进了城。城门在身后关上，声音很轻。'; }},
        { t:'申请留守城外', r:s => { s.add({fars:2,know:1}); return '你留在城外的接驳区。里面的消息，你只从送伤员的车夫嘴里听到。'; } },
        { t:'申请调离，去别的驻地', r:s => { s.place='乡下'; s.add({know:2,fame:-1}); return '调令批下来了。你被派去一个没什么事的地方，也就没赶上那几天。'; } , when:s => s.place!=='乡下' },
        { t:'趁进城前脱队', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:2}); return '你在夜里走了。后来的事，你在别处听说的。'; } }
      ]
    },
{
      id:'army_sixth_after_bloodpeak', w:6, once:true, army:['第六集团军'],
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.army==='第六集团军' && inYears(1074, 1078)(s) && s.age>=18,
      text:s => '第一师团从血峰撤下来的时候，还能站着的不到三成。番号还挂着，人已经补不齐了。上面派来的人只说了一句：将军的事，不许再提。',
      choices:[
        { t:'把剩下的人拢起来', r:s => { s.add({will:3,fame:2,vit:-1}); return '你把还认得的名字一个个点过。点到后来，只剩下编号。'; } },
        { t:'打听将军的下落', r:s => { s.add({know:2,fars:3}); s.flag('heard_khagan'); return '有人低声说：他往北去了。说完就不肯再开口。'; } },
        { t:'申请调走', r:s => { s.add({fars:2,wealth:-1}); return '调令下来了。你走的那天，营里没几个人来送。'; } }
      ]
    },
{
      id:'army_zerograd_1102', w:6, once:true, army:['第一集团军','第四集团军'],
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.place==='泽尔格勒' && s.year===1102 && s.month===1 && s.age>=18,
      text:s => '泽尔格勒的封锁线拉到了城外。第四集团军的战争术师站在队列后面，第一集团军的人在前面设卡。上面说要清一遍，具体清什么，没人讲。',
      choices:[
        { t:'照命令设卡', r:s => { s.add({will:2,fame:1}); return '你们把卡设好。过路的人排成一条长队，一个个被翻过。'; } },
        { t:'放走看着不像的', r:s => { s.add({fars:3,will:1,fame:-1}); return '你放过去几个。后面的人没说话，只是把你的编号记了下来。'; } },
        { t:'去问术师要做什么', r:s => { s.add({know:3,will:-1}); return '术师看了你一眼，说：你不需要知道。'; } }
      ]
    },
{
      id:'army_zamoles_1102', w:7, once:true, army:['中央集团军'],
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.year===1102 && s.month>=1 && s.month<=3 && s.age>=18,
      text:s => '命令是护送。车队往扎莫列斯去，那里有编制还完整的第九师团。一路上没人说目的地叫什么，只说要快。',
      choices:[
        { t:'跟着车队走到底', r:s => { s.add({vit:-2,will:3,fame:2}); return '到了扎莫列斯，城门关上。你们被安排在城墙上，等着下一道命令。'; } },
        { t:'问一句我们在护谁', r:s => { s.add({know:2,fars:2,will:-2}); return '没人回答。问的人被调去了最前面的车。'; } },
        { t:'趁夜脱队', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.flag('deserter'); s.add({fars:3,will:2}); return '你在半路下了车。车队继续往前，没有停。'; } }
      ]
    },
{
      id:'army_second_noble', w:6, once:true, army:['第二集团军'],
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.army==='第二集团军' && inYears(1098, 1102)(s) && s.age>=18,
      text:s => '营里的军官多半有姓。作战会议上，他们先谈家里的地，再谈前线的事。轮到你说话时，屋里安静了一下。',
      choices:[
        { t:'只说该说的', r:s => { s.add({will:2,know:1}); return '你把话说完。没人接，也没人反驳。'; } },
        { t:'顶回去', r:s => { s.add({fame:2,will:2,vit:-2}); return '你说完，一个年轻军官笑了一声。散会后，有人在你背后推了一把。'; } },
        { t:'去结交他们', r:s => { s.add({fame:1,wealth:-2,know:2}); return '你请了几次酒。他们记住了你的名字，也记住了你出得起酒钱。'; } }
      ]
    },
{
      id:'army_seventh_border', w:6, once:true, army:['第七集团军'],
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.army==='第七集团军' && inYears(1097, 1102)(s) && s.age>=18 && atPlace(['乌卡边境','乡下','无名小镇','无名村庄','苔原'])(s),
      text:s => '第七集团军守的这一段，对面不是军队，是整合运动。打法是新的：他们不列阵，白天散在村子里，夜里聚起来。',
      choices:[
        { t:'按老办法清村', r:s => { s.add({vit:-2,fame:2,will:-2}); return '你们清了三座村子。清完之后，那一带再没人给你们指路。'; } },
        { t:'试着抓活的', r:s => { s.add({know:3,will:2,fars:2}); return '你们抓了两个。审了三天，一个人只说他原来在军需处管账。'; } },
        { t:'只守不出去', r:s => { s.add({will:1,fame:-1}); return '你们守着线。对面也不来碰，就这么耗着。'; } }
      ]
    },
{
      id:'ursus_army_fourth', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && inYears(1095, 1096)(s) && s.age>=20,
      text:s => '第四集团军把你们连临时借调过去维持矿区秩序。那地方离你的驻地很远，坐了三天的车。矿上的人已经三个月没领到工钱，也没领到药。',
      choices:[
        { t:'把门口守住，不许进出', r:s => { s.add({fame:2,will:-3,wealth:1}); return '你守了两个月。墙上多了很多刻痕，没人去数。'; } },
        { t:'睁一只眼，让运药的车进去', r:s => { s.add({will:4,fame:-2}); if (s.chance(0.35)) { s.add({vit:-5}); return '车被查了，你挨了一顿。药还是进去了，分到了谁手上不知道。'; } return '车进去了。矿上的人后来见了你会点头。'; } },
        { t:'跟着矿上的人一起闹', r:s => { s.leaveCareer(); s.setCareer('矿工',0); s.flag('mutiny'); s.add({fame:4,will:4,fars:2}); return '你把军装脱了。第四集团军后来把这件事叫「哗变」；你没有去找整合运动，只留在矿上。'; } }
      ]
    },
{
      id:'army_civil_fire', w:6, once:true,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && inYears(1077, 1080)(s) && s.age>=18,
      text:s => '大叛乱之后，军队开始清洗。有人来查你当年在哪个番号，问得很细。你的名字在名单的第四页，理由是「曾与叛军同处一地」。',
      choices:[
        { t:'照实说', r:s => { s.add({will:3,fame:1}); if (s.chance(0.3)) { s.add({vit:-4}); return '你说的和记录对不上。他们让你在禁闭室里待了半个月，最后放了出来。'; } return '你说完了。记录的人合上册子，说：可以了。'; } },
        { t:'把责任都揽到自己身上', r:s => { s.add({will:5,fame:-3}); if (s.chance(0.4)) { s.setCareer('流民',0); s.flag('purged'); return '你被除名，送去矿上。你带过的人，一个都没被牵连。'; } return '他们没信。但也没再往下查。'; } },
        { t:'连夜离开乌萨斯', r:s => { s.exile(); s.leaveCareer(); s.setCareer('流民',0); s.flag('deserter'); s.add({will:3,fars:2,fame:-2}); return '你过了边境。第六集团军的名册上，你的那一行被划掉了。'; } }
      ]
    },
{
      id:'chain_ursus_commander', w:7, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.careerTier>=3 && s.age>=28 && s.year<=1102,
      text:s => '军务处把你叫去，桌上摊着一张番号表。有人要退，有人要被换掉。他们问你：哪一个你带得动。',
      choices:[
        { t:'要一个满编的', r:s => { s.add({fame:5,wealth:3,will:3}); s.flag('army_command'); return '你拿到了一个满编集团军。番号写在纸上，纸很轻。第二天，任命状上写的是「集团军司令」。这个位置，帝国一共只有七个。'; } },
        { t:'要一个打残的', r:s => { s.add({fame:3,will:5,vit:-1}); s.flag('army_command'); return '你挑了一个打残的番号。军务处的人愣了一下，说：这个没人要。你说：我要。任命状上照样写着「集团军司令」。'; } },
        { t:'推了，说自己带不动', r:s => { s.add({will:2,know:2,fame:-1}); return '你推了。走出军务处，雪正在下。你想，这大概是你这辈子最清醒的一次。'; } }
      ]
    },
{
      id:'army_bloodpeak_1072', w:14, once:true, pri:3, month:9, must:1072,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.age>=18,
      text:s => '东边的消息一天比一天坏。军务处把你们连的番号从后备册子上划掉，写进了增援名单。',
      choices:[
        { t:'跟着增援上去', r:s => { s.add({will:2,fame:1}); s.startCampaign('bloodpeak'); return '你们上了车。车往东开，越开越冷。'; } },
        { t:'找理由留在后方', r:s => { s.add({fars:3,will:1,fame:-2}); return '你留在了后方。后来补进来的名单上，你的名字被划掉了。'; } },
        { t:'先给家里写一封信', r:s => { s.add({will:2,know:1}); return '你写了信，没有寄出去。信纸后来跟军装一起收进了箱子。'; } },
      ]
    },
{
      id:'army_rebellion_1074', w:12, once:true, pri:3, month:12, must:1074,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.age>=18,
      text:s => '1074 年冬，第六集团军占领格里高利省，处死省议会，随后向都城开拔。命令传到你们营：收拾行装，跟第六集团军走。',
      choices:[
        { t:'按命令随军开拔', r:s => { s.add({fame:2,will:2,vit:-1}); s.startCampaign('rebellion'); return '你们连夜出发。路上的雪很硬，没有人说话。'; } },
        { t:'把消息送给第五集团军', r:s => { s.add({fars:3,will:3,fame:-2}); s.flag('rebellion_report'); if (s.chance(0.3)) { s.add({vit:-5}); return '你绕小路把信送了出去。回营时，营门口已经换了岗。'; } return '信送到了。你不知道它最后落在谁手里。'; } },
        { t:'称病留在营地', r:s => { s.add({fars:2,will:1,fame:-1}); return '你留在了营地。前线的消息一天比一天乱。'; } }
      ]
    },
{
      id:'army_rebellion_1077', w:12, once:true, pri:3, month:4, must:1077,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.age>=18,
      text:s => '大叛乱平定后的第一年，清算名单换过几茬。城里封了路，军务处那边也不让人靠近。',
      choices:[
        { t:'按命令进城', r:s => { s.add({will:2,fame:1,vit:-1}); return '你进了城。街上的人看见你们，都把门关上了。'; } },
        { t:'称病留下', r:s => { s.add({fars:3,will:2,fame:-2}); return '你称病留在了营里。城里的消息，你是从运粮的人嘴里听说的。'; } },
        { t:'去找家里人，先把他们送走', r:s => { s.add({will:3,fars:2,wealth:-2}); return '你把家里人送出了城。回来的时候，营门口换了岗。'; } },
      ]
    },
{
      id:'ursus_army_third', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.army==='第三集团军' && s.age>=20,
      text:s => '第三集团军的人一年有半年在边境。这次的任务是围一个山谷——地图上没名字，通报里叫「污染源」。',
      choices:[
        { t:'按命令推进', r:s => { s.add({fame:3,will:-2,vit:-2}); s.flag('purged'); return '山谷清干净了。你记住的是雪地上那些没被带走的鞋。'; } },
        { t:'放走一部分', r:s => { s.add({will:4,fame:-3}); if (s.chance(0.3)) { s.add({vit:-5}); return '你放走的人里有内卫的线人。你被审了三天，最后靠老上级保下来。'; } return '你在雪地里留了一条没人走的道。没人查。'; } },
        { t:'把报告写得含糊一点', r:s => { s.add({know:3,will:1}); return '你写「未发现明确目标」。上头批回来一句：下不为例。'; } }
      ]
    },
{
      id:'ursus_border_patrol', w:7, once:true,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.year<=1102 && s.age>=18,
      text:s => '巡逻队在雪线上发现了一串脚印，通向萨米那边。按条例，越境者一律扣下；可脚印只有一双，走得很慢。',
      choices:[
        { t:'追上去，按条例办', r:s => { s.add({fame:2,will:2,wealth:1}); return '是个老人，怀里抱着一只死了的驮兽幼崽。你们把他押回去了，一路上他一句话也没说。'; } },
        { t:'把脚印踩乱', r:s => { s.add({will:4,fame:-2}); if (s.chance(0.3)) { s.add({fame:-3}); return '你踩乱了脚印。这件事后来被报了上去，你在检讨里写「风雪过大」。'; } return '你把脚印踩乱，回队里报告说没有发现。'; } },
        { t:'跟过去看看', r:s => { s.add({know:3,will:2}); if (s.chance(0.35)) { s.add({vit:-6}); return '你在雪线上走了半天，什么也没找到，差点迷失在风雪中。'; } return '脚印的尽头是一个空营地，火堆还是温的。'; } }
      ]
    },
{
      id:'ursus_purge_squad', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.age>=18,
      text:s => '命令下来了：清一个感染者聚落。他们不叫它聚落，叫「污染点」。同行的还有个纠察，带着一本册子。',
      choices:[
        { t:'照着命令做', r:s => { s.add({fame:3,wealth:2,will:-4}); s.flag('purged'); return '你做了。册子上划掉的名字，你后来还能背出几个。'; } },
        { t:'放走几个', r:s => { s.add({will:4,fame:-3}); if (s.chance(0.3)) { s.add({vit:-5,fame:-4}); return '你放走了三个人，被人看见了。回去的路上，没人跟你说话。'; } return '你放走了几个。册子上少了三个名字，没人追究。'; } },
        { t:'装病退出这次任务', r:s => { s.add({fars:2,will:1,fame:-2}); return '你留在营地。晚上他们回来，谁也没提白天的事。'; } }
      ]
    },
{
      id:'ursus_after_purge', w:7, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='军人' && s.has('purged') && inYears(1094, 1103)(s) && s.age>=18,
      text:s => '那天清掉的「污染点」里，有一间屋子，桌上还摆着没吃完的饭。你回到营地，洗手洗了三遍，还是觉得有味道。',
      choices:[
        { t:'跟人去喝酒', r:s => { s.add({ will:-3, wealth:-1, vit:-1 }); return '你喝到半夜。有人开始说笑，你跟着笑，笑完更难受。'; } },
        { t:'找个人把过程说一遍', r:s => { s.add({ will:-2, know:2 }); return '你说了一遍。听的人没插话，最后只说：以后别说这些。'; } },
        { t:'什么也不说，照常睡', r:s => { s.add({ will:-4 }); return '你躺下，闭眼。那间屋子里的桌子，比什么都清楚。'; } }
      ]
    },
{
      id:'ursus_woman_soldier', w:6, once:true,
      cond:s => s.country==='乌萨斯' && s.gender==='女' && s.career==='军人' && s.age>=18 && s.age<=26,
      text:s => '连里只有你们几个女的。分装备的时候总是先紧着别人，轮到你们，剩下的尺码都不对。',
      choices:[
        { t:'自己改，改到能穿', r:s => { s.add({know:3,will:3,vit:1}); return '你把靴子改了两寸，护具的带子重缝了一遍。后来全连的女兵都来找你改。'; } },
        { t:'去找上面要说法', r:s => { s.add({fame:3,will:2}); if (s.chance(0.3)) { s.add({fame:-2}); return '上面说「记下了」。第二年，装备表上多了一栏女式尺码，但没有实物。'; } return '你要到了。虽然只是几双靴子，但那是你自己要来的。'; } },
        { t:'忍着', r:s => { s.add({vit:-2,will:2}); return '你忍着。行军的时候，脚上的泡一层压一层。'; } },
  { t:'找军需官换一批合身的', r:s => { if (s.stats.wealth>=1) { s.add({wealth:-1,know:2}); return '你自掏腰包，找军需官换了一批。他不情愿，但收了钱。'; } s.add({will:1}); return '军需官把柜门一关，说没有就是没有。'; } }
      ]
    }
];
