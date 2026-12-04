/* 战役：进入后时间放慢到「天」，按 PRTS 时间线推进。
   每个阶段有正文与选项，选项改变兵力/补给/位置，走完回到月度时间。 */
import type { CampaignDef } from '../../campaigns/types';

export const CAMPAIGNS_URSUS: Record<string, CampaignDef> = {
  zerograd_joint: {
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
  },

  chernobog: {
    id: 'chernobog',
    name: '切尔诺伯格',
    intensity: 5,
    year: 1096,
    month: 12,
    stages: [
      {
        text: '12 月 23 日，天没亮，第一声爆炸从动力区的方向传来。你们的任务是把守东边的那个岔口，等后队上来。',
        choices: [
          { t: '守住岔口', r: s => { s.add({ will: 3, vit: -1 }); s.flag('cg_hold'); if (s.risk(0.15)) { s.add({ vit: -5 }); s.expose(6); return '你们守到中午。对面先动了手，你被压在墙根底下，爬出来时耳朵在响。'; } return '你们守到中午。后队没来，来的是从动力区退下来的人。'; } },
          { t: '带人往动力区靠', r: s => { s.add({ vit: -2, fame: 2 }); s.flag('cg_push'); return '你带人往烟最浓的地方走。路上捡到一只没炸的装置。'; } },
          { t: '先找制高点', r: s => { s.add({ fars: 3, know: 1 }); s.flag('cg_high'); return '你占了钟楼。从上往下看，半座城已经黑了。'; } },
          { t: '去动力区看看（你认得路）', r: s => { s.add({ fars: 2, know: 2, arts: 1 }); s.flag('cg_power'); return '你从后街绕到动力区的侧门。这里的路你走过很多次，闭着眼也知道哪里有台阶。'; } }
        ]
      },
      {
        text: '第二天，天灾的云压到城头。广播说「局势可控」，然后连广播也停了。',
        choices: [
          { t: '组织人往城外撤', r: s => { s.add({ will: 3, fame: 2 }); s.flag('cg_evac'); return '你带着两百多人往南门走。有人不肯走，说家里还有人。'; } },
          { t: '留在城里继续打', r: s => { s.add({ vit: -2, fame: 3 }); s.flag('cg_fight'); if (s.risk(0.2)) { s.add({ vit: -6 }); s.expose(10); return '你们把街垒又垒高了一层。第三天它塌了，压住了两个人。'; } return '你们把街垒又垒高了一层。'; } },
          { t: '去收治区找药', r: s => { s.add({ know: 2, will: 2 }); s.expose(4); return '收治区的门锁着。你们把锁砸了。'; } }
        ]
      },
      {
        text: '第三天，补给断了。每人一天半份口粮，水按班分。有人开始啃皮带。',
        choices: [
          { t: '把口粮平分', r: s => { s.add({ will: 3, fame: 2 }); s.flag('cg_share'); return '你把自己那份也倒进锅里。没人说话，锅底刮得很响。'; } },
          { t: '先紧着还能打的', r: s => { s.add({ know: 2, will: 1 }); s.flag('cg_ration'); return '你把名单重新排了一遍。有人没被排进去，也没争。'; } },
          { t: '带人出去找', r: s => { s.add({ vit: -3, fars: 2 }); if (s.risk(0.3)) { s.add({ vit: -4 }); s.expose(8); return '你们在一间仓库里找到罐头，也遇上了另一拨人。'; } return '你们找到半车压缩粮。回来时路上多了两具尸体，不是自己人。'; } }
        ]
      },
      {
        text: '第四天夜里，对面把动力区的残部压过来。你们听见履带声，也听见有人在喊你的名字。',
        choices: [
          { t: '顶上去', r: s => { s.add({ vit: -5, fame: 4, will: 3, arts: 3 }); s.flag('cg_charge'); if (s.risk(0.3)) { s.die('死在切尔诺伯格的街垒上'); return '你冲出去，然后一切都停了。'; } return '你们把履带声逼退了两条街。数人的时候，少了七个。'; } },
          { t: '边打边退到地下', r: s => { s.add({ fars: 4, will: 2 }); s.flag('cg_under'); return '你们退进地下管网。上面在烧，下面只有水声。'; } },
          { t: '放下武器，带人投降', r: s => { s.flag('cg_surrender'); s.add({ will: -3, fars: 2 }); return '你把武器堆在路口，举着手走出去。对面看了你很久。'; } }
        ]
      },
      {
        text: '第七天，城没挪开，天灾压了下来。石头在街上滚，玻璃像雨一样落。',
        choices: [
          { t: '带人往地基层跑', r: s => { s.add({ vit: -2, will: 3, fars: 2 }); s.expose(10); s.flag('cg_deep'); return '地基层挤满了人。有人在数还剩多少空气。'; } },
          { t: '回地面救人', r: s => { s.add({ vit: -4, fame: 4, arts: 2 }); s.expose(14); if (s.risk(0.25)) { s.die('死在天灾落下的切尔诺伯格'); return '你背出两个人，第三次没回来。'; } return '你从塌了一半的楼里背出四个人。第五个没能拉动。'; } },
          { t: '找还能动的车', r: s => { s.add({ fars: 3, know: 2 }); s.flag('cg_vehicle'); return '你们找到一辆还能动的运粮车。油箱只剩三分之一。'; } }
        ,
          { t: '走水管通道（你关过这边的总阀）', when: s => s.has('cg_water'), r: s => { s.add({ fars: 3, vit: 2 }); return '你记得这条通道。关了总阀之后，里面是干的。'; } }]
      },
      {
        text: '第十天，队伍只剩当初的三成。有人开始问你：我们到底在守什么。',
        choices: [
          { t: '说实话：不知道', r: s => { s.add({ will: 4, fame: 1 }); s.flag('cg_honest'); return '你说了不知道。没人走，反而有人笑了一下。'; } },
          { t: '说：守到有人来接', r: s => { s.add({ will: 2, fame: 2 }); s.flag('cg_wait'); return '你说了这句。后来没有人来。'; } },
          { t: '让他们自己选', r: s => { s.add({ will: 3, fars: 3 }); s.flag('cg_choose'); return '你把选择交出去。一半人走了，一半人留下。'; } }
        ]
      },
      {
        text: '第十四天，南边的封锁线松了一个口子。有人说是第三集团军让开的，也有人说只是没人在意。',
        choices: [
          { t: '连夜穿过去', r: s => { s.add({ vit: -3, fars: 4 }); s.flag('cg_breakout'); return '你们在夜里过线。回头时，城只剩下一个轮廓。'; } },
          { t: '留下来，等最后一批人', r: s => { s.add({ vit: -4, fame: 5, will: 3 }); s.expose(10); s.flag('cg_rearguard'); if (s.risk(0.3)) { s.die('留在切尔诺伯格断后'); return '你留下了。第三批人之后，没有第四批。'; } return '你等到了最后一批。天亮时，队伍里多了几十个不认识的人。'; } }
        ]
      },
      {
        text: '第二十一天，你们在一片焦黑的空地上停下来。有人问你接下来去哪。',
        choices: [
          { t: '往南，去新城', r: s => { s.place = '乡下'; s.flag('cg_south'); s.add({ will: 3 }); return '你们往南走。路上开始有人叫这地方「旧城」。'; } },
          { t: '留在这片废墟', r: s => { s.place = '乡下'; s.flag('cg_ruins'); s.add({ will: 2, fars: 2 }); return '你们没走。废墟里能捡的东西比想象的多。'; } },
          { t: '散了吧', r: s => { s.leaveCareer(); s.setCareer('流民', 0); s.add({ fars: 3 }); return '队伍散了。你最后一个走，把旗子折好塞进包里。'; } },
          { t: '把记下的名字一人分一份', when: s => s.has('cg_record'), r: s => { s.add({ will: 3, fame: 2, know: 1 }); return '你把纸拆开，一人一份。有人接过去，没说话，只是收好。'; } }
        ]
      }
    ]
  },

  zerograd: {
    id: 'zerograd',
    name: '泽尔格勒',
    intensity: 4,
    year: 1102,
    month: 1,
    stages: [
      {
        text: '一月二十日，你们连奉命进入泽尔格勒。城里很干净，干净得不像有几十万人住着。命令上说：维持秩序，协助清点。',
        choices: [
          { t: '按命令守路口', r: s => { s.add({ will: 2, vit: -1 }); s.flag('zg_gate'); return '你们守了一天。进出的人都有卡片，卡片上没有名字。'; } },
          { t: '跟着工兵下地下层', r: s => { s.add({ fars: 3 }); s.flag('zg_under'); return '地下层比上面暖和。墙是新的，门也是新的，都从外面锁。'; } },
          { t: '去找旧同僚打听', r: s => { s.add({ know: 3, fame: 1 }); s.flag('zg_info'); return '你找到一个当年的班长。他说：别问，问就是「能源开发」。'; } }
        ]
      },
      {
        text: '当天下午，石墙那边传来持续的震动。有人说是机器，有人说是别的。上头把你们连调过去警戒。',
        choices: [
          { t: '去石墙警戒', r: s => { s.add({ vit: -2, will: 2 }); s.flag('zg_wall'); return '墙很高，看不见里面。震动一下一下，很规律。'; } },
          { t: '把守卫换到外围', r: s => { s.add({ fars: 2, fame: 2 }); s.flag('zg_pull'); return '你把岗哨往外挪了三十米。有人问为什么，你说视野好。'; } },
          { t: '申请调离', r: s => { s.add({ know: 2, will: -1 }); s.flag('zg_leave_req'); return '申请递上去了。批不批，要等。'; } }
        ]
      },
      {
        text: '傍晚，一支队伍从接驳区方向过来，打头的是个女人。有人低声说：那是图林。',
        choices: [
          { t: '按命令拦下', r: s => { s.add({ will: 2, fame: -1 }); s.flag('zg_block'); return '你们把路封了。她把证件递过来，你看了一眼，放行。'; } },
          { t: '装作没看见', r: s => { s.add({ fars: 3, will: 2 }); s.flag('zg_let'); return '你把队伍往边上带了一步。她走过去时看了你一眼。'; } },
          { t: '跟着他们走一段', r: s => { s.add({ fars: 3, fame: 2 }); s.flag('zg_follow'); return '你换了便装，跟在他们后面进了主城区。'; } }
        ]
      },
      {
        text: '第二天，炮声。第一集团军的炮口抬起来的时候，你们还在城里。命令：撤到第二道防线，掩护平民。',
        choices: [
          { t: '掩护平民先走', r: s => { s.add({ vit: -3, fame: 4, will: 3 }); s.flag('zg_cover'); if (s.risk(0.3)) { s.die('死在泽尔格勒的炮火里'); return '你把人送出去了，自己没走成。'; } return '你们把人送到城外。回头看，城的半边已经平了。'; } },
          { t: '先保住自己的连', r: s => { s.add({ will: 1, fame: -2 }); s.flag('zg_self'); return '你们撤得很快。名单上写的是「按令转移」。'; } },
          { t: '带人去石墙', r: s => { s.add({ vit: -4, fame: 3, arts: 3 }); s.expose(8); s.flag('zg_wall2'); if (s.risk(0.35)) { s.die('死在石墙内部'); return '你进去了，没出来。'; } return '你们在石墙里看见的东西，后来没人愿意写进报告。'; } }
        ]
      },
      {
        text: '同一阵子，你们被派去城东的诊所协助「转移」。医生叫纳杰日达，她把病历本抱在怀里，说这些人的病不是传染病，是粉尘——是从那面墙后面来的。没人接她的话。',
        choices: [
          { t: '把病历本收走', r: s => { s.flag('zg_records'); s.add({ know: 3, will: -2 }); return '你收走了病历本。她看着你，没有拦。'; } },
          { t: '让她留着，回去报告说没有', r: s => { s.flag('zg_doctor'); s.add({ will: 3, fame: 1 }); return '你说诊所里没有需要转移的人。报告交上去，没人核。'; } },
          { t: '问她墙后面是什么', r: s => { s.add({ know: 3, will: 2 }); return '她只说了三个字：燃料。然后就不说了。'; } }
        ]
      },
      {
        text: '一月二十二日下午，你们到了石墙。门是从外面锁的，里面有人。带队的说：这里的东西叫「感染者资源」，清点完就能走。',
        choices: [
          { t: '照单清点', r: s => { s.flag('zg_count'); s.add({ will: -3, know: 2 }); return '你数到第四排就不数了。名单上写的是编号，不是名字。'; } },
          { t: '把门打开', r: s => { s.flag('zg_open'); s.add({ vit: -3, fame: 3, will: 4, arts: 2 }); if (s.risk(0.2)) { s.die('死在泽尔格勒石墙的门前'); return '门开了。里面的人往外跑，你被挤在门框上。'; } return '门开了。里面的人往外跑，没有一个回头看你是谁。'; } },
          { t: '退到外面抽烟', r: s => { s.add({ fars: 2, will: 1 }); return '你在墙外站了半小时。里面的声音你听不清，也不想听清。'; } }
        ]
      },
      {
        text: '一月二十二日傍晚，城已经不用再守了。上头说：清点，收队。',
        choices: [
          { t: '照实写报告', r: s => { s.flag('zg_report'); s.add({ know: 3, will: 3, fame: 2 }); return '你写了看见的。报告交上去，再没下文。'; } },
          { t: '写一份能过关的', r: s => { s.add({ know: 2, wealth: 1 }); return '你写「一切按计划进行」。第二个月，你升了一级。'; } },
          { t: '把名单抄一份带走', r: s => { s.flag('zg_leak'); s.add({ will: 4, fame: -1 }); return '你把名单折好放进靴筒。出城的时候没人查。'; } }
        ]
      }
    ]
  },

  zerograd_taint: {
    id: 'zerograd_taint',
    name: '泽尔格勒·新家园',
    intensity: 3,
    year: 1102,
    month: 1,
    stages: [
      {
        text: '列车到站的时候，有人发给你一张卡片，上面只有编号。安置房的墙是新的，床也是新的，桌上还有一盒没拆封的药。邻居说：这里管药、管饭，只要别问墙后面是什么。',
        choices: [
          { t: '先住下，把药吃了', r: s => { s.add({ vit: 2, will: 1 }); s.flag('zt_med'); return '药吃下去，咳得轻了些。你开始觉得这地方也许真的能住。'; } },
          { t: '去问墙后面是什么', r: s => { s.add({ know: 2, will: 2 }); s.flag('zt_ask'); return '没人回答。问第二遍的时候，对方把登记本翻了一页。'; } },
          { t: '把卡片上的编号刮掉', r: s => { s.flag('zt_nocard'); s.add({ fars: 3, will: 2 }); return '你把编号刮花。后来发药的人看了你一眼，还是给了。'; } }
        ],
        choicesBy: {
          labor: [
            { t: '先看药盒上的批号', r: s => { s.add({ know: 3, will: 1 }); s.flag('zt_batch'); return '批号是新的，可药的封口是旧的。你在厂里见过这种改封。'; } },
            { t: '去问住得久的人', r: s => { s.add({ know: 2, fame: 1, fars: 1 }); return '住了三个月的人说：别问墙，问了就换房间。'; } },
            { t: '把药留着不吃', r: s => { s.add({ fars: 2, know: 1 }); if (s.risk(0.1)) { s.add({ vit: -3 }); return '你没吃。第三天开始发热。'; } return '你把药压在枕头下。没人查。'; } }
          ],
          margin: [
            { t: '先摸清这栋楼的出口', r: s => { s.add({ fars: 3, vit: -1 }); s.flag('zt_exit'); return '你数了出口：两道门，一道被锁着。'; } },
            { t: '把卡片藏起来', r: s => { s.add({ fars: 2, will: 1 }); return '你把卡片塞进鞋里。'; } },
            { t: '跟着别人怎么做就怎么做', r: s => { s.add({ will: 1, know: 1 }); return '你看别人排队、吃药、睡觉。你也一样。'; } }
          ]
        }
      },
      {
        text: '住了几天，你发现隔壁的女人在洗一件外套，洗得很用力。她说她妹妹得了「怪病」，不是矿石病，是另一种——医生纳杰日达也说不清。',
        choices: [
          { t: '去诊所帮忙', r: s => { s.add({ know: 2, will: 2 }); s.expose(5); s.flag('zt_clinic'); return '诊所里排到门外。纳杰日达医生一个人看两百个人，说话还是很慢。'; } },
          { t: '帮她把外套烧了', r: s => { s.add({ will: 2, fars: 1 }); s.flag('zt_coat'); return '外套在炉子里烧出一股甜味。她看着火，一句话没说。'; } },
          { t: '离那家人远一点', r: s => { s.add({ fars: 2, will: -2 }); return '你搬到了走廊另一头。夜里还是能听见那女孩在咳。'; } }
        ]
      },
      {
        text: '又过了几天，安置房开始点名。点到最后，有几个人没有应。发药的人说他们「转去别处治疗」了，名单上没有写去哪里。',
        choices: [
          { t: '去问转去哪了', r: s => { s.add({ know: 3, will: 2 }); s.flag('zt_traced'); return '问了三个人，得到三种说法。你记住了其中一个人的名字。'; } },
          { t: '把自己的卡片藏起来', r: s => { s.flag('zt_hide'); s.add({ fars: 3 }); return '你把卡片缝进衣里。第二天点名，念到你的编号时，你应了一声。'; } },
          { t: '跟着名单走', r: s => { s.flag('zt_wall'); s.add({ will: -2, know: 2 }); return '你跟到石墙门口。门开了一次，你看见里面排着的不是机器。'; } }
        ]
      },
      {
        text: '石墙里面，一层层排着的都是人，手背亮着。穿白衣服的人说这叫「能源开发」，说你们是自愿来的。你想起那张卡片，上面确实没有写「自愿」两个字。',
        choices: [
          { t: '把编号抄下来，带出去', r: s => { s.flag('zt_list'); s.add({ will: 4, know: 2 }); s.expose(6); return '你把编号抄在衬里。后来有人拿着同一份名单来找过你。'; } },
          { t: '想办法把门弄开', r: s => { s.flag('zt_break'); s.add({ vit: -4, fame: 3, will: 4 }); if (s.risk(0.3)) { s.die('死在泽尔格勒石墙里'); return '门开了，你没能出去。'; } return '门开了一条缝。有人挤出去了，也有人被踩在下面。'; } },
          { t: '闭上眼睛，等发药', r: s => { s.add({ will: -4, vit: -2 }); return '你闭上眼。药还是照发，只是剂量越来越小。'; } }
        ]
      },
      {
        text: '一月二十二日傍晚，城里乱了。有人在传：一支叫图林的队伍从接驳区进来了，带队的还是那个图林。也有人说：塔露拉在城里。',
        choices: [
          { t: '跟着图林的队伍走', r: s => { s.flag('zt_tulin'); s.add({ will: 3, fame: 2 }); s.leaveCareer(); s.setCareer('图林追随者', 0); return '你跟着队伍往城外走。她走路很快，说话很慢。'; } },
          { t: '留在安置房等人来', r: s => { s.add({ will: 2, fars: 2 }); return '你留在房间里。走廊上有人在敲每一扇门，说能走的都走。'; } },
          { t: '先去把孩子带出来', r: s => { s.add({ vit: -3, fame: 3, will: 3 }); s.expose(8); s.flag('zt_children'); return '你从三楼的房间里抱出来两个孩子。第三个没能找到。'; } }
        ]
      },
      {
        text: '下午，第一集团军的炮口抬起来了。他们说城里还有感染者，说要清干净。你正站在城外的坡上，看得见那面石墙。',
        choices: [
          { t: '把带出来的名单交出去', r: s => { s.flag('zt_public'); s.add({ will: 4, fame: 3 }); return '名单交出去的时候，有人问你怕不怕。你说怕，但更怕它烂在我身上。'; } },
          { t: '回头去找没出来的人', r: s => { s.add({ vit: -5, fame: 4 }); s.expose(12); if (s.risk(0.35)) { s.die('死在泽尔格勒的炮轰里'); return '你进去了，没出来。'; } return '你从坡下背回来一个人。他一直在说：里面还有人。'; } },
          { t: '把名字记住，活下去', r: s => { s.flag('zt_names'); s.add({ will: 3, know: 3 }); return '你把名字一个一个记住。有人说过，记住也是一种带走。'; } }
        ]
      }
    ]
  },

  zerograd_mutation: {
    id: 'zerograd_mutation',
    name: '泽尔格勒·变异',
    intensity: 3,
    year: 1102,
    month: 1,
    stages: [
      {
        text: '你手背上的结晶开始长了。先是硬，然后烫。夜里有人提着灯照过来，看了一眼就退出去，把门从外面带上。',
        choices: [
          { t: '用源石技艺压住它', r: s => { s.add({ arts: 4, will: 3, vit: -3 }); if (s.stats.arts >= 60) { s.flag('zt_held'); return '你把那股热压回去了。手背上的东西退了一点，像缩了回去。'; } s.add({ vit: -4 }); return '你压不住。手臂开始不听使唤。'; } },
          { t: '让同屋的人把自己绑起来', r: s => { s.add({ will: 4, fame: 1 }); s.flag('zt_bound'); return '他们用床单把你绑在床架上。你说：要是我开始说胡话，就走远一点。'; } },
          { t: '一个人走到石墙那边去', r: s => { s.add({ will: -2, fars: 3 }); s.flag('zt_walked'); return '你往石墙走。路上没有人拦你——他们都往反方向跑。'; } }
        ]
      },
      {
        text: '天快亮的时候，你听见自己的声音在说话，说的不是你原本想说的话。有人在你耳朵边上数数，数到十七就重新开始。',
        choices: [
          { t: '咬住舌头，别让它说下去', r: s => { s.add({ will: 4, vit: -3 }); s.flag('zt_mute'); return '你咬到出血。声音停了，你的手抖了一整天。'; } },
          { t: '跟着那个声音往下听', r: s => { s.add({ arts: 6, will: -4 }); s.flag('zt_listen'); s.expose(15); return '你听懂了几个词。不是乌萨斯语，也不是你能说的任何一种。'; } },
          { t: '朝墙上撞过去', r: s => { s.add({ vit: -6, will: 4 }); if (s.risk(0.25)) { s.die('死在泽尔格勒，没人知道名字'); return '你撞了两下，然后一切都很安静。'; } return '你撞了两下。血从额头上流下来，那个声音小了。'; } }
        ]
      }
    ]
  },

  katorga: {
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
  },

  chernobog_civil: {
    id: 'chernobog_civil',
    name: '切尔诺伯格·城里',
    intensity: 4,
    year: 1096,
    month: 12,
    stages: [
      {
        text: '12 月 23 日早上，第一声爆炸把窗玻璃震成了粉。你下楼的时候，楼道的灯还亮着，只是没有再灭过——后来才知道整个动力区都停了。',
        choices: [
          { t: '往楼下跑，找人一起走', r: s => { s.add({ will: 2, fars: 2 }); s.flag('cc_group'); return '你敲了六户门。出来了四家，还有两家没人应。'; } },
          { t: '回家拿东西', r: s => { s.add({ wealth: 2, vit: -1 }); s.flag('cc_grab'); return '你回去拿了两袋面、一件厚外套，还有母亲的药盒。'; } },
          { t: '爬到楼顶看情况', r: s => { s.add({ fars: 3, know: 1 }); s.flag('cc_roof'); return '从楼顶往下看，东边亮，西边黑。烟是往北走的。'; } }
        ]
      },
      {
        text: '街口设了封锁线。军队站在那里，弩朝着地面，既不放箭，也不放人过去。队伍里有人开始骂，有人开始哭，有人把行李箱打开又合上。',
        choices: [
          { t: '排着队等放行', r: s => { s.add({ vit: -1, will: 2 }); s.flag('cc_queue'); return '你排了半天。前面的人被一个一个放过去，轮到你的那会儿，队伍动了。'; } },
          { t: '翻旁边的小巷绕过去', r: s => { s.add({ fars: 3, vit: -2 }); s.flag('cc_alley'); if (s.risk(0.2)) { s.die('死在切尔诺伯格的巷子里'); return '巷子塌了。'; } return '你从后巷绕过去。巷子里躺着的东西，你没细看。'; } },
          { t: '退回去，帮后面的人', r: s => { s.add({ fame: 3, will: 3 }); s.flag('cc_help'); return '你回头去扶一个老太太。她走得很慢，你说不急，其实很急。'; } }
        ]
      },
      {
        text: '邻居家的孩子不见了。女人在楼道里一户一户地敲，嗓子已经哑了。你想起早上看见那个孩子往东边跑，手里攥着一个铁皮盒子。',
        choices: [
          { t: '往东边找', r: s => { s.add({ vit: -3, fame: 3, will: 3 }); s.flag('cc_search'); if (s.risk(0.25)) { s.die('死在天灾落下的切尔诺伯格'); return '你往东走，烟把路盖住了。'; } return '你在一堵半塌的墙后面找到他。他抱着那个铁盒，说里面是他爸的照片。'; } },
          { t: '让她等，不要乱跑', r: s => { s.add({ know: 2, will: -2 }); s.flag('cc_wait'); return '她没听你的，还是往东走了。你没拦。'; } },
          { t: '先带自己家的人撤', r: s => { s.add({ fars: 3, will: 1 }); s.flag('cc_self'); return '你带着家里人往南。背后有人在喊一个名字，喊了很久。'; } }
        ]
      },
      {
        text: '第四天，城没挪开。天上那块云压得很低，颜色像烧过的铁。老人说这天该往地下走，年轻人不信，直到第一块石头落下来。',
        choices: [
          { t: '带人进地下管网', r: s => { s.add({ will: 3, fars: 2 }); s.expose(8); s.flag('cc_under'); return '地下很挤，但安静。有人在数还剩多少空气。'; } },
          { t: '留在楼上，堵死门窗', r: s => { s.add({ vit: -3, will: 2 }); s.expose(12); s.flag('cc_upstairs'); return '你们用床垫堵门。石头落下来的时候，整栋楼都在响。'; } },
          { t: '往收治区跑', r: s => { s.add({ know: 2, will: 3 }); s.expose(10); s.flag('cc_ward'); return '收治区的门锁着。你们把锁砸开了，里面的人和外面的人一样多。'; } }
        ]
      },
      {
        text: '第六天，水断了。有人从暖气片里放水，有人去河里挑。你手里还有半瓶水，楼下有孩子在哭。',
        choices: [
          { t: '把水给楼下的人', r: s => { s.add({ will: 4, fame: 2, vit: -2 }); s.flag('cc_water'); return '你下去分了水。回来时瓶子里只剩一口，你含着，没咽。'; } },
          { t: '留着，自己喝', r: s => { s.add({ vit: 2, will: -2 }); s.flag('cc_keep'); return '你喝了。嗓子舒服了一点，那点舒服让你难受了很久。'; } },
          { t: '带着人去找水源', r: s => { s.add({ vit: -2, fars: 3, fame: 2 }); s.flag('cc_find'); if (s.risk(0.15)) { s.die('死在切尔诺伯格的找水路线上'); return '你找到水了，也遇到了别的东西。'; } return '你们在一处地下水池找到水。有人先跪下去喝，然后所有人都跪下了。'; } }
        ]
      },
      {
        text: '一月，城终于不动了。清理队来了，登记名字，把人往新城送。册子很厚，写到你这页的时候，笔停了一下，问：职业。',
        choices: [
          { t: '照实说', r: s => { s.place = '乡下'; s.add({ will: 2, know: 1 }); return '你说了。他在最后一栏画了个符号，你没看懂那是什么意思。'; } },
          { t: '说自己什么也没干', r: s => { s.place = '乡下'; s.add({ fars: 2, will: 1 }); return '他说「无业」，写了一笔。那一笔让你在名单上变得轻了一点。'; } },
          { t: '留下来，在废墟里过', r: s => { s.place = '切尔诺伯格'; s.flag('left_reunion'); s.add({ will: 3, fars: 2 }); return '你没上那辆车。这里没有官府，也没有人管你叫什么。'; } }
        ]
      }
    ]
  },

  tulin_camp: {
    id: 'tulin_camp',
    name: '泽尔格勒·图林',
    intensity: 4,
    year: 1102,
    month: 1,
    stages: [
      {
        text: '你们装成感染者混进接驳区。发卡片的窗口没有名字，只有编号。队伍里有人回头看了一眼城外。',
        choices: [
          { t: '照规矩排队', r: s => { s.add({ fars: 2, will: 1 }); s.flag('tc_wait'); return '你排到窗口，报了编号。发卡的人没抬头。'; } },
          { t: '绕开窗口，从别的路进', r: s => { s.add({ fars: 3, vit: -1 }); s.flag('tc_side'); return '你们从运货的通道进去。里面比外面冷。'; } },
          { t: '在队里找人搭话', r: s => { s.add({ know: 2, fame: 1 }); return '你问了两个人。一个说他们是从远北来的，一个什么也不说。'; } }
        ]
      },
      {
        text: '安置房里有人住过的痕迹：桌上的药盒开着，床铺是温的，人不见了。半夜，地下层里另一支队伍上来接头——袖标是橙色的。',
        choices: [
          { t: '跟整合运动一起干', r: s => { s.add({ fame: 3, will: 3 }); s.flag('tc_merge'); return '两边的人握了手。他们说石墙里是燃料工厂。'; } },
          { t: '只查自己的事', r: s => { s.add({ know: 4, fars: 3 }); s.flag('tc_truth'); return '你没跟他们走。你只想弄清那些得怪病的人被送去了哪里。'; } },
          { t: '先把人带出去', r: s => { s.leaveCareer(); s.setCareer('流民', 0); s.place = '乡下'; s.add({ fars: 3, will: 2 }); return '你带着十几个人出了城。第二天，城被自己的军队轰了一遍。'; } }
        ]
      },
      {
        text: '中午，感染者被集结起来。图林带人往外走，整合运动去吸引军方的注意。有人问：我们算赢了吗。没人回答。',
        choices: [
          { t: '带人出城', r: s => { s.add({ fame: 3, will: 3, vit: -2 }); s.flag('tc_out'); return '你带着队伍往城外走。路上没有一个人回头。'; } },
          { t: '折回去接没出来的人', r: s => { s.add({ vit: -4, fame: 4, will: 3 }); s.expose(10); if (s.risk(0.3)) { s.die('死在泽尔格勒的废墟里'); return '你进去了，没出来。'; } return '你背出来三个人。其中一个没撑到医院。'; } },
          { t: '把名单带出去', r: s => { s.add({ know: 4, will: 3 }); s.flag('tc_names'); return '你把名字写在布上，缝进衣里。'; } }
        ]
      },
      {
        text: '傍晚，第一集团军的炮口抬起来。你们站在城外的坡上，看得见那面石墙。',
        choices: [
          { t: '留在城外', r: s => { s.add({ will: 2, fars: 2 }); s.flag('tc_stay'); return '你站着看。炮声一下一下，很久才停。'; } },
          { t: '带着队伍继续走', r: s => { s.place = '乡下'; s.add({ fars: 3, will: 2 }); return '你带着人往南走。走到天黑，才有人开始说话。'; } },
          { t: '把这几天的名字写下来', r: s => { s.add({ know: 3, will: 4 }); return '你写满了一页。有些名字只记得一半。'; } }
        ]
      }
    ]
  },

  miner_camp: {
    id: 'miner_camp',
    name: '远北·矿工',
    intensity: 4,
    year: 1101,
    month: 10,
    onEnd: (s) => { s.flag('miner_camp_done'); },
    stages: [
      {
        text: '队伍沿着铁路往圣骏堡走。人越走越多，粮越走越少。带队的说：到了城下就有人接应。',
        choices: [
          { t: '走在队伍前面', r: s => { s.add({ will: 3, fame: 2 }); s.flag('mc_front'); return '你走在前面。回头时，队伍长得看不到尾。'; } },
          { t: '留下照看走不动的人', r: s => { s.add({ will: 4, vit: -2 }); s.flag('mc_rear'); return '你把走不动的人一个一个劝上车。车是借的，随时可能被要回去。'; } },
          { t: '去找吃的', r: s => { s.add({ fars: 3, vit: -1 }); s.flag('mc_food'); return '你带着几个人去附近的村子换粮。换回来的比要回来的多。'; } }
        ]
      },
      {
        text: '半夜，队伍后面起了火。有人放火烧了给过粮的村子。带队的把人叫到一起，说：这不是我们干的。',
        choices: [
          { t: '跟着去追放火的人', r: s => { s.add({ vit: -2, fame: 3, will: 2 }); s.flag('mc_pursue'); if (s.risk(0.2)) { s.die('死在追人的路上'); return '你们追到天亮。最后找到的是几具尸体。'; } return '你们把人抓住了。带队的看了很久，说：交给村子。'; } },
          { t: '留在队伍里安抚', r: s => { s.add({ will: 3, fame: 2 }); return '你在队伍里走了一夜。有人在哭，有人在骂。'; } },
          { t: '带着自己的人离开', r: s => { s.leaveCareer(); s.setCareer('流民', 0); s.place = '乡下'; s.add({ fars: 3, will: 1 }); return '你带着自己的人往南走。后来的事你是听说的。'; } }
        ]
      },
      {
        text: '在涅瓦湖边，队伍停下来。前面是集团军的阵地，炮口已经抬起来了。带队的把矿灯举过头顶。',
        choices: [
          { t: '跟着他往前', r: s => { s.add({ vit: -6, fame: 5, will: 5 }); s.flag('mc_charge'); if (s.risk(0.45)) { s.die('死在涅瓦湖边的矿工队伍里'); return '你往前走，然后就没有然后了。'; } return '你们冲过去了。活着的人不到一半，可消息传出去了。'; } },
          { t: '把矿灯放下，往回走', r: s => { s.leaveCareer(); s.setCareer('流民', 0); s.place = '乡下'; s.add({ fars: 4, will: -2 }); return '你把矿灯放在地上，转身往南。没有一个人骂你。'; } },
          { t: '从侧面的冰面绕过去', r: s => { s.add({ fars: 4, vit: -3, will: 2 }); s.place = '乡下'; s.flag('mc_scatter'); return '你带着十几个人从冰上绕。冰裂了两次，最后一次没人掉下去。'; } }
        ]
      }
    ]
  },

  blade_camp: {
    id: 'blade_camp',
    name: '圣骏堡·皇宫',
    intensity: 5,
    year: 1102,
    month: 2,
    stages: [
      {
        text: '皇宫被攻破的那一夜，你们守在阶前。皇女的人从三个方向上来。有人问：皇帝还在里面吗。',
        choices: [
          { t: '按命令守住阶前', r: s => { s.add({ vit: -4, fame: 3, will: 4 }); s.flag('bc_hold'); if (s.risk(0.3)) { s.die('死在皇宫阶前'); return '你守着。后来阶前的砖都换了，没人记得是谁的血。'; } return '你们守到天亮。阶前的人少了一半。'; } },
          { t: '护送皇帝走', r: s => { s.add({ vit: -3, will: 3, fame: 2 }); s.flag('bc_escort'); return '你们护着车队往西去。皇帝在车里一直没说话。'; } },
          { t: '去找那个声音的来源', r: s => { s.add({ vit: -5, fame: 4, will: 5 }); s.flag('bc_seek'); if (s.risk(0.4)) { s.die('死在大殿的幻象里'); return '你找到了。它不在那里，可它的声音贴在你耳朵后面。'; } return '你们撞上了它的影响。有人开始朝自己人举刀，可它也被你们拖住了。'; } }
        ]
      },
      {
        text: '圣愚不是人。它不在这条街上，可它的声音从很多个方向来，像不止一张嘴在说话。队伍里有人开始往后看。',
        choices: [
          { t: '咬住舌头，站住', r: s => { s.add({ vit: -2, will: 4 }); s.flag('bc_bite'); return '你咬到出血。血味让你清醒了一点。'; } },
          { t: '带人往地下撤', r: s => { s.add({ fars: 3, will: 2 }); s.flag('bc_under'); return '你们退进地下通道。上面还在响。'; } },
          { t: '冲上去', r: s => { s.add({ vit: -5, fame: 4, will: 4 }); if (s.risk(0.35)) { s.die('死在大殿的幻象里'); return '你冲上去。它不在那里。'; } return '你冲上去，砍中了空处。声音停了一瞬。'; } }
        ]
      },
      {
        text: '天亮时，宫里已经没有皇帝了。你们站在空殿里，身上的伤还在流血。',
        choices: [
          { t: '守着空殿', r: s => { s.add({ will: 4, fame: 1 }); s.flag('bc_empty'); return '你们守着。殿里没有别人，连旗都没人换。'; } },
          { t: '把武器放下，走出去', r: s => { if (s.career === '内卫') { s.add({ will: 2, fars: 1 }); s.flag('bc_waiting'); return '你把刀放在地上。刀没有「不干了」这一说，只能被收走。第二天，你还在阶前。'; } s.leaveCareer(); s.setCareer('流民', 0); s.add({ will: 2, fars: 3 }); return '你把刀放在地上。门口的人看了你一眼，没拦。'; } },
          { t: '去找还活着的同僚', r: s => { s.add({ fame: 2, will: 3, vit: -2 }); return '你在偏殿找到两个人。他们问：皇帝呢。你说不知道。'; } }
        ]
      }
    ]
  },

  /* 视角：矿区招工队（矿工/工人/学者/术师）。罗德岛小队是第16章里外来的另一队，不点名。 */
  north_mine: {
    id: 'north_mine',
    name: '远北中心矿区',
    intensity: 3,
    year: 1101,
    month: 10,
    stages: [
      {
        text: '矿区的住宿区空着，门大多没锁。比你们先到的是一支罗德岛小队：带仪器的那个年轻干员蹲在污染区边上，说仪器全失灵了，测不出范围。有人说这里离萨米还隔着三分之一个乌萨斯，可空气里的味道不对。',
        choices: [
          { t: '先去住宿区看看', r: s => { s.add({ fars: 2, know: 2 }); s.flag('nm_dorm'); return '屋里的饭还摆在桌上，冻住了。有人走得很急。'; } },
          { t: '跟着设备走', r: s => { s.add({ know: 3, fars: 1 }); s.flag('nm_device'); return '设备走到一片空地上就不动了。那个年轻干员敲了两下，骂了一句。'; } },
          { t: '沿矿道往下走', r: s => { s.add({ vit: -2, fars: 2 }); s.expose(8); s.flag('nm_shaft'); return '矿道里有风。风是从下面上来的。'; } }
        ],
        choicesBy: {
          labor: [
            { t: '去看通风井还在不在转', r: s => { s.add({ know: 3, fars: 1 }); s.flag('nm_vent'); return '通风井的扇叶卡住了。你知道该往哪儿砸。'; } },
            { t: '在矿道口找班次牌', r: s => { s.add({ know: 2, will: 1 }); return '班次牌停在十天前。最后一批人下井之后，没有上来换班的记录。'; } },
            { t: '去住宿区找留下的东西', r: s => { s.add({ fars: 2, know: 2 }); return '你找到几本日志，字迹越来越潦草。'; } }
          ],
          mind: [
            { t: '把仪器上的读数抄下来', r: s => { s.add({ know: 3, fars: 2 }); s.flag('nm_read'); return '读数一直在跳，只有几个数停着不动。你把它们抄在本子上。'; } },
            { t: '去翻研究所留下的记录', r: s => { s.add({ know: 4, fars: 1 }); s.flag('nm_scout'); return '研究所的墙是新的，门是从里面锁的。窗户上贴着纸。'; } },
            { t: '先问清楚幸存者见过什么', r: s => { s.add({ know: 2, will: 2 }); return '他们说得零碎：白色的东西，会走，会发光。你记下了这几个词。'; } }
          ]
        }
      },
      {
        text: '污染区的边界看不见。罗德岛的人说，仪器失灵最麻烦的地方不是测不到，是你不知道自己什么时候已经走进去了。',
        choices: [
          { t: '照原路退回', r: s => { s.add({ fars: 2, will: 1 }); return '你退回去，把脚印留在雪上。'; } },
          { t: '继续往前，找研究站', r: s => { s.add({ vit: -3, know: 3 }); s.expose(12); if (s.risk(0.25)) { s.die('死在远北的污染区里'); return '你往前走，越走越安静。然后就没有然后了。'; } return '你找到一处研究站的残骸。记录本还在，字被水泡过。'; } },
          { t: '就地扎营，等风停', r: s => { s.add({ vit: 1, will: 2 }); return '你们支起帐篷。风刮了一夜。'; } }
        ]
      },
      {
        text: '矿道深处有人在说话。是幸存者，也可能是别的东西。他们听见你们的声音，停了一下，又开始说。',
        choices: [
          { t: '回话', r: s => { s.add({ will: 3, fame: 2, vit: -2 }); s.flag('nm_answer'); return '你们对上话了。是矿上的工人，十几个人，靠着通风口活到现在。'; } },
          { t: '先看清是什么', r: s => { s.add({ fars: 3, know: 2 }); return '你们贴着墙看。是人，瘦得不像人。'; } },
          { t: '绕开', r: s => { s.add({ fars: 2, will: -1 }); return '你们绕开了。后面的声音一直跟着，直到你们走出矿道。'; } }
        ]
      },
      {
        text: '出矿区的时候，研究所方向起了火。罗德岛的人说那不是他们点的。有人说，里面的东西最好别再有人去找。',
        choices: [
          { t: '带幸存者往外走', r: s => { s.add({ will: 3, fame: 2, vit: -2 }); s.flag('nm_lead'); return '你带着他们走了两天。有人没能走完。'; } },
          { t: '去研究所看一眼', r: s => { s.add({ know: 3, vit: -3 }); s.expose(10); if (s.risk(0.3)) { s.die('死在研究所的火里'); return '你进去看了一眼。火烧得比你想的快。'; } return '你看见一排编号的门。门后面有东西。'; } },
          { t: '把坐标报上去', r: s => { s.add({ know: 2, fame: 1, will: 2 }); s.flag('nm_report'); return '你把坐标写在报告上。批注只有两个字：暂缓。'; } }
        ]
      }
    ]
  },
  bloodpeak: {
    id: 'bloodpeak',
    name: '血峰',
    intensity: 5,
    year: 1072,
    month: 9,
    stages: [
      {
        text: '集团军群在荒原上排开。上头说，东边的防线一天就破了，你们是第二梯队。',
        choices: [
          { t: '按命令压上去', r: s => { s.add({fame:2,vit:-2,will:2}); return '你跟着队伍往前走。前面的人已经开始跑了，方向是反的。'; } },
          { t: '先带人修工事', r: s => { s.add({fars:2,know:2,vit:1}); return '你们挖了半天。后来这道工事只多撑了一小时。'; } },
          { t: '拦住传令兵，问前面到底怎么了', r: s => { s.add({know:3,fars:1}); return '传令兵说了三个字：没守住。然后就走了。'; } },
        ]
      },
      {
        text: '第一道防线没了。传令的人换了三拨，最后一拨说：往西走，能走多少算多少。',
        choices: [
          { t: '收拢散兵，一起走', r: s => { s.add({fame:3,will:3,vit:-2}); if (s.risk(0.2)) { s.die('死在血峰的溃退里'); return '你来回跑了三趟。第四趟的时候，雪塌了下来。'; } return '你收拢了三十几个人。他们跟在你后面，没人说话。'; } },
          { t: '跟着人流跑', r: s => { s.add({fars:3,vit:1}); return '你跑得比谁都快。跑到天黑，身边已经没有认识的人了。'; } },
          { t: '留下来掩护伤员', r: s => { s.add({will:4,fame:2,vit:-3}); if (s.risk(0.25)) { s.die('死在血峰的雪地里'); return '你把人拖到一半，追兵上来了。'; } return '你拖出来两个人。第三个太重了，你松了手。'; } },
        ]
      },
      {
        text: '雪化了一层，露出下面一层。再化一层，又露出下面一层。收尸队一年来两次。',
        choices: [
          { t: '把军牌都收起来', r: s => { s.add({know:2,will:3,vit:-1}); return '你收了一袋军牌。后来它们被装进一个箱子，箱子没有名字。'; } },
          { t: '按命令把尸体埋了', r: s => { s.add({will:2,fame:1,vit:-2}); return '你们埋了三天。第四天，新的雪盖上来，就什么也看不出来了。'; } },
          { t: '什么也不做，回去复命', r: s => { s.add({fars:2,will:-1}); return '你回去了。报告上写「已完成清理」，没有人再问。'; } },
        ]
      },
      {
        text: '皇帝一年后死了。军务处的册子上，你们这一仗被写成「战略转移」。',
        choices: [
          { t: '把真实经过写下来', r: s => { s.add({know:3,will:3,fame:-2}); return '你写了十二页。册子收上去，再没发回来。'; } },
          { t: '照着「战略转移」签字', r: s => { s.add({wealth:2,will:-2}); return '你签了。补发的军饷不多，但够家里过一冬。'; } },
          { t: '把番号和名字抄一份，藏起来', roles:['soldier'], r: s => { s.add({know:2,will:2,fars:1}); return '你抄了一份。很多年后，有人拿着它来问你：这上面有没有我父亲。'; } },
        ]
      },
    ]
  },
  rebellion: {
    id: 'rebellion',
    name: '大叛乱',
    intensity: 4,
    year: 1074,
    month: 12,
    stages: [
      {
        text: '1074 年冬，第六集团军占领格里高利省，把省议会全员以军法处死。命令传到你们营：收拾行装，向圣骏堡开拔。',
        choices: [
          { t: '跟着第六集团军走', roles: ['soldier'], r: s => { s.add({fame:2,will:2,vit:-1}); s.flag('rb_sixth'); return '你们连夜出发。路边的村子门窗紧闭，没有人出来看。'; } },
          { t: '把消息送给第五集团军', r: s => { s.add({fars:3,will:3,fame:-2}); s.flag('rb_report'); if (s.chance(0.3)) { s.add({vit:-5}); return '你绕小路把信送了出去。回营时，营门口已经换了岗。'; } return '信送到了。你不知道它最后落在谁手里。'; } },
          { t: '称病，留在营地', r: s => { s.add({fars:2,will:1,fame:-1}); s.flag('rb_stay'); return '你留在了营地。前线的消息一天比一天乱。'; } }
        ]
      },
      {
        text: '年末，第五集团军在圣骏堡城外迎面撞上第六、第八集团军。雪地上摆不开阵，命令一层层传下来，最后只剩下两个字：顶住。',
        choices: [
          { t: '守住自己这一段', roles: ['soldier'], r: s => { s.add({vit:-3,will:3,fame:2}); if (s.chance(0.25)) { s.die('死在大叛乱的第一场会战'); return '你没有等到换防。'; } return '你们守住了。撤下去的时候，阵地上还站着的人不到一半。'; } },
          { t: '带人往城边撤', r: s => { s.add({fars:3,will:2,fame:-2}); return '你带着几个人退到城墙根下。后面的人没有跟上来。'; } },
          { t: '去找能主事的人', r: s => { s.add({know:3,fars:2}); return '你找到一个参谋。他看了你一眼，说：现在没有人能主事。'; } }
        ]
      },
      {
        text: '第二年春天，第二、第七集团军从卡西米尔前线回援。战火沿着铁路烧遍乌萨斯，圣骏堡的城门关了整整一个冬天。',
        choices: [
          { t: '随援军回师', roles: ['soldier'], r: s => { s.add({fame:3,will:2,vit:-2}); s.flag('rb_return'); return '你们从西边回来。沿途的车站都停了，铁轨上全是雪。'; } },
          { t: '留在原地守粮道', r: s => { s.add({know:2,will:2,wealth:-1}); return '你留下来守粮道。前线缺的不是人，是能送到嘴里的东西。'; } },
          { t: '趁乱把家里人送走', r: s => { s.add({fars:4,will:2,wealth:-2}); s.flag('rb_family'); return '你把家里人送上了往北的车。车开走以后，你在站台上站了很久。'; } }
        ]
      },
      {
        text: '1076 年冬，叛乱平定。第六、第八集团军的军旗被收走，番号等着清算；活下来的人先要学会怎么在名册上消失。',
        choices: [
          { t: '交出兵籍，回地方', roles: ['soldier'], r: s => { s.leaveCareer(); s.setCareer('流民',0); s.add({will:3,fars:2}); return '你把军装叠好，交回去。走出营门的时候，没有人送你。'; } },
          { t: '留下来等整编', roles: ['soldier'], r: s => { s.add({will:2,fame:-1}); s.flag('rb_wait'); return '你留在了营里。整编的册子一本一本往下发，你的名字在很后面。'; } },
          { t: '去打听那些被裁掉的人', r: s => { s.add({know:3,fars:2,fame:-1}); return '你问了几个人。有人让你别问，有人自己也想知道。'; } }
        ]
      }
    ]
  },
  peterheim: {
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
        text: '一个叫凛冬的学生把大家按班分组，把教室改成据点，楼梯口守住。名单上的人越来越多。',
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
  },

  katorga_wall: {
    id: 'katorga_wall',
    name: '卡托加·墙外',
    intensity: 3,
    year: 1101,
    month: 12,
    stages: [
      {
        text: '十二月二十四日，舞会照办。卡托加区那边封了路，说是为了「安全」。',
        choices: [
          { t: '去卡托加看看', r: s => { s.add({will:2,fars:1}); s.place='圣骏堡'; return '你往卡托加走。越走人越多，没人说话。'; } },
          { t: '留在厂里等消息', r: s => { s.add({wealth:1,know:1}); return '你留下了。消息一条比一条坏。'; } },
          { t: '回家，把门关好', r: s => { s.add({will:1,fars:2}); return '你把门关好。外面响了一夜。'; } },
        ]
      },
      {
        text: '卡托加区的封锁又紧了一层：墙加高了，门口架起重弩，进出都要名单。无缚者同盟的人在巷子里发名单，住在这里的人还没搬完。',
        choices: [
          { t: '把名单撕下来', r: s => { s.add({will:3,fame:2}); if (s.risk(0.25)) { s.die('死在卡托加的墙下'); return '你刚撕下来，后面就有人喊了一声。'; } return '名单没了，搜的人照样搜。'; } },
          { t: '把孩子送出城', r: s => { s.add({will:3,fame:2,vit:-2}); return '你把两个孩子送到城外亲戚家。回来时街上已经空了。'; } },
          { t: '去帮人搬东西', r: s => { s.add({fame:2,will:2,vit:-2}); return '你搬了一天。东西比人多，人也比东西沉。'; } },
        ]
      },
      {
        text: '一月三日，墙外堆起东西来——那是伊戈尔大帝的雕像，被推倒了，砸成几块。一个叫索尼娅的学生在前面喊号子，第一批人踩着雕像往上爬。',
        choices: [
          { t: '踩着雕像往上爬', r: s => { s.add({vit:-4,will:4,fame:3}); if (s.risk(0.3)) { s.die('死在卡托加的墙下'); return '你挤到一半，墙塌了一截。'; } return '你从缺口挤进去。里面的人扶着你的手，把你往里拽。'; } },
          { t: '在下面递工具', r: s => { s.add({vit:-3,will:3}); return '你在下面递工具。手被磨破了很多次，天黑时已经不听使唤。'; } },
          { t: '带人去砸另一边的锁', r: s => { s.add({know:2,fars:3,fame:2}); return '你们砸开一扇侧门。门后面是一整条街的人。'; } },
        ]
      },
      {
        text: '天亮的时候，封锁线退了一点。墙上的口子被撑大了，人一批批往外走。',
        choices: [
          { t: '带人往外冲', r: s => { s.add({vit:-3,fame:4,will:3}); if (s.risk(0.2)) { s.die('死在卡托加突围'); return '你冲在最前面。前面是空的，后面也是。'; } return '你们冲了出去。数人的时候，少了一半。'; } },
          { t: '留下来组织撤退', r: s => { s.add({will:4,fame:3,vit:-2}); return '你是最后一批出去的。回头看了一眼，那边已经没灯了。'; } },
          { t: '把名单和档案带出去', r: s => { s.add({know:4,will:3,fame:2}); return '你抱着那摞纸跑。后来它们被抄了很多份。'; } },
        ]
      },
    ]
  },
  uka_farm: {
    id: 'uka_farm',
    name: '乌卡边境·农庄',
    intensity: 3,
    year: 1102,
    month: 2,
    stages: [
      {
        text: '冬天快过去了。农庄里多了几十口人，地里的活不够分，饭也不够分。',
        choices: [
          { t: '带人把地分了', r: s => { s.add({fame:3,will:3,know:1}); return '你把地分成小块。有人嫌少，也有人说够了。'; } },
          { t: '去边境线上看路', r: s => { s.add({fars:3,know:2}); return '你走了一天。路上没有任何标记，只有雪。'; } },
          { t: '留下来修屋顶', r: s => { s.add({vit:2,will:2,wealth:1}); return '你们修了三天屋顶。第四天，远处来了车。'; } },
        ]
      },
      {
        text: '一队人从远北来，带着圣像，也带着伤员。带头的人说：我们没地方去了。',
        choices: [
          { t: '让他们进来', r: s => { s.add({fame:3,will:4,wealth:-2}); return '你开了门。他们进来的时候，有人跪下来亲吻门槛。'; } },
          { t: '先问清楚后面有没有人跟着', r: s => { s.add({know:3,fars:2}); return '来的人说：后面有。你没再问。'; } },
          { t: '只收伤员', r: s => { s.add({will:2,know:2,wealth:-1}); return '他们把伤员放下，其余的人在村口站了一夜。'; } },
        ]
      },
      {
        text: '第二天，集团军的车队出现在雪线上。有人说只是路过，有人说他们带着炮。',
        choices: [
          { t: '带人把能带走的都装车', r: s => { s.add({will:3,fars:3,vit:-2}); return '你们装了一夜。装不下的，都留在了雪地里。'; } },
          { t: '去和车队的人说话', r: s => { s.add({know:2,fame:2,will:2}); if (s.risk(0.25)) { s.add({vit:-4}); return '你走到半路，他们先开了炮。'; } return '带队的说：奉命行事。你问：什么命。他没回答。'; } },
          { t: '留下，把地里的东西烧了', r: s => { s.add({will:4,fame:-1,wealth:-2}); return '你点了火。麦苗烧起来的时候，有一股甜味。'; } },
        ]
      },
      {
        text: '农庄没了。活下来的人往南走，走到天亮，才有人敢回头。',
        choices: [
          { t: '带着人继续走', r: s => { s.add({will:3,fame:3,vit:-2}); return '你带走了几十个人。路上又少了几个。'; } },
          { t: '留下来找没出来的人', r: s => { s.add({vit:-4,fame:4,will:3}); if (s.risk(0.3)) { s.die('死在乌卡边境的雪里'); return '你回去找了一圈。院子是空的，灶还是热的。'; } return '你带出来两个人。一个没有说话，另一个一直说对不起。'; } },
          { t: '一个人走，不跟他们', r: s => { s.add({fars:4,will:1}); return '你一个人走。后来有人问起农庄，你说你没去过。'; } },
        ]
      },
    ]
  },
  capital_coup: {
    id: 'capital_coup',
    name: '圣骏堡·政变',
    intensity: 4,
    year: 1102,
    month: 3,
    stages: [
      {
        text: '命令下来了：守住皇宫。你看了一眼街上的旗子——已经换过一轮了。',
        choices: [
          { t: '进皇宫布防', r: s => { s.add({will:3,fame:2,vit:-1}); s.place='圣骏堡'; return '你们进了皇宫。宫墙比外面看着的高。'; } },
          { t: '先去营房把家里人安置好', r: s => { s.add({fars:2,will:2}); return '你把家里人送出了城。回来的时候，宫里已经戒严。'; } },
          { t: '把命令压下来，等一等', r: s => { s.add({know:3,fars:2,fame:-1}); return '你把命令压在桌上。第二天，又送来一份。'; } },
        ]
      },
      {
        text: '城里分成三边：中央军、叛军、看风向的。街上贴的告示一天换一张。',
        choices: [
          { t: '跟着中央军走', roles:['soldier'], r: s => { s.add({fame:3,will:2,vit:-2}); return '你跟着中央军。他们的旗子新，人却旧。'; } },
          { t: '跟着叛军走', roles:['soldier'], r: s => { s.add({fame:4,will:3,vit:-2}); return '你跟着叛军。队伍里有人认得你，也有人装作不认得。'; } },
          { t: '按兵不动，等命令', r: s => { s.add({know:3,fars:2,fame:-2}); return '你关了营门。两边都派人来问你的意思。你说：等命令。'; } },
        ]
      },
      {
        text: '第三天，皇宫外面围了三层人。有人在喊名字，也有人只是站着。',
        choices: [
          { t: '守到最后', r: s => { s.add({fame:5,will:4,vit:-4}); if (s.risk(0.4)) { s.die('死在圣骏堡的皇宫前'); return '你们守到中午。援军没来，来的是劝降的人。'; } return '你们守住了。三天后，命令换了个签发的名字。'; } },
          { t: '放下武器，开门', r: s => { s.add({will:-2,fars:3,fame:-2}); return '你把武器堆在门口。进来的人看了你一眼，让你走了。'; } },
          { t: '带人从侧门撤出去', r: s => { s.add({fars:4,vit:-2,will:2}); return '你们从侧门走了。宫里还在响，响了一天。'; } },
        ]
      },
      {
        text: '政变结束了。宫里的门换了一把锁，站岗的人换了身衣服。',
        choices: [
          { t: '留在军中，等新命令', r: s => { s.add({wealth:2,will:2,fame:1}); return '你留在军中。新命令下来的时候，签名是别人的。'; } },
          { t: '把军装脱了，回家', roles:['soldier'], r: s => { s.leaveCareer(); s.setCareer('流民',0); s.add({will:3,fars:2}); return '你脱了军装。走回家的时候，街上已经没有人看旗子了。'; } },
          { t: '把那天看见的写下来', r: s => { s.add({know:4,will:3,fame:-1}); return '你写了几页。写完把它藏在地板下面。'; } },
        ]
      },
    ]
  },
  new_ursus_order: {
    id: 'new_ursus_order',
    name: '新乌萨斯·公民大会',
    intensity: 2,
    year: 1102,
    month: 4,
    stages: [
      {
        text: '新政府的告示换了三种写法。街上有人在拆牌子，也有人在捡牌子。',
        choices: [
          { t: '去告示栏前听人念', r: s => { s.add({know:3,will:1}); return '念的人念得很慢。念完，看的人比来的时候多。'; } },
          { t: '去工厂看看开没开工', r: s => { s.add({wealth:2,know:1}); return '工厂开了半天，又停了。管事的说在等新章程。'; } },
          { t: '先把自家门前的牌子换了', r: s => { s.add({fars:2,will:2}); return '你换了一块新牌子。钉子钉不进去，你换了三根。'; } },
        ]
      },
      {
        text: '战后的第一次公民大会，议题是感染者的权利。开会的地方原来叫议会。',
        choices: [
          { t: '去旁听', r: s => { s.add({know:4,fame:1}); return '你站在门外听。里面吵得很厉害，但没人拍桌子。'; } },
          { t: '把消息抄下来传出去', r: s => { s.add({fame:2,know:3,fars:1}); return '你抄了几份。传到最后，字已经看不清了。'; } },
          { t: '不掺和，回去干活', r: s => { s.add({wealth:1,will:1}); return '你回去干活。街上的人换了说法，日子还是那些日子。'; } },
        ]
      },
      {
        text: '旧人的名单贴到第三批。有人来通知你去「办个手续」，时间定在明天上午。',
        choices: [
          { t: '按时去', r: s => { s.add({will:2,fame:-3,wealth:-2}); return '你去了。那间屋子很干净，桌上放着一份写好的东西。'; } },
          { t: '连夜出城', r: s => { s.place='乡下'; s.flag('fled_capital'); s.add({fars:4,will:3}); return '你走得很快，只带了一个包。出城的时候，岗哨在打瞌睡。'; } },
          { t: '把身份证明烧了，留下', r: s => { s.add({fars:3,know:2,will:2}); if (s.risk(0.3)) { s.add({fame:-3,wealth:-4}); return '你把纸烧了。第三天，有人敲门。'; } return '你把纸烧了。之后很多年，你都用另一个名字活着。'; } },
        ]
      },
      {
        text: '春天，帝国的名字正式作废。感染者第一次被写进法律上的平等条款。',
        choices: [
          { t: '去登记，领新的身份', r: s => { s.add({wealth:1,know:2,will:2}); return '登记的人查了册子，抬头看了你一眼，说：下一个。'; } },
          { t: '不登记，先看着', r: s => { s.add({fars:2,know:1}); return '你没去。街上的人一半在庆祝，一半在收拾东西。'; } },
          { t: '去找当年一起逃出来的人', r: s => { s.add({fars:2,will:3,fame:1}); return '你找了几个。有的还在，有的已经不在了。'; } },
        ]
      },
    ]
  },
  hilda_march: {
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
  },

  coffin_lab: {
    id: 'coffin_lab',
    name: '石棺研究所',
    intensity: 3,
    year: 1077,
    month: 4,
    stages: [
      {
        text: '研究所从各处挑人，条件是「识字、手稳、不问」。你被挑中了，调令上只写了三个字：去报到。',
        choices: [
          { t: '去报到', r: s => { s.add({know:2,vit:1}); s.startCampaign('coffin_lab'); return '你去了。研究所的墙是新的，门是从里面锁的。'; } },
          { t: '找借口推掉', r: s => { s.add({fars:3,will:1,fame:-1}); return '你推掉了。调令收回去的时候，来人看了你很久。'; } },
          { t: '先去打听里面在做什么', r: s => { s.add({know:3,fars:1}); return '你打听到几个词。没有一个听起来像好事。'; } },
        ]
      },
      {
        text: '里面的人只谈编号，不谈名字。你被分到一张桌子，桌上放着一沓没有署名的表格。',
        choices: [
          { t: '照着做，不多问', r: s => { s.add({know:3,will:-1,wealth:1}); return '你做了一季。表格一张张填满，人一个个变少。'; } },
          { t: '偷偷抄一份数据', r: s => { s.add({know:4,fame:-1}); if (s.risk(0.2)) { s.add({vit:-4}); return '你抄到一半，有人从后面走过来。你没有回头。'; } return '你把抄好的东西缝进大衣里。'; } },
          { t: '记住那些名字', r: s => { s.add({know:3,will:3}); return '你把名字记在脑子里。后来有些名字，你再也想不起来。'; } },
        ]
      },
      {
        text: '那天夜里，研究所的灯全灭了。等外面的人反应过来，里面已经没了一大半。',
        choices: [
          { t: '冲进去抢出资料', r: s => { s.add({know:4,arts:2,vit:-3}); if (s.risk(0.4)) { s.die('死在石棺事件的那一夜'); return '你冲进去了。里面很黑，也很静。'; } return '你抢出一箱纸。后来那些纸成了你唯一没被收走的东西。'; } },
          { t: '躲进储物间，别出声', roles:['civilian','student','noble','infected','retired'], r: s => { s.add({fars:3,will:2}); return '你在储物间躲了一夜。外面的人走路很轻。'; } },
          { t: '带里面的人往外跑', r: s => { s.add({will:4,fame:3,vit:-4}); if (s.risk(0.3)) { s.die('死在石棺事件的夜里'); return '你带出来几个人，最后那个没能跟上。'; } return '你带出来五个人。他们都改了名字。'; } },
        ]
      },
      {
        text: '活下来的人被带走问话，回来之后改了自己的名字。研究所被填平了，上面盖了别的东西。',
        choices: [
          { t: '把名字改掉，把事忘掉', r: s => { s.add({fars:3,will:2,wealth:-1}); s.leaveCareer(); s.setCareer('流民',0); return '你改了名字。后来再有人问起，你说你没听说过那个研究所。'; } },
          { t: '把资料藏好，等以后', r: s => { s.add({know:3,will:3,fame:-1}); return '你把资料藏在地板下面。很多年后，它们还在那里。'; } },
          { t: '去找当年一起活下来的人', r: s => { s.add({fars:3,know:2,will:2}); return '你找到两个。第三个的名字，已经没人记得。'; } },
        ]
      },
    ]
  },

};

