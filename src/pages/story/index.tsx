import { View } from '@tarojs/components';
import { useEffect } from 'react';
import Taro from '@tarojs/taro';
import InteractivePrologue from '@/components/InteractivePrologue';
import './index.css';

/**
 * 剧情播放页面
 * 支持交互式序章和传统对话式剧情
 */
const StoryIndexPage = () => {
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

  // 剧情完成处理
  const handleStoryComplete = () => {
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

  // 获取当前章节
  const instance = Taro.getCurrentInstance();
  const { chapter } = instance.router?.params || {};

  // 序章使用交互式页面
  if (chapter === 'prologue') {
    return (
      <View className="w-full h-full">
        <InteractivePrologue onComplete={handleStoryComplete} />
      </View>
    );
  }

  // 其他章节暂时使用旧逻辑（可以在此扩展）
  return (
    <View className="w-full h-full bg-black flex items-center justify-center">
      <View className="text-center">
        <View className="text-amber-400 text-xl mb-4">{chapter}</View>
        <View className="text-slate-400">该章节正在开发中...</View>
      </View>
    </View>
  );
};

export default StoryIndexPage;
