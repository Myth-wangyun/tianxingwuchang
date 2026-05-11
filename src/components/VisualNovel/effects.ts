// 天行无常 - Canvas特效实现
// 简化版本，确保类型安全

import type { ICanvasEffect, EffectType } from './types'

// ==================== 特效1: 镜子延迟 ====================
export class MirrorDelayEffect implements ICanvasEffect {
  id = 'mirror_delay'
  type: EffectType = 'mirror_delay'
  private active = false
  private delayFrames = 0
  private maxDelay = 6 // 约0.3秒

  start(): void {
    this.active = true
    this.delayFrames = 0
  }

  stop(): void {
    this.active = false
    this.delayFrames = 0
  }

  update(): void {
    if (this.active) {
      this.delayFrames++
      if (this.delayFrames > this.maxDelay) {
        this.delayFrames = 0
      }
    }
  }

  render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    if (!this.active) return

    const centerX = width / 2
    const centerY = height / 2.5
    const mirrorWidth = width * 0.4
    const mirrorHeight = height * 0.35

    // 镜子边框
    ctx.strokeStyle = '#8B7355'
    ctx.lineWidth = 8
    ctx.strokeRect(centerX - mirrorWidth / 2, centerY - mirrorHeight / 2, mirrorWidth, mirrorHeight)

    // 镜子背景
    const gradient = ctx.createLinearGradient(
      centerX - mirrorWidth / 2,
      centerY - mirrorHeight / 2,
      centerX + mirrorWidth / 2,
      centerY + mirrorHeight / 2
    )
    gradient.addColorStop(0, 'rgba(200, 210, 220, 0.3)')
    gradient.addColorStop(0.5, 'rgba(180, 195, 210, 0.2)')
    gradient.addColorStop(1, 'rgba(160, 180, 200, 0.3)')
    ctx.fillStyle = gradient
    ctx.fillRect(centerX - mirrorWidth / 2 + 4, centerY - mirrorHeight / 2 + 4, mirrorWidth - 8, mirrorHeight - 8)

    // 人脸
    const faceWidth = mirrorWidth * 0.3
    const faceHeight = mirrorHeight * 0.4
    const faceX = centerX
    const faceY = centerY - mirrorHeight * 0.1

    ctx.fillStyle = 'rgba(255, 220, 200, 0.8)'
    ctx.beginPath()
    ctx.ellipse(faceX, faceY, faceWidth / 2, faceHeight / 2, 0, 0, Math.PI * 2)
    ctx.fill()

    // 眼睛
    const eyeY = faceY - faceHeight * 0.15
    const leftEyeX = faceX - faceWidth * 0.15
    const rightEyeX = faceX + faceWidth * 0.15

    ctx.fillStyle = '#333'
    ctx.beginPath()
    ctx.arc(leftEyeX, eyeY, 4, 0, Math.PI * 2)
    ctx.arc(rightEyeX, eyeY, 4, 0, Math.PI * 2)
    ctx.fill()

    // 眨眼闪烁
    if (this.delayFrames > this.maxDelay / 2) {
      ctx.fillStyle = 'rgba(100, 100, 100, 0.3)'
      ctx.fillRect(leftEyeX - 8, eyeY - 2, 16, 4)
      ctx.fillRect(rightEyeX - 8, eyeY - 2, 16, 4)
    }
  }

  isActive(): boolean {
    return this.active
  }
}

// ==================== 特效2: 结冰效果 ====================
export class FreezingWaterEffect implements ICanvasEffect {
  id = 'freezing_water'
  type: EffectType = 'freezing_water'
  private active = false
  private progress = 0
  private maxProgress = 100

  start(): void {
    this.active = true
    this.progress = 0
  }

  stop(): void {
    this.active = false
  }

  update(): void {
    if (this.active && this.progress < this.maxProgress) {
      this.progress += 2
    }
  }

  render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    if (!this.active) return

    const centerX = width / 2
    const centerY = height / 2 + height * 0.1
    const cupWidth = width * 0.15
    const cupHeight = height * 0.2

