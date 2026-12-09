import type { EventDef } from "../../../../../../types";
import { atCareerPlace } from "../../../../../core/cond";

/* 谢拉格职业：monk / tier2 */

export const MONK_TIER2: EventDef[] = [
{
  id:'kjerag_monk_tier2', w:7, once:true,
  after:['E:kjerag_monk_ritual'],
  cond:s => s.country==='谢拉格' && s.career==='修士' && s.careerTier>=1 && s.age>=25 && s.year<=1103 && atCareerPlace(s),
  text:s => s.estate==='贵族' ? '家里在经堂里供着一份灯油，你开始管经堂。大典前，某族供养的一位还俗经师回到经堂，说他的供养主家觉得一页经文「读着不太顺」，请经堂再斟酌。他没有递新页，只把一句「主家的意思」留在桌上；第二天，改写页却出现在正本旁边。家里也送来了话，说经堂的事，按经堂的规矩办。经堂里的灯没有风，却晃了一下。' : '你开始管经堂。大典前，某族供养的一位还俗经师回到经堂，说他的供养主家觉得一页经文「读着不太顺」，请经堂再斟酌。他没有递新页，只把一句「主家的意思」留在桌上；第二天，改写页却出现在正本旁边。经堂里的灯没有风，却晃了一下。',
  choices:[
    { t:'照改，换进正本', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_doctrine_edited'); s.add({know:3,wealth:1,fame:1,will:-1}); return '你把那页经文换进了正本。大典上没有人发现，只有送经的人在后排点了一下头。'; } },
    { t:'不改，把原页留下', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_doctrine_refused'); s.add({will:4,know:2,fame:-1}); return '你把原页留在正本里，把新页压在经堂的抽屉底下。送经的人没有吵，只看了你很久。'; } },
    { t:'收下，不换，也不退', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_doctrine_evidence'); s.add({fars:3,know:2,will:1}); return '你把新页收进匣子，没有换，也没有退。那天夜里，你把匣子从经堂挪到了自己床下。'; } }
  ]
},

{
  id:'kjerag_monk_aftermath', w:6, once:true,
  cond:s => s.country==='谢拉格' && s.career==='修士' && s.careerTier>=1 && s.age>=27 && s.year<=1103 && atCareerPlace(s) && (s.has('kj_doctrine_edited') || s.has('kj_doctrine_refused') || s.has('kj_doctrine_evidence')),
  text:s => s.estate==='贵族' ? (s.has('kj_doctrine_edited') ? '大典过后，另一族的人拿着旧抄本找上门。他们指着那页经文，问你：这是什么时候改的，谁签的字。家里没有出面，只让人带话：经堂的事，你自己说。' : s.has('kj_doctrine_refused') ? '送经的那一族没有再来。但经堂外开始有人传：你把圣山的经书扣在自己手里。长老让你在晚课前给个说法；家里也问了一句。' : '送经的人又来了。这一次他没有提正本，只问你床下那只匣子还在不在。家里让人来问过一回，问完就走了。') : (s.has('kj_doctrine_edited')
    ? '大典过后，另一族的人拿着旧抄本找上门。他们指着那页经文，问你：这是什么时候改的，谁签的字。'
    : s.has('kj_doctrine_refused')
      ? '送经的那一族没有再来。但经堂外开始有人传：你把圣山的经书扣在自己手里。长老让你在晚课前给个说法。'
      : '送经的人又来了。这一次他没有提正本，只问你床下那只匣子还在不在。'),
  choices:[
    { t:'在经堂当众说清楚', r:s => { s.add({will:4,know:2,fame:2}); if (s.has('kj_doctrine_edited') && s.chance(0.4)) { s.add({fame:-3}); return '你把改经的事当众说了。三族的管事都没有当场发火，但从那以后，经堂的钥匙换了一把。'; } return '你把改经的事当众说了。没有人当场发火，但那天之后，来听经的人反而多了。'; } },
    { t:'把东西还回去，换一个安静', r:s => { s.add({wealth:2,will:-2,know:1}); return '你把那页经文还了回去。没有人再提这件事，经堂也重新安静下来。只是每次大典，你都会先翻到那一页。'; } },
    { t:'带着证据下山，去找能听的人', r:s => { s.add({fars:3,will:2,fame:1}); return '你托人把那页经文带下了山。图里卡姆的货栈账房没有声张，但有人把它抄了一份，夹在商队的货单里送去了另一个地方。'; } }
  ]
}
];
