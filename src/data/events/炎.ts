import type { EventDef } from "../../types";
import { careerIn } from "../core/cond";

export const EVENTS: EventDef[] = [

{
    id:'yan_tianshi', w:7, once:true, pri:1,
    cond:s => s.country==='炎' && s.age>=10 && s.age<=26 && ['学者','术师','天师'].includes(s.career || '学者'),
    text:s => '天师府来乡里挑人，先看手，再看眼睛。看懂之后，还要看你敢不敢看回去。',
    choices:[
      { t:'报名', roles:['civilian','student','noble','infected','retired'], r:s => { s.add({arts:4,know:3,fame:2}); if (s.chance(0.3)) { s.setCareer('天师',0); return '你被留下了。第一课不是画符，是站桩，站了三个月。'; } return '你在第二回被刷了下来。回家那天，你把那张报名纸折得很小。'; } },
      { t:'不去，家里的活要紧', r:s => { s.add({will:2,wealth:1}); return '你没去。后来每次路过府衙，你都会想一下另一条路。'; } },
      { t:'托人递话', r:s => { if (s.stats.wealth>=3) { s.add({wealth:-3,fame:4}); s.setCareer('天师',1); return '银子递进去，名字就上了榜。你知道这不光彩，也知道这很管用。'; } s.add({will:2}); return '你找不到能递话的人。'; } }
    ]
  },

{
    id:'yan_caravan', w:7, once:true, pri:1,
    cond:s => s.country==='炎' && s.career==='商人' && s.age>=16,
    text:s => '商帮的船要过闸，官府的文书还差一个印。船在闸口等了三天，货仓里的茶开始返潮。',
    choices:[
      { t:'使钱', r:s => { s.add({wealth:-3,know:2}); return '印盖下来了。船过闸的时候，管事的人冲你拱了拱手。'; } },
      { t:'绕远路走小河', r:s => { s.add({wealth:2,fars:2}); if (s.chance(0.2)) { s.add({wealth:-3}); return '小船搁了浅，湿了两袋茶。剩下的卖出去，刚好不赔。'; } return '你绕了七天。到闸口时，别家的茶还没卸完。'; } },
      { t:'等', r:s => { s.add({will:2,wealth:-2}); return '你等了。第七天闸开了，茶卖了个平价，你学会了下回提前打点。'; } }
    ]
  },

{
    id:'yan_escort', w:8, once:true, pri:1,
    cond:s => s.country==='炎' && s.career==='镖师' && s.age>=16,
    text:s => '这趟镖走的是山道，货主只说「易碎」，不说是什么。出城第二天，后面就跟上了人。',
    choices:[
      { t:'不走山道，绕官道', r:s => { s.add({wealth:1,know:2,will:2}); return '多走了四天，镖费少了一半，货没事。货主脸色不好看，但你活着。'; } },
      { t:'照原路走，凭镖旗过关', r:s => { s.add({fame:4,vit:-2}); if (s.chance(0.35)) { s.add({vit:-8,wealth:-3}); return '对面根本不认旗。你护住了货，也丢了一只耳朵。'; } return '对面看清旗号，掉头走了。镖局的名号值钱，只是这回它替你挡了一刀。'; } },
      { t:'把货打开看', r:s => { s.add({know:3,fame:-2}); if (s.chance(0.3)) { s.add({vit:-5}); return '箱子里是人头。你把它合上，装作什么都没看见。'; } return '箱子里是几方旧砚。你也想不明白为什么有人要抢。'; } },
      { t:'花钱雇两个帮手', r:s => { if (s.stats.wealth>=2) { s.add({wealth:-2,will:1}); return '你雇了两个会点拳脚的。这一趟太平得有点反常。'; } s.add({will:1}); return '你数了数钱袋，只够雇半个。'; } }
    ]
  }
  ,

  /* ───────── 炎：不得进入公共场所 ───────── */
  {
    id:'yan_restricted', w:6, once:true,
    cond:s => s.country==='炎' && s.infected && s.age>=14,
    text:s => '戏院门口的告示换了新的：感染者不得入内。你站在门口听了一会儿，里面在唱你熟悉的调子。',
    choices:[
      { t:'回去', r:s => { s.add({will:2,know:1}); return '你走了。回家路上把那几句唱词在心里过了一遍。'; } },
      { t:'从后门进', r:s => { s.add({fars:2}); if (s.chance(0.35)) { s.add({vit:-3,fame:-2}); return '你被看门的人揪了出来，挨了一顿，名字还被记在了册子上。'; } return '你从后门进去，站在最后一排听完了半场。'; } },
      { t:'托个熟人', r:s => { if (s.stats.wealth>=2) { s.add({wealth:-2,know:2}); return '熟人收下钱，带你从侧门进去，安排在柱子后面。'; } s.add({will:1}); return '你想了想，能托的人一个也没有。'; } }
    ]
  }
  ,

  /* ───────── 门禁 ───────── */
  {
    id:'yan_gate', w:6, once:true, settlement:['mobile','town'],
    cond:s => s.country==='炎' && s.age>=16,
    text:s => '城门口的队伍排了半条街。守门的人一个一个查文书，查到谁，后面的人就往前挪半步。',
    choices:[
      { t:'老实排队', r:s => { s.add({will:2}); return '你排了两个时辰。进门的时候，天已经黑了。'; } },
      { t:'托熟人带进去', r:s => { if (s.stats.wealth>=2) { s.add({wealth:-2,fars:1}); return '熟人把你从侧门带进去，叮嘱你路上别说话。'; } s.add({will:1}); return '你想起的人都不在这座城。'; } },
      { t:'问守门的，为什么查这么严', r:s => { s.add({know:2,fame:-1}); if (s.chance(0.3)) { s.add({will:-1}); return '他抬眼看了你一下，说：你的文书呢。'; } return '他说：最近城里不太平。说完就不再理你。'; } }
    ]
  },

  /* ───────── 衙门的文书 ───────── */
  {
    id:'yan_yamen', w:6, once:true, settlement:['town','mobile'],
    cond:s => s.country==='炎' && s.age>=18,
    text:s => '衙门要一份「里正具结」，证明你在这条街上住了满三年。办事的书吏说，缺一样东西都办不成。',
    choices:[
      { t:'一样一样补齐', r:s => { s.add({know:2,will:2,wealth:-1}); return '你跑了七趟，盖了四个章。最后一个章盖下来的时候，书吏说：早这样不就好了。'; } },
      { t:'塞点东西', r:s => { if (s.stats.wealth>=2) { s.add({wealth:-2,will:-1}); return '东西递进去，第二个章当天就盖了。'; } s.add({will:1}); return '你摸遍全身，拿不出像样的东西。'; } },
      { t:'问书吏，这规矩是哪年定的', r:s => { s.add({know:3,will:1}); return '书吏翻了半天册子，说：很久了。他说完自己也笑了一下。'; } }
    ]
  }
  ,

  /* ───────── 炎的夏：汛 ───────── */
  {
    id:'season_yan_flood', w:6, once:true, season:[1],
    cond:s => s.country==='炎' && s.age>=12,
    text:s => '雨下了七天，河堤上开始有人守夜。里正挨家拍门，说要多的人手上堤。',
    choices:[
      { t:'上堤', r:s => { s.add({vit:3,fame:2,will:1}); if (s.chance(0.25)) { s.add({vit:-5}); return '堤没垮，你垮了。被人抬下来的时候，脚在水里泡得发白。'; } return '你们守了三夜。水退下去那天，堤上有人放了一挂鞭。'; } },
      { t:'把家里的东西搬到高处', r:s => { s.add({wealth:-1,know:1}); return '你把能搬的都搬了。水没进屋，只漫到了台阶第二级。'; } },
      { t:'去帮低处的人家搬', r:s => { s.add({fame:3,will:2,wealth:-1}); return '你帮四户搬了东西。水最后进了两户，但没有淹到人。'; } }
    ]
  }
  ,

  /* ───────── 岁的旧档 ───────── */
  {
    id:'yan_sui_omen', w:5, once:true, settlement:['mobile','town'],
    cond:s => s.country==='炎' && s.age>=28 && careerIn(['天师','学者'])(s),
    text:s => '库房里有一批旧档，封皮上写着「岁」。管库的人说，这些东西不该再翻出来，也不该烧掉。',
    choices:[
      { t:'上报，请上面定夺', r:s => { s.add({know:2,will:2,fame:1}); return '报上去之后，来了两个人把箱子抬走了。抬走之前，其中一个看了你一眼。'; } },
      { t:'自己抄一份留着', r:s => { s.add({know:4,will:2}); if (s.chance(0.25)) { s.add({fame:-2}); return '你抄了三夜。第四天，管库的人问你最近是不是没睡好。'; } return '你把抄本藏在了家里。有些字你不认识，但记住了形状。'; } },
      { t:'原样封回去，当没看见', r:s => { s.add({will:2}); return '你把箱子推回原位。走出库房的时候，外面的日头正常得有点刺眼。'; } }
    ]
  }
];
