/**
 * 序章《如常的一天》完整交互数据
 * 包含5个场景：醒来、上班路、医院交班、急诊室、食堂
 */

// 场景图片URL（用于网络加载）
export const SCENE_IMAGE_URLS: Record<string, string> = {
  bedroom: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_d82b586d-747c-4c43-b721-f8ad6ee2c0f0.jpeg',
  street: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_ebb80447-23a5-4257-9e2b-53ecc3cfca15.jpeg',
  hospital: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_9b634b1a-c206-46b7-9c91-47f8d289fdcf.jpeg',
  emergency: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_2e0768db-938a-443d-865f-cfb257882cc8.jpeg',
  cafeteria: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_08086775-e1e2-4796-b40c-57806a2566a8.jpeg',
};

// 场景定义
export interface Scene {
  id: string;
  title: string;
  time: string;
  location: string;
  description: string;
  imageKey: string;
  dialogues: Dialogue[];
  interactions: Interaction[];
  effects?: VisualEffect[];
  bgm?: string;
}

export interface Dialogue {
  speaker: 'player' | 'narration' | 'system' | 'nurse' | 'patient' | 'guard' | 'stranger';
  text: string;
  emotion?: 'normal' | 'worried' | 'surprised' | 'confused';
}

export interface Interaction {
  id: string;
  label: string;
  description?: string;
  icon?: string;
  type: 'tap' | 'hold' | 'count' | 'choice' | 'swipe';
  count?: number;
  duration?: number;
  choices?: Choice[];
  onComplete?: string;
  resultDialogue?: Dialogue[];
  effects?: VisualEffect[];
}

export interface Choice {
  id: string;
  label: string;
  icon?: string;
  next: string;
  resultDialogue?: Dialogue[];
  effects?: VisualEffect[];
}

export interface VisualEffect {
  type: 'frost' | 'glitch' | 'shake' | 'scanline' | 'double_vision' | 'freeze_frame' | 'gray_haze' | 'energy_flow';
  target?: string;
  duration?: number;
  intensity?: number;
}

// ==================== 场景一：醒来 ====================
const scene1Wakeup: Scene = {
  id: 'scene1_wakeup',
  title: '场景一：醒来',
  time: '07:30',
  location: '江源公寓302室 - 卧室',
  description: '清晨的阳光透过百叶窗洒入，形成条状光影。空调外机发出轻微嗡嗡声。',
  imageKey: 'bedroom',
  dialogues: [
    { speaker: 'narration', text: '闹钟刺耳响起，屏幕闪烁红光。' },
    { speaker: 'narration', text: '07:29... 07:30...' },
  ],
  interactions: [
    {
      id: 'stop_alarm',
      label: '停止闹钟',
      icon: 'bell-off',
      type: 'tap',
      onComplete: 'scene1_kitchen',
    },
  ],
};

// ==================== 场景二：厨房 ====================
const scene1Kitchen: Scene = {
  id: 'scene1_kitchen',
  title: '场景一：厨房',
  time: '07:40',
  location: '江源公寓302室 - 厨房',
  description: '你走进厨房，打开橱柜，拿出热水壶。水壶发出轻微的金属碰撞声。',
  imageKey: 'bedroom',
  dialogues: [
    { speaker: 'player', text: '泡杯咖啡提提神。', emotion: 'normal' },
  ],
  interactions: [
    {
      id: 'boil_water',
      label: '烧热水',
      icon: 'flame',
      description: '长按等待水壶鸣笛',
      type: 'hold',
      duration: 3000,
      onComplete: 'scene1_water_poured',
    },
  ],
};

const scene1WaterPoured: Scene = {
  id: 'scene1_water_poured',
  title: '异常发现',
  time: '07:42',
  location: '江源公寓302室 - 餐桌',
  description: '你从阳台回来，低头看向那杯热水——',
  imageKey: 'bedroom',
  dialogues: [
    { speaker: 'narration', text: '杯子外壁结了一层白霜。' },
    { speaker: 'narration', text: '杯口有寒气在冒。' },
  ],
  effects: [
    { type: 'frost', target: 'cup', duration: 2000, intensity: 1 },
  ],
  interactions: [
    {
      id: 'touch_cup',
      label: '触摸杯子',
      icon: 'hand',
      type: 'tap',
      onComplete: 'scene1_confused',
    },
  ],
};

