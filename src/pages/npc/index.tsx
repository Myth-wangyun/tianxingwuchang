import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { User, Heart, CircleAlert, Check } from 'lucide-react-taro';
import { useGameStore } from '@/store/gameStore';
import './index.css';

const NPCPage = () => {
  const gameStore = useGameStore();

  const formatNumber = (num: number): string => {
    if (num >= 100000000) return (num / 100000000).toFixed(1) + '亿';
    if (num >= 10000) return (num / 10000).toFixed(1) + '万';
    return Math.floor(num).toString();
  };

  const handleRescueNPC = (npcId: string) => {
    const npc = gameStore.npcs.find((n) => n.id === npcId);
    if (!npc) return;

    if (npc.status === 'rescued' || npc.status === 'lost') {
      Taro.showToast({ title: '该NPC已处理', icon: 'none' });
      return;
    }

    if (gameStore.resources.negentropy < npc.rescueCost) {
      Taro.showToast({ title: '负熵不足', icon: 'none' });
      return;
    }

    Taro.showModal({
      title: '确认救援',
      content: `救援${npc.name}需要消耗${formatNumber(npc.rescueCost)}负熵，确定吗？`,
      success: (res) => {
        if (res.confirm) {
          gameStore.rescueNPC(npcId);
          Taro.showToast({ title: '救援成功！', icon: 'success' });
        }
      },
    });
  };

  return (
    <View className="min-h-full bg-gradient-to-b from-slate-900 to-slate-800">
      <View className="bg-slate-800 bg-opacity-80 backdrop-blur p-4 border-b border-slate-700">
        <View>
          <Text className="text-xl font-bold text-white">NPC救援</Text>
          <View className="mt-2">
            <Text className="text-sm text-slate-400">
              已救援: <Text className="text-green-400 font-semibold">
                {gameStore.npcs.filter((n) => n.status === 'rescued').length}/{gameStore.npcs.length}
              </Text>
            </Text>
          </View>
        </View>
      </View>

      <ScrollView scrollY className="p-4" style={{ height: 'calc(100vh - 150px)' }}>
        <View className="space-y-4">
          {gameStore.npcs.length === 0 ? (
            <Card className="bg-slate-800 bg-opacity-50 border-slate-700 p-6">
              <View className="text-center">
                <Text className="text-slate-400">当前章节暂无NPC</Text>
              </View>
            </Card>
          ) : (
            gameStore.npcs.map((npc) => (
              <Card key={npc.id} className="bg-slate-800 bg-opacity-50 border-slate-700 overflow-hidden">
                <View className="p-4">
                  <View className="flex items-start justify-between mb-3">
                    <View className="flex-1">
                      <View className="flex items-center gap-2">
                        <User size={20} color="#94a3b8" />
                        <Text className="text-lg font-semibold text-white">{npc.name}</Text>
                        <Badge variant="secondary">{npc.role}</Badge>
                      </View>
                    </View>
                  </View>

                  <Text className="text-sm text-slate-400 mb-3">{npc.description}</Text>

                  <View className="bg-slate-900 bg-opacity-50 rounded-lg p-3 mb-3">
                    <View className="flex items-center justify-between mb-2">
                      <View className="flex items-center gap-2">
                        <CircleAlert size={16} color={npc.collapseLevel > 70 ? "#ef4444" : "#eab308"} />
                        <Text className="text-sm text-slate-300">崩溃程度</Text>
                      </View>
                      <Text
                        className={`text-sm font-semibold ${
                          npc.collapseLevel > 70 ? "text-red-500" : "text-yellow-500"
                        }`}
                      >
                        {npc.collapseLevel}%
                      </Text>
                    </View>
                    <View className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <View
                        className="h-full bg-gradient-to-r from-yellow-500 to-red-500"
                        style={{ width: `${npc.collapseLevel}%` }}
                      />
                    </View>
                  </View>

                  {npc.status === 'collapsing' && (
                    <View className="bg-slate-900 bg-opacity-50 rounded-lg p-3 mb-3">
                      <Text className="text-sm text-slate-300">救援消耗: <Text className="text-amber-400">{formatNumber(npc.rescueCost)} 负熵</Text></Text>
                    </View>
                  )}

                  {npc.status === 'collapsing' ? (
                    <Button onClick={() => handleRescueNPC(npc.id)} disabled={gameStore.resources.negentropy < npc.rescueCost} className={`w-full ${gameStore.resources.negentropy >= npc.rescueCost ? 'bg-gradient-to-r from-green-600 to-emerald-600' : 'bg-slate-700'}`}>
                      <View className="flex items-center justify-center gap-2">
                        <Heart size={20} color="#ffffff" />
                        <Text className="text-white font-semibold">救援</Text>
                      </View>
                    </Button>
                  ) : npc.status === 'rescued' ? (
                    <View className="flex items-center justify-center p-2 bg-green-600 bg-opacity-20 rounded-lg">
                      <Check size={16} color="#22c55e" />
                      <Text className="text-green-400 text-sm font-semibold ml-2">已救援</Text>
                    </View>
                  ) : (
                    <View className="flex items-center justify-center p-2 bg-red-600 bg-opacity-20 rounded-lg">
                      <CircleAlert size={16} color="#ef4444" />
                      <Text className="text-red-400 text-sm font-semibold ml-2">已流失</Text>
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

export default NPCPage;
