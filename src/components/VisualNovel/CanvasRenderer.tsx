// Canvas 绘制组件 - 负责Canvas特效的渲染
import { Component } from 'react'
import { Canvas, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { ICanvasEffect, EffectType } from './types'
import { createEffect } from './effects'

interface Props {
  width?: number
  height?: number
  effects?: { type: EffectType; active: boolean }[]
  className?: string
}

interface State {
  canvasWidth: number
  canvasHeight: number
  activeEffects: Map<string, ICanvasEffect>
}

export default class CanvasRenderer extends Component<Props, State> {
  state: State = {
    canvasWidth: 350,
    canvasHeight: 500,
    activeEffects: new Map(),
  }

  componentDidMount(): void {
    this.initCanvas()
    this.startAnimationLoop()
  }

  componentDidUpdate(prevProps: Props): void {
    // 更新激活的特效
    if (this.props.effects !== prevProps.effects) {
      this.updateEffects()
    }
  }

  componentWillUnmount(): void {
    this.stopAnimationLoop()
  }

  // 私有属性放在 lifecycle 方法之后
  private canvasId = 'visual-novel-canvas'
  private ctx: CanvasRenderingContext2D | null = null
  private animationTimer: ReturnType<typeof setInterval> | null = null

  private initCanvas(): void {
    const sysInfo = Taro.getSystemInfoSync()
    const width = this.props.width || sysInfo.windowWidth
    const height = this.props.height || sysInfo.windowHeight

    this.setState({
      canvasWidth: width,
      canvasHeight: height,
    })

    // 初始化 Canvas 上下文
    setTimeout(() => {
      const query = Taro.createSelectorQuery()
      query
        .select(`#${this.canvasId}`)
        .node((res) => {
          if (res && res.node) {
            this.ctx = res.node.getContext('2d')
            // 设置 Canvas 尺寸
            const canvas = res.node as HTMLCanvasElement
            canvas.width = width
            canvas.height = height
          }
        })
        .exec()
    }, 100)
  }

  private updateEffects(): void {
    const effects = this.props.effects || []
    const newActiveEffects = new Map<string, ICanvasEffect>()

    effects.forEach((effect) => {
      if (effect.active) {
        let existingEffect = this.state.activeEffects.get(effect.type)

        if (!existingEffect) {
          // 创建新特效
          try {
            const newEffect = createEffect(effect.type)
            if (newEffect) {
              newEffect.start()
              existingEffect = newEffect
            }
          } catch (e) {
            console.error(`Failed to create effect ${effect.type}:`, e)
          }
        }

        if (existingEffect) {
          newActiveEffects.set(effect.type, existingEffect)
        }
      }
    })

    // 停止不再激活的特效
    this.state.activeEffects.forEach((effect, type) => {
      if (!newActiveEffects.has(type)) {
        effect.stop()
      }
    })

    this.setState({ activeEffects: newActiveEffects })
  }

  private startAnimationLoop(): void {
    this.animationTimer = setInterval(() => {
      this.renderFrame()
    }, 16) // 约60fps
  }

  private stopAnimationLoop(): void {
    if (this.animationTimer) {
      clearInterval(this.animationTimer)
      this.animationTimer = null
    }
  }

  private renderFrame(): void {
    const { canvasWidth, canvasHeight, activeEffects } = this.state

    if (!this.ctx) return

    // 清空画布
    this.ctx.clearRect(0, 0, canvasWidth, canvasHeight)

    // 更新并渲染所有激活的特效
    activeEffects.forEach((effect) => {
      if (effect.isActive()) {
        effect.update?.()
        effect.render?.(this.ctx!)
      }
    })
  }

  render(): JSX.Element {
    const { canvasWidth, canvasHeight } = this.state

    return (
      <View className="canvas-renderer">
        <Canvas
          id={this.canvasId}
          type="2d"
          canvasId={this.canvasId}
          style={{
            width: `${canvasWidth}px`,
            height: `${canvasHeight}px`,
            position: 'absolute',
            top: 0,
            left: 0,
            zIndex: 10,
            pointerEvents: 'none',
          }}
        />
      </View>
    )
  }
}
