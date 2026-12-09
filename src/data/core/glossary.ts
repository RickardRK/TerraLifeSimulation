/* 国别术语表：审计用，不参与运行时。 */
export const COUNTRY_TERMS: Record<string, { prefer: string[]; forbid: string[] }> = {
  乌萨斯: {
    prefer: ['纠察','集团军','圣骏堡','切尔诺伯格','远北','乌卡'],
    forbid: [],
  },
  维多利亚: {
    prefer: ['巡警','议会','公爵领','伦蒂尼姆'],
    forbid: [],
  },
  谢拉格: {
    prefer: ['蔓珠院','修士','耶拉冈德','圣山','山会记得','族中管事'],
    forbid: ['祭司','圣水','山神','经幡','听音锤','游方祭司'],
  },
};