export const CAMPAIGNS_FORWARD: Record<string, CampaignDef> = {
  forward: {
    id: 'forward',
    name: '时间啊，向前！',
    intensity: 3,
    year: 1102,
    month: 3,
    perspOf: (career: string, s?: any) => career === '学生' ? 'student' : (s && s.estate === '贵族') ? 'noble' : career === '整合运动' ? 'reunion' : career === '图林追随者' ? 'tulin' : career === '军人' ? 'army' : null,
    stages: [
      {
        text: '三月，圣骏堡的冬天还没结束。巴别尔大街的老剧院外，学生谢尔戈被特辖局逼上露台，把罢工报纸撒向人群；卡托加区的工人继续停工，第五仓库的物资被工会悄悄转移。城里同时传来贵族府邸被查、特辖局挨家抓人的消息。',
        choices: [
          { t: '去卡托加，看看还能不能帮上忙', r: s => { s.flag('fw_katorga'); s.add({ will: 2, fame: 1 }); return '你走到卡托加。墙上的字还没干，门口已经有人在排队领东西。'; } },
          { t: '去第五仓库附近接应', r: s => { s.flag('fw_warehouse'); s.add({ fars: 2, vit: -1 }); return '仓库外面躺着一排空箱子。有人从后墙翻出来，把一卷名单塞进你手里。'; } },
          { t: '先送家里人出城', r: s => { s.flag('fw_family_out'); s.add({ fars: 3, will: 2 }); return '你把家里人送到城外的亲戚家，自己又回了城。城门口已经多了两道岗。'; } }
        ]
      },
      {
        text: '谢尔戈的死让各工会联合罢工。学生联合大会在铁河区秘密开会；特辖局追查卡特琳娜名单上的线人。罗德岛在安排感染者从卡托加出口出城；城外又传来消息：整合运动的残部和第一集团军达成了协议，正往圣骏堡开来。',
        choices: [
          { t: '帮工人把剩下的东西藏起来', r: s => { s.flag('fw_hide'); s.add({ fame: 2, fars: 2 }); return '你把箱子和名单分开藏。第二天来搜的人只找到几只空袋。'; } },
          { t: '跟罗德岛的人去安排出城', r: s => { s.flag('fw_rhodes_route'); s.add({ know: 2, will: 2 }); return '你跟着走了两趟水渠。路上的人很多，但没有人大声说话。'; } },
          { t: '去城墙上看联合军到哪了', r: s => { s.flag('fw_wall_watch'); s.add({ fars: 3, know: 1 }); return '你看见远处有一条很长的队伍。旗子不多，但走得很稳。'; } }
        ]
      },
      {
        text: '联合军到了城外。整合运动从东侧城门入城，第一集团军随后从南侧压住城防；特辖局在铁河区和第五仓库设卡，贵族们开始烧信件、转移财产，工厂停了，面包房门口排到街角。',
        choices: [
          { t: '给进城的人带路', r: s => { s.flag('fw_guide'); s.add({ fame: 3, will: 2 }); return '你带着一支小队穿过两条巷子。他们记住了你的门牌号，说以后会还。'; } },
          { t: '去救被压在街垒下面的人', r: s => { s.flag('fw_rescue'); s.add({ vit: -3, fame: 3, will: 2 }); return '你搬开石块，拖出两个人。第三个只听见声音，没能拖出来。'; } },
          { t: '留在地窖里等外面安静', r: s => { s.flag('fw_shelter'); s.add({ will: 2, fars: 1 }); return '地窖里挤了上百人。有人数数，数到一半，外面忽然更响了。'; } }
        ]
      },
      {
        text: '第一集团军突然调转方向，对刚进城的整合运动动手。协议成了一张废纸；第五集团军和罗德岛在街口顶住，圣骏堡变成一场巷战。学生把谢尔戈的名字印上新的传单，贵族府邸门口挤满讨说法的人。',
        choices: [
          { t: '护着平民往地下走', r: s => { s.flag('fw_protect'); s.add({ fame: 3, will: 3, vit: -2 }); return '你把一群人领进旧仓库。门关上以后，外面的脚步来来回回走了很久。'; } },
          { t: '跟整合运动一起往城外撤', r: s => { s.flag('fw_withdraw'); s.add({ fars: 3, will: 2 }); return '你跟着橙色袖标往西走。走到城门时，身后已经烧红了半边天。'; } },
          { t: '去找第五集团军的人', r: s => { s.flag('fw_fifth'); s.add({ know: 3, fars: 2 }); return '第五集团军的人在街口架起防线。他们没问你属于哪一边，只让你把伤员往里送。'; } }
        ]
      },
      {
        text: '皇宫区起火。费奥多尔、圣愚纳斯塔霞、塔露拉和米拉娜的消息混在一起，没人说得清哪一条是真的；旧贵族的旗和旧帝国的旗一起在火里落了下来。',
        choices: [
          { t: '去皇宫外救人', r: s => { s.flag('fw_palace_rescue'); s.add({ vit: -3, fame: 4, will: 3 }); if (s.risk(0.3)) { s.add({ vit: -5 }); return '你冲进火场，背出一个人，又被落下的梁挡住。后来是别人把你拖出来的。'; } return '你从宫墙外拖出三个人。天亮时，你已经不记得他们的脸。'; } },
          { t: '躲进地下室，等火过去', roles:['civilian','student','noble','infected','retired'], r: s => { s.flag('fw_hide_fire'); s.add({ vit: -1, will: 2 }); return '你在地下室坐到天亮。外面安静下来以后，门缝里都是灰。'; } },
          { t: '去广场，看最后是谁在管事', r: s => { s.flag('fw_square'); s.add({ fars: 3, know: 2 }); return '广场上换了三拨人。最后一拨没有旗，也没有口号，只是开始搬尸体。'; } }
        ]
      },
      {
        text: '天亮，大火熄灭。乌萨斯的帝国时代结束，新政府还没有名字；学生准备复课，贵族府邸门口有人在挨个念名字：有人被带走，有人交出了庄园契书；工人开始清理街道。',
        choices: [
          { t: '留在城里，参与重建', r: s => { s.flag('fw_rebuild'); s.add({ fame: 2, will: 2, wealth: -1 }); return '你留下来搬石头。第一天结束时，街角清出了一条能走人的路。'; } },
          { t: '离开圣骏堡，去别处生活', r: s => { s.place = '乡下'; s.flag('fw_leave'); s.add({ fars: 3, will: 2 }); return '你出了城。回头看时，城墙上的旗已经没有了。'; } },
          { t: '去找失散的同伴', r: s => { s.flag('fw_find'); s.add({ fars: 3, fame: 1, will: 2 }); return '你沿着伤员被送走的方向一路问。有人说见过，有人说没有。'; } }
        ]
      }
    ]
  }
};

