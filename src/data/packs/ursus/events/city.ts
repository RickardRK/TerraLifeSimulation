import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../cond";
import { URSUS_DISTRICTS, placesAt } from "../../../misc";
import { ARMIES } from "../../../armies";

/* 乌萨斯事件：城市与地区（首都、边境、苔原、乡下、布列斯克、切尔诺伯格）（13 个事件） */
export const URSUS_EVENTS_CITY: EventDef[] = [
{
      id:'ursus_reading_club', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && atPlace(['圣骏堡', '切尔诺伯格'])(s) && inYears(1096, 1102)(s) && s.age>=13 && s.age<=19,
      text:s => '学校后门每周三晚上有人聚。桌上摊着的不是课本，是抄本——讲的是这片地上不该讲的事。有人负责放哨，有人负责把纸吞下去。',
      choices:[
        { t:'去听一次', r:s => { s.add({know:3,will:2,fars:1}); s.flag('student_council'); return '你去了。听完之后，他们让你把自己的名字从纸上划掉——只留一个字。'; } },
        { t:'不去，这种事少沾', r:s => { s.add({will:1,fars:1}); return '你没去。后来有一晚查寝，你听见走廊尽头有人在跑。'; } },
        { t:'去告诉校长', r:s => { s.add({wealth:2,fame:-4,will:-1}); s.flag('informer'); return '校长收下了你的话，给了你一点糖。第二天，走廊上的桌椅被搬走了。'; } },
        { t:'把抄本借给隔壁班', r:s => { s.add({fame:2,will:1}); if (s.chance(0.2)) { s.flag('informer'); s.add({fame:-3}); return '隔壁班有人把抄本交上去了。后门锁了，你们这个冬天没有书读。'; } return '抄本传了出去。等到春天，几乎每个班都有一份。'; } }
      ]
    },
{
      id:'place_capital_students', cities:['圣骏堡'], settlement:['mobile'], w:6, once:true,
      cond:s => s.country==='乌萨斯' && s.place==='圣骏堡' && s.age>=15 && s.age<=32 && s.year<=1102 && !careerIn(['军人','内卫'])(s),
      text:s => '街口聚了一群学生，举着写满字的纸。有人在念，有人只是站着。纠察已经在街另一头集合。',
      choices:[
        { t:'跟着走一段', r:s => { s.add({will:3,fame:1}); if (s.chance(0.3)) { s.flag('registered'); s.add({fame:-3}); return '队伍被冲散了。你被记了名字，之后两年办事都不太顺。'; } return '你跟着走了三条街。到路口，大家自己散了。'; } },
        { t:'绕开', r:s => { s.add({know:1}); return '你绕了一条街。回头的时候，那边已经散了。'; } },
        { t:'给站着的学生送水', roles:['student'], r:s => { s.add({fame:2,will:1,wealth:-1}); return '你提了一桶水过去。有人接过去喝了，说了句什么，被风吹散了。'; } }
      ]
    },
{
      id:'place_border_checkpoint', cities:['乌卡边境'], settlement:['town','wild'], w:6, once:false,
      cond:s => s.country==='乌萨斯' && s.place==='乌卡边境' && s.age>=16,
      text:s => '关卡关了三天，车队从关卡一直排到看不见的地方。守关的人说手续不全，谁都知道是等一份钱。',
      choices:[
        { t:'塞钱过去', r:s => { if (s.stats.wealth>=2) { s.add({wealth:-2,fars:1}); return '钱递过去，杆子抬起来。你过去的时候，后面有人骂。'; } s.add({will:1}); return '你翻遍口袋，凑不出他要的数。'; } },
        { t:'绕小路', r:s => { s.add({fars:3,vit:-2}); if (s.chance(0.35)) { s.add({wealth:-3,fame:-2}); return '小路那头也有卡子。你被扣了一夜，货没了一半。'; } return '你绕了一夜，天亮时到了另一头。'; } },
        { t:'和守关的人聊，看能不能通融', r:s => { s.add({know:2,fame:1,will:1}); return '你陪他抽了两根烟，说了半小时。他把杆子抬起来了。'; } }
      ]
    },
{
      id:'place_tundra_herd', cities:['苔原'], settlement:['wild'], w:6, once:false, season:[2],
      cond:s => s.country==='乌萨斯' && s.age>=14,
      text:s => '牧人赶着驮兽群往南走，说今年风不对，雪要早来。他问你走不走。',
      choices:[
        { t:'跟着走一段', r:s => { s.add({vit:2,will:2,know:1}); return '你跟着走了两天。牧人教你看云，说这比看历书准。'; } },
        { t:'买他两头驮兽', r:s => { if (s.stats.wealth>=3) { s.add({wealth:-3,will:1}); return '你买了两头。牧人说，养不活别怪我。'; } s.add({will:1}); return '你数了数钱，还是算了。'; } },
        { t:'留下，看看雪到底早不早', r:s => { s.add({know:2}); if (s.chance(0.3)) { s.add({vit:-5,wealth:-2}); return '雪来得比牧人说的还早。你的棚子塌了一半。'; } return '雪没来。牧人走的时候没说什么。'; } }
      ]
    },
{
      id:'place_countryside_grain', cities:['乡下'], settlement:['town', 'wild'], w:6, once:false, season:[2],
      cond:s => s.country==='乌萨斯' && careerIn(['农人','牧民','流民','工人'])(s) && s.age>=14,
      text:s => '收粮的车停在村口，秤是官秤。管事的说今年的价就这个价，谁不交就是抗命。',
      choices:[
        { t:'照数交了', r:s => { s.add({will:1,wealth:-1}); return '你把该交的交了。剩下的够不够过冬，得看明年。'; } },
        { t:'藏一半起来', r:s => { s.add({fars:2,wealth:1}); if (s.chance(0.3)) { s.add({wealth:-3,vit:-3}); return '他们搜了出来。粮拉走了，你也被带走问了半天。'; } return '你把一半埋在了后院。管事的人称完就走了。'; } },
        { t:'帮邻居一起藏', roles:['civilian','student','noble','infected','retired'], r:s => { s.add({fame:3,will:2,wealth:-1}); if (s.chance(0.2)) { s.flag('wanted'); return '村里有人去报了。名单上记了四户，你也在里面。'; } return '你们几家把粮食匀了匀。那个冬天没人饿死。'; } }
      ]
    },
{
      id:'place_bresk_parade', cities:['布列斯克'], w:5, once:true, settlement:['town'],
      cond:s => s.country==='乌萨斯' && s.age>=16,
      text:s => '女大公出巡。街两边站满了人，前排的人被要求把手举起来——不是欢呼，是让后面看见袖口是干净的。',
      choices:[
        { t:'跟着举手', r:s => { s.add({fame:1,will:1}); return '你举了。车过去得很快，你只看见一个侧脸。'; } },
        { t:'低头站着', r:s => { s.add({will:2}); return '你低着头。旁边的人低声说：抬头，不抬头要记名字。'; } },
        { t:'挤到前排去看', r:s => { s.add({fars:1,fame:2}); if (s.chance(0.25)) { s.add({vit:-3,fame:-1}); return '你被卫兵推了回来，摔在石阶上。有人把你拉起来，什么也没说。'; } return '你挤到了前排。女大公看了这边一眼，很快就移开了。'; } }
      ]
    },
{
      id:'chernobog_aftermath', w:9, once:true, pri:1, after:['E:chernobog_1096'],
      cond:s => s.country==='乌萨斯' && s.place==='切尔诺伯格' && s.year>=1097 && s.age>=14,
      text:s => '城没了。焦黑的楼架还在，天灾留下的源石结在墙上，风一吹就是一层灰。官方说这里不适合居住，可还是有人回来。',
      choices:[
        { t:'搬去新城', r:s => { s.place='新城'; s.add({will:2,wealth:-1}); return '你搬到了新城。这里的楼是新的，人是旧的，很多人你都认得。'; } , when:s => s.place!=='新城' },
        { t:'留下来，在废墟里过', r:s => { s.add({vit:-2,will:3}); s.expose(8); return '你留下来了。白天翻东西，晚上生火。这里没有官府，也没有人管你叫什么。'; } },
        { t:'往南走，去别的地方', r:s => { s.exile(); s.add({will:3,wealth:-2}); return '你往南走了。走出很远还能看见那根黑柱。'; } }
      ]
    },
{
      id:'ursus_1096_call', w:8, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.year===1096 && s.age>=14 && s.place!=='切尔诺伯格' && s.month<=11,
      text:s => '切尔诺伯格的工头来招人，说要修动力区，工钱比别处高一半。走的人不少，回来的信很少。',
      choices:[
        { t:'去切尔诺伯格', r:s => { s.place='切尔诺伯格'; s.add({wealth:2,will:1}); return '你跟着招工的人走了。到了才知道，城比你想的大，也比你想的冷。'; } , when:s => s.place!=='切尔诺伯格' },
        { t:'留在原地', r:s => { s.add({fars:2,will:1}); return '你没去。后来听说那边出了事，招工的人再没回来过。'; } }
      ]
    },
{
      id:'place_capital_bread', cities:['圣骏堡'], settlement:['mobile'], w:6, once:false,
      cond:s => s.country==='乌萨斯' && s.age>=14,
      text:s => '面包房门口排到了街角。前面的人说今天只卖一半的量，后面的人已经开始往前挤。',
      choices:[
        { t:'老老实实排队', r:s => { s.add({will:2}); return '你排了两个小时，买到最后一批里的两个。'; } },
        { t:'挤到前面去', r:s => { s.add({fars:2,fame:-1}); if (s.chance(0.3)) { s.add({vit:-3,wealth:-1}); return '你挤到前面，被后面的人拽了出来，钱袋也没了。'; } return '你挤到了前面，买到四个。身后有人骂了一句。'; } },
        { t:'把位置让给抱孩子的人', r:s => { s.add({fame:2,will:2,wealth:-1}); return '你把位置让了。那个人说了三遍谢谢，孩子一直看着你。'; } }
      ]
    },
{
      id:'chernobog_1096', w:8, once:true, month:12, must:1096,
      cond:s => s.country==='乌萨斯' && s.age>=12 && !s.has('reunion') && s.career!=='内卫',
      text:s => s.place === '切尔诺伯格'
        ? '12 月 23 日，天没亮，城里响起了第一声爆炸。后来才知道，是整合运动先动的手——他们破坏了动力层，城就没法挪开，天灾正好压下来。'
        : '切尔诺伯格出事了。消息传了三天，越传越乱：说是感染者暴动，说是天灾，说是军队一直没动手。',
      choices: s => s.place === '切尔诺伯格' ? [
        { t:'往城外跑', r:st => { st.add({vit:-2,will:3,wealth:-2}); st.place='新城'; if (st.chance(0.25)) { st.add({vit:-5}); st.expose(8); return '你跟着人流往外跑。回过头，半座城还亮着，另一半已经黑了。后来你被安置到旧城旁的新城。'; } return '你跑出去了。城外的安置点挤了几千人，后来这里叫新城。'; } },
        { t:'跟着拿橙色袖标的人走', r:st => { st.setCareer('整合运动',0); st.flag('reunion'); st.add({fame:2,will:3}); return '他们没问你叫什么，只问你会不会用刀。你跟着走了，袖标套在左臂上。'; } },
        { t:'留在原地，等人来救', r:st => { st.startCampaign('chernobog_civil'); st.add({will:2}); if (st.chance(0.3)) { st.add({vit:-6}); st.expose(10); return '你在废墟底下待了两天。被挖出来的时候，身上已经没有一块好皮。'; } return '第三天有人来清场。你被带去了安置点，名字登记在一本很厚的册子上。'; } },
        { t:'先去学校看看', roles:['student'], when:st => st.career === '学生', r:st => { st.startCampaign('peterheim'); st.add({will:2}); return '你往学校跑。校门口已经聚了不少人，门从里面锁着。'; } },
      ] : [
        { t:'去报名，管饭就行', roles:['civilian','student','noble','infected','retired'], when:s => !careerIn(['军人','内卫'])(s), r:st => { if (['军人','内卫'].includes(st.career)) return '你已经在编内，登记的人翻了翻册子，说：回去吧，这条不用你。'; st.setCareer('军人',0); st.place='切尔诺伯格'; st.add({vit:2,will:2}); st.startCampaign('chernobog'); if (st.flags.has('deserter')) { st.flags.delete('deserter'); return '你上了车。登记的人扫了一眼你的旧军籍，把那一页撕了——战时征召不问出身。'; } return '你上了车。车往切尔诺伯格开，车厢里没人说话，只有人在数自己的手指。'; } },
        { t:'带着家里人往南走', r:st => { st.add({wealth:-3,will:3,vit:-2}); st.exile(); return '你们走了半个月。到南边时，你的鞋已经不成样子，家里人一个没少。'; } },
        { t:'该干什么干什么', r:st => { st.add({will:1,know:1}); return '你没动。那几天街上的气氛很沉，粮食涨了一次价，然后又落了回去。'; } }
      ]
    },
{
      id:'ursus_sarcophagus', w:7, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.place==='切尔诺伯格' && inYears(1070, 1077)(s) && s.age>=16 &&
                (!careerIn(['军人','内卫'])(s) && (careerIn(['文官','工人'])(s) || s.stats.know>=52)),
      text:s => '研究所从各处挑人，条件是「识字、手稳、不问」。你被挑中了，调令上只写了三个字：去报到。进去之后你才知道，这里研究的东西没有名字。',
      choices:[
        { t:'留下来，做完手上的活', r:s => { s.flag('sarcophagus'); s.add({know:5,will:2,arts:2}); if (s.chance(0.3)) { s.add({fame:-2}); return '你留下了。后来有人来问过你几个问题，你在回答里把一些词换成了别的词。'; } return '你留下了。课题结束得很突然，成果没公布，人也没再提。'; } },
        { t:'找借口调走', r:s => { s.add({fars:2,will:2,know:1}); return '你调去了另一个城市的检疫站。走的那天，没人送你，也没人问你为什么走。'; } },
        { t:'抄一份数据带走', r:s => { s.flag('sarcophagus_leak'); s.add({know:4,fame:-1}); if (s.chance(0.4)) { s.add({vit:-5}); return '你把数据缝进了大衣里。出城的时候被查了一次，你说那是给你母亲的药方。'; } return '你把数据缝进了大衣里。出城很顺利，之后很多年你都没敢拿出来。'; } }
      ]
    },
{
    id:'ursus_sarcophagus_incident', w:9, once:true, pri:2, month:6,
    cond:s => s.country==='乌萨斯' && s.place==='切尔诺伯格' && s.year===1077 && s.month===6 && s.age>=16 && (s.has('sarcophagus') || s.has('sarcophagus_leak')),
    text:s => '那天夜里，研究所的灯全灭了。等外面的人反应过来，里面已经没了一大半。活下来的人被带走问话，回来之后改了自己的名字。',
    choices:[
      { t:'冲进去抢出资料', r:s => { s.add({know:4,arts:3,vit:-4}); if (s.risk(0.45)) { s.die('死在石棺事件的那一夜'); return '你冲进去了。里面很黑，也很静。'; } return '你抢出一箱纸。后来那些纸成了你唯一没被收走的东西。'; } },
      { t:'装病，躲过那一夜', r:s => { s.add({fars:2,will:2,fame:-2}); return '你躲在宿舍里，一夜没出门。第二天，名单上少了很多人。'; } },
      { t:'趁乱离开这座城', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({fars:3,wealth:-1}); return '你连夜出了城。后来听说研究所被填平了，上面盖了别的东西。'; } }
    ]
  },
{
      id:'coffin_lab_entry', w:12, once:true, pri:3, month:4, must:1077,
      cond:s => s.country==='乌萨斯' && s.place==='切尔诺伯格' && careerIn(['学者','文官','工人','术师'])(s) && s.age>=16,
      text:s => '四月，研究所的调令又下来了。条件还是那三样：识字、手稳、不问。',
      choices:[
        { t:'拿着调令去报到', r:s => { s.add({know:2}); s.startCampaign('coffin_lab'); return '你去了。研究所的门口已经排了十几个人。'; } },
        { t:'把调令撕了', r:s => { s.add({fars:3,will:2,fame:-1}); return '你把调令撕了。没有人来找你，也可能只是还没来。'; } },
        { t:'先去问问去过的人', r:s => { s.add({know:3,fars:1}); return '去过的人都不肯说。有一个只说了一句：别问里面的事。'; } },
      ]
    }
];