    // 玻璃杯
    ctx.strokeStyle = 'rgba(200, 220, 255, 0.8)'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(centerX - cupWidth / 2, centerY - cupHeight / 2)
    ctx.lineTo(centerX - cupWidth / 2 - 5, centerY + cupHeight / 2)
    ctx.lineTo(centerX + cupWidth / 2 + 5, centerY + cupHeight / 2)
    ctx.lineTo(centerX + cupWidth / 2, centerY - cupHeight / 2)
    ctx.closePath()
    ctx.stroke()

    // 结冰部分
    const freezeProgress = this.progress / this.maxProgress
    const waterTop = centerY - cupHeight / 2 + 10
    const waterBottom = centerY + cupHeight / 2 - 10
    const frozenTop = waterBottom - (waterBottom - waterTop) * freezeProgress

    ctx.fillStyle = 'rgba(230, 240, 255, 0.9)'
    ctx.beginPath()
    ctx.moveTo(centerX - cupWidth / 2 + 5, frozenTop)
    ctx.lineTo(centerX - cupWidth / 2 - 2, waterBottom)
    ctx.lineTo(centerX + cupWidth / 2 + 2, waterBottom)
    ctx.lineTo(centerX + cupWidth / 2 - 5, frozenTop)
    ctx.closePath()
    ctx.fill()

    // 冰晶
    if (freezeProgress > 0.1) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)'
      ctx.lineWidth = 1
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2
        ctx.beginPath()
        ctx.moveTo(centerX, frozenTop)
        ctx.lineTo(centerX + Math.cos(angle) * 15, frozenTop + Math.sin(angle) * 10)
        ctx.stroke()
      }
    }

    // 霜冻边缘
    if (freezeProgress > 0.3) {
      ctx.strokeStyle = 'rgba(200, 220, 255, 0.6)'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(centerX - cupWidth / 2 - 5, waterBottom)
      ctx.lineTo(centerX - cupWidth / 2 - 8, frozenTop)
      ctx.stroke()
    }
  }

  isActive(): boolean {
    return this.active
  }
}

// ==================== 特效3: 交通冻结 ====================
export class TrafficFreezeEffect implements ICanvasEffect {
  id = 'traffic_freeze'
  type: EffectType = 'traffic_freeze'
  private active = false

  start(): void {
    this.active = true
  }

  stop(): void {
    this.active = false
  }

  update(): void {}

  render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    if (!this.active) return

    // 半透明遮罩表示冻结
    ctx.fillStyle = 'rgba(100, 150, 200, 0.2)'
    ctx.fillRect(0, 0, width, height)

    // 冻结符号
    ctx.fillStyle = 'rgba(150, 200, 255, 0.8)'
    ctx.font = 'bold 48px sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('❄', width / 2, height / 2)
  }

  isActive(): boolean {
    return this.active
  }
}

// ==================== 特效4: 悬浮猫咪 ====================
export class CatSuspensionEffect implements ICanvasEffect {
  id = 'cat_suspension'
  type: EffectType = 'cat_suspension'
  private active = false
  private offset = 0

  start(): void {
    this.active = true
    this.offset = 0
  }

  stop(): void {
    this.active = false
  }

  update(): void {
    if (this.active) {
      this.offset = Math.sin(Date.now() / 500) * 10
    }
  }

  render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    if (!this.active) return

    const catX = width * 0.8
    const catY = height * 0.6 + this.offset

    // 猫咪轮廓
    ctx.fillStyle = 'rgba(100, 100, 100, 0.6)'
    ctx.font = '48px sans-serif'
    ctx.fillText('🐱', catX, catY)

    // 悬浮光效
    ctx.strokeStyle = 'rgba(200, 200, 100, 0.5)'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.ellipse(catX, catY + 20, 20, 5, 0, 0, Math.PI * 2)
    ctx.stroke()
  }

  isActive(): boolean {
    return this.active
  }
}

// ==================== 特效5: 双钟重叠 ====================
export class DoubleClockEffect implements ICanvasEffect {
  id = 'double_clock'
  type: EffectType = 'double_clock'
  private active = false

  start(): void {
    this.active = true
  }

  stop(): void {
    this.active = false
  }

