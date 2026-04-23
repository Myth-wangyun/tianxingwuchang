import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useGameStore } from '@/store/gameStore';
import { Zap, ChevronUp, Lock } from 'lucide-react-taro';
import './index.css';

/**
 * 道具商店页面
 */
const ShopPage = () => {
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

  // 购买或升级道具
  const handleBuyOrUpgrade = (itemId: string) => {
    gameStore.buyOrUpgradeItem(itemId);
    Taro.showToast({
      title: '操作成功',
      icon: 'success',
    });
  };

  // 获取道具效果描述
  const getEffectDescription = (item: any) => {
    switch (item.id) {
      case 'I01':
        return item.level > 0 ? `点击 × ${Math.pow(2, item.level - 1)}` : '点击收集量提升';
      case 'I02':
        return item.level > 0 ? `自动 ${item.level * 5}/秒` : '自动收集负熵';
      case 'I03':
        return item.level > 0 ? `暴击 ${item.level * 10}%` : '暴击概率提升';
      case 'I04':
        return item.level > 0 ? `倍率 × ${item.level}` : '自动收集倍率';
      case 'I05':
        return item.level > 0 ? `发现率 +${item.level * 20}%` : '碎片发现率提升';
      case 'I06':
        return item.level > 0 ? '已解锁隐藏内容' : '解锁隐藏内容';
      default:
        return '';
    }
  };

  return (
    <View className="min-h-full bg-gradient-to-b from-slate-900 to-slate-800">
      {/* 顶部标题 */}
      <View className="bg-slate-800 bg-opacity-80 backdrop-blur p-4 border-b border-slate-700">
        <View className="flex items-center justify-between">
          <View>
            <Text className="text-xl font-bold text-white">道具商店</Text>
            <Text className="text-sm text-slate-400 mt-1">
              持有: <Text className="text-amber-400 font-semibold">{formatNumber(gameStore.resources.negentropy)}</Text> 负熵
            </Text>
          </View>
        </View>
      </View>

      {/* 道具列表 */}
      <ScrollView scrollY className="p-4" style={{ height: 'calc(100vh - 150px)' }}>
        <View className="space-y-4">
          {Object.values(gameStore.items).map((item) => (
            <Card key={item.id} className="bg-slate-800 bg-opacity-50 border-slate-700 overflow-hidden">
              <View className="p-4">
                {/* 道具标题和等级 */}
                <View className="flex items-start justify-between mb-3">
                  <View className="flex-1">
                    <View className="flex items-center gap-2">
                      <Text className="text-lg font-bold text-white">{item.name}</Text>
                      <Badge variant={item.level > 0 ? 'default' : 'secondary'}>
                        Lv.{item.level}/{item.maxLevel}
                      </Badge>
                    </View>
                    <Text className="text-sm text-slate-400 mt-1">{item.description}</Text>
                  </View>
                  {item.level >= item.maxLevel && (
                    <Lock size={20} color="#6b7280" />
                  )}
                </View>

                {/* 效果显示 */}
                <View className="bg-slate-900 bg-opacity-50 rounded-lg p-3 mb-3">
                  <View className="flex items-center gap-2">
                    <Zap size={16} color="#f59e0b" />
                    <Text className="text-sm text-amber-400 font-semibold">
                      {getEffectDescription(item)}
                    </Text>
                  </View>
                </View>

                {/* 购买/升级按钮 */}
                <Button
                  onClick={() => handleBuyOrUpgrade(item.id)}
                  disabled={item.level >= item.maxLevel}
                  className="w-full bg-gradient-to-r from-amber-600 to-orange-600 disabled:from-slate-700 disabled:to-slate-700 disabled:bg-opacity-100"
                >
                  <View className="flex items-center justify-center gap-2">
                    {item.level === 0 ? (
                      <>
                        <Text className="text-white font-semibold">购买</Text>
                        <Text className="text-amber-200">
                          {formatNumber(item.currentPrice)} 负熵
                        </Text>
                      </>
                    ) : item.level < item.maxLevel ? (
                      <>
                        <ChevronUp size={16} color="#ffffff" />
                        <Text className="text-white font-semibold">升级</Text>
                        <Text className="text-amber-200">
                          {formatNumber(item.currentPrice)} 负熵
                        </Text>
                      </>
                    ) : (
                      <>
                        <Text className="text-slate-400 font-semibold">已满级</Text>
                      </>
                    )}
                  </View>
                </Button>

                {/* 下级预览 */}
                {item.level < item.maxLevel && (
                  <View className="mt-2 text-center">
                    <Text className="text-xs text-slate-500">
                      下级价格: {formatNumber(Math.floor(item.basePrice * Math.pow(1.5, item.level + 1)))} 负熵
                    </Text>
                  </View>
                )}
              </View>
            </Card>
          ))}
        </View>

        {/* 底部留白 */}
        <View className="h-4" />
      </ScrollView>
    </View>
  );
};

export default ShopPage;
