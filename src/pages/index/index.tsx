import { View, Text } from '@tarojs/components';
import { useState, useEffect } from 'react';
import Taro from '@tarojs/taro';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useGameStore } from '@/store/gameStore';
import { Zap, Zap as ZapIcon, Database, Brain, Sparkles } from 'lucide-react-taro';
import './index.css';

/**
 * 《天行无常》游戏主页面
 */
const IndexPage = () => {
  const gameStore = useGameStore();
  const [showCollectEffect, setShowCollectEffect] = useState(false);
  const [collectAmount, setCollectAmount] = useState(0);
  const [isCrit, setIsCrit] = useState(false);
  const [combo, setCombo] = useState(0);

  // 自动收集
  useEffect(() => {
    const generator = gameStore.items.I02;
    const multiplier = gameStore.items.I04;

    // 计算自动收集量
    const autoRate = generator.level * 5 * multiplier.effect;

    if (autoRate > 0) {
      const timer = setInterval(() => {
        gameStore.resources.negentropy += autoRate;
        // 触发状态更新
        gameStore.clickCombo = gameStore.clickCombo; // 触发重新渲染
      }, 1000);

      return () => {
        clearInterval(timer);
      };
    }
  }, [gameStore.items.I02.level, gameStore.items.I04.level]);

  // 格式化大数字
  const formatNumber = (num: number): string => {
    if (num >= 100000000) {
      return (num / 100000000).toFixed(1) + '亿';
    } else if (num >= 10000) {
      return (num / 10000).toFixed(1) + '万';
    }
    return Math.floor(num).toString();
  };

  // 点击收集
  const handleClick = () => {
    const result = gameStore.clickCollect();

    setCollectAmount(result.amount || 0);
    setIsCrit(result.isCrit || false);
    setCombo(result.combo || 0);
    setShowCollectEffect(true);

    // 500ms后隐藏效果
    setTimeout(() => {
      setShowCollectEffect(false);
    }, 500);

    // 震动反馈
    const env = Taro.getEnv();
    if (env === Taro.ENV_TYPE.WEAPP || env === Taro.ENV_TYPE.TT) {
      Taro.vibrateShort();
    }
  };

  // 开发者模式
  const handleDeveloperMode = () => {
    gameStore.developerAddNegentropy();
    Taro.showToast({
      title: '开发者模式：+100万负熵',
      icon: 'success',
    });
  };

  // 导航到道具商店
  const goToShop = () => {
    Taro.switchTab({
      url: '/pages/shop/index',
    });
  };

  // 导航到碎片图鉴
  const goToFragments = () => {
    Taro.switchTab({
      url: '/pages/fragments/index',
    });
  };

  // 理性值颜色
  const getRationalityColor = () => {
    const r = gameStore.resources.rationality;
    if (r >= 70) return 'text-blue-500';
    if (r >= 30) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <View className="min-h-full bg-gradient-to-b from-slate-900 to-slate-800 flex flex-row">
      {/* 左侧：资源面板 */}
      <View className="w-1/4 p-6 border-r border-slate-700 bg-slate-800 bg-opacity-50">
        {/* 负熵显示 */}
        <View className="mb-6">
          <Text className="text-sm text-slate-400 block mb-2">负熵</Text>
          <View className="flex items-center gap-2">
            <ZapIcon size={24} color="#f59e0b" />
            <Text className="text-2xl font-bold text-amber-400">
              {formatNumber(gameStore.resources.negentropy)}
            </Text>
          </View>
        </View>

        {/* 自动收集显示 */}
        {gameStore.items.I02.level > 0 && (
          <View className="mb-6">
            <Text className="text-xs text-slate-500 block">
              自动: {gameStore.items.I02.level * 5 * gameStore.items.I04.effect}/秒
            </Text>
          </View>
        )}

        {/* 其他资源 */}
        <View className="space-y-3">
          {/* 观测数据 */}
          <Card className="bg-slate-700 bg-opacity-50 border-slate-600">
            <View className="p-3 flex items-center gap-2">
              <Database size={16} color="#3b82f6" />
              <View>
                <Text className="text-xs text-slate-400 block">观测数据</Text>
                <Text className="text-sm font-semibold text-blue-400">
                  {formatNumber(gameStore.resources.observationData)}
                </Text>
              </View>
            </View>
          </Card>

          {/* 理性值 */}
          <Card className="bg-slate-700 bg-opacity-50 border-slate-600">
            <View className="p-3 flex items-center gap-2">
              <Brain size={16} color={gameStore.resources.rationality >= 70 ? "#3b82f6" : gameStore.resources.rationality >= 30 ? "#eab308" : "#ef4444"} />
              <View>
                <Text className="text-xs text-slate-400 block">理性值</Text>
                <Text className={`text-sm font-semibold ${getRationalityColor()}`}>
                  {gameStore.resources.rationality}
                </Text>
              </View>
            </View>
          </Card>
        </View>

        {/* 章章信息 */}
        <View className="mt-8">
          <Text className="text-xs text-slate-500 block">
            当前章节：{gameStore.chapter === 'prologue' ? '序章' : gameStore.chapter === 'chapter1' ? '第一章' : gameStore.chapter}
          </Text>
        </View>
      </View>

      {/* 中央点击收集区域 */}
      <View className="flex-1 flex flex-col items-center justify-center p-6">
        {/* 连击显示 */}
        {combo > 1 && (
          <View className="mb-6">
            <Text className="text-3xl font-bold text-amber-400">
              {combo} 连击！
            </Text>
          </View>
        )}

        {/* 点击效果 */}
        {showCollectEffect && (
          <View className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
            <Text className={`text-3xl font-bold ${isCrit ? 'text-red-500' : 'text-amber-400'}`}>
              +{formatNumber(collectAmount)}
              {isCrit && ' 暴击！'}
            </Text>
          </View>
        )}

        {/* 主点击按钮 */}
        <Button
          onClick={handleClick}
          className="w-56 h-56 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 shadow-2xl active:scale-95 transition-transform"
        >
          <View className="flex flex-col items-center gap-3">
            <Sparkles size={64} color="#ffffff" />
            <Text className="text-white text-xl font-bold">收集负熵</Text>
          </View>
        </Button>

        {/* 点击提示 */}
        <Text className="mt-8 text-slate-400 text-sm text-center">
          点击收集负熵{gameStore.clickCombo > 0 && ` · 连击加成 +${(gameStore.clickCombo - 1) * 10}%`}
        </Text>
      </View>

      {/* 右侧：功能区域 */}
      <View className="w-1/4 p-6 border-l border-slate-700 bg-slate-800 bg-opacity-50">
        {/* 开发者模式 */}
        <View className="mb-6">
          <Card className="bg-red-600 bg-opacity-20 border-red-600">
            <Button onClick={handleDeveloperMode} className="w-full bg-red-600 hover:bg-red-700 h-14">
              <View className="flex flex-col items-center gap-1">
                <Text className="text-white text-sm font-bold">开发者</Text>
                <Text className="text-white text-xs">+100万</Text>
              </View>
            </Button>
          </Card>
          <Text className="text-xs text-slate-500 mt-2 text-center">快速获取资源</Text>
        </View>

        {/* 道具商店 */}
        <View className="mb-4">
          <Card className="bg-slate-700 bg-opacity-50 border-slate-600">
            <Button onClick={goToShop} className="w-full bg-slate-700 hover:bg-slate-600 h-14">
              <View className="flex flex-col items-center gap-2">
                <Zap size={24} color="#f59e0b" />
                <Text className="text-white text-sm">道具商店</Text>
              </View>
            </Button>
          </Card>
        </View>

        {/* 碎片图鉴 */}
        <View>
          <Card className="bg-slate-700 bg-opacity-50 border-slate-600">
            <Button onClick={goToFragments} className="w-full bg-slate-700 hover:bg-slate-600 h-14">
              <View className="flex flex-col items-center gap-2">
                <Sparkles size={24} color="#a855f7" />
                <Text className="text-white text-sm">碎片图鉴</Text>
              </View>
            </Button>
          </Card>
        </View>
      </View>
    </View>
  );
};

export default IndexPage;
