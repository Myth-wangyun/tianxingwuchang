import { useState, useEffect, useRef, useCallback } from 'react'
import { View, Text, Image, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import {
  Clock,
  Smartphone,
  User,
  Footprints,
  Wind,
  Zap,
  Activity,
  Thermometer,
  Wifi,
  WifiOff,
  Triangle,
  Ghost,
  Radio,
  CircleX,
  Scan,
  CheckCheck,
  Loader,
  Octagon
} from 'lucide-react-taro'
import SciButton, { SciChoiceButton, TerminalText } from '../SciButton'
import { getSceneById, Interaction, VisualEffect, Choice } from '../../data/prologueScenes'
import './index.css'

// 图标映射
const iconMap: Record<string, any> = {
  clock: Clock,
  smartphone: Smartphone,
  user: User,
  footprints: Footprints,
  wind: Wind,
  zap: Zap,
  activity: Activity,
  thermometer: Thermometer,
  wifi: Wifi,
  wifi_off: WifiOff,
  bell_off: WifiOff,
  triangle: Triangle,
  ghost: Ghost,
  radio: Radio,
  circle_x: CircleX,
  scan: Scan,
  check: CheckCheck,
  loader: Loader,
  octagon: Octagon,
}

interface InteractivePrologueProps {
  sceneId?: string
  onComplete?: () => void
}

interface ChoiceState {
  visible: boolean
  selectedId?: string
  selectedLabel?: string
}

export default function InteractivePrologue({ sceneId = 'scene1_wakeup', onComplete }: InteractivePrologueProps) {
  const [currentSceneId, setCurrentSceneId] = useState(sceneId)
  const [currentDialogueIndex, setCurrentDialogueIndex] = useState(0)
  const [currentInteractionIndex, setCurrentInteractionIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isTyping, setIsTyping] = useState(true)
  const [countProgress, setCountProgress] = useState(0)
  const [holdProgress, setHoldProgress] = useState(0)
  const [showChoices, setShowChoices] = useState<ChoiceState>({ visible: false })
  const [visualEffects, setVisualEffects] = useState<VisualEffect[]>([])
  const [isGlitching, setIsGlitching] = useState(false)
  const [showNarration, setShowNarration] = useState(false)
  
  const scrollRef = useRef<any>(null)
  const typingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const holdTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  
  const currentScene = getSceneById(currentSceneId)
  
  // 打字机效果
  useEffect(() => {
    if (!currentScene) return
    
    const dialogues = currentScene.dialogues
    if (currentDialogueIndex >= dialogues.length) {
      setIsTyping(false)
      setShowNarration(true)
      return
    }
    
    const dialogue = dialogues[currentDialogueIndex]
    setDisplayedText('')
    setIsTyping(true)
    
    let index = 0
    const text = dialogue.text
    
    const typeChar = () => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1))
        index++
        typingTimerRef.current = setTimeout(typeChar, 50)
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
  }, [currentSceneId, currentDialogueIndex, currentScene])
  
  // 滚动到底部
  useEffect(() => {
    if (scrollRef.current && !isTyping) {
      setTimeout(() => {
        scrollRef.current?.scrollTo({ y: 9999 })
      }, 100)
    }
  }, [displayedText, isTyping])
  
  // 触发视觉效果
  const triggerEffect = useCallback((effects: VisualEffect[]) => {
    if (!effects || effects.length === 0) return
    
    effects.forEach(effect => {
      switch (effect.type) {
        case 'glitch':
          setIsGlitching(true)
          setTimeout(() => setIsGlitching(false), effect.duration || 300)
          break
        case 'scanline':
          setVisualEffects(prev => [...prev, effect])
          setTimeout(() => {
            setVisualEffects(prev => prev.filter(e => e !== effect))
          }, effect.duration || 2000)
          break
        case 'shake':
          setVisualEffects(prev => [...prev, effect])
          setTimeout(() => {
            setVisualEffects(prev => prev.filter(e => e !== effect))
          }, effect.duration || 500)
          break
      }
    })
  }, [])
  
  // 点击屏幕继续对话
  const handleScreenTap = useCallback(() => {
    if (!currentScene) return
    
    const dialogues = currentScene.dialogues
    
    if (isTyping) {
      // 加速打字
      if (typingTimerRef.current) {
        clearTimeout(typingTimerRef.current)
      }
      const dialogue = dialogues[currentDialogueIndex]
      if (dialogue) {
        setDisplayedText(dialogue.text)
      }
      setIsTyping(false)
    } else if (currentDialogueIndex < dialogues.length - 1) {
      // 下一条对话
      setCurrentDialogueIndex(prev => prev + 1)
      setShowNarration(false)
    } else {
      // 对话结束，显示交互
      setShowNarration(true)
    }
  }, [currentScene, currentDialogueIndex, isTyping])
  
  // 处理交互完成
  const handleInteractionComplete = useCallback((interaction: Interaction) => {
    const effects = interaction.effects || []
    triggerEffect(effects)
    
    if (interaction.resultDialogue && interaction.resultDialogue.length > 0) {
      // 显示结果对话
      const newDialogues = [...currentScene!.dialogues, ...interaction.resultDialogue]
      setCurrentDialogueIndex(newDialogues.length - interaction.resultDialogue.length)
      setIsTyping(true)
    }
    
    if (interaction.onComplete) {
      const nextId = interaction.onComplete
      
      // 检查是否是特殊跳转
      if (nextId === 'prologue_end') {
        // 序章结束，跳转到结尾过渡页面
        Taro.navigateTo({ url: '/pages/story/index?mode=ending' })
        onComplete?.()
        return
      }
      
      // 检查是否是场景切换
      const nextScene = getSceneById(nextId)
      if (nextScene) {
        // 切换到新场景，重置状态
        setCurrentSceneId(nextId)
        setCurrentInteractionIndex(0)
        setCurrentDialogueIndex(0)
        setShowChoices({ visible: false })
      } else {
        // 跳转到下一个交互
        setTimeout(() => {
          setCurrentInteractionIndex(prev => prev + 1)
          setCurrentDialogueIndex(0)
          setShowChoices({ visible: false })
        }, 500)
      }
    }
  }, [triggerEffect, onComplete])
  
  // 处理选择
  const handleChoice = useCallback((choice: Choice) => {
    const effects = choice.effects || []
    triggerEffect(effects)
    
    setShowChoices({ visible: true, selectedId: choice.id, selectedLabel: choice.label })
    
    if (choice.resultDialogue && choice.resultDialogue.length > 0) {
      // 显示选择结果对话
      const newDialogues = [...currentScene!.dialogues, ...choice.resultDialogue]
      setCurrentDialogueIndex(newDialogues.length - choice.resultDialogue.length)
    }
    
    setTimeout(() => {
      if (choice.next === 'prologue_end') {
        // 序章结束，跳转到结尾过渡页面
        Taro.navigateTo({ url: '/pages/story/index?mode=ending' })
        onComplete?.()
        return
      }
      
      // 检查是否是场景切换
      const nextScene = getSceneById(choice.next)
      if (nextScene) {
        setCurrentSceneId(choice.next)
        setCurrentInteractionIndex(0)
        setCurrentDialogueIndex(0)
        setShowChoices({ visible: false })
      } else {
        setCurrentInteractionIndex(prev => prev + 1)
        setCurrentDialogueIndex(0)
        setShowChoices({ visible: false })
      }
    }, choice.resultDialogue && choice.resultDialogue.length > 0 ? 1500 : 500)
  }, [triggerEffect, onComplete])
  
  // 处理点击交互
  const handleTapInteraction = useCallback((interaction: Interaction) => {
    const effects = interaction.effects || []
    triggerEffect(effects)
    
    if (interaction.resultDialogue && interaction.resultDialogue.length > 0) {
      const newDialogues = [...currentScene!.dialogues, ...interaction.resultDialogue]
      setCurrentDialogueIndex(newDialogues.length - interaction.resultDialogue.length)
    }
    
    setTimeout(() => {
      if (!interaction.onComplete) return
      
      if (interaction.onComplete === 'prologue_end') {
        Taro.navigateTo({ url: '/pages/story/index?mode=ending' })
        onComplete?.()
        return
      }
      
      // 检查是否是场景切换
      const nextScene = getSceneById(interaction.onComplete)
      if (nextScene) {
        setCurrentSceneId(interaction.onComplete)
        setCurrentInteractionIndex(0)
        setCurrentDialogueIndex(0)
      } else {
        setCurrentInteractionIndex(prev => prev + 1)
        setCurrentDialogueIndex(0)
      }
    }, 1000)
  }, [triggerEffect, onComplete])
  
  // 处理长按开始
  const handleHoldStart = useCallback((interaction: Interaction) => {
    if (holdTimerRef.current) {
      clearInterval(holdTimerRef.current)
    }
    
    const duration = interaction.duration || 3000
    const interval = 50
    const increment = (interval / duration) * 100
    
    holdTimerRef.current = setInterval(() => {
      setHoldProgress(prev => {
        const next = prev + increment
        if (next >= 100) {
          clearInterval(holdTimerRef.current!)
          handleInteractionComplete(interaction)
          return 0
        }
        return next
      })
    }, interval)
  }, [handleInteractionComplete])
  
  // 处理计数交互
  const handleCountTap = useCallback((interaction: Interaction) => {
    const count = interaction.count || 5
    const current = countProgress
    
    if (current < count - 1) {
      setCountProgress(prev => prev + 1)
      triggerEffect(interaction.effects || [])
    } else {
      setCountProgress(0)
      handleInteractionComplete(interaction)
    }
  }, [countProgress, handleInteractionComplete, triggerEffect])
  
  // 获取当前交互
  const currentInteraction = currentScene?.interactions[currentInteractionIndex]
  
  // 获取说话者名称
  const getSpeakerName = (speaker: string) => {
    const names: Record<string, string> = {
      player: '你',
      narration: '',
      system: '【系统】',
      nurse: '护士',
      patient: '病人',
      guard: '保安',
      stranger: '路人',
    }
    return names[speaker] || speaker
  }
  
  // 获取交互组件
  const renderInteraction = (interaction: Interaction) => {
    const IconComponent = iconMap[interaction.icon || 'clock']
    
    switch (interaction.type) {
      case 'tap':
        return (
          <SciButton
            variant="primary"
            icon={IconComponent ? <IconComponent size={20} /> : undefined}
            onClick={(e) => {
              e?.stopPropagation?.()
              handleTapInteraction(interaction)
            }}
          >
            {interaction.label}
          </SciButton>
        )
      
      case 'hold':
        return (
          <View className="hold-container">
            <SciButton
              variant="secondary"
              icon={IconComponent ? <IconComponent size={20} /> : undefined}
              progress={holdProgress}
              onClick={(e) => {
                e?.stopPropagation?.()
                handleHoldStart(interaction)
              }}
            >
              {interaction.label}
            </SciButton>
            {holdProgress > 0 && (
              <Text className="hold-hint">按住不放...</Text>
            )}
          </View>
        )
      
      case 'count':
        const count = interaction.count || 5
        return (
          <View className="count-container">
            <SciButton
              variant="glow"
              icon={IconComponent ? <IconComponent size={20} /> : undefined}
              onClick={(e) => {
                e?.stopPropagation?.()
                handleCountTap(interaction)
              }}
            >
              {interaction.label} ({countProgress + 1}/{count})
            </SciButton>
          </View>
        )
      
      case 'choice':
        if (showChoices.visible) {
          return (
            <View className="choice-container">
              {interaction.choices?.map((choice) => {
                const ChoiceIcon = iconMap[choice.icon || 'check']
                return (
                  <SciChoiceButton
                    key={choice.id}
                    selected={showChoices.selectedId === choice.id}
                    onClick={(e) => {
                      e?.stopPropagation?.()
                      handleChoice(choice)
                    }}
                  >
                    {ChoiceIcon && <ChoiceIcon size={16} />}
                    {choice.label}
                  </SciChoiceButton>
                )
              })}
            </View>
          )
        }
        return (
          <SciButton
            variant="primary"
            icon={IconComponent ? <IconComponent size={20} /> : undefined}
            onClick={(e) => {
              e?.stopPropagation?.()
              setShowChoices({ visible: true })
            }}
          >
            {interaction.label}
          </SciButton>
        )
      
      default:
        return null
    }
  }
  
  if (!currentScene) {
    return (
      <View className="interactive-prologue">
        <View className="error-container">
          <TerminalText>ERROR: SCENE_NOT_FOUND</TerminalText>
          <Text className="error-text">场景 {currentSceneId} 不存在</Text>
        </View>
      </View>
    )
  }
  
  return (
    <View 
      className={`interactive-prologue ${isGlitching ? 'glitch' : ''}`}
      onClick={handleScreenTap}
    >
      {/* 扫描线效果 */}
      <View className="scanline-overlay" />
      
      {/* 视觉效果层 */}
      {visualEffects.map((effect, index) => (
        <View 
          key={`${effect.type}-${index}`}
          className={`visual-effect ${effect.type}`}
          style={{
            '--intensity': effect.intensity || 1,
          } as any}
        />
      ))}
      
      {/* 场景背景 */}
      <View className="scene-background">
        <Image 
          className="scene-image"
          src={currentScene.imageKey}
          mode="aspectFill"
        />
        <View className="scene-overlay" />
      </View>
      
      {/* 场景信息 */}
      <View className="scene-header">
        <View className="scene-time">
          <Clock size={14} color="#8899a6" />
          <Text>{currentScene.time}</Text>
        </View>
        <Text className="scene-location">{currentScene.location}</Text>
      </View>
      
      {/* 内容区域 */}
      <ScrollView 
        ref={scrollRef}
        className="content-scroll"
        scrollY
      >
        {/* 场景描述 */}
        <View className="scene-description">
          <Text>{currentScene.description}</Text>
        </View>
        
        {/* 对话区域 */}
        <View className="dialogue-area">
          {currentScene.dialogues.slice(0, currentDialogueIndex + 1).map((dialogue, index) => (
            <View 
              key={index}
              className={`dialogue ${dialogue.speaker}`}
            >
              {dialogue.speaker !== 'narration' && (
                <Text className="speaker-name">{getSpeakerName(dialogue.speaker)}</Text>
              )}
              <View className="dialogue-text-wrapper">
                <Text className="dialogue-text">{dialogue.text}</Text>
              </View>
            </View>
          ))}
          
          {/* 当前正在显示的对话 */}
          {isTyping && currentDialogueIndex < currentScene.dialogues.length && (
            <View className={`dialogue ${currentScene.dialogues[currentDialogueIndex].speaker}`}>
              {currentScene.dialogues[currentDialogueIndex].speaker !== 'narration' && (
                <Text className="speaker-name">
                  {getSpeakerName(currentScene.dialogues[currentDialogueIndex].speaker)}
                </Text>
              )}
              <View className="dialogue-text-wrapper">
                <Text className="dialogue-text">
                  {displayedText}
                  <Text className="cursor">|</Text>
                </Text>
              </View>
            </View>
          )}
        </View>
        
        {/* 交互区域 */}
        {showNarration && currentInteraction && (
          <View className="interaction-area">
            <View className="interaction-divider">
              {/* eslint-disable-next-line react/jsx-no-comment-textnodes */}
              <TerminalText>// INTERACTION_AVAILABLE</TerminalText>
            </View>
            {renderInteraction(currentInteraction)}
          </View>
        )}
      </ScrollView>
      
      {/* 底部提示 */}
      <View className="bottom-hint">
        <Text>{isTyping ? '点击加速...' : currentDialogueIndex < currentScene.dialogues.length - 1 ? '点击继续' : '点击查看选项'}</Text>
      </View>
    </View>
  )
}
