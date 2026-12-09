import { ACHIEVEMENTS } from '../data/core/achievements';
import type { State } from '../types';

/** 每年检查一次，返回今年新解锁的成就名 */
export function checkAchievements(s: State): string[] {
  const got: string[] = [];
  for (const a of ACHIEVEMENTS) {
    if (s.achievements.includes(a.id)) continue;
    let ok = false;
    try { ok = !!a.cond(s); } catch (err) { ok = false; }
    if (!ok) continue;
    s.achievements.push(a.id);
    s.logYear('【成就】' + a.name + ' —— ' + a.desc, 'achv');
    /* 达成本身就是一种名声，给一点点回馈，但不多 */
    s.stats.fame = Math.min(99, s.stats.fame + 2);
    got.push(a.name);
  }
  return got;
}

export function achievementNames(s: State): string[] {
  return s.achievements
    .map(id => (ACHIEVEMENTS.find(a => a.id === id) || { name: id }).name);
}
