import type { EventDef } from '../../../../../../types';
import { atCareerPlace } from '../../../../../core/cond';
import { victoriaEra } from '../../../../../world/victoria';

/* 维多利亚职业：军人 / vic_soldier_t1（T1 入行；旧 events.ts 保留，不并入本文件） */

export const VIC_SOLDIER_TIER1: EventDef[] = [
  {
    id: 'vic_soldier_t1', careerEntry: true, w: 9, pri: 1, once: true,
    cond: s => s.country === '维多利亚' && s.career === '军人' && s.age >= 18
      && atCareerPlace(s),
    text: s => {
      const era = victoriaEra(s);
      const force = era === 'crown' ? '王军' : era === 'interregnum' ? '公爵军' : era === 'war' ? '城防军' : '新军';
      return s.estate === '贵族'
        ? '家里把你送进' + force + '的营里，说是先挂个名历练。你领到的是一双旧靴和一支编号磨平了的铳。营官知道送你来的人，可册子上照旧写你的名字，打完仗再还给你。'
        : '你进了' + force + '的营，领到一双旧靴和一支编号磨平了的铳。营官说：你的名字从今天起在册子上，打完仗再还给你。';
    },
    choices: [
      { t: '把队列练到闭着眼也不会错', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); s.add({ vit: 2, will: 1 }); return '教官没有夸你，只把你的位置从最后一列挪到了中间。'; } },
      { t: '去问老兵，为什么靴子只有一只是合脚的', r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); s.add({ know: 2, fars: 2, fame: -1 }); return '老兵说：发靴子的人只数双数。你听懂了，也明白自己的名字在册子上排得很后。'; } },
      { t: '把营里的名字和番号默记下来', roles:['soldier'], r: s => { s.setCareerTier(Math.max(s.careerTier, 1)); s.add({ know: 3, fars: 1, will: 1 }); return '夜里你躺在铺上，一个一个背。背到第三十个的时候，你发现自己比点名的人记得还全。'; } }
    ]
  }
];
