import type { CampaignDef } from '../../../campaigns/types';

export const katorga: CampaignDef = {
  id: 'katorga',
  name: '卡托加',
  intensity: 3,
  year: 1101,
  month: 12,
  perspOf: (career) => career === '学生' ? 'student' : career === '工人' ? 'labor' : null,
  stages: [
    {
      text: '集会那天，礼堂里站了三十几个人。名单上写着谁负责印、谁负责传、谁喊第一句。你是第三个。',
      textBy: {
        labor: '夜班刚下，卡托加那边封区的消息传到了车间。厂里说，谁去谁这个月工钱照扣；可墙外堆着的东西一天比一天多。'
      },
      choices: [
        { t: '先开口', r: s => { s.flag('kt_first'); s.add({ fame: 4, will: 3, vit: -2 }); s.risk(0.15); return '你喊完，牌子举起来。军警来得比想象中快。'; } },
        { t: '站在第二排', r: s => { s.flag('kt_second'); s.add({ will: 2, fame: 2 }); return '你在第二排。第一排的人被按倒的时候，你退了两步，又站回去。'; } },
        { t: '负责把牌子递出去', r: s => { s.flag('kt_hand'); s.add({ know: 2, fars: 2 }); return '你一张一张递。递到最后一张，前面已经打起来了。'; } }
      ],
      choicesBy: {
        labor: [
          { t: '带工友一起去', r: s => { s.flag('kt_worker_group'); s.add({ fame: 3, will: 2, vit: -1 }); return '你叫上了同班的几个人。有人把工牌塞进兜里，谁也没说这算不算旷工。'; } },
          { t: '先回车间把夜班交掉', r: s => { s.flag('kt_worker_shift'); s.add({ wealth: 2, will: -1 }); return '你回车间交了班。再出来时，卡托加那边的路口已经封了。'; } },
          { t: '一个人去墙外看看', r: s => { s.flag('kt_worker_look'); s.add({ fars: 3, know: 1 }); return '你绕到墙外。堆在那里的东西比人还高，有人正往上面垫木板。'; } }
        ]
      }
    },
    {
      text: '审讯室很小，桌子后面的人问了三遍同一个问题：名单是谁写的。你说不知道。他合上册子，说：好，那你们一起负责。',
      textBy: {
        labor: '他们把你带进一间更小的屋子，问的是同一件事：卡托加的名单是谁传进厂里的。桌上放着你的工牌，旁边是几张没写名字的纸。'
      },
      choices: [
        { t: '咬死不知道', r: s => { s.add({ will: 4, vit: -3 }); s.flag('kt_silent'); return '你被关了两天。出来的时候，腿是麻的。'; } },
        { t: '把责任揽到自己身上', r: s => { s.add({ will: 3, fame: 2, vit: -4 }); s.flag('kt_blame'); return '你说名单是你写的。他们信了，也可能只是需要一个人。'; } },
        { t: '供出三个名字', r: s => { s.add({ wealth: 2, fame: -5, will: -3 }); s.flag('kt_talk'); return '你说了三个名字。第二天，那三个人没有来上课。'; } }
      ],
      choicesBy: {
        labor: [
          { t: '把名单藏进工装', r: s => { s.flag('kt_worker_list'); s.add({ will: 3, fars: 1 }); return '你趁他们换班，把名单折进工装内衬。出来时，后背全是汗。'; } },
          { t: '说名单是工会传的', r: s => { s.flag('kt_worker_union'); s.add({ fame: 2, will: 1, wealth: -1 }); return '你把事推给了工会。工会的人后来找过你一次，没有骂，只让你以后别再用他们的名字。'; } },
          { t: '说出三个名字换自己出去', r: s => { s.flag('kt_worker_talk'); s.add({ wealth: 2, fame: -4, will: -2 }); return '你说了三个名字。第二天，车间里的三个工位空了。'; } }
        ]
      }
    },
    {
      text: '卡托加区的封锁又紧了一层：巴普洛维奇的人加高了墙，门口架起重弩，进出都要名单。学生们在各处凿墙、望风、传话——住在这里的人还没搬完，他们想把路先开出来。',
      textBy: {
        labor: '卡托加区的封锁又紧了一层：墙加高了，门口架起重弩。墙里有你认识的人，墙外是还没搬完的居民；厂里的板车和撬棍被集中到路口，登记的人问你要工牌。'
      },
      choices: [
        { t: '带人帮忙开路', r: s => { s.add({ fame: 3, will: 3, vit: -2 }); s.flag('kt_block'); return '你们把铁皮和床架拖到路口。后面的人还在往外搬东西。'; } },
        { t: '去搬档案', r: s => { s.add({ know: 3, fars: 2 }); s.flag('kt_files'); return '档案室里全是名单。你抱走一摞，抱不动第二摞。'; } },
        { t: '先把老弱送出去', r: s => { s.add({ fame: 4, will: 4, vit: -3 }); s.flag('kt_evac'); return '你扶着人往外走。有个老太太一直问你：我们的东西怎么办。'; } }
      ],
      choicesBy: {
        labor: [
          { t: '用板车把老弱运出去', r: s => { s.flag('kt_worker_cart'); s.add({ fame: 4, will: 3, vit: -2 }); return '你推着板车来回跑了四趟。最后一趟回来，车轱辘已经歪了。'; } },
          { t: '去搬工钱账和名册', r: s => { s.flag('kt_worker_ledger'); s.add({ know: 3, fars: 2 }); return '你从车间办公室搬出两箱账本。有人问你搬这个做什么，你说：以后总要有人认账。'; } },
          { t: '守在楼梯口等工友', r: s => { s.flag('kt_worker_stair'); s.add({ will: 3, fame: 2 }); return '你在楼梯口守到换班。工友们一个个上来，最后一个上来时，楼下已经有人喊了。'; } }
        ]
      }
    },
    {
      text: '新的一年，一月三日。墙外堆着东西，一层层垫上去——那是伊戈尔大帝的雕像，被推倒了，砸成几块。第一批人踩着它往上爬。墙那一面是有人的，隔着水泥能听见声音。',
      textBy: {
        labor: '一月三日，墙外那尊伊戈尔大帝的雕像被拆成几块，垫在墙根下。第一批人踩着它往上爬。你身后是车间的工友，前面是墙里的人在敲管子。'
      },
      choices: [
        { t: '从缺口挤进去', r: s => { s.add({ vit: -4, will: 4, fame: 3 }); s.flag('kt_climb'); if (s.risk(0.3)) { s.die('死在卡托加的墙下'); return '你挤到一半，墙塌了一截。'; } return '你从缺口挤进去。里面的人扶着你的手，把你往里拽。'; } },
        { t: '在下面递工具', r: s => { s.add({ vit: -3, will: 3 }); s.flag('kt_base'); return '你在下面递工具。手被磨破了很多次，天黑时已经不听使唤了。'; } },
        { t: '去找工具砸锁', r: s => { s.add({ know: 2, fars: 3 }); s.flag('kt_lock'); return '你找到一把撬棍。锁开了，门后面是一整条街的人。'; } }
      ],
      choicesBy: {
        labor: [
          { t: '开厂里的吊车顶住墙', r: s => { s.flag('kt_worker_crane'); s.add({ vit: -3, fame: 4, will: 2 }); if (s.risk(0.2)) { s.add({ vit: -5 }); return '吊车顶住了墙，也压住了你的腿。后来是工友把你从驾驶室里拖出来的。'; } return '吊车把墙顶开了一道口子。你从驾驶室下来时，手还在抖。'; } },
          { t: '在下面递撬棍', r: s => { s.flag('kt_worker_pry'); s.add({ vit: -2, will: 3 }); return '你在下面递撬棍。递到后半夜，手上全是铁锈和血。'; } },
          { t: '去找工会的人来', r: s => { s.flag('kt_worker_union2'); s.add({ know: 2, fars: 3 }); return '你跑去找工会。值班的人听完，把门锁上，说：今晚谁也没来过。'; } }
        ]
      }
    },
    {
      text: '一月三日天亮的时候，封锁线退了一点。墙上的口子被撑大了，人一批批往外走。有人数着数，数到一半就不数了。',
      textBy: {
        labor: '天亮时，墙上的口子被撑大了，人一批批往外走。厂里的汽笛没有响；你手里还攥着那本名单，纸边已经被汗浸软了。'
      },
      choices: [
        { t: '带人往外冲', r: s => { s.add({ vit: -3, fame: 4, will: 3 }); s.flag('kt_break'); if (s.risk(0.25)) { s.die('死在卡托加突围'); return '你冲在最前面。前面是空的，后面也是。'; } return '你们冲了出去。数人的时候，少了一半。'; } },
        { t: '留下组织撤退', r: s => { s.add({ will: 4, fame: 3 }); s.flag('kt_rear'); if (s.risk(0.2)) { s.die('留在卡托加断后'); return '你留在最后。门在你身后合上的时候，你听见它锁了。'; } return '你是最后一批出去的。回头看了一眼，那边已经没灯了。'; } },
        { t: '把名单和档案带出去', r: s => { s.add({ know: 4, will: 3, fame: 2 }); s.flag('kt_records'); return '你抱着那摞纸跑。后来它们被抄了很多份，抄的人大多没留名字。'; } }
      ],
      choicesBy: {
        labor: [
          { t: '带工友冲出去', r: s => { s.flag('kt_worker_break'); s.add({ vit: -3, fame: 4, will: 3 }); if (s.risk(0.25)) { s.die('死在卡托加突围'); return '你冲在最前面。前面是空的，后面也是。'; } return '你带着工友冲了出去。数人的时候，少了一半。'; } },
          { t: '留下断后', r: s => { s.flag('kt_worker_rear'); s.add({ will: 4, fame: 3 }); if (s.risk(0.2)) { s.die('留在卡托加断后'); return '你留在最后。门在你身后合上的时候，你听见它锁了。'; } return '你是最后一批出去的。回头看了一眼，那边已经没灯了。'; } },
          { t: '把名单和工钱账带出去', r: s => { s.flag('kt_worker_records'); s.add({ know: 4, will: 3, fame: 2 }); return '你抱着账本和名单跑。后来它们被抄了很多份，抄的人大多没留名字。'; } }
        ]
      }
    }
  ]
};
