/**
 * 游戏主界面 - 第一章
 * 性能优化版：CSS3动画驱动，取消JS逐帧setState
 */
import { View, Text, Image } from '@tarojs/components';
import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import Taro from '@tarojs/taro';
import { getPhaseById, type GamePhase, type Dialogue, type Choice } from '@/data/transition';
import { characterPortraits, getSpeakerName } from '@/data/characterPortraits';
import SciChoiceButton from '@/components/SciButton';
import './index.css';

// ====== 类型定义 ======

interface FloatingAnomaly {
  id: string;
  x: number;
  startDelay: number;   // CSS动画延时
  duration: number;     // CSS动画时长（秒）
  size: number;
  type: 'normal' | 'rare' | 'boss';
  behavior: 'drift' | 'wobble' | 'fast' | 'pulse' | 'escape';
  opacity: number;
  hue: number;
  phase: number;
}

type ParticleBurst = {
  id: string;
  x: number;
  y: number;
  color: string;
  count: number;
  timestamp: number;
};

type ScorePopup = {
  id: string;
  x: number;
  y: number;
  text: string;
  color: string;
  timestamp: number;
};

// ====== 常量 ======

const ANOMALY_COLORS = {
  normal: { base: '#64c8ff', glow: 'rgba(100,200,255,0.5)' },
  rare: { base: '#c864ff', glow: 'rgba(200,100,255,0.7)' },
  boss: { base: '#ff6464', glow: 'rgba(255,100,100,0.8)' },
};

const COMBO_THRESHOLDS = [3, 5, 10, 15, 25, 40];
const COMBO_MULTIPLIERS = [1.2, 1.5, 2.0, 2.5, 3.5, 5.0];
const COMBO_NAMES = ['连击', '小爆发', '能量涌', '异常共鸣', '熵潮', '负熵风暴'];
const COMBO_COLORS = ['#64c8ff', '#64ff9f', '#ffc864', '#ff6464', '#c864ff', '#ff64c8'];

// 生成唯一ID（轻量）
let _idSeq = 0;
const uid = () => `a_${++_idSeq}`;

// 行为 → CSS class映射
const BEHAVIOR_CLASS: Record<string, string> = {
  drift: 'anim-drift',
  wobble: 'anim-wobble',
  fast: 'anim-fast',
  pulse: 'anim-pulse',
  escape: 'anim-escape',
};

const WINDOW_WIDTH = Taro.getSystemInfoSync().windowWidth;

