import { View } from '@tarojs/components';
import { useEffect } from 'react';
import Taro from '@tarojs/taro';
import { useGameStore } from '@/store/gameStore';
import StoryPage from '@/components/StoryPage';
import { prologueStory, chapter1Story } from '@/data/stories';
import './index.css';

/**
 * 剧情播放页面
 */
const StoryIndexPage = () => {
  const gameStore = useGameStore();

  useEffect(() => {
    // 获取参数
    const instance = Taro.getCurrentInstance();
    const { chapter } = instance.router?.params || {};

    if (!chapter) {
      Taro.showToast({
        title: '参数错误',
        icon: 'none',
      });
      Taro.navigateBack();
      return;
    }

    // 显示加载
    Taro.showLoading({
      title: '加载中...',
    });

    // 延迟一下以显示加载效果
    setTimeout(() => {
      Taro.hideLoading();
    }, 300);
  }, []);

  // 获取当前章节剧情
  const getCurrentStory = () => {
    const instance = Taro.getCurrentInstance();
    const { chapter } = instance.router?.params || {};

    switch (chapter) {
      case 'prologue':
        return prologueStory;
      case 'chapter1':
        return chapter1Story;
      default:
        return prologueStory;
    }
  };

  // 剧情完成处理
  const handleStoryComplete = () => {
    const instance = Taro.getCurrentInstance();
    const { chapter } = instance.router?.params || {};

    // 更新游戏状态
    if (chapter === 'prologue') {
      // 序章完成，给予初始奖励
      gameStore.resources.negentropy += 50;
      gameStore.currentChapter = 'chapter1';
    } else if (chapter === 'chapter1') {
      gameStore.currentChapter = 'chapter2';
    }

    // 显示完成提示
    Taro.showToast({
      title: '剧情完成',
      icon: 'success',
      duration: 1500,
    });

    // 延迟后跳转到主界面
    setTimeout(() => {
      Taro.switchTab({
        url: '/pages/index/index',
      });
    }, 1500);
  };

  const currentStory = getCurrentStory();

  return (
    <View className="w-full h-full">
      <StoryPage
        chapter={currentStory}
        onComplete={handleStoryComplete}
      />
    </View>
  );
};

export default StoryIndexPage;
