import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';

/* 维多利亚职业：工人 / vic_worker_t1（T1 入行；旧 events.ts 保留，不并入本文件） */

export const VIC_WORKER_TIER1: EventDef[] = [
  {
    id: 'vic_worker_t1', careerEntry: true, w: 9, pri: 1, once: true,
    cond: s => s.country === '维多利亚' && s.career === '工人' && s.age >= 18
      && atCareerPlace(s),
    text: s => s.estate === '贵族'
      ? '家里把你安排进厂历练，管事替你办好工牌，名字却添在名册的最后一页。老工人把你领到机器边上，先说的不是怎么干，是怎么躲：手别往转轴那边伸，出了事，厂里只赔一副手套。'
      : '你第一天进厂，工牌上只印了号，没有名字。老工人把你领到机器边上，先说的不是怎么干，是怎么躲：手别往转轴那边伸，出了事，厂里只赔一副手套。',
    choices: [
      { t: '跟着老工人把整条线走一遍，记住每个闸口的位置', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); s.add({ know: 2, fars: 2, vit: -1 }); return '你走完一整班，把闸口和通道在脑子里画了出来。下工时腿是木的，工牌还挂在脖子上。'; } },
      { t: '去顶夜班，先挣那份加班钱', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); s.add({ wealth: 2, vit: -1 }); if (s.chance(0.25)) { s.add({ fame: -1, wealth: -1 }); return '夜班干到后半夜，你手一慢，半匹布废了。罚的钱比加班钱还多，工头把工牌收去压了三天。'; } return '夜班比白天安静，钱也多一截。天亮时你靠在料箱上睡着了，没人叫你。'; } },
      { t: '把工友的名字、班次和谁欠谁的工钱记在小本上', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); s.add({ know: 3, fame: 1, will: -1 }); return s.estate === '贵族' ? '本子第一页写满了名字。有人看见了，问你记这些做什么；你说是家里要问的。他看了你一眼，把自己的名字又说了一遍。' : '本子第一页写满了名字。有人看见了，问你记这些做什么；你说没什么用，只是不想把人认错。'; } }
    ]
  }
];
