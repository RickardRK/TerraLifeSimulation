import type { EventDef } from '../../../../../../types';
import { inYears } from '../../../../../cond';

export const VIC_CAREER_SOLDIER: EventDef[] = [
{
    id:'vic_duke_levy', w:6, once:true,
    cond:s => s.country==='维多利亚' && s.age>=16 && s.age<=30 && inYears(1070, 1097)(s),
    text:s => '公爵的征兵官在广场上支了桌子。他说这是义务，也说这是机会——后面那句他说得比较轻。桌上的册子已经写满了两页。',
    choices:[
      { t:'报名', roles:['civilian','student','noble','infected','retired'], r:s => { s.setCareer('军人',0); s.add({vit:3,will:2}); return '你被编进了本地的一个连。发的靴子是旧的，但还能穿。'; } },
      { t:'托人递话，免了这趟', r:s => { s.add({wealth:-3,will:1}); return '你托人递了话。征兵官把你的名字从册子上划掉，说这次就算了。'; } },
      { t:'躲到乡下去', r:s => { s.place='乡下'; s.lastMoveYear=s.year; s.add({fars:3,vit:-1}); return '你连夜去了乡下。后来征兵官换了几茬，你没有再回去。'; } , when:s => s.place!=='乡下' }
    ]
  },
{
    id:'vic_duke_choice', w:9, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.career==='军人' && s.age>=18 && s.year<=1099 && !s.army,
    text:s => '各公爵都在招人。文书摊在桌上，你可以在上面写一个名字——写谁，以后就跟着谁吃饭。',
    choices:[
      { t:'写温德米尔', r:s => { s.army='温德米尔公爵领'; s.add({vit:2,fame:1}); return '你写了温德米尔。招兵的人说：那就上车，营里缺人。'; } },
      { t:'写威灵顿', r:s => { s.army='威灵顿公爵领'; s.add({vit:2,will:2}); return '你写了威灵顿。招兵的人看了你一眼，说：铁公爵不问出身，只问能不能站住。'; } },
      { t:'写高多汀', r:s => { s.army='高多汀公爵领'; s.add({know:2,wealth:1}); return '你写了高多汀。那边缺的不是兵，是守厂子的人。'; } },
      { t:'写开斯特', r:s => { s.army='开斯特公爵领'; s.add({know:2,fars:1}); return '你写了开斯特。港口城来的军官说：先学认旗，再学认人。'; } },
      { t:'留在城防军', r:s => { s.army='城防军'; s.add({vit:1,will:1}); return '你没写公爵的名字。城防军的册子上多了你一个，守的是城，不是谁家的门。'; } }
    ]
  },
{
    id:'vic_small_hill_siege', w:8, once:true, pri:1, month:9,
    cond:s => s.country==='维多利亚' && s.place==='小丘郡' && s.year===1097 && s.month===9 && s.career==='军人' && !s.has('fought_' + s.year),
    text:s => '你在小丘郡驻了快十年。城不大，靠农业和几个轻工把人养着，平时没多少外人来——直到深池的人出现。通讯断了以后，能听见的只有零星的交火声。',
    choices:[
      { t:'按命令守住', r:s => { if (s.has('fought_' + s.year)) return '今年你已经打过一场了。这边的事，你只听说。'; s.startCampaign('small_hill_siege'); s.add({will:2}); return '你把命令传下去。街上已经没什么人了。'; } },
      { t:'先把平民疏散', r:s => { if (s.has('fought_' + s.year)) return '今年你已经打过一场了。这边的事，你只听说。'; s.startCampaign('small_hill_siege'); s.add({fame:1,will:1}); return '你打开仓库和学校，把人往里塞。'; } },
      { t:'脱了军装，混进人流', roles:['soldier'], r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:1}); return '你换了衣服，从后街走了。后来的事，你是听说的。'; } }
    ]
  }
];
