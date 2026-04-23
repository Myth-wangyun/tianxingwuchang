import { View, Text, ScrollView } from '@tarojs/components';
import { useGameStore } from '@/store/gameStore';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Lock } from 'lucide-react-taro';

/**
 * 碎片图鉴页面
 */
const FragmentsPage = () => {
  const gameStore = useGameStore();

  // 碎片类型映射
  const fragmentTypeNames: Record<string, string> = {
    memory: '记忆碎片',
    lastWords: '遗言碎片',
    world: '世界碎片',
    loop: '循环碎片',
    watcher: '守望者碎片',
  };

  // 碎片类型颜色
  const fragmentTypeColors: Record<string, string> = {
    memory: 'text-blue-400 bg-blue-400 bg-opacity-20',
    lastWords: 'text-gray-400 bg-gray-400 bg-opacity-20',
    world: 'text-purple-400 bg-purple-400 bg-opacity-20',
    loop: 'text-orange-400 bg-orange-400 bg-opacity-20',
    watcher: 'text-yellow-400 bg-yellow-400 bg-opacity-20',
  };

  // 章节名称映射
  const chapterNames: Record<string, string> = {
    prologue: '序章',
    chapter1: '第一章',
    chapter2: '第二章',
    chapter3: '第三章',
    chapter4: '第四章',
    finale: '终章',
  };

  // 按章节分组碎片
  const groupFragmentsByChapter = () => {
    const groups: Record<string, typeof gameStore.fragments> = {};
    gameStore.fragments.forEach((fragment) => {
      if (!groups[fragment.chapter]) {
        groups[fragment.chapter] = [];
      }
      groups[fragment.chapter].push(fragment);
    });
    return groups;
  };

  const fragmentGroups = groupFragmentsByChapter();

  // 收集进度
  const totalFragments = gameStore.fragments.length;
  const collectedFragments = gameStore.fragments.filter((f) => f.collected).length;
  const progress = ((collectedFragments / totalFragments) * 100).toFixed(0);

  return (
    <View className="min-h-full bg-gradient-to-b from-slate-900 to-slate-800">
      {/* 顶部标题 */}
      <View className="bg-slate-800 bg-opacity-80 backdrop-blur p-4 border-b border-slate-700">
        <View>
          <Text className="text-xl font-bold text-white">碎片图鉴</Text>
          <View className="mt-2">
            <Text className="text-sm text-slate-400">
              收集进度: <Text className="text-amber-400 font-semibold">{collectedFragments}/{totalFragments}</Text>
              <Text className="text-slate-500 ml-2">({progress}%)</Text>
            </Text>
          </View>
        </View>
      </View>

      {/* 碎片列表 */}
      <ScrollView scrollY className="p-4" style={{ height: 'calc(100vh - 150px)' }}>
        <View className="space-y-6">
          {Object.entries(fragmentGroups).map(([chapter, fragments]) => (
            <View key={chapter}>
              {/* 章节标题 */}
              <View className="mb-3">
                <Text className="text-lg font-bold text-white">{chapterNames[chapter] || chapter}</Text>
              </View>

              {/* 碎片卡片 */}
              <View className="space-y-3">
                {fragments.map((fragment) => (
                  <Card key={fragment.id} className="bg-slate-800 bg-opacity-50 border-slate-700 overflow-hidden">
                    <View className="p-4">
                      <View className="flex items-start gap-3">
                        {/* 碎片图标 */}
                        <View
                          className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                            fragment.collected ? fragmentTypeColors[fragment.type] : 'bg-slate-900'
                          }`}
                        >
                          {fragment.collected ? (
                            <Sparkles size={24} color={fragment.type === 'memory' ? '#60a5fa' : '#a855f7'} />
                          ) : (
                            <Lock size={24} color="#4b5563" />
                          )}
                        </View>

                        {/* 碎片信息 */}
                        <View className="flex-1">
                          <View className="flex items-start justify-between">
                            <View className="flex-1">
                              <Text
                                className={`text-base font-semibold ${
                                  fragment.collected ? 'text-white' : 'text-slate-500'
                                }`}
                              >
                                {fragment.collected ? fragment.name : '???'}
                              </Text>
                              {fragment.collected && (
                                <Text className="text-sm text-slate-400 mt-1">{fragment.description}</Text>
                              )}
                            </View>
                          </View>

                          {/* 碎片类型标签 */}
                          {fragment.collected && (
                            <Badge variant="secondary" className={`${fragmentTypeColors[fragment.type]} mt-2`}>
                              {fragmentTypeNames[fragment.type]}
                            </Badge>
                          )}
                        </View>
                      </View>
                    </View>
                  </Card>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* 底部留白 */}
        <View className="h-4" />
      </ScrollView>
    </View>
  );
};

export default FragmentsPage;
