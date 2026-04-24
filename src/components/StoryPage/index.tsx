import { View, Text } from '@tarojs/components';
import { useState, useEffect } from 'react';
import Taro from '@tarojs/taro';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ChevronRight, ChevronLeft, Sparkles, SkipForward } from 'lucide-react-taro';
import { StoryChapter } from '@/types/story';
import './index.css';

interface StoryPageProps {
  chapter: StoryChapter;
  onComplete?: () => void;
}

/**
 * 剧情页面组件
 */
const StoryPage = ({ chapter, onComplete }: StoryPageProps) => {
  const [currentDialogueIndex, setCurrentDialogueIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const [showAll, setShowAll] = useState(false);

  const currentDialogue = chapter.dialogues[currentDialogueIndex];
  const totalDialogues = chapter.dialogues.length;
  const progress = ((currentDialogueIndex + 1) / totalDialogues) * 100;

  // 打字机效果
  useEffect(() => {
    if (currentDialogue && !showAll) {
      setIsTyping(true);
      setDisplayedText('');

      let index = 0;
      const text = currentDialogue.text;
      const interval = setInterval(() => {
        if (index < text.length) {
          setDisplayedText(text.slice(0, index + 1));
          index++;
        } else {
          setIsTyping(false);
          clearInterval(interval);
        }
      }, 30); // 打字速度

      return () => clearInterval(interval);
    } else if (currentDialogue && showAll) {
      setDisplayedText(currentDialogue.text);
      setIsTyping(false);
    }
  }, [currentDialogue, showAll]);

  // 点击显示全部文本
  const handleDialogueClick = () => {
    if (isTyping) {
      setShowAll(true);
    }
  };

  // 下一条对话
  const handleNext = () => {
    if (currentDialogueIndex < totalDialogues - 1) {
      setCurrentDialogueIndex(currentDialogueIndex + 1);
      setShowAll(false);
    } else {
      // 剧情完成
      handleComplete();
    }
  };

  // 上一条对话
  const handlePrev = () => {
    if (currentDialogueIndex > 0) {
      setCurrentDialogueIndex(currentDialogueIndex - 1);
      setShowAll(false);
    }
  };

  // 跳过剧情
  const handleSkip = () => {
    Taro.showModal({
      title: '跳过剧情',
      content: '确定要跳过剧情吗？这将错过重要的故事内容。',
      success: (res) => {
        if (res.confirm) {
          handleComplete();
        }
      },
    });
  };

  // 完成剧情
  const handleComplete = () => {
    if (onComplete) {
      onComplete();
    } else {
      // 默认跳转到主界面
      Taro.switchTab({
        url: '/pages/index/index',
      });
    }
  };

  return (
    <View className="min-h-full bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 flex flex-col">
      {/* 顶部标题栏 */}
      <View className="bg-slate-800 bg-opacity-80 backdrop-blur p-4 border-b border-slate-700">
        <View className="flex items-center justify-between">
          <View>
            <Text className="text-xl font-bold text-white">{chapter.title}</Text>
            <Text className="text-sm text-slate-400 mt-1 block">{chapter.description}</Text>
          </View>
          <Button
            onClick={handleSkip}
            className="bg-slate-700 hover:bg-slate-600 px-3 py-2"
            size="sm"
          >
            <View className="flex items-center gap-2">
              <SkipForward size={16} color="#94a3b8" />
              <Text className="text-slate-300 text-xs">跳过</Text>
            </View>
          </Button>
        </View>

        {/* 进度条 */}
        <View className="mt-3">
          <View className="h-1 bg-slate-700 rounded-full overflow-hidden">
            <View
              className="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </View>
          <View className="flex justify-between mt-1">
            <Text className="text-xs text-slate-500">
              {currentDialogueIndex + 1} / {totalDialogues}
            </Text>
            <Text className="text-xs text-slate-500">{Math.round(progress)}%</Text>
          </View>
        </View>
      </View>

      {/* 对话内容区 */}
      <View className="flex-1 flex items-center justify-center p-6">
        <Card className="w-full max-w-lg bg-slate-800 bg-opacity-80 backdrop-blur border-slate-700">
          {/* 对话区域 */}
          <View
            className="p-6"
            onClick={handleDialogueClick}
          >
            {/* 说话者 */}
            <View className="flex items-center gap-2 mb-3">
              <Sparkles size={16} color={currentDialogue.speakerColor || '#f59e0b'} />
              <Text
                className="text-base font-semibold"
                style={{ color: currentDialogue.speakerColor || '#f59e0b' }}
              >
                {currentDialogue.speaker}
              </Text>
              {isTyping && <Text className="text-xs text-slate-500 ml-2">●</Text>}
            </View>

            {/* 对话内容 */}
            <View className="min-h-24">
              <Text className="text-base text-slate-300 leading-relaxed">
                {displayedText}
              </Text>
              {isTyping && (
                <Text className="text-slate-500 animate-pulse">|</Text>
              )}
            </View>
          </View>

          {/* 操作按钮 */}
          <View className="border-t border-slate-700 p-4">
            <View className="flex items-center justify-between">
              {/* 上一条 */}
              <Button
                onClick={handlePrev}
                disabled={currentDialogueIndex === 0}
                className="bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 disabled:text-slate-600"
                size="sm"
              >
                <View className="flex items-center gap-2">
                  <ChevronLeft size={16} color="#ffffff" />
                  <Text className="text-white">上一条</Text>
                </View>
              </Button>

              {/* 下一条 */}
              <Button
                onClick={handleNext}
                disabled={isTyping}
                className="bg-gradient-to-r from-amber-600 to-orange-600 disabled:from-slate-700 disabled:to-slate-700"
                size="sm"
              >
                <View className="flex items-center gap-2">
                  <Text className="text-white">
                    {currentDialogueIndex === totalDialogues - 1 ? '完成' : '下一条'}
                  </Text>
                  <ChevronRight size={16} color="#ffffff" />
                </View>
              </Button>
            </View>
          </View>
        </Card>
      </View>

      {/* 提示 */}
      <View className="p-4 text-center">
        <Text className="text-xs text-slate-500">
          {isTyping ? '点击对话可立即显示全部内容' : '点击下一条继续剧情'}
        </Text>
      </View>
    </View>
  );
};

export default StoryPage;
