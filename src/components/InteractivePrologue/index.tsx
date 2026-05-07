import { View, Text } from '@tarojs/components';
import { useState, useEffect, useCallback } from 'react';
import Taro from '@tarojs/taro';
import { Button } from '@/components/ui/button';
import { useGameStore } from '@/store/gameStore';
import {
  getSceneById,
  getNextSceneId,
  prologueScenes,
  PrologueDialogue,
  PrologueInteraction,
  PrologueEffect,
} from '@/data/prologue';
import './index.css';

interface Props {
  onComplete?: () => void;
}

/**
 * 交互式序章页面
 */
const InteractivePrologue: React.FC<Props> = ({ onComplete }) => {
  const gameStore = useGameStore();
  const [currentSceneId, setCurrentSceneId] = useState<string>('scene1_wakeup');
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showInteractions, setShowInteractions] = useState(false);
  const [tapCount, setTapCount] = useState(0);
  const [holdProgress, setHoldProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [holdTimer, setHoldTimer] = useState<NodeJS.Timeout | null>(null);
  const [effects, setEffects] = useState<PrologueEffect[]>([]);
  const [frostProgress, setFrostProgress] = useState(0);
  const [isGlitching, setIsGlitching] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  const currentScene = getSceneById(currentSceneId);

  // 打字机效果
  const typeText = useCallback((text: string, callback?: () => void) => {
    setIsTyping(true);
    setDisplayedText('');
    let index = 0;
    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
        setIsTyping(false);
        callback?.();
      }
    }, 50);
    return timer;
  }, []);

  // 处理效果
  const processEffects = useCallback((sceneEffects: PrologueEffect[]) => {
    if (!sceneEffects || sceneEffects.length === 0) return;

    setEffects(sceneEffects);

    sceneEffects.forEach((effect) => {
      switch (effect.type) {
        case 'frost':
          // 霜冻效果
          let frostVal = 0;
          const frostInterval = setInterval(() => {
            frostVal += 5;
            setFrostProgress(Math.min(frostVal, 100));
            if (frostVal >= 100) {
              clearInterval(frostInterval);
            }
          }, 100);
          break;
        case 'glitch':
          // 故障效果
          setIsGlitching(true);
          setTimeout(() => setIsGlitching(false), effect.duration || 300);
          break;
        case 'shake':
          // 震动效果
          setIsShaking(true);
          setTimeout(() => setIsShaking(false), effect.duration || 500);
          break;
      }
    });
  }, []);

  // 进入场景
  const enterScene = useCallback((sceneId: string) => {
    const scene = getSceneById(sceneId);
    if (!scene) {
      console.error('Scene not found:', sceneId);
      return;
    }

    setCurrentSceneId(sceneId);
    setDialogueIndex(0);
    setShowInteractions(false);
    setTapCount(0);
    setHoldProgress(0);
    setFrostProgress(0);
    setEffects([]);

    // 处理场景效果
    if (scene.effects && scene.effects.length > 0) {
      processEffects(scene.effects);
    }

    // 处理对话
    if (scene.dialogues && scene.dialogues.length > 0) {
      const firstDialogue = scene.dialogues[0];
      typeText(firstDialogue.text, () => {
        if (scene.dialogues!.length > 1) {
          setDialogueIndex(1);
        } else if (scene.interactions && scene.interactions.length > 0) {
          setShowInteractions(true);
        } else {
          // 自动进入下一个场景
          const nextId = getNextSceneId(sceneId);
          if (nextId) {
            setTimeout(() => enterScene(nextId), 500);
          } else {
            // 序章结束
            handlePrologueComplete();
          }
        }
      });
    } else if (scene.interactions && scene.interactions.length > 0) {
      setShowInteractions(true);
    } else {
      // 自动进入下一个场景
      const nextId = getNextSceneId(sceneId);
      if (nextId) {
        setTimeout(() => enterScene(nextId), 500);
      } else {
        handlePrologueComplete();
      }
    }
  }, [typeText, processEffects]);

  // 处理对话点击（打字机加速）
  const handleDialogueClick = () => {
    if (isTyping) {
      // 加速打字
      if (currentScene?.dialogues && currentScene.dialogues[dialogueIndex]) {
        setDisplayedText(currentScene.dialogues[dialogueIndex].text);
        setIsTyping(false);
      }
    } else {
      // 进入下一个对话或显示交互
      if (currentScene?.dialogues && dialogueIndex < currentScene.dialogues.length - 1) {
        const nextIndex = dialogueIndex + 1;
        setDialogueIndex(nextIndex);
        const nextDialogue = currentScene.dialogues[nextIndex];
        typeText(nextDialogue.text, () => {
          if (nextIndex < currentScene.dialogues!.length - 1) {
            // 继续下一个对话
          } else if (currentScene.interactions && currentScene.interactions.length > 0) {
            setShowInteractions(true);
          } else {
            // 自动进入下一个场景
            const nextId = getNextSceneId(currentSceneId);
            if (nextId) {
              setTimeout(() => enterScene(nextId), 500);
            } else {
              handlePrologueComplete();
            }
          }
        });
      } else if (currentScene?.interactions && currentScene.interactions.length > 0) {
        setShowInteractions(true);
      } else {
        // 自动进入下一个场景
        const nextId = getNextSceneId(currentSceneId);
        if (nextId) {
          setTimeout(() => enterScene(nextId), 500);
        } else {
          handlePrologueComplete();
        }
      }
    }
  };

  // 处理交互
  const handleInteraction = (interaction: PrologueInteraction) => {
    switch (interaction.type) {
      case 'tap':
        // 处理结果对话
        if (interaction.result) {
          const nextId = getNextSceneId(currentSceneId);
          if (nextId) {
            setTimeout(() => enterScene(nextId), 500);
          }
        } else if (interaction.onComplete) {
          enterScene(interaction.onComplete);
        } else {
          const nextId = getNextSceneId(currentSceneId);
          if (nextId) {
            setTimeout(() => enterScene(nextId), 500);
          }
        }
        break;

      case 'count':
        // 计数型交互
        const newCount = tapCount + 1;
        setTapCount(newCount);
        if (newCount >= (interaction.count || 1)) {
          // 完成
          if (interaction.result) {
            enterScene(interaction.onComplete || getNextSceneId(currentSceneId) || '');
          } else if (interaction.onComplete) {
            enterScene(interaction.onComplete);
          }
        }
        break;

      case 'hold':
        // 长按型交互
        setIsHolding(true);
        const duration = interaction.duration || 1000;
        let progress = 0;
        const interval = setInterval(() => {
          progress += 100;
          setHoldProgress(Math.min((progress / duration) * 100, 100));
          if (progress >= duration) {
            clearInterval(interval);
            setIsHolding(false);
            setHoldProgress(0);
            if (interaction.onComplete) {
              enterScene(interaction.onComplete);
            }
          }
        }, 100);
        setHoldTimer(interval);
        break;

      case 'choice':
        // 选择型交互暂不处理，等待子选项点击
        break;
    }
  };

  // 处理选择
  const handleChoice = (_choiceId: string, nextSceneId: string) => {
    enterScene(nextSceneId);
  };

  // 释放长按
  const handleHoldRelease = () => {
    if (holdTimer) {
      clearInterval(holdTimer);
      setHoldTimer(null);
    }
    setIsHolding(false);
    setHoldProgress(0);
  };

  // 序章完成
  const handlePrologueComplete = () => {
    // 给予初始奖励
    gameStore.resources.negentropy += 50;
    gameStore.currentChapter = 'chapter1';

    // 解锁第一个能力
    const ability1 = gameStore.abilities.find((a) => a.id === 1);
    if (ability1 && !ability1.unlocked) {
      ability1.unlocked = true;
    }

    Taro.showToast({
      title: '序章完成',
      icon: 'success',
      duration: 1500,
    });

    setTimeout(() => {
      onComplete?.();
      Taro.switchTab({
        url: '/pages/index/index',
      });
    }, 1500);
  };

  // 获取当前对话
  const getCurrentDialogue = (): PrologueDialogue | null => {
    if (!currentScene?.dialogues) return null;
    return currentScene.dialogues[dialogueIndex] || null;
  };

  // 获取说话者名称
  const getSpeakerName = (speaker: string): string => {
    switch (speaker) {
      case 'player':
        return '你';
      case 'narration':
        return '';
      case 'system':
        return '系统';
      default:
        return speaker;
    }
  };

  // 获取说话者颜色
  const getSpeakerColor = (speaker: string): string => {
    switch (speaker) {
      case 'player':
        return '#3b82f6';
      case 'system':
        return '#f59e0b';
      default:
        return '#94a3b8';
    }
  };

  // 初始化
  useEffect(() => {
    if (prologueScenes.length > 0) {
      enterScene('scene1_wakeup');
    }
  }, []);

  // 组件卸载时清理
  useEffect(() => {
    return () => {
      if (holdTimer) {
        clearInterval(holdTimer);
      }
    };
  }, [holdTimer]);

  if (!currentScene) {
    return (
      <View className="min-h-full bg-black flex items-center justify-center">
        <Text className="text-white">加载中...</Text>
      </View>
    );
  }

  return (
    <View
      className={`min-h-full bg-gradient-to-b from-slate-900 to-slate-800 relative ${
        isGlitching ? 'prologue-glitch' : ''
      } ${isShaking ? 'prologue-shake' : ''}`}
      onTouchStart={handleHoldRelease}
      onTouchEnd={handleHoldRelease}
    >
      {/* 顶部场景信息 */}
      <View className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black to-transparent z-20" style={{ opacity: 0.8 }}>
        <View className="flex items-center justify-between">
          <Text className="text-amber-400 text-sm font-semibold">{currentScene.title}</Text>
          <Text className="text-slate-400 text-xs">{currentScene.time}</Text>
        </View>
        <Text className="text-slate-500 text-xs mt-1">{currentScene.location}</Text>
      </View>

      {/* 场景描述 */}
      {currentScene.description && !showInteractions && (
        <View className="absolute top-24 left-4 right-4 z-10">
          <Text className="text-slate-400 text-sm leading-relaxed">{currentScene.description}</Text>
        </View>
      )}

      {/* 视觉效果层 */}
      {effects.some((e) => e.type === 'frost') && (
        <View
          className="absolute inset-0 pointer-events-none z-30"
          style={{
            background: `linear-gradient(180deg, rgba(200,220,255,${frostProgress / 200}) 0%, rgba(180,200,255,${frostProgress / 150}) 100%)`,
          }}
        >
          {/* 霜花效果 */}
          {frostProgress > 30 && (
            <View className="absolute top-0 left-0 w-full h-full frost-overlay" />
          )}
        </View>
      )}

      {/* 对话区域 */}
      <View
        className="absolute bottom-32 left-0 right-0 px-4 z-20"
        onClick={handleDialogueClick}
      >
        {currentScene.dialogues && currentScene.dialogues.length > 0 && (
          <View className="bg-slate-800 backdrop-blur rounded-xl p-4 border border-slate-700" style={{ opacity: 0.9 }}>
            {getCurrentDialogue() && (
              <>
                <View className="flex items-center gap-2 mb-2">
                  <View
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: getSpeakerColor(getCurrentDialogue()!.speaker) }}
                  />
                  <Text
                    className="text-sm font-semibold"
                    style={{ color: getSpeakerColor(getCurrentDialogue()!.speaker) }}
                  >
                    {getSpeakerName(getCurrentDialogue()!.speaker)}
                  </Text>
                </View>
                <Text className="text-white text-base leading-relaxed">
                  {displayedText}
                  {isTyping && (
                    <Text className="text-slate-400">▌</Text>
                  )}
                </Text>
                {isTyping === false && dialogueIndex < (currentScene.dialogues?.length || 0) - 1 && (
                  <Text className="text-slate-500 text-xs mt-2 text-right">点击继续</Text>
                )}
              </>
            )}
          </View>
        )}
      </View>

      {/* 交互区域 */}
      {showInteractions && currentScene.interactions && (
        <View className="absolute bottom-8 left-4 right-4 z-20 space-y-3">
          {currentScene.interactions.map((interaction) => (
            <InteractionButton
              key={interaction.id}
              interaction={interaction}
              tapCount={tapCount}
              holdProgress={holdProgress}
              isHolding={isHolding}
              onInteraction={handleInteraction}
              onChoice={handleChoice}
            />
          ))}
        </View>
      )}
    </View>
  );
};

