import { useState, useEffect } from 'react'
import Taro from '@tarojs/taro'
import { View, Text } from '@tarojs/components'
import SciButton from '@/components/SciButton'
import './index.css'

interface Props {
  onComplete?: () => void
}

interface Dialogue {
  speaker: 'narrator' | 'linxiaoxiao' | 'player'
  text: string
  options?: string[]
}

export default function ChapterOneStart({ onComplete }: Props) {
  const [phase, setPhase] = useState<'white' | 'smell' | 'dialogue' | 'narration'>('white')
  const [dialogueIndex, setDialogueIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [showOptions, setShowOptions] = useState(false)
  const [narrationPhase, setNarrationPhase] = useState(0)

  const dialogues: Dialogue[] = [
    { speaker: 'narrator', text: '一片白光。' },
    { speaker: 'narrator', text: '然后是消毒水的味道。' },
    { speaker: 'linxiaoxiao', text: '"王医生！你醒了！"' },
    { speaker: 'linxiaoxiao', text: '林小晓的脸出现在视野里。她的眼圈有点红，但看到我睁开眼，笑了一下。' },
    { speaker: 'player', text: '"我...我怎么了？"' },
    { speaker: 'linxiaoxiao', text: '"你昏迷了三天。医生说你是劳累过度，但我觉得不止这样。外面还在出怪事..."' },
    { speaker: 'linxiaoxiao', text: '"对了，你昏迷的时候，有时候手会发光。我亲眼看到的。"' },
    { speaker: 'player', text: '"发光？什么光？"', options: ['追问光芒的事', '表示难以置信'] },
    { speaker: 'linxiaoxiao', text: '"白色的光。很微弱，但是是光。你醒来就好，其他的...之后再说吧。"' },
  ]

  const narrations = [
    '我坐起身，看着自己的手。',
    '空气中有什么东西在飘。以前看不到的，现在能看到了——',
    '微弱的光点，像烧焦的纸屑，又像破碎的星。',
    '它们在向我靠近。',
    '我伸出手，一个光点被吸了进来。胸口一暖。',
    '我知道了。这就是我做的事。这就是负熵。',
  ]

  useEffect(() => {
    if (phase === 'white') {
      // 白光阶段后进入消毒水味道
      const timer = setTimeout(() => {
        setPhase('smell')
        setTimeout(() => {
          setPhase('dialogue')
        }, 1500)
      }, 1500)
      return () => clearTimeout(timer)
    }
  }, [phase])

  useEffect(() => {
    if (phase === 'dialogue' && dialogueIndex < dialogues.length) {
      const current = dialogues[dialogueIndex]
      if (current.options) {
        setDisplayedText(current.text)
        setShowOptions(true)
        return
      }
      
      setDisplayedText('')
      setShowOptions(false)
      let index = 0
      const interval = setInterval(() => {
        if (index <= current.text.length) {
          setDisplayedText(current.text.slice(0, index))
          index++
        } else {
          clearInterval(interval)
        }
      }, 50)
      return () => clearInterval(interval)
    }
  }, [phase, dialogueIndex])

  const handleOption = (_option: string) => {
    setShowOptions(false)
    setDialogueIndex(prev => prev + 1)
  }

  const handleDialogueComplete = () => {
    if (dialogueIndex < dialogues.length - 1) {
      setDialogueIndex(prev => prev + 1)
    } else {
      setPhase('narration')
      startNarration()
    }
  }

  const handleComplete = () => {
    if (onComplete) {
      onComplete()
    } else {
      // 更新游戏状态，进入第一章
      Taro.switchTab({ url: '/pages/index/index' })
    }
  }

  const startNarration = () => {
    let narrationIdx = 0
    const showNext = () => {
      if (narrationIdx < narrations.length) {
        setNarrationPhase(narrationIdx)
        setDisplayedText('')
        let index = 0
        const text = narrations[narrationIdx]
        const interval = setInterval(() => {
          if (index <= text.length) {
            setDisplayedText(text.slice(0, index))
            index++
          } else {
            clearInterval(interval)
            narrationIdx++
            if (narrationIdx < narrations.length) {
              setTimeout(showNext, 1500)
            } else {
              setTimeout(handleComplete, 2000)
            }
          }
        }, 80)
        return () => clearInterval(interval)
      }
    }
    showNext()
  }

  return (
    <View className="chapter-one-start">
      {/* 白色背景 */}
      {phase === 'white' && (
        <View className="start-white" />
      )}

      {/* 消毒水味道 */}
      {phase === 'smell' && (
        <View className="start-smell">
          <Text className="smell-text">消毒水的味道</Text>
        </View>
      )}

      {/* 对话阶段 */}
      {phase === 'dialogue' && (
        <View className="start-dialogue">
          <View className="dialogue-box">
            {/* 说话者标签 */}
            {dialogueIndex < dialogues.length && (
              <View className={`speaker-tag ${dialogues[dialogueIndex].speaker}`}>
                <Text className="speaker-name">
                  {dialogues[dialogueIndex].speaker === 'narrator' ? '旁白' :
                   dialogues[dialogueIndex].speaker === 'linxiaoxiao' ? '林小晓' : '王医生'}
                </Text>
              </View>
            )}
            
            {/* 对话文本 */}
            <Text className="dialogue-text">{displayedText}</Text>

            {/* 选项 */}
            {showOptions && dialogues[dialogueIndex].options && (
              <View className="dialogue-options">
                {dialogues[dialogueIndex].options!.map((option, idx) => (
                  <SciButton
                    key={idx}
                    variant="secondary"
                    size="medium"
                    onClick={() => handleOption(option)}
                  >
                    {option}
                  </SciButton>
                ))}
              </View>
            )}

            {/* 继续按钮 */}
            {!showOptions && displayedText === dialogues[dialogueIndex]?.text && (
              <View className="dialogue-continue" onClick={handleDialogueComplete}>
                <Text className="continue-text">点击继续</Text>
              </View>
            )}
          </View>
        </View>
      )}

      {/* 旁白阶段 */}
      {phase === 'narration' && (
        <View className="start-narration">
          <Text className="narration-text">{displayedText}</Text>
          {narrationPhase >= 1 && narrationPhase < narrations.length && (
            <View className="floating-particles">
              {[...Array(6)].map((_, i) => (
                <View
                  key={i}
                  className={`particle particle-${i}`}
                />
              ))}
            </View>
          )}
        </View>
      )}
    </View>
  )
}
