import { StoryChapter } from '@/types/story';

/**
 * 序章剧情数据
 */
export const prologueStory: StoryChapter = {
  id: 'prologue',
  title: '序章：觉醒',
  description: '你在混乱中醒来，世界正在崩塌...',
  dialogues: [
    {
      speaker: '系统',
      text: '【世界正在崩塌...】',
      emotion: 'normal',
      speakerColor: '#f59e0b',
    },
    {
      speaker: '???',
      text: '唔...头好痛...这是哪里？',
      emotion: 'worried',
      speakerColor: '#94a3b8',
    },
    {
      speaker: '系统',
      text: '【检测到异常能量波动。负熵正在流失...】',
      emotion: 'normal',
      speakerColor: '#f59e0b',
    },
    {
      speaker: '???',
      text: '我...我记得我叫...什么来着？',
      emotion: 'worried',
      speakerColor: '#94a3b8',
    },
    {
      speaker: '系统',
      text: '【已确认：觉醒者意识恢复】',
      emotion: 'normal',
      speakerColor: '#f59e0b',
    },
    {
      speaker: '???',
      text: '等等...那个蓝色的光点是什么？',
      emotion: 'surprised',
      speakerColor: '#94a3b8',
    },
    {
      speaker: '系统',
      text: '【负熵。世界的秩序能量。】',
      emotion: 'normal',
      speakerColor: '#f59e0b',
    },
    {
      speaker: '???',
      text: '负熵...我好像知道该怎么收集它...',
      emotion: 'normal',
      speakerColor: '#94a3b8',
    },
    {
      speaker: '系统',
      text: '【觉醒能力：熵增感知】\n【你现在可以看到并收集负熵了】',
      emotion: 'normal',
      speakerColor: '#f59e0b',
    },
    {
      speaker: '主角',
      text: '让我试试...点击那个光点！',
      emotion: 'normal',
      speakerColor: '#3b82f6',
    },
    {
      speaker: '系统',
      text: '【收集成功！+5 负熵】',
      emotion: 'happy',
      speakerColor: '#f59e0b',
    },
    {
      speaker: '主角',
      text: '这种感觉...就像是在修复这个破碎的世界。',
      emotion: 'normal',
      speakerColor: '#3b82f6',
    },
    {
      speaker: '系统',
      text: '【警告：熵增速度正在加快。请尽快收集更多负熵。】',
      emotion: 'worried',
      speakerColor: '#f59e0b',
    },
    {
      speaker: '主角',
      text: '我会的。不管这个世界为什么变成这样，我都会努力修复它。',
      emotion: 'normal',
      speakerColor: '#3b82f6',
    },
    {
      speaker: '系统',
      text: '【第一章：崩塌的世界即将开始】\n【你可以购买道具来加速收集负熵】',
      emotion: 'normal',
      speakerColor: '#f59e0b',
    },
    {
      speaker: '主角',
      text: '明白了。那么，我的旅程就开始了。',
      emotion: 'happy',
      speakerColor: '#3b82f6',
    },
    {
      speaker: '系统',
      text: '【序章完成】\n【已获得：初始负熵、熵增感知能力】',
      emotion: 'normal',
      speakerColor: '#f59e0b',
    },
  ],
};

/**
 * 第一章剧情数据
 */
export const chapter1Story: StoryChapter = {
  id: 'chapter1',
  title: '第一章：崩塌的世界',
  description: '你开始探索这个崩塌的世界...',
  dialogues: [
    {
      speaker: '系统',
      text: '【检测到附近有其他觉醒者】',
      emotion: 'normal',
      speakerColor: '#f59e0b',
    },
    {
      speaker: '主角',
      text: '还有人活着？我必须去看看。',
      emotion: 'normal',
      speakerColor: '#3b82f6',
    },
  ],
};
