import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';
import { victoriaEra } from '../../../../../world/victoria';

/* 维多利亚职业：议员 / vic_mp_t3（T3 大臣；旧 events.ts 保留，不并入本文件） */

export const VIC_MP_TIER3: EventDef[] = [
  {
    id: 'vic_mp_t3', w: 6, pri: 1, once: true, after: ['E:vic_mp_t2'],
    cond: s => s.country === '维多利亚' && s.career === '议员' && s.careerTier >= 2 && s.has('vic_mp_t2') && s.age >= 26
      && atCareerPlace(s),
    text: s => {
      if (victoriaEra(s) === 'republic') return s.estate === '贵族'
        ? '新议会又到了换位子的一年。旧贵族的名号在选区里已经不管用了，能坐上去的，得先让选区里的人记住你。有人递话：只要你在这个位置上再坐一届，西边的厂主愿意替你出这笔钱；条件是把下一年关于厂区安全的议案压一压。'
        : '新议会又到了换位子的一年。选区还是那些选区，但能坐上去的，得先让选区里的人记住你。有人递话：只要你在这个位置上再坐一届，西边的厂主愿意替你出这笔钱；条件是把下一年关于厂区安全的议案压一压。';
      if (s.year < 1090) return s.estate === '贵族'
        ? '又到了旧议会换位子的一年。家里的名号在选区里还管用，只是管用的地方一年比一年少。有人递话：只要你在这个位置上再坐一届，西边的公爵愿意替你出这笔钱；条件是把下一年关于厂区安全的议案压一压。'
        : '又到了旧议会换位子的一年。选区还是那些选区，谁能坐上去，向来要问过几家公爵领和行会。有人递话：只要你在这个位置上再坐一届，西边的公爵愿意替你出这笔钱；条件是把下一年关于厂区安全的议案压一压。';
      return s.estate === '贵族'
        ? '又到了议会里换位子的一年。家里的名号在选区里还管用，只是管用的地方一年比一年少。有人递话：只要你在这个位置上再坐一届，西边的公爵愿意替你出这笔钱；条件是把下一年关于厂区安全的议案压一压。'
        : '又到了议会里换位子的一年。有人递话：只要你在这个位置上再坐一届，西边的公爵愿意替你出这笔钱；条件是把下一年关于厂区安全的议案压一压。';
    },
    choices: [
      { t: '收下钱，把议案压到改选以后', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ wealth: 3, fame: 2, will: -3 }); if (s.chance(0.25)) { s.add({ fame: -2 }); return '你连任了。厂区那边出了一次事故，报纸上有人翻出那份被压下的议案，把日期圈了出来。'; } return '你连任了。厂区安全的事往后拖了一年，拖到没有人再提。'; } },
      { t: '拒了，把这件事写进自己的讲稿', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ fame: 3, will: 3, wealth: -1 }); if (s.chance(0.3)) { s.add({ wealth: -2, fame: -1 }); return '讲稿讲完，掌声比你想的少。西边的厂主不再登门，改选的账上短了一截，你靠借来的钱撑到投票日。'; } return '你把话讲了出来。第二天的报纸没有登，但选区的人记住了有那么一段话。'; } },
      { t: '不表态，先去看厂区的伤亡名单', r: s => { s.setCareerTier(Math.max(s.careerTier, 3)); s.add({ know: 2, fars: 2, will: 1, fame: 1 }); if (s.chance(0.2)) { s.add({ will: -1 }); return '名单比你想的长，末页有个名字和你的选区名单对得上。你把两份名单放在一起看了一夜。'; } return '你在厂区待了三天，下过一段厂道。回来以后你没有表态，只在议案上添了一行附注。'; } }
    ]
  }
];
