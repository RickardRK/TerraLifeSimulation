import type { CampaignDef } from '../../../campaigns/types';

export const zerograd_joint: CampaignDef = {
  id: 'zerograd_joint',
  name: '泽尔格勒·合流',
  year: 1102, month: 1, intensity: 4,
  /* 这一战「站在哪一边」比「干哪一行」更重要：图林的人算边缘队伍，起义矿工算劳工。 */
  perspOf: career => career === '图林追随者' ? 'margin' : career === '起义矿工' ? 'labor' : null,
  stages: [
    {
      text: '泽尔格勒接驳区，林中。一月二十日，中午。林子尽头是接驳区的关卡，关卡后面就是泽尔格勒的城区。队伍里有人问：我们是来救人的，还是来打仗的？',
      choices: [
        { t: '先进城，找安置房', r: s => { s.place = '泽尔格勒'; s.add({ will: 2, fame: 1 }); return '你们贴着接驳区的边往里走。关卡上的人看了一眼袖标，没拦。'; } },
        { t: '先摸清军队的布防', r: s => { s.add({ fars: 3, know: 2 }); return '你们在林子边上待了半天，数清了几个岗哨换班的时间。'; } },
        { t: '分两路，图林的人走另一边', r: s => { s.add({ will: 1, fars: 2 }); return '两队分开走。约定是：城里见。'; } }
      ]
    },
    {
      text: '泽尔格勒集体住宅，第一区。一月二十日，下午五点四十。楼里的灯大半亮着，锅里还有没盛出来的东西。有人看见你们进来，先把孩子往身后拉。',
      choices: [
        { t: '挨家敲门，说清楚来意', r: s => { s.add({ fame: 3, will: 2 }); return '你说你们是来带人走的。有人信，有人把门关上。'; } },
        { t: '先找管事的人', r: s => { s.add({ know: 2, fars: 2 }); return '管事的人说：军队昨天就进城了，你们来晚了。'; } },
        { t: '什么都不说，先帮着搬东西', r: s => { s.add({ vit: -1, fame: 2, will: 2 }); return '你们把楼里的老人一个个背下来。没人问你们是谁。'; } }
      ]
    },
    /* 主城区夜：正文不变，按「你站在哪一边」换选项（combat 守街 / labor 地下与轨道 / margin 找队与护人） */
    {
      text: '泽尔格勒主城区。一月二十一日，凌晨一点二十五分。路灯还亮着。夜里一点二十五分，泽尔格勒的街上没有人。远处传来履带压过路面的声音。',
      choices: [
        { t: '守住这个路口', r: s => { s.add({ vit: -2, will: 3, fame: 1 }); return '你们把路障推过去。履带声停了一会儿，又绕开了。'; } },
        { t: '带人往地下走', r: s => { s.add({ fars: 3, vit: -1 }); return '你们下了地下通道。上面开始响，一声接一声。'; } },
        { t: '去找图林那队人', r: s => { s.add({ will: 2, fame: 2 }); return '你在一栋楼后面找到他们。两边都没说话，只是点了点头。'; } }
      ],
      choicesBy: {
        combat: [
          { t: '守住这个路口', r: s => { s.add({ vit: -2, will: 3, fame: 1 }); s.flag('zj_hold'); if (s.risk(0.12)) { s.die('死在泽尔格勒的路口'); return s.alive ? '你被压在路障底下。爬出来时，履带声已经远了。' : '你把路障推过去。这一次，履带没有绕开。'; } return '你们把路障推过去。履带声停了一会儿，又绕开了。'; } },
          { t: '守住车灯照过来的方向', r: s => { s.add({ fars: 3, vit: -1, arts: 1 }); s.flag('zj_fire'); if (s.risk(0.08)) { s.add({ vit: -3 }); return '你们在二楼守着窗口。对面还了一次手，玻璃碎了一地。'; } return '你们在二楼守着窗口。车灯扫过来，又转走了。'; } },
          { t: '去地下层的出口接人', r: s => { s.add({ fars: 2, know: 2 }); s.flag('zj_exit'); return '第三区地下层的出口开在巷子里。上来的人说，下面还有。'; } }
        ],
        labor: [
          { t: '带人下生活层', r: s => { s.add({ fars: 3, vit: -1 }); s.flag('zj_under'); return '你们掀开检修盖，顺着铁梯下去。上面的响声隔了一层土。'; } },
          { t: '把厂里运料的轨拆一截', r: s => { s.add({ vit: -2, know: 2, will: 2 }); s.flag('zj_rail'); if (s.risk(0.10)) { s.add({ vit: -3 }); return '轨卸到一半，上面的架子塌下来。你们把轨枕横在岔口上，走了。'; } return '你们把运料的轨一节节卸下来，横在通往住宅区的岔口上。'; } },
          { t: '提着矿灯上街，把巡逻引开', r: s => { s.add({ vit: -2, will: 3, fame: 2 }); s.flag('zj_bait'); if (s.risk(0.15)) { s.die('死在泽尔格勒的街上'); return s.alive ? '你把灯举高了。探照灯跟着你转，有人从巷子里把你拖了回去。' : '你把矿灯举高，顺着街走。探照灯跟着你转。'; } return '你绕了两个街区。灯一直亮着，后面的人跟了一路，又走了。'; } }
        ],
        margin: [
          { t: '去找别的队', r: s => { s.add({ fars: 2, know: 2, fame: 1 }); s.flag('zj_teams'); return '你在两条街外找到那队学生。他们蹲在墙根，等一个人回来。'; } },
          { t: '把人往第二区送', r: s => { s.add({ will: 3, fame: 2, vit: -1 }); s.flag('zj_route'); return '你们贴着墙根走。第二区下方那条通道，水泥柱上有记号。'; } },
          { t: '走在最后面', r: s => { s.add({ vit: -2, will: 3, fame: 1 }); s.flag('zj_last'); if (s.risk(0.12)) { s.die('死在泽尔格勒的巷子里'); return s.alive ? '你走在最后面。有人把你从门框下拖了出来。' : '你走在最后面。每过一道门，就数一遍人数。'; } return '人齐了。你最后一个进门。'; } }
        ]
      }
    },
    /* 天亮撤离：四类结局（撤离 / 被俘 / 南走 / 死）按视角分配，前一段的标记影响这一段的死亡与被俘概率 */
    {
      text: '天快亮时，城的另一头开始塌。命令、谣言、火光混在一起。有人说是军队自己开的炮，有人说是天灾。撤离的口子只有一个。',
      choices: [
        { t: '跟着队伍往城外撤', r: s => { s.place = '乡下'; s.add({ will: 2, fars: 2 }); s.flag('zerograd_survivor'); return '你们出了城。回头看的时候，半座城已经黑了。'; } },
        { t: '留下来找还没出来的人', r: s => { s.add({ vit: -3, fame: 4, will: 3 }); if (s.risk(0.25)) { s.die('死在泽尔格勒的火里'); return s.alive ? '你第三次进去，被火掀了回来。' : '你第三次进去，没有再出来。'; } if (s.risk(0.3)) { s.flag('zerograd_captured'); s.leaveCareer(); s.setCareer('流民', 0); s.place = '乡下'; s.add({ fame: -3, vit: -4 }); return '第一集团军的人把你按在地上的时候，天刚亮。'; } s.place = '乡下'; s.flag('zerograd_survivor'); return '你带出来十几个人。后来他们管你叫队长。'; } },
        { t: '往南走，去找那个卡特斯', r: s => { s.place = '乡下'; s.add({ fars: 4, will: 2, fame: -1 }); s.flag('followed_hilda'); return '你往南走。听说那边有个卡特斯带着人。'; } }
      ],
      choicesBy: {
        combat: [
          { t: '跟着塔露拉，把炮口引过去', r: s => { s.add({ vit: -4, fame: 4, will: 3, arts: 2 }); if (s.risk(0.35)) { s.die('死在泽尔格勒的炮火里'); return s.alive ? '你被掀翻在墙根下。醒来时，耳朵里一直在响。' : '第二枚炮弹落在你身后。你没再站起来。'; } s.place = '乡下'; s.add({ fame: 2 }); s.flag('zerograd_survivor'); return '你活着回到队伍里，跟着出了城。城那边还在响。'; } },
          { t: '守住撤离的口子', r: s => { s.add({ vit: -3, fame: 3, will: 3 }); s.flag('zj_rear'); if (s.risk(0.3)) { s.die('死在泽尔格勒的炮火里'); return s.alive ? '你被埋在门口。有人把你刨了出来。' : '你最后一个过。口子塌下来的时候，你没来得及出去。'; } const watch = s.has('zj_fire') || s.has('zj_hold'); if (s.risk(watch ? 0.26 : 0.34)) { s.flag('zerograd_captured'); s.leaveCareer(); s.setCareer('流民', 0); s.place = '乡下'; s.add({ fame: -3, vit: -4 }); return '第一集团军的人把你按在地上的时候，天刚亮。'; } s.place = '乡下'; s.flag('zerograd_survivor'); return '你是最后一批过的。口子后面已经没人了。'; } },
          { t: '把剩下的人收拢，一起走', r: s => { s.add({ will: 3, fame: 2, vit: -1 }); s.place = '乡下'; s.flag('zerograd_survivor'); return '你把三条街上的人往一处收。人齐了，才走。'; } }
        ],
        labor: [
          { t: '从生活层把人带出去', r: s => { s.add({ fars: 3, vit: -1, will: 2 }); if (s.has('zj_under') || s.has('zj_route')) { s.add({ fame: 2, will: 1 }); s.place = '乡下'; s.flag('zerograd_survivor'); return '生活层的路你走过一遍。人从城外那头上来，一个没少。'; } s.place = '乡下'; s.flag('zerograd_survivor'); return '你们从最近的检修口下去，再从城外那头上来。'; } },
          { t: '去东侧控制室，把门打开', r: s => { s.add({ know: 3, fars: 2 }); const reach = s.has('zj_rail') || s.has('zj_teams'); s.add({ fame: reach ? 4 : 2 }); s.place = '乡下'; s.flag('zerograd_survivor'); return reach ? '图纸在矿工手里。东侧控制室的密码，试了三遍。门开了，后面的人跟着涌出去。' : '你摸到东侧控制室。铁门开了。外面的人愣了一下，才往外跑。'; } },
          { t: '回去接最后一批人', r: s => { s.add({ vit: -4, fame: 4, will: 3 }); const safe = s.has('zj_under') || s.has('zj_bait'); if (s.risk(safe ? 0.24 : 0.32)) { s.die('死在泽尔格勒的火里'); return s.alive ? '你被掀翻在楼道里。醒来时，身边的人都走了。' : '你把最后一批人推出去，自己没跟上。'; } if (s.risk(0.35)) { s.flag('zerograd_captured'); s.leaveCareer(); s.setCareer('流民', 0); s.place = '乡下'; s.add({ fame: -3, vit: -4 }); return '第一集团军的人把你按在地上的时候，天刚亮。'; } s.place = '乡下'; s.flag('zerograd_survivor'); return '你带出来十几个人。后来他们管你叫队长。'; } },
          { t: '把料架和推车推倒，堵住后面', r: s => { s.add({ vit: -3, fame: 3, will: 2 }); s.flag('zj_block'); if (s.risk(0.28)) { s.die('死在泽尔格勒的火里'); return s.alive ? '你被压在推车底下。有人把你拖出来，你还能走。' : '料架倒下来的时候，你没有躲开。'; } s.place = '乡下'; s.flag('zerograd_survivor'); return '追兵的车灯停在街口，停了很久。你们从另一头出了城。'; } }
        ],
        margin: [
          { t: '跟着图林，把人带出城', r: s => { s.add({ fame: 3, will: 3, fars: 2 }); s.place = '乡下'; s.flag('zerograd_survivor'); return '图林在最前面。她走得不快，队伍没有停。'; } },
          { t: '回去找没出来的人', r: s => { s.add({ vit: -4, fame: 4, will: 3 }); const safe = s.has('zj_route') || s.has('zj_last'); if (s.risk(safe ? 0.24 : 0.32)) { s.die('死在泽尔格勒的火里'); return s.alive ? '你被埋在楼梯下面。醒来时，天已经亮了。' : '你第三次进去，没有再出来。'; } if (s.risk(0.35)) { s.flag('zerograd_captured'); s.leaveCareer(); s.setCareer('流民', 0); s.place = '乡下'; s.add({ fame: -3, vit: -4 }); return '第一集团军的人把你按在地上的时候，天刚亮。'; } s.place = '乡下'; s.flag('zerograd_survivor'); return '你带出来十几个人。后来他们管你叫队长。'; } },
          { t: '去东侧控制室，把城门全打开', r: s => { s.add({ know: 2, fars: 2, fame: 2 }); s.place = '乡下'; s.flag('zerograd_survivor'); return '图纸在矿工手里。密码照着念了一遍，城门的铁链一根根松开。'; } },
          { t: '往南走，去找那个卡特斯', r: s => { s.place = '乡下'; s.add({ fars: 4, will: 2, fame: -1 }); s.flag('followed_hilda'); return '队伍往南。听说那边有个卡特斯带着人。'; } }
        ]
      }
    }
  ]
};
