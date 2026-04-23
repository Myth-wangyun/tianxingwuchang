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
    Taro.navigateTo({
      url: '/pages/shop/index',
    });
  };

  // 导航到碎片图鉴
  const goToFragments = () => {
    Taro.navigateTo({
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

  // 理性值状态
  const getRationalityStatus = () => {
    const r = gameStore.resources.rationality;
    if (r >= 70) return '正常';
    if (r >= 30) return '不稳定';
    return '濒临崩溃';
  };

  return (
    <View className="min-h-full bg-gradient-to-b from-slate-900 to-slate-800">
      {/* 顶部资源栏 */}
      <View className="bg-slate-800 bg-opacity-80 backdrop-blur p-4 border-b border-slate-700">
        {/* 负熵显示 */}
        <View className="flex items-center justify-center gap-2 mb-4">
          <ZapIcon size={32} color="#f59e0b" />
          <Text className="text-3xl font-bold text-amber-400">
            {formatNumber(gameStore.resources.negentropy)}
          </Text>
          <Text className="text-sm text-slate-400 ml-1">负熵</Text>
        </View>

        {/* 自动收集显示 */}
        {gameStore.items.I02.level > 0 && (
          <View className="text-center mb-4">
            <Text className="text-xs text-slate-400">
              自动收集: {gameStore.items.I02.level * 5 * gameStore.items.I04.effect}/秒
            </Text>
          </View>
        )}

        {/* 其他资源 */}
        <View className="grid grid-cols-2 gap-3">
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
                <Text className={`text-xs ${getRationalityColor()}`}>
                  {getRationalityStatus()}
                </Text>
              </View>
            </View>
          </Card>
        </View>
      </View>

      {/* 中央点击收集区域 */}
      <View className="flex-1 flex flex-col items-center justify-center p-6">
        {/* 连击显示 */}
        {combo > 1 && (
          <View className="mb-4">
            <Text className="text-2xl font-bold text-amber-400">
              {combo} 连击！
            </Text>
          </View>
        )}

        {/* 点击效果 */}
        {showCollectEffect && (
          <View className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
            <Text className={`text-2xl font-bold ${isCrit ? 'text-red-500' : 'text-amber-400'}`}>
              +{formatNumber(collectAmount)}
              {isCrit && ' 暴击！'}
            </Text>
          </View>
        )}

        {/* 主点击按钮 */}
        <Button
          onClick={handleClick}
          className="w-48 h-48 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 shadow-2xl active:scale-95 transition-transform"
        >
          <View className="flex flex-col items-center gap-2">
            <Sparkles size={48} color="#ffffff" />
            <Text className="text-white text-lg font-bold">收集负熵</Text>
          </View>
        </Button>

        {/* 点击提示 */}
        <Text className="mt-6 text-slate-400 text-sm text-center">
          点击收集负熵{gameStore.clickCombo > 0 && ` · 连击加成 +${(gameStore.clickCombo - 1) * 10}%`}
        </Text>
      </View>

      {/* 底部功能按钮 */}
      <View className="fixed bottom-0 left-0 right-0 bg-slate-800 bg-opacity-90 backdrop-blur border-t border-slate-700 p-4">
        <View className="grid grid-cols-3 gap-3">
          {/* 道具商店 */}
          <Button onClick={goToShop} className="bg-slate-700 hover:bg-slate-600">
            <View className="flex flex-col items-center gap-1">
              <Zap size={20} color="#f59e0b" />
              <Text className="text-white text-xs">道具商店</Text>
            </View>
          </Button>

          {/* 碎片图鉴 */}
          <Button onClick={goToFragments} className="bg-slate-700 hover:bg-slate-600">
            <View className="flex flex-col items-center gap-1">
              <Sparkles size={20} color="#a855f7" />
              <Text className="text-white text-xs">碎片图鉴</Text>
            </View>
          </Button>

          {/* 开发者模式 */}
          <Button onClick={handleDeveloperMode} className="bg-red-600 hover:bg-red-700">
            <View className="flex flex-col items-center gap-1">
              <Text className="text-white text-xs font-bold">开发者</Text>
              <Text className="text-white text-xs">+100万</Text>
            </View>
          </Button>
        </View>

        {/* 章章信息 */}
        <View className="mt-3 text-center">
          <Text className="text-slate-500 text-xs">
            当前章节：{gameStore.chapter === 'prologue' ? '序章' : gameStore.chapter === 'chapter1' ? '第一章' : gameStore.chapter}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default IndexPage;
