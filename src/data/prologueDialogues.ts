// 天行无常 - 序章完整对话数据
// 按照《天行无常》序章开发执行手册定义

// ==================== 类型定义 ====================
export interface Scene {
  id: string
  name: string
  title?: string
  subtitle?: string
  background: Background
  dialogues: Dialogue[]
  interactions: Interaction[]
  effects?: string[]
  nextSceneId?: string
}

export interface Dialogue {
  id: string
  speaker?: string
  text: string
  effects?: string[]
  nextDialogueId?: string
  nextSceneId?: string
}

export interface Interaction {
  id: string
  dialogueId: string
  type: 'choice' | 'count' | 'hold' | 'tap' | 'menu' | 'next'
  label?: string  // 显示的按钮文本
  choices?: { id: string; text: string; nextDialogueId?: string; nextSceneId?: string }[]
  targetCount?: number  // 计数交互的目标次数
  duration?: number  // 长按交互的持续时间(毫秒)
  nextDialogueId?: string
  nextSceneId?: string
  effect?: string  // 交互触发时的特效
}

export interface Background {
  type: string
  colors?: string[]
  direction?: string
  image?: string
}

// ==================== 场景一：醒来 ====================
export const scene1Awakening = {
  id: 'prologue_scene1',
  name: '场景一：醒来',
  title: '07:30',
  subtitle: '江源公寓302室',
  background: {
    type: 'gradient',
    colors: ['#1a1a2e', '#16213e'],
  },
  dialogues: [
    {
      id: 'd1_1',
      text: '闹钟响起来的时候，我正梦见自己在追一辆公交车。',
    },
    {
      id: 'd1_2',
      text: '那是一辆老式的公交车，车身漆成蓝白相间的颜色。我跑得很快，风从耳边呼啸而过，但那辆车始终在我前方五十米左右，不远不近。',
    },
    {
      id: 'd1_3',
      speaker: '王序',
      text: '（伸手把闹钟按掉）',
    },
    {
      id: 'd1_4',
      text: '天花板板上有一块水渍，形状像一只展开翅膀的鸟。手机屏幕亮着，显示7:30。日期是2024年6月17日，星期一。',
    },
    {
      id: 'd1_5',
      speaker: '王序',
      text: '三条通知消息依次跳了出来。',
      effects: ['show_notifications'],
    },
    {
      id: 'd1_6',
      speaker: '【工作群-张敏】',
      text: '「@所有人 今天交班提前到八点半，有重要情况通报。」',
    },
    {
      id: 'd1_7',
      speaker: '【天气APP】',
      text: '「今日天气晴转多云，气温24-31°C。温馨提示：今日地磁活动异常，建议减少户外剧烈运动。」',
    },
    {
      id: 'd1_8',
      speaker: '【新闻推送】',
      text: '「多地网友反映指南针失灵，专家称与近日地磁波动有关」。',
    },
    {
      id: 'd1_9',
      text: '我把手机放下，从床上坐起来，揉了揉眼睛。',
    },
    {
      id: 'd1_10',
      speaker: '王序',
      text: '去卫生间洗漱。',
      effects: ['scene_transition'],
    },
    {
      id: 'd1_11',
      text: '站在洗手台前，我打开灯，抬起头看镜子。',
    },
    {
      id: 'd1_12',
      text: '镜子里是我自己的脸——三十岁出头，面容偏瘦，眼下有点青。',
    },
    {
      id: 'd1_13',
      text: '然后——我感觉有什么不对。',
    },
    {
      id: 'd1_14',
      text: '慢了。就是慢了那么一点点。',
      effects: ['mirror_delay'],
    },
    {
      id: 'd1_15',
      text: '我的眼睛眨下去的时候，镜子里的人眨下去的动作比现实慢了大约零点三秒。',
    },
    {
      id: 'd1_16',
      text: '我愣住了。盯着镜子看了三秒。五秒。十秒。',
    },
    {
      id: 'd1_17',
      text: '镜子里的我老老实实地跟着我的动作在动，没有任何延迟。',
    },
    {
      id: 'd1_18',
      speaker: '王序',
      text: '没事了。镜子正常了。大概是我眼花。',
    },
    {
      id: 'd1_19',
      speaker: '王序',
      text: '算了，不想了。我还要上班。',
    },
    {
      id: 'd1_20',
      text: '从卫生间出来，我去厨房烧水。',
      effects: ['scene_transition'],
    },
    {
      id: 'd1_21',
      text: '电热水壶嗡嗡响起来，水开始加热。趁着烧水的空档，我去阳台收了衣服。',
    },
    {
      id: 'd1_22',
      text: '正想着，水烧开了，热水壶发出尖锐的鸣叫声。',
    },
    {
      id: 'd1_23',
      text: '我回到厨房，把滚烫的热水倒进玻璃杯里。',
    },
    {
      id: 'd1_24',
      text: '等我叠完最后一件T恤转过身来，低头看向桌上那杯水的时候——',
    },
    {
      id: 'd1_25',
      text: '我愣住了。',
      effects: ['freezing_water'],
    },
    {
      id: 'd1_26',
      text: '杯子里的水，结冰了。',
    },
    {
      id: 'd1_27',
      text: '不是那种慢慢结成的冰，而是一整杯水在一瞬间变成了冰。冰面还保持着水的弧度，但已经完全凝固成乳白色的固体。杯子边缘还在冒着白色的寒气。',
    },
    {
      id: 'd1_28',
      speaker: '王序',
      text: '我低头看了看墙上的温度计。25°C。室温25°C。',
    },
    {
      id: 'd1_29',
      speaker: '旁白',
      text: '物理学哭了。',
    },
    {
      id: 'd1_30',
      speaker: '王序',
      text: '……我刚才倒的，不是热水吗？',
    },
    {
      id: 'd1_31',
      text: '我深吸一口气，从橱柜里拿出一把小锤子，轻轻敲了敲杯子边缘。冰面裂开了，发出清脆的声音。',
    },
    {
      id: 'd1_32',
      speaker: '旁白',
      text: '是真的冰。',
    },
    {
      id: 'd1_33',
      speaker: '旁白',
      text: '杯子里的水变成冰的那一刻，这个世界的规则似乎也裂开了一道缝。有什么东西，从那道缝里漏了出来。',
    },
    {
      id: 'd1_34',
      text: '我看了一眼时间，7:55。',
      effects: ['scene_transition'],
    },
  ],
  effects: ['mirror_delay', 'freezing_water'],
  interactions: [],
}

