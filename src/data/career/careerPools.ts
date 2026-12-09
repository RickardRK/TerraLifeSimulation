/* 国家职业池：唯一来源。LOCAL_CAREERS 提供职业定义，这里只列该国开放哪些职业。
   事件 setter / 本地表 / country 列表 / pack careerIds 必须从这里对齐。 */
export const COUNTRY_CAREER_POOLS: Record<string, string[]> = {
  '乌萨斯': ['军人', '矿工', '农人', '工人', '文官', '商人', '学者', '学生'],
  '维多利亚': ['工人', '农人', '学者', '商人', '军人', '议员', '学生'],
  '卡西米尔': ['骑士', '军人', '公司职员', '竞技经纪']
};
