import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useGameStore } from '@/store/gameStore';
import { Play, RotateCcw, Info } from 'lucide-react-taro';
import './index.css';

/**
 * 科幻风格游戏开始界面
 */
const StartPage = () => {
  const gameStore = useGameStore();
  const hasSave = gameStore.resources.negentropy > 0;

  const handleStartGame = () => {
    if (hasSave) {
      Taro.switchTab({ url: '/pages/index/index' });
    } else {
      Taro.reLaunch({ url: '/pages/story/index?chapter=prologue' });
    }
  };

  const handleContinueGame = () => {
    Taro.switchTab({ url: '/pages/index/index' });
  };

  const handleResetGame = () => {
    Taro.showModal({
      title: '确认重置',
      content: '确定要重新开始游戏吗？所有进度将被清除。',
      success: (res) => {
        if (res.confirm) {
          gameStore.resetGame();
          Taro.showToast({ title: '已重置游戏', icon: 'success' });
        }
      },
    });
  };

  const handleAbout = () => {
    Taro.showModal({
      title: '关于《天行无常》',
      content: '一款放置收集 + 场景探索 + 剧情解谜 + 策略养成融合的游戏。玩家扮演世界崩塌中的觉醒者，通过收集负熵、稳定区域、探索真相，最终做出震撼的结局选择。',
      showCancel: false,
    });
  };

  return (
    <View className="start-container">
      {/* 背景网格 */}
      <View className="grid-overlay" />

      {/* 扫描线 */}
      <View className="scan-line" />

      {/* 粒子系统 */}
      <View className="particles-container">
        <View className="particle particle-1" />
        <View className="particle particle-2" />
        <View className="particle particle-3" />
        <View className="particle particle-4" />
        <View className="particle particle-5" />
        <View className="particle particle-6" />
        <View className="particle particle-7" />
        <View className="particle particle-8" />
      </View>

      {/* 异常光点 */}
      <View className="wisp wisp-1" />
      <View className="wisp wisp-2" />
      <View className="wisp wisp-3" />
      <View className="wisp wisp-4" />

      {/* 数据流 */}
      <View className="data-stream data-stream-1" />
      <View className="data-stream data-stream-2" />
      <View className="data-stream data-stream-3" />
      <View className="data-stream data-stream-4" />
      <View className="data-stream data-stream-5" />
      <View className="data-stream data-stream-6" />

      {/* 星光 */}
      <View className="star star-1" />
      <View className="star star-2" />
      <View className="star star-3" />
      <View className="star star-4" />
      <View className="star star-5" />
      <View className="star star-6" />

      {/* 能量涟漪 */}
      <View className="energy-ripple energy-ripple-1" />
      <View className="energy-ripple energy-ripple-2" />
      <View className="energy-ripple energy-ripple-3" />

      {/* 装饰光晕 */}
      <View className="glow-orb glow-orb-1" />
      <View className="glow-orb glow-orb-2" />
      <View className="glow-orb glow-orb-3" />
      <View className="glow-orb glow-orb-4" />

      {/* 主内容 */}
      <View className="flex flex-col items-center min-h-full pt-24">
        {/* 顶部装饰环 */}
        <View className="ring-container">
          <View className="ring-outer" />
          <View className="ring-mid" />
          <View className="ring-inner" />
          <View className="ring-center" />
        </View>

        {/* 游戏标题 */}
        <View className="text-center mb-10">
          <Text className="title-main block">
            天行无常
          </Text>
          <Text className="title-sub block">
            WORLD IN COLLAPSE
          </Text>
          <View className="title-separator" />
          <Text className="subtitle-line block">
            末 日 秩 序 · 熵 增 崩 溃
          </Text>
        </View>

        {/* 负熵信息 */}
        {hasSave && (
          <View className="mb-6 px-6 py-2 rounded-full" style={{ border: '1px solid rgba(251, 191, 36, 0.2)', background: 'rgba(251, 191, 36, 0.05)' }}>
            <Text className="text-sm text-amber-400">
              已收集 {gameStore.resources.negentropy.toLocaleString()} 负熵
            </Text>
          </View>
        )}

        {/* 按钮区域 */}
        <View className="buttons-container">
          {/* 开始/继续游戏 */}
          <View
            className="sci-fi-btn sci-fi-btn-primary"
            onClick={handleStartGame}
          >
            <View className="flex items-center justify-center h-full">
              <Play size={18} color="#93c5fd" className="sci-fi-btn-icon" />
              <Text>{hasSave ? '继续游戏' : '开始游戏'}</Text>
            </View>
          </View>

          {/* 查看进度（仅存档） */}
          {hasSave && (
            <View
              className="sci-fi-btn sci-fi-btn-primary"
              onClick={handleContinueGame}
            >
              <View className="flex items-center justify-center h-full">
                <RotateCcw size={16} color="#93c5fd" className="sci-fi-btn-icon" />
                <Text>查看进度</Text>
              </View>
            </View>
          )}

          {/* 关于游戏 */}
          <View
            className="sci-fi-btn sci-fi-btn-secondary"
            onClick={handleAbout}
          >
            <View className="flex items-center justify-center h-full">
              <Info size={14} color="#94a3b8" className="sci-fi-btn-icon" />
              <Text>关于游戏</Text>
            </View>
          </View>

          <View className="btn-decoration" />

          {/* 重新开始 */}
          <View
            className="sci-fi-btn sci-fi-btn-danger"
            onClick={handleResetGame}
          >
            <Text>重新开始</Text>
          </View>
        </View>

        {/* 版本信息 */}
        <Text className="version-text">V 1.0.0 · 负 熵 觉 醒</Text>
      </View>
    </View>
  );
};

export default StartPage;