/**
 * 交互按钮组件
 */
interface InteractionButtonProps {
  interaction: PrologueInteraction;
  tapCount: number;
  holdProgress: number;
  isHolding: boolean;
  onInteraction: (interaction: PrologueInteraction) => void;
  onChoice: (choiceId: string, nextSceneId: string) => void;
}

const InteractionButton: React.FC<InteractionButtonProps> = ({
  interaction,
  tapCount,
  holdProgress,
  isHolding,
  onInteraction,
  onChoice,
}) => {
  // 渲染普通按钮
  if (interaction.type !== 'choice') {
    return (
      <View className="relative">
        <Button
          onClick={() => onInteraction(interaction)}
          disabled={isHolding}
          className={`w-full h-14 bg-gradient-to-r from-amber-600 to-orange-600 text-white font-semibold rounded-xl ${
            isHolding ? 'opacity-70' : ''
          }`}
        >
          <View className="flex flex-col items-center">
            <Text>{interaction.label}</Text>
            {interaction.description && (
              <Text className="text-xs text-amber-200">{interaction.description}</Text>
            )}
            {interaction.type === 'count' && (
              <Text className="text-xs text-amber-200">
                {tapCount}/{interaction.count}次
              </Text>
            )}
          </View>
        </Button>
        {interaction.type === 'hold' && holdProgress > 0 && (
          <View
            className="absolute bottom-0 left-0 h-1 bg-amber-400 transition-all"
            style={{ width: `${holdProgress}%` }}
          />
        )}
      </View>
    );
  }

  // 渲染选择按钮
  return (
    <View className="space-y-2">
      {interaction.choices?.map((choice) => (
        <Button
          key={choice.id}
          onClick={() => onChoice(choice.id, choice.next)}
          className="w-full h-12 bg-slate-700 hover:bg-slate-600 text-white rounded-xl"
        >
          <Text>{choice.label}</Text>
        </Button>
      ))}
    </View>
  );
};

export default InteractivePrologue;
