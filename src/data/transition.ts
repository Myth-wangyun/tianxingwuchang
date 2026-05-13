// 序章结束后的过渡动画数据

export interface TransitionPhase {
  id: string
  type: 'black' | 'title' | 'subtitle' | 'white' | 'dialogue' | 'narration' | 'complete'
  content?: string
  duration?: number // 毫秒
  dialogues?: Dialogue[]
  narration?: string
  nextPhase: string
}

export interface Dialogue {
  speaker: string
  text: string
  emotion?: 'normal' | 'happy' | 'sad' | 'shocked' | 'thoughtful'
}

export const transitionData = {
  title: '天行无常',
  subtitle: '第一章：异常',

  phases: [
    // 阶段1：黑屏
    {
      id: 'black_screen',
      type: 'black' as const,
      duration: 2000,
      nextPhase: 'title_appear',
    },
    // 阶段2：标题逐字出现
    {
      id: 'title_appear',
      type: 'title' as const,
      content: '天行无常',
      duration: 3000,
      nextPhase: 'subtitle_fade',
    },
    // 阶段3：副标题淡出
    {
      id: 'subtitle_fade',
      type: 'subtitle' as const,
      content: '第一章：异常',
      duration: 2000,
      nextPhase: 'white_transition',
    },
    // 阶段4：白光过渡
    {
      id: 'white_transition',
      type: 'white' as const,
      duration: 1500,
      nextPhase: 'dialogue_start',
    },
    // 阶段5-7：醒来对话
    {
      id: 'dialogue_start',
      type: 'dialogue' as const,
      dialogues: [
        {
          speaker: '旁白',
          text: '一片白光。',
        },
        {
          speaker: '旁白',
          text: '然后是消毒水的味道。',
        },
      ],
      nextPhase: 'dialogue_1',
    },
    {
      id: 'dialogue_1',
      type: 'dialogue' as const,
      dialogues: [
        {
          speaker: '林小晓',
          text: '王医生！你醒了！',
          emotion: 'happy',
        },
      ],
      nextPhase: 'dialogue_2',
    },
    {
      id: 'dialogue_2',
      type: 'dialogue' as const,
      dialogues: [
        {
          speaker: '旁白',
          text: '林小晓的脸出现在视野里。她的眼圈有点红，但看到我睁开眼，笑了一下。',
        },
      ],
      nextPhase: 'dialogue_3',
    },
    {
      id: 'dialogue_3',
      type: 'dialogue' as const,
      dialogues: [
        {
          speaker: '玩家',
          text: '我...我昏迷了多久？',
        },
      ],
      nextPhase: 'dialogue_4',
    },
    {
      id: 'dialogue_4',
      type: 'dialogue' as const,
      dialogues: [
        {
          speaker: '林小晓',
          text: '三天了。外面还在出怪事...你知道吧？',
          emotion: 'sad',
        },
      ],
      nextPhase: 'dialogue_5',
    },
    {
      id: 'dialogue_5',
      type: 'dialogue' as const,
      dialogues: [
        {
          speaker: '林小晓',
          text: '对了，你昏迷的时候，有时候手会发光。',
          emotion: 'shocked',
        },
      ],
      nextPhase: 'dialogue_6',
    },
    {
      id: 'dialogue_6',
      type: 'dialogue' as const,
      dialogues: [
        {
          speaker: '玩家',
          text: '发光？我...我不知道发生了什么。',
        },
      ],
      nextPhase: 'dialogue_7',
    },
    {
      id: 'dialogue_7',
      type: 'dialogue' as const,
      dialogues: [
        {
          speaker: '林小晓',
          text: '没关系，慢慢来。你先休息，我晚点再来看你。',
          emotion: 'normal',
        },
      ],
      nextPhase: 'narration_1',
    },
    // 阶段8：旁白引导
    {
      id: 'narration_1',
      type: 'narration' as const,
      narration: '我坐起身，看着自己的手。\n空气中有什么东西在飘。\n以前看不到的，现在能看到了——\n微弱的光点，像烧焦的纸屑，又像破碎的星。\n它们在向我靠近。',
      nextPhase: 'narration_2',
    },
    {
      id: 'narration_2',
      type: 'narration' as const,
      narration: '我伸出手，一个光点被吸了进来。\n胸口一暖。\n我知道了。\n这就是我做的事。\n这就是负熵。',
      nextPhase: 'complete',
    },
    // 完成
    {
      id: 'complete',
      type: 'complete' as const,
      nextPhase: 'complete',
    },
  ] as TransitionPhase[],
}

// 第一章主界面节奏设计
export interface GamePhase {
  id: string
  type: 'free_collect' | 'narration' | 'dialogue' | 'choice' | 'chapter_end'
  triggerEntropy?: number // 触发阈值
  narrationText?: string
  dialogues?: Dialogue[]
  choices?: Choice[]
  nextPhase: string
}

export interface Choice {
  id: string
  text: string
  effect?: {
    entropyChange?: number
    abilityUnlock?: string
    itemUnlock?: string
  }
}

