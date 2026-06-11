/**
 * 游戏主界面 - 第一章
 * 完整玩法系统：连击、收集反馈、异常多样化、背景进化
 */
import { View, Text, Image } from '@tarojs/components';
import { useState, useEffect, useCallback, useRef } from 'react';
import Taro from '@tarojs/taro';
import { getPhaseById, type GamePhase, type Dialogue, type Choice } from '@/data/transition';
import { characterPortraits, getSpeakerName } from '@/data/characterPortraits';
import SciChoiceButton from '@/components/SciButton';
import './index.css';

// ====== 类型定义 ======

interface FloatingAnomaly {
  id: string;
  x: number;
  y: number;
  size: number;
  type: 'normal' | 'rare' | 'boss';
  behavior: 'drift' | 'wobble' | 'fast' | 'pulse' | 'escape';
  speed: number;
  angle: number;
  opacity: number;
  hue: number;
  phase: number;
  life: number;
}

interface Particle {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
}

interface ScorePopup {
  id: string;
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

// ====== 常量 ======

const ANOMALY_COLORS = {
  normal: { base: '#64c8ff', glow: 'rgba(100,200,255,0.5)' },
  rare: { base: '#c864ff', glow: 'rgba(200,100,255,0.7)' },
  boss: { base: '#ff6464', glow: 'rgba(255,100,100,0.8)' },
};

const COMBO_THRESHOLDS = [3, 5, 10, 15, 25, 40];
const COMBO_MULTIPLIERS = [1.2, 1.5, 2.0, 2.5, 3.5, 5.0];
const COMBO_NAMES = ['连击', '小爆发', '能量涌', '异常共鸣', '熵潮', '负熵风暴'];

export default function GamePage() {
  // ====== 游戏状态 ======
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

  // ====== 新增玩法状态 ======
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [comboTimer, setComboTimer] = useState<ReturnType<typeof setTimeout> | null>(null);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [scorePopups, setScorePopups] = useState<ScorePopup[]>([]);
  const [rippleEffect, setRippleEffect] = useState<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });
  const [screenShake, setScreenShake] = useState(0);
  const [intensityLevel, setIntensityLevel] = useState(0); // 0-5 背景强度
  const [showComboEffect, setShowComboEffect] = useState<{ text: string; active: boolean; color: string }>({ text: '', active: false, color: '' });
  const animationRef = useRef<number>(0);
  const containerRef = useRef<any>(null);
  const particleIdRef = useRef(0);
  const popupIdRef = useRef(0);

  // 获取当前阶段
  const currentPhase = getPhaseById(currentPhaseId);

  // ====== 背景强度进化 ======
  useEffect(() => {
    const level = entropy < 100 ? 0
      : entropy < 300 ? 1
      : entropy < 500 ? 2
      : entropy < 1000 ? 3
      : entropy < 2000 ? 4
      : 5;
    setIntensityLevel(level);
  }, [entropy]);

  // ====== 生成异常 ======
  const generateAnomaly = useCallback(() => {
    const types: ('normal' | 'rare' | 'boss')[] = ['normal', 'normal', 'normal', 'normal', 'rare'];
    const type = Math.random() < 0.02 ? 'boss' : types[Math.floor(Math.random() * types.length)];
    const behaviors: ('drift' | 'wobble' | 'fast' | 'pulse' | 'escape')[] = ['drift', 'wobble', 'fast', 'pulse'];
    const behavior = type === 'boss' ? 'escape' : behaviors[Math.floor(Math.random() * behaviors.length)];

    const sizeMap = { normal: 18 + Math.random() * 12, rare: 30 + Math.random() * 15, boss: 50 + Math.random() * 20 };

    return {
      id: `a_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      x: Math.random() * Taro.getSystemInfoSync().windowWidth,
      y: -50 - Math.random() * 100,
      size: sizeMap[type],
      type,
      behavior,
      speed: behavior === 'fast' ? 1.5 + Math.random() * 2 : 0.3 + Math.random() * 1.2,
      angle: Math.random() * 360,
      opacity: 0.5 + Math.random() * 0.5,
      hue: type === 'rare' ? 280 : type === 'boss' ? 0 : 180 + Math.random() * 60,
      phase: Math.random() * Math.PI * 2,
      life: 8 + Math.random() * 12,
    };
  }, []);

  // ====== 初始化异常（分阶段生成） ======
  useEffect(() => {
    if (!isCollecting) return;

    // 初始生成 - 根据强度等级决定数量
    const count = 4 + intensityLevel * 2;
    const initial = Array.from({ length: count }, () => generateAnomaly());
    setFloatingAnomalies(initial);

    // 生成间隔随强度变化
    const interval = setInterval(() => {
      setFloatingAnomalies(prev => {
        const maxAnomalies = 8 + intensityLevel * 3;
        if (prev.length >= maxAnomalies) return prev;
        const newCount = 1 + Math.floor(Math.random() * (1 + intensityLevel));
        return [...prev, ...Array.from({ length: newCount }, () => generateAnomaly())];
      });
    }, Math.max(800, 2000 - intensityLevel * 200));

    return () => clearInterval(interval);
  }, [isCollecting, generateAnomaly, intensityLevel]);

  // ====== 动画循环 ======
  useEffect(() => {
    if (!isCollecting) return;

    const animate = () => {
      setFloatingAnomalies(prev => {
        const windowH = Taro.getSystemInfoSync().windowHeight;
        return prev
          .map(a => {
            let newX = a.x;
            let newY = a.y;
            let newAngle = a.angle;

            switch (a.behavior) {
              case 'drift':
                newY += a.speed;
                newX += Math.sin(a.angle * Math.PI / 180) * 0.4;
                newAngle += 0.5;
                break;
              case 'wobble':
                newY += a.speed * 0.7;
                newX += Math.sin(a.phase + Date.now() * 0.003) * 1.2;
                break;
              case 'fast':
                newY += a.speed * 1.5;
                newX += Math.sin(a.angle * Math.PI / 180) * 0.8;
                newAngle += 2;
                break;
              case 'pulse':
                newY += a.speed * 0.5;
                newX += Math.sin(a.phase + Date.now() * 0.002) * 0.6;
                break;
              case 'escape':
                newY -= a.speed * 0.3; // 向上逃逸
                newX += Math.sin(a.phase + Date.now() * 0.005) * 2;
                break;
            }

            return {
              ...a,
              x: newX,
              y: newY,
              angle: newAngle,
              life: a.life - 0.016,
            };
          })
          .filter(a => a.y < windowH + 60 && a.life > 0);
      });

      // 粒子更新
      setParticles(prev => prev
        .map(p => ({ ...p, x: p.x + p.vx, y: p.y + p.vy, vy: p.vy + 0.15, life: p.life - 1 }))
        .filter(p => p.life > 0)
      );

      // 弹跳文字更新
      setScorePopups(prev => prev
        .map(s => ({ ...s, y: s.y - 1, life: s.life - 1 }))
        .filter(s => s.life > 0)
      );

      // 屏幕震动衰减
      setScreenShake(prev => Math.max(0, prev - 0.5));

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isCollecting]);

  // ====== 连击系统 ======
  const resetCombo = useCallback(() => {
    setCombo(0);
    setShowComboEffect({ text: '', active: false, color: '' });
  }, []);

  const handleCombo = useCallback(() => {
    const newCombo = combo + 1;
    setCombo(newCombo);
    if (newCombo > maxCombo) setMaxCombo(newCombo);

    // 连击超时重置
    if (comboTimer) clearTimeout(comboTimer);
    const timer = setTimeout(() => resetCombo(), 2000);
    setComboTimer(timer);

    // 达到连击阈值显示特效
    for (let i = COMBO_THRESHOLDS.length - 1; i >= 0; i--) {
      if (newCombo >= COMBO_THRESHOLDS[i]) {
        const color = ['#64c8ff', '#64ff9f', '#ffc864', '#ff6464', '#c864ff', '#ff64c8'][i] || '#64c8ff';
        setShowComboEffect({ text: `${COMBO_NAMES[i]} x${newCombo}`, active: true, color });
        setTimeout(() => setShowComboEffect(prev => ({ ...prev, active: false })), 1500);
        break;
      }
    }
  }, [combo, maxCombo, comboTimer, resetCombo]);

  // ====== 生成粒子爆发 ======
  const spawnParticles = useCallback((x: number, y: number, color: string, count: number = 12) => {
    const newParticles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 / count) * i + Math.random() * 0.5;
      const speed = 2 + Math.random() * 4;
      particleIdRef.current += 1;
      newParticles.push({
        id: `p_${particleIdRef.current}`,
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 2 + Math.random() * 4,
        color: i % 3 === 0 ? '#fff' : color,
        life: 20 + Math.random() * 15,
        maxLife: 35,
      });
    }
    setParticles(prev => [...prev, ...newParticles]);
  }, []);

  // ====== 生成得分弹跳 ======
  const spawnScorePopup = useCallback((x: number, y: number, text: string, color: string) => {
    popupIdRef.current += 1;
    setScorePopups(prev => [...prev, {
      id: `s_${popupIdRef.current}`,
      x: x + (Math.random() - 0.5) * 30,
      y, text, color,
      life: 40, maxLife: 40,
    }]);
  }, []);

  // ====== 收集异常 ======
  const handleCollectAnomaly = useCallback((id: string, anomaly: FloatingAnomaly) => {
    setFloatingAnomalies(prev => prev.filter(a => a.id !== id));

    // 连击判定
    handleCombo();
    const comboMultiplier = (() => {
      for (let i = COMBO_THRESHOLDS.length - 1; i >= 0; i--) {
        if (combo + 1 >= COMBO_THRESHOLDS[i]) return COMBO_MULTIPLIERS[i];
      }
      return 1;
    })();

    // 基础收益
    const baseGain = anomaly.type === 'boss' ? 50 : anomaly.type === 'rare' ? 20 : 5;
    const gained = Math.round(baseGain * comboMultiplier);

    setEntropy(prev => {
      const newEntropy = prev + gained;
      setCollectedCount(c => c + 1);
      return newEntropy;
    });

    // 视觉反馈
    const color = ANOMALY_COLORS[anomaly.type].base;
    spawnParticles(anomaly.x, anomaly.y, color, anomaly.type === 'boss' ? 24 : 12);
    spawnScorePopup(anomaly.x, anomaly.y - 10,
      comboMultiplier > 1 ? `+${gained} (x${comboMultiplier.toFixed(1)})` : `+${gained}`,
      color
    );

    // 屏幕震动（稀有和boss）
    if (anomaly.type === 'boss') setScreenShake(8);
    else if (anomaly.type === 'rare') setScreenShake(3);

    // 涟漪效果
    setRippleEffect({ x: anomaly.x, y: anomaly.y, active: true });
    setTimeout(() => setRippleEffect(prev => ({ ...prev, active: false })), 600);
  }, [combo, handleCombo, spawnParticles, spawnScorePopup]);

  // ====== 点击异常 ======
  const handleAnomalyClick = useCallback((anomaly: FloatingAnomaly) => {
    if (!isCollecting) return;
    handleCollectAnomaly(anomaly.id, anomaly);
  }, [isCollecting, handleCollectAnomaly]);

  // ====== 监听负熵，检查阶段触发 ======
  useEffect(() => {
    if (!currentPhase) return;

    if (currentPhase.type === 'free_collect' && currentPhase.triggerEntropy && currentPhase.triggerEntropy > 0) {
      if (entropy >= currentPhase.triggerEntropy) {
        setIsCollecting(false);

        // 触发阶段事件
        const nextPhase = getPhaseById(currentPhase.nextPhase);
        if (nextPhase) {
          setCurrentPhaseId(currentPhase.nextPhase);
          setTimeout(() => triggerPhase(nextPhase), 500);
        }
      }
    }
  }, [entropy, currentPhase]);

  // ====== 触发阶段 ======
  const triggerPhase = useCallback((phase: GamePhase) => {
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
      Taro.showToast({ title: '第一章完成！', icon: 'success', duration: 2000 });
      setTimeout(() => {
        Taro.showModal({
          title: '第一章 · 完',
          content: '负熵达到5000，第一章结束。\n第二章开发中...',
          showCancel: false,
        });
      }, 500);
    } else if (phase.type === 'free_collect') {
      setIsCollecting(true);
    }
  }, []);

  // ====== 旁白完成 ======
  const handleNarrationComplete = useCallback(() => {
    setShowNarration(false);
    const nextPhaseId = currentPhase?.nextPhase || '';
    const nextPhase = getPhaseById(nextPhaseId);
    if (nextPhase) {
      setCurrentPhaseId(nextPhase.id);
      triggerPhase(nextPhase);
    }
  }, [currentPhase, triggerPhase]);

  // ====== 对话下一步 ======
  const handleDialogueNext = useCallback(() => {
    if (dialogueIndex < currentDialogues.length - 1) {
      setDialogueIndex(prev => prev + 1);
    } else {
      setShowDialogue(false);
      const nextPhaseId = currentPhase?.nextPhase || '';
      const nextPhase = getPhaseById(nextPhaseId);
      if (nextPhase) {
        setCurrentPhaseId(nextPhase.id);
        setTimeout(() => triggerPhase(nextPhase), 300);
      }
    }
  }, [dialogueIndex, currentDialogues, currentPhase, triggerPhase]);

  // ====== 选择处理 ======
  const handleChoice = useCallback((choice: Choice) => {
    setShowChoice(false);

    if (choice.effect?.entropyChange) {
      setEntropy(prev => prev + choice.effect!.entropyChange!);
    }

    const nextPhaseId = currentPhase?.nextPhase || '';
    const nextPhase = getPhaseById(nextPhaseId);
    if (nextPhase) {
      setCurrentPhaseId(nextPhase.id);
      setTimeout(() => triggerPhase(nextPhase), 400);
    }
  }, [currentPhase, triggerPhase]);

  // ====== 获取下一个阈值 ======
  const getNextThreshold = useCallback(() => {
    if (!currentPhase) return entropy + 100;

    const phaseOrder = ['intro', 'free_1', 'narration_1', 'free_2', 'dialogue_1', 'choice_1',
      'free_3', 'narration_2', 'free_4', 'dialogue_2', 'choice_2',
      'free_5', 'narration_3', 'free_6', 'dialogue_3', 'choice_3',
      'free_7', 'chapter_end'];

    const currentIndex = phaseOrder.indexOf(currentPhaseId);
    let targetEntropy = entropy + 100;

    for (let i = currentIndex; i < phaseOrder.length; i++) {
      const phase = getPhaseById(phaseOrder[i]);
      if (phase?.triggerEntropy && phase.triggerEntropy > entropy) {
        targetEntropy = phase.triggerEntropy;
        break;
      }
    }

    return targetEntropy;
  }, [currentPhaseId, currentPhase, entropy]);

  const nextThreshold = getNextThreshold();
  const progressPercent = Math.min(100, (entropy / Math.max(nextThreshold, 1)) * 100);

  // ====== 获取角色立绘 ======
  const getPortrait = (speaker: string) => {
    if (speaker === '旁白') return null;
    const name = getSpeakerName(speaker);
    const portrait = characterPortraits[name];
    return portrait ? portrait.url : null;
  };

  // ====== 渲染 ======
  return (
    <View className="game-page" style={screenShake > 0 ? {
      transform: `translate(${Math.sin(Date.now() * 0.05) * screenShake}px, ${Math.cos(Date.now() * 0.07) * screenShake * 0.5}px)`,
      transition: 'transform 0.05s',
    } : {}}
    >
      {/* 背景层 - 随强度进化 */}
      <View className={`bg-layer bg-level-${intensityLevel}`}>
        {/* 静态星点 */}
        <View className="bg-stars" />
        {/* 异常雾气 */}
        <View className="bg-mist" />
        {/* 能量网络 */}
        {intensityLevel >= 2 && <View className="bg-grid" />}
        {/* 粒子流 */}
        {intensityLevel >= 3 && <View className="bg-streams" />}
        {/* 空间扭曲 */}
        {intensityLevel >= 5 && <View className="bg-warp" />}
      </View>

      {/* ====== 顶部状态栏 ====== */}
      <View className="game-header">
        <View className="header-left">
          <View className="entropy-display">
            <Text className="entropy-label">负熵</Text>
            <Text className="entropy-value">{entropy}</Text>
          </View>
          {isCollecting && combo > 1 && (
            <View className="combo-badge">
              <Text className="combo-text">{combo}x</Text>
            </View>
          )}
        </View>
        <View className="header-center">
          <Text className="phase-text">第一章 · 异常</Text>
          <View className="intensity-dots">
            {[0, 1, 2, 3, 4, 5].map(i => (
              <View key={i} className={`intensity-dot ${i <= intensityLevel ? 'active' : ''}`} />
            ))}
          </View>
        </View>
        <View className="header-right">
          <Text className="collect-label">收集</Text>
          <Text className="collect-value">{collectedCount}</Text>
        </View>
      </View>

      {/* ====== 进度条 ====== */}
      <View className="progress-bar">
        <View className="progress-fill" style={{ width: `${progressPercent}%` }} />
        <Text className="progress-text">{entropy} / {nextThreshold || '—'}</Text>
      </View>

      {/* ====== 连击特效 ====== */}
      {showComboEffect.active && (
        <View className="combo-flash">
          <Text className="combo-flash-text" style={{ color: showComboEffect.color }}>
            {showComboEffect.text}
          </Text>
        </View>
      )}

      {/* ====== 涟漪效果 ====== */}
      {rippleEffect.active && (
        <View
          className="ripple"
          style={{ left: rippleEffect.x, top: rippleEffect.y }}
        />
      )}

      {/* ====== 漂浮异常区域 ====== */}
      <View className="anomaly-container" ref={containerRef}>
        {floatingAnomalies.map(anomaly => {
          const colors = ANOMALY_COLORS[anomaly.type];
          const isPulse = anomaly.behavior === 'pulse';
          const pulseScale = isPulse ? 1 + Math.sin(Date.now() * 0.005 + anomaly.phase) * 0.2 : 0;

          return (
            <View
              key={anomaly.id}
              className={`anomaly anomaly-${anomaly.type} behavior-${anomaly.behavior}`}
              style={{
                left: `${anomaly.x}px`,
                top: `${anomaly.y}px`,
                width: `${anomaly.size}px`,
                height: `${anomaly.size}px`,
                opacity: anomaly.opacity,
                transform: `translate(-50%, -50%) ${isPulse ? `scale(${1 + pulseScale})` : ''}`,
                boxShadow: `0 0 ${anomaly.type === 'boss' ? 40 : anomaly.type === 'rare' ? 25 : 15}px ${colors.glow}`,
                borderColor: colors.base,
              }}
              onClick={() => handleAnomalyClick(anomaly)}
            >
              <View className="anomaly-core" style={{ background: colors.base }} />
              <View className="anomaly-glow" style={{ background: `radial-gradient(circle, ${colors.glow} 0%, transparent 70%)` }} />
            </View>
          );
        })}
      </View>

      {/* ====== 粒子层 ====== */}
      {particles.map(p => (
        <View
          key={p.id}
          className="particle"
          style={{
            left: `${p.x}px`,
            top: `${p.y}px`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.color,
            opacity: p.life / p.maxLife,
          }}
        />
      ))}

      {/* ====== 得分弹跳 ====== */}
      {scorePopups.map(s => (
        <Text
          key={s.id}
          className="score-popup"
          style={{
            left: `${s.x}px`,
            top: `${s.y}px`,
            color: s.color,
            opacity: s.life / s.maxLife,
            transform: `scale(${1 + (1 - s.life / s.maxLife) * 0.2})`,
          }}
        >
          {s.text}
        </Text>
      ))}

      {/* ====== 收集提示 ====== */}
      {isCollecting && floatingAnomalies.length > 0 && (
        <View className="collect-hint">
          <Text className="hint-text">点击光点收集负熵</Text>
        </View>
      )}

      {/* ====== 进度里程碑 ====== */}
      {isCollecting && nextThreshold > entropy && (
        <View className="milestone-info">
          <Text className="milestone-text">下一阶段: {nextThreshold} 负熵</Text>
        </View>
      )}

      {/* ====== 旁白弹窗 ====== */}
      {showNarration && (
        <View className="narration-overlay" onClick={handleNarrationComplete}>
          <View className="narration-box">
            <Text className="narration-text">{currentNarration}</Text>
            <Text className="narration-hint">点击继续</Text>
          </View>
        </View>
      )}

      {/* ====== 对话弹窗 ====== */}
      {showDialogue && currentDialogues[dialogueIndex] && (
        <View className="dialogue-overlay" onClick={handleDialogueNext}>
          <View className="dialogue-box">
            <View className="dialogue-header">
              {getPortrait(currentDialogues[dialogueIndex].speaker) && (
                <Image
                  className="dialogue-portrait"
                  src={getPortrait(currentDialogues[dialogueIndex].speaker)!}
                  mode="aspectFill"
                />
              )}
              <View className={`dialogue-speaker ${currentDialogues[dialogueIndex].speaker === '旁白' ? 'narrator' : ''}`}>
                <Text className="speaker-name">{currentDialogues[dialogueIndex].speaker}</Text>
              </View>
            </View>
            <Text className="dialogue-text">{currentDialogues[dialogueIndex].text}</Text>
            <Text className="dialogue-hint">点击继续</Text>
          </View>
        </View>
      )}

      {/* ====== 选择弹窗 ====== */}
      {showChoice && (
        <View className="choice-overlay">
          <View className="choice-box">
            <Text className="choice-title">你如何选择？</Text>
            {currentChoices.map(choice => (
              <View key={choice.id} className="choice-item">
                <SciChoiceButton
                  label={choice.text}
                  onClick={(e) => {
                    e?.stopPropagation?.();
                    handleChoice(choice);
                  }}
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