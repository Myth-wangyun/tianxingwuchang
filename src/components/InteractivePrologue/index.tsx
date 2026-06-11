/**
 * 交互式序章组件
 * 完整实现《如常的一天》5个场景
 */
import { useState, useEffect, useCallback, useRef } from 'react';
import { View, Text, Image, ScrollView, Video } from '@tarojs/components';
import { 
  getSceneById, 
  SCENE_IMAGE_URLS,
} from '@/data/prologueScenes';
import { getCharacterPortrait, getSpeakerName as getPortraitName } from '@/data/characterPortraits';
import { getAnimationByScene, type CutsceneAnimation } from '@/data/cutsceneAnimations';
import { SciButton, SciChoiceButton } from '@/components/SciButton';
import './index.css';

// 类型定义
interface Dialogue {
  speaker: 'player' | 'narration' | 'system' | 'nurse' | 'patient' | 'guard' | 'stranger' | 'doctor' | 'linxiaoxiao' | 'zhangjianguo' | 'chenguohua';
  text: string;
  emotion?: 'normal' | 'worried' | 'surprised' | 'confused' | 'gentle' | 'serious' | 'mysterious';
}

interface Choice {
  id: string;
  label: string;
  icon?: string;
  next: string;
  resultDialogue?: Dialogue[];
}

interface Interaction {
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

interface VisualEffect {
  type: 'frost' | 'glitch' | 'shake' | 'scanline' | 'double_vision' | 'freeze_frame' | 'gray_haze' | 'energy_flow' | 'lights_flicker' | 'clock_reverse' | 'time_freeze' | 'sky_glitch' | 'echo_repeat';
  target?: string;
  duration?: number;
  intensity?: number;
}

// 说话人颜色映射
const speakerColors: Record<string, string> = {
  player: '#00ff88',
  narration: '#c0c0c0',
  system: '#00b4ff',
  nurse: '#ff88cc',
  patient: '#ffcc88',
  guard: '#88ccff',
  stranger: '#aaaaff',
  doctor: '#88ddff',
  linxiaoxiao: '#ff99dd',
  zhangjianguo: '#ddaa66',
  chenguohua: '#8888ff',
};

// 视觉效果组件
const VisualEffects: React.FC<{ effects: VisualEffect[], onEffectEnd?: () => void }> = ({ effects, onEffectEnd }) => {
  useEffect(() => {
    if (effects.length > 0 && effects[0].duration) {
      const timer = setTimeout(() => {
        onEffectEnd?.();
      }, effects[0].duration);
      return () => clearTimeout(timer);
    }
  }, [effects, onEffectEnd]);

  if (effects.length === 0) return null;

  const effect = effects[0];
  
  return (
    <View className={`visual-effect vfx-${effect.type}`}>
      {effect.type === 'double_vision' && (
        <View className="vfx-double-vision-content">
          <Text className="vfx-text vfx-text-1">10:32</Text>
          <Text className="vfx-text vfx-text-2">10:32</Text>
        </View>
      )}
      {effect.type === 'energy_flow' && (
        <View className="vfx-energy-particles">
          {[...Array(12)].map((_, i) => (
            <View key={i} className="vfx-particle" style={{ '--i': i } as Record<string, number>} />
          ))}
        </View>
      )}
    </View>
  );
};

// 场景背景组件
const SceneBackground: React.FC<{ imageKey: string }> = ({ imageKey }) => {
  const imageUrl = SCENE_IMAGE_URLS[imageKey] || SCENE_IMAGE_URLS.bedroom;
  
  return (
    <View className="scene-background">
      <Image
        className="scene-background__image"
        src={imageUrl}
        mode="aspectFill"
      />
      <View className="scene-background__overlay" />
    </View>
  );
};

// 时间位置显示
const TimeLocationBar: React.FC<{ time: string; location: string }> = ({ time, location }) => {
  return (
    <View className="time-location-bar">
      <View className="time-location-bar__time">
        <Text className="time-location-bar__time-text">{time}</Text>
      </View>
      <View className="time-location-bar__location">
        <Text className="time-location-bar__location-text">{location}</Text>
      </View>
    </View>
  );
};

// 对话气泡组件
const DialogueBubble: React.FC<{
  dialogue: Dialogue;
  onTap?: () => void;
}> = ({ dialogue, onTap }) => {
  const isNarration = dialogue.speaker === 'narration';
  const isSystem = dialogue.speaker === 'system';
  const color = speakerColors[dialogue.speaker] || '#ffffff';
  const portrait = getCharacterPortrait(dialogue.speaker);
  const displayName = getPortraitName(dialogue.speaker);

  return (
    <View 
      className={`dialogue-bubble ${isNarration ? 'dialogue-bubble--narration' : ''} ${isSystem ? 'dialogue-bubble--system' : ''}`}
      onClick={onTap}
    >
      {!isNarration && !isSystem && (
        <View className="dialogue-bubble__header">
          {portrait && (
            <View className="dialogue-bubble__avatar">
              <Image
                className="dialogue-bubble__avatar-img"
                src={portrait.portraitUrl}
                mode="aspectFill"
              />
            </View>
          )}
          <View className="dialogue-bubble__speaker" style={{ color }}>
            <Text className="dialogue-bubble__speaker-text">{displayName}</Text>
            {portrait && (
              <Text className="dialogue-bubble__title-text">{portrait.title}</Text>
            )}
          </View>
        </View>
      )}
      {(isNarration || isSystem) && (
        <View className="dialogue-bubble__speaker" style={{ color }}>
          <Text className="dialogue-bubble__speaker-text">{displayName}</Text>
        </View>
      )}
      <View className="dialogue-bubble__content">
        <Text className={`dialogue-bubble__text ${isSystem ? 'dialogue-bubble__text--system' : ''}`}>
          {dialogue.text}
        </Text>
      </View>
      {isSystem && (
        <View className="dialogue-bubble__system-indicator" />
      )}
    </View>
  );
};

// 过场动画覆盖层
const CutsceneOverlay: React.FC<{
  animation: CutsceneAnimation;
  onEnd: () => void;
}> = ({ animation, onEnd }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onEnd();
    }, animation.duration * 1000);
    return () => clearTimeout(timer);
  }, [animation, onEnd]);

  return (
    <View className="cutscene-overlay" onClick={onEnd}>
      <Video
        className="cutscene-video"
        src={animation.videoUrl}
        autoplay
        loop={false}
        controls={false}
        muted
        objectFit="cover"
      />
      <View className="cutscene-overlay__gradient" />
      <View className="cutscene-overlay__title">
        <Text className="cutscene-overlay__title-text">{animation.name}</Text>
      </View>
      <View className="cutscene-overlay__hint">
        <Text className="cutscene-overlay__hint-text">跳过</Text>
      </View>
    </View>
  );
};