const FORWARD_PERSPECTIVE_CHOICES: Array<{ reunion: any[]; tulin: any[]; army: any[] }> = [
  {
    reunion: [
      { t: '去卡托加找九留下的记号', r: s => { s.flag('fw_reunion_mark'); s.add({ fars: 2, know: 1, will: 2 }); return '你只在墙根找到一截白色花枝，墙快塌了。'; } },
      { t: '跟雷德的人去接应仓库', r: s => { s.flag('fw_reunion_rede'); s.add({ fame: 2, will: 2, vit: -1 }); return '雷德的人从后墙翻进去。你留在外面接应，把出来的人一个个带走。'; } }
    ],
    tulin: [
      { t: '按图林的记号找米拉娜', r: s => { s.flag('fw_tulin_milana'); s.add({ know: 2, fame: 2 }); return '记号留在旧书摊的桌脚。你顺着找到米拉娜时，她正在把一叠名单分成三份。'; } },
      { t: '把卡德尔的人带进卡托加出口', r: s => { s.flag('fw_tulin_kadel'); s.add({ fars: 3, will: 2 }); return '你带着他们从水渠进城。卡德尔走在最后，把水面上的脚印一处处抹掉。'; } }
    ],
    army: [
      { t: '按城防军和卫戍军团的命令封锁仓库', r: s => { s.flag('fw_army_block'); s.add({ fame: 2, will: 1, fame: 0 }); return '你带人封了路口。仓库里面的人没有出来，外面的人也没有进去。'; } },
      { t: '把调令拿去给第五集团军看', r: s => { s.flag('fw_army_fifth'); s.add({ know: 3, fars: 2 }); return '第五集团军的军官看完调令，只问了一句：这命令是谁签的。'; } }
    ]
  },
  {
    reunion: [
      { t: '去卡托加出口接应九和西尔卡', r: s => { s.flag('fw_reunion_evac'); s.add({ fame: 3, will: 3, vit: -1 }); return '你在水渠口等到天亮。九走在最前面，肩上还背着一个走不动的人。'; } },
      { t: '帮塔露拉把话带进城里', r: s => { s.flag('fw_reunion_talulah'); s.add({ fars: 3, will: 2 }); return '你把话传给三处联络点。最后一处的人听完，把橙色袖标翻到里面。'; } }
    ],
    tulin: [
      { t: '帮罗德岛安排感染者出城', r: s => { s.flag('fw_tulin_rhodes'); s.add({ fame: 2, will: 3, vit: -1 }); return '你跟着医疗队走了一趟水渠。有人走不动，你就把他背到下一个出口。'; } },
      { t: '去查第一集团军的调动', r: s => { s.flag('fw_tulin_watch'); s.add({ know: 3, fars: 2 }); return '你在城墙下看了很久。第一集团军的旗号换了两次，第二回换得很快。'; } }
    ],
    army: [
      { t: '跟城防军去接应联合军', r: s => { s.flag('fw_army_joint'); s.add({ fame: 2, will: 2 }); return '你站在欢迎队伍里。来的队伍没有旗，只有很多人。'; } },
      { t: '拒绝向罢工工人动手', r: s => { s.flag('fw_army_refuse'); s.add({ will: 3, fame: -1 }); return '你把武器放低。带队的军官看了你一眼，没有当场追究。'; } }
    ]
  },
  {
    reunion: [
      { t: '给进城的整合运动带路', r: s => { s.flag('fw_reunion_guide'); s.add({ fame: 3, will: 2, know: 1 }); return '你带着他们穿过两条巷子。走到第三个路口时，前面已经有人把路障推开了。'; } },
      { t: '守住外城的撤退口', r: s => { s.flag('fw_reunion_hold'); s.add({ vit: -3, will: 3, fame: 2 }); return '你守在撤退口，把一批批人送出去。最后一批人过去时，天已经黑了。'; } }
    ],
    tulin: [
      { t: '给联合军带路，避开特辖局的卡', r: s => { s.flag('fw_tulin_guide'); s.add({ fars: 3, know: 2 }); return '你带着队伍绕开三个卡口。有人问你为什么认得这些路，你说以前送过信。'; } },
      { t: '在街口把伤员分出去', r: s => { s.flag('fw_tulin_triage'); s.add({ know: 2, fame: 2, will: 2 }); return '你把伤员分成两列：能走的往西，不能走的往地下室。没有人争。'; } }
    ],
    army: [
      { t: '按协议压住外城城防', r: s => { s.flag('fw_army_hold'); s.add({ fame: 2, will: 2, vit: -1 }); return '你按命令守住城防。第一集团军的旗就在不远处，和你同一边。'; } },
      { t: '去第五集团军的联络点', r: s => { s.flag('fw_army_liaison'); s.add({ know: 3, fars: 2 }); return '第五集团军的人没有多说，只给了你一张新的通行口令。'; } }
    ]
  },
  {
    reunion: [
      { t: '护着伤员往城外撤', r: s => { s.flag('fw_reunion_wounded'); s.add({ vit: -3, fame: 3, will: 2 }); return '你背着人往西走。身后的街口不断传来响声，谁也没有回头。'; } },
      { t: '接应被第一集团军切断的人', r: s => { s.flag('fw_reunion_cut'); s.add({ fars: 3, will: 3, fame: 2 }); return '你从侧巷摸回去，找到十几个人。带他们出来时，第一集团军的岗哨已经换了方向。'; } }
    ],
    tulin: [
      { t: '把图林的旧部带出巷战', r: s => { s.flag('fw_tulin_old'); s.add({ fame: 3, will: 3, vit: -2 }); return '你带着他们从屋顶走。最后一个人跳下来时，巷子两头都有人。'; } },
      { t: '去找米拉娜', r: s => { s.flag('fw_tulin_find_milana'); s.add({ fars: 3, know: 2 }); return '你在临时救护所找到米拉娜。她看见你，只问了一句：还有多少人没出来。'; } }
    ],
    army: [
      { t: '拒绝向整合运动动手', r: s => { s.flag('fw_army_standdown'); s.add({ will: 4, fame: -1 }); return '你把命令压下去。旁边的伍长看了你一眼，也把武器放低了。'; } },
      { t: '跟第五集团军一起反制第一集团军', r: s => { s.flag('fw_army_fifth2'); s.add({ fame: 3, will: 3, vit: -2 }); return '你跟着第五集团军的人调转方向。第一集团军的阵线没撑多久就散了。'; } }
    ]
  },
  {
    reunion: [
      { t: '去皇宫外找米拉娜和塔露拉', r: s => { s.flag('fw_reunion_palace'); s.add({ fars: 3, will: 2, fame: 1 }); return '你在宫墙外看见两个白发的身影。一个往里走，另一个在阶前停下。'; } },
      { t: '守住退路，让里面的人能出来', r: s => { s.flag('fw_reunion_exit'); s.add({ vit: -2, fame: 3, will: 3 }); return '你守住宫墙外的小门。出来的人一批接一批，你只认得其中的几张脸。'; } }
    ],
    tulin: [
      { t: '去皇宫附近找米拉娜', r: s => { s.flag('fw_tulin_palace'); s.add({ fars: 3, will: 2 }); return '你沿着伤员指的方向走。皇宫那边火烧得很高，米拉娜的名字被很多人同时提起。'; } },
      { t: '把最后一批伤员撤下去', r: s => { s.flag('fw_tulin_last'); s.add({ vit: -3, will: 3, fame: 2 }); return '你把最后一批人送进地下室。门关上时，外面的火光照亮了整条街。'; } }
    ],
    army: [
      { t: '守住皇宫外围，不再听城防军和卫戍军团的命令', r: s => { s.flag('fw_army_palace_hold'); s.add({ vit: -3, will: 3, fame: 2 }); return '你守在外围，没有再往前。第一集团军的传令兵来了三次，你都没有动。'; } },
      { t: '把武器交给第五集团军，去救火', r: s => { s.flag('fw_army_fire'); s.add({ will: 4, fame: 2, vit: -2 }); return '你把武器放在地上，跟第五集团军的人一起去抬水。'; } }
    ]
  },
  {
    reunion: [
      { t: '带剩下的人离开圣骏堡', r: s => { s.flag('fw_reunion_leave'); s.add({ fars: 3, will: 2, fame: 1 }); return '你带着人从西边的卡托加出口出城。走到城外，才有人开始问以后去哪。'; } },
      { t: '留在城里，把名字记下来', r: s => { s.flag('fw_reunion_names'); s.add({ know: 3, will: 2, fame: 2 }); return '你留在城里，把能记住的名字写下来。写了三天，纸不够了。'; } }
    ],
    tulin: [
      { t: '带剩下的人离开', r: s => { s.flag('fw_tulin_leave_city'); s.add({ fars: 3, will: 3, vit: -1 }); return '你带着人从卡托加出口出城。有人回头看了一眼，你没有。'; } },
      { t: '留在城里，把图林的名字写下来', r: s => { s.flag('fw_tulin_names'); s.add({ know: 4, will: 2, fame: 1 }); return '你不仅仅写了她的名字。又写满了半本。写到最后，手已经不听使唤了。'; } }
    ],
    army: [
      { t: '去新军登记，换一个番号', roles:['soldier'], r: s => { s.flag('fw_army_new'); s.add({ fame: 2, will: 2, wealth: 1 }); return '登记的人收了你的旧证件，发了一张新的。你看了很久才收起来。'; } },
      { t: '脱下军装，离开圣骏堡', roles:['soldier'], r: s => { s.flag('fw_army_leave'); s.place = '乡下'; s.add({ fars: 3, will: 2 }); return '你把军装叠好，放进柜子最底层。窗外的城还在响。'; } }
    ]
  }
];

