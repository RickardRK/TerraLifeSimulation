import type { ActorRole, State } from '../../types';

export const ALL_ROLES: ActorRole[] = ['civilian', 'soldier', 'student', 'noble', 'infected', 'retired'];
export const NON_SOLDIER: ActorRole[] = ['civilian', 'student', 'noble', 'infected', 'retired'];

/** 一个玩家当前同时拥有的行动者身份。 */
export function actorOf(s: State): Set<ActorRole> {
  const out = new Set<ActorRole>();
  if (s.career === '军人' || s.career === '内卫') out.add('soldier');
  else if (s.career === '学生') out.add('student');
  else if (s.estate === '贵族') out.add('noble');
  else out.add('civilian');
  if (s.estate === '贵族') out.add('noble');
  if (s.infected) out.add('infected');
  if (s.has && s.has('retired')) out.add('retired');
  return out;
}

export function rolesAllow(roles: ActorRole[] | undefined, s: State): boolean {
  if (!roles || !roles.length) return true;
  const has = actorOf(s);
  return roles.some(r => has.has(r));
}
