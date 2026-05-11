/**
 * 序章故事页面
 * 支持交互式序章
 */
import { View } from '@tarojs/components';
import InteractivePrologue from '@/components/InteractivePrologue';

export default function StoryPage() {
  return (
    <View className="story-page">
      <InteractivePrologue prologueId="prologue_scene1" />
    </View>
  );
}