// ==================== 场景二：上班路 ====================
export const scene2Commute = {
  id: 'prologue_scene2',
  name: '场景二：上班路',
  title: '08:00',
  subtitle: '江源市主干道',
  background: {
    type: 'gradient',
    colors: ['#2d1b4e', '#1a1a2e'],
  },
  dialogues: [
    {
      id: 'd2_1',
      text: '从公寓楼出来，8点的阳光有点刺眼。',
    },
    {
      id: 'd2_2',
      text: '街道上的人和往常一样多。上班的、买早餐的、送孩子的。嘈杂的人声混着远处早餐摊的吆喝，构成了我熟悉的早晨。',
    },
    {
      id: 'd2_3',
      text: '我低头看了一眼手机。8:05。要迟到了。',
    },
    {
      id: 'd2_4',
      text: '我加快脚步，绕过前面一个慢悠悠遛狗的大爷，从人行道的缺口处穿到了马路对面。',
    },
    {
      id: 'd2_5',
      text: '就在这时——',
      effects: ['traffic_freeze'],
    },
    {
      id: 'd2_6',
      text: '我愣住了。',
    },
    {
      id: 'd2_7',
      text: '我旁边的一个路人，保持着抬脚的姿势，一动不动。就像被人按下了暂停键。',
    },
    {
      id: 'd2_8',
      text: '不，不止是他。',
    },
    {
      id: 'd2_9',
      text: '我小心翼翼地转头，看向街道的另一侧——那里有一辆公交车正在转弯，车轮扬起的灰尘悬浮在半空中。',
    },
    {
      id: 'd2_10',
      text: '我抬起头，看向天空。',
    },
    {
      id: 'd2_11',
      text: '一只鸟停在电线上，保持着起飞的姿态，翅膀半张，一动不动。',
    },
    {
      id: 'd2_12',
      text: '风吹过来，带着一丝不该存在的凉意。',
    },
    {
      id: 'd2_13',
      speaker: '王序',
      text: '（掏出手机想要拍照）',
      effects: ['cat_suspension'],
    },
    {
      id: 'd2_14',
      text: '就在我打开相机的那一刻——',
    },
    {
      id: 'd2_15',
      text: '时间恢复了。',
    },
    {
      id: 'd2_16',
      text: '风开始吹动树叶，灰尘落在地上，那辆公交车继续转弯，轮胎发出轻微的摩擦声。路人迈出那一步，继续向前走去。',
    },
    {
      id: 'd2_17',
      text: '一切恢复了正常，就像什么都没发生过。',
    },
    {
      id: 'd2_18',
      text: '但我知道刚才发生了什么。',
    },
    {
      id: 'd2_19',
      text: '我低头看向手机。',
    },
    {
      id: 'd2_20',
      text: '相机里是正常的画面，什么都没拍到。',
    },
    {
      id: 'd2_21',
      text: '我抬起头，加快脚步向医院走去。',
      effects: ['scene_transition'],
    },
  ],
  effects: ['traffic_freeze', 'cat_suspension'],
  interactions: [],
}

