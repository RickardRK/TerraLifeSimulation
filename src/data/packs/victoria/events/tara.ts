/* 维多利亚事件：塔拉与深池。分片由原来的 events/维多利亚.ts 拆出。 */
import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../cond";

export const VIC_EVENTS_TARA: EventDef[] = [
{
    id:'victoria_tara', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='维多利亚' && s.age>=16,
    text:s => '酒馆里有人唱塔拉的老歌。唱到一半，穿制服的人推门进来，歌就停了。',
    choices:[
      { t:'跟着唱完', r:s => { s.add({fame:2,will:3}); if (s.chance(0.3)) { s.flag('wanted'); s.add({vit:-4}); return '你们被带走了三个。你在里面待了一夜，第二天被放出来，名字已经记上了。'; } return '你们唱完了。穿制服的人站了一会儿，最后什么也没说，走了。'; } },
      { t:'低头喝完自己的', r:s => { s.add({will:1,know:1}); return '你把杯子喝完了。歌停之后，酒馆安静得能听见炉子响。'; } },
      { t:'去把门关上，让他们唱', r:s => { s.add({fame:3,will:2}); return '你把门带上，站在门边。歌一直唱到打烊。'; } }
    ]
  },
{
    id:'vic_wellington_tara_1098', w:8, once:true, pri:3, month:9,
    cond:s => s.country==='维多利亚' && s.year===1098 && s.age>=16 && (s.birthDistrict==='威灵顿' || s.district==='威灵顿' || s.place==='威灵顿'),
    text:s => '威灵顿公爵宣布塔拉独立的消息传到你的城。你家里的庄园就在威灵顿旗下——账房的人来问：今年还按旧例送租吗？',
    choices:[
      { t:'回威灵顿看看庄园', r:s => { s.flag('transferred'); s.place='威灵顿'; s.lastMoveYear=s.year; s.add({will:3,know:2,wealth:-1}); return '你回到威灵顿。庄园的门还开着，旗换了，管事的人换了说法。'; } },
      { t:'留在议会，先不表态', when:s => careerIn(['议员','文官'])(s), r:s => { s.add({know:3,fame:1,will:1}); return '你在议会里听完。没有人提你的庄园，但每个人都知道你从哪来。'; } },
      { t:'写信回家，让家里自己决定', r:s => { s.add({fars:2,will:2}); return '你写了信。回信很短：今年的租照旧，旗的事别问。'; } }
    ]
  },
{
    id:'vic_tara_neighbor', w:6, once:true,
    cond:s => s.country==='维多利亚' && inYears(1097, 1103)(s) && s.age>=14,
    text:s => '巷子那头在砸门。被砸的是个塔拉人，平时在货场扛包，说话带口音。砸门的人说：这种人早该搬走。',
    choices:[
      { t:'把他藏到自家柴房', r:s => { s.add({will:3,fame:2,vit:-1}); s.flag('hid_tara'); if (s.chance(0.25)) { s.add({wealth:-4,fame:-3}); return '搜的人进来看了柴房。你说是自家杂物，他们翻了翻，走了——顺手拿走了你半袋面。'; } return '他在柴房待了两天，趁夜走了。走时说了句你听不懂的话。'; } },
      { t:'装作不认识', r:s => { s.add({fars:2,will:-1}); return '你把门关上。砸门的声音持续了大概十分钟。'; } },
      { t:'去叫巡警', r:s => { s.add({wealth:2,fame:-2}); s.flag('informer'); return '巡警来得很快。他们把人带走的时候，巷子里没人说话。'; } }
    ]
  },
{
    id:'vic_tara_rise', w:8, once:true, pri:1, month:9,
    cond:s => s.country==='维多利亚' && s.year===1098 && s.month===9 && s.age>=15 && atPlace(['小丘郡', '乡下', '无名小镇', '斯塔福德'])(s),
    text:s => '街坊在传：威灵顿公爵要宣布塔拉独立。也有人说，独立了又怎样，工钱还是那么点。',
    choices:[
      { t:'上街看看', r:s => { s.startCampaign('tara_rise'); s.add({will:2}); return '你上了街。街上的人比你想的多。'; } },
      { t:'回家，把门关好', r:s => { s.add({fars:2,will:1}); return '你把门关好。外面响了一夜，第二天照常上工。'; } },
      { t:'收拾东西，准备走', r:s => { s.place='开斯特'; s.add({fars:3,wealth:-2}); return '你走了。走到半路，听见后面有人放焰火。'; } , when:s => s.place!=='开斯特' }
    ]
  },
{
    id:'tara_refugee', w:6, once:true,
    cond:s => s.country==='维多利亚' && inYears(1097, 1099)(s) && s.age>=14 &&
              atPlace(['乡下', '无名村庄', '无名小镇', '小丘郡', '卡拉顿'])(s),
    text:s => '路上遇到一队塔拉流民。领头的是个背账本的医生，他说：做了亏心事，我就总觉得要记下来。后面跟着的人里，有孩子，也有伤员。',
    choices:[
      { t:'给他们指条能走的路', r:s => { s.add({fame:2,will:2,know:1}); return '你告诉他们哪条路没有卡子。医生说谢谢，把一包药塞给你。'; } },
      { t:'把家里的吃的分一些', r:s => { s.add({will:3,fame:2,wealth:-2}); return '你分了一半出去。他们走的时候，孩子在门口站了很久。'; } },
      { t:'关门', r:s => { s.add({fars:2,will:-2}); return '你把门关上。外面的人敲了两下，就没再敲。'; } }
    ]
  },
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
    id:'tara_return', w:8, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.year===1098 && s.month>=9 && s.age>=15 &&
              atPlace(['小丘郡', '卡拉顿', '乡下', '无名小镇', '斯塔福德'])(s) && !careerIn(['军人','内卫','干员','深池'])(s) && !s.has('fought_' + s.year),
    text:s => '塔拉光复了。报童在街口喊：塔拉领土全部光复，夏末节前全境恢复和平。有人当场就哭了，也有人在收拾行李。',
    choices:[
      { t:'回塔拉去', r:s => { s.place='纳斯尔纱'; s.startCampaign('tara_home'); s.add({will:2}); return '你跟着人流往回走。路上的人越来越多，说的话你也听得懂。'; }},
      { t:'留在这里', r:s => { s.add({will:1,know:1}); return '你留下了。广播里天天说塔拉的事，你听着，没动。'; } },
      { t:'去伦蒂尼姆看看', r:s => { s.place='伦蒂尼姆'; s.add({fars:3,wealth:-1}); return '你去了伦蒂尼姆。城还没修好，街上的人换了口音。'; } , when:s => s.place!=='伦蒂尼姆' }
    ]
  },
{
    id:'deep_pool_call', lifecycle:{ from: [1098, 6], to: [1098, 8] }, w:9, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.career==='深池' && s.year===1098 && s.month>=6 && s.month<=8 && !s.has('fought_' + s.year),
    text:s => '上头传话：轮到你动了。地点在城里的塔拉街区，任务不在纸上。',
    choices:[
      { t:'去', r:s => { s.place='伦蒂尼姆'; s.startCampaign('deep_pool_camp'); s.add({will:2}); return '你去了。接头的人只说了一句：名单在你手里。'; }},
      { t:'推说自己走不开', r:s => { s.add({fars:2,will:1}); return '你说走不开。对方看了你一眼，说：那就等下一次。'; } }
    ]
  },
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
    id:'dead_mire_reckoning', lifecycle:{ from: [1099, 1], to: [1102, 12] }, w:7, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.has('dp_fire') && s.age>=16 && inYears(1099, 1102)(s),
    text:s => '伤口一直不好。白天还能压住，夜里发烫，像有火在皮下走。你开始分不清哪些念头是自己的，哪些是深池要你变成的样子。',
    choices:[
      { t:'让它继续烧', r:s => { s.flag('dp_fire_high'); s.add({arts:6,vit:-5,will:3}); s.infect(8); if (s.risk(0.2)) { s.die('被自己的火燃尽'); return '你没有停。火从里面烧到了外面。'; } return '你没让它停。火更亮了，你也更轻了。'; } },
      { t:'去找守灵人，把火还回去', r:s => { s.flags.delete('dp_fire'); s.flags.delete('dp_fire_high'); s.add({fame:-2,arts:-5,vit:2,will:2}); s.flag('fire_returned'); return '守灵人让你把手伸进火里。火被一点点引出去，你吐了很久的血，但活下来了。掌心那块白，慢慢褪了。'; } },
      { t:'离开塔拉，走得越远越好', r:s => { if (s.careerTier >= 1 || s.stats.fame >= 30) s.flag('dp_officer'); s.flag('dp_fled'); s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({fars:4,will:2,vit:1}); return '你往北走。走得越远，火越小。到最后只剩一点，藏在指缝里。'; } }
    ]
  },
{
    id:'tara_nasrsha_call', w:9, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.year===1098 && s.month>=10 && s.age>=16 && !s.has('fought_' + s.year) &&
              atPlace(['小丘郡', '卡拉顿', '乡下', '无名小镇', '纳斯尔纱', '斯塔福德'])(s),
    text:s => '号外喊得比往常响：塔拉领土全部光复，夏末节前全境恢复和平。街上又传另一件事——纳斯尔纱要办还火仪式。据说那位殿下会亲自到场；也有人说，从北边回来的那条红龙才是今晚要等的人。',
    choices:[
      { t:'去纳斯尔纱', r:s => { s.place='纳斯尔纱'; s.flag('ns_go'); s.add({will:2,know:1}); return '你往首府走。路上的人越来越多，说的都是同一个名字。'; } },
      { t:'留在原地，等消息', r:s => { s.add({fars:2,will:1}); return '你留下了。消息一条条来，一条比一条含糊。'; } },
      { t:'趁乱去小丘郡找活', r:s => { s.place='小丘郡'; s.add({wealth:2,fars:1}); return '你去了小丘郡。那边在收拾，缺人。'; } }
    ]
  },
{
    id:'tara_nasrsha_rite', w:9, once:true, pri:2, month:11,
    cond:s => s.country==='维多利亚' && s.has('ns_go') && s.year===1098 && s.month===11 && s.place==='纳斯尔纱',
    text:s => '纳斯尔纱的街上挂满了旧旗。守灵人抬着棺椁走过广场，把火举到每一扇窗前：这是还火，把借来的火还给死者。守灵人说，还火不是为了让死者回来，是让火照亮他们往前走的路。围观的人手里也举着火，火苗不大，但一直没灭。',
    choices:[
      { t:'跟着队伍走完还火', r:s => { s.add({will:3,know:2,fame:1}); s.flag('ns_rite'); return '你跟着走完一整条街。最后一家窗前的火灭了，你的火还在。'; } },
      { t:'去找那个从北边回来的红龙', r:s => { s.add({fars:2,know:3}); s.flag('ns_find_laft'); return '你在一间旧屋外看见她。白发上落着灰，她站在门口，没有进去。'; } },
      { t:'站在广场边上看', r:s => { s.add({fars:2,will:1}); return '你站到火快熄。守灵人的歌一句没听懂，调子却记住了。'; } },
      { t:'走到队伍里，把火还回去', when:s => s.has('dp_fire'), r:s => {
          const high = s.has('dp_fire_high') || s.stats.arts >= 85;
          if (high) {
            if (s.risk(0.45)) { s.die('在还火仪式上被自己的火反噬'); return '你跟着队伍走进火里。火从里面烧出来，守灵人的歌没能压住它。'; }
            s.flags.delete('dp_fire'); s.flags.delete('dp_fire_high');
            s.add({arts:-8, vit:-4, will:3});
            return '火被一点点引出去。你吐了很久的血，但活下来了。掌心那块白，慢慢褪了。';
          }
          s.flags.delete('dp_fire'); s.flags.delete('dp_fire_high');
          s.add({arts:-3, vit:2, will:3, fame:1});
          return '你把手伸进队列的火里。火苗认得你，走得很轻。守灵人看了你一眼，说：还回去了。';
        } }
    ]
  },
{
    id:'tara_nasrsha_handover', w:9, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.has('ns_go') && (s.has('ns_rite') || s.has('ns_find_laft')),
    text:s => '仪式最后，两个德拉克女人在堡垒的阶前对看，都是白发；一个身上的紫火还旺着，一个刚从北边回来，衣角带着黑林的灰。她们隔着一堆将熄的火看对方，谁也没有先开口。守灵人退到一边——两条红龙之间的事，他们不介入。',
    choices:[
      { t:'站进送葬的队伍，把仪式看完', r:s => { s.add({will:2,fame:1}); s.flag('ns_laft'); return '你跪下的时候，看见她接过去的手在抖。'; } },
      { t:'站在原地看着', r:s => { s.add({fars:3,know:2}); s.flag('ns_watch'); return '你没跪。也没人要求你跪。'; } },
      { t:'退到人群后面', r:s => { s.add({fars:2,will:-1}); return '你退回人群。阶前的话你只听见半句。'; } }
    ]
  },
{
    id:'fire_return_rite', lifecycle:{ to: [1102, 12] }, w:9, once:true, pri:2,
    cond:s => s.country==='维多利亚' && s.has('dp_fire') && s.age>=16 && inYears(1099, 1102)(s) &&
              atPlace(['纳斯尔纱', '小丘郡', '乡下', '无名小镇', '卡拉顿', '斯塔福德'])(s),
    text:s => '你打听到守灵人的聚落。他们不问你来做什么，只等你说完，才开口：还火是给死人的。你要还，就等下一场葬礼——跟着走完，别出声，也别回头看。',
    choices:[
      { t:'等下一场葬礼，跟着送葬队伍走完', r:s => {
          const high = s.has('dp_fire_high') || s.stats.arts >= 85;
          if (high) {
            if (s.risk(0.45)) { s.die('在还火仪式上被自己的火反噬'); return '你跟着队伍走进去。火先动了，守灵人的歌没能压住它。'; }
            s.flags.delete('dp_fire'); s.flags.delete('dp_fire_high');
            s.add({arts:-8, vit:-4, will:3});
            return '火被一点点引出去。你吐了很久的血，但活下来了。';
          }
          s.flags.delete('dp_fire'); s.flags.delete('dp_fire_high');
          s.add({arts:-3, vit:2, will:3, fame:1});
          return '火走得比你想的轻。守灵人把灰收起来，说：还回去了。';
        } },
      { t:'不跟了，在门口站一会儿走开', r:s => { s.add({fars:2,will:1}); return '你在门口站了一会儿，听见里面的歌。你没有进去。'; } },
      { t:'把火再握住一会儿', r:s => { s.flag('dp_fire_high'); s.add({arts:4,vit:-3,will:2}); s.infect(5); return '你没等那场葬礼。火在掌心亮了一下，像在笑。'; } }
    ]
  },
{
    id:'dead_mire_execution', w:3, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.has('dp_fled') && s.has('dp_officer') && inYears(1099, 1103)(s),
    text:s => '夜里有人敲门。门口站着两个穿深色外套的人，没带武器。他们说：首领要见你，只问几句话。巷口有人提着一盏灯等。',
    choices:[
      { t:'跟他们走', r:s => { if (s.risk(0.8)) { s.die('被深池处理'); return '你跟着灯走。走进巷子深处，灯灭了。'; } s.add({will:-3,fame:-3,wealth:-2}); s.flag('dp_spared'); return '你被带到一间没有窗的屋子。首领坐在桌后，问了几个名字。最后说：走吧，别再回来。'; } },
      { t:'从后窗跑', r:s => { if (s.risk(0.5)) { s.die('被深池处理'); return '你从后窗翻出去，巷口有人在等。'; } s.place='乡下'; s.add({fars:4,vit:-2,will:1}); s.flag('dp_escaped'); return '你从后窗翻出去，跑了一夜。天亮时回头看，那栋楼已经空了。'; } },
      { t:'报上自己的名字，不跑', r:s => { s.die('被深池处理', true); return '你报了自己的名字，包括当年那个番号。对面的人把它记了下来。之后没有消息。'; } }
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
    id:'deep_pool_after', lifecycle:{ from: [1098, 12], to: [1098, 12] }, w:6, once:true, pri:1,
    cond:s => s.country==='维多利亚' && s.has('deep_pool') && s.year===1098 && s.month>=12 && s.age>=16 && atPlace(['小丘郡','纳斯尔纱','卡拉顿','伦蒂尼姆','乡下','无名小镇','斯塔福德'])(s),
    text:s => '深池散了。有人说爱布拉娜走了，也有人说她带着死去的人离开了。塔拉独立了，可塔拉人的日子没有一下子变好：税还在，矿还在，只是收税和开矿的人换了名字。',
    choices:[
      { t:'回塔拉去', r:s => { s.place='纳斯尔纱'; s.add({will:3,fars:2}); return '你回了塔拉。纳斯尔纱的墙还没修完，街上多了新旗子。'; } },
      { t:'留在伦蒂尼姆', r:s => { s.add({fars:2,will:2}); return '你留在了伦蒂尼姆。这里的口音慢慢变了。'; } },
      { t:'把过去收起来', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:2}); return '你把袖标收进箱底。后来再没戴过。'; } },
    ]
  },
{
    id:'tara_after', w:6, once:true, pri:1,
    cond:s => s.country==='维多利亚' && inYears(1099, 1103)(s) && s.age>=16 && s.month>=3 && s.month<=5 && atPlace(['小丘郡','纳斯尔纱','卡拉顿','乡下','无名小镇','斯塔福德'])(s),
    text:s => { const n = Math.max(1, s.year - 1098); const nth = ['第一个','第二个','第三个','第四个','第五个'][Math.min(4, n - 1)]; return '塔拉独立后的' + nth + '春天。威灵顿公爵的人来清点田亩，数目和从前差不多，只是换了一面旗。老兵在酒馆里说：独立是独立了，地还是那些地。'; },
    choices:[
      { t:'下地干活', r:s => { s.add({vit:2,will:2,wealth:1}); return '你下地干了一季。收成不好不坏。'; } },
      { t:'去城里听听', r:s => { s.add({know:2,fars:2}); return '城里的人说得很热闹。你听着，觉得有些话听过很多遍了。'; } },
      { t:'去考据那段历史', r:s => { s.add({know:3,fame:1,will:1}); return '你记下一些名字和日子。写的时候，窗外有人放了一串焰火。'; } },
    ]
  }
];
