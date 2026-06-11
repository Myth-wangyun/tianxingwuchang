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
  speaker: 'player' | 'narration' | 'system' | 'nurse' | 'doctor' | 'patient' | 'guard' | 'stranger' | 'linxiaoxiao' | 'zhangjianguo' | 'chenguohua';
  text: string;
  emotion?: 'normal' | 'worried' | 'surprised' | 'confused' | 'gentle' | 'serious' | 'mysterious';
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
}

export interface Choice {
  id: string;
  label: string;
  icon?: string;
  next: string;
  resultDialogue?: Dialogue[];
}

export interface VisualEffect {
  type: 'frost' | 'glitch' | 'shake' | 'scanline' | 'double_vision' | 'freeze_frame' | 'gray_haze' | 'energy_flow' | 'lights_flicker' | 'clock_reverse' | 'time_freeze' | 'sky_glitch' | 'echo_repeat';
  target?: string;
  duration?: number;
  intensity?: number;
}

// ==================== TOS 背景图 URL ====================
export const SCENE_IMAGE_URLS: Record<string, string> = {
  // 序章7场景（新生成，已验证200 OK）
  scene1_oncall: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_4dff71d0-93ad-4522-93d0-8a8fe5e1c756.jpeg?sign=1812729077-cd2e35fd7c-0-39439967c9d01c0be39f6033559f54bff68c6486be0e9af9f339eed94e09bbf1',
  scene2_corridor: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_e3e3220b-6709-4e6a-bdce-2ad8098f17fb.jpeg?sign=1812729098-9936f8d1a4-0-9f24b813b6a5a10c194cc7723770ea4d7bfd4354f2ad8cce2d104129235f42bb',
  scene3_emergency: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_1fcfc834-17cb-43ef-8795-0dbe9f6640c8.jpeg?sign=1812729134-0c7a944d48-0-6c9f4408f04bf6766094736cf42e0effb8b9d092eea0e5cbbab6dd723d51b7c7',
  scene4_floor3: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_22cf0fee-79dd-4b38-b969-a65d976dd031.jpeg?sign=1812729165-0bfab2f33a-0-34fe209a2e7353b76ce7d1466dac84bffc0538dea2599358d79aa7b2133fd815',
  scene5_nursestation: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_8f7b4194-cab0-48af-9d3e-bc7e6927c576.jpeg?sign=1812729193-8c5b879d65-0-1ca58ec98ec27df2b427fbfa933c6d7d956b2ef384453a6aa976bfffe6bec3b8',
  scene6_rooftop: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_83a49cac-5677-41f1-9543-75e4577c9994.jpeg?sign=1812729368-818e39d0d1-0-3a54cd96253f57ede4dba29112346bac54e1b627062e73103016c7a63f9a1446',
  scene7_oncall_night: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_b18b7db9-e6c6-4ddb-947f-fe429af10900.jpeg?sign=1812729303-6cf136bff1-0-37e0b3ed0f73dfca12c8f22f74593af8d3b3283d967c3d17b1074e1800e42bae',
}

// ==================== 场景定义 ====================

// Scene 1: 值班室·凌晨 05:30
const scene1_oncall: Scene = {
  id: 'scene1_oncall',
  title: '值班室·凌晨',
  time: '05:30',
  location: '市第三人民医院 · 值班室',
  description: '狭小的值班室，一张铁架床和一张旧书桌。桌角的台灯亮着昏黄的光，墙上挂着泛黄的值班表。窗外还是一片漆黑。',
  imageKey: 'scene1_oncall',
  dialogues: [
    { speaker: 'narration', text: '凌晨五点半。值班室的灯还亮着。' },
    { speaker: 'narration', text: '桌上一杯泡了三个小时的茶，已经凉透了。手机屏幕亮着——凌晨 05:29。' },
    { speaker: 'player', text: '（揉了揉太阳穴）又熬了一夜。' },
    { speaker: 'narration', text: '你的目光落在桌上那本泛黄的相册上。那是上周回老家时，母亲硬塞给你的。' },
    { speaker: 'narration', text: '你翻开相册。一张老照片——你还很小，父亲还健在。三个人站在老房子门口，笑得很开心。' },
  ],
  interactions: [
    {
      id: 'look_photo',
      label: '细看照片',
      description: '凑近看那张老照片',
      type: 'tap',
      resultDialogue: [
        { speaker: 'narration', text: '照片上的一切都很正常。阳光很好，母亲的笑脸很温暖。' },
        { speaker: 'narration', text: '你盯着看了很久。父亲的样子已经有些模糊了——不是因为照片，是因为记忆。' },
        { speaker: 'player', text: '……' },
      ],
      onComplete: 'scene1_put_photo'
    },
  ],
  effects: [
    { type: 'gray_haze', duration: 3000, intensity: 0.3 }
  ],
}

