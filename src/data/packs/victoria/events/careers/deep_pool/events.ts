import type { EventDef } from '../../../../../../types';
import { atPlace, inYears } from '../../../../../cond';

export const VIC_CAREER_DEEP_POOL: EventDef[] = [
{
    id:'tara_deep_pool', w:7, once:true, pri:1,
    cond:s => s.country==='维多利亚' && inYears(1095, 1098)(s) && !(s.year===1098 && s.month>=11) && s.age>=16 &&
              atPlace(['小丘郡', '卡拉顿', '乡下', '无名小镇', '斯塔福德'])(s) && s.career!=='深池',
    text:s => '有人带话给你：城外的林子里有场集会，去的人都是塔拉人。带话的人说，他们自称深池。',
    choices:[
      { t:'去，加入他们', r:s => { s.setCareer('深池',0); s.add({will:4,fame:2,vit:1}); s.flag('deep_pool'); return '你去了。林子里点着火，讲话的人说：我们要烧穿的，是那座虚假的庞然大物。'; } },
      { t:'只帮着递消息', r:s => { s.add({fars:3,know:2}); s.flag('deep_contact'); return '你答应递消息。他们给了你一个词，说以后有人问起，就答这个词。'; } },
      { t:'不去', r:s => { s.add({will:1,fars:1}); return '你没去。那天夜里，林子的方向亮了一下。'; } }
    ]
  },
{
      id:'deep_pool_small_hill', w:14, once:true, pri:3, month:9, must:1097,
      cond:s => s.country==='维多利亚' && s.career==='深池' && s.age>=16 && atPlace(['小丘郡','卡拉顿','纳斯尔纱','乡下','无名小镇','斯塔福德'])(s),
      text:s => '小丘郡的宴会上，炸弹响了。驻军把街区围了，说是搜人。有人从人堆里挤过来，递给你一张纸条：今晚动手。',
      choices:[
        { t:'按计划动手', r:s => { s.add({will:2,fame:1}); s.place='小丘郡'; s.startCampaign('small_hill_deep'); return '你把纸条烧了。天黑之后，巷子里开始有人走动。'; } },
        { t:'留在城外接应', r:s => { s.add({fars:2,know:1}); return '你留在城外。天亮的时候，城里出来的人比进去的少。'; } },
        { t:'把消息送回去', r:s => { s.add({know:2,fars:2,fame:-1}); return '你把消息送回去了。送信的人没有回来。'; } },
      ]
    },
{
    id:'deep_pool_call', lifecycle:{ from: [1098, 6], to: [1098, 8] }, w:9, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.career==='深池' && s.year===1098 && s.month>=6 && s.month<=8 && !s.has('fought_' + s.year),
    text:s => '上头传话：轮到你动了。地点在城里的塔拉街区，任务不在纸上。',
    choices:[
      { t:'去', r:s => { s.place='伦蒂尼姆'; if (s.month === 6) { s.add({will:1}); return '你先去城里等消息。上头说，七月之前不要动。'; } s.startCampaign('deep_pool_camp'); s.add({will:2}); return '你去了。接头的人只说了一句：名单在你手里。'; }},
      { t:'推说自己走不开', r:s => { s.add({fars:2,will:1}); return '你说走不开。对方看了你一眼，说：那就等下一次。'; } }
    ]
  },
{
    id:'deep_pool_call_late', lifecycle:{ from: [1098, 8], to: [1098, 8] }, w:9, once:true, pri:1, must:1098,
    cond:s => s.country==='维多利亚' && s.career==='深池' && s.year===1098 && s.month===8 && !s.has('fought_' + s.year) && !s.has('reunion') && !s.infected,
    text:s => '八月，上头又传来一句话：现在可以动了。',
    choices:[
      { t:'去', r:s => { s.place='伦蒂尼姆'; s.startCampaign('deep_pool_camp'); s.add({will:2}); return '你去了。接头的人只说了一句：名单在你手里。'; }},
      { t:'推说自己走不开', r:s => { s.add({fars:2,will:1}); return '你说走不开。对方看了你一眼，说：那就等下一次。'; } }
    ]
  },
{ id:'deep_pool_oath', w:5, once:false, cond:s => s.country==='维多利亚' && s.career==='深池' && s.year<=1098 && s.age>=16,
    text:s => '夜里有人念誓词，念到一半停下来，问你要不要把手按在火盆边。',
    choices:[
      { t:'放上去', r:s => { s.add({will:3,arts:3,vit:-2}); return '火苗燎过来，手背烫了一下，留下了一块浅白的印。'; } },
      { t:'只念，不放', r:s => { s.add({know:2,will:1}); return '你念完了。念的人看了你一眼，没说什么。'; } },
      { t:'问他为什么', r:s => { s.add({know:3,fars:1}); return '他说：因为火记得。你记住了这句话。'; } }
    ] },
{ id:'deep_pool_letter', w:5, once:false, cond:s => s.country==='维多利亚' && s.career==='深池' && s.year<=1098 && s.age>=16,
    text:s => '一封从纳斯尔纱来的信，封口压着一小块紫蜡。送信的人说：看完就烧。',
    choices:[
      { t:'看，然后烧', r:s => { s.add({know:3,will:1}); return '信里只有几行字。你烧了，灰倒进水里。'; } },
      { t:'抄一份再烧', r:s => { s.flag('dp_copy2'); s.add({know:2,fars:2}); return '你抄了一份，藏起来。烧的时候手有点抖。'; } },
      { t:'不看，直接烧', r:s => { s.add({will:2,fars:1}); return '你没看。火烧得很快。'; } }
    ] },
{ id:'deep_pool_burn', w:5, once:false, cond:s => s.country==='维多利亚' && s.career==='深池' && s.year<=1098 && s.age>=16,
    text:s => '任务是把一间仓库清空。里面堆着的不是货，是别人攒了一辈子的东西。',
    choices:[
      { t:'照做', r:s => { s.add({will:2,fame:1}); return '你点了火。站在外面看的时候，没人说话。'; } },
      { t:'先把能用的搬走', r:s => { s.add({wealth:2,fame:-1}); return '你搬了两车。火起来的时候，车上还堆着。'; } },
      { t:'只烧一半', r:s => { s.add({will:1,know:2}); if (s.risk(0.2)) { s.add({fame:-2}); return '你留了一半。上面的人问起来，你说没找到钥匙。'; } return '你烧了一半。剩下的一半，后来被人搬空了。'; } }
    ] },
{
    id:'deep_pool_deadmire', lifecycle:{ to: [1100, 12] }, w:8, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.career==='深池' && inYears(1098, 1100)(s) && s.age>=18,
    text:s => '见面时她没穿礼服，桌上摊着一张塔拉地图。她说：在深池，叫我首领就行。然后她抬手，指尖亮起一小簇火。',
    choices:[
      { t:'把手伸过去', r:s => { s.add({arts:8,vit:-3,will:3,fame:2}); s.flag('dp_fire'); s.infect(6); return '火苗燎过掌心，烫了一下就灭了。从那天起，掌心那块烫痕一直没有消。'; } },
      { t:'问她这火要什么', r:s => { s.add({know:3,will:2}); s.flag('dp_asked'); return '她说：要你们。说完她笑了，火没有熄。'; } },
      { t:'退后一步', r:s => { s.add({fars:3,will:1}); if (s.risk(0.3)) { s.die('被红龙的火焰烧尽'); return '你退后，火却先到了。'; } return '你退后一步。她没有追，只是把火收回掌心。'; } }
    ]
  },
{
    id:'deep_pool_ledger', lifecycle:{ from: [1098, 11], to: [1098, 12] }, w:7, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.career==='深池' && s.has('deep_pool') && inYears(1098, 1098)(s) && s.age>=16 && (s.has('dp_spared') || s.has('dp_escaped') || s.has('dp_copy2') || s.has('dp_asked') || s.has('deep_contact')),
    text:s => {
      if (s.has('dp_spared')) return '有人来找你，是你放走过的那一个。他说名单上有你的名字，是他自己划掉的。';
      if (s.has('dp_escaped')) return '你逃出来的那条路，现在被堵上了。有人在墙上画了一个记号，是深池的。';
      if (s.has('dp_copy2')) return '你抄的那份信，有人知道它还在。来的人没说要什么，只说：烧了它。';
      return '有人问起你那天在仓库里看见了什么。问得很细，连箱子摆在哪都问。';
    },
    choices:[
      { t:'照他说的做', r:s => { s.add({will:2,fame:-1}); return '你照做了。之后没人再提这件事，但你也再没睡踏实。'; } },
      { t:'留一手', r:s => { s.flag('dp_kept'); s.add({fars:3,know:2}); return '你留了一手。留的那点东西，后来救过你一次。'; } },
      { t:'离开深池', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:2,will:2}); return '你把紫蜡和袖标都留在桌上，走了。'; } }
    ]
  },
{
      id:'deep_pool_nasrsha', lifecycle:{ from: [1098, 11], to: [1098, 11] }, w:14, once:true, pri:3, month:11, must:1098,
      cond:s => s.country==='维多利亚' && s.career==='深池' && s.age>=16 && atPlace(['小丘郡','纳斯尔纱','卡拉顿','乡下','无名小镇','伦蒂尼姆'])(s),
      text:s => '夏末节前的守灵夜，上面传下话：回纳斯尔纱。今晚全城的火都要点起来，别问为谁点的。你放下手里的活，往首府赶。',
      choices:[
        { t:'跟着队伍去纳斯尔纱', r:s => { s.add({will:2}); s.place='纳斯尔纱'; s.startCampaign('tara_coup'); return '你往首府走。路上的人越来越多，说的都是同一个名字。'; } },
        { t:'留在小丘郡', r:s => { s.add({fars:2,will:1}); return '你留在了小丘郡。首府的消息，第二天才传过来。'; } },
        { t:'把袖标收起来，先看着', r:s => { s.add({know:2,fars:2}); return '你把袖标收进包里。街上的人从你身边走过去。'; } },
      ]
    },
{
    id:'deep_pool_disband', w:8, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.career==='深池' && s.year===1098 && s.month>=11,
    text:s => '话传下来了：爱布拉娜死后，深池的目标已经完成，队伍要散。旧部把她的遗言带出来：剩下的人各自去找活路。也有人说，那是拉芙希妮让人带的话。',
    choices:[
      { t:'把袖标收进箱底', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({will:3,fars:2}); return '你把袖标收好，后来再没戴过。'; } },
      { t:'跟着剩下的人回塔拉', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.place='小丘郡'; s.add({fars:2,will:2}); return '你跟着人流往塔拉走。队伍里没人再提那个名字。'; } },
      { t:'留下来，等消息', r:s => { s.add({will:2,know:2}); return '你留下来了。有人说还会有人来，也许吧。'; } }
    ]
  },
{
    id:'deep_pool_after', lifecycle:{ from: [1098, 12], to: [1098, 12] }, w:6, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.has('deep_pool') && s.year===1098 && s.month>=12 && s.age>=16 && atPlace(['小丘郡','纳斯尔纱','卡拉顿','伦蒂尼姆','乡下','无名小镇','斯塔福德'])(s),
    text:s => '深池散了。有人说爱布拉娜走了，也有人说她带着死去的人离开了。塔拉独立了，可塔拉人的日子没有一下子变好：税还在，矿还在，只是收税和开矿的人换了名字。',
    choices:[
      { t:'回塔拉去', r:s => { s.place='纳斯尔纱'; s.add({will:3,fars:2}); return '你回了塔拉。纳斯尔纱的墙还没修完，街上多了新旗子。'; } },
      { t:'留在伦蒂尼姆', r:s => { s.add({fars:2,will:2}); return '你留在了伦蒂尼姆。这里的口音慢慢变了。'; } },
      { t:'把过去收起来', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:2}); return '你把袖标收进箱底。后来再没戴过。'; } },
    ]
  }
];
