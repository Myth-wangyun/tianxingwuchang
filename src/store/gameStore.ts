import { create } from 'zustand';

// ==================== 类型定义 ====================

// 资源类型
interface Resources {
  negentropy: number; // 负熵
  observationData: number; // 观测数据
  rationality: number; // 理性值
  abilityPoints: number; // 能力点
}

// 能力系统
interface Ability {
  id: number;
  name: string;
  description: string;
  level: number;
  maxLevel: number;
  unlocked: boolean;
  visualEffect: string; // 视觉表现
}

// 道具类型
interface Item {
  id: string;
  name: string;
  description: string;
  level: number;
  maxLevel: number;
  basePrice: number;
  currentPrice: number;
  effect: number; // 效果倍率
}

// 碎片类型
type FragmentType = 'memory' | 'lastWords' | 'world' | 'loop' | 'watcher';

interface Fragment {
  id: string;
  type: FragmentType;
  name: string;
  description: string;
  collected: boolean;
  chapter: string;
  location?: string; // 获取位置提示
}

// 区域稳定
interface Region {
  id: string;
  name: string;
  type: string; // 小型、中型、大型、危险
  chaosLevel: number; // 混乱度 0-100
  stabilityProgress: number; // 稳定进度 0-100
  requiredNegentropy: number;
  isStabilized: boolean;
  rewards: {
    negentropy: number;
    observationData: number;
    fragments?: string[];
    abilities?: number[];
  };
}

// NPC救援
interface NPC {
  id: string;
  name: string;
  role: string;
  status: 'normal' | 'collapsing' | 'rescued' | 'lost';
  collapseLevel: number; // 崩溃程度 0-100
  rescueProgress: number; // 救援进度 0-100
  rescueCost: number;
  lastWords?: string; // 救援后获得
  fragmentId?: string; // 对应的遗言碎片
  description: string;
}

// 异常点
interface Anomaly {
  id: string;
  name: string;
  type: string;
  location: string;
  investigated: boolean; // 是否已调查
  difficulty: number; // 调查难度 1-5
  requiredAbility?: number; // 需要的能力等级
  rewards: {
    observationData: number;
    fragments?: string[];
  };
  description: string;
}

// 随机事件
interface RandomEvent {
  id: string;
  name: string;
  description: string;
  triggerCondition: string;
  rewards: {
    negentropy?: number;
    observationData?: number;
    fragments?: string[];
  };
  isAvailable: boolean;
}

// 章节信息
interface Chapter {
  id: string;
  name: string;
  unlocked: boolean;
  completed: boolean;
  targetNegentropy: number;
  requiredFragments: number;
  currentFragments: number;
  regions: Region[];
  npcs: NPC[];
  anomalies: Anomaly[];
}

// 结局
interface Ending {
  id: string;
  name: string;
  description: string;
  condition: string;
  unlocked: boolean;
}

// 碎片组合
interface FragmentCombination {
  id: string;
  requiredFragments: string[];
  reward: {
    hiddenStory?: string;
    abilityUnlock?: number;
  };
  completed: boolean;
}

// 游戏状态
interface GameState {
  // 资源
  resources: Resources;

  // 能力系统
  abilities: Ability[];

  // 道具系统
  items: Record<string, Item>;

  // 碎片系统
  fragments: Fragment[];
  fragmentCombinations: FragmentCombination[];

  // 章节
  currentChapter: string;
  chapters: Record<string, Chapter>;

  // 区域稳定
  regions: Region[];

  // NPC救援
  npcs: NPC[];

  // 异常点
  anomalies: Anomaly[];

  // 随机事件
  randomEvents: RandomEvent[];

  // 结局
  endings: Ending[];

  // 点击收集
  clickCombo: number;
  lastClickTime: number;

  // 协同效果
  activeCombinations: string[]; // 已激活的道具组合

  // ==================== 动作 ====================

  // 点击收集
  clickCollect: () => { amount: number; isCrit: boolean; combo: number };

  // 能力系统
  upgradeAbility: (abilityId: number) => void;
  checkAbilityUnlock: (abilityId: number) => boolean;

  // 道具系统
  buyOrUpgradeItem: (itemId: string) => void;
  checkItemCombinations: () => void;

