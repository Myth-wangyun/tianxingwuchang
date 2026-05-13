import { View, Text } from '@tarojs/components';
import { useState, useEffect, useCallback, useRef } from 'react';
import Taro from '@tarojs/taro';
import { useGameStore } from '@/store/gameStore';
import { chapter1Config, chapter1Narrations, chapter1PlotEvents, type Narration, type PlotEvent, type EventChoice } from '@/data/chapter1Config';
import { Database, Brain, BookOpen, User, X, ChevronRight, Terminal } from 'lucide-react-taro';
import './index.css';

// 异常点接口
interface FloatingAnomaly {
  id: number;
  x: number;
  y: number;
  size: number;
  type: 'normal' | 'rare' | 'boss';
  collected: boolean;
  createdAt: number;
}

// 粒子效果接口
interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  life: number;
}

/**
 * 《天行无常》游戏主页面
 * 收集 + 旁白 + 剧情事件 交替推进系统
 */
const IndexPage = () => {
  const gameStore = useGameStore();
  const [floatingAnomalies, setFloatingAnomalies] = useState<FloatingAnomaly[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);
  
  // 旁白状态
  const [currentNarration, setCurrentNarration] = useState<Narration | null>(null);
  const [showNarration, setShowNarration] = useState(false);
  const [triggeredNarrations, setTriggeredNarrations] = useState<Set<string>>(new Set());
  
  // 剧情事件状态
  const [currentPlotEvent, setCurrentPlotEvent] = useState<PlotEvent | null>(null);
  const [showPlotEvent, setShowPlotEvent] = useState(false);
  const [currentDialogueIndex, setCurrentDialogueIndex] = useState(0);
  const [showChoices, setShowChoices] = useState(false);
  const [triggeredEvents, setTriggeredEvents] = useState<Set<string>>(new Set());
  
  // 收集动画状态
  const [collectAnimation, setCollectAnimation] = useState<{ amount: number; x: number; y: number; visible: boolean }>({
    amount: 0, x: 0, y: 0, visible: false
  });
  
  // 第一章入口状态
  const [showChapterOneEntry, setShowChapterOneEntry] = useState(false);
  const [chapterEntryNarration, setChapterEntryNarration] = useState(0);
  
  const anomalyIdRef = useRef(0);
  const particleIdRef = useRef(0);
  const lastSpawnTime = useRef(Date.now());
  
  // 格式化大数字
  const formatNumber = useCallback((num: number): string => {
    if (num >= 100000000) {
      return (num / 100000000).toFixed(1) + '亿';
    } else if (num >= 10000) {
      return (num / 10000).toFixed(1) + '万';
    }
    return Math.floor(num).toString();
  }, []);
  
  // 生成飘浮异常
  const spawnAnomaly = useCallback(() => {
    const now = Date.now();
    if (now - lastSpawnTime.current < 500) return;
    lastSpawnTime.current = now;
    
    const types: ('normal' | 'rare' | 'boss')[] = ['normal', 'normal', 'normal', 'rare', 'boss'];
    const type = types[Math.floor(Math.random() * types.length)];
    
    let size = 20;
    if (type === 'rare') size = 30;
    if (type === 'boss') size = 50;
    
    const newAnomaly: FloatingAnomaly = {
      id: ++anomalyIdRef.current,
      x: Math.random() * (Taro.getSystemInfoSync().windowWidth - size - 40) + 20,
      y: Math.random() * (Taro.getSystemInfoSync().windowHeight - 300) + 150,
      size,
      type,
      collected: false,
      createdAt: now,
    };
    
    setFloatingAnomalies(prev => [...prev, newAnomaly]);
  }, []);
  
  // 收集异常
  const collectAnomaly = useCallback((anomaly: FloatingAnomaly) => {
    if (anomaly.collected) return;
    
    // 计算收集量
    let baseAmount = 5;
    if (anomaly.type === 'rare') baseAmount = 20;
    if (anomaly.type === 'boss') baseAmount = 100;
    
    // 协同效果加成
    const hasCombo1 = gameStore.activeCombinations.includes('combo1');
    const comboBonus = hasCombo1 ? 1.5 : 1;
    
    const finalAmount = Math.floor(baseAmount * comboBonus);
    
    // 创建粒子效果
    const newParticles: Particle[] = [];
    for (let i = 0; i < 8; i++) {
      const angle = (Math.PI * 2 / 8) * i;
      newParticles.push({
        id: ++particleIdRef.current,
        x: anomaly.x + anomaly.size / 2,
        y: anomaly.y + anomaly.size / 2,
        vx: Math.cos(angle) * 3,
        vy: Math.sin(angle) * 3,
        size: 4,
        opacity: 1,
        life: 30,
      });
    }
    setParticles(prev => [...prev, ...newParticles]);
    
    // 显示收集动画
    setCollectAnimation({
      amount: finalAmount,
      x: anomaly.x,
      y: anomaly.y,
      visible: true,
    });
    
    setTimeout(() => {
      setCollectAnimation(prev => ({ ...prev, visible: false }));
    }, 800);
    
    // 更新状态
    gameStore.resources.negentropy += finalAmount;
    
    // 标记为已收集
    setFloatingAnomalies(prev => prev.map(a => 
      a.id === anomaly.id ? { ...a, collected: true } : a
    ));
    
    // 震动反馈
    const env = Taro.getEnv();
    if (env === Taro.ENV_TYPE.WEAPP || env === Taro.ENV_TYPE.TT) {
      Taro.vibrateShort();
    }
    
    gameStore.lastClickTime = Date.now();
  }, [gameStore]);
  
  // 检查旁白和剧情事件触发
  useEffect(() => {
    const negentropy = gameStore.resources.negentropy;
    
    // 检查旁白触发
    chapter1Narrations.forEach(n => {
      if (negentropy >= n.threshold && !triggeredNarrations.has(n.id)) {
        setCurrentNarration(n);
        setShowNarration(true);
        setTriggeredNarrations(prev => new Set([...prev, n.id]));
      }
    });
    
    // 检查剧情事件触发
    chapter1PlotEvents.forEach(e => {
      if (negentropy >= e.threshold && !triggeredEvents.has(e.id)) {
        setCurrentPlotEvent(e);
        setCurrentDialogueIndex(0);
        setShowChoices(false);
        setShowPlotEvent(true);
        setTriggeredEvents(prev => new Set([...prev, e.id]));
      }
    });
  }, [gameStore.resources.negentropy, triggeredNarrations, triggeredEvents]);
  
  // 清理已收集的异常
  useEffect(() => {
    const timer = setInterval(() => {
      setFloatingAnomalies(prev => prev.filter(a => !a.collected));
      setParticles(prev => prev.filter(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.life--;
        p.opacity = p.life / 30;
        return p.life > 0;
      }));
    }, 50);
    
    return () => clearInterval(timer);
  }, []);
  
  // 生成异常
  useEffect(() => {
    const timer = setInterval(spawnAnomaly, 300);
    return () => clearInterval(timer);
  }, [spawnAnomaly]);
  
  // 点击背景收集
  const handleBackgroundClick = useCallback((e: any) => {
    const tapX = e.detail?.x || e.clientX || 0;
    const tapY = e.detail?.y || e.clientY || 0;
    
    // 检查是否点击了异常
    const clickedAnomaly = floatingAnomalies.find(a => 
      !a.collected &&
      tapX >= a.x && tapX <= a.x + a.size &&
      tapY >= a.y && tapY <= a.y + a.size
    );
    
    if (clickedAnomaly) {
      collectAnomaly(clickedAnomaly);
    }
  }, [floatingAnomalies, collectAnomaly]);
  
  // 处理旁白完成
  const handleNarrationComplete = useCallback(() => {
    setShowNarration(false);
    setCurrentNarration(null);
  }, []);
  
  // 处理剧情对话
  const handleDialogueNext = useCallback(() => {
    if (!currentPlotEvent) return;
    
    if (currentDialogueIndex < currentPlotEvent.dialogues.length - 1) {
      setCurrentDialogueIndex(prev => prev + 1);
    } else {
      // 对话结束，显示选项
      if (currentPlotEvent.choices) {
        setShowChoices(true);
      } else {
        // 没有选项，关闭
        handlePlotEventComplete();
      }
    }
  }, [currentDialogueIndex, currentPlotEvent]);
  
  // 处理选择
  const handleChoice = useCallback((choice: EventChoice) => {
    if (!currentPlotEvent) return;
    
    // 应用选择效果
    if (choice.effect.negentropy) {
      gameStore.resources.negentropy += choice.effect.negentropy;
    }
    if (choice.effect.observationData) {
      gameStore.resources.observationData += choice.effect.observationData;
    }
    
    handlePlotEventComplete();
  }, [currentPlotEvent, gameStore]);
  
  // 剧情事件完成
  const handlePlotEventComplete = useCallback(() => {
    if (currentPlotEvent?.rewards) {
      if (currentPlotEvent.rewards.negentropy) {
        gameStore.resources.negentropy += currentPlotEvent.rewards.negentropy;
      }
      if (currentPlotEvent.rewards.observationData) {
        gameStore.resources.observationData += currentPlotEvent.rewards.observationData;
      }
    }
    
    setShowPlotEvent(false);
    setCurrentPlotEvent(null);
    setCurrentDialogueIndex(0);
    setShowChoices(false);
  }, [currentPlotEvent, gameStore]);
  
  // 第一章入口 - 逐字显示旁白
  const chapterOneEntryNarrations = [
    '我坐起身，看着自己的手。',
    '空气中有什么东西在飘。以前看不到的，现在能看到了——微弱的光点，像烧焦的纸屑，又像破碎的星。',
    '它们在向我靠近。',
    '我伸出手，一个光点被吸了进来。胸口一暖。',
    '我知道了。这就是我做的事。这就是负熵。',
  ];
  
  const handleChapterOneEntryNext = useCallback(() => {
    if (chapterEntryNarration < chapterOneEntryNarrations.length - 1) {
      setChapterEntryNarration(prev => prev + 1);
    } else {
      // 进入主界面
      setShowChapterOneEntry(false);
      gameStore.currentChapter = 'chapter1';
    }
  }, [chapterEntryNarration, gameStore]);
  
  // 章节切换时显示第一章入口
  useEffect(() => {
    if (gameStore.currentChapter === 'chapter1') {
      // 检查是否刚从序章进入
      const hasPlayedPrologue = gameStore.chapters.prologue?.completed;
      if (hasPlayedPrologue && !triggeredEvents.has('chapter1_start')) {
        setChapterEntryNarration(0);
        setShowChapterOneEntry(true);
        setTriggeredEvents(prev => new Set([...prev, 'chapter1_start']));
      }
    }
  }, [gameStore.currentChapter]);
  
  // 理性值颜色
  const getRationalityColor = () => {
    const r = gameStore.resources.rationality;
    if (r >= 70) return 'text-blue-400';
    if (r >= 30) return 'text-yellow-400';
    return 'text-red-400';
  };
  
  // 异常点颜色
  const getAnomalyColor = (type: string) => {
    if (type === 'rare') return 'bg-purple-400';
    if (type === 'boss') return 'bg-red-500';
    return 'bg-amber-400';
  };
  
  // 旁白类型颜色
  const getNarrationColor = (type: string) => {
    if (type === 'warning') return 'text-red-400 border-red-500';
    if (type === 'discovery') return 'text-purple-400 border-purple-500';
    return 'text-slate-300 border-slate-500';
  };
  
  return (
    <View className="main-page">
      {/* 第一章入口旁白 */}
      {showChapterOneEntry && (
        <View className="chapter-one-entry">
          <View className="chapter-one-content">
            <Text className="chapter-one-text">
              {chapterOneEntryNarrations[chapterEntryNarration]}
            </Text>
            <View 
              className="chapter-one-next-btn"
              onClick={handleChapterOneEntryNext}
            >
              <Text className="text-slate-400 text-sm">
                {chapterEntryNarration < chapterOneEntryNarrations.length - 1 ? '继续' : '进入主界面'}
              </Text>
              <ChevronRight size={16} color="#9ca3af" />
            </View>
          </View>
        </View>
      )}
      
      {/* 顶部资源栏 */}
      <View className="top-bar">
        {/* 负熵显示 */}
        <View className="negentropy-display">
          <Terminal size={20} color="#22c55e" />
          <Text className="negentropy-value">熵值: {formatNumber(gameStore.resources.negentropy)}</Text>
        </View>
        
        {/* 收集阶段进度 */}
        <View className="collect-progress">
          {chapter1Config.collectThresholds.map((threshold) => (
            <View
              key={threshold}
              className={`progress-dot ${gameStore.resources.negentropy >= threshold ? 'active' : ''}`}
            />
          ))}
        </View>
        
        {/* 其他资源 */}
        <View className="resources-row">
          <View className="resource-item">
            <Database size={14} color="#3b82f6" />
            <Text className="resource-value">{formatNumber(gameStore.resources.observationData)}</Text>
          </View>
          <View className="resource-item">
            <Brain size={14} color={gameStore.resources.rationality >= 70 ? '#3b82f6' : gameStore.resources.rationality >= 30 ? '#eab308' : '#ef4444'} />
            <Text className={`resource-value ${getRationalityColor()}`}>
              {gameStore.resources.rationality}
            </Text>
          </View>
        </View>
      </View>
      
      {/* 飘浮异常区域 */}
      <View className="anomaly-field" onClick={handleBackgroundClick}>
        {/* 粒子效果 */}
        {particles.map(particle => (
          <View
            key={particle.id}
            className="particle"
            style={{
              left: `${particle.x}px`,
              top: `${particle.y}px`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: particle.opacity,
            }}
          />
        ))}
        
        {/* 飘浮异常点 */}
        {floatingAnomalies.filter(a => !a.collected).map(anomaly => (
          <View
            key={anomaly.id}
            className={`anomaly-dot ${anomaly.type} ${getAnomalyColor(anomaly.type)}`}
            style={{
              left: `${anomaly.x}px`,
              top: `${anomaly.y}px`,
              width: `${anomaly.size}px`,
              height: `${anomaly.size}px`,
            }}
            onClick={() => {
              collectAnomaly(anomaly);
            }}
          />
        ))}
        
        {/* 收集动画 */}
        {collectAnimation.visible && (
          <View
            className="collect-animation"
            style={{
              left: `${collectAnimation.x}px`,
              top: `${collectAnimation.y}px`,
            }}
          >
            <Text className="collect-text">+{collectAnimation.amount}</Text>
          </View>
        )}
        
        {/* 提示文字 */}
        <View className="field-hint">
          <Text className="hint-text">点击光点收集负熵</Text>
        </View>
      </View>
      
      {/* 旁白显示 */}
      {showNarration && currentNarration && (
        <View className="narration-overlay" onClick={handleNarrationComplete}>
          <View className={`narration-box ${getNarrationColor(currentNarration.type)}`}>
            <View className="narration-header">
              <BookOpen size={16} color="#9ca3af" />
              <Text className="narration-title">旁白</Text>
            </View>
            <Text className="narration-text">{currentNarration.text}</Text>
            <View className="narration-footer">
              <Text className="narration-tip">点击继续</Text>
            </View>
          </View>
        </View>
      )}
      
      {/* 剧情事件弹窗 */}
      {showPlotEvent && currentPlotEvent && (
        <View className="plot-event-overlay">
          <View className="plot-event-box">
            {/* 标题栏 */}
            <View className="plot-event-header">
              <Text className="plot-event-title">{currentPlotEvent.title}</Text>
              <View 
                className="plot-event-close"
                onClick={handlePlotEventComplete}
              >
                <X size={20} color="#6b7280" />
              </View>
            </View>
            
            {/* 对话内容 */}
            {!showChoices && currentPlotEvent.dialogues[currentDialogueIndex] && (
              <View className="dialogue-content">
                <View className="dialogue-speaker">
                  <User size={16} color="#a855f7" />
                  <Text className="speaker-name">
                    {currentPlotEvent.dialogues[currentDialogueIndex].speaker === 'narrator' ? '旁白' :
                     currentPlotEvent.dialogues[currentDialogueIndex].speaker === 'player' ? '王医生' :
                     currentPlotEvent.speaker}
                  </Text>
                </View>
                <Text className="dialogue-text">
                  {currentPlotEvent.dialogues[currentDialogueIndex].text}
                </Text>
                <View 
                  className="dialogue-next"
                  onClick={handleDialogueNext}
                >
                  <Text className="next-text">继续</Text>
                  <ChevronRight size={16} color="#9ca3af" />
                </View>
              </View>
            )}
            
            {/* 选择选项 */}
            {showChoices && currentPlotEvent.choices && (
              <View className="choices-content">
                <Text className="choices-title">做出选择：</Text>
                {currentPlotEvent.choices.map(choice => (
                  <View
                    key={choice.id}
                    className="choice-btn"
                    onClick={() => handleChoice(choice)}
                  >
                    <Text className="choice-text">{choice.text}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        </View>
      )}
      
      {/* CRT扫描线效果 */}
      <View className="crt-scanlines" />
      
      {/* 章节信息 */}
      <View className="chapter-info">
        <Text className="chapter-name">第一章：崩塌的世界</Text>
        <View className="chapter-progress">
          <View 
            className="chapter-progress-bar"
            style={{ width: `${Math.min((gameStore.resources.negentropy / 5000) * 100, 100)}%` }}
          />
        </View>
      </View>
    </View>
  );
};

export default IndexPage;
