/* 乌萨斯地理/出身常量：从 misc.ts 抽出，供 CountryPack 和旧代码共用。 */
export interface UrsusRegion {
  name: string;
  kind: 'capital' | 'city' | 'region' | 'common';
  places: string[];
}

export const URSUS_REGIONS: UrsusRegion[] = [
  { name: '圣骏堡', kind: 'capital', places: ['圣骏堡'] },
  { name: '切尔诺伯格', kind: 'city', places: ['切尔诺伯格'] },
  { name: '新城', kind: 'city', places: ['新城'] },
  { name: '泽尔格勒', kind: 'city', places: ['泽尔格勒'] },
  { name: '布列斯克', kind: 'city', places: ['布列斯克'] },
  { name: '远北矿区', kind: 'region', places: ['远北矿区'] },
  { name: '苔原', kind: 'region', places: ['苔原'] },
  { name: '乌卡边境', kind: 'region', places: ['乌卡边境'] },
  { name: '乡野', kind: 'common', places: ['乡下', '无名村庄', '无名小镇', '某座移动城市'] }
];

export const URSUS_DISTRICTS = [...new Set(URSUS_REGIONS.flatMap(r => r.places))];
export const URSUS_PLACE_REGION: Record<string, string> = Object.fromEntries(
  URSUS_REGIONS.flatMap(r => r.places.map(place => [place, r.name] as [string, string]))
);

/** U 的地点 → 区域。乡野仍是内部桶，不伪造具名区域。 */
export function ursusRegionOf(place: string): string {
  const mapped = URSUS_PLACE_REGION[place];
  return mapped === '乡野' ? '' : (mapped || '');
}


export const MOBILE_PLACES = ['圣骏堡', '切尔诺伯格'];

export const URSUS_BIRTH_PLACES = ['无名村庄','无名村庄','无名小镇','无名小镇','某座移动城市','乡下','乡下','苔原','乌卡边境','远北矿区','圣骏堡','切尔诺伯格'];

export const DISTRICTS_DAILY: Record<string, string[]> = {
  '圣骏堡': ['宫墙外的钟一天响三次，宫里的事没人说得清。', '面包房门口排着队，队伍里有穿军装的。', '街口设了卡，排队的人把帽子都压得很低。'],
  '切尔诺伯格': ['厂区的灯一直亮到后半夜，换班的人排着队出厂门。', '城外的地块又在挪，说是要避开天灾区。'],
  '远北矿区': ['极夜还没过去，换班的人打着手电走。', '井口的风带着硫味，吸一口就想咳。', '矿区的喇叭又在念伤亡名单，念到一半停了电。'],
  '乌卡边境': ['关卡开了半天又关了，商队堵在路上。', '驻军换防，镇上难得热闹一天。'],
  '苔原': ['雪化了一层又冻上，走一步滑半步。', '牧人赶着驮兽群往南，说今年的风不对劲。'],
  '卡拉顿': ['源石锅炉的轰鸣声一天到晚不停，烟囱上方的烟没散过。', '感染者工厂换班的时候，街上一下子挤满了人。'],
  '小丘郡': ['郡里的轻工厂早早开了门，烟不大，但一直在冒。', '去伦蒂尼姆的车一天两班，晚的那班总有人赶不上。'],
  '伦蒂尼姆': ['城门口排着队，进出的都要报名字。', '圣王会那边又贴了新告示，看的人不多。'],
  '无名村庄': ['村里的牙兽叫了一夜，早上看，少了两只羽兽。', '谁家娶媳妇，半个村子都去了。'],
  '无名小镇': ['镇上的集市一个月开两次，卖的东西都差不多。', '镇口的路牌被风刮掉了，没人重钉。'],
  '某座移动城市': ['你在这里生活了这么久，也没听人说过这座城叫什么名字。', '城在册子上有个编号，没人念过它的名字。', '城挪过三次，每次都有人下错站。'],
  '乡下': ['地里的活不等人，天不亮就得下田。', '村里来了收粮的，价钱压得很低。', '雪压塌了半边屋顶，一家人挤在炉子边上。'],
  '新城': ['新城的楼还没盖完，脚手架一直没拆。', '旧城那边还封着，说是要清污染，谁都不许进。'],
  '泽尔格勒': ['城里到处是研究所的牌子，门口都有人站岗。', '招工的人说，来这里干活的人，体检要过三遍。'],
  '布列斯克': ['女大公的施粥棚每天开两个时辰，队伍从广场排到河边。', '城里的墙上刷着「仁慈」两个字，刷得很新。']
};

/* 乌萨斯的地区清单（迁移用） */

/* 世界事件的「彩蛋」：年份对得上时，偶尔混进日常句——不写日期，只写听说 */
