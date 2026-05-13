/**
 * 游戏主界面 - 第一章
 * 包含异常飘浮、收集机制、旁白和剧情触发
 */
import { View, Text } from '@tarojs/components';
import { useState, useEffect, useCallback, useRef } from 'react';
import Taro from '@tarojs/taro';
import { getPhaseById, type GamePhase, type Dialogue, type Choice } from '@/data/transition';
import SciChoiceButton from '@/components/SciButton';
import './index.css';

interface FloatingAnomaly {
  id: string;
  x: number;
  y: number;
  size: number;
  type: 'normal' | 'rare' | 'boss';
  speed: number;
  angle: number;
  opacity: number;
  hue: number;
}

export default function GamePage() {
  // 游戏状态
  const [entropy, setEntropy] = useState(0);
  const [currentPhaseId, setCurrentPhaseId] = useState('intro');
  const [floatingAnomalies, setFloatingAnomalies] = useState<FloatingAnomaly[]>([]);
  const [showNarration, setShowNarration] = useState(false);
  const [showDialogue, setShowDialogue] = useState(false);
  const [showChoice, setShowChoice] = useState(false);
  const [currentNarration, setCurrentNarration] = useState('');
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [currentDialogues, setCurrentDialogues] = useState<Dialogue[]>([]);
  const [currentChoices, setCurrentChoices] = useState<Choice[]>([]);
  const [isCollecting, setIsCollecting] = useState(true);
  const [collectedCount, setCollectedCount] = useState(0);

  const animationRef = useRef<number>(0);
  const containerRef = useRef<any>(null);

  // 获取当前阶段
  const currentPhase = getPhaseById(currentPhaseId);

  // 生成漂浮异常
  const generateAnomaly = useCallback(() => {
    const types: ('normal' | 'rare' | 'boss')[] = ['normal', 'normal', 'normal', 'rare'];
    const type = types[Math.floor(Math.random() * types.length)];
    const size = type === 'boss' ? 60 : type === 'rare' ? 40 : 20 + Math.random() * 15;

    return {
      id: `anomaly_${Date.now()}_${Math.random()}`,
      x: Math.random() * (window.innerWidth || 375),
      y: -50,
      size,
      type,
      speed: 0.5 + Math.random() * 1.5,
      angle: Math.random() * 360,
      opacity: 0.6 + Math.random() * 0.4,
      hue: type === 'rare' ? 280 : type === 'boss' ? 0 : 180 + Math.random() * 60,
    };
  }, []);

  // 初始化异常
  useEffect(() => {
    if (!isCollecting) return;

    const initial = Array.from({ length: 8 }, () => generateAnomaly());
    setFloatingAnomalies(initial);

    // 定时生成新异常
    const interval = setInterval(() => {
      setFloatingAnomalies(prev => {
        if (prev.length >= 15) return prev;
        return [...prev, generateAnomaly()];
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [isCollecting, generateAnomaly]);

  // 动画循环
  useEffect(() => {
    if (!isCollecting) return;

    const animate = () => {
      setFloatingAnomalies(prev =>
        prev
          .map(a => ({
            ...a,
            y: a.y + a.speed,
            x: a.x + Math.sin(a.angle * Math.PI / 180) * 0.5,
            angle: a.angle + 1,
          }))
          .filter(a => a.y < (window.innerHeight || 800) + 50)
      );
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isCollecting]);

  // 收集异常
  const handleCollectAnomaly = useCallback((id: string, type: 'normal' | 'rare' | 'boss') => {
    setFloatingAnomalies(prev => prev.filter(a => a.id !== id));

    // 增加负熵
    const gained = type === 'boss' ? 50 : type === 'rare' ? 20 : 5;
    setEntropy(prev => {
      const newEntropy = prev + gained;
      setCollectedCount(c => c + 1);
      return newEntropy;
    });
  }, []);

  // 点击异常
  const handleAnomalyClick = useCallback((anomaly: FloatingAnomaly) => {
    if (!isCollecting) return;
    handleCollectAnomaly(anomaly.id, anomaly.type);
  }, [isCollecting, handleCollectAnomaly]);

  // 监听负熵变化，检查阶段触发
  useEffect(() => {
    if (!currentPhase) return;

    // 自由收集阶段，检查是否达到阈值
    if (currentPhase.type === 'free_collect' && currentPhase.triggerEntropy) {
      if (entropy >= currentPhase.triggerEntropy) {
        // 进入下一阶段
        const nextPhase = getPhaseById(currentPhase.nextPhase);
        if (nextPhase) {
          setCurrentPhaseId(currentPhase.nextPhase);
          triggerPhase(nextPhase);
        }
      }
    }
  }, [entropy, currentPhase]);

  // 触发阶段
  const triggerPhase = useCallback((phase: GamePhase) => {
    setIsCollecting(false);

    if (phase.type === 'narration' && phase.narrationText) {
      setShowNarration(true);
      setCurrentNarration(phase.narrationText);
    } else if (phase.type === 'dialogue' && phase.dialogues) {
      setShowDialogue(true);
      setDialogueIndex(0);
      setCurrentDialogues(phase.dialogues);
    } else if (phase.type === 'choice' && phase.choices) {
      setShowChoice(true);
      setCurrentChoices(phase.choices);
    } else if (phase.type === 'chapter_end') {
      // 章节结束，显示结束画面
      Taro.showToast({ title: '第一章完成！', icon: 'success' });
    } else if (phase.type === 'free_collect') {
      setIsCollecting(true);
    }
  }, []);

  // 旁白完成
  const handleNarrationComplete = useCallback(() => {
    setShowNarration(false);
    const nextPhase = getPhaseById(currentPhase?.nextPhase || '');
    if (nextPhase) {
      setCurrentPhaseId(nextPhase.id);
      triggerPhase(nextPhase);
    }
  }, [currentPhase, triggerPhase]);

  // 对话下一步
  const handleDialogueNext = useCallback(() => {
    if (dialogueIndex < currentDialogues.length - 1) {
      setDialogueIndex(prev => prev + 1);
    } else {
      setShowDialogue(false);
      const nextPhase = getPhaseById(currentPhase?.nextPhase || '');
      if (nextPhase) {
        setCurrentPhaseId(nextPhase.id);
        triggerPhase(nextPhase);
      }
    }
  }, [dialogueIndex, currentDialogues, currentPhase, triggerPhase]);

  // 选择
  const handleChoice = useCallback((choice: Choice) => {
    setShowChoice(false);

    // 应用选择效果
    if (choice.effect?.entropyChange) {
      setEntropy(prev => prev + choice.effect!.entropyChange!);
    }

    // 进入下一阶段
    const nextPhase = getPhaseById(currentPhase?.nextPhase || '');
    if (nextPhase) {
      setCurrentPhaseId(nextPhase.id);
      triggerPhase(nextPhase);
    }
  }, [currentPhase, triggerPhase]);

  // 获取当前阶段目标
  const getNextThreshold = useCallback(() => {
    if (!currentPhase) return 0;

    const phaseOrder = ['intro', 'free_1', 'narration_1', 'free_2', 'dialogue_1', 'choice_1',
                        'free_3', 'narration_2', 'free_4', 'dialogue_2', 'choice_2',
                        'free_5', 'narration_3', 'free_6', 'dialogue_3', 'choice_3',
                        'free_7', 'chapter_end'];

    const currentIndex = phaseOrder.indexOf(currentPhaseId);
    let targetEntropy = 0;

    for (let i = currentIndex; i < phaseOrder.length; i++) {
      const phase = getPhaseById(phaseOrder[i]);
      if (phase?.triggerEntropy && phase.triggerEntropy > entropy) {
        targetEntropy = phase.triggerEntropy;
        break;
      }
    }

    return targetEntropy;
  }, [currentPhaseId, entropy]);

  return (
    <View className="game-page">
      {/* 顶部状态栏 */}
      <View className="game-header">
        <View className="entropy-display">
          <Text className="entropy-label">负熵</Text>
          <Text className="entropy-value">{entropy}</Text>
        </View>
        <View className="phase-indicator">
          <Text className="phase-text">第一章</Text>
        </View>
        <View className="collect-display">
          <Text className="collect-label">收集</Text>
          <Text className="collect-value">{collectedCount}</Text>
        </View>
      </View>

      {/* 进度条 */}
      <View className="progress-bar">
        <View
          className="progress-fill"
          style={{ width: `${Math.min(100, (entropy / Math.max(getNextThreshold(), 1)) * 100)}%` }}
        />
        <Text className="progress-text">
          {entropy} / {getNextThreshold() || '—'}
        </Text>
      </View>

      {/* 漂浮异常区域 */}
      <View className="anomaly-container" ref={containerRef}>
        {floatingAnomalies.map(anomaly => (
          <View
            key={anomaly.id}
            className={`anomaly anomaly-${anomaly.type}`}
            style={{
              left: `${anomaly.x}px`,
              top: `${anomaly.y}px`,
              width: `${anomaly.size}px`,
              height: `${anomaly.size}px`,
              opacity: anomaly.opacity,
              filter: `hue-rotate(${anomaly.hue}deg)`,
            }}
            onClick={() => handleAnomalyClick(anomaly)}
          >
            <View className="anomaly-core" />
            <View className="anomaly-glow" />
          </View>
        ))}
      </View>

      {/* 收集提示 */}
      {isCollecting && (
        <View className="collect-hint">
          <Text className="hint-text">点击光点收集负熵</Text>
        </View>
      )}

      {/* 旁白弹窗 */}
      {showNarration && (
        <View className="narration-overlay" onClick={handleNarrationComplete}>
          <View className="narration-box">
            <Text className="narration-text">{currentNarration}</Text>
            <Text className="narration-hint">点击继续</Text>
          </View>
        </View>
      )}

      {/* 对话弹窗 */}
      {showDialogue && currentDialogues[dialogueIndex] && (
        <View className="dialogue-overlay" onClick={handleDialogueNext}>
          <View className="dialogue-box">
            <View className="dialogue-speaker">
              <Text className={`speaker-name ${currentDialogues[dialogueIndex].speaker === '旁白' ? 'narrator' : ''}`}>
                {currentDialogues[dialogueIndex].speaker}
              </Text>
            </View>
            <Text className="dialogue-text">{currentDialogues[dialogueIndex].text}</Text>
            <Text className="dialogue-hint">点击继续</Text>
          </View>
        </View>
      )}

      {/* 选择弹窗 */}
      {showChoice && (
        <View className="choice-overlay">
          <View className="choice-box">
            <Text className="choice-title">请选择</Text>
            {currentChoices.map(choice => (
              <View key={choice.id} className="choice-item">
                <SciChoiceButton
                  label={choice.text}
                  onClick={() => handleChoice(choice)}
                  variant="primary"
                  size="medium"
                />
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
}