// ==================== 场景三：医院交班 ====================
export const scene3Handover = {
  id: 'prologue_scene3',
  name: '场景三：医院交班',
  title: '09:00',
  subtitle: '江源市中心医院',
  background: {
    type: 'gradient',
    colors: ['#1a2a3a', '#0f1a2a'],
  },
  dialogues: [
    {
      id: 'd3_1',
      text: '赶到医院的时候，交班已经开始了。',
    },
    {
      id: 'd3_2',
      text: '我悄悄从后门溜进去，站到护士站的角落里，尽量降低自己的存在感。',
    },
    {
      id: 'd3_3',
      speaker: '【护士长-张敏】',
      text: '今天早上急诊收治了三例特殊病人，症状非常奇怪。',
    },
    {
      id: 'd3_4',
      speaker: '【护士长-张敏】',
      text: '三位病人互不相识，年龄不同，就诊时间不同，但症状几乎一模一样。',
    },
    {
      id: 'd3_5',
      speaker: '【护士长-张敏】',
      text: '都是突然倒地，心跳、呼吸、脑电波全部正常，但就是叫不醒。',
    },
    {
      id: 'd3_6',
      speaker: '【护士A】',
      text: '这不就是昏迷吗？',
    },
    {
      id: 'd3_7',
      speaker: '【护士长-张敏】',
      text: '不是昏迷。',
    },
    {
      id: 'd3_8',
      speaker: '【护士长-张敏】',
      text: '昏迷病人脑电波会有变化，但这三个病人的脑电波完全正常，甚至比正常人还要规律。',
    },
    {
      id: 'd3_9',
      speaker: '【护士长-张敏】',
      text: '更奇怪的是，他们的手腕上都有一个奇怪的印记，像是被什么东西灼烧过。',
    },
    {
      id: 'd3_10',
      speaker: '【护士长-张敏】',
      text: '还有一个共同点——他们都曾经提到过，在昏迷之前看到了「两个重叠的画面」。',
    },
    {
      id: 'd3_11',
      text: '我正想着这些症状，余光瞥见走廊尽头站着一个人。',
    },
    {
      id: 'd3_12',
      text: '是一个五十多岁的男人，穿着保安制服，表情木然地站在那里。',
    },
    {
      id: 'd3_13',
      text: '他看到我在看他，突然开口了。',
    },
    {
      id: 'd3_14',
      speaker: '【保安】',
      text: '你也看到了吗？',
    },
    {
      id: 'd3_15',
      speaker: '王序',
      text: '什么？',
    },
    {
      id: 'd3_16',
      speaker: '【保安】',
      text: '时间的裂缝。',
    },
    {
      id: 'd3_17',
      speaker: '【保安】',
      text: '今天早上7点32分，你有没有看到什么奇怪的东西？',
    },
    {
      id: 'd3_18',
      speaker: '王序',
      text: '（想起刚才街道上的异象）',
      effects: ['double_clock'],
    },
    {
      id: 'd3_19',
      speaker: '【保安】',
      text: '今天早上7点32分，整个医院的时间停滞了11秒。',
    },
    {
      id: 'd3_20',
      speaker: '【保安】',
      text: '监控录像拍到了，但没有人记得那11秒发生了什么。',
    },
    {
      id: 'd3_21',
      speaker: '【保安】',
      text: '除了我。',
    },
    {
      id: 'd3_22',
      speaker: '【保安】',
      text: '我看到了。',
    },
    {
      id: 'd3_23',
      speaker: '【保安】',
      text: '我看到了时间停止的样子。就像有人在这条时间线上撕开了一道口子。',
    },
    {
      id: 'd3_24',
      text: '交班结束了。护士们开始散去各自忙碌。',
    },
    {
      id: 'd3_25',
      text: '我看了一眼那个保安，他已经不见了。',
    },
    {
      id: 'd3_26',
      text: '我摸了摸口袋，发现自己的工牌不见了。',
      effects: ['scene_transition'],
    },
  ],
  effects: ['double_clock'],
  interactions: [],
}

