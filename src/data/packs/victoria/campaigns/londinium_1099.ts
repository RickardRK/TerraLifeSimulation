import type { CampaignDef } from '../../../campaigns/types';
import { SERVING_CHOICES } from './shared';

export const londinium_1099: CampaignDef = {
  id: 'londinium_1099',
  name: '新维多利亚·第一年',
  intensity: 2,
  year: 1099,
  month: 1,
  perspOf: (career, s) => {
    if (['军人','自救军'].includes(career)) return 'veteran';
    if (['议员','文官','商人','学者'].includes(career)) return 'council';
    return null;
  },
  stages: [
    {
      text: '维多利亚废掉君主制后的第一个新年。城里没有烟花，只有清理废墟的声音；配给站照常开门，药还是不够。',
      choices: [
        { t: '去广场看看', roles:['civilian','student','noble','infected','retired'], r: s => { s.add({fars:2,will:2}); return '广场上人不少，旗子换了新的，念名字的人念得很快。'; } },
        { t: '去工地找活', r: s => { s.add({wealth:2,vit:1}); return '工地缺人。你搬了一天石头，工钱按天结。'; } },
        { t: '留在家里', r: s => { s.add({will:1,wealth:1}); return '你留在家里。外面的声音比去年小了很多。'; } },
      ],
      choicesBy: {
        serving: SERVING_CHOICES,
        veteran: [
          { t: '去给死的人点一盏灯', r: s => { s.add({will:3,fame:1}); return '你把灯放在墙根。已经有很多盏了，有些还亮着。'; } },
          { t: '去退伍兵登记处', r: s => { s.add({know:2,wealth:1,will:-1}); return '登记处排着队。表格上问你会什么，你写了「打仗」。'; } },
        ],
        council: [
          { t: '去新议会看看', r: s => { s.add({know:3,fame:1}); return '新议会还在用临时的桌子。文件堆得比人高。'; } },
          { t: '去见公爵们的人', r: s => { s.add({wealth:2,know:2,fame:1}); return '公爵的人说话很客气。他们问你：新议会能撑多久。'; } },
        ],
      }
    },
    {
      text: '新议会开始筹备感染者登记：抚恤、工钱、税。公爵们的军队还驻在城外，每一条都要先谈。',
      choices: [
        { t: '去旁听议会', r: s => { s.add({know:3,fame:1}); return '你站在门外听。里面的人吵了很久，最后只通过了一条。'; } },
        { t: '把听到的传出去', r: s => { s.add({fame:2,know:2}); return '你抄了几份传单。有人接过去看了，也有人不肯接。'; } },
        { t: '回去做自己的事', r: s => { s.add({wealth:1,will:1}); return '你回去了。议会的事，离你很远，又好像很近。'; } },
      ],
      choicesBy: {
        serving: SERVING_CHOICES,
        veteran: [
          { t: '去问问抚恤的事', r: s => { s.add({know:2,will:2}); return '管抚恤的人说：名单还在核。你问什么时候核完，他说：等通知。'; } },
          { t: '去典范军的旧部看看', r: s => { s.add({fars:2,fame:1}); return '旧部还在。有人问你：番号的事，还有没有下文。'; } },
        ],
        council: [
          { t: '把公爵的条件记下来', r: s => { s.add({know:3,fame:1}); return '条件列了七条。每一条都写着「为维多利亚好」。'; } },
          { t: '去找感染者代表谈', r: s => { s.add({know:2,fame:2}); return '代表说话很慢。他说：登记可以，别只登记不管药。'; } },
        ],
      }
    },
    {
      text: '重建的工地上，工钱比战前低，药还是紧。工人开始问：仗打完了，我们的日子什么时候能变。',
      choices: [
        { t: '去工地干活', r: s => { s.add({vit:2,wealth:1}); return '你在工地干了一季。手上有茧，房子也长高了一层。'; } },
        { t: '去帮工人写请愿', r: s => { s.add({fame:2,know:2}); return '你写了一页纸。工人们挨个按了手印。'; } },
        { t: '去药房排队', r: s => { s.add({vit:-1,wealth:-1}); return '药房说抑制剂要等。你排了半天，只买到一点止咳药。'; } },
      ],
      choicesBy: {
        serving: SERVING_CHOICES,
        veteran: [
          { t: '去工地上带一班人', r: s => { s.add({fame:3,will:2,vit:-2}); return '你带了一班人。他们说你比工头讲道理，就是太严。'; } },
          { t: '去问药的事', r: s => { s.add({know:2,fars:2}); return '药的事绕了几道弯，最后绕回同一句话：等。'; } },
        ],
        council: [
          { t: '把工钱的事带进议会', r: s => { s.add({know:2,fame:2}); return '你提了一次。有人说：钱从哪来。'; } },
          { t: '去见赤心医疗的人', r: s => { s.add({know:3,fame:1}); return '埃利西奥还是那样，话说得快，单据摊了一桌。'; } },
        ],
      }
    },
    {
      text: '几个月过去了。伦蒂尼姆的废墟清了大半，议会还在，公爵们也在。药还是不够，但街上的铺子开了一半。',
      choices: [
        { t: '留下来，看看第二年', r: s => { s.add({will:3,fame:1}); return '你留了下来。城里的告示又换了一种写法。'; } },
        { t: '回乡下', r: s => { s.place='乡下'; s.add({fars:3,will:2}); return '你回了乡下。城里的事，你是从报纸上看的。'; } },
        { t: '把这几年的事记下来', r: s => { s.add({know:3,will:3}); return '你记了满满一本。有些名字只记得一半。'; } },
      ],
      choicesBy: {
        serving: SERVING_CHOICES,
        veteran: [
          { t: '去给死的人再点一盏灯', r: s => { s.add({will:3,fame:1}); return '灯还是放在墙根。今年的风小一点。'; } },
          { t: '去名册上找自己的名字', r: s => { s.add({know:2,will:2}); s.retiredFrom='军人'; s.leaveCareer(); s.flag('retired'); return '名册换了一本。你的名字在，旁边写着「退役」。'; } },
        ],
        council: [
          { t: '写一份这一年的事', r: s => { s.add({know:3,fame:1}); return '你写了十几页。写到梅杰女士那一节时，停了很久。'; } },
          { t: '准备下一年的议案', r: s => { s.add({know:2,fame:2,wealth:1}); return '你把议案摊在桌上。第一行写着：药。'; } },
        ],
      }
    },
  ]
};
