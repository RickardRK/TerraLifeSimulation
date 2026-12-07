import type { CampaignDef } from '../../../campaigns/types';

export const hilda_march: CampaignDef = {
  id: 'hilda_march',
  name: '希尔达的队伍',
  intensity: 3,
  year: 1101,
  month: 8,
  stages: [
    {
      text: '队伍要动身了。往南。希尔达说：不勉强任何一位同胞。',
      choices: [
        { t: '去劝不愿走的人', r: s => { s.add({will:3,fame:2}); return '你劝了一夜。有人被你说动，有人把门关上。'; } },
        { t: '帮忙收拾辎重', r: s => { s.add({vit:2,know:2,will:2}); return '你把能带的都捆上车。带不走的，埋在了雪里。'; } },
        { t: '先去前面探路', r: s => { s.add({fars:4,know:2,vit:-2}); return '你走了一天。回来的路上，脚印已经被雪盖了一半。'; } },
      ]
    },
    {
      text: '集团军的小队封了山口。队伍在山这边停了三天，粮食见了底。',
      choices: [
        { t: '带人翻山绕过去', r: s => { s.add({vit:-4,fars:4,will:3}); if (s.risk(0.3)) { s.die('死在乌萨斯的山口'); return '山上下起了雪。你没有翻过去。'; } return '你们翻了两天。翻过去的时候，队伍里少了几个人。'; } },
        { t: '去和封锁的人谈', r: s => { s.add({know:2,fame:2,will:2}); if (s.risk(0.2)) { s.add({vit:-3}); return '你走过去，对面先动了手。'; } return '带队的人说：上头有令。你问：什么令。他没有回答。'; } },
        { t: '留下断后，让队伍先走', r: s => { s.add({fame:4,will:4,vit:-4}); if (s.risk(0.25)) { s.die('断后时死在山口'); return '你守到天黑。队伍走远了才有人回来找你。'; } return '你们守到天黑。找到你的时候，你正靠着石头坐着。'; } },
      ]
    },
    {
      text: '河面结着薄冰。队伍里有人说：过去了就好了。也有人说：过去了也不是家。',
      choices: [
        { t: '带人先过河', r: s => { s.add({fars:3,vit:-3,fame:2}); return '你先下的水。水比想的冷，也比想的浅。'; } },
        { t: '在河边等一等', r: s => { s.add({know:2,will:2}); return '你们等了两天。第三天，上游漂下来东西。'; } },
        { t: '去问希尔达，过了河去哪', r: s => { s.add({know:3,fars:1,will:1}); return '她说了个地方的名字。你记下了。'; } },
      ]
    },
    {
      text: '到南边的时候，队伍已经不剩多少人了。有人留下了，有人没跟上来。',
      choices: [
        { t: '留下来，重新开始', r: s => { s.add({will:4,fame:2,wealth:-1}); return '你们找了块地方。第一年种的东西，收成不好，但活下来了。'; } },
        { t: '继续跟着希尔达走', r: s => { s.add({will:3,fame:3}); s.flag('followed_hilda'); return '你继续跟着。前面的路还长，没有人问有多长。'; } },
        { t: '分开，自己找活路', r: s => { s.leaveCareer(); s.setCareer('流民',0); s.add({fars:3,will:2}); return '你和他们分开走了。走出很远，还能听见他们在唱歌。'; } },
      ]
    },
  ]
};
