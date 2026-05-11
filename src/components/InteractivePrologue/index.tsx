import { useState, useEffect, useRef, useCallback } from 'react'
import { View, Text } from '@tarojs/components'
import CanvasRenderer from '../VisualNovel/CanvasRenderer'
import './index.css'

interface Props {
  prologueId?: string
  onComplete?: () => void
}

interface Dialogue {
  id: string
  text: string
  speaker?: string
  effects?: string[]
  interaction?: {
    id: string
    type: string
    text?: string
    options?: Array<{ id: string; text: string; nextDialogueId?: string; nextSceneId?: string }>
    timer?: number
    interactionId?: string
    nextDialogueId?: string
    nextSceneId?: string
  }
}

interface Scene {
  id: string
  title: string
  subtitle?: string
  dialogues: Dialogue[]
}

const defaultPrologue: Scene[] = [
  {
    id: 'scene1',
    title: '序章：如常的一天',
    subtitle: '场景一 醒来',
    dialogues: [
      { id: 'd1', text: '07:30，江源公寓302室。', effects: ['scene_transition', 'title'] },
      { id: 'd2', text: '刺耳的闹钟声响起，屏幕闪烁着红光。' },
      { id: 'd3', text: '又是新的一天。', interaction: { id: 'i1', type: 'tap', text: '停止闹钟' } },
    ],
  },
]

