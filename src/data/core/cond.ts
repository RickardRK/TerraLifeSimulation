import type { State } from "../../types";
import { careerPlaces } from "../career/careerTables";

/* 地点判断：精确名或「某地·某座移动城市」这种复合名都算命中。
   用函数替代手写 `[...].includes(s.place) || s.place.startsWith(...)`，
   避免 && / || 优先级写错导致「只要在地名列表里就通过」。 */
export function atPlace(list: string[]) {
  return (s: State): boolean =>
    list.some(p => s.place === p || s.place.startsWith(p + "·"));
}

/* 职业合法地点统一判断：地点表来自 careerTables.CAREER_PLACES。 */
export function atCareerPlace(s: State) {
  const list = careerPlaces(s.country, s.career);
  return list.some(p => s.place === p || s.place.startsWith(p + "·"));
}

/* 年份闭区间 */
export function inYears(from: number, to?: number) {
  const hi = to === undefined ? from : to;
  return (s: State): boolean => s.year >= from && s.year <= hi;
}

/* 职业集合判断（正匹配） */
export function careerIn(list: string[]) {
  return (s: State): boolean => list.includes(s.career);
}
