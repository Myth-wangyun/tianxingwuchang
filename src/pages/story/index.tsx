/**
 * 序章故事页面
 * 支持交互式序章和过渡场景
 */
import { View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useState } from 'react';
import InteractivePrologue from '@/components/InteractivePrologue';
import TransitionScene from '@/components/TransitionScene';

export default function StoryPage() {
  // 是否显示过渡场景
  const [showTransition, setShowTransition] = useState(false);

  // 序章完成，跳转到过渡
  const handlePrologueComplete = () => {
    setShowTransition(true);
  };

  // 过渡完成，跳转到主界面
  const handleTransitionComplete = () => {
    // 跳转到主界面
    Taro.redirectTo({ url: '/pages/game/index' });
  };

  // 如果显示过渡场景
  if (showTransition) {
    return <TransitionScene onComplete={handleTransitionComplete} />;
  }

  // 默认显示交互式序章
  return (
    <View className="story-page">
      <InteractivePrologue onComplete={handlePrologueComplete} />
    </View>
  );
}
