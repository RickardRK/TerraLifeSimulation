import { atCareerPlace } from "../../../../../core/cond";
import type { EventDef } from '../../../../../../types';
import { atPlace, inYears } from '../../../../../core/cond';

export const URSUS_CAREER_MINER: EventDef[] = [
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
      id:'ursus_mine_picket', settlement:['town','wild'], w:7, once:true, pri:1,
      cond:s => s.country==='乌萨斯' && s.career==='矿工' && atCareerPlace(s) && s.year<=1102 && s.age>=17,
      text:s => '纠察队在井口设了卡：体检没过的一律调去最深的那条巷道，那儿给的钱多一倍。可这井里一半的人都有病，只是没人手上拿着牌子——他们本来就是被派下来的人。',
      choices:[
        { t:'照旧下井，别多话', r:s => { s.add({vit:-2,will:2}); s.expose(4); return '你照旧下去。最深的那条巷道热得像炉子，没人待得久。'; } },
        { t:'把牌子亮出来，要求换班', r:s => { s.add({fame:1,will:2}); if (s.chance(0.4)) { s.add({vit:-3}); return '你亮了牌子。纠察看了你一眼，说：那就下去吧，下面缺人。'; } return '你亮了牌子。他们把你调去了地面，工钱少了一半。'; } },
        { t:'干脆不上工', r:s => { s.add({wealth:-2,will:3}); return '你没去。工头记了你一笔，说这个月的口粮自己想办法。'; } },
        { t:'给纠察塞两包烟', r:s => { s.add({wealth:-1,know:1,fame:1}); return '烟塞过去，卡就松了。你被排进了浅一点的班次。'; } }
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
    id:'miner_quota_old', w:6, once:false, settlement:['town','wild'],
    cond:s => s.country==='乌萨斯' && s.career==='矿工' && atCareerPlace(s) && inYears(1095, 1100)(s) && s.age>=16,
    text:s => '定额又往上提了一格。井下的支架还是去年那批，有几根已经弯了。工头说：先干着，等上面拨料。',
    choices:[
      { t:'照定额干', r:s => { s.add({wealth:1,vit:-2}); return '你干满了。上来的时候，手指头抖得端不住碗。'; } },
      { t:'自己找几根木头换上', r:s => { s.add({vit:-1,know:2,fame:1}); return '你和几个人换了支架。工头看见了，没说什么。'; } },
      { t:'跟工头说支架的事', r:s => { s.add({will:2,fame:1}); return '工头记在本子上。第二天，本子换了新的，那条没抄过去。'; } }
    ]
  }
];
