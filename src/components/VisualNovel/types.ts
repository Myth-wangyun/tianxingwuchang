// 视觉小说特效类型定义

export type EffectType =
  | 'show_notifications'
  | 'mirror_delay'
  | 'freezing_water'
  | 'traffic_freeze'
  | 'cat_suspension'
  | 'double_clock'
  | 'superposition_meat'
  | 'time_glitch'
  | 'cup_float'
  | 'sky_crack'
  | 'leaves_reverse'
  | 'orange_red_stream'
  | 'entropy_display'
  | 'title_appear'
  | 'scene_transition'

export interface EffectConfig {
  type: EffectType
  trigger: string // 对话ID
  duration?: number
  params?: Record<string, unknown>
}

// 特效基类接口
export interface ICanvasEffect {
  id: string
  type: EffectType
  start(): void
  stop(): void
  update?(deltaTime?: number): void
  render?(ctx?: CanvasRenderingContext2D, width?: number, height?: number): void
  isActive(): boolean
}

// 特效参数
export interface MirrorDelayParams {
  delayMs?: number
}

export interface FreezingWaterParams {
  speed?: number
}

export interface TrafficFreezeParams {
  freezeDuration?: number
}

export interface DoubleClockParams {
  offsetMs?: number
}

export interface SuperpositionMeatParams {
  offsetMs?: number
}

export interface TimeGlitchParams {
  intensity?: number
}

export interface CupFloatParams {
  amplitude?: number
  frequency?: number
}

export interface SkyCrackParams {
  spreadSpeed?: number
}

export interface OrangeRedStreamParams {
  particleCount?: number
}

export interface EntropyDisplayParams {
  text?: string
}

export interface TitleAppearParams {
  title?: string
  subtitle?: string
}