const FORWARD_STUDENT_CHOICES: any[][] = [
  [
    { t: '去巴别尔大街老剧院找谢尔戈', r: s => { s.flag('fw_student_theatre'); s.add({ fame: 2, will: 2, fars: 1 }); return '你赶到老剧院时，谢尔戈已经在露台上。你看见他把报纸撒向人群。'; } },
    { t: '把刚印好的报纸藏进书箱', roles:['student'], r: s => { s.flag('fw_student_papers'); s.add({ know: 2, fars: 2 }); return '你把报纸一叠叠压进书箱。特辖局来查时，只翻到几本旧课本。'; } }
  ],
  [
    { t: '去铁河区参加学生联合大会', roles:['student'], r: s => { s.flag('fw_student_meeting'); s.add({ know: 3, fame: 2 }); return '会场在一间废弃的印刷所里。有人在墙上写下谢尔戈的名字，然后所有人站起来。'; } },
    { t: '给奥尔佳送一封信', r: s => { s.flag('fw_student_olga'); s.add({ fame: 2, will: 2 }); return '你把信送到奥尔佳手里。她看完之后，把信纸折得很小很小。'; } }
  ],
  [
    { t: '给进城的联合军带路，避开特辖局', r: s => { s.flag('fw_student_guide'); s.add({ fars: 3, know: 2, fame: 1 }); return '你带着他们穿过学校后面的小巷。有人认得你，但没有喊出你的名字。'; } },
    { t: '把谢尔戈的报纸继续传下去', roles:['student'], r: s => { s.flag('fw_student_leaflet'); s.add({ fame: 3, will: 3 }); return '你把报纸塞进每一扇能塞进去的门缝。第二天，街上有人开始念上面的句子。'; } }
  ],
  [
    { t: '把谢尔戈的名字印上新的传单', roles:['student'], r: s => { s.flag('fw_student_print'); s.add({ know: 2, fame: 3, will: 2 }); return '油墨不够，你只印了三百份。三百份里，有一份被贴到了特辖局门口。'; } },
    { t: '去救被抓进特辖局的学生', roles:['student'], r: s => { s.flag('fw_student_rescue'); s.add({ will: 3, vit: -2, fame: 2 }); return '你们在巷口拦住押送的人。门开的时候，里面的人几乎站不住。'; } }
  ],
  [
    { t: '去皇宫外记录这一夜', r: s => { s.flag('fw_student_record'); s.add({ know: 4, fars: 2 }); return '你躲在宫墙外的阴影里，把看到的每一件事写下来。写到后面，纸不够了。'; } },
    { t: '去找奥尔佳，把学生带走', roles:['student'], r: s => { s.flag('fw_student_olga2'); s.add({ fame: 2, will: 3, vit: -1 }); return '你找到奥尔佳时，她还站在原地。你拉住她的手，她没有挣开。'; } }
  ],
  [
    { t: '留下来，把学校重新开起来', roles:['student'], r: s => { s.flag('fw_student_school'); s.add({ know: 3, fame: 2, will: 2 }); return '教室的窗子碎了，你把桌子重新摆好。第二天来了七个学生。'; } },
    { t: '离开圣骏堡，继续把报纸办下去', roles:['student'], r: s => { s.place = '乡下'; s.flag('fw_student_leave'); s.add({ fars: 3, will: 2, know: 1 }); return '你带着油印机和一箱纸出城。走到第一个村庄时，你把第一份报纸贴在墙上。'; } }
  ]
];