// ==================== 场景四：第一例熵增病 ====================
export const scene4Entropy = {
  id: 'prologue_scene4',
  name: '场景四：第一例熵增病',
  title: '10:30',
  subtitle: '江源市中心医院急诊室',
  background: {
    type: 'gradient',
    colors: ['#3a1a1a', '#2a0f0f'],
  },
  dialogues: [
    {
      id: 'd4_1',
      text: '我沿着来时的走廊往回走，去找我的工牌。',
    },
    {
      id: 'd4_2',
      text: '走到急诊室门口的时候，我听到里面传来一阵嘈杂声。',
    },
    {
      id: 'd4_3',
      speaker: '【医生】',
      text: '瞳孔放大！心率失常！准备除颤！',
    },
    {
      id: 'd4_4',
      speaker: '【护士】',
      text: '200焦耳！充电完毕！',
    },
    {
      id: 'd4_5',
      speaker: '【医生】',
      text: 'Clear！',
    },
    {
      id: 'd4_6',
      text: '病床上的病人身体弹起，又落下。心电监护仪上的直线依然平直。',
    },
    {
      id: 'd4_7',
      speaker: '【医生】',
      text: '再来一次！360焦耳！',
    },
    {
      id: 'd4_8',
      text: '我挤过人群，看向病床上的病人。',
    },
    {
      id: 'd4_9',
      text: '是一个中年男人，穿着工装，像是附近工地的建筑工人。',
    },
    {
      id: 'd4_10',
      text: '但最让我震惊的是他的手腕上——有一个奇怪的印记，形状像是一道闪电，但更扭曲，像是被什么东西灼烧过。',
    },
    {
      id: 'd4_11',
      text: '等等。',
    },
    {
      id: 'd4_12',
      text: '他的身体似乎有些不对。',
    },
    {
      id: 'd4_13',
      text: '不是医生说的那种「不对」——是物理意义上的不对。',
      effects: ['superposition_meat'],
    },
    {
      id: 'd4_14',
      text: '他的左半边身体，比右半边慢了大约零点五秒。',
    },
    {
      id: 'd4_15',
      text: '当他的右手放下的时候，左手还保持着抬起的姿势。然后慢慢地、慢慢地，左手才落下来，和右手重合。',
    },
    {
      id: 'd4_16',
      text: '我眨了眨眼睛，确认自己没有看错。',
    },
    {
      id: 'd4_17',
      speaker: '王序',
      text: '（看向墙上的时钟）',
    },
    {
      id: 'd4_18',
      text: '10:30。',
    },
    {
      id: 'd4_19',
      text: '等等。',
      effects: ['time_glitch'],
    },
    {
      id: 'd4_20',
      text: '10:30。',
    },
    {
      id: 'd4_21',
      text: '墙上的时钟显示的时间是10:30，但我清楚地记得，交班结束的时候是9:15。从9:15到10:30，只过了75分钟。但我找工牌的路程，感觉至少有二十分钟。加上刚才看抢救的时间，应该还有四十分钟左右。',
    },
    {
      id: 'd4_22',
      text: '也就是说，我的时间感和实际时间，差了至少四十分钟。',
    },
    {
      id: 'd4_23',
      text: '不对。',
    },
    {
      id: 'd4_24',
      text: '也许是我的记忆出了问题。',
    },
    {
      id: 'd4_25',
      text: '我深吸一口气，转身离开急诊室。',
      effects: ['scene_transition'],
    },
  ],
  effects: ['superposition_meat', 'time_glitch'],
  interactions: [],
}