const scene1_put_photo: Scene = {
  id: 'scene1_put_photo',
  title: '值班室·凌晨',
  time: '05:31',
  location: '市第三人民医院 · 值班室',
  description: '你放下照片，揉了揉眼睛。窗外传来早班清洁工的扫地声。',
  imageKey: 'scene1_oncall',
  dialogues: [
    { speaker: 'narration', text: '你合上相册，准备起身去洗把脸。' },
    { speaker: 'narration', text: '就在这时候——你余光扫到一个东西。' },
    { speaker: 'narration', text: '照片里，你的脸上，有什么东西在动。' },
    { speaker: 'player', text: '？！' },
    { speaker: 'narration', text: '你猛地低头看向照片——一切正常。没有动静。' },
    { speaker: 'narration', text: '你的手在发抖。' },
  ],
  interactions: [
    {
      id: 'look_photo_again',
      label: '再看一次照片',
      type: 'tap',
      resultDialogue: [
        { speaker: 'narration', text: '你再次拿起相册。这一次，你看得更仔细。' },
        { speaker: 'narration', text: '突然，照片里的你——眨了一下眼。' },
        { speaker: 'narration', text: '就那么一瞬间。你觉得瞳孔地震了。' },
        { speaker: 'player', text: '（把相册甩到桌上）' },
        { speaker: 'narration', text: '相册落地，散开。你喘着粗气，盯着地上的照片。' },
        { speaker: 'narration', text: '一切正常。好像刚才的一切都是幻觉。' },
      ],
      onComplete: 'scene2_corridor'
    },
    {
      id: 'ignore_photo',
      label: '算了，可能是太累了',
      description: '把它归结为疲劳产生的幻觉',
      type: 'tap',
      resultDialogue: [
        { speaker: 'player', text: '……应该是太累了。' },
        { speaker: 'narration', text: '你揉了揉眼睛，把相册推到一边。' },
        { speaker: 'narration', text: '但心跳还是很快。' },
      ],
      onComplete: 'scene2_corridor'
    },
  ],
  effects: [
    { type: 'glitch', duration: 1500, intensity: 0.4 },
    { type: 'freeze_frame', duration: 800, intensity: 0.3 }
  ],
}

