import { useState, useEffect } from 'react'
import Taro from '@tarojs/taro'
import { View, Text } from '@tarojs/components'
import './index.css'

interface Props {
  onComplete?: () => void
}

export default function PrologueEnding({ onComplete }: Props) {
  const [phase, setPhase] = useState<'black' | 'title' | 'subtitle' | 'white'>('black')
  const [titleText, setTitleText] = useState('')
  const [subtitleVisible, setSubtitleVisible] = useState(false)

  const fullTitle = '天行无常'

  // 处理完成，跳转到第一章
  const handleComplete = () => {
    if (onComplete) {
      onComplete()
    } else {
      Taro.navigateTo({ url: '/pages/story/index?mode=chapter1' })
    }
  }

  useEffect(() => {
    // 阶段1: 黑屏 (2秒)
    const timer1 = setTimeout(() => {
      setPhase('title')
      // 逐字显示标题
      let index = 0
      const interval = setInterval(() => {
        if (index <= fullTitle.length) {
          setTitleText(fullTitle.slice(0, index))
          index++
        } else {
          clearInterval(interval)
          // 阶段2: 显示副标题
          setTimeout(() => {
            setSubtitleVisible(true)
            // 阶段3: 白光过渡
            setTimeout(() => {
              setPhase('white')
              setTimeout(handleComplete, 1500)
            }, 2000)
          }, 1000)
        }
      }, 200)
      return () => clearInterval(interval)
    }, 2000)

    return () => clearTimeout(timer1)
  }, [onComplete])

  return (
    <View className="prologue-ending">
      {/* 黑屏阶段 */}
      {phase === 'black' && (
        <View className="ending-black" />
      )}

      {/* 标题阶段 */}
      {phase === 'title' && (
        <View className="ending-title">
          <Text className="title-text">{titleText}</Text>
          <View className="title-cursor" />
        </View>
      )}

      {/* 副标题阶段 */}
      {phase === 'title' && subtitleVisible && (
        <View className="ending-subtitle">
          <Text className="subtitle-text">末日将至</Text>
        </View>
      )}

      {/* 白光阶段 */}
      {phase === 'white' && (
        <View className="ending-white" />
      )}
    </View>
  )
}
