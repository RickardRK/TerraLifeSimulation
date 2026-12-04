import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../cond";
import { URSUS_DISTRICTS, placesAt } from "../../../misc";
import { ARMIES } from "../../../armies";

/* 乌萨斯事件：图林追随者（泽尔格勒、炮轰之后、护灯、名单）（7 个事件） */
export const URSUS_EVENTS_TULIN: EventDef[] = [
{
      id:'tulin_zerograd', w:9, once:true, pri:1,
      /* 走联合战役入口的人，不再重复打一场图林视角的泽尔格勒；只有错过入口的人才从这里补。 */
      cond:s => s.country==='乌萨斯' && s.career==='图林追随者' && s.year===1102 && s.month===1 && s.age>=16 && !s.has('zg_joint'),
      text:s => '你们装成感染者混进泽尔格勒。安置房里有人住过的痕迹，桌上的药盒开着，人不见了。半夜，地下层里另一支队伍上来接头——袖标是橙色的。',
      choices:[
        { t:'跟整合运动一起干', r:s => { s.place='泽尔格勒'; s.flag('tulin_merge'); s.add({fame:3,will:3}); s.startCampaign('tulin_camp'); return '两边的人握了手。他们说石墙里是燃料工厂，我们去看看。'; }},
        { t:'只查自己的事', r:s => { s.place='泽尔格勒'; s.flag('tulin_truth'); s.add({know:4,fars:3}); return '你没跟他们走。你只想弄清那些「怪病」的人被送去了哪里。'; } , when:s => s.place!=='泽尔格勒' },
        { t:'带人先撤出去', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({fars:4,will:2}); return '你带着十几个人出了城。第二天，城被自己的军队轰了一遍。'; } , when:s => s.place!=='乡下' }
      ]
    },
{
      id:'tulin_after', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='图林追随者' && s.has('tulin') && s.year===1102 && s.month===1 && s.age>=16 && atPlace(['泽尔格勒','乡下','新城'])(s),
      text:s => '第一集团军炮轰泽尔格勒的时候，你们正在往外撤。队伍里的人回头看，城还在，只是不会再动了。',
      choices:[
        { t:'把活着的人带出去', r:s => { s.add({fame:3,will:4}); s.place='乡下'; return '你带出去四十几个人。名字没记全，可都活着。'; } , when:s => s.place!=='乡下' },
        { t:'回去找没出来的人', r:s => { s.add({vit:-5,fame:4,will:3}); s.expose(10); if (s.chance(0.3)) { s.die('死在泽尔格勒的废墟里'); return '你进去了，没出来。'; } return '你从废墟里背出来三个人，其中一个没撑到医院。'; } },
        { t:'把名字记下来，往后再说', r:s => { s.add({know:4,will:3,fame:1}); s.flag('tulin_names'); return '你把名字写在布上，缝进衣里。后来这块布被人拿去抄了很多份。'; } }
      ]
    },
{
      id:'tulin_lamp', w:6, once:false,
      cond:s => s.country==='乌萨斯' && s.career==='图林追随者' && s.age>=16,
      text:s => '安置点的灯要灭了。灯一灭，夜里来的人就找不到门。有人问：油还够不够撑到天亮。',
      choices:[
        { t:'把自己的份匀出去', r:s => { s.add({will:3,fame:2,vit:-1}); return '你把油匀了一半出去。灯亮到天亮。'; } },
        { t:'去外面找油', r:s => { s.add({fars:3,wealth:-1}); if (s.risk(0.15)) { s.add({vit:-3}); return '你翻了几家空屋，回来的时候摔了一跤。'; } return '你找到半桶油，还有一包盐。'; } },
        { t:'把灯留给最需要的那间', r:s => { s.add({know:2,will:1}); return '你只留了一盏，放在产房门口。别的屋子黑着。'; } }
      ]
    },
{
      id:'tulin_extra', w:6, once:false,
      cond:s => s.country==='乌萨斯' && s.career==='图林追随者' && s.age>=16,
      text:s => '运人的车装满了。名单上还剩两个名字，一个是老人，一个抱着孩子。车门关不上。',
      choices:[
        { t:'让自己的位置让出来', r:s => { s.add({will:4,fame:2,vit:-2}); return '你下了车。车开走的时候，孩子在里面看着你。'; } },
        { t:'把孩子先塞上去', r:s => { s.add({fame:3,will:2}); return '你把孩子递上去，母亲跟着爬了上去。老人留在下面，没说话。'; } },
        { t:'去求司机再跑一趟', r:s => { s.add({fars:2,fame:1}); if (s.risk(0.2)) { return '司机说没油。你去求了队长，队长说：下一趟。'; } return '车队多跑了一趟。回来的时候天已经黑了。'; } }
      ]
    },
{ id:'tulin_queue', w:5, once:false, cond:s => s.country==='乌萨斯' && s.career==='图林追随者' && s.age>=16,
      text:s => '领药的队伍排到街口。有人插队，后面的人开始骂。发药的人抬头看了一眼，又低下去。',
      choices:[
        { t:'去把队伍理清楚', r:s => { s.add({fame:2,will:2}); return '你把人按号排好。插队的那个骂了一句，退回去了。'; } },
        { t:'让老人先领', r:s => { s.add({fame:3,will:2,vit:-1}); return '你扶了几个老人到前面。后面有人不满，但没闹起来。'; } },
        { t:'站在一边看', r:s => { s.add({fars:1,will:-1}); return '你看着。最后药不够，后面十几个人空手走了。'; } }
      ] },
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
      id:'ursus_tulin', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.year===1102 && s.month<=2 && s.age>=16 && careerIn(['矿工','流民','拾荒','整合运动','游击队员'])(s),
      text:s => '队伍里那个女孩说自己叫图林。有人笑，说图林是个死人，是个传说。她说不——图林是一个位置，谁站在那里，谁就是图林。',
      choices:[
        { t:'跟着她走', r:s => { s.setCareer('图林追随者',0); s.flag('tulin'); s.add({fame:4,will:4,vit:-2}); return '你跟着她走了。她走路很快，说话时下巴抬着，一句是一句。'; } },
        { t:'问她真名', r:s => { s.add({know:3,fame:1}); return '她看了你一眼，说：我叫米拉娜。'; } },
        { t:'不信，走开', r:s => { s.add({will:2}); return '你走了。后来你再听到这个名字时，它已经印在传单上了。'; } }
      ]
    }
];