const scene1Confused: Scene = {
  id: 'scene1_confused',
  title: '疑惑',
  time: '07:43',
  location: '江源公寓302室 - 餐桌',
  description: '你的手指碰到杯壁——冰凉刺骨。室温显示器显示：25°C。',
  imageKey: 'bedroom',
  dialogues: [
    { speaker: 'player', text: '奇怪...我刚才倒的不是热水吗？', emotion: 'confused' },
    { speaker: 'player', text: '算了，可能是昨晚没睡好，记错了。', emotion: 'normal' },
  ],
  effects: [
    { type: 'scanline', duration: 500, intensity: 0.3 },
  ],
  interactions: [
    {
      id: 'go_work',
      label: '去上班',
      icon: 'footprints',
      type: 'tap',
      onComplete: 'scene2_street_start',
    },
  ],
};

// ==================== 场景二：上班路 ====================
const scene2StreetStart: Scene = {
  id: 'scene2_street_start',
  title: '场景二：上班路',
  time: '08:15',
  location: '民生路 - 街道',
  description: '你走在去医院的路上。街道上上班族行色匆匆，早餐摊热气腾腾。一切看起来都很正常。',
  imageKey: 'street',
  dialogues: [
    { speaker: 'narration', text: '梧桐树的叶子在风中沙沙作响。' },
    { speaker: 'narration', text: '一切都是那么...平常。' },
  ],
  interactions: [
    {
      id: 'observe_street',
      label: '观察周围',
      icon: 'eye',
      type: 'tap',
      onComplete: 'scene2_random_event1',
    },
    {
      id: 'continue_walk',
      label: '继续前进',
      icon: 'arrow-right',
      type: 'tap',
      onComplete: 'scene2_traffic_light',
    },
  ],
};

const scene2RandomEvent1: Scene = {
  id: 'scene2_random_event1',
  title: '随机事件：电磁异常',
  time: '08:20',
  location: '民生路 - 街边',
  description: '路边两个中年男人在激烈争吵。',
  imageKey: 'street',
  dialogues: [
    { speaker: 'stranger', text: '你看我手机！全是乱码！刚才还好好的！', emotion: 'worried' },
    { speaker: 'stranger', text: '神经病啊，这不是正常的吗？' },
  ],
  effects: [
    { type: 'glitch', target: 'phone', duration: 300, intensity: 0.5 },
  ],
  interactions: [
    {
      id: 'check_phone',
      label: '掏出自己手机查看',
      icon: 'smartphone',
      type: 'choice',
      choices: [
        {
          id: 'normal',
          label: '我的手机显示正常',
          next: 'scene2_traffic_light',
          resultDialogue: [
            { speaker: 'narration', text: '你的手机屏幕一切正常。' },
          ],
        },
      ],
    },
    {
      id: 'ignore_event',
      label: '无视继续走',
      icon: 'footprints',
      type: 'tap',
      onComplete: 'scene2_traffic_light',
    },
  ],
};

const scene2TrafficLight: Scene = {
  id: 'scene2_traffic_light',
  title: '红绿灯路口',
  time: '08:25',
  location: '民生路 - 十字路口',
  description: '红灯亮起，你停下来等待。',
  imageKey: 'street',
  dialogues: [
    { speaker: 'narration', text: '绿灯亮了。' },
    { speaker: 'narration', text: '所有车辆静止了约1秒...然后同时启动。' },
  ],
  effects: [
    { type: 'freeze_frame', duration: 1000, intensity: 1 },
  ],
  interactions: [
    {
      id: 'cross_road',
      label: '过马路',
      icon: 'arrow-right',
      type: 'tap',
      onComplete: 'scene2_cat_event',
    },
  ],
};

const scene2CatEvent: Scene = {
  id: 'scene2_cat_event',
  title: '随机事件：量子异常',
  time: '08:30',
  location: '民生路 - 梧桐树下',
  description: '前方梧桐树上一只橘猫失足跌落——',
  imageKey: 'street',
  dialogues: [
    { speaker: 'narration', text: '在下落过程中，猫突然"暂停"了。' },
    { speaker: 'narration', text: '悬在半空，约1.5米处，静止了0.5秒。' },
  ],
  effects: [
    { type: 'freeze_frame', duration: 500, intensity: 1 },
  ],
  interactions: [
    {
      id: 'ask_passerby',
      label: '询问路人',
      icon: 'message-circle',
      type: 'choice',
      choices: [
        {
          id: 'ask_about_cat',
          label: '问路人刚才的事',
          next: 'scene2_cat_reaction',
        },
      ],
    },
    {
      id: 'dismiss_cat',
      label: '快步离开',
      icon: 'footprints',
      type: 'tap',
      onComplete: 'scene3_hospital_start',
    },
  ],
};