  // 区域稳定
  stabilizeRegion: (regionId: string) => void;
  updateRegionProgress: (regionId: string, progress: number) => void;

  // NPC救援
  rescueNPC: (npcId: string) => void;
  updateNPCRescueProgress: (npcId: string, progress: number) => void;

  // 异常点调查
  investigateAnomaly: (anomalyId: string) => void;

  // 随机事件
  triggerRandomEvent: () => RandomEvent | null;
  checkRandomEvents: () => void;

  // 碎片系统
  collectFragment: (fragmentId: string) => void;
  checkFragmentCombinations: () => void;

  // 章节进度
  updateChapterProgress: () => void;
  unlockChapter: (chapterId: string) => void;

  // 结局系统
  checkEndings: () => void;
  unlockEnding: (endingId: string) => void;

  // 开发者
  developerAddNegentropy: () => void;
  resetGame: () => void;
}

// ==================== 初始数据 ====================

// 能力初始数据
const initialAbilities: Ability[] = [
  {
    id: 1,
    name: '熵增感知',
    description: '能看到熵值',
    level: 0,
    maxLevel: 1,
    unlocked: false,
    visualEffect: '物体边缘发光',
  },
  {
    id: 2,
    name: '局部稳定',
    description: '可稳定崩溃NPC',
    level: 0,
    maxLevel: 1,
    unlocked: false,
    visualEffect: '稳定时能量波',
  },
  {
    id: 3,
    name: '时间感知',
    description: '可看到时间痕迹',
    level: 0,
    maxLevel: 1,
    unlocked: false,
    visualEffect: '物体有残影',
  },
  {
    id: 4,
    name: '真相之眼',
    description: '能看到世界故障',
    level: 0,
    maxLevel: 1,
    unlocked: false,
    visualEffect: '随机故障效果',
  },
  {
    id: 5,
    name: '调试者权限',
    description: '可选择结局',
    level: 0,
    maxLevel: 1,
    unlocked: false,
    visualEffect: '所有效果增强',
  },
];

// 道具初始数据
const initialItems: Record<string, Item> = {
  I01: {
    id: 'I01',
    name: '熵增探测器',
    description: '点击收集量提升',
    level: 0,
    maxLevel: 5,
    basePrice: 500,
    currentPrice: 500,
    effect: 1,
  },
  I02: {
    id: 'I02',
    name: '稳定场发生器',
    description: '自动收集负熵',
    level: 0,
    maxLevel: 5,
    basePrice: 2000,
    currentPrice: 2000,
    effect: 0,
  },
  I03: {
    id: 'I03',
    name: '暗能量捕获器',
    description: '暴击概率提升',
    level: 0,
    maxLevel: 5,
    basePrice: 10000,
    currentPrice: 10000,
    effect: 0.1,
  },
  I04: {
    id: 'I04',
    name: '真空隔离舱',
    description: '自动收集倍率',
    level: 0,
    maxLevel: 5,
    basePrice: 50000,
    currentPrice: 50000,
    effect: 1,
  },
  I05: {
    id: 'I05',
    name: '记忆提取器',
    description: '碎片发现率提升',
    level: 0,
    maxLevel: 5,
    basePrice: 100000,
    currentPrice: 100000,
    effect: 0,
  },
  I06: {
    id: 'I06',
    name: '调试终端',
    description: '解锁隐藏内容',
    level: 0,
    maxLevel: 3,
    basePrice: 1000000,
    currentPrice: 1000000,
    effect: 0,
  },
};

// 碎片初始数据
const initialFragments: Fragment[] = [
  // 序章碎片
  { id: 'M01', type: 'memory', name: '初次觉醒', description: '主角觉醒时的模糊记忆', collected: false, chapter: 'prologue' },
  { id: 'W01', type: 'world', name: '天空裂痕', description: '天空中的异常现象', collected: false, chapter: 'prologue' },
  // 第一章碎片
  { id: 'M02', type: 'memory', name: '熟悉的面孔', description: '某个熟悉但记不起的人', collected: false, chapter: 'chapter1' },
  { id: 'M03', type: 'memory', name: '破碎的誓言', description: '曾经许下的承诺', collected: false, chapter: 'chapter1' },
  { id: 'L01', type: 'lastWords', name: '护士小林的遗言', description: '被救援的护士的临终话语', collected: false, chapter: 'chapter1' },
  // 更多碎片...
];

