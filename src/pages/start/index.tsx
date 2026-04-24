import { View, Text, Image } from '@tarojs/components';
import { useState, useEffect } from 'react';
import Taro from '@tarojs/taro';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Sparkles, Play, BookOpen, RotateCcw, RefreshCw } from 'lucide-react-taro';
import { useGameStore } from '@/store/gameStore';
import { Network } from '@/network';
import './index.css';

/**
 * 游戏开始界面
 */
const StartPage = () => {
  const gameStore = useGameStore();
  const [backgroundImage, setBackgroundImage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  // 预设背景图
  const presetBackgrounds = [
    'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_c6154c0f-4e4d-4ae8-8e37-9ca08ade8ecb.jpeg?sign=1808533958-bcba7a5ecc-0-26839e0baf2610591060d43860cb20309caf8a2b619598189c197fda5d84be8b',
    'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_530f79cf-556e-4e75-88ac-b24f67552e47.jpeg?sign=1808533997-e3b19a54eb-0-47912a95229c5bd77f2393084e2180d5adbdcf38792632a8b628e50998e15802',
  ];

  // 随机选择预设背景
  const selectRandomBackground = () => {
    const randomIndex = Math.floor(Math.random() * presetBackgrounds.length);
    setBackgroundImage(presetBackgrounds[randomIndex]);
  };

  // 生成新的背景
  const handleGenerateBackground = async () => {
    setIsGenerating(true);
    try {
      const res = await Network.request({
        url: '/api/generate-crack-background',
        method: 'POST',
        data: {
          style: ['cosmic', 'dimensional', 'ethereal', 'dramatic'][Math.floor(Math.random() * 4)],
        },
      });

      console.log('Background generation response:', res.data);

      if (res.data.success && res.data.imageUrl) {
        setBackgroundImage(res.data.imageUrl);
        Taro.showToast({
          title: '背景生成成功',
          icon: 'success',
        });
      } else {
        throw new Error('生成失败');
      }
    } catch (error) {
      console.error('Failed to generate background:', error);
      Taro.showToast({
        title: '生成失败，使用预设',
        icon: 'none',
      });
      selectRandomBackground();
    } finally {
      setIsGenerating(false);
    }
  };

  // 初始化随机背景
  useEffect(() => {
    selectRandomBackground();
  }, []);

  // 检查是否有存档
  const hasSave = gameStore.resources.negentropy > 0;

  // 开始游戏
  const handleStartGame = () => {
    // 检查是否已经完成序章
    if (hasSave) {
      // 进入主界面
      Taro.switchTab({
        url: '/pages/index/index',
      });
    } else {
      // 进入序章剧情
      Taro.navigateTo({
        url: '/pages/story/index?chapter=prologue',
      });
    }
  };

  // 继续游戏
  const handleContinueGame = () => {
    Taro.switchTab({
      url: '/pages/index/index',
    });
  };

  // 重新开始
  const handleResetGame = () => {
    Taro.showModal({
      title: '确认重置',
      content: '确定要重新开始游戏吗？所有进度将被清除。',
      success: (res) => {
        if (res.confirm) {
          gameStore.resetGame();
          Taro.showToast({
            title: '已重置游戏',
            icon: 'success',
          });
        }
      },
    });
  };

  // 关于游戏
  const handleAbout = () => {
    Taro.showModal({
      title: '关于《天行无常》',
      content: '一款放置收集 + 场景探索 + 剧情解谜 + 策略养成融合的游戏。玩家扮演世界崩塌中的觉醒者，通过收集负熵、稳定区域、探索真相，最终做出震撼的结局选择。\n\n开发版本 v1.0',
      showCancel: false,
    });
  };

  return (
    <View className="min-h-full bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 relative">
      {/* 背景图片 */}
      {backgroundImage && (
        <Image
          src={backgroundImage}
          mode="aspectFill"
          className="absolute inset-0 w-full h-full"
        />
      )}

      {/* 遮罩层 */}
      <View className="absolute inset-0 bg-slate-950 bg-opacity-70" />

      {/* 背景装饰 */}
      <View className="absolute inset-0 overflow-hidden pointer-events-none">
        <View className="absolute top-20 left-10 w-32 h-32 bg-amber-500 bg-opacity-10 rounded-full blur-3xl" />
        <View className="absolute bottom-40 right-10 w-48 h-48 bg-purple-500 bg-opacity-10 rounded-full blur-3xl" />
        <View className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500 bg-opacity-5 rounded-full blur-3xl" />
      </View>

      {/* 更换背景按钮 */}
      <View className="absolute top-4 right-4 z-20">
        <Button
          onClick={handleGenerateBackground}
          disabled={isGenerating}
          className="bg-slate-800 bg-opacity-80 backdrop-blur border-slate-700"
          size="sm"
        >
          <View className="flex items-center gap-2">
            <RefreshCw size={16} color={isGenerating ? "#94a3b8" : "#f59e0b"} />
            <Text className="text-white text-xs">{isGenerating ? '生成中...' : '更换背景'}</Text>
          </View>
        </Button>
      </View>

      {/* 主内容区 */}
      <View className="relative z-10 flex flex-col items-center justify-center min-h-full px-6">
        {/* 游戏标题 */}
        <View className="mb-12 text-center">
          <View className="flex justify-center mb-4">
            <Sparkles size={64} color="#f59e0b" />
          </View>
          <Text className="block text-4xl font-bold text-white mb-2">天行无常</Text>
          <Text className="text-lg text-slate-400">World in Collapse</Text>
          {hasSave && (
            <View className="mt-4">
              <Text className="text-sm text-amber-400">
                已收集 {gameStore.resources.negentropy.toLocaleString()} 负熵
              </Text>
            </View>
          )}
        </View>

        {/* 主要按钮 */}
        <View className="w-full max-w-sm space-y-4">
          {/* 开始游戏 / 继续游戏 */}
          <Card className="bg-slate-800 bg-opacity-60 backdrop-blur border-slate-700">
            <Button
              onClick={handleStartGame}
              className="w-full h-16 bg-gradient-to-r from-amber-600 to-orange-600 text-lg font-semibold"
            >
              <View className="flex items-center justify-center gap-3">
                <Play size={24} color="#ffffff" />
                <Text>{hasSave ? '继续游戏' : '开始游戏'}</Text>
              </View>
            </Button>
          </Card>

          {/* 继续游戏按钮（仅在有存档时显示） */}
          {hasSave && (
            <Card className="bg-slate-800 bg-opacity-60 backdrop-blur border-slate-700">
              <Button
                onClick={handleContinueGame}
                className="w-full h-14 bg-gradient-to-r from-blue-600 to-indigo-600 text-base font-semibold"
              >
                <View className="flex items-center justify-center gap-2">
                  <RotateCcw size={20} color="#ffffff" />
                  <Text>查看进度</Text>
                </View>
              </Button>
            </Card>
          )}

          {/* 关于游戏 */}
          <Card className="bg-slate-800 bg-opacity-60 backdrop-blur border-slate-700">
            <Button
              onClick={handleAbout}
              className="w-full h-12 bg-slate-700 hover:bg-slate-600 text-base"
            >
              <View className="flex items-center justify-center gap-2">
                <BookOpen size={20} color="#94a3b8" />
                <Text className="text-slate-300">关于游戏</Text>
              </View>
            </Button>
          </Card>

          {/* 重新开始 */}
          <View className="pt-4 text-center">
            <Button
              onClick={handleResetGame}
              className="bg-transparent border-0 text-slate-500 text-sm"
            >
              重新开始游戏
            </Button>
          </View>
        </View>

        {/* 版本信息 */}
        <View className="mt-12 text-center">
          <Text className="text-xs text-slate-600">v1.0.0</Text>
        </View>
      </View>
    </View>
  );
};

export default StartPage;
