/* 有学校国家：平民才能进 school_enrolled 线。贵族家学不限国家。 */
export const SCHOOL_COUNTRIES = ['乌萨斯', '维多利亚'];

export function hasSchool(country: string): boolean {
  return SCHOOL_COUNTRIES.includes(country);
}
