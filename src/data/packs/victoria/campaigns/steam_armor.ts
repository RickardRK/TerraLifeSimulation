import type { CampaignDef } from '../../../campaigns/types';

export const steam_armor: CampaignDef = {
  id: 'steam_armor',
  name: '蒸汽甲胄·备用甲',
  intensity: 4,
  year: 1098,
  month: 10,
  stages: [
    {
      text: '工坊里这副甲胄比老工匠还老。林奇爵士把最后一件能用的甲胄带去了大堂，只留下这一副备用甲——缺蒸汽阀，缺燃料，骨架上的漆一碰就掉。',
      choices: [
        { t: '按老工匠说的，一件件修', r: s => { s.add({know:3,will:2}); return '你们修了两天。甲胄的腿动了一下，声音像一头很老的兽。'; } },
        { t: '去拆工坊里别的旧机器', r: s => { s.add({know:2,fars:2,vit:-1}); return '你拆下一堆齿轮和管子。老工匠看了一眼，说：凑合能用。'; } },
        { t: '问一句：林奇为什么把它留下', r: s => { s.add({know:2,will:2}); return '老工匠说：他说这副甲胄太旧，带上去也是拖累；可要是城里还有人想用，就留给他。'; } },
      ]
    },
    {
      text: '十月二日，圣王会西部大堂前的决战打响了。老工匠把甲胄的阀门拧开，蒸汽从接缝里喷出来，甲胄站起来了。',
      choices: [
        { t: '穿上它，去大堂前', r: s => { s.add({vit:-2,fame:2,will:2}); return '甲胄很沉。你走了半条街，才找到自己的步子。'; } },
        { t: '把它推上板车，送到前线', r: s => { s.add({fars:2,will:2,vit:-2}); return '你们几个人推着板车走。路上的人都往两边让。'; } },
        { t: '留在工坊，把阀门关上', r: s => { s.add({know:2,will:1}); return '你把阀门关上。外面的声音，隔着一层铁皮也听得见。'; } },
      ]
    },
    {
      text: '你穿着甲胄到大堂前的时候，阵中那具黑色的蒸汽甲胄正冲向萨卡兹的中军。那是查尔斯·林奇——最后一位蒸汽骑士。他倒下去的时候，整条街都安静了一瞬。',
      choices: [
        { t: '挡在平民前面', r: s => { s.add({fame:4,will:4,vit:-3}); if (s.risk(0.3)) { s.die('死在圣王会西部大堂前'); return '甲胄替你挡了碎片。第二下没挡住。'; } return '你把甲胄挡在人群前。碎片打在铁皮上，像下了一场雹子。'; } },
        { t: '把甲胄推到缺口上，堵住它', r: s => { s.add({fame:3,will:3,vit:-4}); if (s.risk(0.35)) { s.die('死在蒸汽甲胄里'); return '甲胄撑在缺口上。对面压过来的时候，你没能出来。'; } return '甲胄卡在缺口里，挡住了一会儿。够后面的人把人拖走了。'; } },
        { t: '去把林奇拖回来', r: s => { s.add({will:5,fame:3,vit:-3}); if (s.risk(0.25)) { s.die('死在大堂前的阵中'); return '你走到一半，阵线又合上了。'; } return '你把他拖回来的时候，那副黑色甲胄已经不出声了。'; } },
      ]
    },
    {
      text: '仗打完了。甲胄的燃料只够再站一小时。议会来登记旧军产，老工匠坐在门口，等你说把它交给谁。',
      choices: [
        { t: '交给议会登记', r: s => { s.add({fame:2,know:2}); s.flag('steam_armor_given'); return '议会的人把编号登记下来。老工匠在边上看着，没说话。'; } },
        { t: '交给林奇的旧部', r: s => { s.add({will:3,fame:1}); s.flag('steam_armor_kept'); return '几个穿旧军装的人把甲胄推走了。后来听说他们把它擦干净，收了起来。'; } },
        { t: '留在工坊，记下位置', r: s => { s.add({know:3,will:2}); s.flag('steam_armor_kept'); return '你把甲胄推回角落，用帆布盖好。'; } },
      ]
    },
  ]
};
