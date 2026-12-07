export const SERVING_CHOICES = [
  { t: '随部队留在城外', r: (s: any) => { s.add({will:2,fame:1}); return '你留在城外。城里的告示换了，营地还没有。'; } },
  { t: '去军营报到', r: (s: any) => { s.add({know:2,will:2}); return '你去报到。名册上你的名字还在，番号也还在。'; } }
];