// 碎片组合
const initialFragmentCombinations: FragmentCombination[] = [
  {
    id: 'FC01',
    requiredFragments: ['M01', 'M02', 'M03', 'M04'],
    reward: {
      hiddenStory: '前世记忆',
    },
    completed: false,
  },
  {
    id: 'FC02',
    requiredFragments: ['L01', 'L02', 'L03'],
    reward: {
      abilityUnlock: 2,
    },
    completed: false,
  },
];

// 区域初始数据（第一章）
const initialRegions: Region[] = [
  {
    id: 'R01',
    name: '医疗室',
    type: '小型',
    chaosLevel: 80,
    stabilityProgress: 0,
    requiredNegentropy: 50000,
    isStabilized: false,
    rewards: {
      negentropy: 150000,
      observationData: 500,
      fragments: ['W02'],
    },
  },
  {
    id: 'R02',
    name: '实验室',
    type: '中型',
    chaosLevel: 90,
    stabilityProgress: 0,
    requiredNegentropy: 200000,
    isStabilized: false,
    rewards: {
      negentropy: 300000,
      observationData: 800,
      abilities: [3],
    },
  },
];

// NPC初始数据（第一章）
const initialNPCs: NPC[] = [
  {
    id: 'N01',
    name: '护士小林',
    role: '医务人员',
    status: 'collapsing',
    collapseLevel: 70,
    rescueProgress: 0,
    rescueCost: 30000,
    fragmentId: 'L01',
    description: '穿着白衣的年轻护士，正在逐渐崩溃',
  },
  {
    id: 'N02',
    name: '保安老张',
    role: '安保人员',
    status: 'normal',
    collapseLevel: 30,
    rescueProgress: 0,
    rescueCost: 40000,
    fragmentId: 'L02',
    description: '年长的保安，看起来很困惑',
  },
];

// 异常点初始数据（第一章）
const initialAnomalies: Anomaly[] = [
  {
    id: 'A01',
    name: '悬浮的水杯',
    type: '重力异常',
    location: '走廊',
    investigated: false,
    difficulty: 2,
    requiredAbility: 3,
    rewards: {
      observationData: 100,
      fragments: ['W03'],
    },
    description: '一只水杯违反重力悬浮在空中',
  },
  {
    id: 'A02',
    name: '时间回溯的时钟',
    type: '时间异常',
    location: '会议室',
    investigated: false,
    difficulty: 3,
    requiredAbility: 3,
    rewards: {
      observationData: 150,
    },
    description: '时钟的指针在随机回跳',
  },
];

// 章章初始数据
const initialChapters: Record<string, Chapter> = {
  prologue: {
    id: 'prologue',
    name: '序章',
    unlocked: true,
    completed: false,
    targetNegentropy: 1000,
    requiredFragments: 0,
    currentFragments: 0,
    regions: [],
    npcs: [],
    anomalies: [],
  },
  chapter1: {
    id: 'chapter1',
    name: '第一章：崩塌的世界',
    unlocked: false,
    completed: false,
    targetNegentropy: 50000,
    requiredFragments: 2,
    currentFragments: 0,
    regions: initialRegions,
    npcs: initialNPCs,
    anomalies: initialAnomalies,
  },
  chapter2: {
    id: 'chapter2',
    name: '第二章：寻找真相',
    unlocked: false,
    completed: false,
    targetNegentropy: 5000000,
    requiredFragments: 5,
    currentFragments: 0,
    regions: [],
    npcs: [],
    anomalies: [],
  },
  chapter3: {
    id: 'chapter3',
    name: '第三章：觉醒者',
    unlocked: false,
    completed: false,
    targetNegentropy: 500000000,
    requiredFragments: 10,
    currentFragments: 0,
    regions: [],
    npcs: [],
    anomalies: [],
  },
  chapter4: {
    id: 'chapter4',
    name: '第四章：循环',
    unlocked: false,
    completed: false,
    targetNegentropy: 50000000000,
    requiredFragments: 15,
    currentFragments: 0,
    regions: [],
    npcs: [],
    anomalies: [],
  },
  finale: {
    id: 'finale',
    name: '终章',
    unlocked: false,
    completed: false,
    targetNegentropy: 100000000000,
    requiredFragments: 20,
    currentFragments: 0,
    regions: [],
    npcs: [],
    anomalies: [],
  },
};

