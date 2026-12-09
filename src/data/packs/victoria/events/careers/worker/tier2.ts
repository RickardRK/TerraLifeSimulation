import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 维多利亚职业：工人 / vic_worker_t2（T2 带人；旧 events.ts 保留，不并入本文件） */

export const VIC_WORKER_TIER2: EventDef[] = [
  {
    id: 'vic_worker_t2', w: 7, pri: 1, once: true, after: ['E:vic_worker_t1'],
    cond: s => s.country === '维多利亚' && s.career === '工人' && s.careerTier >= 1 && s.age >= 20
      && atCareerPlace(s),
    text: s => s.estate === '贵族'
      ? '你成了技工，车间里的机器归你调。家里把你放在这厂里历练，这一摊活现在归你看着。冲床咬掉一个学徒的三根手指，厂主把一张「自愿放弃赔偿」的纸推到你面前，工友们都在等你先签。'
      : '你成了技工，车间里的机器归你调。冲床咬掉一个学徒的三根手指，厂主把一张「自愿放弃赔偿」的纸推到你面前，工友们都在等你先签。',
    choices: [
      { t: '让伤者家属按手印，自己在担保栏签字', r: s => { s.flag('vic_worker_t2'); s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ know: 2, wealth: 1, will: -2 }); return '你把字签了，厂里当天就把钱给到家属手里。那张纸后来钉在车间墙上，家属再没进过厂门。'; } },
      { t: '不签，带人站到厂门口，等换班的人出来', r: s => { s.flag('vic_worker_t2'); s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ fame: 3, will: 2, wealth: -2 }); if (s.chance(0.3)) { s.add({ fame: -1, vit: -2 }); return '护厂队的人来了，把门口清开，你在推搡里崴了脚。钱没谈成，你被抬到医棚里躺了一个星期。'; } return '换班的人从大门出来，一个接一个站到你们这边。厂主最后把赔偿补了两档。'; } },
      { t: '把那张纸抄一份，托人送到议会的信箱', r: s => { s.flag('vic_worker_t2'); s.setCareerTier(Math.max(s.careerTier, 2)); s.add({ know: 3, fars: 2, wealth: -1 }); if (s.chance(0.25)) { s.add({ fame: -2 }); return '信被门房先拆开了。第二天工头叫你「去谈谈」，谈完你才知道自己署了名。'; } return '两个月后，厂里收到一纸查询，赔偿重新算了一遍。没有人说清是谁递的信。'; } }
    ]
  }
];
