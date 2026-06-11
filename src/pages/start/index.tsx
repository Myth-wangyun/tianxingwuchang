import { useEffect, useRef, useState } from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useGameStore } from '@/store/gameStore';
import { Play, RotateCcw, Info, Volume2, VolumeX } from 'lucide-react-taro';
import './index.css';

/**
 * 科幻风格游戏开始界面
 */
const BGM_URL = 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/proxy_01bf0f51?sign=1783790686-09c93bb693-0-565a8d9029d993a445f44b3bc3ae715c9f7f4194c4980b0df2247b7c75619f92';

const StartPage = () => {
  const gameStore = useGameStore();
  const hasSave = gameStore.resources.negentropy > 0;
  const audioRef = useRef<Taro.InnerAudioContext | null>(null);
  const [muted, setMuted] = useState(false);
  const startedRef = useRef(false);

  // 初始化BGM
  useEffect(() => {
    const audio = Taro.createInnerAudioContext();
    audio.src = BGM_URL;
    audio.autoplay = true;
    audio.loop = true;
    audio.volume = 0.4;
    audioRef.current = audio;

    // 尝试自动播放（H5可能被拦截）
    audio.play();

    return () => {
      audio.stop();
      audio.destroy();
      audioRef.current = null;
    };
  }, []);

  // 用户首次交互时确保音乐播放（处理H5 autoplay限制）
  const ensureAudio = () => {
    if (!startedRef.current && audioRef.current) {
      audioRef.current.play();
      startedRef.current = true;
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      if (muted) {
        audioRef.current.volume = 0.4;
      } else {
        audioRef.current.volume = 0;
      }
      setMuted(!muted);
    }
  };

  const handleStartGame = () => {
    ensureAudio();
    if (hasSave) {
      Taro.switchTab({ url: '/pages/index/index' });
    } else {
      Taro.reLaunch({ url: '/pages/story/index?chapter=prologue' });
    }
  };

  const handleContinueGame = () => {
    ensureAudio();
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
      <View className="scan-line-2" />

      {/* 粒子系统（16个） */}
      <View className="particles-container">
        <View className="particle particle-1" />
        <View className="particle particle-2" />
        <View className="particle particle-3" />
        <View className="particle particle-4" />
        <View className="particle particle-5" />
        <View className="particle particle-6" />
        <View className="particle particle-7" />
        <View className="particle particle-8" />
        <View className="particle particle-9" />
        <View className="particle particle-10" />
        <View className="particle particle-11" />
        <View className="particle particle-12" />
        <View className="particle particle-13" />
        <View className="particle particle-14" />
        <View className="particle particle-15" />
        <View className="particle particle-16" />
      </View>

      {/* 异常光点 */}
      <View className="wisp wisp-1" />
      <View className="wisp wisp-2" />
      <View className="wisp wisp-3" />
      <View className="wisp wisp-4" />
      <View className="wisp wisp-5" />
      <View className="wisp wisp-6" />

      {/* 数据流 */}
      <View className="data-stream data-stream-1" />
      <View className="data-stream data-stream-2" />
      <View className="data-stream data-stream-3" />
      <View className="data-stream data-stream-4" />
      <View className="data-stream data-stream-5" />
      <View className="data-stream data-stream-6" />
      <View className="data-stream data-stream-7" />
      <View className="data-stream data-stream-8" />

      {/* 星光 */}
      <View className="star star-1" />
      <View className="star star-2" />
      <View className="star star-3" />
      <View className="star star-4" />
      <View className="star star-5" />
      <View className="star star-6" />
      <View className="star star-7" />
      <View className="star star-8" />
      <View className="star star-9" />
      <View className="star star-10" />

      {/* 能量涟漪 */}
      <View className="energy-ripple energy-ripple-1" />
      <View className="energy-ripple energy-ripple-2" />
      <View className="energy-ripple energy-ripple-3" />
      <View className="energy-ripple energy-ripple-4" />
      <View className="energy-ripple energy-ripple-5" />

      {/* 装饰光晕 */}
      <View className="glow-orb glow-orb-1" />
      <View className="glow-orb glow-orb-2" />
      <View className="glow-orb glow-orb-3" />
      <View className="glow-orb glow-orb-4" />
      <View className="glow-orb glow-orb-5" />

      {/* 主内容 */}
      <View className="flex flex-col items-center min-h-full pt-20">
        {/* 顶部装饰环 */}
        <View className="ring-container">
          <View className="ring-outer" />
          <View className="ring-mid" />
          <View className="ring-inner" />
          <View className="ring-center" />
          <View className="orbit-dot orbit-dot-1" />
          <View className="orbit-dot orbit-dot-2" />
        </View>

        {/* 游戏标题 */}
        <View className="text-center mb-12">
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
          <View className="neg-info mb-6">
            <Text className="neg-text block">已收集 {gameStore.resources.negentropy.toLocaleString()} 负熵</Text>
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
              <Play size={20} color="#93c5fd" className="sci-fi-btn-icon" />
              <Text className="block">{hasSave ? '继 续 游 戏' : '开 始 游 戏'}</Text>
            </View>
          </View>

          {/* 查看进度（仅存档） */}
          {hasSave && (
            <View
              className="sci-fi-btn sci-fi-btn-primary"
              onClick={handleContinueGame}
            >
              <View className="flex items-center justify-center h-full">
                <RotateCcw size={18} color="#93c5fd" className="sci-fi-btn-icon" />
                <Text className="block">查 看 进 度</Text>
              </View>
            </View>
          )}

          {/* 关于游戏 */}
          <View
            className="sci-fi-btn sci-fi-btn-secondary"
            onClick={handleAbout}
          >
            <View className="flex items-center justify-center h-full">
              <Info size={16} color="#94a3b8" className="sci-fi-btn-icon" />
              <Text className="block">关 于 游 戏</Text>
            </View>
          </View>

          <View className="btn-decoration" />

          {/* 重新开始 */}
          <View
            className="sci-fi-btn sci-fi-btn-danger"
            onClick={handleResetGame}
          >
            <Text className="block">重 新 开 始</Text>
          </View>
        </View>

        {/* 版本信息 */}
        <Text className="version-text">V 1.0.0 · 负 熵 觉 醒</Text>
      </View>

      {/* BGM 控制按钮 */}
      <View
        className="bgm-toggle"
        onClick={toggleMute}
      >
        {muted ? (
          <VolumeX size={18} color="#5a6a8a" />
        ) : (
          <Volume2 size={18} color="#93c5fd" />
        )}
      </View>
    </View>
  );
};

export default StartPage;