// ==================== 场景五：午休 ====================
export const scene5Lunch = {
  id: 'prologue_scene5',
  name: '场景五：午休',
  title: '12:00',
  subtitle: '江源市中心医院食堂',
  background: {
    type: 'gradient',
    colors: ['#1a2a1a', '#0f1a0f'],
  },
  dialogues: [
    {
      id: 'd5_1',
      text: '中午12点，我终于在食堂找到了一个位置坐下。',
    },
    {
      id: 'd5_2',
      text: '食堂的电视正在播放午间新闻。',
    },
    {
      id: 'd5_3',
      speaker: '【新闻主播】',
      text: '「今日上午，全国多地网友反映出现了时间感知异常的现象。有网友表示，自己明明只过了几分钟，但手机上的时间却过去了半小时甚至更久……」',
    },
    {
      id: 'd5_4',
      text: '我抬头看向电视。',
    },
    {
      id: 'd5_5',
      speaker: '【新闻主播】',
      text: '「专家表示，这一现象可能与近日的地磁活动有关，建议市民保持冷静，不必过度恐慌……」',
    },
    {
      id: 'd5_6',
      speaker: '旁白',
      text: '专家们总是说保持冷静，不必恐慌。',
    },
    {
      id: 'd5_7',
      speaker: '旁白',
      text: '但如果他们知道真相，还会这么说吗？',
    },
    {
      id: 'd5_8',
      speaker: '旁白',
      text: '时间不是混乱了。',
    },
    {
      id: 'd5_9',
      speaker: '旁白',
      text: '是有什么东西，在撕开时间的缝隙。',
    },
    {
      id: 'd5_10',
      text: '我把饭盒推到一边，拿出手机，搜索了一下「时间停滞」「熵减」「时间裂缝」。',
    },
    {
      id: 'd5_11',
      text: '搜索结果大多是科幻小说和阴谋论帖子，没有什么有价值的信息。',
    },
    {
      id: 'd5_12',
      text: '但在第三页的角落里，我看到了一个帖子，标题是：',
    },
    {
      id: 'd5_13',
      text: '「有没有人感觉到，今天的时间变慢了？」',
    },
    {
      id: 'd5_14',
      text: '帖子发布于今天早上8点02分。下面的回复有几百条，都是在说自己也有同样的感觉。',
    },
    {
      id: 'd5_15',
      text: '有一条回复引起了我的注意：',
    },
    {
      id: 'd5_16',
      speaker: '【网友A】',
      text: '「今天早上7点32分，我看到了一件事。我看到我家的猫悬浮在空中，一动不动，就像时间停止了一样。但只有一瞬间，然后就恢复了。」',
    },
    {
      id: 'd5_17',
      speaker: '【网友B】',
      text: '「我也是！7点32分的时候我正在喝咖啡，我看到咖啡杯里的液面在颤抖，就像被什么东西干扰了一样。」',
    },
    {
      id: 'd5_18',
      speaker: '【网友C】',
      text: '「7点32分到底发生了什么？」',
    },
    {
      id: 'd5_19',
      speaker: '【网友D】',
      text: '「7点32分？我好像也看到了什么……但想不起来了。」',
    },
    {
      id: 'd5_20',
      text: '7点32分。',
    },
    {
      id: 'd5_21',
      text: '又是这个时间点。',
      effects: ['cup_float'],
    },
    {
      id: 'd5_22',
      text: '我正想着，突然感觉到有什么不对。',
    },
    {
      id: 'd5_23',
      text: '食堂里突然安静了下来。',
    },
    {
      id: 'd5_24',
      text: '不是那种「突然」——是字面意义上的突然。上一一秒还在喧哗的食堂，就像被人按下了静音键，一瞬间变得鸦雀无声。',
    },
    {
      id: 'd5_25',
      text: '然后，天花板上的日光灯开始闪烁。',
      effects: ['sky_crack'],
    },
    {
      id: 'd5_26',
      text: '不是普通的闪烁——是有节奏的，一明一暗，一明一暗，像是在传递什么信息。',
    },
    {
      id: 'd5_27',
      text: '我抬起头，看向天花板。',
    },
    {
      id: 'd5_28',
      text: '在天花板的角落里，有一道细细的裂缝，正在慢慢地扩大。',
    },
    {
      id: 'd5_29',
      text: '不是墙壁开裂——是那道裂缝里透出了不该存在的东西。',
    },
    {
      id: 'd5_30',
      text: '是一道橙红色的光，从那道裂缝里渗出来，像是一条河流，在天花板上蔓延。',
    },
    {
      id: 'd5_31',
      speaker: '旁白',
      text: '那个光，我见过。',
    },
    {
      id: 'd5_32',
      speaker: '旁白',
      text: '在我梦里的那辆公交车上，也有一道这样的光。',
    },
    {
      id: 'd5_33',
      speaker: '旁白',
      text: '我以为那只是梦。',
    },
    {
      id: 'd5_34',
      text: '但现在我知道，那不是梦。',
      effects: ['scene_transition'],
    },
  ],
  effects: ['cup_float', 'sky_crack'],
  interactions: [],
}

