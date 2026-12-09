import type { EventDef } from "../../../../types";
import { careerIn } from '../../../core/cond';
import { atPlace, inYears } from "../../../core/cond";
import { URSUS_DISTRICTS, placesAt } from "../../../world/misc";
import { ARMIES } from "../../../core/armies";

/* 乌萨斯事件：学生与学校（彼得海姆、传单、抓捕、游行、卡托加）（9 个事件） */
export const URSUS_EVENTS_STUDENT: EventDef[] = [
{
      id:'ursus_peterheim', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.place==='切尔诺伯格' && s.year===1097 && s.month===1 && s.age>=13 && s.age<=19 && (careerIn(['学生'])(s) || s.has('student_council')),
      text:s => '学校的门被人在一个月前从外面钉死了，说是「为了安全」。楼里的粮食按人头分，第三天开始有人抢。有人提议把教室改成据点，把楼梯口守住。',
      choices:[
        { t:'守住楼梯口', r:s => { s.add({fame:4,will:4,vit:-2}); if (s.chance(0.3)) { s.add({vit:-7}); return '你们守了六天。第七天，门被打开了，但里面已经不像学校了。'; } return '你们守住了。后来有人在楼梯上刻了一行字，被新来的学生磨掉了。'; } },
        { t:'一个人躲进锅炉房', roles:['civilian','student','noble','infected','retired'], r:s => { s.add({fars:3,will:2}); return '你在锅炉房躲到最后。出来时，楼里安静得不像话。'; } },
        { t:'去问外面的人要吃的', r:s => { s.add({fame:2,know:2}); if (s.chance(0.35)) { s.add({vit:-5}); return '你隔着门求了很久。外面的人给了一袋面，也记住了你的脸。'; } return '你把门底下塞进来的东西捡了回来，一句话也没说。'; } }
      ]
    },
{
      id:'ursus_lockdown_child', w:6, once:true,
      cond:s => s.country==='乌萨斯' && s.age>=12 && s.age<=18 && (s.estate==='贫民' || s.infected),
      text:s => '封锁区的门开了一条缝，有人往外塞东西——不是给你的，是给门里还活着的人。你挤在缝里，看见外面的雪。',
      choices:[
        { t:'挤出去', r:s => { s.add({fars:4,will:4,vit:-3}); if (s.chance(0.3)) { s.add({vit:-7}); return '你挤出去了。身后有人抓住你的衣角，你没回头。'; } return '你挤出去了。外面很冷，但雪是干净的。'; } },
        { t:'把东西先分给更小的孩子', r:s => { s.add({fame:4,will:3}); return '你分完了。那天晚上，你饿着，但睡得比平时好。'; } },
        { t:'留在门里，替大家看着缝', r:s => { s.add({will:4,know:2}); return '你守在缝边上，一有动静就喊。后来这条缝成了一个消息口。'; } }
      ]
    },






{
      id:'student_katorga', w:9, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.has('student_arrested') && s.year===1102 && s.month<=2 && s.age>=16,
      text:s => '卡托加区的墙很高，可墙外堆着的东西更高——有人把伊戈尔的雕像推过来，一层层垫在墙角。等到夜里，第一批人踩着雕像往上爬。',
      choices:[
        { t:'跟着爬上去', r:s => { s.flag('katorga_break'); s.add({vit:-4,will:5,fame:4}); s.expose(6); s.place='圣骏堡'; return '你爬上去了。墙头上一排人，下面有人在喊你的名字。'; } , when:s => s.place!=='圣骏堡' },
        { t:'在下面扶墙', r:s => { s.add({will:3,know:2}); s.expose(4); return '你在下面扶着人往上送。天亮时，你手上全是血，不是自己的。'; } },
        { t:'留在里面照看伤号', r:s => { s.add({know:3,will:4}); s.expose(8); return '你留下了。后来那些出去的人，有的回来接人，有的再没回来。'; } }
      ]
    },
{
      id:'student_new_ursus', w:10, once:true, pri:2, month:4, must:1102,
      cond:s => s.country==='乌萨斯' && s.place==='圣骏堡' && s.year===1102 && s.month===4 && careerIn(['工人','文官','学者','商人','农人','流民'])(s) && s.age>=16,
      text:s => '四月，圣骏堡的告示换了三种写法。有人在大堂门口发传单，说这次要开一场真的公民大会。',
      choices:[
        { t:'去大会门口听', r:s => { s.add({will:2,know:2}); s.startCampaign('new_ursus_order'); return '你去了。门口站了很多人，没有人拦。'; } },
        { t:'回厂里干活', when:s => !careerIn(['农人'])(s), r:s => { s.add({wealth:2,will:1}); return '你回去干活。告示贴了几天，也就没人再看了。'; } },
        { t:'先打听名单上有没有熟人', r:s => { s.add({know:2,fars:2}); return '你打听到几个名字。有一个你认得。'; } },
      ]
    }
];
