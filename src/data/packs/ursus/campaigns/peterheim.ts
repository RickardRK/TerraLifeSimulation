import type { CampaignDef } from '../../../campaigns/types';

export const peterheim: CampaignDef = {
  id: 'peterheim',
  name: '彼得海姆中学',
  intensity: 4,
  year: 1096,
  month: 12,
  stages: [
    {
      text: '门是从外面钉死的，说是「为了安全」。楼里的粮食按人头分，第三天开始有人抢。',
      choices: [
        { t: '守住楼梯口', r: s => { s.add({fame:4,will:4,vit:-2}); if (s.risk(0.3)) { s.add({vit:-7}); return '你们守了六天。第七天，门被打开了，但里面已经不像学校了。'; } return '你们守住了。后来有人在楼梯上刻了一行字，被新来的学生磨掉了。'; } },
        { t: '一个人躲进锅炉房', roles:['civilian','student','noble','infected','retired'], r: s => { s.add({fars:3,will:2}); return '你在锅炉房躲到最后。出来时，楼里安静得不像话。'; } },
        { t: '翻窗出去找吃的', r: s => { s.add({fame:2,know:2,vit:-2}); if (s.chance(0.35)) { s.add({vit:-5}); return '你隔着墙求了很久。外面的人给了一袋面，也记住了你的脸。'; } return '你把墙缝里塞进来的东西捡了回去，一句话也没说。'; } },
      ]
    },
    {
      text: '一个叫凛冬的学生把大家按班分组，把教室改成据点，楼梯口守住。有人不服，她把人叫到楼梯口，回来时手背破了皮；从那以后，名单上再没人多话。',
      choices: [
        { t: '把名单整理出来', r: s => { s.add({know:3,will:2}); return '你记了满满一本。后来这本子被谁拿走了，你不知道。'; } },
        { t: '去和隔壁楼的人联络', r: s => { s.add({fars:3,fame:2}); if (s.risk(0.2)) { s.add({vit:-4}); return '你翻过两个屋顶，被流弹擦了一下。'; } return '你联系上了隔壁楼的人。他们那边更糟。'; } },
        { t: '把吃的分给低年级', r: s => { s.add({will:3,fame:2,vit:-2}); return '你分了自己的那份。低年级的人没有说谢，只是看着你。'; } },
      ]
    },
    {
      text: '第七天，门被打开了。外面的人穿着不属于任何一方的衣服，说是来接人的。',
      choices: [
        { t: '跟着他们走', r: s => { s.add({will:2,know:1}); s.place='新城'; return '你们跟着走了。走出校门的时候，没有人回头。'; } },
        { t: '先去找名单上的人', r: s => { s.add({will:4,fame:2,vit:-3}); if (s.risk(0.3)) { s.die('死在彼得海姆的楼道里'); return '你回去找了一圈，楼塌了。'; } s.place='新城'; return '你带出来三个。第四个已经在名单上划掉了。后来你们被安置到新城。'; } },
        { t: '留在学校，等家人来接', roles:['student'], r: s => { s.add({fars:2,will:1}); s.place='新城'; return '你留下了。后来接你的人没有来，你自己走了出去，在旧城旁的新城落了脚。'; } },
      ]
    },
    {
      text: '你们跟着人流往南。后来有人管那段日子叫「彼得海姆」，像在说一个很远的地方。',
      choices: [
        { t: '把名字记下来', r: s => { s.add({know:3,will:2}); return '你把记得的名字写下来。写到最后，手开始抖。'; } },
        { t: '不再提这件事', r: s => { s.add({fars:3,will:-2}); return '后来再有人问，你说你不记得了。'; } },
        { t: '去找还能上学的孩子', r: s => { s.add({fame:2,know:2,will:2}); return '你找了几个。他们跟着你走了一段，又各自散了。'; } },
      ]
    },
  ]
};
