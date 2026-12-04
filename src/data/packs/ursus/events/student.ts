import type { EventDef } from "../../../../types";
import { atPlace, inYears } from "../../../cond";
import { URSUS_DISTRICTS, placesAt } from "../../../misc";
import { ARMIES } from "../../../armies";

/* 乌萨斯事件：学生与学校（彼得海姆、传单、抓捕、游行、卡托加）（9 个事件） */
export const URSUS_EVENTS_STUDENT: EventDef[] = [
{
      id:'ursus_peterheim', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.place==='切尔诺伯格' && s.year===1096 && s.month===12 && s.age>=13 && s.age<=19,
      text:s => '学校的门被人从外面钉死了，说是「为了安全」。楼里的粮食按人头分，第三天开始有人抢。有人提议把教室改成据点，把楼梯口守住。',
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
      id:'student_line', w:7, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && inYears(1100, 1102)(s) && s.age>=16 && s.age<=22 && s.stats.know>=42 && (!s.career || s.career === '学生'),
      text:s => '学校停了课，人没散。有人把印好的纸塞进你手里，说下周三在旧礼堂，来不来自己看。纸上的字很硬，写的是谁该为饿死的人负责。',
      choices:[
        { t:'去，坐第一排', r:s => { s.setCareer('学生',0); s.flag('student_movement'); s.add({know:3,will:3,fame:2}); return '你去了。礼堂里挤了三百人，站着的比坐着的多。散会时有人开始念名单。'; } },
        { t:'站门外听', r:s => { s.add({know:2,fars:2}); return '你在门外听了一个小时。散会的人从你身边过，没人看你。'; } },
        { t:'把纸交给纠察', r:s => { s.flag('informer'); s.add({wealth:2,fame:-5,will:-2}); return '你把纸交了出去。那个星期三，礼堂门口停了三辆车。'; } }
      ]
    },
{
      id:'student_leaflet', w:6, once:false,
      cond:s => s.country==='乌萨斯' && s.career==='学生' && s.age>=16,
      text:s => '油印机在楼下响了一夜。天亮前要把传单发出去，可印刷所的人说纸只够印一半。',
      choices:[
        { t:'只印最要紧的那段', r:s => { s.add({know:3,will:2}); return '你把长文章删成半页。有人说太短，你说够用。'; } },
        { t:'去别的印刷所再要一点纸', r:s => { s.add({fars:2,fame:1}); return '你跑了三家。最后一家给了纸，也问了你的名字。'; } },
        { t:'不印了，改成口头传', r:s => { s.add({fame:2,will:1}); return '你把内容背下来，在食堂里讲了三遍。第三遍的时候有人在门口记笔记。'; } }
      ]
    },
{
      id:'student_missing', w:6, once:false,
      cond:s => s.country==='乌萨斯' && s.career==='学生' && s.age>=16,
      text:s => '有人两天没来上课。宿舍里他的东西还在，被子叠得很整齐。同屋的人说：昨晚有几辆盖着篷布的车停在楼下。',
      choices:[
        { t:'去问教务处', r:s => { s.add({know:2,will:1}); return '教务处说他是「自愿退学」。问是谁办的，答：档案上没写。'; } },
        { t:'去他家里看看', r:s => { s.add({fars:3,fame:2}); if (s.risk(0.15)) { s.add({fame:-2}); return '你去了。门口有人等着，问了你的名字和学校。'; } return '他母亲说他没回来过。你留下地址，走了。'; } },
        { t:'把这件事写进下一期', r:s => { s.add({fame:3,know:2,will:2}); if (s.risk(0.2)) { s.die('被带走后下落不明'); return '你写了。第三天，来的人比预想的多。'; } return '你写了。传单发出去之后，他的名字开始被人念。'; } }
      ]
    },
{ id:'student_print', w:5, once:false, cond:s => s.country==='乌萨斯' && s.career==='学生' && s.age>=16,
      text:s => '印刷所的纸用完了。有人提议用旧报纸的背面，也有人说那样一眼就会被认出来。',
      choices:[
        { t:'用背面', r:s => { s.add({know:2,fame:1}); return '你们印了一夜。发出去的时候，有人笑着念出声。'; } },
        { t:'换个地方印', r:s => { s.add({fars:2,vit:-1}); return '你们搬到城边一间空屋。机器响了半宿。'; } },
        { t:'这次算了', r:s => { s.add({will:1}); return '你们把蜡纸收起来。下一次用的时候，纸已经硬了。'; } }
      ] },
{
    id:'student_aftermath2', w:6, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && s.career==='学生' && inYears(1101, 1103)(s) && s.age>=16 && (s.has('student_council') || s.has('student_movement') || s.has('student_organizer')),
    text:s => s.has('student_organizer')
      ? '名单上有你的名字。来通知你的人是同学，他把通知放在桌上就走了，一句话也没说。'
      : s.has('student_movement')
        ? '运动散了之后，宿舍里安静得不像话。有人在墙上写了一句，第二天被刮掉了。'
        : '你在学生会待过。现在有人拿这份履历问你：当时是谁牵的头。',
    choices:[
      { t:'说清楚', r:s => { s.add({will:2,know:2}); return '你说清楚了。记录的人写完，抬头看了你一眼。'; } },
      { t:'把责任揽下来', r:s => { s.add({fame:3,will:3,fars:-1}); if (s.risk(0.3)) { s.flag('student_arrested'); s.add({wealth:-3}); return '你揽了下来。之后有几个月，没人见过你。'; } return '你揽了下来。名单上你的名字被圈了一圈。'; } },
      { t:'不承认', r:s => { s.add({fars:2,will:-1,fame:-1}); return '你说你只是旁听过。问的人没再说什么。'; } }
    ]
  },
{
      id:'student_dance', w:9, once:true, pri:1, month:12,
      cond:s => s.country==='乌萨斯' && s.career==='学生' && s.year===1101 && s.age>=16 && s.place==='圣骏堡',
      text:s => '十二月的舞会，他们打算在门口举牌。名单已经分好了，谁站哪一边、谁负责喊第一句。有人把校徽摘下来，放在桌上，说：从今天起我们不是学生了。',
      choices:[
        { t:'站到最前面去', r:s => { s.flag('student_arrested'); s.startCampaign('katorga'); s.add({fame:5,will:4,vit:-3}); s.place='圣骏堡'; return '你喊了第一句。军警来得比想象中快，你被按在地上的时候，看见牌子还在别人手里。'; } },
        { t:'在后面发牌子', r:s => { s.flag('student_organizer'); s.add({know:3,fame:2,will:2}); s.place='圣骏堡'; s.startCampaign('katorga'); return '你一张一张地发。发到最后一张，前面已经打起来了；军警从街两头包过来。'; } },
        { t:'那天晚上不去', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:4,will:-2}); return '你没去。第二天，学校的名单上有一半的名字被划掉了。'; } }
      ]
    },
{
      id:'student_katorga', w:9, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.has('student_arrested') && s.year===1102 && s.month<=3 && s.age>=16,
      text:s => '卡托加区的墙很高，可墙外堆着的东西更高——有人把伊戈尔的雕像推过来，一层层垫在墙角。等到夜里，第一批人踩着雕像往上爬。',
      choices:[
        { t:'跟着爬上去', r:s => { s.flag('katorga_break'); s.add({vit:-4,will:5,fame:4}); s.expose(6); s.place='圣骏堡'; return '你爬上去了。墙头上一排人，下面有人在喊你的名字。'; } , when:s => s.place!=='圣骏堡' },
        { t:'在下面扶墙', r:s => { s.add({will:3,know:2}); s.expose(4); return '你在下面扶着人往上送。天亮时，你手上全是血，不是自己的。'; } },
        { t:'留在里面照看伤号', r:s => { s.add({know:3,will:4}); s.expose(8); return '你留下了。后来那些出去的人，有的回来接人，有的再没回来。'; } }
      ]
    }
];
