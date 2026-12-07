import type { CampaignDef } from '../../../campaigns/types';

export const ghost_hat: CampaignDef = {
  id: 'ghost_hat',
  name: '灰礼帽',
  intensity: 3,
  year: 1098,
  month: 9,
  stages: [
    {
      text: '灰礼帽的人在仓库等你。他们没有说自己是谁，只说开斯特公爵想谈一桩事。',
      choices: [
        { t: '听他们说完', r: s => { s.add({know:3,fars:2}); return '他们说了很久。最后一句是：信送出去，钱少不了你的。'; } },
        { t: '先问代价', r: s => { s.add({know:2,will:2}); return '他们说：代价就是不能让别人知道。'; } },
        { t: '不接', r: s => { s.add({fars:2,will:1}); return '你转身走了。走到门口，有人叫住你，加了一倍的钱。'; } },
      ]
    },
    {
      text: '信要送到城外。城门口的盘查换了一批人，袖标也换了。',
      choices: [
        { t: '走熟路出城', r: s => { s.add({fars:3,know:1}); return '你走了从前运货的路。路上多了两道卡。'; } },
        { t: '把信缝进衣服里', r: s => { s.add({know:2,fars:2,vit:-1}); return '你把信缝好。过卡的时候，搜的人只看了看你的脸。'; } },
        { t: '找人替你送', r: s => { s.add({wealth:-2,fars:2,fame:1}); return '你找了个人。他把信揣进怀里，没有问是什么。'; } },
      ]
    },
    {
      text: '城外的接应点在一座废弃的教堂。里面的人没有点灯。',
      choices: [
        { t: '把信交出去', r: s => { s.add({will:2,know:2}); return '接信的人点点头。他打开信看了一眼，又合上。'; } },
        { t: '先看信里写了什么', r: s => { s.add({know:4,fame:-1}); if (s.risk(0.2)) { s.add({vit:-3}); return '你拆了信。里面的东西比你想象的更麻烦。'; } return '你看完把信重新封好。封口比原来的浅了一点。'; } },
        { t: '把信留下，人走', r: s => { s.add({fars:3,will:2,fame:-1}); return '你把信放在石台上，走了。身后没有人叫住你。'; } },
      ]
    },
    {
      text: '开斯特的人收下了信。过了几天，城里的风向就变了。',
      choices: [
        { t: '继续做这一行', r: s => { s.add({wealth:3,know:2,fars:1}); return '你继续做。后来有人管你们叫「灰礼帽的人」。'; } },
        { t: '拿钱走人', r: s => { s.add({wealth:4,will:2}); return '你拿了钱。走出很远，才把那顶帽子扔掉。'; } },
        { t: '把见过的事记下来', r: s => { s.add({know:3,will:2,fame:-1}); return '你记了下来。这本东西后来被谁拿走，你不知道。'; } },
      ]
    },
  ]
};
