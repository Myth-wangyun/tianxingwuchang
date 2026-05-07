/**
 * 科幻风格按钮组件
 * 提供多种科幻风格的交互按钮
 */
import { useState } from 'react';
import { Text, View } from '@tarojs/components';
import { 
  BellOff, Flame, Hand, Footprints, Eye, ArrowRight, Smartphone, 
  MessageCircle, ClipboardList, Stethoscope, Coffee, Utensils, 
  Brain, Play, ChevronRight, Bell, Ghost, Radio, Wifi, WifiOff, 
  Clock, Scan, Zap, Heart, Thermometer, Activity, UserX, CircleAlert
} from 'lucide-react-taro';
import './index.css';

// 图标映射
const iconMap: Record<string, React.ComponentType<any>> = {
  'bell-off': BellOff,
  'flame': Flame,
  'hand': Hand,
  'footprints': Footprints,
  'eye': Eye,
  'arrow-right': ArrowRight,
  'smartphone': Smartphone,
  'message-circle': MessageCircle,
  'clipboard-list': ClipboardList,
  'stethoscope': Stethoscope,
  'coffee': Coffee,
  'utensils': Utensils,
  'brain': Brain,
  'play': Play,
  'chevron-right': ChevronRight,
  'bell': Bell,
  'ghost': Ghost,
  'radio': Radio,
  'wifi': Wifi,
  'wifi-off': WifiOff,
  'clock': Clock,
  'scan': Scan,
  'zap': Zap,
  'heart': Heart,
  'thermometer': Thermometer,
  'activity': Activity,
  'user-x': UserX,
  'alert-triangle': CircleAlert,
};

interface SciButtonProps {
  label: string;
  icon?: string;
  onClick?: (e?: any) => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'glow';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  showProgress?: boolean;
  progressDuration?: number;
  countTarget?: number;
  countCurrent?: number;
  className?: string;
}

export const SciButton: React.FC<SciButtonProps> = ({
  label,
  icon,
  onClick,
  disabled = false,
  variant = 'primary',
  size = 'medium',
  loading = false,
  showProgress = false,
  progressDuration = 0,
  countTarget = 0,
  countCurrent = 0,
  className = '',
}) => {
  const [isHolding, setIsHolding] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);

  const IconComponent = icon ? iconMap[icon] : null;

  // 长按处理
  const handleTouchStart = () => {
    if (progressDuration > 0) {
      setIsHolding(true);
      const startTime = Date.now();
      const interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / progressDuration, 1);
        setHoldProgress(progress);
        if (progress >= 1) {
          clearInterval(interval);
          setIsHolding(false);
          onClick?.();
        }
      }, 16);
    }
  };

  const handleTouchEnd = () => {
    if (isHolding) {
      setIsHolding(false);
      setHoldProgress(0);
    }
  };

  // 点击处理
  const handleClick = () => {
    if (!disabled && !loading && !isHolding && progressDuration === 0) {
      onClick?.();
    }
  };

  // 计算按钮样式
  const buttonClass = [
    'sci-button',
    `sci-button--${variant}`,
    `sci-button--${size}`,
    disabled ? 'sci-button--disabled' : '',
    loading ? 'sci-button--loading' : '',
    isHolding ? 'sci-button--holding' : '',
    className,
  ].filter(Boolean).join(' ');

  const iconSize = size === 'small' ? 16 : size === 'large' ? 28 : 22;

  return (
    <View
      className={buttonClass}
      onClick={handleClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
    >
      {/* 外圈装饰 */}
      <View className="sci-button__ring" />
      <View className="sci-button__ring sci-button__ring--2" />

      {/* 进度环（长按时显示） */}
      {showProgress && progressDuration > 0 && (
        <View className="sci-button__progress-ring">
          <View
            className="sci-button__progress-fill"
            style={{ transform: `rotate(${holdProgress * 360}deg)` }}
          />
        </View>
      )}

      {/* 按钮内容 */}
      <View className="sci-button__content">
        {IconComponent && (
          <View className="sci-button__icon-wrapper">
            <IconComponent size={iconSize} color="#00b4ff" />
          </View>
        )}
        <Text className="sci-button__label">{label}</Text>

        {/* 计数显示 */}
        {countTarget > 0 && (
          <View className="sci-button__count">
            <Text className="sci-button__count-text">{countCurrent}/{countTarget}</Text>
          </View>
        )}

        {/* 箭头图标 */}
        {!IconComponent && variant !== 'ghost' && (
          <View className="sci-button__arrow">
            <ChevronRight size={16} color="rgba(0, 180, 255, 0.6)" />
          </View>
        )}
      </View>

      {/* 发光效果 */}
      <View className="sci-button__glow" />
    </View>
  );
};

// 选择按钮组
interface SciChoiceButtonProps {
  label: string;
  icon?: string;
  onClick?: (e?: any) => void;
  selected?: boolean;
  disabled?: boolean;
}

export const SciChoiceButton: React.FC<SciChoiceButtonProps> = ({
  label,
  icon,
  onClick,
  selected = false,
  disabled = false,
}) => {
  const IconComponent = icon ? iconMap[icon] : null;

  return (
    <View
      className={`sci-choice-button ${selected ? 'sci-choice-button--selected' : ''} ${disabled ? 'sci-choice-button--disabled' : ''}`}
      onClick={onClick}
    >
      <View className="sci-choice-button__border" />
      <View className="sci-choice-button__content">
        {IconComponent && (
          <View className="sci-choice-button__icon">
            <IconComponent size={18} color="#64b4ff" />
          </View>
        )}
        <Text className="sci-choice-button__label">{label}</Text>
      </View>
      {selected && <View className="sci-choice-button__indicator" />}
    </View>
  );
};

// 状态指示器按钮
interface SciStateButtonProps {
  label: string;
  state: 'normal' | 'warning' | 'danger' | 'success';
  onClick?: () => void;
}

export const SciStateButton: React.FC<SciStateButtonProps> = ({
  label,
  state,
  onClick,
}) => {
  return (
    <View
      className={`sci-state-button sci-state-button--${state}`}
      onClick={onClick}
    >
      <View className="sci-state-button__dot" />
      <Text className="sci-state-button__label">{label}</Text>
    </View>
  );
};

export default SciButton;
