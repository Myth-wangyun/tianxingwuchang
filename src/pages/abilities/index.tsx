import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Eye, Zap, Clock, Eye as EyeIcon, Terminal, Lock, LockOpen } from 'lucide-react-taro';
import { useGameStore } from '@/store/gameStore';
import './index.css';

/**
 * 能力系统页面
 */
const AbilitiesPage = () => {
  const gameStore = useGameStore();

  // 解锁能力
  const handleUnlockAbility = (abilityId: number) => {
    gameStore.upgradeAbility(abilityId);

    if (gameStore.abilities.find((a) => a.id === abilityId)?.unlocked) {
      Taro.showToast({
        title: '能力解锁成功！',
        icon: 'success',
      });
    } else {
      Taro.showToast({
        title: '解锁条件不足',
        icon: 'none',
      });
    }
  };

  // 获取能力图标
  const getAbilityIcon = (abilityId: number) => {
    switch (abilityId) {
      case 1:
        return Eye;
      case 2:
        return Zap;
      case 3:
        return Clock;
      case 4:
        return EyeIcon;
      case 5:
        return Terminal;
      default:
        return Eye;
    }
  };

  // 获取能力状态文本
  const getAbilityStatusText = (ability: any) => {
    if (ability.unlocked) {
      return '已激活';
    } else if (gameStore.checkAbilityUnlock(ability.id)) {
      return '可解锁';
    } else {
      return '未解锁';
    }
  };

  return (
    <View className="min-h-full bg-gradient-to-b from-slate-900 to-slate-800">
      {/* 顶部标题 */}
      <View className="bg-slate-800 bg-opacity-80 backdrop-blur p-4 border-b border-slate-700">
        <View>
          <Text className="text-xl font-bold text-white">能力系统</Text>
          <View className="mt-2">
            <Text className="text-sm text-slate-400">
              已解锁: <Text className="text-amber-400 font-semibold">
                {gameStore.abilities.filter((a) => a.unlocked).length}/5
              </Text>
            </Text>
          </View>
        </View>
      </View>

      {/* 能力列表 */}
      <ScrollView scrollY className="p-4" style={{ height: 'calc(100vh - 150px)' }}>
        <View className="space-y-4">
          {gameStore.abilities.map((ability) => {
            const Icon = getAbilityIcon(ability.id);
            const canUnlock = gameStore.checkAbilityUnlock(ability.id);
            const isUnlocked = ability.unlocked;
            const statusText = getAbilityStatusText(ability);

            return (
              <Card
                key={ability.id}
                className={`bg-slate-800 bg-opacity-50 border-slate-700 overflow-hidden ${
                  isUnlocked ? 'border-amber-500' : ''
                }`}
              >
                <View className="p-4">
                  {/* 能力标题和图标 */}
                  <View className="flex items-start justify-between mb-3">
                    <View className="flex-1">
                      <View className="flex items-center gap-2">
                        <View
                          className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                            isUnlocked ? 'bg-amber-500 bg-opacity-20' : 'bg-slate-700'
                          }`}
                        >
                          <Icon size={24} color={isUnlocked ? '#f59e0b' : '#6b7280'} />
                        </View>
                        <Text
                          className={`text-lg font-semibold ${isUnlocked ? 'text-white' : 'text-slate-500'}`}
                        >
                          {ability.name}
                        </Text>
                        <Badge variant={isUnlocked ? 'default' : 'secondary'}>
                          {statusText}
                        </Badge>
                      </View>
                      <Text className="text-sm text-slate-400 mt-2">{ability.description}</Text>
                    </View>
                    {isUnlocked ? (
                      <LockOpen size={24} color="#22c55e" />
                    ) : (
                      <Lock size={24} color="#6b7280" />
                    )}
                  </View>

                  {/* 能力效果 */}
                  <View className="bg-slate-900 bg-opacity-50 rounded-lg p-3 mb-3">
                    <View className="flex items-center gap-2">
                      <Zap size={16} color="#f59e0b" />
                      <Text className="text-sm text-amber-400">
                        视觉效果：{ability.visualEffect}
                      </Text>
                    </View>
                  </View>

                  {/* 解锁条件 */}
                  {!isUnlocked && (
                    <View className="bg-slate-900 bg-opacity-50 rounded-lg p-3 mb-3">
                      <Text className="text-xs text-slate-400">
                        解锁条件：
                        <Text className="text-slate-300 ml-1">
                          {ability.id === 1
                            ? '完成序章'
                            : ability.id === 2
                            ? '完成首个区域稳定'
                            : ability.id === 3
                            ? '完成实验室区域稳定'
                            : ability.id === 4
                            ? '进入第三章'
                            : '进入终章'}
                        </Text>
                      </Text>
                    </View>
                  )}

                  {/* 解锁按钮 */}
                  {!isUnlocked && (
                    <Button
                      onClick={() => handleUnlockAbility(ability.id)}
                      disabled={!canUnlock}
                      className={`w-full ${
                        canUnlock
                          ? 'bg-gradient-to-r from-amber-600 to-orange-600'
                          : 'bg-slate-700'
                      }`}
                    >
                      <View className="flex items-center justify-center gap-2">
                        <Text className="text-white font-semibold">
                          {canUnlock ? '解锁能力' : '条件不足'}
                        </Text>
                        {canUnlock && (
                          <Text className="text-amber-200">10,000 负熵</Text>
                        )}
                      </View>
                    </Button>
                  )}

                  {/* 已解锁状态 */}
                  {isUnlocked && (
                    <View className="flex items-center justify-center p-2 bg-green-600 bg-opacity-20 rounded-lg">
                      <Text className="text-green-400 text-sm font-semibold">
                        ✓ 能力已激活
                      </Text>
                    </View>
                  )}
                </View>
              </Card>
            );
          })}
        </View>

        {/* 底部留白 */}
        <View className="h-4" />
      </ScrollView>
    </View>
  );
};

export default AbilitiesPage;
