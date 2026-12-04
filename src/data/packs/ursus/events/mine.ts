import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../cond";
import { URSUS_DISTRICTS, placesAt } from "../../../misc";
import { ARMIES } from "../../../armies";

/* 乌萨斯事件：矿工与矿区（配额、塌方、起义矿工、雷尔金、远北矿区）（23 个事件） */
export const URSUS_EVENTS_MINE: EventDef[] = [
{
      id:'ursus_quota', w:10, once:true, pri:1,
      cond:s => s.career==='矿工' && s.country==='乌萨斯' && s.year<=1102 && s.age>=13,
      text:s => '定额又提了。工头说这是「为了帝国」，说完他自己先笑了一声，然后让你签字。',
      choices:[
        { t:'签。多下一趟井而已', r:s => { s.add({wealth:2,vit:-3}); s.expose(8); return '你签了。多出来的钱刚好够买一双不漏水的靴子。'; } },
        { t:'按老规矩干，不加', r:s => { s.add({will:2,wealth:-1,fame:-1}); return '你按老规矩。月底工钱少了一截，没人解释。'; } },
        { t:'带头把人都叫住', r:s => { s.flag('quota_strike'); s.add({fame:4,will:3,wealth:-2}); if (s.chance(0.3)) { s.add({vit:-6}); s.flag('wanted'); return '纠察来得比矿灯快。你被带走问了两天话，出来时少了半颗牙。'; } return '全队跟着你停了工。定额后来改回去了，你的名字也被记住了；班还得接着上。'; }, when:s => s.age>=16 && s.year - s.careerSince >= 2 },
        { t:'跟着停，但没出头', r:s => { s.add({will:2,wealth:-1}); return '你跟着停了半天。有人在前头喊，你没应声；定额还是涨了。'; }, when:s => !(s.age>=16 && s.year - s.careerSince >= 2) },
  { t:'给工头递点东西', r:s => { if (s.stats.wealth>=1) { s.add({wealth:-1,will:1}); return '你塞了两瓶酒。定额照涨，但你的名字被挪到了下一批。'; } s.add({will:1}); return '你连一瓶酒都凑不出。工头看你的眼神很客气，也很清楚。'; } }
      ]
    },
{
      id:'ursus_mine_1101', w:8, once:true, must:1101, month:7,
      cond:s => s.country==='乌萨斯' && s.year>=1101 && careerIn(['矿工','流民','拾荒','工人'])(s),
      text:s => '矿脉枯了。是真的枯了——井下的灯还亮着，可石头里已经没有东西了。上头说这是谣言，说再造谣就送去北方。',
      choices:[
        { t:'去北方，听说那边还在挖', r:s => { s.add({vit:-4,will:3}); s.expose(10); if (s.chance(0.2)) { s.die('死在北方的矿井里，没人把名字带回来'); return '你没能回来。'; } return '你去了北方。那里确实还在挖，挖的是人。'; } },
        { t:'跟着罢工的人走', r:s => {
          if (s.age < 15) { s.add({will:2,fars:1}); return '队伍里有人回头看了你一眼，把你拦下：你还太小，留下。你站在矿口，看他们走远。'; }
          s.flag('strike'); s.setCareer('起义矿工',0); s.place='远北矿区'; s.add({fame:5,will:4,wealth:-2}); if (s.chance(0.3)) { s.add({vit:-8,fame:-2}); return '第四军把队伍截住了。你活了下来，但那一夜之后，你不太愿意说起。'; } return '你们走了一路，喊了一路。后来上面改了说法，说是「误会」。从那天起，你不再下井。'; } },
        { t:'收拾东西，换个地方活', r:s => { s.exile(); s.add({will:3,wealth:-3}); return '你把能卖的都卖了，买了一张往南的车票。矿上的事，从此跟你没关系。'; } }
      ]
    },
{
      id:'ursus_mine_picket', settlement:['town','wild'], w:7, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='矿工' && atPlace(['远北矿区', '乡下', '新城'])(s) && s.year<=1102 && s.age>=17,
      text:s => '纠察队在井口设了卡：体检没过的一律调去最深的那条巷道，那儿给的钱多一倍。可这井里一半的人都有病，只是没人手上拿着牌子——他们本来就是被派下来的人。',
      choices:[
        { t:'照旧下井，别多话', r:s => { s.add({vit:-2,will:2}); s.expose(4); return '你照旧下去。最深的那条巷道热得像炉子，没人待得久。'; } },
        { t:'把牌子亮出来，要求换班', r:s => { s.add({fame:1,will:2}); if (s.chance(0.4)) { s.add({vit:-3}); return '你亮了牌子。纠察看了你一眼，说：那就下去吧，下面缺人。'; } return '你亮了牌子。他们把你调去了地面，工钱少了一半。'; } },
        { t:'干脆不上工', r:s => { s.add({wealth:-2,will:3}); return '你没去。工头记了你一笔，说这个月的口粮自己想办法。'; } },
        { t:'给纠察塞两包烟', r:s => { s.add({wealth:-1,know:1,fame:1}); return '烟塞过去，卡就松了。你被排进了浅一点的班次。'; } }
      ]
    },
{
      id:'ursus_miners_guerrilla', w:8, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.year===1101 && careerIn(['矿工','流民','拾荒'])(s) && s.age>=17 && atPlace(['远北矿区','新城','乡下','乌卡边境','无名小镇'])(s),
      text:s => '矿上把人分成了两拨：一拨往南走，一拨留下。留下的人把矿灯改成了信号灯，挂在没人走的矿道口。',
      choices:[
        { t:'留下，跟着走', r:s => { s.setCareer('游击队员',0); s.flag('miners'); s.add({fame:4,will:4,vit:-2}); return '你留下了。第一次出击只炸了一段铁轨，回来的时候少了一个人。'; } },
        { t:'往南走', r:s => { s.exile(); s.add({will:2,wealth:-2}); return '你跟着队伍往南。走的时候回头看，矿灯还在一闪一闪。'; } }
  ]
    },
{
      id:'ursus_far_north_night', w:7, once:true,
      /* 下井是矿上的活：学生、贵族、坐办公室的都不该触发 */
      cond:s => s.country==='乌萨斯' && atPlace(['苔原', '远北矿区'])(s) && s.age>=14 &&
                s.estate!=='贵族' && careerIn(['矿工','工人','流民','拾荒'])(s),
      text:s => '极夜里看不见太阳，只有矿灯和换班的时间。有人说这地方一年只有两种天：黑的，和不太黑的。',
      choices:[
        { t:'下井，多挣一班', r:s => { s.add({wealth:2,vit:-3}); s.expose(8); return '你多下了一班。上来的时候，有人问你今天是几号，你答不上来。'; } },
        { t:'跟人换班，去地面透口气', r:s => { s.add({will:3,know:1}); return '你在地面站了半小时。天上什么都没有，但你知道那是天。'; } },
        { t:'去听那个讲道的人', r:s => { s.add({will:2,fame:1}); return '矿上那个讲道的人说，极夜总会过去。你听了，没全信，但记住了。'; } }
      ]
    },
{
      id:'place_farwell_collapse', cities:['远北矿区'], settlement:['town','wild'], w:7, once:true, season:[3,0],
      cond:s => s.country==='乌萨斯' && s.place==='远北矿区' && s.age>=16,
      text:s => '井口那边一声闷响，接着是哨子。有人喊三号巷道塌了，下面还有人。',
      choices:[
        { t:'跟着下去挖', r:s => { s.add({vit:2,will:4,fame:2}); if (s.chance(0.25)) { s.add({vit:-8}); s.expose(5); return '你被抬上来的时候，耳朵里全是嗡嗡声。挖出来三个人，活着两个。'; } return '你们挖了一夜。最后抬上来的人，有一个还在动。'; } },
        { t:'去叫救护', r:s => { s.add({fars:2,know:2,fame:1}); return '你跑去叫人，来回跑了四趟。救护车到的时候，井口已经围满了人。'; } },
        { t:'别下去，等专业的人', r:s => { s.add({will:-2,know:1}); return '你站在井口边上。下面有人在喊，声音越来越小。'; } }
      ]
    },
{
      id:'chain_ursus_mine', w:6, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='矿工' && s.careerTier>=1 && s.stats.vit>=45 && s.age>=28,
      text:s => '帝国要把一处枯了的矿场转手。价钱很低，条件是你得把还留在那儿的人一并「安置」。',
      choices:[
        { t:'接下来', r:s => { s.add({wealth:5,fame:3,will:2}); s.flag('mine_owner'); return '你签了字。矿场归你了，人也归你了。'; } },
        { t:'只接矿，不接人', r:s => { s.add({wealth:2,fame:-2,will:1}); return '你说人归帝国。对方笑了一下，说：那这个价就不行了。最后还是照你的意思办了。'; } },
        { t:'不接', r:s => { s.add({will:2,know:1}); return '你没接。那座矿场后来被填了，人也散了。'; } }
      ]
    },
{
      id:'miner_uprising', w:8, once:true, pri:1, settlement:['town','wild'],
      cond:s => s.country==='乌萨斯' && careerIn(['矿工','工人'])(s) && atPlace(['远北矿区','新城','无名小镇','布列斯克','乡下'])(s) && s.year===1101 && s.age>=18 && !s.has('strike'),
      text:s => '定额又提了，塌方也没人管。井口有人站出来说话，说再这样下去一个都活不成。他说自己叫雷尔金——后来大家才知道，那是个化名，谁站在那个位置，谁就叫雷尔金。',
      choices:[
        { t:'跟着罢工', r:s => { s.setCareer('起义矿工',0); s.flag('strike'); s.startCampaign('miner_camp'); s.add({will:4,fame:3,wealth:-2}); s.place='远北矿区'; return '你把矿灯挂在井口，没有再下去。三天后，来的人比你们想的多得多。'; }},
        { t:'不掺和，照常下井', r:s => { s.add({wealth:1,will:-2}); return '你照常下井。罢工的人被记了名字，你没被记。'; } },
        { t:'去告发那个带头的人', r:s => { s.flag('informer'); s.add({wealth:3,fame:-4,will:-2}); return '你说了。第二天井口的哨子响得比平时早，名单上少了几个名字。'; } }
      ]
    },
{
      id:'miner_march', w:9, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.has('strike') && s.career==='起义矿工' && s.year===1101 && s.age>=15 && atPlace(['远北矿区','圣骏堡','乌卡边境','乡下','无名村庄','无名小镇','新城'])(s),
      text:s => '队伍沿着铁路往圣骏堡走，人越走越多。有人放火烧了给队伍送过粮的村子，火光在后半夜还能看见。带队的说那是个疯子干的，可没人信。',
      choices:[
        { t:'继续走', r:s => { s.place='圣骏堡'; s.flag('strike_strict'); s.add({vit:-1,will:4,fame:2}); s.startCampaign('miner_camp'); return '你们走到城下。前面是关卡，后面是追兵，中间是一列停着的货车。'; }},
        { t:'把放火的人揪出来', r:s => { s.flag('strike_strict'); s.add({fame:3,will:3,vit:-2}); return '你们把他绑了，交给带队的。第二天队伍里少了三成的人——他们不认这个规矩。'; } },
        { t:'带上家人往南走', roles:['civilian','student','noble','infected','retired'], r:s => { s.leaveCareer(); s.setCareer('流民',0); s.flag('left_strike'); s.place='乡下'; s.add({fars:4,will:2}); return '你带着人往南走了。后来的事你是从别人嘴里听到的。'; } , when:s => s.place!=='乡下' }
      ]
    },
{
      id:'miner_last', w:9, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.has('strike_strict') && s.career==='起义矿工' && !s.has('miner_camp_done') && inYears(1101, 1103)(s) && s.age>=16,
      text:s => '队伍在涅瓦湖边停了下来。前面是集团军的阵地，炮口已经抬起来了。带队的把手里的东西举过头顶，说：愿意走的走，愿意留的，跟我往前。',
      choices:[
        { t:'跟着他往前', r:s => { s.add({vit:-6,fame:5,will:5}); s.flag('strike_martyr'); if (s.chance(0.45)) { s.die('死在涅瓦湖边的矿工队伍里'); return '你往前走，然后就没有然后了。'; } return '你们冲过去了。活着的人不到一半，可消息传出去了。'; } },
        { t:'把矿灯放下，往回走', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({fars:4,will:-2}); return '你把矿灯放在地上，转身往南。没有一个人骂你。'; } , when:s => s.place!=='乡下' },
        { t:'从侧面的冰面绕过去', r:s => { s.add({fars:4,vit:-3,will:2}); s.place='乡下'; s.flag('strike_scatter'); return '你带着十几个人从冰上绕了过去。冰裂了两次，最后一次没人掉下去。'; } , when:s => s.place!=='乡下' }
      ]
    },
{
      id:'relkin_rumor', w:7, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.year===1101 && s.age>=16 &&
                careerIn(['矿工','工人','流民','拾荒'])(s) && !s.has('strike'),
      text:s => '矿上有人传话：远北那边有个叫雷尔金的，带着人往边境走，说再这样下去一个都活不成。也有人说那名字是假的，谁站到那个位置，谁就叫雷尔金。',
      choices:[
        { t:'跟着去', r:s => { s.leaveCareer(); s.setCareer('起义矿工',0); s.flag('strike'); s.add({will:3,fame:2,wealth:-2}); s.place='乌卡边境'; return '你收拾了两件衣服就走了。走的时候没人送你，也没人拦你。'; } , when:s => s.place!=='乌卡边境' },
        { t:'先去看看再说', r:s => { s.add({fars:3,know:2}); return '你去了两天，看了两天，回来的时候什么也没说。'; } },
        { t:'去报告纠察', r:s => { s.flag('informer'); s.add({wealth:3,fame:-4}); return '你把话说了。第二天矿上多了两道岗，问的都是同一件事。'; } }
      ]
    },
{
      id:'ursus_collapse_witness', w:6, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && careerIn(['矿工','工人','起义矿工'])(s) && s.age>=16,
      text:s => '井下塌了一段。挖开的时候，里面三个人，两个还热着。你认识其中一个，上周还借过他的镐。',
      choices:[
        { t:'帮忙把人抬出来', r:s => { s.add({ will:-4, vit:-2, fame:1 }); return '你抬的是认识的那个。抬到井口，你才发现自己一直在跟他说话。'; } },
        { t:'站在井口看着', r:s => { s.add({ will:-3, fars:2 }); return '你站在井口，看着人一个个被抬上来。那天你没下去。'; } },
        { t:'回去接着干', r:s => { s.add({ will:-2, wealth:1, vit:-1 }); return '你回去接着干。工头说这才对，人死了，活还得有人干。'; } }
      ]
    },
{
      id:'miner_shaft', w:6, once:false, settlement:['town','wild'], jobs:['起义矿工'],
      cond:s => s.country==='乌萨斯' && s.career==='起义矿工' && s.age>=16 && atPlace(['远北矿区', '无名小镇', '新城', '布列斯克'])(s),
      text:s => '井口的人还没散。有人主张把绞车砸了，这样谁也别想再下井；也有人说砸了绞车，井底下的人就上不来了。',
      choices:[
        { t:'守住井口，不砸', r:s => { s.add({will:3,fame:2}); return '你守在绞车旁边。两边的人吵了一夜，谁也没动手。'; } },
        { t:'先下去把人带上来', r:s => { s.add({vit:-2,fame:3,will:2}); return '你坐绞车下去，带上来七个人。上来的时候，绞车被砸了一半。'; } },
        { t:'跟着砸', r:s => { s.add({fame:2,will:1,vit:-3}); return '绞车倒了。井底下还有人，但消息传出去，别的矿停了工。'; } }
      ]
    },
{
      id:'miner_ration', w:6, once:false, settlement:['town','wild'], jobs:['起义矿工'],
      cond:s => s.country==='乌萨斯' && s.career==='起义矿工' && s.age>=16,
      text:s => '仓库里还有粮，钥匙在把头手里。他把钥匙挂在腰上，吃饭睡觉都不摘。',
      choices:[
        { t:'去和他谈', r:s => { s.add({know:2,will:2}); return '谈了一夜。他最后说：开一半，剩下的留给下个月。'; } },
        { t:'夜里把锁撬了', r:s => { s.add({fame:3,vit:-1,will:2}); if (s.risk(0.2)) { s.add({fame:-3,vit:-3}); return '锁撬开了，人也来了。你被打了一顿，粮还是分了出去。'; } return '锁撬开了。第二天，队伍里多了几十个人。'; } },
        { t:'让大家再撑几天', r:s => { s.add({will:2,know:1}); return '你劝住了。第三天，把头自己把钥匙交了出来。'; } }
      ]
    },
{ id:'miner_shift_change', w:5, once:false, cond:s => s.country==='乌萨斯' && s.career==='起义矿工' && s.age>=16 && atPlace(['远北矿区', '无名小镇', '新城', '布列斯克'])(s),
      text:s => '班次表被改了。原来三班倒，现在两班，工钱没变。有人去问，回答是：不干就换人。',
      choices:[
        { t:'带头说不干', r:s => { s.add({fame:3,will:3,vit:-2}); if (s.risk(0.2)) { s.add({fame:-2,vit:-3}); return '你说不干。第二天，名单上少了三个名字。'; } return '你说了。第二天，班次表又改回去了。'; } },
        { t:'照上，先攒钱', r:s => { s.add({wealth:2,vit:-2}); return '你上了。钱攒下来一点，人也瘦了一圈。'; } },
        { t:'私下串几个人', r:s => { s.add({fars:2,know:2}); return '你找了几个信得过的人。大家都说再等等。'; } }
      ] },
{ id:'miner_flood', w:5, once:false, cond:s => s.country==='乌萨斯' && s.career==='起义矿工' && s.age>=16 && atPlace(['远北矿区', '无名小镇', '新城', '布列斯克'])(s),
      text:s => '巷道里进了水，抽水机停了两天。工头说再等等，水却涨到了膝盖。',
      choices:[
        { t:'带人下去堵', r:s => { s.add({vit:-3,fame:3,will:2}); if (s.risk(0.2)) { s.die('死在透水的巷道里'); return '水比想的大。你没能上来。'; } return '你们堵住了。上来的时候，浑身都是泥。'; } },
        { t:'先撤人', r:s => { s.add({fame:2,will:3}); return '你把人一个个叫上来。水漫过了机器。'; } },
        { t:'去找抽水机的零件', r:s => { s.add({fars:2,know:2,wealth:-1}); return '你跑了一整天，找到一台旧的。装上去，水退了一半。'; } }
      ] },
{ id:'miner_funeral', w:5, once:false, settlement:['town','wild'], cond:s => s.country==='乌萨斯' && s.career==='起义矿工' && s.age>=16 && atPlace(['远北矿区', '无名小镇', '新城', '布列斯克'])(s),
      text:s => '井口摆了七双靴子。按规矩，人没上来就埋靴子。念名字的人念到第三个，声音就哑了。',
      choices:[
        { t:'替他把名字念完', r:s => { s.add({will:3,fame:2}); return '你念完了七个名字。最后一个念错了一个字。'; } },
        { t:'去把靴子摆正', r:s => { s.add({fame:1,will:2}); return '你把靴子一双双摆正。摆到第五双的时候，手抖了。'; } },
        { t:'问这次是谁的责任', r:s => { s.add({know:2,fame:1,will:-1}); return '没人回答。念名字的人继续念。'; } }
      ] },
{
    id:'miner_quota_old', w:6, once:false, settlement:['town','wild'],
    cond:s => s.country==='乌萨斯' && s.career==='矿工' && atPlace(['远北矿区','新城','无名小镇','布列斯克','乡下'])(s) && inYears(1095, 1100)(s) && s.age>=16,
    text:s => '定额又往上提了一格。井下的支架还是去年那批，有几根已经弯了。工头说：先干着，等上面拨料。',
    choices:[
      { t:'照定额干', r:s => { s.add({wealth:1,vit:-2}); return '你干满了。上来的时候，手指头抖得端不住碗。'; } },
      { t:'自己找几根木头换上', r:s => { s.add({vit:-1,know:2,fame:1}); return '你和几个人换了支架。工头看见了，没说什么。'; } },
      { t:'跟工头说支架的事', r:s => { s.add({will:2,fame:1}); return '工头记在本子上。第二天，本子换了新的，那条没抄过去。'; } }
    ]
  },
{
    id:'miner_after_close', w:6, once:true, settlement:['town','wild'],
    cond:s => s.country==='乌萨斯' && careerIn(['矿工','起义矿工','工人'])(s) && atPlace(['远北矿区','新城'])(s) && inYears(1102, 1103)(s) && s.age>=16,
    text:s => s.has('strike')
      ? '井口封了。你从北边回来，身上还穿着那件没换的棉衣。矿上的人看见你，先是没认出来，然后低下头。管事说：回来的先去登记，写过保证书的才能留下。'
      : '井口封了，牌子还挂着。留下的人改去拆设备，一天算半天的工钱。有人问以后怎么办，管事说：等通知。',
    choices:[
      { t:'留下拆设备', r:s => { s.add({wealth:1,vit:-1}); return '你拆了半个月。拆下来的东西装车运走，没人说运去哪。'; } },
      { t:'去别的矿碰运气', r:s => { s.add({fars:2,wealth:-1}); return '你走了三个矿区，两个也封了，一个只要熟练工。'; } },
      { t:'不干了，另找活路', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:2}); return '你把矿灯交了回去。交的时候，灯还是热的。'; } }
    ]
  },
{
    id:'miner_aftermath', w:7, once:true, pri:2,
    cond:s => s.country==='乌萨斯' && atPlace(['远北矿区','新城','无名小镇','布列斯克','乡下'])(s) && (s.has('strike_martyr') || s.has('strike_scatter') || s.has('left_strike')) && inYears(1101, 1103)(s) && s.age>=16,
    text:s => s.has('strike_martyr')
      ? '涅瓦湖那一场之后，活下来的人各自散了。通缉的名单贴在各个矿区的墙上，你的名字在第三张。有人劝你往南走，说那边查得松。'
      : '你们从冰面上绕出来，走了三天才敢生火。后来听说正面冲的人没剩几个。回去的路上，没人愿意提那天的事。',
    choices:[
      { t:'往南走，改名换姓', r:s => { s.place='乡下'; s.add({fars:3,will:2,wealth:-2}); s.flag('left_strike'); return '你往南走了。新的地方没人问你从哪来，你也就不提。'; } },
      { t:'回去把活着的人找齐', r:s => { s.add({fame:3,will:3,vit:-2}); if (s.chance(0.25)) { s.add({vit:-4}); return '你找了半个月，找齐十一个人，其中一个伤重没撑住。'; } return '你把人一个个找回来。名册上，最后是二十三个。'; } },
      { t:'不干了，回矿上去', r:s => { s.leaveCareer(); s.setCareer('矿工',0); s.add({will:1,fars:1}); return '你回去下井。工头看了你一眼，说：就当没这回事。'; } }
    ]
  },
{
    id:'miner_blacklist', w:6, once:true, pri:1,
    cond:s => s.country==='乌萨斯' && s.has('strike') && careerIn(['矿工','起义矿工'])(s) && atPlace(['远北矿区','新城','无名小镇','布列斯克'])(s) && inYears(1102, 1103)(s) && s.age>=16,
    text:s => '矿区开始登记：去年冬天不在矿上的人，一律要写一份说明。写不完的，名字被划到另一张纸上。',
    choices:[
      { t:'照实写', r:s => { s.add({will:2,wealth:-1}); return '你写了。交上去之后，工头把你的班次往后调了一格。'; } },
      { t:'说自己一直在矿上', r:s => { s.add({know:2,fars:2}); if (s.chance(0.3)) { s.add({fame:-3,wealth:-2}); return '有人替你作证，也有人当场指出来。最后罚了钱。'; } return '没人追问。那张纸被压在最底下。'; } },
      { t:'不写，收拾东西走', r:s => { s.leaveCareer(); s.setCareer('流民',0); s.place='乡下'; s.add({fars:3,will:2}); return '你没写。第二天早上，你背着包出了矿区。'; } }
    ]
  },
{
    id:'miner_heard', w:7, once:true, pri:2,
    cond:s => s.country==='乌萨斯' && atPlace(['乡下','无名村庄','新城','远北矿区'])(s) && s.has('left_strike') && inYears(1101, 1103)(s) && s.age>=16,
    text:s => '你带着家人往南走，走到第三个村子时，听到了涅瓦湖的事。说的人讲得很乱：有人说是屠杀，有人说是冲过去了。你问是谁带的头，他说：不知道，反正没回来。',
    choices:[
      { t:'回去看看', r:s => { s.place='远北矿区'; s.add({fars:3,will:3,vit:-2}); if (s.chance(0.2)) { s.add({vit:-4,fame:-1}); return '你回去了。矿区的墙上贴着名单，你的名字不在上面。'; } return '你回去了一趟。井口还封着，有人在拆设备。'; } },
      { t:'接着往南走', r:s => { s.add({fars:2,will:2}); return '你没回头。后来的很多年，你都记得那个说消息的人的语气。'; } },
      { t:'把听到的记下来', r:s => { s.add({know:3,fame:1}); s.flag('strike_record'); return '你找了个识字的，把听来的都写下来。写到一半，他说不敢再写了。'; } }
    ]
  },
{
      id:'ursus_north_mine', w:9, once:true, pri:2,
      cond:s => s.country==='乌萨斯' && s.year===1101 && s.month===10 && s.age>=16 &&
                careerIn(['矿工','工人','学者','术师'])(s) && !atPlace(['切尔诺伯格','泽尔格勒'])(s),
      text:s => '远北中心矿区那边出了事：一个矿场十几天没往上报数。矿上的车来招人，说去清点设备、接人回来，工钱按三倍算。听说罗德岛的医疗队也派了人，带着仪器先行了一步。',
      choices:[
        { t:'上车', r:s => { s.place='远北矿区'; s.startCampaign('north_mine'); s.add({will:1}); return '车开了两天。越往北，路越白。'; } },
        { t:'问清楚那边到底出了什么事', r:s => { s.add({know:3,fars:2}); return '招工的人说：矿场十几天没报数。别的一句也不肯多说。'; } },
        { t:'不去', r:s => { s.add({will:1,fars:1}); return '你没去。后来那趟车回来的人，少了一半。'; } }
      ]
    }
];
