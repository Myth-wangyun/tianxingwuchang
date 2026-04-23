import { create } from 'zustand';

// 资源类型
interface Resources {
  negentropy: number; // 负熵
  observationData: number; // 观测数据
  rationality: number; // 理性值
  abilityPoints: number; // 能力点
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
  chapter: string; // 所属章节
}

// 游戏状态
interface GameState {
  resources: Resources;
  items: Record<string, Item>;
  fragments: Fragment[];
  clickCombo: number; // 连击数
  lastClickTime: number; // 上次点击时间
  chapter: string; // 当前章节

  // 动作
  clickCollect: () => { amount: number; isCrit: boolean; combo: number };
  buyOrUpgradeItem: (itemId: string) => void;
  collectFragment: (fragmentId: string) => void;
  developerAddNegentropy: () => void; // 开发者模式：添加大量负熵
  resetGame: () => void;
}

// 道具初始数据
const initialItems: Record<string, Item> = {
  I01: {
    id: 'I01',
    name: '熵增探测器',
    description: '提升点击收集负熵的效率',
    level: 0,
    maxLevel: 5,
    basePrice: 500,
    currentPrice: 500,
    effect: 1,
  },
  I02: {
    id: 'I02',
    name: '稳定场发生器',
    description: '每秒自动收集负熵',
    level: 0,
    maxLevel: 5,
    basePrice: 2000,
    currentPrice: 2000,
    effect: 0,
  },
  I03: {
    id: 'I03',
    name: '暗能量捕获器',
    description: '提升暴击概率',
    level: 0,
    maxLevel: 5,
    basePrice: 10000,
    currentPrice: 10000,
    effect: 0.1,
  },
  I04: {
    id: 'I04',
    name: '真空隔离舱',
    description: '提升自动收集倍率',
    level: 0,
    maxLevel: 5,
    basePrice: 50000,
    currentPrice: 50000,
    effect: 1,
  },
  I05: {
    id: 'I05',
    name: '记忆提取器',
    description: '提升碎片发现率',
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

export const useGameStore = create<GameState>((set, get) => ({
  resources: {
    negentropy: 0,
    observationData: 0,
    rationality: 100,
    abilityPoints: 0,
  },
  items: initialItems,
  fragments: initialFragments,
  clickCombo: 0,
  lastClickTime: 0,
  chapter: 'prologue',

  clickCollect: () => {
    const state = get();
    const now = Date.now();
    const timeDiff = now - state.lastClickTime;

    // 连击判断：2秒内连续点击算连击
    if (timeDiff < 2000) {
      set({ clickCombo: state.clickCombo + 1, lastClickTime: now });
    } else {
      set({ clickCombo: 1, lastClickTime: now });
    }

    // 基础收集量（序章初始）
    let baseCollect = 5;

    // 熵增探测器加成
    const detector = state.items.I01;
    const detectorBonus = detector.level > 0 ? Math.pow(2, detector.level - 1) : 1;

    // 连击加成：每次连击增加10%
    const comboBonus = 1 + (state.clickCombo - 1) * 0.1;

    // 暴击机制
    const capture = state.items.I03;
    const critChance = capture.level * 0.1; // 每级提升10%暴击率
    const isCrit = Math.random() < critChance;
    const critMultiplier = 2 + capture.level; // 暴击倍率

    // 计算最终收集量
    let finalCollect = baseCollect * detectorBonus * comboBonus;
    if (isCrit) {
      finalCollect *= critMultiplier;
    }

    set((prevState) => ({
      resources: {
        ...prevState.resources,
        negentropy: Math.floor(prevState.resources.negentropy + finalCollect),
      },
    }));

    return { amount: Math.floor(finalCollect), isCrit, combo: state.clickCombo };
  },

  buyOrUpgradeItem: (itemId: string) => {
    const state = get();
    const item = state.items[itemId];

    if (!item || item.level >= item.maxLevel) {
      return { success: false, message: item?.level >= item.maxLevel ? '已达到最高等级' : '道具不存在' };
    }

    if (state.resources.negentropy < item.currentPrice) {
      return { success: false, message: '负熵不足' };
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

    return { success: true, message: '升级成功', newItem };
  },

  collectFragment: (fragmentId: string) => {
    set((prevState) => ({
      fragments: prevState.fragments.map((f) =>
        f.id === fragmentId ? { ...f, collected: true } : f
      ),
    }));
  },

  developerAddNegentropy: () => {
    set((prevState) => ({
      resources: {
        ...prevState.resources,
        negentropy: prevState.resources.negentropy + 1000000, // 增加100万负熵
        observationData: prevState.resources.observationData + 5000, // 增加5000观测数据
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
      items: initialItems,
      fragments: initialFragments,
      clickCombo: 0,
      lastClickTime: 0,
      chapter: 'prologue',
    });
  },
}));
