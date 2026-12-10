import type { EventDef } from "../../../types";
import { atPlace, careerIn } from "../../core/cond";

/* 无胄盟：不进普通职业池，只能事件入伙。 */
export const KZ_WUZHOU: EventDef[] = [
  {
    id: 'kazimierz_wuzhou_t1', w: 5, once: true, pri: 2,
    cond: s => s.country === '卡西米尔' && s.age >= 18 && !s.has('retired') && !careerIn(['无胄盟','骑士','军人'])(s) &&
      atPlace(['卡瓦莱利亚基','茨沃涅克'])(s) &&
      (!s.career || careerIn(['流民','商人','竞技经纪','记者'])(s)),
    text: s => '有人在巷口叫住你，问你缺不缺钱。他说这活不穿甲，也不上竞技场；做完之后，没有人会记得你。',
    choices: [
      { t: '跟他走', r: s => { s.flag('kz_wuzhou_t1'); s.setCareer('无胄盟',0); s.add({fars:3,will:2,wealth:1}); return '你跟他走进一条没有灯的巷子。从那天起，你的名字不在任何名册上。'; } },
      { t: '拒绝，转身走', r: s => { s.add({will:2,fars:1}); return '你走了。那人没有追，只在背后说：你会回来的。'; } }
    ]
  },
  {
    id: 'kazimierz_wuzhou_t2', w: 5, once: true, pri: 2,
    cond: s => s.country === '卡西米尔' && s.career === '无胄盟' && s.careerTier === 0 && s.has('kz_wuzhou_t1') && s.year - (s.careerSince || s.year) >= 2,
    text: s => '目标是一个退役骑士。他在竞技场里杀过很多人，现在在乡下开马厩。上头说，他知道得太多。',
    choices: [
      { t: '按规矩做', r: s => { s.flag('kz_wuzhou_t2'); s.setCareerTier(1); s.add({wealth:4,fars:2,will:-2}); return '你做了。马厩第二天照常开门，只是没有人来牵马。'; } },
      { t: '放他走', r: s => { s.flag('kz_wuzhou_t2'); s.setCareerTier(1); s.add({fars:4,will:3,fame:-1}); return '你让他走了。回去报告说没找到人，上头看了你很久。'; } }
    ]
  },
  {
    id: 'kazimierz_wuzhou_t3', w: 5, once: true, pri: 2,
    cond: s => s.country === '卡西米尔' && s.career === '无胄盟' && s.careerTier >= 1 && s.has('kz_wuzhou_t2') && s.year - (s.careerSince || s.year) >= 4,
    text: s => '青金大位空出来了。上面要你接，条件是先把上一个位置的人处理掉；那个人教过你怎么用弩。',
    choices: [
      { t: '接，按规矩清位', r: s => { s.setCareerTier(2); s.add({wealth:5,fars:2,will:-3}); return '你接了。青金的位置很安静，安静得能听见自己的呼吸。'; } },
      { t: '不接，离开无胄盟', r: s => { s.leaveCareer(); s.place='乡下'; s.add({fars:4,will:4,fame:-1}); return '你没有接。夜里你从大骑士领消失，没有人来追。'; } },
      { t: '去给那个人报信', r: s => { s.add({fars:3,will:3,fame:-2}); return '你找到了他。他听完，把弩放在桌上，说：你比我当年强。'; } }
    ]
  },
  {
    id: 'kazimierz_wuzhou_daily', w: 5, once: false, cooldown: 3,
    cond: s => s.country === '卡西米尔' && s.career === '无胄盟' && s.age >= 18,
    text: s => '你在一条熟悉的街上走。目标还没有出现，你先看见了一个卖骑士卡的小孩。',
    choices: [
      { t: '买一张卡，等', r: s => { s.add({know:1,wealth:-1,fars:1}); return '你买了一张。小孩认出卡上的人，说了很多话；你听到一句有用的。'; } },
      { t: '换一条路', r: s => { s.add({fars:2,vit:1}); return '你换了一条路。多走了半个城，目标从另一边进了巷子。'; } },
      { t: '今天就到这', r: s => { s.add({will:1}); return '你收了弩，回去睡觉。第二天早上，街上少了一个人。'; } }
    ]
  }
];
