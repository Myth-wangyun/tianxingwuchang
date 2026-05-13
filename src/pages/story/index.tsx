/**
 * 序章故事页面
 * 支持交互式序章、结尾过渡和传统对话式剧情
 */
import { View } from '@tarojs/components';
import { useRouter } from '@tarojs/taro';
import InteractivePrologue from '@/components/InteractivePrologue';
import PrologueEnding from '@/components/PrologueEnding';
import ChapterOneStart from '@/components/ChapterOneStart';

export default function StoryPage() {
  const router = useRouter();
  const { mode } = router.params;

  // 根据mode选择渲染模式
  // mode = 'ending' 时显示序章结尾过渡
  // mode = 'chapter1' 时显示第一章开始
  // type = 'interactive' 时使用交互式序章（默认）
  const renderMode = mode || 'interactive';

  return (
    <View className="story-page">
      {renderMode === 'ending' ? (
        <PrologueEnding />
      ) : renderMode === 'chapter1' ? (
        <ChapterOneStart />
      ) : (
        <InteractivePrologue />
      )}
    </View>
  );
}