const scene2CatReaction: Scene = {
  id: 'scene2_cat_reaction',
  title: '质疑',
  time: '08:31',
  location: '民生路',
  description: '',
  imageKey: 'street',
  dialogues: [
    { speaker: 'player', text: '刚才那只猫...你看到了吗？', emotion: 'confused' },
    { speaker: 'stranger', text: '看到什么？猫从树上跳下来了啊，怎么了？' },
    { speaker: 'player', text: '没...没什么。' },
  ],
  interactions: [
    {
      id: 'to_hospital',
      label: '前往医院',
      icon: 'building',
      type: 'tap',
      onComplete: 'scene3_hospital_start',
    },
  ],
};

// ==================== 场景三：医院交班 ====================
const scene3HospitalStart: Scene = {
  id: 'scene3_hospital_start',
  title: '场景三：医院交班',
  time: '09:00',
  location: '市立第三医院 - 内科护士站',
  description: '消毒水气味弥漫。护士们忙碌地整理病历。护士长张敏正在白板前准备交班。',
  imageKey: 'hospital',
  dialogues: [
    { speaker: 'nurse', text: '江医生早！你今天脸色不太好，昨晚没睡好吗？', emotion: 'worried' },
  ],
  interactions: [
    {
      id: 'respond_feel',
      label: '回应',
      icon: 'message-circle',
      type: 'choice',
      choices: [
        {
          id: 'maybe',
          label: '"可能吧"',
          next: 'scene3_shift_change',
        },
        {
          id: 'fine',
          label: '"有吗？我感觉还好"',
          next: 'scene3_shift_change',
        },
      ],
    },
  ],
};

const scene3ShiftChange: Scene = {
  id: 'scene3_shift_change',
  title: '护士长交班',
  time: '09:05',
  location: '市立第三医院 - 交班室',
  description: '张敏护士长开始交班，神情严肃。',
  imageKey: 'hospital',
  dialogues: [
    { speaker: 'nurse', text: '大家注意，最近怪事真多。', emotion: 'worried' },
    { speaker: 'nurse', text: '3床的王大爷昨天体温突然升到45度，但人完全清醒，今天早上又正常了，36.8度。' },
    { speaker: 'nurse', text: '还有5床的病人，昨晚说看到两个自己站在病房门口...' },
    { speaker: 'nurse', text: '大家多留心，有情况及时汇报。' },
  ],
  effects: [
    { type: 'gray_haze', duration: 1000, intensity: 0.3 },
  ],
  interactions: [
    {
      id: 'ward_round',
      label: '开始查房',
      icon: 'clipboard-list',
      type: 'tap',
      onComplete: 'scene3_patient_check',
    },
  ],
};

const scene3PatientCheck: Scene = {
  id: 'scene3_patient_check',
  title: '查房',
  time: '09:15',
  location: '市立第三医院 - 3床病房',
  description: '你来到3床王大爷的病房。老人躺在床上，看起来精神还不错。',
  imageKey: 'hospital',
  dialogues: [
    { speaker: 'patient', text: '医生啊，我没事，就是有点热。' },
  ],
  effects: [
    { type: 'shake', duration: 200, intensity: 0.3 },
  ],
  interactions: [
    {
      id: 'touch_forehead',
      label: '摸额头',
      icon: 'hand',
      type: 'tap',
      onComplete: 'scene3_temperature_check',
    },
  ],
};

const scene3TemperatureCheck: Scene = {
  id: 'scene3_temperature_check',
  title: '体温检查',
  time: '09:18',
  location: '市立第三医院 - 3床病房',
  description: '你伸手摸向王大爷的额头——触感滚烫，至少40度以上。但体温计显示...',
  imageKey: 'hospital',
  dialogues: [
    { speaker: 'narration', text: '体温计显示：36.5°C。' },
    { speaker: 'narration', text: '你再摸一次——温度正常了。' },
  ],
  effects: [
    { type: 'glitch', duration: 300, intensity: 0.5 },
  ],
  interactions: [
    {
      id: 'corridor_encounter',
      label: '去走廊透透气',
      icon: 'arrow-right',
      type: 'tap',
      onComplete: 'scene3_guard_talk',
    },
  ],
};