// 结局初始数据
const initialEndings: Ending[] = [
  {
    id: 'E01',
    name: '结局A：崩溃',
    description: '理性值归零，你也崩塌了',
    condition: '理性值 ≤ 0',
    unlocked: false,
  },
  {
    id: 'E02',
    name: '结局B：接受',
    description: '接受了世界的命运',
    condition: '理性值 < 50 且 碎片 < 10',
    unlocked: false,
  },
  {
    id: 'E03',
    name: '结局C：逃逸',
    description: '逃离了这个崩溃的世界',
    condition: '理性值 ≥ 50',
    unlocked: false,
  },
  {
    id: 'E04',
    name: '真结局：拯救',
    description: '拯救了这个世界',
    condition: '理性值 ≥ 70 且 收集所有碎片',
    unlocked: false,
  },
];

// 随机事件初始数据
const initialRandomEvents: RandomEvent[] = [
  {
    id: 'RE01',
    name: '熵值爆发',
    description: '突然发现了一个高熵点！',
    triggerCondition: '随机',
    rewards: {
      negentropy: 10000,
    },
    isAvailable: false,
  },
  {
    id: 'RE02',
    name: '意外发现',
    description: '在废墟中发现了一个碎片！',
    triggerCondition: '随机',
    rewards: {
      fragments: ['M04'],
    },
    isAvailable: false,
  },
];

