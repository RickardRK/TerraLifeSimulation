import type { EventDef } from '../../../../../../types';
import { atPlace, inYears } from '../../../../../cond';

export const VIC_CAREER_REUNION: EventDef[] = [
{
    id:'reunion_vic_selfsave', w:6, once:false,
    cond:s => s.country==='维多利亚' && (s.has('reunion') || s.career==='整合运动') && !s.has('left_reunion') && inYears(1098, 1100)(s) && s.age>=16 && atPlace(['伦蒂尼姆','卡拉顿','小丘郡'])(s),
    text:s => '药只有一批。先到的是自救军，后到的是你们。管药的人说：都是感染者，你们自己商量。两边的人都看着你。',
    choices:[
      { t:'按人头分', r:s => { s.add({will:2,fame:1}); return '你按人头把药分了。自救军那边有人点头，也有人一直盯着你的手。'; } },
      { t:'抢下来', r:s => { s.add({fame:2,vit:-2,will:1}); if (s.risk(0.25)) { s.add({vit:-4,fame:-2}); return '你动手了。对方也动手了。最后药撒了一半。'; } return '你把药拿走了。没人追上来。'; } },
      { t:'让给他们', r:s => { s.add({fars:2,fame:-1,will:1}); return '你退了半步。管药的人看了你一眼，说：你们那边的人怎么办。'; } }
    ]
  },
{
    id:'reunion_vic_court', w:6, once:false,
    cond:s => s.country==='维多利亚' && (s.has('reunion') || s.career==='整合运动') && !s.has('left_reunion') && s.year===1098 && s.month<=10 && s.age>=16 && atPlace(['伦蒂尼姆'])(s),
    text:s => '王庭军的人在街口设了卡，查袖标。轮到你们的时候，带队的看了一眼橙色，说：这不是萨卡兹的东西。',
    choices:[
      { t:'把袖标摘了，过去', r:s => { s.add({will:-1,fars:2}); return '你把袖标摘了，塞进兜里。过去之后，没人再提。'; } },
      { t:'站着不动', r:s => { s.add({will:3,fame:2,vit:-2}); if (s.risk(0.3)) { s.add({vit:-4}); return '你没动。对方把棍子举起来，又放下。'; } return '你没动。对方看了很久，让开了半步。'; } },
      { t:'说我们也是来打维多利亚人的', r:s => { s.add({know:2,fars:1,fame:-1}); return '带队的人笑了一声，说：那就进去吧。你们进去的时候，后面有人啐了一口。'; } }
    ]
  },
{
    id:'reunion_vic_split', w:6, once:false,
    cond:s => s.country==='维多利亚' && s.career==='整合运动' && inYears(1098, 1100)(s) && s.age>=16,
    text:s => '营地里分成两拨：一拨跟着九，说要在这座城里站住；一拨是塔露拉那时候的老人，说站住也没用。他们问你站哪边。',
    choices:[
      { t:'站九这边', r:s => { s.flag('reunion_nine'); s.add({fars:2,will:2}); return '你说：先活下来。九的人点头，老人那边没说话。'; } },
      { t:'站老人这边', r:s => { s.flag('reunion_old'); s.add({will:3,fame:1}); return '你说：她带我们走到这里。老人拍了拍你的肩。'; } },
      { t:'不站队', r:s => { s.add({fars:3,will:1}); return '你说哪边都不站。两拨人都不再问你。'; } }
    ]
  },
{
    id:'reunion_after_vic', w:6, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.career==='整合运动' && inYears(1099, 1103)(s) && s.age>=16,
    text:s => '仗打完了，整合运动在维多利亚就尴尬起来。城里的人记得橙色袖标，也记得他们在打仗的时候做过什么。有人说该走，有人说该留下来做事。',
    choices:[
      { t:'留下来，把袖标摘了做事', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({will:3,know:2}); return '你把袖标收进包里。城里的事，可以不用袖标去做。'; } },
      { t:'回乌萨斯', r:s => { s.district=''; s.country='乌萨斯'; s.place='乌卡边境'; s.settlement='wild'; s.add({fars:3,will:2}); return '你上了路。走到边境，风就变了。'; } },
      { t:'继续跟着队伍', r:s => { s.add({fame:2,will:2}); return '你留了下来。队伍比从前小，理由还是那些理由。'; } },
    ]
  }
];
