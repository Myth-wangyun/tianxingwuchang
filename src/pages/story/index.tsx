/**
 * 序章故事页面
 * 支持交互式序章和传统对话式剧情
 */
import { View } from '@tarojs/components';
import { useRouter } from '@tarojs/taro';
import InteractivePrologue from '@/components/InteractivePrologue';

export default function StoryPage() {
  const router = useRouter();
  const { type } = router.params;

  // 根据类型选择渲染模式
  // type = 'interactive' 时使用交互式序章
  const isInteractive = type === 'interactive';

  return (
    <View className="story-page">
      {isInteractive ? (
        <InteractivePrologue />
      ) : (
        <InteractivePrologue />
      )}
    </View>
  );
}
