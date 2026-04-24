// 剧情对话类型
export interface DialogueLine {
  speaker: string; // 说话者
  text: string; // 对话内容
  emotion?: 'normal' | 'happy' | 'sad' | 'angry' | 'surprised' | 'worried'; // 情绪
  speakerColor?: string; // 说话者名字颜色
  backgroundImage?: string; // 背景图
}

// 剧情章节类型
export interface StoryChapter {
  id: string;
  title: string;
  description: string;
  dialogues: DialogueLine[];
  onComplete?: () => void; // 完成后的回调
}

// 剧情进度类型
export interface StoryProgress {
  completedChapters: string[];
  currentChapter: string | null;
  currentDialogueIndex: number;
}