const scene3GuardTalk: Scene = {
  id: 'scene3_guard_talk',
  title: '走廊偶遇',
  time: '09:30',
  location: '市立第三医院 - 走廊',
  description: '保安张建国在走廊抽烟。看到你过来，他掐灭了烟。',
  imageKey: 'hospital',
  dialogues: [
    { speaker: 'guard', text: '小江啊，你有没有觉得...今天的天，颜色不对？' },
    { speaker: 'narration', text: '你抬头看窗外：天空呈现一种不正常的灰蓝色，像是蒙了一层滤镜。' },
  ],
  effects: [
    { type: 'gray_haze', duration: 2000, intensity: 0.5 },
  ],
  interactions: [
    {
      id: 'to_emergency',
      label: '前往急诊室',
      icon: 'alert-triangle',
      type: 'tap',
      onComplete: 'scene4_emergency_start',
    },
  ],
};

// ==================== 场景四：急诊室 ====================
const scene4EmergencyStart: Scene = {
  id: 'scene4_emergency_start',
  title: '场景四：第一例"熵增病"',
  time: '10:30',
  location: '市立第三医院 - 急诊抢救室',
  description: '急诊推床快速推进。担架上躺着一个约40岁的中年男人，外表完全正常，没有外伤，但眼神涣散，站不住。',
  imageKey: 'emergency',
  dialogues: [
    { speaker: 'narration', text: '生命体征监测：血压120/80，心率72次/分，体温36.7°C。全部正常。' },
    { speaker: 'narration', text: 'CT扫描：无异常。血常规：全部指标正常。' },
  ],
  interactions: [
    {
      id: 'examine_patient',
      label: '检查病人',
      icon: 'stethoscope',
      type: 'tap',
      onComplete: 'scene4_abnormal_trigger',
    },
  ],
};

const scene4AbnormalTrigger: Scene = {
  id: 'scene4_abnormal_trigger',
  title: '时空异常触发',
  time: '10:32',
  location: '市立第三医院 - 急诊抢救室',
  description: '病人突然激动，手指天花板——',
  imageKey: 'emergency',
  dialogues: [
    { speaker: 'patient', text: '钟！有两个钟！叠在一起！' },
    { speaker: 'narration', text: '你抬头：天花板只有一个电子钟。' },
    { speaker: 'narration', text: '然后——你也看到了。' },
  ],
  effects: [
    { type: 'double_vision', duration: 1000, intensity: 1 },
  ],
  interactions: [
    {
      id: 'patient_grab',
      label: '继续',
      icon: 'arrow-right',
      type: 'tap',
      onComplete: 'scene4_key_dialogue',
    },
  ],
};

const scene4KeyDialogue: Scene = {
  id: 'scene4_key_dialogue',
  title: '关键对话',
  time: '10:33',
  location: '市立第三医院 - 急诊抢救室',
  description: '病人突然抓住你的手腕，力气大得惊人——',
  imageKey: 'emergency',
  dialogues: [
    { speaker: 'patient', text: '别吸我...求求你...别把我的...吸走...', emotion: 'worried' },
    { speaker: 'narration', text: '他说完眼睛一翻，昏迷过去。' },
    { speaker: 'narration', text: '你被抓住的地方，感到一阵刺骨的冰凉。' },
  ],
  effects: [
    { type: 'energy_flow', duration: 2000, intensity: 1 },
  ],
  interactions: [
    {
      id: 'feel_weak',
      label: '感受变化',
      icon: 'zap',
      type: 'tap',
      onComplete: 'scene4_state_change',
    },
  ],
};

const scene4StateChange: Scene = {
  id: 'scene4_state_change',
  title: '状态变化',
  time: '10:35',
  location: '市立第三医院 - 急诊抢救室',
  description: '手腕上留下五个清晰的指印，泛着青紫色。你感到一阵虚弱，但很快恢复。',
  imageKey: 'emergency',
  dialogues: [
    { speaker: 'system', text: '未知能量 +1' },
    { speaker: 'narration', text: '然后字迹逐渐淡去。' },
  ],
  effects: [
    { type: 'glitch', duration: 500, intensity: 0.5 },
  ],
  interactions: [
    {
      id: 'to_cafeteria',
      label: '去食堂休息',
      icon: 'coffee',
      type: 'tap',
      onComplete: 'scene5_cafeteria_start',
    },
  ],
};