export default function InteractivePrologue({ onComplete }: Props) {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0)
  const [currentDialogueIndex, setCurrentDialogueIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [showInteraction, setShowInteraction] = useState(false)
  const [timerProgress, setTimerProgress] = useState(0)
  const [isHolding, setIsHolding] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const scenes = defaultPrologue
  const currentScene = scenes[currentSceneIndex]
  const dialogues = currentScene?.dialogues || []
  const currentDialogue = dialogues[currentDialogueIndex]

  // 打字机效果
  useEffect(() => {
    if (!currentDialogue) return

    setDisplayedText('')
    setShowInteraction(false)
    setTimerProgress(0)
    setIsHolding(false)
    setShowMenu(false)

    const text = currentDialogue.text
    let index = 0
    setIsTyping(true)

    const typeInterval = setInterval(() => {
      if (index <= text.length) {
        setDisplayedText(text.slice(0, index))
        index++
      } else {
        clearInterval(typeInterval)
        setIsTyping(false)
        if (currentDialogue.interaction) {
          setTimeout(() => setShowInteraction(true), 300)
        }
      }
    }, 50)

    return () => clearInterval(typeInterval)
  }, [currentDialogueIndex, currentDialogue])

  // 计时器逻辑
  useEffect(() => {
    if (!showInteraction || !currentDialogue?.interaction || currentDialogue.interaction.type !== 'timer') {
      return
    }

    const duration = (currentDialogue.interaction.timer || 3) * 1000
    const startTime = Date.now()

    const updateProgress = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      setTimerProgress(progress)

      if (progress < 1) {
        timerRef.current = setTimeout(updateProgress, 50)
      } else {
        handleContinue()
      }
    }

    timerRef.current = setTimeout(updateProgress, 50)

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [showInteraction, currentDialogue])

  const handleTap = useCallback(() => {
    if (isTyping) {
      // 跳过打字机效果
      setDisplayedText(currentDialogue?.text || '')
      setIsTyping(false)
    }
  }, [isTyping, currentDialogue])

  const handleContinue = useCallback(() => {
    if (!currentDialogue) return

    const interaction = currentDialogue.interaction

    if (interaction?.nextSceneId) {
      // 跳转到新场景
      const nextSceneIndex = scenes.findIndex(s => s.id === interaction.nextSceneId)
      if (nextSceneIndex !== -1) {
        setCurrentSceneIndex(nextSceneIndex)
        setCurrentDialogueIndex(0)
      } else {
        onComplete?.()
      }
    } else if (interaction?.nextDialogueId) {
      // 跳转到当前场景的下一个对话
      const nextIndex = dialogues.findIndex(d => d.id === interaction.nextDialogueId)
      if (nextIndex !== -1) {
        setCurrentDialogueIndex(nextIndex)
      } else {
        proceedToNext()
      }
    } else {
      proceedToNext()
    }
  }, [currentDialogue, dialogues, scenes, onComplete])

  const proceedToNext = () => {
    if (currentDialogueIndex < dialogues.length - 1) {
      setCurrentDialogueIndex(prev => prev + 1)
    } else if (currentSceneIndex < scenes.length - 1) {
      setCurrentSceneIndex(prev => prev + 1)
      setCurrentDialogueIndex(0)
    } else {
      onComplete?.()
    }
  }

  const handleInteraction = (e?: any) => {
    e?.stopPropagation?.()
    if (!currentDialogue?.interaction) return

    const type = currentDialogue.interaction.type

    if (type === 'tap') {
      handleContinue()
    } else if (type === 'timer') {
      // 计时器模式，不响应点击
    } else if (type === 'menu') {
      setShowMenu(true)
    }
  }

  const handleMenuSelect = (optionId: string) => {
    setShowMenu(false)

    // Find the selected option and handle it
    const option = currentDialogue?.interaction?.options?.find(o => o.id === optionId)
    if (option?.nextDialogueId) {
      const nextIndex = dialogues.findIndex(d => d.id === option.nextDialogueId)
      if (nextIndex !== -1) {
        setCurrentDialogueIndex(nextIndex)
      } else {
        handleContinue()
      }
    } else if (option?.nextSceneId) {
      const nextSceneIndex = scenes.findIndex(s => s.id === option.nextSceneId)
      if (nextSceneIndex !== -1) {
        setCurrentSceneIndex(nextSceneIndex)
        setCurrentDialogueIndex(0)
      } else {
        onComplete?.()
      }
    } else {
      handleContinue()
    }
  }

  const handleHoldStart = (e?: any) => {
    e?.stopPropagation?.()
    if (currentDialogue?.interaction?.type !== 'timer') return

    setIsHolding(true)
    const duration = (currentDialogue.interaction.timer || 3) * 1000
    const startTime = Date.now()

    holdTimerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      setTimerProgress(progress)

      if (progress >= 1) {
        if (holdTimerRef.current) clearInterval(holdTimerRef.current)
        setIsHolding(false)
        handleContinue()
      }
    }, 50)
  }

  const handleHoldEnd = () => {
    if (holdTimerRef.current) clearInterval(holdTimerRef.current)
    setIsHolding(false)
    if (timerProgress < 1) {
      setTimerProgress(0)
    }
  }

  const effects = (currentDialogue?.effects || []).map(e => ({ type: e, active: true }))

  return (
    <View className="prologue-container" onClick={handleTap}>
      {/* Canvas 特效层 */}
      <CanvasRenderer
        effects={effects}
        canvasId="prologue-effect"
        className="prologue-canvas"
      />

      {/* 内容层 */}
      <View className="prologue-content">
        {/* 场景标题 */}
        {currentScene?.subtitle && (
          <View className="scene-subtitle">
            <Text className="block">{currentScene.subtitle}</Text>
          </View>
        )}

        {/* 对话框 */}
        <View className="dialogue-box">
          {currentDialogue?.speaker && (
            <View className="dialogue-speaker">
              <Text className="block">{currentDialogue.speaker}</Text>
            </View>
          )}
          <View className="dialogue-text">
            <Text className="block">{displayedText}</Text>
            {isTyping && <Text className="cursor">|</Text>}
          </View>
        </View>

        {/* 交互区域 */}
        {showInteraction && currentDialogue?.interaction && (
          <View className="interaction-area">
            {currentDialogue.interaction.type === 'tap' && (
              <View className="tap-hint">
                <View className="tap-button" onClick={handleInteraction}>
                  <Text className="block">{currentDialogue.interaction.text || '点击继续'}</Text>
                </View>
              </View>
            )}

            {currentDialogue.interaction.type === 'timer' && (
              <View
                className="timer-hold"
                onTouchStart={handleHoldStart}
                onTouchEnd={handleHoldEnd}
              >
                <View
                  className="timer-progress"
                  style={{ width: `${timerProgress * 100}%` }}
                />
                <Text className="block">
                  {isHolding ? '松手取消' : currentDialogue.interaction.text || '长按继续'}
                </Text>
              </View>
            )}

            {currentDialogue.interaction.type === 'menu' && !showMenu && (
              <View className="tap-hint">
                <View className="tap-button" onClick={() => setShowMenu(true)}>
                  <Text className="block">{currentDialogue.interaction.text || '选择'}</Text>
                </View>
              </View>
            )}
          </View>
        )}

        {/* 菜单选项 */}
        {showMenu && currentDialogue?.interaction?.options && (
          <View className="menu-container">
            {currentDialogue.interaction.options.map((option) => (
              <View
                key={option.id}
                className="menu-option"
                onClick={(e) => {
                  e.stopPropagation?.()
                  handleMenuSelect(option.id)
                }}
              >
                <Text className="block">{option.text}</Text>
              </View>
            ))}
          </View>
        )}

        {/* 跳过提示 */}
        {isTyping && (
          <View className="skip-hint">
            <Text className="block text-sm opacity-60">点击跳过</Text>
          </View>
        )}
      </View>
    </View>
  )
}
