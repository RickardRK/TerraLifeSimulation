import type { EventDef, State } from "../../types";
import { migrationPlacesAt } from "../world/misc";
import { settlementForPlace } from "../world/migrationEvent";
import { MESSENGER_ENABLED } from "../core/features";

/* 信使是全球职业：职业特色不是坐班，而是不断换地方、把信送到。
   这里的移动只服务职业事件，不改国家、不改身份。 */

function pickDestination(s: State): string {
  const list = migrationPlacesAt(s.country, s.year).filter(p => p !== s.place);
  if (!list.length) return s.place;
  return list[Math.floor(s.rng() * list.length)];
}

function travel(st: State, dest: string): string {
  st.district = '';
  st.place = dest;
  st.settlement = settlementForPlace(st.country, dest);
  st.lastMoveYear = st.year;
  return dest;
}

export const EVENTS: EventDef[] = [
  {
    id:'courier_run', w:8, once:false,
    cond:s => MESSENGER_ENABLED && s.career==='信使' && s.age>=16,
    text:s => '驿站门口又贴了新单子：近郊的、山口的、跨国的，价钱一行一行往下掉。掌柜把最难送的那封压在最下面，说：不急，你挑。',
    choices:[
      { t:'接最远的一趟', r:s => { const to=travel(s,pickDestination(s)); s.add({fars:2,vit:1,wealth:2}); if (s.chance(0.25)) { s.add({vit:-3,wealth:-1}); return '你走了几天，把信送到'+to+'。回程时车轴断了，你在路边等了一夜。'; } return '你走了几天，把信送到'+to+'。收信的人只看了一眼封皮，就签了字。'; } },
      { t:'只跑近郊', r:s => { s.add({fars:1,know:1,wealth:1}); return '你在驿站附近跑了几趟。路不远，回来时天还没黑。'; } },
      { t:'把好路线让给别人，自己留下整理退信', r:s => { s.add({will:2,know:2,fame:1,wealth:-1}); return '你把几封退信重新抄了地址。有人在门口等你，说下个月还有一趟。'; } }
    ]
  },
  {
    id:'courier_road', w:7, once:false,
    cond:s => MESSENGER_ENABLED && s.career==='信使' && s.age>=18,
    text:s => '路被封了。前面是关卡，后面是绕行的小道，天又快黑了。你背上的信不能等，可这条路上的人也不能信。',
    choices:[
      { t:'绕小路，赶在天黑前过山', r:s => { const to=travel(s,pickDestination(s)); s.add({fars:2,will:2}); if (s.chance(0.3)) { s.add({vit:-4,wealth:-1}); return '你在山道上摔了一跤，信还在，膝盖肿了。你赶到'+to+'时，天已经亮了一半。'; } return '你从小路绕过去，赶在天黑前到了'+to+'。没人拦你。'; } },
      { t:'花钱过关卡', r:s => { s.add({wealth:-2,know:1,will:1}); return '你把钱递过去。守卡的人数了两遍，才把路让开。信送到时，封皮上多了一道手印。'; } },
      { t:'掉头，先找地方过夜', r:s => { s.add({will:2,know:1,fame:-1}); return '你掉头回去。那封信晚到了一天。收信的人没说什么，只把门关上。'; } }
    ]
  },
  {
    id:'courier_letter', w:6, once:true,
    cond:s => MESSENGER_ENABLED && s.career==='信使' && s.age>=18,
    text:s => '这封信的收件人已经搬走了。邻居说他去了另一座城，也有人说他死了。信封上没有寄件人的名字，只有一枚旧火漆印。',
    choices:[
      { t:'按地址继续找', r:s => { const to=travel(s,pickDestination(s)); s.add({fars:3,know:2,will:1}); if (s.chance(0.3)) { s.flag('courier_odd_letter'); return '你找到'+to+'，收件人不在。隔壁的人说，那封信他已经等了很久。'; } return '你找到'+to+'，把信交给了收件人的儿子。他拆开看了很久，没有让你等回信。'; } },
      { t:'原样退回驿站', r:s => { s.add({will:2,know:1,fame:1}); return '你把信退回驿站。掌柜看了一眼火漆印，把它锁进了抽屉。'; } },
      { t:'拆开看看里面是什么', r:s => { s.flag('courier_odd_letter'); s.add({know:3,will:-2}); if (s.chance(0.25)) { s.add({fame:-2,wealth:-2}); return '里面只有一张旧地图和半句话。第二天，驿站来了两个不报名字的人。'; } return '里面只有一张旧地图和半句话。你把信重新封好，没再提起。'; } }
    ]
  },
  {
    id:'courier_storm', w:6, once:true,
    cond:s => MESSENGER_ENABLED && s.career==='信使' && s.careerTier>=2 && s.age>=20,
    text:s => '你在山口看见云底压得很低，风里有股铁锈味。老信使说过，这种天色不对。前面是村子，后面是下坡的驿道。',
    choices:[
      { t:'先改道去村子报信', r:s => { const to=travel(s,pickDestination(s)); s.add({fame:3,will:3,fars:1}); s.flag('courier_warned_village'); return '你改道去了'+to+'，把看到的天色告诉了村里的人。第二天，山口那边传来了闷响。'; } },
      { t:'先把信送到，再回头', r:s => { const to=travel(s,pickDestination(s)); s.add({wealth:3,fars:2,vit:-1}); if (s.chance(0.3)) { s.add({vit:-4}); return '你把信送到'+to+'。回程时，山口的路已经不见了。'; } return '你把信送到'+to+'。回程时，山口那边已经戒严。'; } },
      { t:'停下来，把天色记进本子', r:s => { s.add({know:3,fars:2,will:1}); return '你停下来，把云底、风向和时辰都记了下来。后来那一页被人借走过一次。'; } }
    ]
  }
];
