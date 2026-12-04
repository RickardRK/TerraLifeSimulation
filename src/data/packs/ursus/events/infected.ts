import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../cond";
import { URSUS_DISTRICTS, placesAt } from "../../../misc";
import { ARMIES } from "../../../armies";

/* 乌萨斯事件：感染者（清查、收容、切尔诺伯格病区）（4 个事件） */
export const URSUS_EVENTS_INFECTED: EventDef[] = [
{
      id:'ursus_reunion_seed', w:7, once:true,
      cond:s => s.country==='乌萨斯' && s.infected && inYears(1093, 1095)(s) && s.age>=14 && !s.has('reunion') && !careerIn(['整合运动','游击队员','图林追随者'])(s),
      text:s => '冻原上有人在收人。他们说得很慢，说感染者不该这样活着。说话的是个年轻女人，身后跟着几个拿旧弩的人。',
      choices:[
        { t:'跟着走', r:s => { s.setCareer('整合运动',0); s.flag('reunion'); s.place = (s.year >= 1096 ? '切尔诺伯格' : '乡下'); s.add({fame:3,will:3,wealth:-1}); return '你跟着走了。营地里有火，有汤，还有一面还没缝完的旗。'; } },
        { t:'留下，我还有家', r:s => { s.add({will:2}); return '你没走。她也没劝，只塞给你一小包药，说冷了就烧点东西取暖。'; } }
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

/* 切尔诺伯格 · 收治区旁 */
    {
      id:'place_chernobog_ward', cities:['切尔诺伯格'], settlement:['mobile', 'town'], w:6, once:true,
      cond:s => s.country==='乌萨斯' && s.place==='切尔诺伯格' && s.year<=1096 && s.age>=15,
      text:s => '收治区的围栏外蹲着几个人，等里面的人把药递出来。哨塔上的灯每三十秒扫一次。',
      choices:[
        { t:'替他们把药递进去', r:s => { s.add({will:3,fame:1}); if (s.chance(0.3)) { s.add({vit:-4}); s.expose(6); return '你被搜了身。药没送进去，手上多了几道口子。'; } return '你把药从铁丝网的破口塞进去。里面的人说了声谢谢，很轻。'; } },
        { t:'把这事报给哨塔', r:s => { s.add({wealth:1,fame:-3}); s.flag('informer'); return '哨塔的人下来带走了两个。你拿到了赏钱，走的时候没回头。'; } },
        { t:'走开，别惹麻烦', r:s => { s.add({know:1,will:-1}); return '你快步走过去了。那个破口一直在你脑子里。'; } }
      ]
    },

    {
      id:'infected_sweep', w:7, once:false,
      cond:s => s.infected && s.age>=16 && ['乌萨斯','维多利亚'].includes(s.country) && !careerIn(['内卫','干员','军人'])(s) && inYears(1096, 1103)(s),
      text:s => s.country === '维多利亚' ? '巡警按名册查证件。名单是提前写好的，念到名字的人被叫到一边。' : '纠察在挨户清查，说是查证件。名单是提前写好的，念到名字的人被带出去。',
      choices:[
        { t:'从后门走', r:s => { s.add({fars:3,vit:-2}); s.expose(4); if (s.risk(0.15)) { s.add({fame:-2,wealth:-2}); return '你从后门出去，正撞上另一队。东西被收了，人挨了两下。'; } return '你从后门出去，绕着走了一整条街。'; } },
        { t:'把证件递上去', r:s => { s.add({will:2,know:1}); if (s.risk(0.25)) { s.add({vit:-4,wealth:-3}); return '他看完证件，让你跟他走一趟。三天后你被放出来。'; } return '他看了很久，把证件还给你，挥手让你过去。'; } },
        { t:'把邻居家的孩子藏起来', roles:['civilian','student','noble','infected','retired'], r:s => { s.add({fame:3,will:3,vit:-2}); if (s.risk(0.2)) { s.add({fame:-3,wealth:-2}); return '藏人的事被发现了。你被带去问了话，孩子被带走。'; } return '你把孩子塞进夹墙。清查的人进来转了一圈。'; } }
      ]
    }
];
