import type { EventDef } from "../../../../types";
import { atPlace, careerIn, inYears } from "../../../cond";

/* 谢拉格·identity */
export const KJ_EVENTS_IDENTITY: EventDef[] = [

{
  id:'kjerag_family_childhood', w:8, once:true,
  cond:s => s.country==='谢拉格' && s.age>=8 && s.age<=13,
  text:s => {
    const family = s.family || '';
    if (family === '山民') return '山里的孩子要先学会看雪。阿爸说，雪线以上没有三族的规矩，只有风和脚印。';
    if (family === '希瓦艾什') return '家里的长辈在算今年的车皮和矿石。有人提起图里卡姆，说那里连晚上都不熄灯。';
    if (family === '佩尔罗契') return '圣山下来的修士住在家里。长辈让你背祷词，也让你记住圣猎的日子。';
    if (family === '布朗陶') return '家里的账房整天有人进出。长辈说，货栈少一道手续，货就能多走一车。';
    return '你住在三族领地的边上。家里不姓三家的姓，但每年都要给其中一家交粮。';
  },
  choices: s => {
    const family = s.family || '';
    const out = [];
    if (family === '希瓦艾什') out.push({ t:'跟着家里学算车皮和矿石', r:s => { s.add({know:3,wealth:1}); return '你学会了看车皮单。数字背后是矿、铁路，还有谁家在等这批货。'; } });
    else if (family === '佩尔罗契') out.push({ t:'跟着修士背祷词', r:s => { s.add({will:3,know:1}); return '你背下了祷词。山里的风把声音吹散，但你没有停。'; } });
    else if (family === '布朗陶') out.push({ t:'跟着账房学看货栈', r:s => { s.add({know:2,fars:2}); return '你记住了哪一车货该走哪一道门。'; } });
    else if (family === '山民') out.push({ t:'跟着阿爸上山认路', r:s => { s.add({fars:3,vit:2}); return '你记住了三条雪线。阿爸说，第四条要等你自己走。'; } });
    else out.push({ t:'帮家里干活', r:s => { s.add({vit:2,will:1}); return '你干完了家里的活，天黑前又去帮邻居搬了一趟柴。'; } });
    out.push({ t:'去听外地人讲山外的事', r:s => { s.add({know:2,fars:1}); return '你听了一下午。山外有城市、有火车，也有别处的战争。'; } });
    return out;
  }
},

{
  id:'kjerag_family_path', careerEntry:true, w:12, once:true, pri:1,
  cond:s => s.country==='谢拉格' && (!s.career || s.career==='流民') && s.age>=14 && s.age<=22 && s.year>=1090,
  text:s => {
    const family = s.family || '';
    if (family === '希瓦艾什') return '希瓦艾什家给你安排了两条路：去图里卡姆的喀兰贸易，或者去谷地的矿上。家里说，谢拉格不能只靠雪和祷告。';
    if (family === '佩尔罗契') return '佩尔罗契家让你选：去圣山做护卫，或者进蔓珠院做修士。长辈说，刀和经书都是守山的方式。';
    if (family === '布朗陶') return '布朗陶家让你去货栈。菈塔托丝夫人的人说，货走哪条路、账记在哪一页，都是要学一辈子的事。';
    if (family === '山民') return '阿爸把猎弓递给你，说：要么上山，要么下山。山下的三族在争，山里的人只争一口吃的。';
    return '你不姓三家的姓。家里托了关系，让你去图里卡姆找份活；也可以去山里投猎队。';
  },
  choices: s => {
    const family = s.family || '';
    const out = [];
    if (family === '希瓦艾什') {
      out.push({ t:'去图里卡姆的喀兰贸易', r:s => { s.place='图里卡姆'; s.district='图里卡姆'; s.setCareer('公司职员',0); s.add({know:2,wealth:2}); return '你进了喀兰贸易的货栈。账本比雪还厚。'; } });
      out.push({ t:'去谷地的矿上', r:s => { s.place='谷地'; s.district='希瓦艾什领地'; s.setCareer('工人',0); s.add({vit:2,wealth:1}); return '你下了矿。井下的灯比雪亮。'; } });
    } else if (family === '佩尔罗契') {
      out.push({ t:'去圣山做护卫', r:s => { s.place='圣山'; s.district='佩尔罗契领地'; s.setCareer('卫士',0); s.add({vit:2,will:2}); return '你站到了圣山的阶前。风从山上来，吹得刀鞘发响。'; } });
      out.push({ t:'进蔓珠院做修士', r:s => { s.place='蔓珠院'; s.district='佩尔罗契领地'; s.setCareer('修士',0); s.add({will:3,know:1}); return '你换上修士的衣服。经书上的字比雪还冷。'; } });
    } else if (family === '布朗陶') {
      out.push({ t:'去布朗陶货栈管账', r:s => { s.place='布朗陶货栈'; s.district='布朗陶领地'; s.setCareer('商人',0); s.add({know:2,wealth:2}); return '你坐进了货栈的账房。每一车货都有名字。'; } });
      out.push({ t:'去图里卡姆跑商路', r:s => { s.place='图里卡姆'; s.district='图里卡姆'; s.setCareer('信使',0); s.add({fars:2,wealth:1}); return '你开始在图里卡姆和三族领地之间送东西。'; } });
    } else if (family === '山民') {
      out.push({ t:'上山做猎人', r:s => { s.place='雪线猎村'; s.district='山区'; s.setCareer('猎人',0); s.add({fars:3,vit:2}); return '你上了雪线。阿爸把你的箭数了一遍，没说话。'; } });
      out.push({ t:'下山去图里卡姆做工', r:s => { s.place='图里卡姆'; s.district='图里卡姆'; s.setCareer('工人',0); s.add({vit:2,wealth:1}); return '你下了山。图里卡姆的灯比雪线亮，也比雪线吵。'; } });
    } else {
      out.push({ t:'去图里卡姆找份活', r:s => { s.place='图里卡姆'; s.district='图里卡姆'; s.setCareer('工人',0); s.add({vit:2,wealth:1}); return '你进了城。工头问你会什么，你说什么都能干。'; } });
      out.push({ t:'去山里投猎队', r:s => { s.place='雪线猎村'; s.district='山区'; s.setCareer('猎人',0); s.add({fars:2,vit:1}); return '你跟着猎队进了山。山里的规矩比城里少，也比城里硬。'; } });
    }
    out.push({ t:'不按家里的安排，自己去闯', r:s => { s.family=''; s.estate='平民'; s.place='图里卡姆'; s.district='图里卡姆'; s.add({will:3,fars:2}); return '你没有接家里的安排。图里卡姆很大，大到可以装作没有姓。'; } });
    return out;
  }
},

{
  id:'kjerag_mountain_life', careerEntry:true, w:7, once:true,
  cond:s => s.country==='谢拉格' && (!s.career || s.career==='流民') && s.age>=15 && (s.district==='山区' || atPlace(['雪线猎村','猎场','无名村庄','无名小镇'])(s)),
  text:s => '雪线以上的日子不看三族的历法。冬天来得早，猎物越来越少；山下的人偶尔上来，用盐和铁换毛皮，也问山里有没有那种东西。',
  choices:[
    { t:'做雪猎，守住这条线', r:s => { s.setCareer('猎人',0); s.add({fars:3,vit:2}); return '你成了猎人。雪线以上，三族的名字没有脚印有用。'; } },
    { t:'给山下人做向导', r:s => { s.setCareer('信使',0); s.add({fars:2,know:2,wealth:1}); return '你带人过雪线。有人去找矿，有人去找圣山，也有人只是来送死。'; } },
    { t:'搬去图里卡姆', r:s => { s.place='图里卡姆'; s.district='图里卡姆'; s.setCareer('工人',0); s.add({vit:2,wealth:1}); return '你下了山。图里卡姆的灯一直亮到后半夜。'; } }
  ]
},

{
  id:'kjerag_capital_life', careerEntry:true, w:7, once:true,
  cond:s => s.country==='谢拉格' && (!s.career || s.career==='流民') && inYears(1090,1103)(s) && s.age>=16 && (s.district==='图里卡姆' || atPlace(['图里卡姆','图里卡姆工业区','图里卡姆关口','三号站台'])(s)),
  text:s => '图里卡姆是谢拉格唯一像城市的地方。火车、货栈、喀兰贸易的楼，还有三家各自的铺子，全挤在南侧关口里边。',
  choices:[
    { t:'进喀兰贸易做文员', r:s => { s.setCareer('公司职员',0); s.add({know:2,wealth:2}); return '你进了喀兰贸易。窗外的火车一列接一列。'; } },
    { t:'在关口做搬运和押货', r:s => { s.setCareer('工人',0); s.add({vit:3,wealth:1}); return '你在关口扛货。三家的货都要从你肩上过。'; } },
    { t:'去三族铺子之间做掮客', r:s => { s.setCareer('商人',0); s.add({know:2,fars:2,wealth:1}); return '你开始替三家牵线。钱来得快，名字也传得快。'; } }
  ]
},

{
  id:'kjerag_family_politics', w:9, once:true, pri:2,
  cond:s => s.country==='谢拉格' && inYears(1096,1097)(s) && s.age>=16 && ['希瓦艾什','佩尔罗契','布朗陶'].includes(s.family || '') && (s.estate==='贵族' || s.careerTier>=2 || (s.careerTier>=1 && careerIn(['商人','公司职员','文官'])(s))),
  text:s => {
    const f=s.family || '';
    if(f==='希瓦艾什') return '希瓦艾什家的会议上，恩希欧迪斯提出把谷地和矿区交给蔓珠院，也把三族议会的一部分权力交出去。有人沉默，有人把杯子放下了。';
    if(f==='佩尔罗契') return '佩尔罗契家的营地里，阿克托斯在擦他的斧头。他说，圣山不是谈判桌，也绝不让铁路修到山脚。';
    return '布朗陶家的账房里，菈塔托丝在算今年关口的货。她问：如果三族真的翻脸，图里卡姆的生意还能做几天？';
  },
  choices:[
    { t:'站在自家人这边', r:s => { s.flag('kj_family_side'); s.add({fame:2,will:2}); return '你站到了自家人身后。有人拍了拍你的肩，说：记住你姓什么。'; } },
    { t:'主张退一步，别让三族打起来', r:s => { s.flag('kj_family_peace'); s.add({know:3,will:2,fame:-1}); return '你说了一句退一步。屋子里安静了很久，没有人接话。'; } },
    { t:'去找圣女的人，听他们怎么说', r:s => { s.flag('kj_family_saint'); s.add({fars:3,know:2}); return '你去了蔓珠院的人那边。他们说的话很轻，但每一句都像在称重量。'; } }
  ]
}

];