// ==================== 场景五：食堂 ====================
const scene5CafeteriaStart: Scene = {
  id: 'scene5_cafeteria_start',
  title: '场景五：午休',
  time: '12:00',
  location: '市立第三医院 - 职工食堂',
  description: '食堂里三三两两的职工在吃饭。墙上的电视在播放午间新闻。窗外，天空依然呈现那种不正常的灰蓝色。',
  imageKey: 'cafeteria',
  dialogues: [
    { speaker: 'narration', text: '【午间新闻】' },
    { speaker: 'system', text: '近期全国多地出现指南针失灵、通讯设备异常等现象，专家称与太阳活动无关，原因正在调查中...' },
  ],
  effects: [
    { type: 'gray_haze', duration: 1000, intensity: 0.3 },
  ],
  interactions: [
    {
      id: 'sit_down',
      label: '找个位置坐下',
      icon: 'utensils',
      type: 'tap',
      onComplete: 'scene5_lunch',
    },
  ],
};

const scene5Lunch: Scene = {
  id: 'scene5_lunch',
  title: '午餐时分',
  time: '12:15',
  location: '市立第三医院 - 职工食堂',
  description: '你端着餐盘坐下，机械地吃着饭。脑海里不断回放着今天发生的一切。',
  imageKey: 'cafeteria',
  dialogues: [
    { speaker: 'narration', text: '热水结冰...镜子延迟...手机乱码...时间静止...' },
    { speaker: 'narration', text: '猫悬空...天空变色...双钟重叠...' },
    { speaker: 'narration', text: '还有那个病人说的..."别把我吸走"...' },
    { speaker: 'narration', text: '这一切...意味着什么？' },
  ],
  interactions: [
    {
      id: 'think_deeply',
      label: '陷入沉思',
      icon: 'brain',
      type: 'tap',
      onComplete: 'scene5_thought',
    },
  ],
};

const scene5Thought: Scene = {
  id: 'scene5_thought',
  title: '内心独白',
  time: '12:30',
  location: '市立第三医院 - 职工食堂',
  description: '你的目光穿过窗户，望向那片灰蓝色的天空。',
  imageKey: 'cafeteria',
  dialogues: [
    { speaker: 'player', text: '世界...正在崩塌吗？', emotion: 'confused' },
    { speaker: 'player', text: '还是只有我...能看到这些异常？', emotion: 'worried' },
    { speaker: 'narration', text: '就在这时——' },
    { speaker: 'narration', text: '食堂的灯突然闪烁了一下。' },
    { speaker: 'narration', text: '你感到一阵熟悉的眩晕——' },
    { speaker: 'narration', text: '【未完待续...】' },
  ],
  effects: [
    { type: 'scanline', duration: 300, intensity: 0.5 },
  ],
  interactions: [
    {
      id: 'continue_story',
      label: '继续',
      icon: 'play',
      type: 'tap',
      onComplete: 'prologue_end',
    },
  ],
};

// ==================== 导出所有场景 ====================
export const scenes: Scene[] = [
  scene1Wakeup,
  scene1Kitchen,
  scene1WaterPoured,
  scene1Confused,
  scene2StreetStart,
  scene2RandomEvent1,
  scene2TrafficLight,
  scene2CatEvent,
  scene2CatReaction,
  scene3HospitalStart,
  scene3ShiftChange,
  scene3PatientCheck,
  scene3TemperatureCheck,
  scene3GuardTalk,
  scene4EmergencyStart,
  scene4AbnormalTrigger,
  scene4KeyDialogue,
  scene4StateChange,
  scene5CafeteriaStart,
  scene5Lunch,
  scene5Thought,
];

// 根据ID获取场景
export const getSceneById = (id: string): Scene | undefined => {
  return scenes.find((scene) => scene.id === id);
};

// 获取第一个场景
export const getFirstScene = (): Scene => {
  return scene1Wakeup;
};

// 获取下一个场景ID
export const getNextSceneId = (currentId: string): string | undefined => {
  const currentIndex = scenes.findIndex((scene) => scene.id === currentId);
  if (currentIndex >= 0 && currentIndex < scenes.length - 1) {
    return scenes[currentIndex + 1].id;
  }
  return undefined;
};

// 判断是否为章节结束
export const isPrologueEnd = (sceneId: string): boolean => {
  return sceneId === 'prologue_end';
};
