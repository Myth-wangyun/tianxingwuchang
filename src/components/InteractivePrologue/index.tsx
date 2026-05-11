import { useState, useEffect, useRef, useCallback } from 'react'
import { View, Text, Image, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import CanvasRenderer from '../VisualNovel/CanvasRenderer'
import { SciButton, SciChoiceButton } from '../SciButton'
import { ALL_PROLOGUE_SCENES, getSceneById, getNextScene, type Interaction } from '../../data/prologueDialogues'
import './index.css'

interface Props {
  prologueId?: string;
}

export default function InteractivePrologue({ prologueId }: Props) {
  const [currentSceneId, setCurrentSceneId] = useState(prologueId || 'prologue_scene1')
  const [currentDialogueIndex, setCurrentDialogueIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [countProgress, setCountProgress] = useState(0)
  const [showNotificationOverlay, setShowNotificationOverlay] = useState(false)
  const [notificationData] = useState<{ title: string; content: string }[]>([])
  const [showGlitch] = useState(false)

  const textRef = useRef('')
  const typingTimerRef = useRef<number>(0)
  const interactionRef = useRef<{ type: string; required: number; current: number }>({ type: 'idle', required: 0, current: 0 })

  // 获取当前场景
  const currentScene = getSceneById(currentSceneId)
  const currentDialogue = currentScene?.dialogues[currentDialogueIndex]

  // 打字机效果
  useEffect(() => {
    if (!currentDialogue) return

    const fullText = currentDialogue.text
    textRef.current = fullText
    setDisplayedText('')
    setIsTyping(true)

    let index = 0
    const typeChar = () => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1))
        index++
        typingTimerRef.current = setTimeout(typeChar, 50) as unknown as number
      } else {
        setIsTyping(false)
      }
    }

    typeChar()

    return () => {
      if (typingTimerRef.current) {
        clearTimeout(typingTimerRef.current)
      }
    }
  }, [currentSceneId, currentDialogueIndex])

  // 跳过打字
  const handleSkipTyping = useCallback(() => {
    if (typingTimerRef.current) {
      clearTimeout(typingTimerRef.current)
    }
    setDisplayedText(textRef.current)
    setIsTyping(false)
  }, [])

  // 显示下一句
  const handleNextDialogue = useCallback(() => {
    if (!currentScene) return

    if (isTyping) {
      handleSkipTyping()
      return
    }

    if (currentDialogueIndex < currentScene.dialogues.length - 1) {
      setCurrentDialogueIndex(prev => prev + 1)
    }
  }, [currentScene, currentDialogueIndex, isTyping, handleSkipTyping])

  // 处理交互完成
  const handleInteractionComplete = useCallback((nextSceneId?: string) => {
    if (nextSceneId) {
      if (nextSceneId.startsWith('/pages/')) {
        Taro.reLaunch({ url: nextSceneId })
      } else {
        setCurrentSceneId(nextSceneId)
        setCurrentDialogueIndex(0)
        setDisplayedText('')
        setCountProgress(0)
        interactionRef.current = { type: 'idle', required: 0, current: 0 }
      }
    }
  }, [])

  // 处理计数交互
  const handleCount = useCallback(() => {
    const interaction = interactionRef.current
    if (interaction.type !== 'count') return

    const newCount = interaction.current + 1
    interaction.current = newCount
    setCountProgress(newCount)

    if (newCount >= interaction.required) {
      const sceneInteraction = currentScene?.interactions[0]
      if (sceneInteraction?.onComplete) {
        handleInteractionComplete(sceneInteraction.onComplete)
      }
    }
  }, [currentScene, handleInteractionComplete])

  // 处理选择
  const handleChoice = useCallback((choice: { id: string; label: string; nextSceneId: string }) => {
    if (choice.nextSceneId === 'return_home') {
      Taro.switchTab({ url: '/pages/index/index' })
    } else {
      handleInteractionComplete(choice.nextSceneId)
    }
  }, [handleInteractionComplete])

  // 处理菜单选择
  const handleMenuSelect = useCallback((choice: { id: string; label: string; nextSceneId: string }) => {
    handleChoice(choice)
  }, [handleChoice])

  // 获取当前场景的交互
  const getSceneInteraction = (): Interaction | undefined => {
    return currentScene?.interactions[0]
  }

  // 渲染背景
  const renderBackground = () => {
    if (!currentScene) return null

    const bg = currentScene.background as { type: string; image?: string; colors?: string[] }

    if (bg.type === 'image' && bg.image) {
      return (
        <Image
          className="prologue-bg-image"
          src={bg.image}
          mode="aspectFill"
        />
      )
    }

    if (bg.type === 'gradient' && bg.colors) {
      return (
        <View
          className="prologue-bg-gradient"
          style={{
            background: `linear-gradient(180deg, ${bg.colors.join(', ')})`
          }}
        />
      )
    }

    return <View className="prologue-bg-default" />
  }

  // 获取当前交互类型
  const sceneInteraction = getSceneInteraction()
  const isLastDialogue = currentScene ? currentDialogueIndex >= currentScene.dialogues.length - 1 : false
  const showInteractionButton = isLastDialogue && sceneInteraction

  // 检查是否是最后一个场景
  const sceneIndex = ALL_PROLOGUE_SCENES.findIndex(s => s.id === currentSceneId)
  const isLastScene = sceneIndex === ALL_PROLOGUE_SCENES.length - 1
  const endScene = isLastScene && isLastDialogue && !sceneInteraction

  // 转换effects类型
  const dialogueEffects = currentDialogue?.effects
  const effectsArray = typeof dialogueEffects === 'string' 
    ? [dialogueEffects] 
    : (dialogueEffects || [])
  const canvasEffects = effectsArray.map(e => {
    return { type: e as any, active: true }
  })

  return (
    <View className={`prologue-container ${showGlitch ? 'glitch' : ''}`}>
      {/* 背景 */}
      {renderBackground()}

      {/* Canvas特效层 */}
      <CanvasRenderer
        effects={canvasEffects}
        className="prologue-canvas"
      />

      {/* 场景过渡动画 */}
      {sceneIndex > 0 && <View className="scene-transition-overlay" />}

      {/* 通知弹窗 */}
      {showNotificationOverlay && (
        <View className="notification-overlay" onClick={() => setShowNotificationOverlay(false)}>
          <View className="notification-panel">
            <Text className="notification-title">{notificationData[0]?.title || '通知'}</Text>
            {notificationData.map((item, index) => (
              <View key={index} className="notification-item">
                <Text className="notification-item-title">{item.title}</Text>
                <Text className="notification-item-content">{item.content}</Text>
              </View>
            ))}
            <SciButton
              variant="primary"
              size="medium"
              label="关闭"
              onClick={() => setShowNotificationOverlay(false)}
            />
          </View>
        </View>
      )}

      <ScrollView
        className="prologue-content"
        scrollTop={0}
        scrollWithAnimation
      >
        {/* 场景标题 */}
        {currentScene?.name && (
          <View className="scene-title">
            <Text className="scene-title-text">{currentScene.name}</Text>
          </View>
        )}

        {/* 角色名 */}
        {currentDialogue?.speaker && (
          <View className="dialogue-speaker">
            <Text className="dialogue-speaker-text">{currentDialogue.speaker}</Text>
          </View>
        )}

        {/* 对话内容 */}
        <View className="dialogue-content" onClick={handleNextDialogue}>
          <Text className="dialogue-text">
            {displayedText}
            {isTyping && <Text className="typing-cursor">|</Text>}
          </Text>
        </View>

        {/* 下一句提示 */}
        {!isTyping && currentDialogueIndex < (currentScene?.dialogues.length || 0) - 1 && (
          <View className="next-hint">
            <Text className="next-hint-text">点击继续</Text>
          </View>
        )}

        {/* 交互按钮 */}
        {showInteractionButton && sceneInteraction && (
          <View className="interaction-container">
            {/* 计数交互 */}
            {sceneInteraction.type === 'count' && (
              <View className="count-interaction">
                <SciButton
                  variant="primary"
                  size="large"
                  label={`点击 ${countProgress}/${sceneInteraction.countTarget}`}
                  onClick={handleCount}
                  disabled={countProgress >= (sceneInteraction.countTarget || 0)}
                />
              </View>
            )}

            {/* 普通交互 */}
            {sceneInteraction.type === 'tap' && sceneInteraction.label && (
              <SciButton
                variant="primary"
                size="large"
                label={sceneInteraction.label}
                onClick={() => handleInteractionComplete(sceneInteraction.onComplete)}
              />
            )}

            {/* 选择交互 */}
            {sceneInteraction.type === 'choice' && sceneInteraction.choices && (
              <View className="choice-container">
                {sceneInteraction.choices.map((choice) => (
                  <SciChoiceButton
                    key={choice.id}
                    label={choice.label}
                    onClick={() => handleChoice(choice)}
                  />
                ))}
              </View>
            )}

            {/* 菜单交互 */}
            {sceneInteraction.type === 'menu' && sceneInteraction.choices && (
              <View className="menu-container">
                <View className="menu-header">
                  <Text className="menu-title">{sceneInteraction.label || '请选择'}</Text>
                </View>
                {sceneInteraction.choices.map((choice) => (
                  <SciChoiceButton
                    key={choice.id}
                    label={choice.label}
                    onClick={() => handleMenuSelect(choice)}
                  />
                ))}
              </View>
            )}

            {/* 下一场景按钮 */}
            {sceneInteraction.type === 'next' && (
              <SciButton
                variant="glow"
                size="large"
                label="继续"
                onClick={() => {
                  const next = getNextScene(sceneIndex)
                  if (next) {
                    handleInteractionComplete(next.id)
                  }
                }}
              />
            )}
          </View>
        )}

        {/* 结束提示 */}
        {endScene && (
          <View className="end-scene">
            <Text className="block text-lg text-gray-400 mb-4">序章结束</Text>
            <SciButton
              variant="glow"
              size="large"
              label="返回主页"
              onClick={() => handleInteractionComplete('/pages/index/index')}
            />
          </View>
        )}
      </ScrollView>
    </View>
  )
}