// Scene 2: 医院走廊 06:15
const scene2_corridor: Scene = {
  id: 'scene2_corridor',
  title: '医院走廊',
  time: '06:15',
  location: '住院部 · 三楼走廊',
  description: '清晨的走廊空荡荡的，荧光灯发出低沉的嗡嗡声。远处传来扫地的声音。',
  imageKey: 'scene2_corridor',
  dialogues: [
    { speaker: 'narration', text: '你走出值班室，走廊里的荧光灯让你眯了眯眼。' },
    { speaker: 'narration', text: '远处传来脚步声。一个人影从拐角出现。' },
    { speaker: 'narration', text: '是个年轻护士，手里拿着病历夹，看到你微微一愣。' },
    { speaker: 'linxiaoxiao', text: '王医生？你这么早就起来了？' },
    { speaker: 'player', text: '嗯，没睡着。你呢？' },
    { speaker: 'linxiaoxiao', text: '我值班，刚去查了个房。昨晚急诊收了个病人，情况有点……奇怪。' },
    { speaker: 'linxiaoxiao', text: '对了，你吃早饭了吗？食堂还没开，我包里有饼干。' },
  ],
  interactions: [
    {
      id: 'talk_linxiaoxiao',
      label: '和林小晓聊聊',
      description: '问问她昨晚什么情况',
      type: 'choice',
      choices: [
        {
          id: 'ask_patient',
          label: '问那个急诊病人的情况',
          next: 'scene2_talk_detail',
          resultDialogue: [
            { speaker: 'linxiaoxiao', text: '昨晚送来的那个，三十多岁，突然心脏骤停——不是普通的心梗。' },
            { speaker: 'linxiaoxiao', text: '心率一度降到二十几，仪器都报警了，她自己又突然恢复了。' },
            { speaker: 'linxiaoxiao', text: '查了两次心电图，都正常。但她就是说自己感觉"活不了多久了"。' },
            { speaker: 'player', text: '……心理问题？' },
            { speaker: 'linxiaoxiao', text: '不像。她说的时候很平静，不像焦虑发作。倒像是在陈述一个她"知道"的事实。' },
          ]
        },
        {
          id: 'ask_rest',
          label: '说你也去巡查',
          next: 'scene3_emergency',
          resultDialogue: [
            { speaker: 'player', text: '我待会儿去看看。你先忙吧。' },
            { speaker: 'linxiaoxiao', text: '好。对了，张主任今天来得早，好像在一楼。' },
            { speaker: 'player', text: '张主任？他不是今天休息吗？' },
            { speaker: 'linxiaoxiao', text: '那我就不清楚了。' },
          ]
        },
      ]
    },
  ],
  effects: [
    { type: 'scanline', duration: 2000, intensity: 0.2 },
  ],
}

const scene2_talk_detail: Scene = {
  id: 'scene2_talk_detail',
  title: '医院走廊·细节',
  time: '06:18',
  location: '住院部 · 三楼走廊',
  description: '林小晓压低声音，似乎不想让别人听见。',
  imageKey: 'scene2_corridor',
  dialogues: [
    { speaker: 'linxiaoxiao', text: '还有一件事，不知道是不是我想多了。' },
    { speaker: 'linxiaoxiao', text: '那个病人被送进来的时候，据说心电图机上的时间显示跟实际时间对不上。' },
    { speaker: 'linxiaoxiao', text: '慢了大概……三秒。' },
    { speaker: 'player', text: '机器出故障了吧。' },
    { speaker: 'linxiaoxiao', text: '嗯，可能吧。但维修的来看过，说机器没问题。' },
    { speaker: 'narration', text: '她说这话的时候，走廊尽头的灯突然闪了一下。' },
    { speaker: 'player', text: '……' },
  ],
  interactions: [
    {
      id: 'go_emergency',
      label: '去急诊室看看',
      type: 'tap',
      onComplete: 'scene3_emergency'
    },
  ],
  effects: [
    { type: 'lights_flicker', duration: 500, intensity: 0.3 }
  ],
}

// Scene 3: 急诊室 06:45
const scene3_emergency: Scene = {
  id: 'scene3_emergency',
  title: '急诊室',
  time: '06:45',
  location: '急诊科 · 抢救室',
  description: '抢救室的门半掩着。监护仪的滴滴声有节奏地响着。床上躺着一个中年女性，面容平静地——不像有病。',
  imageKey: 'scene3_emergency',
  dialogues: [
    { speaker: 'narration', text: '你推门走进急诊室。值班医生正在写记录。' },
    { speaker: 'doctor', text: '王医生？你怎么来了？' },
    { speaker: 'player', text: '听说昨晚收了个病人，来看看。' },
    { speaker: 'doctor', text: '哦……这个人，我跟你说，真的很奇怪。' },
    { speaker: 'doctor', text: '生命体征一切正常。但她说她"没有未来了"。不是抑郁症的那种说法。' },
    { speaker: 'doctor', text: '她说——"我看不到明天"。' },
    { speaker: 'narration', text: '你走向病床。病人睁着眼睛，看着天花板。' },
    { speaker: 'narration', text: '她转过头看向你。她笑了。那种笑容让你后背发凉。' },
  ],
  interactions: [
    {
      id: 'examine_patient',
      label: '检查病人',
      description: '做个基础检查',
      type: 'tap',
      resultDialogue: [
        { speaker: 'narration', text: '你拿起听诊器，俯身去听她的心跳。' },
        { speaker: 'narration', text: '砰。砰。砰。' },
        { speaker: 'narration', text: '正常。' },
        { speaker: 'narration', text: '但下一秒——你听到了第二个心跳。' },
        { speaker: 'narration', text: '两个心率，一前一后，像回声一样交错。' },
        { speaker: 'player', text: '（僵住了）' },
      ],
      onComplete: 'scene3_double_heart'
    },
  ],
  effects: [
    { type: 'shake', duration: 200, intensity: 0.5 },
    { type: 'double_vision', duration: 3000, intensity: 0.6 }
  ],
}