export const useGameStore = create<GameState>((set, get) => ({
  // 初始状态
  resources: {
    negentropy: 0,
    observationData: 0,
    rationality: 100,
    abilityPoints: 0,
  },
  abilities: initialAbilities,
  items: initialItems,
  fragments: initialFragments,
  fragmentCombinations: initialFragmentCombinations,
  currentChapter: 'prologue',
  chapters: initialChapters,
  regions: initialRegions,
  npcs: initialNPCs,
  anomalies: initialAnomalies,
  randomEvents: initialRandomEvents,
  endings: initialEndings,
  clickCombo: 0,
  lastClickTime: 0,
  activeCombinations: [],

  // ==================== 点击收集 ====================
  clickCollect: () => {
    const state = get();
    const now = Date.now();
    const timeDiff = now - state.lastClickTime;

    // 连击判断
    if (timeDiff < 2000) {
      set({ clickCombo: state.clickCombo + 1, lastClickTime: now });
    } else {
      set({ clickCombo: 1, lastClickTime: now });
    }

    // 基础收集量
    let baseCollect = 5;

    // 熵增探测器加成
    const detector = state.items.I01;
    const detectorBonus = detector.level > 0 ? Math.pow(2, detector.level - 1) : 1;

    // 连击加成
    const comboBonus = 1 + (state.clickCombo - 1) * 0.1;

    // 暴击机制
    const capture = state.items.I03;
    const critChance = capture.level * 0.1;
    const isCrit = Math.random() < critChance;
    const critMultiplier = 2 + capture.level;

    // 检查协同效果（I01 Lv.3 + I02 Lv.3：20%概率熵值爆发）
    const hasCombo1 = state.activeCombinations.includes('combo1');
    const isEntropyExplosion = hasCombo1 && Math.random() < 0.2;

    // 计算最终收集量
    let finalCollect = baseCollect * detectorBonus * comboBonus;
    if (isCrit) {
      finalCollect *= critMultiplier;
    }
    if (isEntropyExplosion) {
      finalCollect *= 3;
    }

    set((prevState) => ({
      resources: {
        ...prevState.resources,
        negentropy: Math.floor(prevState.resources.negentropy + finalCollect),
      },
    }));

    return {
      amount: Math.floor(finalCollect),
      isCrit: isCrit || isEntropyExplosion,
      combo: state.clickCombo,
      isEntropyExplosion,
    };
  },

  // ==================== 能力系统 ====================
  upgradeAbility: (abilityId: number) => {
    const state = get();
    const ability = state.abilities.find((a) => a.id === abilityId);

    if (!ability || ability.unlocked || ability.level >= ability.maxLevel) {
      return;
    }

    // 检查解锁条件
    const currentFragments = state.fragments.filter((f) => f.collected && f.chapter === state.currentChapter).length;

    const canUnlock = state.resources.negentropy >= 10000 && currentFragments >= ability.id - 1;

    if (canUnlock) {
      set((prevState) => ({
        abilities: prevState.abilities.map((a) =>
          a.id === abilityId
            ? { ...a, level: a.level + 1, unlocked: true }
            : a
        ),
        resources: {
          ...prevState.resources,
          negentropy: prevState.resources.negentropy - 10000,
        },
      }));

      // 检查道具协同
      get().checkItemCombinations();
    }
  },

  checkAbilityUnlock: (abilityId: number) => {
    const state = get();
    const ability = state.abilities.find((a) => a.id === abilityId);
    if (!ability) return false;

    // 能力解锁条件
    switch (abilityId) {
      case 1: // 熵增感知：序章结束自动解锁
        return state.currentChapter === 'chapter1';
      case 2: // 局部稳定：完成第一章某个区域
        return state.regions.some((r) => r.isStabilized);
      case 3: // 时间感知：完成第一章实验室区域
        const lab = state.regions.find((r) => r.id === 'R02');
        return lab?.isStabilized || false;
      case 4: // 真相之眼：第三章开始
        return state.currentChapter === 'chapter3';
      case 5: // 调试者权限：第四章结束
        return state.currentChapter === 'finale';
      default:
        return false;
    }
  },

  // ==================== 道具系统 ====================
  buyOrUpgradeItem: (itemId: string) => {
    const state = get();
    const item = state.items[itemId];

    if (!item || item.level >= item.maxLevel) {
      return;
    }

    if (state.resources.negentropy < item.currentPrice) {
      return;
    }

    const newItem = {
      ...item,
      level: item.level + 1,
      currentPrice: Math.floor(item.basePrice * Math.pow(1.5, item.level)),
      effect: item.level + 1,
    };

    set((prevState) => ({
      resources: {
        ...prevState.resources,
        negentropy: prevState.resources.negentropy - item.currentPrice,
      },
      items: {
        ...prevState.items,
        [itemId]: newItem,
      },
    }));

    // 检查道具协同
    get().checkItemCombinations();
  },

  checkItemCombinations: () => {
    const state = get();
    const combinations: string[] = [];

    // I01 Lv.3 + I02 Lv.3：熵值爆发
    if (state.items.I01.level >= 3 && state.items.I02.level >= 3) {
      combinations.push('combo1');
    }

    // I02 Lv.5 + I04 Lv.3：自动收集加速
    if (state.items.I02.level >= 5 && state.items.I04.level >= 3) {
      combinations.push('combo2');
    }

    // I03 Lv.3 + I01 Lv.4：暴击增强
    if (state.items.I03.level >= 3 && state.items.I01.level >= 4) {
      combinations.push('combo3');
    }

    set({ activeCombinations: combinations });
  },

  // ==================== 区域稳定 ====================
  stabilizeRegion: (regionId: string) => {
    const state = get();
    const region = state.regions.find((r) => r.id === regionId);

    if (!region || region.isStabilized) {
      return;
    }

    if (state.resources.negentropy < region.requiredNegentropy) {
      return;
    }

    // 消耗负熵，获得奖励
    set((prevState) => ({
      resources: {
        ...prevState.resources,
        negentropy: prevState.resources.negentropy - region.requiredNegentropy + region.rewards.negentropy,
        observationData: prevState.resources.observationData + region.rewards.observationData,
      },
      regions: prevState.regions.map((r) =>
        r.id === regionId
          ? { ...r, isStabilized: true, stabilityProgress: 100, chaosLevel: 0 }
          : r
      ),
    }));

    // 收集碎片奖励
    if (region.rewards.fragments) {
      region.rewards.fragments.forEach((fragmentId) => {
        get().collectFragment(fragmentId);
      });
    }

    // 解锁能力奖励
    if (region.rewards.abilities) {
      region.rewards.abilities.forEach((abilityId) => {
        get().upgradeAbility(abilityId);
      });
    }

    // 更新章节进度
    get().updateChapterProgress();
  },

  updateRegionProgress: (regionId: string, progress: number) => {
    set((prevState) => ({
      regions: prevState.regions.map((r) =>
        r.id === regionId ? { ...r, stabilityProgress: Math.min(100, progress) } : r
      ),
    }));
  },

  // ==================== NPC救援 ====================
  rescueNPC: (npcId: string) => {
    const state = get();
    const npc = state.npcs.find((n) => n.id === npcId);

    if (!npc || npc.status === 'rescued' || npc.status === 'lost') {
      return;
    }

    if (state.resources.negentropy < npc.rescueCost) {
      return;
    }

    // 救援NPC
    set((prevState) => ({
      resources: {
        ...prevState.resources,
        negentropy: prevState.resources.negentropy - npc.rescueCost,
      },
      npcs: prevState.npcs.map((n) =>
        n.id === npcId ? { ...n, status: 'rescued', rescueProgress: 100, collapseLevel: 0 } : n
      ),
    }));

    // 收集遗言碎片
    if (npc.fragmentId) {
      get().collectFragment(npc.fragmentId);
    }

    // 增加理性值
    set((prevState) => ({
      resources: {
        ...prevState.resources,
        rationality: Math.min(100, prevState.resources.rationality + 10),
      },
    }));

    // 更新章节进度
    get().updateChapterProgress();
  },

  updateNPCRescueProgress: (npcId: string, progress: number) => {
    set((prevState) => ({
      npcs: prevState.npcs.map((n) =>
        n.id === npcId ? { ...n, rescueProgress: Math.min(100, progress) } : n
      ),
    }));
  },

  // ==================== 异常点调查 ====================
  investigateAnomaly: (anomalyId: string) => {
    const state = get();
    const anomaly = state.anomalies.find((a) => a.id === anomalyId);

    if (!anomaly || anomaly.investigated) {
      return;
    }

    // 检查能力要求
    if (anomaly.requiredAbility) {
      const ability = state.abilities.find((a) => a.id === anomaly.requiredAbility);
      if (!ability || !ability.unlocked) {
        return;
      }
    }

    // 调查异常点
    set((prevState) => ({
      resources: {
        ...prevState.resources,
        observationData: prevState.resources.observationData + anomaly.rewards.observationData,
      },
      anomalies: prevState.anomalies.map((a) =>
        a.id === anomalyId ? { ...a, investigated: true } : a
      ),
    }));

    // 收集碎片奖励
    if (anomaly.rewards.fragments) {
      anomaly.rewards.fragments.forEach((fragmentId) => {
        get().collectFragment(fragmentId);
      });
    }

    // 增加理性值
    set((prevState) => ({
      resources: {
        ...prevState.resources,
        rationality: Math.min(100, prevState.resources.rationality + 5),
      },
    }));

    // 更新章节进度
    get().updateChapterProgress();
  },

  // ==================== 随机事件 ====================
  triggerRandomEvent: () => {
    const state = get();
    const availableEvent = state.randomEvents.find((e) => e.isAvailable);

    if (!availableEvent) {
      return null;
    }

    // 触发事件
    set((prevState) => ({
      resources: {
        ...prevState.resources,
        negentropy: prevState.resources.negentropy + (availableEvent.rewards.negentropy || 0),
        observationData: prevState.resources.observationData + (availableEvent.rewards.observationData || 0),
      },
      randomEvents: prevState.randomEvents.map((e) =>
        e.id === availableEvent.id ? { ...e, isAvailable: false } : e
      ),
    }));

    // 收集碎片奖励
    if (availableEvent.rewards.fragments) {
      availableEvent.rewards.fragments.forEach((fragmentId) => {
        get().collectFragment(fragmentId);
      });
    }

    return availableEvent;
  },

  checkRandomEvents: () => {
    // 随机激活事件（10%概率）
    const shouldActivate = Math.random() < 0.1;

    if (shouldActivate) {
      set((prevState) => ({
        randomEvents: prevState.randomEvents.map((e, index) =>
          index === 0 ? { ...e, isAvailable: true } : e
        ),
      }));
    }
  },

  // ==================== 碎片系统 ====================
  collectFragment: (fragmentId: string) => {
    set((prevState) => ({
      fragments: prevState.fragments.map((f) =>
        f.id === fragmentId ? { ...f, collected: true } : f
      ),
    }));

    // 增加理性值
    set((prevState) => ({
      resources: {
        ...prevState.resources,
        rationality: Math.min(100, prevState.resources.rationality + 5),
      },
    }));

    // 检查碎片组合
    get().checkFragmentCombinations();

    // 更新章节进度
    get().updateChapterProgress();

    // 检查结局
    get().checkEndings();
  },

  checkFragmentCombinations: () => {
    const state = get();
    const collectedFragments = state.fragments.filter((f) => f.collected).map((f) => f.id);

    set((prevState) => ({
      fragmentCombinations: prevState.fragmentCombinations.map((fc) => {
        const allCollected = fc.requiredFragments.every((fid) => collectedFragments.includes(fid));
        return { ...fc, completed: allCollected };
      }),
    }));
  },

  // ==================== 章节进度 ====================
  updateChapterProgress: () => {
    const state = get();
    const chapter = state.chapters[state.currentChapter];

    if (!chapter) {
      return;
    }

    // 计算当前章节收集的碎片数
    const currentFragments = state.fragments.filter((f) => f.collected && f.chapter === state.currentChapter).length;

    // 检查章节完成条件
    const completed =
      state.resources.negentropy >= chapter.targetNegentropy &&
      currentFragments >= chapter.requiredFragments;

    set((prevState) => ({
      chapters: {
        ...prevState.chapters,
        [state.currentChapter]: {
          ...chapter,
          currentFragments,
          completed,
        },
      },
    }));

    // 如果章节完成，解锁下一章
    if (completed && !chapter.completed) {
      get().unlockChapter(getNextChapter(state.currentChapter));
    }
  },

  unlockChapter: (chapterId: string) => {
    set((prevState) => ({
      chapters: {
        ...prevState.chapters,
        [chapterId]: {
          ...prevState.chapters[chapterId],
          unlocked: true,
        },
      },
      currentChapter: chapterId,
    }));
  },

  // ==================== 结局系统 ====================
  checkEndings: () => {
    const state = get();
    const { rationality } = state.resources;
    const totalFragments = state.fragments.filter((f) => f.collected).length;

    // 结局A：理性值归零
    if (rationality <= 0) {
      get().unlockEnding('E01');
    }

    // 结局B：理性值 < 50 且 碎片 < 10
    if (rationality < 50 && totalFragments < 10) {
      get().unlockEnding('E02');
    }

    // 结局C：理性值 ≥ 50
    if (rationality >= 50) {
      get().unlockEnding('E03');
    }

    // 真结局：理性值 ≥ 70 且 收集所有碎片
    if (rationality >= 70 && totalFragments >= 20) {
      get().unlockEnding('E04');
    }
  },

  unlockEnding: (endingId: string) => {
    set((prevState) => ({
      endings: prevState.endings.map((e) =>
        e.id === endingId ? { ...e, unlocked: true } : e
      ),
    }));
  },

  // ==================== 开发者 ====================
  developerAddNegentropy: () => {
    set((prevState) => ({
      resources: {
        ...prevState.resources,
        negentropy: prevState.resources.negentropy + 1000000,
        observationData: prevState.resources.observationData + 5000,
      },
    }));
  },

  resetGame: () => {
    set({
      resources: {
        negentropy: 0,
        observationData: 0,
        rationality: 100,
        abilityPoints: 0,
      },
      abilities: initialAbilities,
      items: initialItems,
      fragments: initialFragments,
      fragmentCombinations: initialFragmentCombinations,
      currentChapter: 'prologue',
      chapters: initialChapters,
      regions: initialRegions,
      npcs: initialNPCs,
      anomalies: initialAnomalies,
      randomEvents: initialRandomEvents,
      endings: initialEndings,
      clickCombo: 0,
      lastClickTime: 0,
      activeCombinations: [],
    });
  },
}));

// 辅助函数：获取下一章ID
function getNextChapter(currentChapter: string): string {
  const chapterOrder = ['prologue', 'chapter1', 'chapter2', 'chapter3', 'chapter4', 'finale'];
  const currentIndex = chapterOrder.indexOf(currentChapter);
  if (currentIndex >= 0 && currentIndex < chapterOrder.length - 1) {
    return chapterOrder[currentIndex + 1];
  }
  return currentChapter;
}