export default function GamePage() {
  // ====== 核心游戏状态（低频更新） ======
  const [entropy, setEntropy] = useState(0);
  const [currentPhaseId, setCurrentPhaseId] = useState('intro');
  const [showNarration, setShowNarration] = useState(false);
  const [showDialogue, setShowDialogue] = useState(false);
  const [showChoice, setShowChoice] = useState(false);
  const [currentNarration, setCurrentNarration] = useState('');
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [currentDialogues, setCurrentDialogues] = useState<Dialogue[]>([]);
  const [currentChoices, setCurrentChoices] = useState<Choice[]>([]);
  const [isCollecting, setIsCollecting] = useState(true);
  const [collectedCount, setCollectedCount] = useState(0);

  // ====== 玩法反馈状态（高频，但只短暂显示） ======
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [particleBursts, setParticleBursts] = useState<ParticleBurst[]>([]);
  const [scorePopups, setScorePopups] = useState<ScorePopup[]>([]);
  const [screenShake, setScreenShake] = useState(0);
  const [intensityLevel, setIntensityLevel] = useState(0);
  const [comboFlash, setComboFlash] = useState<{ text: string; active: boolean; color: string }>({ text: '', active: false, color: '' });

  // 组合动画标记（用于触发CSS动画重新播放）
  const [rippleKey, setRippleKey] = useState(0);
  const [shakeTick, setShakeTick] = useState(0);

  // ====== BGM ======
  const audioRef = useRef<Taro.InnerAudioContext | null>(null);
  const [bgmPlaying, setBgmPlaying] = useState(true);

  // ====== 异常列表（高频更新但使用CSS动画，无需逐帧setState） ======
  const [anomalies, setAnomalies] = useState<FloatingAnomaly[]>([]);
  const comboRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ====== 背景强度 ======
  useEffect(() => {
    const level = entropy < 100 ? 0
      : entropy < 300 ? 1
      : entropy < 500 ? 2
      : entropy < 1000 ? 3
      : entropy < 2000 ? 4
      : 5;
    setIntensityLevel(level);
  }, [entropy]);

  // ====== 生成单个异常 ======
  const createAnomaly = useCallback((): FloatingAnomaly => {
    const types: ('normal' | 'rare' | 'boss')[] = ['normal', 'normal', 'normal', 'normal', 'rare'];
    const type = Math.random() < 0.02 ? 'boss' : types[Math.floor(Math.random() * types.length)];
    const behaviors: ('drift' | 'wobble' | 'fast' | 'pulse' | 'escape')[] = ['drift', 'wobble', 'fast', 'pulse'];
    const behavior = type === 'boss' ? 'escape' : behaviors[Math.floor(Math.random() * behaviors.length)];

    // 根据类型和行为的动画时间
    const durationMap: Record<string, [number, number]> = {
      drift: [5, 9], wobble: [6, 10], fast: [2.5, 4.5],
      pulse: [7, 12], escape: [4, 7],
    };
    const [dMin, dMax] = durationMap[behavior] || [5, 9];
    const sizeMap = { normal: 18 + Math.random() * 12, rare: 30 + Math.random() * 15, boss: 50 + Math.random() * 20 };

    return {
      id: uid(),
      x: Math.random() * WINDOW_WIDTH,
      startDelay: Math.random() * 0.5,
      duration: dMin + Math.random() * (dMax - dMin),
      size: sizeMap[type],
      type, behavior, opacity: 0.5 + Math.random() * 0.5,
      hue: type === 'rare' ? 280 : type === 'boss' ? 0 : 180 + Math.random() * 60,
      phase: Math.random() * Math.PI * 2,
    };
  }, []);

  // ====== 生成异常批次 ======
  const spawnBatch = useCallback((count: number) => {
    setAnomalies(prev => [...prev, ...Array.from({ length: count }, () => createAnomaly())]);
    // 清理超出上限的异常（CSS动画结束的会自动移除，这里防止堆积）
    setAnomalies(prev => {
      if (prev.length > 40) return prev.slice(-30);
      return prev;
    });
  }, [createAnomaly]);

  // ====== 初始化异常生成 ======
  useEffect(() => {
    if (!isCollecting) return;
    const initialCount = 4 + intensityLevel * 2;
    setAnomalies(Array.from({ length: initialCount }, () => createAnomaly()));

    const interval = setInterval(() => {
      const batchSize = 1 + Math.floor(Math.random() * (1 + intensityLevel));
      spawnBatch(batchSize);
    }, Math.max(900, 2500 - intensityLevel * 250));

    return () => clearInterval(interval);
  }, [isCollecting, intensityLevel, createAnomaly, spawnBatch]);

  // ====== 清理动画结束的异常（定时清理） ======
  useEffect(() => {
    if (!isCollecting) return;
    // 根据最慢的动画时长清理
    const cleanup = setInterval(() => {
      setAnomalies(prev => {
        if (prev.length <= 6 + intensityLevel * 2) return prev;
        // 移除最旧的一些
        return prev.slice(-20);
      });
    }, 3000);
    return () => clearInterval(cleanup);
  }, [isCollecting, intensityLevel]);

  // ====== 连击系统 ======
  const resetCombo = useCallback(() => {
    comboRef.current = 0;
    setCombo(0);
    setComboFlash({ text: '', active: false, color: '' });
  }, []);

  const getComboMultiplier = useCallback((c: number): number => {
    for (let i = COMBO_THRESHOLDS.length - 1; i >= 0; i--) {
      if (c >= COMBO_THRESHOLDS[i]) return COMBO_MULTIPLIERS[i];
    }
    return 1;
  }, []);

  const handleCombo = useCallback(() => {
    const newCombo = comboRef.current + 1;
    comboRef.current = newCombo;
    setCombo(newCombo);
    if (newCombo > maxCombo) setMaxCombo(newCombo);

    // 重置超时
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => resetCombo(), 2000);

    // 连击阈值特效
    for (let i = COMBO_THRESHOLDS.length - 1; i >= 0; i--) {
      if (newCombo >= COMBO_THRESHOLDS[i]) {
        setComboFlash({ text: `${COMBO_NAMES[i]} x${newCombo}`, active: true, color: COMBO_COLORS[i] });
        setTimeout(() => setComboFlash(prev => ({ ...prev, active: false })), 1500);
        break;
      }
    }
  }, [maxCombo, resetCombo]);

  // ====== 收集异常 ======
  const handleCollectAnomaly = useCallback((anomaly: FloatingAnomaly) => {
    // 立即移除（视觉上消失）
    setAnomalies(prev => prev.filter(a => a.id !== anomaly.id));

    // 连击
    handleCombo();
    const mult = getComboMultiplier(comboRef.current);

    // 收益
    const baseGain = anomaly.type === 'boss' ? 50 : anomaly.type === 'rare' ? 20 : 5;
    const gained = Math.round(baseGain * mult);

    setEntropy(prev => {
      setCollectedCount(c => c + 1);
      return prev + gained;
    });

    // 粒子爆发 + 得分弹跳
    const color = ANOMALY_COLORS[anomaly.type].base;
    const bid = uid();
    const pY = 300; // CSS动画驱动位置不可知，使用屏幕中下区域
    setParticleBursts(prev => [...prev.slice(-5), { id: bid, x: anomaly.x, y: pY, color, count: anomaly.type === 'boss' ? 24 : 12, timestamp: Date.now() }]);
    setScorePopups(prev => [...prev.slice(-3), {
      id: uid(), x: anomaly.x + (Math.random() - 0.5) * 30, y: pY - 10,
      text: mult > 1 ? `+${gained} (x${mult.toFixed(1)})` : `+${gained}`,
      color, timestamp: Date.now(),
    }]);

    // 屏幕震动
    if (anomaly.type === 'boss') { setScreenShake(8); setShakeTick(t => t + 1); }
    else if (anomaly.type === 'rare') { setScreenShake(3); setShakeTick(t => t + 1); }

    // 涟漪
    setRippleKey(k => k + 1);
  }, [handleCombo, getComboMultiplier]);

  const handleAnomalyClick = useCallback((anomaly: FloatingAnomaly) => {
    if (!isCollecting) return;
    handleCollectAnomaly(anomaly);
  }, [isCollecting, handleCollectAnomaly]);

  // ====== 监听负熵阈值 ======
  // 当前阶段引用（用ref避免effect重新触发）
  const phaseRef = useRef<GamePhase | null>(null);
  const currentPhase = getPhaseById(currentPhaseId);
  phaseRef.current = currentPhase || null;

  useEffect(() => {
    const phase = phaseRef.current;
    if (!phase || phase.type !== 'free_collect') return;

    if (phase.triggerEntropy && phase.triggerEntropy > 0 && entropy >= phase.triggerEntropy) {
      setIsCollecting(false);

      const nextPhase = getPhaseById(phase.nextPhase);
      if (nextPhase) {
        setCurrentPhaseId(phase.nextPhase);
        setTimeout(() => doTriggerPhase(nextPhase), 500);
      }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entropy]);

  // ====== 阶段触发（使用 ref+callback 避免重复渲染问题） ======
  const doTriggerPhase = useCallback((phase: GamePhase) => {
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
    const phase = phaseRef.current;
    if (!phase) return;
    const nextPhase = getPhaseById(phase.nextPhase);
    if (nextPhase) {
      setCurrentPhaseId(nextPhase.id);
      doTriggerPhase(nextPhase);
    }
  }, [doTriggerPhase]);

  // ====== 对话下一步 ======
  const handleDialogueNext = useCallback(() => {
    if (dialogueIndex < currentDialogues.length - 1) {
      setDialogueIndex(prev => prev + 1);
    } else {
      setShowDialogue(false);
      const phase = phaseRef.current;
      if (!phase) return;
      const nextPhase = getPhaseById(phase.nextPhase);
      if (nextPhase) {
        setCurrentPhaseId(nextPhase.id);
        setTimeout(() => doTriggerPhase(nextPhase), 300);
      }
    }
  }, [dialogueIndex, currentDialogues, doTriggerPhase]);

  // ====== 选择处理 ======
  const handleChoice = useCallback((choice: Choice) => {
    setShowChoice(false);
    const effect = choice.effect;
    const entropyChange = effect?.entropyChange;
    if (entropyChange !== undefined) {
      setEntropy(prev => prev + entropyChange);
    }
    const phase = phaseRef.current;
    if (!phase) return;
    const nextPhase = getPhaseById(phase.nextPhase);
    if (nextPhase) {
      setCurrentPhaseId(nextPhase.id);
      setTimeout(() => doTriggerPhase(nextPhase), 400);
    }
  }, [doTriggerPhase]);

  // ====== 下一个阈值 ======
  const nextThreshold = useMemo(() => {
    const phase = phaseRef.current;
    if (!phase || !phase.triggerEntropy) return entropy + 100;
    return phase.triggerEntropy;
  }, [currentPhaseId, entropy]);

  const progressPercent = useMemo(() => {
    const target = nextThreshold || 1;
    return Math.min(100, (entropy / target) * 100);
  }, [entropy, nextThreshold]);

  // ====== 立绘 ======
  const getPortrait = useCallback((speaker: string) => {
    if (speaker === '旁白') return null;
    const name = getSpeakerName(speaker);
    const portrait = characterPortraits[name];
    return portrait ? portrait.url : null;
  }, []);

  // ====== 渲染：震动效果 ======
  const shakeStyle = useMemo(() => {
    if (screenShake <= 0) return undefined;
    return {
      transform: `translate(${Math.sin(Date.now() * 0.05) * screenShake}px, ${Math.cos(Date.now() * 0.07) * screenShake * 0.5}px)`,
      transition: 'transform 0.05s',
    } as React.CSSProperties;
  }, [screenShake, shakeTick]);

  // ====== 屏幕震动衰减 ======
  useEffect(() => {
    if (screenShake <= 0) return;
    const timer = setInterval(() => {
      setScreenShake(prev => Math.max(0, prev - 0.5));
    }, 50);
    return () => clearInterval(timer);
  }, [screenShake > 0]);

  // ====== BGM ======
  useEffect(() => {
    const audio = Taro.createInnerAudioContext();
    audio.src = 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/proxy_9e8c4ce9?sign=1783790827-54ef11a0c1-0-16924bde227334fd93b328b3b5980b43ce1ab32f1376b1237fddb94805577af';
    audio.autoplay = true;
    audio.loop = true;
    audio.volume = 0.4;
    audioRef.current = audio;

    // H5 autoplay 可能被拦截，首次交互恢复
    const handleFirstTap = () => {
      if (audio.paused) { try { audio.play(); } catch {} }
    };
    document.addEventListener?.('click', handleFirstTap, { once: true });

    return () => {
      document.removeEventListener?.('click', handleFirstTap);
      audio.stop();
      audio.destroy();
      audioRef.current = null;
    };
  }, []);

  const toggleBgm = useCallback(() => {
    if (!audioRef.current) return;
    setBgmPlaying(prev => {
      if (prev) audioRef.current?.pause();
      else { try { audioRef.current?.play(); } catch {} }
      return !prev;
    });
  }, []);

  // ====== 清理过期的粒子爆发和弹跳文字 ======
  useEffect(() => {
    if (particleBursts.length === 0 && scorePopups.length === 0) return;
    const timer = setTimeout(() => {
      setParticleBursts(prev => prev.filter(p => Date.now() - p.timestamp < 800));
      setScorePopups(prev => prev.filter(s => Date.now() - s.timestamp < 1000));
    }, 500);
    return () => clearTimeout(timer);
  }, [particleBursts.length, scorePopups.length]);

  // ====== 渲染 ======
  return (
    <View className="game-page" style={shakeStyle}>
      {/* 背景层 */}
      <View className={`bg-layer bg-level-${intensityLevel}`}>
        <View className="bg-stars" />
        <View className="bg-mist" />
        {intensityLevel >= 2 && <View className="bg-grid" />}
        {intensityLevel >= 3 && <View className="bg-streams" />}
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
          <View className="bgm-btn" onClick={() => { toggleBgm(); }}>
            <Text className={`bgm-icon ${bgmPlaying ? 'playing' : 'muted'}`}>
              {bgmPlaying ? '♪' : '♪'}
            </Text>
            <View className={`bgm-indicator ${bgmPlaying ? 'on' : 'off'}`} />
          </View>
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
      {comboFlash.active && (
        <View className="combo-flash">
          <Text className="combo-flash-text" style={{ color: comboFlash.color }}>
            {comboFlash.text}
          </Text>
        </View>
      )}

      {/* ====== 涟漪效果 ====== */}
      {rippleKey > 0 && (
        <View key={rippleKey} className="ripple" />
      )}

      {/* ====== 漂浮异常（CSS动画驱动，无JS逐帧） ====== */}
      <View className="anomaly-container">
        {anomalies.map(anomaly => {
          const colors = ANOMALY_COLORS[anomaly.type];
          const behaviorClass = BEHAVIOR_CLASS[anomaly.behavior] || 'anim-drift';
          const size = anomaly.size;

          return (
            <View
              key={anomaly.id}
              className={`anomaly anomaly-${anomaly.type} ${behaviorClass}`}
              style={{
                left: `${anomaly.x}px`,
                top: `-${size}px`,
                width: `${size}px`,
                height: `${size}px`,
                opacity: anomaly.opacity,
                animationDuration: `${anomaly.duration}s`,
                animationDelay: `${anomaly.startDelay}s`,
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

      {/* ====== 粒子爆发层（CSS动画） ====== */}
      {particleBursts.map(burst => (
        <View key={burst.id} className="particle-burst"
          style={{ left: `${burst.x}px`, top: `${burst.y}px` }}
        >
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (Math.PI * 2 / 12) * i;
            const dist = 30 + Math.random() * 40;
            return (
              <View
                key={i}
                className="burst-particle"
                style={{
                  '--tx': `${Math.cos(angle) * dist}px`,
                  '--ty': `${Math.sin(angle) * dist}px`,
                  background: i % 3 === 0 ? '#fff' : burst.color,
                  width: `${2 + Math.random() * 4}px`,
                  height: `${2 + Math.random() * 4}px`,
                  animationDelay: `${Math.random() * 0.1}s`,
                } as React.CSSProperties}
              />
            );
          })}
        </View>
      ))}

      {/* ====== 得分弹跳 ====== */}
      {scorePopups.map(s => (
        <Text
          key={s.id}
          className="score-popup"
          style={{ left: `${s.x}px`, top: `${s.y}px`, color: s.color }}
        >
          {s.text}
        </Text>
      ))}

      {/* ====== 收集提示 ====== */}
      {isCollecting && (
        <View className="collect-hint">
          <Text className="hint-text">点击光点收集负熵</Text>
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