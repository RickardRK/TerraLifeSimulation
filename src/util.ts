/* 纯工具函数，无依赖，数据层也能安全引用 */

export function clamp(v: number, a: number, b: number): number {
  return v < a ? a : (v > b ? b : v);
}

/** Fisher–Yates，用状态自带的 rng，保证同 seed 同结果 */
export function shuffle<T>(arr: T[], s: { rng: () => number }): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(s.rng() * (i + 1));
    const t = a[i];
    a[i] = a[j];
    a[j] = t;
  }
  return a;
}
