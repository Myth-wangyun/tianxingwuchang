import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CircleAlert, Check, Target } from 'lucide-react-taro';
import { useGameStore } from '@/store/gameStore';
import './index.css';

/**
 * 区域稳定页面
 */
const RegionsPage = () => {
  const gameStore = useGameStore();

  // 格式化数字
  const formatNumber = (num: number): string => {
    if (num >= 100000000) {
      return (num / 100000000).toFixed(1) + '亿';
    } else if (num >= 10000) {
      return (num / 10000).toFixed(1) + '万';
    }
    return Math.floor(num).toString();
  };

  // 稳定区域
  const handleStabilizeRegion = (regionId: string) => {
    const region = gameStore.regions.find((r) => r.id === regionId);
    if (!region) return;

    if (gameStore.resources.negentropy < region.requiredNegentropy) {
      Taro.showToast({
        title: '负熵不足',
        icon: 'none',
      });
      return;
    }

    Taro.showModal({
      title: '确认稳定区域',
      content: `稳定${region.name}需要消耗${formatNumber(region.requiredNegentropy)}负熵，确定吗？`,
      success: (res) => {
        if (res.confirm) {
          gameStore.stabilizeRegion(regionId);
          Taro.showToast({
            title: '区域已稳定！',
            icon: 'success',
          });
        }
      },
    });
  };

  return (
    <View className="min-h-full bg-gradient-to-b from-slate-900 to-slate-800">
      {/* 顶部标题 */}
      <View className="bg-slate-800 bg-opacity-80 backdrop-blur p-4 border-b border-slate-700">
        <View>
          <Text className="text-xl font-bold text-white">区域稳定</Text>
          <View className="mt-2">
            <Text className="text-sm text-slate-400">
              已稳定: <Text className="text-green-400 font-semibold">
                {gameStore.regions.filter((r) => r.isStabilized).length}/{gameStore.regions.length}
              </Text>
            </Text>
          </View>
        </View>
      </View>

      {/* 区域列表 */}
      <ScrollView scrollY className="p-4" style={{ height: 'calc(100vh - 150px)' }}>
        <View className="space-y-4">
          {gameStore.regions.length === 0 ? (
            <Card className="bg-slate-800 bg-opacity-50 border-slate-700 p-6">
              <View className="text-center">
                <Text className="text-slate-400">当前章节暂无异常区域</Text>
              </View>
            </Card>
          ) : (
            gameStore.regions.map((region) => (
              <Card
                key={region.id}
                className={`bg-slate-800 bg-opacity-50 border-slate-700 overflow-hidden ${
                  region.isStabilized ? 'border-green-500' : ''
                }`}
              >
                <View className="p-4">
                  {/* 区域标题 */}
                  <View className="flex items-start justify-between mb-3">
                    <View className="flex-1">
                      <View className="flex items-center gap-2">
                        <Text className="text-lg font-semibold text-white">{region.name}</Text>
                        <Badge variant="secondary">{region.type}</Badge>
                        {region.isStabilized && (
                          <Check size={20} color="#22c55e" />
                        )}
                      </View>
                    </View>
                  </View>

                  {/* 混乱度 */}
                  <View className="bg-slate-900 bg-opacity-50 rounded-lg p-3 mb-3">
                    <View className="flex items-center justify-between">
                      <View className="flex items-center gap-2">
                        <CircleAlert size={16} color={region.chaosLevel > 70 ? "#ef4444" : region.chaosLevel > 40 ? "#eab308" : "#22c55e"} />
                        <Text className="text-sm text-slate-300">混乱度</Text>
                      </View>
                      <Text
                        className={`text-sm font-semibold ${
                          region.chaosLevel > 70 ? "text-red-500" : region.chaosLevel > 40 ? "text-yellow-500" : "text-green-500"
                        }`}
                      >
                        {region.chaosLevel}%
                      </Text>
                    </View>
                    {/* 稳定进度条 */}
                    <View className="mt-2">
                      <View className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <View
                          className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                          style={{ width: `${region.stabilityProgress}%` }}
                        />
                      </View>
                    </View>
                  </View>

                  {/* 稳定消耗 */}
                  <View className="bg-slate-900 bg-opacity-50 rounded-lg p-3 mb-3">
                    <View className="flex items-center justify-between">
                      <View className="flex items-center gap-2">
                        <Target size={16} color="#f59e0b" />
                        <Text className="text-sm text-slate-300">稳定消耗</Text>
                      </View>
                      <Text className="text-sm font-semibold text-amber-400">
                        {formatNumber(region.requiredNegentropy)} 负熵
                      </Text>
                    </View>
                  </View>

                  {/* 奖励预览 */}
                  {!region.isStabilized && (
                    <View className="bg-slate-900 bg-opacity-50 rounded-lg p-3 mb-3">
                      <Text className="text-xs text-slate-400 mb-2 block">稳定奖励：</Text>
                      <View className="flex flex-wrap gap-2">
                        <Badge variant="secondary">+{formatNumber(region.rewards.negentropy)} 负熵</Badge>
                        <Badge variant="secondary">+{region.rewards.observationData} 观测数据</Badge>
                        {region.rewards.fragments && region.rewards.fragments.map((fid) => (
                          <Badge key={fid} variant="outline">碎片</Badge>
                        ))}
                      </View>
                    </View>
                  )}

                  {/* 稳定按钮 */}
                  {!region.isStabilized ? (
                    <Button
                      onClick={() => handleStabilizeRegion(region.id)}
                      disabled={gameStore.resources.negentropy < region.requiredNegentropy}
                      className={`w-full ${
                        gameStore.resources.negentropy >= region.requiredNegentropy
                          ? 'bg-gradient-to-r from-green-600 to-emerald-600'
                          : 'bg-slate-700'
                      }`}
                    >
                      <View className="flex items-center justify-center gap-2">
                        <Target size={20} color="#ffffff" />
                        <Text className="text-white font-semibold">开始稳定</Text>
                      </View>
                    </Button>
                  ) : (
                    <View className="flex items-center justify-center p-2 bg-green-600 bg-opacity-20 rounded-lg">
                      <Text className="text-green-400 text-sm font-semibold">✓ 区域已稳定</Text>
                    </View>
                  )}
                </View>
              </Card>
            ))
          )}
        </View>

        {/* 底部留白 */}
        <View className="h-4" />
      </ScrollView>
    </View>
  );
};

export default RegionsPage;