  update(): void {}

  render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    if (!this.active) return

    const centerX = width / 2
    const centerY = height / 3

    // 正常时钟
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)'
    ctx.font = 'bold 32px sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('10:30', centerX, centerY)

    // 异常时钟（偏移）
    ctx.fillStyle = 'rgba(255, 100, 100, 0.7)'
    ctx.fillText('10:30', centerX + 5, centerY + 5)

    // 提示文字
    ctx.fillStyle = 'rgba(255, 200, 200, 0.8)'
    ctx.font = '14px sans-serif'
    ctx.fillText('（两个时间重叠）', centerX, centerY + 25)
  }

  isActive(): boolean {
    return this.active
  }
}

// ==================== 特效6: 叠加态肉块 ====================
export class SuperpositionMeatEffect implements ICanvasEffect {
  id = 'superposition_meat'
  type: EffectType = 'superposition_meat'
  private active = false
  private phase = 0

  start(): void {
    this.active = true
    this.phase = 0
  }

  stop(): void {
    this.active = false
  }

  update(): void {
    if (this.active) {
      this.phase += 0.1
    }
  }

  render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    if (!this.active) return

    const centerX = width / 2
    const centerY = height / 2
    const size = 40

    // 叠加效果
    ctx.globalAlpha = 0.5
    ctx.fillStyle = 'rgba(200, 100, 100, 0.5)'
    ctx.beginPath()
    ctx.arc(centerX - 3, centerY - 3, size, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = 'rgba(100, 200, 100, 0.5)'
    ctx.beginPath()
    ctx.arc(centerX + 3, centerY + 3, size, 0, Math.PI * 2)
    ctx.fill()

    ctx.globalAlpha = 1
    ctx.fillStyle = 'rgba(180, 120, 120, 0.8)'
    ctx.beginPath()
    ctx.arc(centerX, centerY, size, 0, Math.PI * 2)
    ctx.fill()

    // 叠加符号
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'
    ctx.font = '14px sans-serif'
    ctx.fillText('叠加态', centerX, centerY + size + 20)
  }

  isActive(): boolean {
    return this.active
  }
}

// ==================== 特效7: 时间故障 ====================
export class TimeGlitchEffect implements ICanvasEffect {
  id = 'time_glitch'
  type: EffectType = 'time_glitch'
  private active = false
  private glitchFrames = 0

  start(): void {
    this.active = true
    this.glitchFrames = 0
  }

  stop(): void {
    this.active = false
    this.glitchFrames = 0
  }

  update(): void {
    if (this.active) {
      this.glitchFrames++
      if (this.glitchFrames > 30) {
        this.stop()
      }
    }
  }

  render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    if (!this.active) return

    // 故障线条
    ctx.fillStyle = 'rgba(255, 0, 0, 0.3)'
    for (let i = 0; i < 5; i++) {
      const y = Math.random() * height
      const h = 2 + Math.random() * 4
      ctx.fillRect(0, y, width, h)
    }

    ctx.fillStyle = 'rgba(0, 255, 255, 0.3)'
    for (let i = 0; i < 5; i++) {
      const y = Math.random() * height
      const h = 2 + Math.random() * 4
      ctx.fillRect(0, y, width, h)
    }

    // 时间故障文字
    ctx.fillStyle = 'rgba(255, 100, 100, 0.8)'
    ctx.font = 'bold 24px sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('时间线异常', width / 2, height / 2)
  }

  isActive(): boolean {
    return this.active
  }
}

// ==================== 特效8: 杯子悬浮 ====================
export class CupFloatEffect implements ICanvasEffect {
  id = 'cup_float'
  type: EffectType = 'cup_float'
  private active = false
  private offset = 0

  start(): void {
    this.active = true
    this.offset = 0
  }

  stop(): void {
    this.active = false
  }

  update(): void {
    if (this.active) {
      this.offset = Math.sin(Date.now() / 800) * 15
    }
  }

  render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    if (!this.active) return

    const cupX = width / 2
    const cupY = height / 2 + this.offset
    const cupWidth = 40
    const cupHeight = 60

