/**
 * 序章《如常的一天》交互式场景数据
 */

export interface PrologueScene {
  id: string;
  title: string;
  time: string;
  location: string;
  description: string;
  background?: string;
  dialogues?: PrologueDialogue[];
  interactions?: PrologueInteraction[];
  effects?: PrologueEffect[];
}

export interface PrologueDialogue {
  speaker: 'player' | 'narration' | 'system';
  text: string;
  emotion?: 'normal' | 'worried' | 'surprised' | 'confused';
}

export interface PrologueInteraction {
  id: string;
  label: string;
  description?: string;
  type: 'tap' | 'hold' | 'count' | 'choice';
  count?: number;
  duration?: number;
  choices?: { id: string; label: string; next: string }[];
  onComplete?: string;
  result?: PrologueDialogue;
}

export interface PrologueEffect {
  type: 'frost' | 'glitch' | 'time_stop' | 'shake';
  target: string;
  duration?: number;
  intensity?: number;
}

/**
 * 序章场景列表
 */
export const prologueScenes: PrologueScene[] = [
  // ========== 场景一：醒来 ==========
  {
    id: 'scene1_wakeup',
    title: '场景一：醒来',
    time: '07:30',
    location: '江源公寓302室 - 卧室',
    description: '清晨的阳光透过百叶窗洒入，形成条状光影。空调外机发出轻微嗡嗡声。',
    background: 'bedroom_morning',
    dialogues: [
      { speaker: 'narration', text: '闹钟刺耳响起，屏幕闪烁红光。' },
      { speaker: 'narration', text: '07:29... 07:30...' },
    ],
    interactions: [
      {
        id: 'stop_alarm',
        label: '停止闹钟',
        type: 'tap',
        onComplete: 'alarm_stopped',
      },
    ],
  },
  {
    id: 'alarm_stopped',
    title: '闹钟停止',
    time: '07:30',
    location: '江源公寓302室 - 卧室',
    description: '闹钟的噪音终于停止了。阳光从百叶窗缝隙照进来，在地板上投下一道道光影。',
    dialogues: [
      { speaker: 'player', text: '唔...该起床了。今天还要上班。', emotion: 'normal' },
    ],
    interactions: [
      {
        id: 'get_up',
        label: '起床',
        description: '从床上坐起，双脚落地',
        type: 'tap',
        onComplete: 'got_up',
      },
    ],
  },
  {
    id: 'got_up',
    title: '起身',
    time: '07:31',
    location: '江源公寓302室 - 卧室',
    description: '你坐起身，双脚踩在地板上。手机屏幕亮起，显示有新通知。',
    dialogues: [],
    interactions: [
      {
        id: 'check_phone',
        label: '查看手机',
        type: 'tap',
        onComplete: 'phone_notifications',
      },
    ],
  },
  {
    id: 'phone_notifications',
    title: '手机通知',
    time: '07:31',
    location: '江源公寓302室 - 卧室',
    description: '手机屏幕亮着，有三条未读通知。',
    dialogues: [],
    interactions: [
      {
        id: 'notification_work',
        label: '医院工作群',
        description: '"今日交班提前10分钟"',
        type: 'choice',
        choices: [
          { id: 'next', label: '知道了', next: 'bathroom' },
        ],
      },
      {
        id: 'notification_weather',
        label: '天气APP推送',
        description: '"今日地磁异常，建议减少户外活动"',
        type: 'choice',
        choices: [
          { id: 'next', label: '地磁异常？', next: 'bathroom' },
        ],
      },
      {
        id: 'notification_news',
        label: '新闻推送',
        description: '"多地出现指南针失灵现象，专家称系太阳活动影响"',
        type: 'choice',
        choices: [
          { id: 'next', label: '奇怪...', next: 'bathroom' },
        ],
      },
    ],
  },
  // ========== 场景二：卫生间 ==========
  {
    id: 'bathroom',
    title: '场景二：卫生间',
    time: '07:35',
    location: '江源公寓302室 - 卫生间',
    description: '你走进卫生间，打开灯。镜子反射着瓷砖墙壁。',
    dialogues: [
      { speaker: 'player', text: '先刷个牙清醒一下。', emotion: 'normal' },
    ],
    interactions: [
      {
        id: 'brush_teeth',
        label: '刷牙',
        description: '需要连续按5次',
        type: 'count',
        count: 5,
        onComplete: 'teeth_brushed',
      },
    ],
  },
  {
    id: 'teeth_brushed',
    title: '刷牙完成',
    time: '07:36',
    location: '江源公寓302室 - 卫生间',
    description: '你漱了漱口，吐出的泡沫在水中旋转。',
    dialogues: [],
    interactions: [
      {
        id: 'wash_face',
        label: '洗脸',
        type: 'tap',
        onComplete: 'face_washed',
      },
    ],
  },
  {
    id: 'face_washed',
    title: '洗脸完成',
    time: '07:37',
    location: '江源公寓302室 - 卫生间',
    description: '水珠顺着脸颊滑落。你抬起头，看向镜子。',
    dialogues: [],
    interactions: [
      {
        id: 'look_mirror',
        label: '照镜子',
        type: 'tap',
        onComplete: 'mirror_first_look',
      },
    ],
  },
  {
    id: 'mirror_first_look',
    title: '第一次看镜子',
    time: '07:37',
    location: '江源公寓302室 - 卫生间',
    description: '镜子里的你看起来有些疲惫，眼下有淡淡的青色。很正常，没什么特别的。',
    dialogues: [
      { speaker: 'narration', text: '你正准备移开视线——' },
    ],
    interactions: [
      {
        id: 'blink_mirror',
        label: '眨眼',
        type: 'tap',
        onComplete: 'mirror_blink_delay',
      },
    ],
  },
  {
    id: 'mirror_blink_delay',
    title: '异常',
    time: '07:37',
    location: '江源公寓302室 - 卫生间',
    description: '你眨了眨眼。镜中的倒影慢了大约0.3秒才跟着眨眼。',
    effects: [
      {
        type: 'glitch',
        target: 'mirror',
        duration: 300,
        intensity: 1,
      },
    ],
    dialogues: [
      { speaker: 'player', text: '！', emotion: 'surprised' },
      { speaker: 'narration', text: '你盯着镜子，心跳加速。' },
      { speaker: 'narration', text: '你再次眨眼——这次正常了。镜中的倒影完美同步。' },
    ],
    interactions: [
      {
        id: 'mirror_look_again',
        label: '再看一次',
        type: 'choice',
        choices: [
          { id: 'again', label: '再看一次', next: 'mirror_again' },
          { id: 'leave', label: '离开', next: 'kitchen' },
        ],
      },
    ],
  },
  {
    id: 'mirror_again',
    title: '再看一次',
    time: '07:38',
    location: '江源公寓302室 - 卫生间',
    description: '你盯着镜子，屏住呼吸，慢慢眨眼。镜中的倒影完美同步，没有任何延迟。',
    dialogues: [
      { speaker: 'player', text: '...是我眼花了吧。', emotion: 'confused' },
      { speaker: 'narration', text: '一定是昨晚没睡好。' },
    ],
    interactions: [
      {
        id: 'leave_bathroom',
        label: '离开',
        type: 'tap',
        onComplete: 'kitchen',
      },
    ],
  },
  // ========== 场景三：厨房 ==========
  {
    id: 'kitchen',
    title: '场景三：厨房',
    time: '07:40',
    location: '江源公寓302室 - 厨房',
    description: '你走进厨房，打开橱柜，拿出热水壶。水壶发出轻微的金属碰撞声。',
    dialogues: [
      { speaker: 'player', text: '泡杯咖啡提提神。', emotion: 'normal' },
    ],
    interactions: [
      {
        id: 'boil_water',
        label: '烧热水',
        description: '等待水壶鸣笛',
        type: 'hold',
        duration: 3000,
        onComplete: 'water_boiled',
      },
    ],
  },
  {
    id: 'water_boiled',
    title: '水开了',
    time: '07:41',
    location: '江源公寓302室 - 厨房',
    description: '水壶发出尖锐的鸣笛声。你关掉电源，将热水倒入杯中。',
    dialogues: [
      { speaker: 'narration', text: '白色的蒸汽升起，杯中的水冒着热气。' },
    ],
    interactions: [
      {
        id: 'pour_water',
        label: '倒水',
        type: 'tap',
        onComplete: 'water_poured',
      },
    ],
  },
  {
    id: 'water_poured',
    title: '倒水',
    time: '07:41',
    location: '江源公寓302室 - 厨房',
    description: '你端着热水走向餐桌，打算去阳台收衣服。',
    dialogues: [],
    interactions: [
      {
        id: 'go_balcony',
        label: '去阳台收衣服',
        description: '需要约15秒',
        type: 'hold',
        duration: 3000,
        onComplete: 'return_from_balcony',
      },
    ],
  },
  {
    id: 'return_from_balcony',
    title: '返回',
    time: '07:42',
    location: '江源公寓302室 - 餐桌',
    description: '你从阳台回来，坐到餐桌前。低头看向那杯热水——',
    dialogues: [
      { speaker: 'narration', text: '杯子外壁结了一层白霜。' },
      { speaker: 'narration', text: '杯口有寒气在冒。' },
    ],
    effects: [
      {
        type: 'frost',
        target: 'cup',
        duration: 2000,
        intensity: 1,
      },
    ],
    interactions: [
      {
        id: 'touch_cup',
        label: '触摸杯子',
        type: 'tap',
        onComplete: 'cup_touched',
      },
    ],
  },
  {
    id: 'cup_touched',
    title: '冰凉刺骨',
    time: '07:42',
    location: '江源公寓302室 - 餐桌',
    description: '你的手指碰到杯壁，一股刺骨的寒意传来。室温显示器显示：25°C。',
    dialogues: [
      { speaker: 'player', text: '明明是热水...怎么会变成这样？', emotion: 'confused' },
      { speaker: 'narration', text: '你摸了摸杯壁。冰凉刺骨。' },
    ],
    interactions: [
      {
        id: 'think_cup',
        label: '自言自语',
        type: 'tap',
        onComplete: 'cup_thought',
      },
    ],
  },
  {
    id: 'cup_thought',
    title: '疑惑',
    time: '07:43',
    location: '江源公寓302室 - 餐桌',
    description: '奇怪...明明刚才倒的是刚烧开的热水...',
    dialogues: [
      { speaker: 'player', text: '奇怪...我刚才倒的不是热水吗？', emotion: 'confused' },
      { speaker: 'player', text: '算了，可能是昨晚没睡好，记错了。', emotion: 'normal' },
      { speaker: 'narration', text: '你站起身，准备去上班。' },
      { speaker: 'narration', text: '窗外，阳光照常升起。一切看起来都那么正常。' },
      { speaker: 'narration', text: '但你总觉得...有什么不对劲。' },
    ],
    effects: [
      {
        type: 'glitch',
        target: 'screen',
        duration: 100,
        intensity: 0.5,
      },
      {
        type: 'shake',
        target: 'screen',
        duration: 500,
        intensity: 1,
      },
    ],
    interactions: [
      {
        id: 'proceed_to_work',
        label: '去上班',
        type: 'tap',
        onComplete: 'prologue_end',
      },
    ],
  },
  {
    id: 'prologue_end',
    title: '序章结束',
    time: '07:45',
    location: '江源公寓302室 - 门口',
    description: '你拿起背包，打开门——',
    dialogues: [
      { speaker: 'narration', text: '门外是一片虚空。' },
      { speaker: 'narration', text: '不是走廊，不是楼梯间。' },
      { speaker: 'narration', text: '是纯粹的、浓稠的黑暗。' },
      { speaker: 'player', text: '这...这是什么？！', emotion: 'surprised' },
      { speaker: 'narration', text: '你伸出手，触碰那片黑暗——' },
      { speaker: 'narration', text: '一道蓝色的光芒从黑暗中射出，击中了你的胸口。' },
      { speaker: 'system', text: '【检测到觉醒者意识】', emotion: 'normal' },
      { speaker: 'system', text: '【熵增感知能力开始觉醒...】', emotion: 'normal' },
      { speaker: 'player', text: '啊——！', emotion: 'surprised' },
      { speaker: 'narration', text: '疼痛如潮水般涌来。你看到了——' },
      { speaker: 'narration', text: '无数的光点在虚空中闪烁，像是正在流失的生命。' },
      { speaker: 'narration', text: '世界正在崩塌。而你，是唯一能阻止这一切的人。' },
      { speaker: 'system', text: '【觉醒成功】', emotion: 'normal' },
      { speaker: 'system', text: '【能力解锁：熵增感知】', emotion: 'normal' },
      { speaker: 'system', text: '【你开始能看到流失的负熵了】', emotion: 'normal' },
      { speaker: 'player', text: '这就是...我存在的意义吗？', emotion: 'normal' },
      { speaker: 'system', text: '【序章完成】', emotion: 'normal' },
      { speaker: 'system', text: '【第一章即将开始...】', emotion: 'normal' },
    ],
  },
];

/**
 * 获取场景
 */
export const getSceneById = (id: string): PrologueScene | undefined => {
  return prologueScenes.find((scene) => scene.id === id);
};

/**
 * 获取第一个场景
 */
export const getFirstScene = (): PrologueScene => {
  return prologueScenes[0];
};

/**
 * 获取下一个场景ID
 */
export const getNextSceneId = (currentId: string): string | undefined => {
  const currentIndex = prologueScenes.findIndex((scene) => scene.id === currentId);
  if (currentIndex >= 0 && currentIndex < prologueScenes.length - 1) {
    return prologueScenes[currentIndex + 1].id;
  }
  return undefined;
};