const FORWARD_NOBLE_CHOICES: any[][] = [
  [
    { t: '去宫里向皇女表忠', roles: ['noble'], r: s => { s.flag('fw_noble_pledge'); s.add({ know: 2, fame: 1 }); if (s.risk(0.25)) { s.flag('fw_noble_listed'); s.add({ wealth: -3, fame: -2, will: 2 }); return '你在偏厅等到天黑。名单念到你的姓氏时，没有人抬头；第二天，府里的两间库房被封了。'; } return '你递上名帖，说了该说的话。出来时，街上的旗已经换了。'; } },
    { t: '把族谱和与瓦西里的信烧掉', roles: ['noble'], r: s => { s.flag('fw_noble_burn'); s.add({ fars: 3, will: 1 }); return '你把族谱和信一封封丢进壁炉。火光里，父亲的名字先黑了。'; } },
    { t: '先把现钱和地契送出城', roles: ['noble'], r: s => { s.flag('fw_noble_move'); s.add({ fars: 3, know: 1, wealth: -1 }); return '管家连夜出城。第二天，特辖局的人来问：府里少了几口箱子。'; } }
  ],
  [
    { t: '按女大公的摊派交精炼源石', roles: ['noble'], r: s => { s.flag('fw_noble_paid'); s.add({ fame: 2, wealth: -3, will: 1 }); return '你把仓库里的精炼源石交了出去。来收的人点了数，在本子上画了一个圈。'; } },
    { t: '拖一拖，把仓库的账做薄', roles: ['noble'], r: s => { s.flag('fw_noble_delay'); s.add({ know: 2, fars: 2 }); if (s.risk(0.3)) { s.flag('fw_noble_listed'); s.add({ wealth: -3, fame: -2 }); return '账本还没合上，特辖局的人就到了。他们不看账，只问你为什么拖。'; } return '你把账拖了三天。第四天来的人说：下不为例。'; } },
    { t: '去特辖局打听失踪名单', roles: ['noble'], r: s => { s.flag('fw_noble_inquiry'); s.add({ know: 3, fars: 2 }); if (s.risk(0.25)) { s.flag('fw_noble_listed'); s.add({ fame: -2, will: 2 }); return '你在走廊里看见自己的姓被写在一页新纸上。你没有再问第二遍。'; } return '你只问到几个名字。回家的路上，你觉得每条街都比平时安静。'; } }
  ],
  [
    { t: '开门，让特辖局和第四集团军搜府', roles: ['noble'], r: s => { s.flag('fw_noble_search'); s.add({ fame: -1, will: 2, wealth: -2 }); if (s.risk(0.2)) { s.flag('fw_noble_listed'); s.add({ fame: -3, will: 2 }); return '他们带走了两个管事，也在名单上添了你的名字。'; } return '他们搜了两个时辰。走的时候，把门留在了半开的位置。'; } },
    { t: '遣散仆役，烧掉最后几页名单', roles: ['noble'], r: s => { s.flag('fw_noble_clean'); s.add({ fars: 3, will: 2, wealth: -1 }); return '你把最后几页名单烧了，给每个人发了三个月的工钱。有人走前回头看了一眼。'; } },
    { t: '从后门把家人送去别院', roles: ['noble'], r: s => { s.flag('fw_noble_family_hide'); s.add({ fars: 3, wealth: -2 }); if (s.risk(0.2)) { s.flag('fw_noble_listed'); s.add({ fame: -2, will: 2 }); return '家人在别院落脚，但路上有人认出了车。第二天，特辖局来问车去的方向。'; } return '家人从后门走。你留下，把前厅的灯点着。'; } }
  ],
  [
    { t: '把府邸让给第四集团军，换一家人平安', roles: ['noble'], r: s => { s.flag('fw_noble_let'); s.add({ will: 2, fame: -1, wealth: -2 }); return '你把钥匙交出去。带队的军官看了你一眼，说：算你识相。'; } },
    { t: '拒绝第四集团军征用府邸', roles: ['noble'], r: s => { s.flag('fw_noble_refuse'); s.add({ will: 3, fame: 2 }); if (s.risk(0.3)) { s.flag('fw_noble_listed'); s.add({ fame: -3, wealth: -3 }); return '你把门关上。夜里，他们从后墙进来，把你带走了。'; } return '你把门关上。外面的人骂了几句，最终去了隔壁。'; } },
    { t: '把家里的粮和药分给街坊', roles: ['noble'], r: s => { s.flag('fw_noble_share'); s.add({ fame: 4, will: 3, wealth: -3 }); return '你把仓库打开。街坊排了很长的队，没有人说话。'; } }
  ],
  [
    { t: '去戈尔奇科夫府找家人', roles: ['noble'], r: s => { s.flag('fw_noble_gorky'); s.add({ fars: 2, will: 2 }); return '戈尔奇科夫府的门半开着。里面的人看见你，先问：你是来要人，还是来交东西的？'; } },
    { t: '去特辖局要人', roles: ['noble'], r: s => { s.flag('fw_noble_save'); s.add({ will: 3, fame: 1 }); if (s.risk(0.3)) { s.flag('fw_noble_listed'); s.add({ fame: -3, wealth: -2 }); return '你等了一夜，最后等到一张写着「查无此人」的纸。'; } return '你要到了一个名字和一个地址。足够你找到人了。'; } },
    { t: '留在府里，等新政府来敲门', roles: ['noble'], r: s => { s.flag('fw_noble_wait'); s.add({ know: 2, fars: 2 }); return '你把账本放在桌上，把门打开。来的人看了一眼，没有立刻说话。'; } }
  ],
  [
    { t: '去新政府登记，交出家产和庄园契书', roles: ['noble'], r: s => { s.flag('fw_noble_register'); s.add({ fame: 2, will: 2, wealth: -3 }); return '登记的人一条条念你的产业。念到最后，你签了字。'; } },
    { t: '带家人离开圣骏堡', roles: ['noble'], r: s => { s.place = '乡下'; s.flag('fw_noble_leave'); s.add({ fars: 4, will: 2, wealth: -1 }); return '你只带了一个箱子出城。城门登记簿上，你写了一个陌生的姓。'; } },
    { t: '留在城里，等失踪名单贴出来', roles: ['noble'], r: s => { s.flag('fw_noble_stay'); s.add({ know: 2, fars: 2, will: 2 }); if (s.risk(0.25)) { s.flag('fw_noble_listed'); s.add({ fame: -3, wealth: -2 }); return '名单贴出来时，你的名字在第三行。你先回了家，把门锁上。'; } return '名单贴出来时，没有你的名字。你站在墙下看了很久，才转身回家。'; } }
  ]
];

const fwDef = CAMPAIGNS_FORWARD.forward;
fwDef.stages.forEach((st, i) => {
  const x = FORWARD_PERSPECTIVE_CHOICES[i];
  const student = FORWARD_STUDENT_CHOICES[i];
  const noble = FORWARD_NOBLE_CHOICES[i];
  st.choicesBy = {
    ...(st.choicesBy || {}),
    ...(x ? { reunion: x.reunion, tulin: x.tulin, army: x.army } : {}),
    ...(student ? { student } : {}),
    ...(noble ? { noble } : {})
  };
});