const scene3_double_heart: Scene = {
  id: 'scene3_double_heart',
  title: '急诊室·异响',
  time: '06:47',
  location: '急诊科 · 抢救室',
  description: '你的手还举着听诊器，悬在半空中。病人还在笑。',
  imageKey: 'scene3_emergency',
  dialogues: [
    { speaker: 'narration', text: '你猛地直起身，把听诊器摘了下来。' },
    { speaker: 'doctor', text: '怎么了？' },
    { speaker: 'player', text: '……没什么。' },
    { speaker: 'narration', text: '病人还在看着你。她开口了。' },
    { speaker: 'patient', text: '你听见了吧。' },
    { speaker: 'player', text: '……听见什么？' },
    { speaker: 'patient', text: '那个错了的心跳。' },
    { speaker: 'narration', text: '你的心脏猛地一跳。' },
  ],
  interactions: [
    {
      id: 'react_frightened',
      label: '追问她',
      type: 'tap',
      resultDialogue: [
        { speaker: 'player', text: '你……什么意思？' },
        { speaker: 'patient', text: '我快要消失了。这个身体里的"我"，快要没了。' },
        { speaker: 'patient', text: '但我能感觉到——你能感觉到，对不对？你跟我一样。' },
        { speaker: 'narration', text: '值班医生疑惑地看着你。' },
        { speaker: 'doctor', text: '王医生？你没事吧？' },
        { speaker: 'player', text: '……没事。我先出去了。' },
      ],
      onComplete: 'scene4_floor3'
    },
  ],
  effects: [
    { type: 'echo_repeat', duration: 2000, intensity: 0.5 },
    { type: 'shake', duration: 1000, intensity: 0.3 },
  ],
}

// Scene 4: 三楼走廊·午后 14:00
const scene4_floor3: Scene = {
  id: 'scene4_floor3',
  title: '三楼走廊·午后',
  time: '14:00',
  location: '住院部 · 三楼走廊',
  description: '午后的走廊比早上安静。窗户透进来的光有些刺眼。你站在走廊中间，脑子里还在想着刚才的事。',
  imageKey: 'scene4_floor3',
  dialogues: [
    { speaker: 'narration', text: '你站在走廊中间，脑子里还在想着刚才的事。' },
    { speaker: 'narration', text: '"那个错了的心跳。"那句话一直在你脑海里回响。' },
    { speaker: 'narration', text: '突然，走廊尽头的灯开始闪烁。不是普通的电压不稳——是有节奏的。' },
    { speaker: 'narration', text: '像……摩斯电码。' },
    { speaker: 'player', text: '（什么鬼……）' },
    { speaker: 'narration', text: '你往前走了一步。灯灭了。' },
    { speaker: 'narration', text: '整条走廊都暗了。' },
  ],
  interactions: [
    {
      id: 'approach_light',
      label: '往前走',
      description: '探索走廊尽头的异常',
      type: 'tap',
      resultDialogue: [
        { speaker: 'narration', text: '你往前走。脚步声在空旷的走廊里回荡。' },
        { speaker: 'narration', text: '然后，你看到了——走廊尽头的应急灯下，有一个……东西。' },
        { speaker: 'narration', text: '一团微弱的光。像萤火虫一样大小，悬在半空中，缓缓旋转。' },
        { speaker: 'narration', text: '它的颜色不是普通的光——是蓝色的。蓝得发白。' },
        { speaker: 'narration', text: '你屏住呼吸，慢慢靠近。那团光似乎感应到了你，微微颤动了一下。' },
        { speaker: 'player', text: '……' },
        { speaker: 'narration', text: '你伸出手。光点轻轻落在了你的指尖上。' },
        { speaker: 'narration', text: '一种从未有过的感觉从指尖传遍全身——像微小的电流，像冰水，又像什么都不是。' },
        { speaker: 'narration', text: '你脑子里"嗡"的一声。' },
      ],
      onComplete: 'scene4_ability'
    },
  ],
  effects: [
    { type: 'lights_flicker', duration: 3000, intensity: 0.6 },
    { type: 'energy_flow', duration: 4000, intensity: 0.7 },
  ],
}

