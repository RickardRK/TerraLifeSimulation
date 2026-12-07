import type { EventDef } from '../../../../../../types';
import { atPlace, inYears } from '../../../../../cond';

export const URSUS_CAREER_STRIKE_MINER: EventDef[] = [
{
      id:'miner_march', w:9, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.has('strike') && s.career==='起义矿工' && s.year===1101 && s.age>=15 && atPlace(['远北矿区','圣骏堡','乌卡边境','乡下','无名村庄','无名小镇','新城'])(s),
      text:s => '队伍沿着铁路往圣骏堡走，人越走越多。有人放火烧了给队伍送过粮的村子，火光在后半夜还能看见。带队的说那是个疯子干的，可没人信。',
      choices:[
        { t:'继续走', r:s => { s.place='圣骏堡'; s.flag('strike_strict'); s.add({vit:-1,will:4,fame:2}); if (s.month === 10) s.startCampaign('miner_camp'); return '你们走到城下。前面是关卡，后面是追兵，中间是一列停着的货车。'; }},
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
      ] }
];
