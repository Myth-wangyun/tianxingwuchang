// Canvas 绘制组件 - 负责Canvas特效的渲染
import { Component } from 'react'
import { Canvas, View } from '@tarojs/components'
import Taro from '@tarojs/taro'

interface EffectConfig {
  type: string
  active?: boolean
}

interface Props {
  width?: number
  height?: number
  effects?: EffectConfig[]
  className?: string
  canvasId?: string
}

interface State {
  canvasWidth: number
  canvasHeight: number
  activeEffectTypes: string[]
}

export default class CanvasRenderer extends Component<Props, State> {
  state: State = {
    canvasWidth: 350,
    canvasHeight: 500,
    activeEffectTypes: [],
  }

  componentDidMount(): void {
    this.initCanvas()
    this.startAnimationLoop()
  }

  componentDidUpdate(prevProps: Props): void {
    if (this.props.effects !== prevProps.effects) {
      const newTypes = (this.props.effects || [])
        .filter(e => e && e.active)
        .map(e => e.type)
      this.setState({ activeEffectTypes: newTypes })
    }
  }

  componentWillUnmount(): void {
    this.stopAnimationLoop()
  }


  private ctx: CanvasRenderingContext2D | null = null
  private animationTimer: number | null = null
  private canvasId = 'visual-novel-canvas'
  private initCanvas(): void {
    const sysInfo = Taro.getSystemInfoSync()
    const width = this.props.width || sysInfo.windowWidth
    const height = this.props.height || sysInfo.windowHeight

    this.setState({
      canvasWidth: width,
      canvasHeight: height,
    })

    setTimeout(() => {
      const query = Taro.createSelectorQuery()
      query
        .select(`#${this.canvasId}`)
        .node((res: any) => {
          if (res && res.node) {
            this.ctx = res.node.getContext('2d')
            const canvas = res.node as any
            canvas.width = width
            canvas.height = height
          }
        })
        .exec()
    }, 100)
  }

  private startAnimationLoop(): void {
    this.animationTimer = setInterval(() => {
      this.renderFrame()
    }, 16) as unknown as number
  }

  private stopAnimationLoop(): void {
    if (this.animationTimer) {
      clearInterval(this.animationTimer)
      this.animationTimer = null
    }
  }

  private renderFrame(): void {
    const { canvasWidth, canvasHeight, activeEffectTypes } = this.state
    if (!this.ctx) return

    this.ctx.clearRect(0, 0, canvasWidth, canvasHeight)

    // 简单的扫描线效果
    if (activeEffectTypes.includes('scanlines')) {
      this.ctx.fillStyle = 'rgba(0, 0, 0, 0.1)'
      for (let y = 0; y < canvasHeight; y += 4) {
        this.ctx.fillRect(0, y, canvasWidth, 2)
      }
    }

    // 雪花效果
    if (activeEffectTypes.includes('snow')) {
      this.ctx.fillStyle = 'rgba(255, 255, 255, 0.5)'
      for (let i = 0; i < 50; i++) {
        const x = Math.random() * canvasWidth
        const y = Math.random() * canvasHeight
        this.ctx.fillRect(x, y, 2, 2)
      }
    }

    // RGB偏移效果示意
    if (activeEffectTypes.includes('rgb_shift')) {
      this.ctx.fillStyle = 'rgba(255, 0, 0, 0.1)'
      this.ctx.fillRect(0, 0, canvasWidth, canvasHeight)
    }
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
