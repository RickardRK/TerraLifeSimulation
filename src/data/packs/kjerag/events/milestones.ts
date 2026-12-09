import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../core/cond";

export const KJ_EVENTS_MILESTONES: EventDef[] = [
{
    id: 'kjerag_silverlake_entry', w: 20, once: true, pri: 5, must: 1100, month: 12,
    cond: s => s.country === '谢拉格' && s.age >= 14,
    text: s => '三号站台临时加了栅栏。列车从山口进来，车头挂着喀兰贸易的旗，后面的车厢却坐着维多利亚的“观光团”。站台上有人说，耶拉冈德像要在银心湖揭幕了。',
    choices: [
      { t: '去站台帮忙', r: s => { s.flag('kj_1100_entry'); s.flag('kj_1100_labor'); s.startCampaign('kjerag_silverlake'); s.add({ vit: 2, will: 1 }); return '你挤进卸货的人群。箱子上写着礼物，搬起来却比礼物重。'; } },
      { t: '跟着商队看看生意', r: s => { s.flag('kj_1100_entry'); s.flag('kj_1100_trade'); s.startCampaign('kjerag_silverlake'); s.add({ wealth: 1, know: 2 }); return '你跟着布朗陶的商队进了站。维多利亚人用金币付账，商队的人把金币收进袖子。'; } },
      { t: '以朝圣者身份去三号站台', when: s => s.career === '修士', r: s => { s.flag('kj_1100_entry'); s.flag('kj_1100_faith'); s.startCampaign('kjerag_silverlake'); s.add({ will: 2, know: 1 }); return '你往三号站台走。蔓珠院的人说，这次揭幕不只是给外人看的。'; } },
      { t: '留在村里，不去凑热闹', r: s => { s.flag('kj_1100_skip'); s.add({ will: 2, fars: 1 }); return '你留了下来。列车的声音从山口那边传过来，又慢慢远了。'; } }
    ]
  },
  {
    id: 'kjerag_catastrophe_entry', w: 24, once: true, pri: 6, must: 1101, month: 12,
    cond: s => s.country === '谢拉格' && s.age >= 14,
    text: s => '十二月八日，谢拉格下了千年来第一场天灾。佩尔罗契领地的山脚火车站先断了消息，图里卡姆的钟停在八点；圣山方向的天是黑的，像有人把整座山翻了过来。',
    choices: [
      { t: '往圣山脚下的站台跑', r: s => { s.flag('kj_1101_entry'); s.flag('kj_1101_capital'); s.startCampaign('kjerag_catastrophe'); s.add({ will: 2, vit: 1 }); return '你往站台跑。路上全是人，有人往城外跑，也有人往城里跑。'; } },
      { t: '往圣山跑', r: s => { s.flag('kj_1101_entry'); s.flag('kj_1101_mountain'); s.startCampaign('kjerag_catastrophe'); s.add({ fars: 2, will: 2 }); return '你逆着人流往山上走。雪很静，静得不像刚出过事。'; } },
      { t: '先去救身边的人', r: s => { s.flag('kj_1101_entry'); s.flag('kj_1101_rescue'); s.startCampaign('kjerag_catastrophe'); s.add({ fame: 2, vit: 2 }); return '你把邻居从塌了一半的屋子里拖出来。他问：山怎么了？你答不上来。'; } },
      { t: '找地方躲起来，等雪停', r: s => { s.flag('kj_1101_hide'); s.add({ will: 2, fars: 1 }); return '你躲进地窖。外面响了很久，后来只剩下风声。'; } }
    ]
  },
  {
    id: 'kjerag_rebuild_1102', w: 8, once: true, pri: 2,
    cond: s => s.country === '谢拉格' && s.year >= 1102 && s.year <= 1104 && (s.month >= 2 && s.month <= 4) && s.age >= 16 && (s.has('kj_1101_done') || s.has('kj_1101_entry') || s.has('kj_1101_hide')),
    text: s => '天灾之后的第一个春天，圣山脚下的站台重新开了。三族的车队、喀兰贸易的货车、从维多利亚和卡西米尔来的商人，都挤在同一条铁轨边。',
    choices: [
      { t: '去修铁路', r: s => { s.add({ vit: 2, wealth: 1, will: 1 }); return '你抬了一整个春天的枕木。铁轨重新通车那天，站台上没有人讲话。'; } },
      { t: '去蔓珠院听新规矩', r: s => { s.add({ know: 3, will: 2, fame: 1 }); return '恩雅没有讲神迹，只讲重建和开放。老人们听得很安静。'; } },
      { t: '去做点小生意', r: s => { s.add({ wealth: 2, fars: 2 }); return '你从山口进了一批铁器。天灾之后，铁器比粮食好卖。'; } }
    ]
  }
];
