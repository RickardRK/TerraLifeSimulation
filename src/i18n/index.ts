/* i18n 底座：稳定 locale 解析、fallback 字典、t() 插值。
   目前只接入少量 UI 文案；事件正文仍以 zh-CN 为 fallback，后续按模块迁移。 */
export type Locale = 'zh-CN' | 'en-US';

export const SUPPORTED_LOCALES: Locale[] = ['zh-CN', 'en-US'];
export const LOCALE_LABEL: Record<Locale, string> = { 'zh-CN': '简体中文', 'en-US': 'English' };

const ZH: Record<string, string> = {
  'ui.autoFull': '全程自动',
  'ui.manual': '手动选择',
  'birth.confirm': '确认出生',
  'birth.reroll': '重新抽一次',
  'birth.back': '返回',
  'import.open': '导入回放',
  'import.run': '开始复盘',
  'import.close': '返回开始',
  'focus.title': '年度重心',
  'focus.work': '拼命攒钱',
  'focus.health': '保重身体',
  'focus.craft': '钻研本行',
  'focus.quiet': '低调求生'
};

const EN: Record<string, string> = {
  'ui.autoFull': 'AUTO ALL',
  'ui.manual': 'MANUAL',
  'birth.confirm': 'CONFIRM BIRTH',
  'birth.reroll': 'REROLL',
  'birth.back': 'BACK',
  'import.open': 'IMPORT REPLAY',
  'import.run': 'RUN REPLAY',
  'import.close': 'BACK',
  'focus.title': 'ANNUAL FOCUS',
  'focus.work': 'EARN',
  'focus.health': 'HEALTH',
  'focus.craft': 'CRAFT',
  'focus.quiet': 'LIE LOW'
};

const DICTS: Record<Locale, Record<string, string>> = { 'zh-CN': ZH, 'en-US': EN };
let current: Locale = 'zh-CN';

function normalize(raw: string | null | undefined): Locale | null {
  if (!raw) return null;
  const s = raw.toLowerCase();
  if (s.startsWith('en')) return 'en-US';
  if (s.startsWith('zh')) return 'zh-CN';
  return null;
}

/** query 优先，其次 localStorage，最后 zh-CN；支持 ?lang=en-US / ?lang=en */
export function initLocale(search = ''): Locale {
  const q = new URLSearchParams(search).get('lang');
  const fromQuery = normalize(q);
  if (fromQuery) { current = fromQuery; return current; }
  try {
    if (typeof localStorage !== 'undefined') {
      const saved = normalize(localStorage.getItem('terra-locale'));
      if (saved) { current = saved; return current; }
    }
    if (typeof navigator !== 'undefined') {
      const nav = normalize(navigator.language);
      if (nav) { current = nav; return current; }
    }
  } catch (err) { /* 隐私模式下 localStorage 可能不可用 */ }
  return current;
}

export function getLocale(): Locale { return current; }

export function setLocale(locale: Locale): void {
  current = locale;
  try { if (typeof localStorage !== 'undefined') localStorage.setItem('terra-locale', locale); } catch (err) { /* ignore */ }
}

/** key 在 en-US 缺失时回退到 zh-CN；再缺失则返回 fallback/key。 */
export function t(key: string, fallback?: string, params?: Record<string, string | number>): string {
  let text = DICTS[current][key] ?? DICTS['zh-CN'][key] ?? fallback ?? key;
  if (params) for (const k of Object.keys(params)) text = text.split('{' + k + '}').join(String(params[k]));
  return text;
}

export function hasTranslation(key: string, locale: Locale = current): boolean {
  return Object.prototype.hasOwnProperty.call(DICTS[locale], key);
}
