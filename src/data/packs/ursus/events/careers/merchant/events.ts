import type { EventDef } from '../../../../../../types';
import { inYears } from '../../../../../core/cond';

export const URSUS_CAREER_MERCHANT: EventDef[] = [
{
    id:'ursus_purge_merchant', w:7, once:true, pri:2,
    cond:s => s.country==='乌萨斯' && inYears(1102, 1103)(s) && s.month>=3 && s.age>=20 && s.career==='商人',
    text:s => '新政府的清查组进了商会。有人把你三年前的一笔账翻出来，问那批货最后去了哪里。你没做过那笔账，但账上有你的名字。',
    choices:[
      { t:'交出账本，配合清查', r:s => { s.add({wealth:-3,will:1,know:1}); if (s.risk(0.2)) { s.die('死在清查组的审讯室里'); return '你把账本交了上去。第三天，来的人换了面孔，问题也换了。'; } return '你把账本交了上去。他们翻了两天，最后让你签了一份「自愿补缴」。'; } },
      { t:'把账本烧了', r:s => { s.add({fars:2,will:2}); if (s.risk(0.4)) { s.add({wealth:-4,fame:-2}); return '火刚点起来，清查组就进了院子。你被带走问了一夜，账本没烧干净。'; } return '账本烧了。灰倒进排水沟，但你知道，商会的副本不止一本。'; } },
      { t:'找新政府的熟人', r:s => { s.add({wealth:-2,fame:1,fars:2}); if (s.risk(0.3)) { s.add({fame:-3}); return '熟人收了礼，第二天就装不认识你。清查组还是来了。'; } return '熟人替你递了一句话。清查组换了问法，最后只罚了一笔钱。'; } },
      { t:'连夜离开首都', r:s => { s.place='乡下'; s.add({wealth:-2,fars:3,will:2}); return '你把铺子托给伙计，连夜出了城。后来听说清查组又来了两次。'; } }
    ]
  },
{
      id:'ursus_grain_deal', w:6, once:false,
      cond:s => s.country==='乌萨斯' && s.career==='商人' && s.age>=18 && inYears(1085, 1103)(s),
      text:s => '粮价又涨了。仓库里那批货，现在出手能赚三成；再压一压，也许能赚五成——如果城里不乱的话。',
      choices:[
        { t:'现在出手', r:s => { s.add({wealth:3,know:1}); return '你出了手。价钱不算最高，但钱到了手里。'; } },
        { t:'再压一压', r:s => { s.add({wealth:5,fame:-1}); if (s.chance(0.35)) { s.add({wealth:-6,fame:-2}); return '城里先乱了。货砸在仓库里，最后按官价收走了一半。'; } return '你又等了半个月。等到了价钱，也等到了一句「发国难财的」。'; } },
        { t:'按官价卖给官仓', r:s => { s.add({fame:3,wealth:-1}); return '你把货卖给了官仓。管事的人多看了你一眼，说不容易。'; } }
      ]
    }
];
