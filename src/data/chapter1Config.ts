// 第一章节奏配置
// 收集 + 旁白 + 剧情事件 交替推进

export interface Narration {
  id: string
  threshold: number // 触发阈值（负熵达到此值时显示）
  text: string // 旁白文本
  type: 'narration' | 'warning' | 'discovery'
}

export interface PlotEvent {
  id: string
  threshold: number // 触发阈值
  title: string // 事件标题
  description: string // 事件描述
  speaker: string // 说话者
  dialogues: EventDialogue[]
  choices?: EventChoice[]
  rewards: {
    negentropy?: number
    observationData?: number
    fragments?: string[]
  }
  nextEventId?: string // 下一个事件ID
}

export interface EventDialogue {
  speaker: 'narrator' | 'npc' | 'player'
  text: string
}

export interface EventChoice {
  id: string
  text: string
  effect: {
    negentropy?: number
    observationData?: number
    fragments?: string[]
  }
  result: string // 选择后的结果文本
}

// 第一章旁白配置
export const chapter1Narrations: Narration[] = [
  {
    id: 'n1',
    threshold: 100,
    text: '走廊尽头的灯又闪了。那边的光点更密集。',
    type: 'narration',
  },
  {
    id: 'n2',
    threshold: 500,
    text: '张建国站在窗边，背对着我。他看起来比平时更老了。',
    type: 'narration',
  },
  {
    id: 'n3',
    threshold: 1500,
    text: '某个病房传来一声尖叫。走廊里的灯全灭了，然后又亮了。有个东西在靠近。',
    type: 'warning',
  },
  {
    id: 'n4',
    threshold: 3000,
    text: '我站在医院的天台上。风很大，但我感觉不到冷。只有那些光点在向我涌来。',
    type: 'narration',
  },
  {
    id: 'n5',
    threshold: 4000,
    text: '林小晓的话在脑海中回响："你昏迷的时候，有时候手会发光。"',
    type: 'discovery',
  },
]

// 第一章剧情事件配置
export const chapter1PlotEvents: PlotEvent[] = [
  {
    id: 'pe1',
    threshold: 300,
    title: '林小晓的发现',
    description: '林小晓来找你，带着担忧的表情。',
    speaker: '林小晓',
    dialogues: [
      { speaker: 'npc', text: '"你最近是不是不太对？"林小晓靠在门框上，眉头紧锁。' },
      { speaker: 'player', text: '"什么意思？"我下意识把手背到身后。' },
      { speaker: 'npc', text: '"你自己没发现吗？你看东西的眼神变了。有时候像在看别的地方。"' },
      { speaker: 'player', text: '"..."' },
      { speaker: 'npc', text: '"算了，可能是最近太累了吧。注意休息，王医生。"她转身离开。' },
    ],
    choices: [
      {
        id: 'c1_1',
        text: '追上去告诉她真相',
        effect: { negentropy: 50, observationData: 20 },
        result: '我追上去，简单告诉她我能看到一些"东西"。她的表情从困惑变成了恐惧。',
      },
      {
        id: 'c1_2',
        text: '保持沉默',
        effect: { negentropy: 100 },
        result: '我选择沉默。有些事情，还是不要让别人知道比较好。',
      },
    ],
    rewards: {
      negentropy: 100,
      observationData: 10,
    },
    nextEventId: 'pe2',
  },
  {
    id: 'pe2',
    threshold: 800,
    title: '张建国的发现',
    description: '张建国主动找到了你。',
    speaker: '张建国',
    dialogues: [
      { speaker: 'npc', text: '张建国站在走廊尽头，背对着我。' },
      { speaker: 'npc', text: '"小王。你是不是也能看到那些东西？"他的声音很平静。' },
      { speaker: 'player', text: '"什么东西？"我心跳加速。' },
      { speaker: 'npc', text: '"那些光点。飘在空中的。我以为是我眼花，但你的眼神告诉我，你也能看到。"' },
      { speaker: 'player', text: '"...是的。我能看到。"' },
      { speaker: 'npc', text: '他转过身，脸上的皱纹比我记忆中深了十年。' },
      { speaker: 'npc', text: '"这个医院...正在崩塌。而我们，可能就是唯一能阻止它的人。"' },
    ],
    rewards: {
      negentropy: 200,
      fragments: ['M02'],
    },
    nextEventId: 'pe3',
  },
  {
    id: 'pe3',
    threshold: 2000,
    title: '第一个需要救援的人',
    description: '护士小林正在崩溃。',
    speaker: '系统',
    dialogues: [
      { speaker: 'narrator', text: '警报声响起。护士站的屏幕显示着红色的警告。' },
      { speaker: 'narrator', text: '护士小林正站在走廊中央，身体开始变得半透明。' },
      { speaker: 'npc', text: '"王...王医生...救我..."她的声音在颤抖。' },
      { speaker: 'narrator', text: '我知道我可以稳定她。但那会消耗大量的负熵。' },
    ],
    choices: [
      {
        id: 'c3_1',
        text: '消耗负熵救她',
        effect: { negentropy: -500, fragments: ['L01'] },
        result: '我伸出手，引导负熵进入她的身体。她逐渐稳定下来，眼中闪过一丝感激。',
      },
      {
        id: 'c3_2',
        text: '放弃救援',
        effect: { observationData: 50 },
        result: '我选择观望。她的身影越来越淡，最终消失在空气中。',
      },
    ],
    rewards: {
      negentropy: 50,
    },
    nextEventId: 'pe4',
  },
  {
    id: 'pe4',
    threshold: 5000,
    title: '第一章结束',
    description: '是时候做出选择了。',
    speaker: '系统',
    dialogues: [
      { speaker: 'narrator', text: '走廊尽头，一道裂缝正在扩大。' },
      { speaker: 'narrator', text: '从裂缝中，我能看到另一个世界——或者说，另一个时间。' },
      { speaker: 'npc', text: '"张建国！那里有东西！"我喊道。' },
      { speaker: 'npc', text: '张建国跑过来，脸色苍白。"这是...时间裂缝。我们必须关闭它。"' },
      { speaker: 'narrator', text: '我伸出手，感受到前所未有的力量在体内流动。' },
      { speaker: 'narrator', text: '负熵在指尖汇聚。我知道自己该做什么了。' },
    ],
    rewards: {
      negentropy: 500,
      fragments: ['M03'],
    },
  },
]

// 第一章节奏配置
export const chapter1Config = {
  // 收集阶段阈值
  collectThresholds: [100, 300, 500, 800, 1500, 2000, 3000, 4000, 5000],
  
  // 旁白列表
  narrations: chapter1Narrations,
  
  // 剧情事件列表
  plotEvents: chapter1PlotEvents,
  
  // 解锁新内容阈值
  unlocks: {
    newRegion: 500, // 解锁新区域异常
    newAbility: 1500, // 解锁新能力
    newItem: 1000, // 解锁新道具购买
  },
}
