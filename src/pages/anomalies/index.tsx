import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Check, Lock } from 'lucide-react-taro';
import { useGameStore } from '@/store/gameStore';
import './index.css';

const AnomaliesPage = () => {
  const gameStore = useGameStore();

  const handleInvestigate = (anomalyId: string) => {
    const anomaly = gameStore.anomalies.find((a) => a.id === anomalyId);
    if (!anomaly || anomaly.investigated) {
      Taro.showToast({ title: '该异常点已调查', icon: 'none' });
      return;
    }

    if (anomaly.requiredAbility) {
      const ability = gameStore.abilities.find((a) => a.id === anomaly.requiredAbility);
      if (!ability || !ability.unlocked) {
        Taro.showToast({ title: `需要能力：${ability?.name}`, icon: 'none' });
        return;
      }
    }

    gameStore.investigateAnomaly(anomalyId);
    Taro.showToast({ title: '调查完成！', icon: 'success' });
  };

  return (
    <View className="min-h-full bg-gradient-to-b from-slate-900 to-slate-800">
      <View className="bg-slate-800 bg-opacity-80 backdrop-blur p-4 border-b border-slate-700">
        <View>
          <Text className="text-xl font-bold text-white">异常点调查</Text>
          <View className="mt-2">
            <Text className="text-sm text-slate-400">
              已调查: <Text className="text-green-400 font-semibold">
                {gameStore.anomalies.filter((a) => a.investigated).length}/{gameStore.anomalies.length}
              </Text>
            </Text>
          </View>
        </View>
      </View>

      <ScrollView scrollY className="p-4" style={{ height: 'calc(100vh - 150px)' }}>
        <View className="space-y-4">
          {gameStore.anomalies.length === 0 ? (
            <Card className="bg-slate-800 bg-opacity-50 border-slate-700 p-6">
              <View className="text-center">
                <Text className="text-slate-400">当前章节暂无异常点</Text>
              </View>
            </Card>
          ) : (
            gameStore.anomalies.map((anomaly) => (
              <Card key={anomaly.id} className="bg-slate-800 bg-opacity-50 border-slate-700 overflow-hidden">
                <View className="p-4">
                  <View className="flex items-start justify-between mb-3">
                    <View className="flex-1">
                      <View className="flex items-center gap-2">
                        <Search size={20} color="#a855f7" />
                        <Text className="text-lg font-semibold text-white">{anomaly.name}</Text>
                        <Badge variant="secondary">{anomaly.type}</Badge>
                        {anomaly.investigated && <Check size={20} color="#22c55e" />}
                      </View>
                    </View>
                  </View>

                  <View className="flex items-center gap-2 mb-3">
                    <MapPin size={16} color="#94a3b8" />
                    <Text className="text-sm text-slate-400">{anomaly.location}</Text>
                  </View>

                  <Text className="text-sm text-slate-400 mb-3">{anomaly.description}</Text>

                  <View className="bg-slate-900 bg-opacity-50 rounded-lg p-3 mb-3">
                    <View className="flex items-center justify-between mb-2">
                      <Text className="text-sm text-slate-300">调查难度</Text>
                      <Text className="text-sm font-semibold text-purple-400">{anomaly.difficulty}/5</Text>
                    </View>
                    {anomaly.requiredAbility && (
                      <View className="flex items-center gap-2 mt-2">
                        <Lock size={14} color="#eab308" />
                        <Text className="text-xs text-slate-400">
                          需要能力: {gameStore.abilities.find((a) => a.id === anomaly.requiredAbility)?.name}
                        </Text>
                      </View>
                    )}
                  </View>

                  <View className="bg-slate-900 bg-opacity-50 rounded-lg p-3 mb-3">
                    <Text className="text-xs text-slate-400 mb-2 block">调查奖励：</Text>
                    <View className="flex flex-wrap gap-2">
                      <Badge variant="secondary">+{anomaly.rewards.observationData} 观测数据</Badge>
                      {anomaly.rewards.fragments && anomaly.rewards.fragments.map((fid) => (
                        <Badge key={fid} variant="outline">碎片</Badge>
                      ))}
                    </View>
                  </View>

                  {!anomaly.investigated ? (
                    <Button onClick={() => handleInvestigate(anomaly.id)} className="w-full bg-gradient-to-r from-purple-600 to-pink-600">
                      <View className="flex items-center justify-center gap-2">
                        <Search size={20} color="#ffffff" />
                        <Text className="text-white font-semibold">开始调查</Text>
                      </View>
                    </Button>
                  ) : (
                    <View className="flex items-center justify-center p-2 bg-green-600 bg-opacity-20 rounded-lg">
                      <Check size={16} color="#22c55e" />
                      <Text className="text-green-400 text-sm font-semibold ml-2">已调查</Text>
                    </View>
                  )}
                </View>
              </Card>
            ))
          )}
        </View>

        <View className="h-4" />
      </ScrollView>
    </View>
  );
};

export default AnomaliesPage;