    // 杯子
    ctx.strokeStyle = 'rgba(200, 200, 200, 0.8)'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(cupX - cupWidth / 2, cupY - cupHeight / 2)
    ctx.lineTo(cupX - cupWidth / 2 - 5, cupY + cupHeight / 2)
    ctx.lineTo(cupX + cupWidth / 2 + 5, cupY + cupHeight / 2)
    ctx.lineTo(cupX + cupWidth / 2, cupY - cupHeight / 2)
    ctx.closePath()
    ctx.stroke()

    // 悬浮光效
    ctx.strokeStyle = 'rgba(200, 200, 255, 0.5)'
    ctx.beginPath()
    ctx.ellipse(cupX, cupY + cupHeight / 2 + 10, 25, 8, 0, 0, Math.PI * 2)
    ctx.stroke()
  }

  isActive(): boolean {
    return this.active
  }
}

// ==================== 特效9: 天空裂痕 ====================
export class SkyCrackEffect implements ICanvasEffect {
  id = 'sky_crack'
  type: EffectType = 'sky_crack'
  private active = false
  private cracks: Array<{ x: number; y: number; length: number; angle: number }> = []

  start(): void {
    this.active = true
    this.cracks = []
    for (let i = 0; i < 8; i++) {
      this.cracks.push({
        x: Math.random() * 200 - 100,
        y: Math.random() * 100,
        length: 30 + Math.random() * 50,
        angle: Math.random() * Math.PI * 2
      })
    }
  }

  stop(): void {
    this.active = false
  }

  update(): void {}

  render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    if (!this.active) return

    const centerX = width / 2
    const centerY = height * 0.3

    // 裂痕
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)'
    ctx.lineWidth = 2

    for (const crack of this.cracks) {
      ctx.beginPath()
      ctx.moveTo(centerX + crack.x, centerY + crack.y)
      ctx.lineTo(
        centerX + crack.x + Math.cos(crack.angle) * crack.length,
        centerY + crack.y + Math.sin(crack.angle) * crack.length
      )
      ctx.stroke()
    }

    // 发光效果
    ctx.fillStyle = 'rgba(255, 255, 200, 0.3)'
    ctx.beginPath()
    ctx.arc(centerX, centerY, 50, 0, Math.PI * 2)
    ctx.fill()
  }

  isActive(): boolean {
    return this.active
  }
}

// ==================== 特效10: 落叶倒放 ====================
export class LeavesReverseEffect implements ICanvasEffect {
  id = 'leaves_reverse'
  type: EffectType = 'leaves_reverse'
  private active = false
  private leaves: Array<{ x: number; y: number; speed: number }> = []

  start(): void {
    this.active = true
    this.leaves = []
    for (let i = 0; i < 5; i++) {
      this.leaves.push({
        x: Math.random() * 300,
        y: Math.random() * 100,
        speed: 1 + Math.random() * 2
      })
    }
  }

  stop(): void {
    this.active = false
  }

  update(): void {
    if (this.active) {
      for (const leaf of this.leaves) {
        leaf.y -= leaf.speed
        if (leaf.y < -20) {
          leaf.y = 120
          leaf.x = Math.random() * 300
        }
      }
    }
  }

  render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    if (!this.active) return

    ctx.font = '24px sans-serif'
    for (const leaf of this.leaves) {
      ctx.fillText('🍂', leaf.x, leaf.y)
    }

    // 倒放提示
    ctx.fillStyle = 'rgba(255, 200, 100, 0.8)'
    ctx.font = '14px sans-serif'
    ctx.fillText('（落叶正在倒放）', width / 2, height - 20)
  }

  isActive(): boolean {
    return this.active
  }
}

// ==================== 特效11: 橙红光流 ====================
export class OrangeRedStreamEffect implements ICanvasEffect {
  id = 'orange_red_stream'
  type: EffectType = 'orange_red_stream'
  private active = false
  private particles: Array<{ x: number; y: number; speed: number; size: number }> = []

  start(): void {
    this.active = true
    this.particles = []
    for (let i = 0; i < 20; i++) {
      this.particles.push({
        x: Math.random() * 400,
        y: Math.random() * 800,
        speed: 2 + Math.random() * 4,
        size: 5 + Math.random() * 10
      })
    }
  }

