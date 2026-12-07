import type { CampaignDef } from '../../../campaigns/types';

export const katorga: CampaignDef = {
  id: 'katorga',
  name: '卡托加',
  intensity: 3,
  year: 1101,
  month: 12,
  stages: [
    {
      text: '集会那天，礼堂里站了三十几个人。名单上写着谁负责印、谁负责传、谁喊第一句。你是第三个。',
      choices: [
        { t: '先开口', r: s => { s.flag('kt_first'); s.add({ fame: 4, will: 3, vit: -2 }); s.risk(0.15); return '你喊完，牌子举起来。军警来得比想象中快。'; } },
        { t: '站在第二排', r: s => { s.flag('kt_second'); s.add({ will: 2, fame: 2 }); return '你在第二排。第一排的人被按倒的时候，你退了两步，又站回去。'; } },
        { t: '负责把牌子递出去', r: s => { s.flag('kt_hand'); s.add({ know: 2, fars: 2 }); return '你一张一张递。递到最后一张，前面已经打起来了。'; } }
      ]
    },
    {
      text: '审讯室很小，桌子后面的人问了三遍同一个问题：名单是谁写的。你说不知道。他合上册子，说：好，那你们一起负责。',
      choices: [
        { t: '咬死不知道', r: s => { s.add({ will: 4, vit: -3 }); s.flag('kt_silent'); return '你被关了两天。出来的时候，腿是麻的。'; } },
        { t: '把责任揽到自己身上', r: s => { s.add({ will: 3, fame: 2, vit: -4 }); s.flag('kt_blame'); return '你说名单是你写的。他们信了，也可能只是需要一个人。'; } },
        { t: '供出三个名字', r: s => { s.add({ wealth: 2, fame: -5, will: -3 }); s.flag('kt_talk'); return '你说了三个名字。第二天，那三个人没有来上课。'; } }
      ]
    },
    {
      text: '卡托加区的封锁又紧了一层：巴普洛维奇的人加高了墙，门口架起重弩，进出都要名单。学生们在各处凿墙、望风、传话——住在这里的人还没搬完，他们想把路先开出来。',
      choices: [
        { t: '带人帮忙开路', r: s => { s.add({ fame: 3, will: 3, vit: -2 }); s.flag('kt_block'); return '你们把铁皮和床架拖到路口。后面的人还在往外搬东西。'; } },
        { t: '去搬档案', r: s => { s.add({ know: 3, fars: 2 }); s.flag('kt_files'); return '档案室里全是名单。你抱走一摞，抱不动第二摞。'; } },
        { t: '先把老弱送出去', r: s => { s.add({ fame: 4, will: 4, vit: -3 }); s.flag('kt_evac'); return '你扶着人往外走。有个老太太一直问你：我们的东西怎么办。'; } }
      ]
    },
    {
      text: '新的一年，一月三日。墙外堆着东西，一层层垫上去——那是伊戈尔大帝的雕像，被推倒了，砸成几块。第一批人踩着它往上爬。墙那一面是有人的，隔着水泥能听见声音。',
      choices: [
        { t: '从缺口挤进去', r: s => { s.add({ vit: -4, will: 4, fame: 3 }); s.flag('kt_climb'); if (s.risk(0.3)) { s.die('死在卡托加的墙下'); return '你挤到一半，墙塌了一截。'; } return '你从缺口挤进去。里面的人扶着你的手，把你往里拽。'; } },
        { t: '在下面递工具', r: s => { s.add({ vit: -3, will: 3 }); s.flag('kt_base'); return '你在下面递工具。手被磨破了很多次，天黑时已经不听使唤。'; } },
        { t: '去找工具砸锁', r: s => { s.add({ know: 2, fars: 3 }); s.flag('kt_lock'); return '你找到一把撬棍。锁开了，门后面是一整条街的人。'; } }
      ]
    },
    {
      text: '一月三日天亮的时候，封锁线退了一点。墙上的口子被撑大了，人一批批往外走。有人数着数，数到一半就不数了。',
      choices: [
        { t: '带人往外冲', r: s => { s.add({ vit: -3, fame: 4, will: 3 }); s.flag('kt_break'); if (s.risk(0.25)) { s.die('死在卡托加突围'); return '你冲在最前面。前面是空的，后面也是。'; } return '你们冲了出去。数人的时候，少了一半。'; } },
        { t: '留下组织撤退', r: s => { s.add({ will: 4, fame: 3 }); s.flag('kt_rear'); if (s.risk(0.2)) { s.die('留在卡托加断后'); return '你留在最后。门在你身后合上的时候，你听见它锁了。'; } return '你是最后一批出去的。回头看了一眼，那边已经没灯了。'; } },
        { t: '把名单和档案带出去', r: s => { s.add({ know: 4, will: 3, fame: 2 }); s.flag('kt_records'); return '你抱着那摞纸跑。后来它们被抄了很多份，抄的人大多没留名字。'; } }
      ]
    }
  ]
};