// ==================== 场景六：大崩坏 ====================
export const scene6Collapse = {
  id: 'prologue_scene6',
  name: '场景六：大崩坏',
  title: '12:30',
  subtitle: '世界崩坏',
  background: {
    type: 'gradient',
    colors: ['#4a0a0a', '#2a0505'],
  },
  dialogues: [
    {
      id: 'd6_1',
      text: '那道裂缝越来越大。',
    },
    {
      id: 'd6_2',
      text: '橙红色的光从裂缝中涌出，像是被困了许久的什么东西终于找到了出口。',
    },
    {
      id: 'd6_3',
      text: '食堂里的人们开始尖叫。',
    },
    {
      id: 'd6_4',
      text: '「那是什么？！」',
    },
    {
      id: 'd6_5',
      text: '「天花板裂开了！」',
    },
    {
      id: 'd6_6',
      text: '「快跑！」',
    },
    {
      id: 'd6_7',
      text: '但没有人跑。',
    },
    {
      id: 'd6_8',
      text: '不是不想跑——是跑不了。',
      effects: ['leaves_reverse'],
    },
    {
      id: 'd6_9',
      text: '我看到旁边一个正要逃跑的人，他的身体开始变得透明。他的动作变慢了，变慢了，越来越慢，直到完全停止。',
    },
    {
      id: 'd6_10',
      text: '但他还没有消失。',
    },
    {
      id: 'd6_11',
      text: '他的身体开始出现重影——一个正常位置的他，一个慢了半拍的他，两个影子重叠在一起。',
    },
    {
      id: 'd6_12',
      text: '就像......时间在他身上撕裂了。',
    },
    {
      id: 'd6_13',
      text: '我低头看向自己的手。',
    },
    {
      id: 'd6_14',
      text: '我的手也在颤抖。不是因为恐惧——是因为有什么东西正在从我的身体里涌出来。',
    },
    {
      id: 'd6_15',
      text: '是一道橙红色的光，从我的指尖渗出来，和天花板上的那道光遥相呼应。',
      effects: ['orange_red_stream'],
    },
    {
      id: 'd6_16',
      speaker: '旁白',
      text: '原来如此。',
    },
    {
      id: 'd6_17',
      speaker: '旁白',
      text: '那辆公交车。那个梦。那些我以为是幻觉的东西。',
    },
    {
      id: 'd6_18',
      speaker: '旁白',
      text: '它们不是在追我。',
    },
    {
      id: 'd6_19',
      speaker: '旁白',
      text: '是在召唤我。',
    },
    {
      id: 'd6_20',
      speaker: '旁白',
      text: '我伸出手，触碰那道裂缝。',
    },
    {
      id: 'd6_21',
      text: '我的手指穿过裂缝的边缘，触碰到了一片虚无。',
    },
    {
      id: 'd6_22',
      text: '然后——',
    },
    {
      id: 'd6_23',
      text: '整个世界都碎了。',
      effects: ['entropy_display'],
    },
    {
      id: 'd6_24',
      text: '不是物理意义上的碎——是时间意义上的碎。',
    },
    {
      id: 'd6_25',
      text: '我看到食堂里的每一个瞬间都被撕成了无数碎片。有人在尖叫，有人在逃跑，有人在发呆，有人在打电话——所有的这些瞬间同时发生，同时存在，同时崩塌。',
    },
    {
      id: 'd6_26',
      text: '然后，一切都停止了。',
    },
    {
      id: 'd6_27',
      text: '我站在一片虚空中。周围是无尽的黑暗，但我能看到很多东西——是今天的记忆，像碎片一样漂浮在黑暗中。',
    },
    {
      id: 'd6_28',
      text: '闹钟。镜子。结冰的水杯。停止的街道。医院的走廊。时间裂缝。食堂的天花板。',
    },
    {
      id: 'd6_29',
      text: '所有的这些片段，都漂浮在我周围，像是被打碎的镜子碎片。',
    },
    {
      id: 'd6_30',
      speaker: '【神秘声音】',
      text: '你终于来了。',
      effects: ['scene_transition'],
    },
  ],
  effects: ['leaves_reverse', 'orange_red_stream', 'entropy_display'],
  interactions: [],
}

