import { useEffect, useState } from 'react'
import { View, Text } from '@tarojs/components'
import {
  ChevronRight,
  Loader,
  Power,
  Triangle,
  PowerOff,
  Sparkles,
  Zap,
  Octagon
} from 'lucide-react-taro'
import './index.css'

// 图标映射
const iconMap: Record<string, any> = {
  chevron_right: ChevronRight,
  loader: Loader,
  power: Power,
  triangle: Triangle,
  power_off: PowerOff,
  sparkles: Sparkles,
  zap: Zap,
  octagon: Octagon,
}

interface SciButtonProps {
  children?: React.ReactNode
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'glow' | 'terminal'
  size?: 'small' | 'medium' | 'large'
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
  loading?: boolean
  disabled?: boolean
  progress?: number
  onClick?: (e?: any) => void
  className?: string
  style?: React.CSSProperties
}

const SciButton: React.FC<SciButtonProps> = ({
  children,
  variant = 'primary',
  size = 'medium',
  icon,
  iconPosition = 'right',
  loading = false,
  disabled = false,
  progress,
  onClick,
  className = '',
  style = {}
}) => {
  const [glitchActive, setGlitchActive] = useState(false)
  const [scanlineOffset, setScanlineOffset] = useState(0)

  useEffect(() => {
    if (variant === "glow" || variant === "danger") {
      const interval = setInterval(() => {
        setScanlineOffset(prev => (prev + 1) % 20)
      }, 100)
      return () => clearInterval(interval)
    }
  }, [variant])

  const handleClick = (e: any) => {
    if (disabled || loading) return
    setGlitchActive(true)
    setTimeout(() => setGlitchActive(false), 150)
    onClick?.(e)
  }

  const IconComponent = typeof icon === "string" ? iconMap[icon] : null
  const sizeClass = "sci-btn-" + size

  const renderProgressRing = () => {
    if (progress === undefined) return null
    const radius = size === "large" ? 28 : size === "medium" ? 22 : 16
    const circumference = 2 * Math.PI * radius
    const strokeDashoffset = circumference * (1 - progress / 100)

    return (
      <View className="sci-btn-progress-ring">
        <svg width={radius * 2 + 8} height={radius * 2 + 8} viewBox={"0 0 " + (radius * 2 + 8) + " " + (radius * 2 + 8)}>
          <circle
            cx={radius + 4}
            cy={radius + 4}
            r={radius}
            fill="none"
            stroke="rgba(0, 255, 136, 0.2)"
            strokeWidth="2"
          />
          <circle
            cx={radius + 4}
            cy={radius + 4}
            r={radius}
            fill="none"
            stroke="#00ff88"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform={"rotate(-90 " + (radius + 4) + " " + (radius + 4) + ")"}
            style={{ filter: "drop-shadow(0 0 4px #00ff88)" }}
          />
        </svg>
      </View>
    )
  }

  const renderScanlines = () => {
    if (variant !== "glow" && variant !== "danger") return null
    return (
      <View className="sci-btn-scanlines">
        {Array.from({ length: 8 }).map((_, i) => (
          <View
            key={i}
            className="sci-btn-scanline"
            style={{
              top: (scanlineOffset + i * 3) % 24 + "px",
              opacity: 0.3 + Math.random() * 0.3
            }}
          />
        ))}
      </View>
    )
  }

  const renderGlitchLayers = () => {
    if (!glitchActive) return null
    return (
      <>
        <View className="sci-btn-glitch-r" />
        <View className="sci-btn-glitch-b" />
      </>
    )
  }

  return (
    <View
      className={
        "sci-btn " + sizeClass + " sci-btn-" + variant +
        (disabled ? " sci-btn-disabled" : "") +
        (loading ? " sci-btn-loading" : "") +
        (glitchActive ? " sci-btn-glitch-active" : "") +
        " " + className
      }
      onClick={handleClick}
      style={style}
    >
      {renderScanlines()}
      {renderGlitchLayers()}
      {renderProgressRing()}
      <View className="sci-btn-content">
        {IconComponent && iconPosition === "left" && !loading && (
          <View className="sci-btn-icon-left">
            <IconComponent size={size === "large" ? 20 : size === "medium" ? 16 : 12} />
          </View>
        )}
        {loading && (
          <View className="sci-btn-icon-left">
            <Loader size={size === "large" ? 20 : size === "medium" ? 16 : 12} color="#00ff88" className="sci-btn-spinner" />
          </View>
        )}
        {children && (
          <Text className="sci-btn-text">{children}</Text>
        )}
        {IconComponent && iconPosition === "right" && !loading && (
          <View className="sci-btn-icon-right">
            <IconComponent size={size === "large" ? 20 : size === "medium" ? 16 : 12} />
          </View>
        )}
      </View>
      {variant === "glow" && <View className="sci-btn-glow-border" />}
    </View>
  )
}

interface SciChoiceButtonProps {
  children?: React.ReactNode
  selected?: boolean
  onClick?: (e?: any) => void
  disabled?: boolean
  icon?: React.ReactNode
}

export const SciChoiceButton: React.FC<SciChoiceButtonProps> = ({
  children,
  selected = false,
  onClick,
  disabled = false,
  icon
}) => {
  const IconComponent = typeof icon === "string" ? iconMap[icon] : null

  return (
    <View
      className={
        "sci-choice-btn" +
        (selected ? " sci-choice-btn-selected" : "") +
        (disabled ? " sci-choice-btn-disabled" : "")
      }
      onClick={(e) => {
        if (!disabled) {
          e?.stopPropagation?.()
          onClick?.(e)
        }
      }}
    >
      {(IconComponent || typeof icon !== "string") && (
        <View className="sci-choice-icon">
          {IconComponent ? <IconComponent size={16} /> : icon}
        </View>
      )}
      <Text className="sci-choice-text">{children}</Text>
      {selected && <View className="sci-choice-indicator" />}
    </View>
  )
}

interface TerminalTextProps {
  children: React.ReactNode
  className?: string
  blinking?: boolean
}

export const TerminalText: React.FC<TerminalTextProps> = ({
  children,
  className = "",
  blinking = false
}) => {
  return (
    <View className={"terminal-text " + (blinking ? "terminal-blink" : "") + " " + className}>
      <Text className="terminal-text-content">{children}</Text>
      {blinking && <View className="terminal-cursor" />}
    </View>
  )
}

export default SciButton