// 计数交互组件
const CountInteraction: React.FC<{
  interaction: Interaction;
  onComplete: () => void;
}> = ({ interaction, onComplete }) => {
  const [count, setCount] = useState(0);
  const targetCount = interaction.count || 5;

  const handleTap = () => {
    if (count < targetCount) {
      const newCount = count + 1;
      setCount(newCount);
      if (newCount >= targetCount) {
        setTimeout(onComplete, 300);
      }
    }
  };

  return (
    <View className="interaction-count">
      <SciButton
        label={interaction.label}
        icon={interaction.icon}
        onClick={handleTap}
        countCurrent={count}
        countTarget={targetCount}
        variant="primary"
      />
    </View>
  );
};

// 长按交互组件
const HoldInteraction: React.FC<{
  interaction: Interaction;
  onComplete: () => void;
}> = ({ interaction, onComplete }) => {
  const [isHolding, setIsHolding] = useState(false);
  const [progress, setProgress] = useState(0);
  const duration = interaction.duration || 3000;
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const handleTouchStart = () => {
    setIsHolding(true);
    const startTime = Date.now();
    
    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min(elapsed / duration, 1);
      setProgress(newProgress);
      
      if (newProgress < 1) {
        timerRef.current = setTimeout(updateProgress, 16);
      } else {
        setIsHolding(false);
        onComplete();
      }
    };
    
    updateProgress();
  };

  const handleTouchEnd = () => {
    setIsHolding(false);
    setProgress(0);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  return (
    <View className="interaction-hold">
      <View
        className={`interaction-hold__button ${isHolding ? 'interaction-hold__button--active' : ''}`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
      >
        <View 
          className="interaction-hold__progress" 
          style={{ transform: `scaleX(${progress})` }}
        />
        <View className="interaction-hold__content">
          <Text className="interaction-hold__label">{interaction.label}</Text>
          <Text className="interaction-hold__hint">
            {isHolding ? '保持中...' : `长按 ${duration / 1000}秒`}
          </Text>
        </View>
      </View>
    </View>
  );
};

// 选择交互组件
const ChoiceInteraction: React.FC<{
  interaction: Interaction;
  onSelect: (choice: Choice) => void;
}> = ({ interaction, onSelect }) => {
  return (
    <View className="interaction-choices">
      <View className="interaction-choices__header">
        <Text className="interaction-choices__title">选择行动</Text>
      </View>
      <View className="interaction-choices__list">
        {interaction.choices?.map((choice) => (
          <SciChoiceButton
            key={choice.id}
            label={choice.label}
            icon={choice.icon}
            onClick={(e) => {
              e?.stopPropagation?.();
              onSelect(choice);
            }}
          />
        ))}
      </View>
    </View>
  );
};

// 主组件
interface Props {
  onComplete?: () => void;
}

const InteractivePrologue: React.FC<Props> = ({ onComplete }) => {
  const [currentSceneId, setCurrentSceneId] = useState<string>('scene1_oncall');
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [showInteractions, setShowInteractions] = useState(false);
  const [activeEffects, setActiveEffects] = useState<VisualEffect[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [activeAnimation, setActiveAnimation] = useState<CutsceneAnimation | null>(null);
  const scrollRef = useRef<any>(null);

  const currentScene = getSceneById(currentSceneId);

  // 自动滚动到底部 - 使用微信小程序兼容的方式
  const scrollToBottom = useCallback(() => {
    setTimeout(() => {
      if (scrollRef.current) {
        // 微信小程序兼容的滚动方式
        try {
          scrollRef.current?.setAttribute?.('scrollTop', 999999);
        } catch (e) {
          // 忽略错误
        }
      }
    }, 100);
  }, []);

  // 下一条对话
  const nextDialogue = useCallback(() => {
    if (isTyping) {
      setIsTyping(false);
      return;
    }

    const scene = getSceneById(currentSceneId);
    if (!scene) return;

    if (dialogueIndex < scene.dialogues.length - 1) {
      setDialogueIndex(dialogueIndex + 1);
      scrollToBottom();
    } else {
      setShowInteractions(true);
    }
  }, [currentSceneId, dialogueIndex, isTyping, scrollToBottom]);

  // 处理交互完成
  const handleInteractionComplete = useCallback((nextSceneId: string) => {
    // 检查过场动画
    const animations = getAnimationByScene(nextSceneId);
    if (animations.length > 0) {
      setActiveAnimation(animations[0]);
      setTimeout(() => {
        setActiveAnimation(null);
        const nextScene = getSceneById(nextSceneId);
        if (nextScene) {
          setCurrentSceneId(nextSceneId);
          setDialogueIndex(0);
          setShowInteractions(false);
          scrollToBottom();
        } else if (onComplete) {
          onComplete();
        }
      }, animations[0].duration * 1000);
      return;
    }
    const nextScene = getSceneById(nextSceneId);
    if (!nextScene) {
      // 序章结束，调用onComplete回调通知父组件
      if (onComplete) {
        onComplete();
      }
      return;
    }

    setCurrentSceneId(nextSceneId);
    setDialogueIndex(0);
    setShowInteractions(false);
    scrollToBottom();
  }, [scrollToBottom, onComplete]);

  // 处理选择
  const handleChoiceSelect = useCallback((choice: Choice) => {
    if (choice.resultDialogue && choice.resultDialogue.length > 0) {
      setTimeout(() => {
        if (choice.next) {
          handleInteractionComplete(choice.next);
        }
      }, 500);
    } else if (choice.next) {
      handleInteractionComplete(choice.next);
    }
  }, [handleInteractionComplete]);

  // 监听效果结束
  const handleEffectEnd = useCallback(() => {
    setActiveEffects([]);
  }, []);

  // 初始化场景效果
  useEffect(() => {
    if (currentScene?.effects && currentScene.effects.length > 0) {
      setActiveEffects(currentScene.effects);
    }
  }, [currentSceneId]);

  // 重置打字状态
  useEffect(() => {
    setIsTyping(true);
  }, [currentSceneId, dialogueIndex]);

  if (!currentScene) {
    return (
      <View className="interactive-prologue">
        <View className="interactive-prologue__error">
          <Text className="interactive-prologue__error-text">场景加载失败</Text>
        </View>
      </View>
    );
  }

  const currentDialogue = currentScene.dialogues[dialogueIndex];

  return (
    <View className="interactive-prologue">
      {/* 过场动画覆盖层 */}
      {activeAnimation && (
        <CutsceneOverlay
          animation={activeAnimation}
          onEnd={() => setActiveAnimation(null)}
        />
      )}

      {/* 场景背景 */}
      <SceneBackground imageKey={currentScene.imageKey} />

      {/* 视觉效果层 */}
      <View className="visual-effects-layer">
        <VisualEffects effects={activeEffects} onEffectEnd={handleEffectEnd} />
      </View>

      {/* 内容层 */}
      <View className="prologue-content">
        {/* 时间地点栏 */}
        <TimeLocationBar time={currentScene.time} location={currentScene.location} />

        {/* 场景描述 */}
        {currentScene.description && (
          <View className="scene-description">
            <Text className="scene-description__text">{currentScene.description}</Text>
          </View>
        )}

        {/* 对话区域 */}
        <ScrollView
          ref={scrollRef}
          className="dialogue-area"
          scrollY
          enhanced
          showScrollbar={false}
        >
          {/* 当前位置之前的对话 */}
          {currentScene.dialogues.slice(0, dialogueIndex).map((d, i) => (
            <DialogueBubble key={i} dialogue={d} />
          ))}

          {/* 当前对话 - 点击推进 */}
          {currentDialogue && (
            <View
              className="dialogue-area__current"
              onClick={(e) => {
                e?.stopPropagation?.();
                if (isTyping) {
                  setIsTyping(false);
                } else if (!showInteractions) {
                  nextDialogue();
                }
              }}
            >
              <DialogueBubble dialogue={currentDialogue} />
            </View>
          )}

          {/* 交互区域 */}
          {showInteractions && currentScene.interactions.length > 0 && (
            <View className="interactions-container" onClick={(e) => e?.stopPropagation?.()}>
              {/* 点击交互 */}
              {currentScene.interactions.map((interaction) => {
                if (interaction.type === 'tap') {
                  return (
                    <View key={interaction.id} className="interaction-tap">
                      <SciButton
                        label={interaction.label}
                        icon={interaction.icon}
                        onClick={(e) => {
                            e?.stopPropagation?.();
                            // 如果有结果对话，先展示再继续
                            if (interaction.resultDialogue && interaction.resultDialogue.length > 0) {
                              // 将结果对话添加到下一个场景或直接推进
                              if (interaction.onComplete) {
                                handleInteractionComplete(interaction.onComplete);
                              }
                            } else if (interaction.onComplete) {
                              handleInteractionComplete(interaction.onComplete);
                            }
                          }}
                        variant="primary"
                        size="large"
                      />
                    </View>
                  );
                }
                
                if (interaction.type === 'hold') {
                  return (
                    <HoldInteraction
                      key={interaction.id}
                      interaction={interaction}
                      onComplete={() => {
                        if (interaction.onComplete) {
                          handleInteractionComplete(interaction.onComplete);
                        }
                      }}
                    />
                  );
                }
                
                if (interaction.type === 'count') {
                  return (
                    <CountInteraction
                      key={interaction.id}
                      interaction={interaction}
                      onComplete={() => {
                        if (interaction.onComplete) {
                          handleInteractionComplete(interaction.onComplete);
                        }
                      }}
                    />
                  );
                }
                
                if (interaction.type === 'choice') {
                  return (
                    <ChoiceInteraction
                      key={interaction.id}
                      interaction={interaction}
                      onSelect={handleChoiceSelect}
                    />
                  );
                }
                
                return null;
              })}
            </View>
          )}

          {/* 底部占位 */}
          <View className="dialogue-area__bottom" />
        </ScrollView>

        {/* 继续提示 */}
        {!showInteractions && (
          <View className="continue-hint">
            <Text className="continue-hint__text">
              {isTyping ? '点击跳过' : '点击继续'}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default InteractivePrologue;