// ==================== 场景七：结尾 ====================
export const scene7Ending = {
  id: 'prologue_scene7',
  name: '场景七：结尾',
  title: '天行无常',
  background: {
    type: 'gradient',
    colors: ['#0a0a0a', '#000000'],
  },
  dialogues: [
    {
      id: 'd7_1',
      text: '我转过身。',
    },
    {
      id: 'd7_2',
      text: '在我身后，站着一个人。',
    },
    {
      id: 'd7_3',
      text: '不，不是一个人。是一个......轮廓。一个由橙红色光线构成的轮廓，看不清面容，但能感觉到那是一个存在。',
    },
    {
      id: 'd7_4',
      speaker: '【神秘存在】',
      text: '我叫熵。',
    },
    {
      id: 'd7_5',
      speaker: '【神秘存在】',
      text: '或者用你们人类的说法——熵增。',
    },
    {
      id: 'd7_6',
      speaker: '【神秘存在】',
      text: '热力学第二定律。宇宙的终极法则。一切从有序走向无序的必然。',
    },
    {
      id: 'd7_7',
      speaker: '【神秘存在】',
      text: '但今天，这条法则被打破了。',
    },
    {
      id: 'd7_8',
      speaker: '【神秘存在】',
      text: '有人打开了那道门。',
    },
    {
      id: 'd7_9',
      speaker: '【神秘存在】',
      text: '而你，被选中成为那道门的守门人。',
    },
    {
      id: 'd7_10',
      speaker: '王序',
      text: '守门人？守什么门？',
    },
    {
      id: 'd7_11',
      speaker: '【神秘存在】',
      text: '时间的门。',
    },
    {
      id: 'd7_12',
      speaker: '【神秘存在】',
      text: '那些裂缝——就是门被打开的痕迹。',
    },
    {
      id: 'd7_13',
      speaker: '【神秘存在】',
      text: '如果不加以控制，更多的时间裂缝会出现。时间会开始重叠、交错、相互侵蚀。',
    },
    {
      id: 'd7_14',
      speaker: '【神秘存在】',
      text: '过去、现在、未来，会混为一体。',
    },
    {
      id: 'd7_15',
      speaker: '【神秘存在】',
      text: '你们的世界，会走向终结。',
    },
    {
      id: 'd7_16',
      speaker: '王序',
      text: '那我应该做什么？',
    },
    {
      id: 'd7_17',
      speaker: '【神秘存在】',
      text: '感知。',
    },
    {
      id: 'd7_18',
      speaker: '【神秘存在】',
      text: '修复。',
    },
    {
      id: 'd7_19',
      speaker: '【神秘存在】',
      text: '守护。',
    },
    {
      id: 'd7_20',
      speaker: '【神秘存在】',
      text: '你将获得感知熵增的能力。你将看到那些隐藏在时间缝隙中的异常。',
    },
    {
      id: 'd7_21',
      speaker: '【神秘存在】',
      text: '你将学会修复那些裂缝，维持时间的稳定。',
    },
    {
      id: 'd7_22',
      speaker: '【神秘存在】',
      text: '你将成为这个世界的守门人，阻止时间混乱的蔓延。',
    },
    {
      id: 'd7_23',
      speaker: '【神秘存在】',
      text: '但这一切，都需要你自己去探索。',
    },
    {
      id: 'd7_24',
      speaker: '【神秘存在】',
      text: '去吧，回到你的世界。那里有你需要保护的一切。',
    },
    {
      id: 'd7_25',
      text: '那道橙红色的轮廓开始消散，像是被风吹散的烟雾。',
    },
    {
      id: 'd7_26',
      text: '但有一个东西留了下来。',
    },
    {
      id: 'd7_27',
      text: '是一道印记，在我左手的手腕上，和那些病人的印记一模一样。',
      effects: ['title_appear'],
    },
    {
      id: 'd7_28',
      text: '但多了一个字。',
    },
    {
      id: 'd7_29',
      text: '「序」。',
    },
    {
      id: 'd7_30',
      speaker: '旁白',
      text: '我睁开眼睛。',
    },
    {
      id: 'd7_31',
      text: '我躺在医院的走廊里，周围一片混乱。',
    },
    {
      id: 'd7_32',
      text: '但我知道，一切都结束了。',
    },
    {
      id: 'd7_33',
      text: '不，不是结束。',
    },
    {
      id: 'd7_34',
      text: '是开始。',
      effects: ['scene_transition'],
    },
  ],
  effects: ['title_appear'],
  interactions: [],
}

