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

/** 不消耗主 RNG 的稳定洗牌：同 key 同顺序，适合 choices 渲染。 */
export function stableShuffle<T>(arr: T[], key: string): T[] {
  const a = arr.slice();
  let h = 2166136261 >>> 0;
  for (let i = 0; i < key.length; i++) { h ^= key.charCodeAt(i); h = Math.imul(h, 16777619); }
  for (let i = a.length - 1; i > 0; i--) {
    h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995) >>> 0;
    const j = h % (i + 1);
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

export function stablePick<T>(arr: T[], key: string): T {
  if (!arr.length) return undefined as any;
  let h = 2166136261 >>> 0;
  for (let i = 0; i < key.length; i++) { h ^= key.charCodeAt(i); h = Math.imul(h, 16777619); }
  return arr[(h >>> 0) % arr.length];
}