const scene4_ability: Scene = {
  id: 'scene4_ability',
  title: '三楼走廊·觉醒',
  time: '14:03',
  location: '住院部 · 三楼走廊',
  description: '那团光已经融入了你的指尖。你能感觉到它在你的血管里流动。',
  imageKey: 'scene4_floor3',
  dialogues: [
    { speaker: 'system', text: '✦ 系统：检测到异常能量融合。' },
    { speaker: 'system', text: '✦ 能力名称：【熵增感知 Lv.1】——可感知周围的异常熵值波动。' },
    { speaker: 'system', text: '✦ 警告：该能力尚未稳定。请谨慎使用。' },
    { speaker: 'narration', text: '走廊的灯重新亮了起来。一切恢复正常。' },
    { speaker: 'narration', text: '但你知道——一切都不一样了。' },
  ],
  interactions: [
    {
      id: 'check_ability',
      label: '查看系统面板',
      type: 'tap',
      resultDialogue: [
        { speaker: 'system', text: '✦ 当前状态：负熵值 0/100' },
        { speaker: 'system', text: '✦ 已解锁能力：熵增感知 Lv.1' },
        { speaker: 'system', text: '✦ 提示：收集周围的光点可以增加负熵值。' },
        { speaker: 'player', text: '负熵……？' },
      ],
      onComplete: 'scene5_nursestation'
    },
  ],
  effects: [
    { type: 'energy_flow', duration: 2000, intensity: 0.8 },
    { type: 'glitch', duration: 1000, intensity: 0.3 },
  ],
}

// Scene 5: 护士站 15:00
const scene5_nursestation: Scene = {
  id: 'scene5_nursestation',
  title: '护士站',
  time: '15:00',
  location: '住院部 · 护士站',
  imageKey: 'scene5_nursestation',
  description: '回到护士站，走廊里的灯光似乎恢复了正常，刚才的一切仿佛是一场错觉。林小晓正在值班，欲言又止地看着你。',
  dialogues: [
    { speaker: 'narration', text: '你走到护士站。一切都很正常——打印机的声音，护士们聊天的声音，监护仪的滴答声。' },
    { speaker: 'linxiaoxiao', text: '王医生？你脸色好差。没事吧？' },
    { speaker: 'player', text: '没事……可能没睡好。' },
    { speaker: 'linxiaoxiao', text: '那你下午早点下班吧，我帮你盯着。' },
    { speaker: 'narration', text: '你点点头。然后——你的目光扫过她的头顶。' },
    { speaker: 'narration', text: '你看到了。她头顶上方，漂浮着什么东西。' },
    { speaker: 'narration', text: '不多，一点点微弱的、几乎看不见的光点，像细小的尘埃，在空气中缓缓飘动。' },
    { speaker: 'narration', text: '别人看不见。但你看见了。' },
  ],
  interactions: [
    {
      id: 'observe_light',
      label: '仔细观察那些光点',
      type: 'choice',
      choices: [
        {
          id: 'ask_linxiaoxiao',
          label: '问林小晓是否看到什么',
          next: 'scene5_ask',
          resultDialogue: [
            { speaker: 'player', text: '小晓，你有没有觉得……' },
            { speaker: 'linxiaoxiao', text: '嗯？' },
            { speaker: 'player', text: '……不，没事。' },
            { speaker: 'narration', text: '你没能问出口。她什么都看不到。' },
          ]
        },
        {
          id: 'stay_silent',
          label: '保持沉默',
          next: 'scene5_silent',
          resultDialogue: [
            { speaker: 'narration', text: '你没有说话。你只是看着她头顶的那些微弱光点。' },
            { speaker: 'narration', text: '它们似乎在随着她的呼吸轻轻波动。' },
          ]
        },
      ]
    },
  ],
  effects: [
    { type: 'energy_flow', duration: 3000, intensity: 0.3 },
  ],
}