// ==================== 所有特效类型定义 ====================
export type EffectType =
  | 'show_notifications'
  | 'mirror_delay'
  | 'freezing_water'
  | 'traffic_freeze'
  | 'cat_suspension'
  | 'double_clock'
  | 'superposition_meat'
  | 'time_glitch'
  | 'cup_float'
  | 'sky_crack'
  | 'leaves_reverse'
  | 'orange_red_stream'
  | 'entropy_display'
  | 'title_appear'
  | 'scene_transition'

// ==================== 场景列表 ====================
export const ALL_PROLOGUE_SCENES = [
  scene1Awakening,
  scene2Commute,
  scene3Handover,
  scene4Entropy,
  scene5Lunch,
  scene6Collapse,
  scene7Ending,
]

// ==================== 获取场景 ====================
export const getSceneById = (id: string): Scene | undefined => {
  return ALL_PROLOGUE_SCENES.find((scene) => scene.id === id)
}

export const getNextScene = (currentIndex: number) => {
  if (currentIndex < ALL_PROLOGUE_SCENES.length - 1) {
    return ALL_PROLOGUE_SCENES[currentIndex + 1]
  }
  return null
}

export const getSceneIndex = (sceneId: string) => {
  return ALL_PROLOGUE_SCENES.findIndex((scene) => scene.id === sceneId)
}

export const scenes = [
  scene1Awakening,
  scene2Commute,
  scene3Handover,
  scene4Entropy,
  scene5Lunch,
  scene6Collapse,
  scene7Ending,
]