  stop(): void {
    this.active = false
  }

  update(): void {
    if (this.active) {
      for (const p of this.particles) {
        p.y += p.speed
        if (p.y > 900) {
          p.y = -20
          p.x = Math.random() * 400
        }
      }
    }
  }

  render(ctx: CanvasRenderingContext2D): void {
    if (!this.active) return

    for (const p of this.particles) {
      const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size)
      gradient.addColorStop(0, 'rgba(255, 150, 50, 0.8)')
      gradient.addColorStop(0.5, 'rgba(255, 100, 50, 0.5)')
      gradient.addColorStop(1, 'rgba(255, 50, 50, 0)')
      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  isActive(): boolean {
    return this.active
  }
}

// ==================== 特效12: 熵增显示 ====================
export class EntropyDisplayEffect implements ICanvasEffect {
  id = 'entropy_display'
  type: EffectType = 'entropy_display'
  private active = false
  private entropy = 0

  start(): void {
    this.active = true
    this.entropy = 0
  }

  stop(): void {
    this.active = false
  }

  update(): void {
    if (this.active && this.entropy < 100) {
      this.entropy += 0.5
    }
  }

  render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    if (!this.active) return

    const centerX = width / 2
    const centerY = height / 2

    // 熵增文字
    ctx.fillStyle = 'rgba(255, 100, 100, 0.9)'
    ctx.font = 'bold 28px sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('熵增异常', centerX, centerY - 30)

    // 数值
    ctx.fillStyle = 'rgba(255, 150, 150, 0.8)'
    ctx.font = '20px sans-serif'
    ctx.fillText(`熵值: ${this.entropy.toFixed(1)}%`, centerX, centerY + 10)

    // 警告
    if (this.entropy > 50) {
      ctx.fillStyle = 'rgba(255, 0, 0, 0.8)'
      ctx.font = '16px sans-serif'
      ctx.fillText('警告: 区域稳定性下降', centerX, centerY + 40)
    }
  }

  isActive(): boolean {
    return this.active
  }
}

// ==================== 特效13: 标题出现 ====================
export class TitleAppearEffect implements ICanvasEffect {
  id = 'title_appear'
  type: EffectType = 'title_appear'
  private active = false
  private opacity = 0

  start(): void {
    this.active = true
    this.opacity = 0
  }

  stop(): void {
    this.active = false
    this.opacity = 0
  }

  update(): void {
    if (this.active && this.opacity < 1) {
      this.opacity += 0.02
    }
  }

  render(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    if (!this.active) return

    const centerX = width / 2
    const centerY = height / 2

    ctx.globalAlpha = this.opacity
    ctx.fillStyle = '#FFD700'
    ctx.font = 'bold 36px sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText('天行无常', centerX, centerY - 20)

    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'
    ctx.font = '18px sans-serif'
    ctx.fillText('序章', centerX, centerY + 20)
    ctx.globalAlpha = 1
  }

  isActive(): boolean {
    return this.active
  }
}

// ==================== 工厂函数 ====================
export function createEffect(type: EffectType): ICanvasEffect | null {
  switch (type) {
    case 'mirror_delay':
      return new MirrorDelayEffect()
    case 'freezing_water':
      return new FreezingWaterEffect()
    case 'traffic_freeze':
      return new TrafficFreezeEffect()
    case 'cat_suspension':
      return new CatSuspensionEffect()
    case 'double_clock':
      return new DoubleClockEffect()
    case 'superposition_meat':
      return new SuperpositionMeatEffect()
    case 'time_glitch':
      return new TimeGlitchEffect()
    case 'cup_float':
      return new CupFloatEffect()
    case 'sky_crack':
      return new SkyCrackEffect()
    case 'leaves_reverse':
      return new LeavesReverseEffect()
    case 'orange_red_stream':
      return new OrangeRedStreamEffect()
    case 'entropy_display':
      return new EntropyDisplayEffect()
    case 'title_appear':
      return new TitleAppearEffect()
    default:
      return null
  }
}