const scene5_ask: Scene = {
  id: 'scene5_ask',
  title: '护士站·欲言又止',
  time: '15:02',
  location: '住院部 · 护士站',
  imageKey: 'scene5_nursestation',
  description: '回到护士站，走廊里的灯光似乎恢复了正常，刚才的一切仿佛是一场错觉。林小晓正在值班，欲言又止地看着你。',
  dialogues: [
    { speaker: 'linxiaoxiao', text: '王医生？你今天真的怪怪的。' },
    { speaker: 'player', text: '……可能是我多想了。你忙吧。' },
    { speaker: 'linxiaoxiao', text: '好吧。对了，张主任刚才来过，说找你有事。让你去天台找他。' },
    { speaker: 'narration', text: '天台？张建国……他平时不会去那种地方。' },
  ],
  interactions: [
    {
      id: 'go_rooftop',
      label: '去天台找张建国',
      type: 'tap',
      onComplete: 'scene6_rooftop'
    },
  ],
}

const scene5_silent: Scene = {
  id: 'scene5_silent',
  title: '护士站·沉默',
  time: '15:02',
  location: '住院部 · 护士站',
  imageKey: 'scene5_nursestation',
  description: '回到护士站，走廊里的灯光似乎恢复了正常，刚才的一切仿佛是一场错觉。林小晓正在值班，欲言又止地看着你。',
  dialogues: [
    { speaker: 'narration', text: '你什么也没说。' },
    { speaker: 'linxiaoxiao', text: '对了，张主任刚才来过，说找你有事。让你去天台找他。' },
    { speaker: 'player', text: '天台？' },
    { speaker: 'linxiaoxiao', text: '嗯。他说在老地方等你。你们约过天台？' },
    { speaker: 'player', text: '……没有。' },
  ],
  interactions: [
    {
      id: 'go_rooftop2',
      label: '去天台找张建国',
      type: 'tap',
      onComplete: 'scene6_rooftop'
    },
  ],
}

// Scene 6: 天台 17:30
const scene6_rooftop: Scene = {
  id: 'scene6_rooftop',
  title: '天台',
  time: '17:30',
  location: '住院部 · 天台',
  description: '天台上风很大，吹得白大褂猎猎作响。陈国华站在那里，望着远方灰蒙蒙的天际线。他转过身来的时候，我看到他的眼神——不只是医生，更像是发现了什么秘密的探索者。',
  imageKey: 'scene6_rooftop',
  dialogues: [
    { speaker: 'narration', text: '你推开天台的门。晚风很大。' },
    { speaker: 'narration', text: '张建国站在栏杆旁，背对着你。他抽着烟，烟被风扯散。' },
    { speaker: 'zhangjianguo', text: '你来了。' },
    { speaker: 'player', text: '……张主任，你找我？' },
    { speaker: 'zhangjianguo', text: '你看到了吧？今天。那些……不该看到的东西。' },
    { speaker: 'narration', text: '你的心跳漏了一拍。' },
    { speaker: 'player', text: '你……你怎么知道？' },
    { speaker: 'zhangjianguo', text: '因为我看到过。三十年前。' },
  ],
  interactions: [
    {
      id: 'ask_zhang',
      label: '追问张建国',
      type: 'choice',
      choices: [
        {
          id: 'ask_what',
          label: '"那是什么东西？"',
          next: 'scene6_explain',
          resultDialogue: [
            { speaker: 'zhangjianguo', text: '那是异常的能量。我叫它"熵"。' },
            { speaker: 'zhangjianguo', text: '整个世界正在变得越来越……混乱。不正常的混乱。' },
            { speaker: 'zhangjianguo', text: '而你，你能看到它。这意味着你是"适配者"。' },
          ]
        },
        {
          id: 'ask_why_me',
          label: '"为什么是我？"',
          next: 'scene6_explain',
          resultDialogue: [
            { speaker: 'zhangjianguo', text: '我不知道。没人知道。' },
            { speaker: 'zhangjianguo', text: '但你能看到——就说明你已经卷进来了。' },
          ]
        },
      ]
    },
  ],
  effects: [
    { type: 'energy_flow', duration: 2000, intensity: 0.4 },
  ],
}

