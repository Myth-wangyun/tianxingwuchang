import { useState, useEffect, useCallback } from 'react'
import { View, Text, Image } from '@tarojs/components'
import { transitionData, getTransitionPhaseById, type Dialogue } from '@/data/transition'
import { getCharacterPortrait } from '@/data/characterPortraits'
import './index.css'

// 中文speaker名 → character ID 映射（用于过渡场景）
const transitionSpeakerMap: Record<string, string> = {
  '林小晓': 'linxiaoxiao',
  '玩家': 'wang',
  '张建国': 'zhangjianguo',
  '护士': 'linxiaoxiao',
}

export interface Props {
  onComplete: () => void
}

export default function TransitionScene({ onComplete }: Props) {
  const [currentPhaseId, setCurrentPhaseId] = useState('black_screen')
  const [displayedChars, setDisplayedChars] = useState('')
  const [showContent, setShowContent] = useState(false)
  const [dialogueIndex, setDialogueIndex] = useState(0)
  const [currentDialogue, setCurrentDialogue] = useState<Dialogue | null>(null)
  const [narrationIndex, setNarrationIndex] = useState(0)
  const [currentNarration, setCurrentNarration] = useState('')
  const [isComplete, setIsComplete] = useState(false)

  const currentPhase = getTransitionPhaseById(currentPhaseId)

  // 自动播放阶段转换
  useEffect(() => {
    if (!currentPhase || currentPhase.type === 'complete') return

    // 白屏和黑屏自动转换
    if (currentPhase.type === 'black' || currentPhase.type === 'white') {
      const timer = setTimeout(() => {
        setCurrentPhaseId(currentPhase.nextPhase)
        if (currentPhase.type === 'white') {
          setShowContent(true)
        }
      }, currentPhase.duration || 1500)
      return () => clearTimeout(timer)
    }

    // 标题阶段
    if (currentPhase.type === 'title') {
      const text = currentPhase.content || ''
      let index = 0
      setDisplayedChars('')

      const interval = setInterval(() => {
        if (index <= text.length) {
          setDisplayedChars(text.slice(0, index))
          index++
        } else {
          clearInterval(interval)
          setTimeout(() => {
            setCurrentPhaseId(currentPhase.nextPhase)
          }, 500)
        }
      }, 150)

      return () => clearInterval(interval)
    }

    // 副标题淡出
    if (currentPhase.type === 'subtitle') {
      setShowContent(true)
      const timer = setTimeout(() => {
        setCurrentPhaseId(currentPhase.nextPhase)
      }, currentPhase.duration || 2000)
      return () => clearTimeout(timer)
    }

    // 对话阶段
    if (currentPhase.type === 'dialogue' && currentPhase.dialogues) {
      setDialogueIndex(0)
      setCurrentDialogue(currentPhase.dialogues[0] || null)
    }

    // 旁白阶段
    if (currentPhase.type === 'narration') {
      setNarrationIndex(0)
      setCurrentNarration('')
      const text = currentPhase.narration || ''

      const interval = setInterval(() => {
        setNarrationIndex(prev => {
          if (prev < text.length) {
            setCurrentNarration(text.slice(0, prev + 1))
            return prev + 1
          } else {
            clearInterval(interval)
            return prev
          }
        })
      }, 80)

      return () => clearInterval(interval)
    }
  }, [currentPhaseId])

  // 监听对话阶段，自动推进
  useEffect(() => {
    if (!currentPhase || currentPhase.type !== 'dialogue' || !currentPhase.dialogues) return

    const dialogues = currentPhase.dialogues || []
    
    // 设置当前对话
    if (dialogueIndex < dialogues.length) {
      setCurrentDialogue(dialogues[dialogueIndex])
    }
    
    if (dialogueIndex >= dialogues.length) {
      // 对话结束，延迟进入下一阶段
      const timer = setTimeout(() => {
        setCurrentPhaseId(currentPhase.nextPhase)
        setDialogueIndex(0)
        setCurrentDialogue(null)
      }, 2000)
      return () => clearTimeout(timer)
    }

    // 自动推进对话（每3秒自动切到下一句）
    const autoAdvanceTimer = setTimeout(() => {
      if (dialogueIndex < dialogues.length - 1) {
        setDialogueIndex(prev => prev + 1)
      } else {
        // 最后一个对话显示完后，进入下一阶段
        setDialogueIndex(dialogues.length) // 触发上面的结束逻辑
      }
    }, 3000)

    return () => clearTimeout(autoAdvanceTimer)
  }, [dialogueIndex, currentPhase])

  // 监听旁白阶段
  useEffect(() => {
    if (!currentPhase || currentPhase.type !== 'narration') return

    const text = currentPhase.narration || ''
    if (narrationIndex >= text.length) {
      // 旁白打完，延迟进入下一阶段
      const timer = setTimeout(() => {
        setCurrentPhaseId(currentPhase.nextPhase)
        setShowContent(false)
        setCurrentNarration('')
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [narrationIndex, currentPhase])

  // 点击推进对话/旁白
  const handleScreenTap = useCallback(() => {
    if (!currentPhase) return

    if (currentPhase.type === 'dialogue' && currentPhase.dialogues) {
      const dialogues = currentPhase.dialogues
      if (dialogueIndex < dialogues.length - 1) {
        setDialogueIndex(prev => prev + 1)
      }
    }

    if (currentPhase.type === 'narration') {
      const text = currentPhase.narration || ''
      if (narrationIndex < text.length) {
        // 快速显示完整旁白
        setNarrationIndex(text.length)
        setCurrentNarration(text)
      }
    }

    if (currentPhase.type === 'complete') {
      onComplete()
    }
  }, [currentPhase, dialogueIndex, narrationIndex, onComplete])

  // 渲染阶段内容
  const renderPhaseContent = () => {
    if (!currentPhase) return null

    switch (currentPhase.type) {
      case 'black':
        return <View className="transition-black" />

      case 'title':
        return (
          <View className="transition-title-container">
            <Text className="transition-title-text">
              {displayedChars}
              <Text className="transition-title-cursor">|</Text>
            </Text>
          </View>
        )

      case 'subtitle':
        return (
          <View className="transition-subtitle-container">
            <Text className="transition-title-main">{transitionData.title}</Text>
            <Text className="transition-subtitle-text">{currentPhase.content}</Text>
          </View>
        )

      case 'white':
        return <View className="transition-white" />

      case 'dialogue':
      case 'narration':
        if (currentPhase.type === 'dialogue' && currentDialogue) {
          const charId = transitionSpeakerMap[currentDialogue.speaker]
          const portrait = charId ? getCharacterPortrait(charId) : undefined
          const isNarrator = currentDialogue.speaker === '旁白'
          
          return (
            <View className="dialogue-overlay" onClick={handleScreenTap}>
              <View className="dialogue-container">
                {!isNarrator && portrait && (
                  <View className="dialogue-portrait">
                    <Image
                      className="dialogue-portrait-img"
                      src={portrait.portraitUrl}
                      mode="aspectFill"
                    />
                  </View>
                )}
                <View className="dialogue-speaker">
                  <Text className={`speaker-name ${isNarrator ? 'narrator' : ''}`}>
                    {currentDialogue.speaker}
                  </Text>
                </View>
                <View className="dialogue-text-box">
                  <Text className="dialogue-text">{currentDialogue.text}</Text>
                </View>
                <View className="dialogue-hint">
                  <Text className="hint-text">点击继续</Text>
                </View>
              </View>
            </View>
          )
        }

        if (currentPhase.type === 'narration') {
          return (
            <View className="narration-overlay" onClick={handleScreenTap}>
              <View className="narration-container">
                <Text className="narration-text">{currentNarration}</Text>
                {narrationIndex >= (currentPhase.narration?.length || 0) && (
                  <View className="narration-hint">
                    <Text className="hint-text">点击继续</Text>
                  </View>
                )}
              </View>
            </View>
          )
        }
        return null

      case 'complete':
        if (!isComplete) {
          setIsComplete(true)
          // 延迟调用，确保状态更新
          setTimeout(() => {
            onComplete()
          }, 100)
        }
        return (
          <View className="transition-complete">
            <Text className="complete-text">正在进入第一章...</Text>
          </View>
        )

      default:
        return null
    }
  }

  return (
    <View className="transition-scene">
      {/* 背景层 */}
      <View className={`transition-bg ${!showContent ? 'hidden' : ''}`}>
        <View className="bg-gradient" />
      </View>

      {/* 阶段内容 */}
      {renderPhaseContent()}

      {/* 点击跳过提示 */}
      {showContent && currentPhase?.type !== 'complete' && (
        <View className="skip-hint">
          <Text className="skip-text">点击任意处继续</Text>
        </View>
      )}
    </View>
  )
}
