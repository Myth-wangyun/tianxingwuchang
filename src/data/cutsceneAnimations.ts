// 关键过场动画配置
export interface CutsceneAnimation {
  id: string
  name: string
  description: string
  videoUrl: string
  duration: number // 秒
  triggerScene?: string // 在哪个场景触发
  triggerMoment?: string // 触发时机
}

export const cutsceneAnimations: CutsceneAnimation[] = [
  {
    id: 'photo_blink',
    name: '照片异常',
    description: '值班室照片中的人眨眼，暗示异常已经开始',
    videoUrl: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/video/video_generate_cgt-20260612000847-fqbmb.mp4?sign=1812730170-09689a4212-0-603280f6feb3d0ad7e8dd0eade00576c49a44119a8c057f0cacbea366aa68937',
    duration: 6,
    triggerScene: 'scene1_oncall',
    triggerMoment: '查看照片异常时',
  },
  {
    id: 'hand_glow',
    name: '手发光·觉醒',
    description: '蓝色光点落入掌心，异常能力觉醒',
    videoUrl: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/video/video_generate_cgt-20260612000942-bd2tt.mp4?sign=1812730223-90fc56e712-0-82c3729ab1b176fc3f74e926a6895a741a452ee00b4f7816fc13ce23ae7c116f',
    duration: 6,
    triggerScene: 'scene4_floor3',
    triggerMoment: '第一次触碰蓝色光点时',
  },
  {
    id: 'corridor_anomaly',
    name: '走廊异象',
    description: '走廊中漂浮的异常蓝色光点，异常世界正在显现',
    videoUrl: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/video/video_generate_cgt-20260612001030-6ggxj.mp4?sign=1812730287-8264b5a6be-0-f609642c5af4cda3a135da2feb054aa10c1cf9dfc92e492d11998ef2f349d902',
    duration: 6,
    triggerScene: 'scene4_floor3',
    triggerMoment: '走廊灯闪烁时',
  },
]

export function getAnimationByScene(sceneId: string): CutsceneAnimation[] {
  return cutsceneAnimations.filter(a => a.triggerScene === sceneId)
}

export function getAnimationById(id: string): CutsceneAnimation | undefined {
  return cutsceneAnimations.find(a => a.id === id)
}