export const chapter1Phases = {
  // 开场：学会收集
  intro: {
    id: 'intro',
    type: 'free_collect' as const,
    triggerEntropy: 0,
    nextPhase: 'free_1',
  },
  // 自由收集1：0→100
  free_1: {
    id: 'free_1',
    type: 'free_collect' as const,
    triggerEntropy: 100,
    nextPhase: 'narration_1',
  },
  // 旁白1
  narration_1: {
    id: 'narration_1',
    type: 'narration' as const,
    triggerEntropy: 100,
    narrationText: '走廊尽头的灯又闪了。那边的光点更密集。',
    nextPhase: 'free_2',
  },
  // 自由收集2：100→300
  free_2: {
    id: 'free_2',
    type: 'free_collect' as const,
    triggerEntropy: 300,
    nextPhase: 'dialogue_1',
  },
  // 剧情1：林小晓来找你
  dialogue_1: {
    id: 'dialogue_1',
    type: 'dialogue' as const,
    triggerEntropy: 300,
    dialogues: [
      {
        speaker: '旁白',
        text: '林小晓来找我。她的表情有点奇怪。',
      },
      {
        speaker: '林小晓',
        text: '王医生，你最近是不是不太对？',
        emotion: 'thoughtful',
      },
      {
        speaker: '玩家',
        text: '什么意思？',
      },
      {
        speaker: '林小晓',
        text: '就是...你老盯着空气看，有时候还会突然发抖。',
        emotion: 'worried',
      },
    ],
    nextPhase: 'choice_1',
  },
  // 选择1
  choice_1: {
    id: 'choice_1',
    type: 'choice' as const,
    triggerEntropy: 300,
    choices: [
      {
        id: 'tell_truth',
        text: '告诉她你能看到奇怪的东西',
        effect: {
          abilityUnlock: 'entropy_perception',
        },
      },
      {
        id: 'deny',
        text: '否认，说自己只是太累了',
      },
      {
        id: 'change_subject',
        text: '转移话题，问她最近怎么样',
      },
    ],
    nextPhase: 'free_3',
  },
  // 自由收集3：300→500
  free_3: {
    id: 'free_3',
    type: 'free_collect' as const,
    triggerEntropy: 500,
    nextPhase: 'narration_2',
  },
  // 旁白2
  narration_2: {
    id: 'narration_2',
    type: 'narration' as const,
    triggerEntropy: 500,
    narrationText: '张建国站在窗边，背对着我。他看起来比平时更老了。',
    nextPhase: 'free_4',
  },
  // 自由收集4：500→800
  free_4: {
    id: 'free_4',
    type: 'free_collect' as const,
    triggerEntropy: 800,
    nextPhase: 'dialogue_2',
  },
  // 剧情2：张建国主动找你
  dialogue_2: {
    id: 'dialogue_2',
    type: 'dialogue' as const,
    triggerEntropy: 800,
    dialogues: [
      {
        speaker: '张建国',
        text: '王医生，我能跟你说几句话吗？',
        emotion: 'serious',
      },
      {
        speaker: '张建国',
        text: '你是不是也能看到那些东西？',
        emotion: 'serious',
      },
      {
        speaker: '旁白',
        text: '他的手在微微颤抖。',
      },
    ],
    nextPhase: 'choice_2',
  },
  // 选择2
  choice_2: {
    id: 'choice_2',
    type: 'choice' as const,
    triggerEntropy: 800,
    choices: [
      {
        id: 'confirm',
        text: '承认，说出你的能力',
        effect: {
          abilityUnlock: 'time_perception',
        },
      },
      {
        id: 'pretend_confused',
        text: '假装不知道，反问他看到什么',
      },
    ],
    nextPhase: 'free_5',
  },
  // 自由收集5：800→1500
  free_5: {
    id: 'free_5',
    type: 'free_collect' as const,
    triggerEntropy: 1500,
    nextPhase: 'narration_3',
  },
  // 旁白3
  narration_3: {
    id: 'narration_3',
    type: 'narration' as const,
    triggerEntropy: 1500,
    narrationText: '某个病房传来一声尖叫。走廊里的灯全灭了，然后又亮了。有个东西在靠近。',
    nextPhase: 'free_6',
  },
  // 自由收集6：1500→2000
  free_6: {
    id: 'free_6',
    type: 'free_collect' as const,
    triggerEntropy: 2000,
    nextPhase: 'dialogue_3',
  },
  // 剧情3：NPC救援
  dialogue_3: {
    id: 'dialogue_3',
    type: 'dialogue' as const,
    triggerEntropy: 2000,
    dialogues: [
      {
        speaker: '旁白',
        text: '护士站的警报响了。',
      },
      {
        speaker: '护士',
        text: '快！305病房的病人出事了！',
        emotion: 'panicked',
      },
      {
        speaker: '旁白',
        text: '305病房...那是之前"熵增病"最严重的患者。',
      },
    ],
    nextPhase: 'choice_3',
  },
  // 选择3：救人还是观望
  choice_3: {
    id: 'choice_3',
    type: 'choice' as const,
    triggerEntropy: 2000,
    choices: [
      {
        id: 'rescue',
        text: '冲过去尝试救人（消耗300负熵）',
        effect: {
          entropyChange: -300,
          abilityUnlock: 'region_stabilize',
        },
      },
      {
        id: 'observe',
        text: '先观察情况',
      },
      {
        id: 'hesitate',
        text: '犹豫，不知道该怎么办',
      },
    ],
    nextPhase: 'free_7',
  },
  // 自由收集7：2000→5000
  free_7: {
    id: 'free_7',
    type: 'free_collect' as const,
    triggerEntropy: 5000,
    nextPhase: 'chapter_end',
  },
  // 章节结束
  chapter_end: {
    id: 'chapter_end',
    type: 'chapter_end' as const,
    triggerEntropy: 5000,
    nextPhase: 'complete',
  },
} as Record<string, GamePhase>

export const getPhaseById = (id: string): GamePhase | undefined => {
  return chapter1Phases[id]
}

export const getTransitionPhaseById = (id: string): TransitionPhase | undefined => {
  return transitionData.phases.find(p => p.id === id)
}