const scene6_explain: Scene = {
  id: 'scene6_explain',
  title: '天台·真相',
  time: '17:35',
  location: '住院部 · 天台',
  imageKey: 'scene6_rooftop',
  description: '天台上风很大，吹得白大褂猎猎作响。陈国华站在那里，望着远方灰蒙蒙的天际线。他转过身来的时候，我看到他的眼神——不只是医生，更像是发现了什么秘密的探索者。',
  dialogues: [
    { speaker: 'zhangjianguo', text: '简单来说：这个世界上有一些异常点，正在释放混乱的能量。' },
    { speaker: 'zhangjianguo', text: '而你看到的那些光点——是"负熵"。是这些混乱中的……有序碎片。' },
    { speaker: 'zhangjianguo', text: '你能收集它们。用它们来对抗那些异常。' },
    { speaker: 'player', text: '我？我只是个普通医生。' },
    { speaker: 'zhangjianguo', text: '三十年前我也是个普通医生。但现在——整个医院，甚至整个城市，都需要你。' },
    { speaker: 'zhangjianguo', text: '你觉得我能找谁？' },
    { speaker: 'player', text: '……' },
    { speaker: 'zhangjianguo', text: '今晚回值班室，好好休息。明天……一切就开始了。' },
  ],
  interactions: [
    {
      id: 'accept_destiny',
      label: '接受',
      type: 'tap',
      onComplete: 'scene7_oncall_night'
    },
  ],
}

// Scene 7: 值班室·深夜 23:00
const scene7_oncall_night: Scene = {
  id: 'scene7_oncall_night',
  title: '值班室·深夜',
  time: '23:00',
  location: '市第三人民医院 · 值班室',
  description: '夜深了。窗外是城市的灯火。你坐在床边，回想着今天发生的一切。',
  imageKey: 'scene7_oncall_night',
  dialogues: [
    { speaker: 'narration', text: '你一个人坐在值班室里。窗外是城市的灯火。' },
    { speaker: 'narration', text: '你今天看到了不该看到的东西。听到了不该听到的话。' },
    { speaker: 'narration', text: '你的生活已经不一样了。' },
    { speaker: 'narration', text: '房间里很安静。然后——你感觉到了。' },
    { speaker: 'narration', text: '你抬起头。' },
    { speaker: 'narration', text: '窗台上，有一个微弱的蓝色光点。它轻轻浮动，像是在打招呼。' },
  ],
  interactions: [
    {
      id: 'absorb_first',
      label: '吸收第一颗异常光点',
      description: '伸出手，让光点融入你的身体',
      type: 'tap',
      resultDialogue: [
        { speaker: 'narration', text: '你伸出手。光点犹豫了一下，然后轻轻落在你的掌心。' },
        { speaker: 'narration', text: '它融入了你的皮肤。一股温暖的感觉从手掌蔓延到全身。' },
        { speaker: 'system', text: '✦ 负熵值 +5。' },
        { speaker: 'narration', text: '你看着自己的手。什么也没发生。' },
        { speaker: 'narration', text: '但你能感觉到——这个世界还有很多光点。它们在等你去收集。' },
      ],
      onComplete: 'prologue_complete'
    },
  ],
  effects: [
    { type: 'energy_flow', duration: 3000, intensity: 0.6 },
  ],
}

// ==================== 导出 ====================

export const prologueScenes: Scene[] = [
  scene1_oncall,
  scene1_put_photo,
  scene2_corridor,
  scene2_talk_detail,
  scene3_emergency,
  scene3_double_heart,
  scene4_floor3,
  scene4_ability,
  scene5_nursestation,
  scene5_ask,
  scene5_silent,
  scene6_rooftop,
  scene6_explain,
  scene7_oncall_night,
]

export const getSceneById = (id: string): Scene | undefined => {
  return prologueScenes.find(s => s.id === id)
}