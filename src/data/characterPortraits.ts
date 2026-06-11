// 人物立绘配置
export interface CharacterPortrait {
  id: string
  name: string
  title: string
  portraitUrl: string
  // 不同的情绪立绘
  emotions?: Record<string, string>
}

// speaker code → character ID mapping
export const speakerToCharacter: Record<string, string> = {
  player: 'wang',
  linxiaoxiao: 'linxiaoxiao',
  zhangjianguo: 'zhangjianguo',
  patient: 'patient',
  doctor: 'doctor_er',
  nurse: 'linxiaoxiao',
  chenguohua: 'chenguohua',
  guard: 'guard',
  stranger: 'stranger',
}

export const characterPortraits: CharacterPortrait[] = [
  {
    id: 'wang',
    name: '王医生',
    title: '主角·内科医生',
    portraitUrl: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_0c18ef75-148b-4916-a547-658829d6e645.jpeg?sign=1812729887-567778d886-0-6d0a39a94a7bf2f2988403ef26310174a63bae2df1ad4887d104714a63dd3f8f',
    emotions: {
      normal: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_0c18ef75-148b-4916-a547-658829d6e645.jpeg?sign=1812729887-567778d886-0-6d0a39a94a7bf2f2988403ef26310174a63bae2df1ad4887d104714a63dd3f8f',
    },
  },
  {
    id: 'linxiaoxiao',
    name: '林小晓',
    title: '护士',
    portraitUrl: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_df4b2561-7984-408c-bb21-fcf671e42a9d.jpeg?sign=1812729910-a07fcd7b10-0-fef4a6c5cc18c051a2da3b21281a565279f2cccd245026c84f16e67dc4a31fda',
    emotions: {
      normal: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_df4b2561-7984-408c-bb21-fcf671e42a9d.jpeg?sign=1812729910-a07fcd7b10-0-fef4a6c5cc18c051a2da3b21281a565279f2cccd245026c84f16e67dc4a31fda',
    },
  },
  {
    id: 'zhangjianguo',
    name: '张建国',
    title: '科室主任',
    portraitUrl: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_e1e2d57c-8c3a-4b7f-8def-b6929338fd3f.jpeg?sign=1812729935-13821d40d2-0-cf7dcc96db75620a57e239e7de6ed9fb3f81058a2ac7c671bd78c5ef7d608c2e',
    emotions: {
      normal: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_e1e2d57c-8c3a-4b7f-8def-b6929338fd3f.jpeg?sign=1812729935-13821d40d2-0-cf7dcc96db75620a57e239e7de6ed9fb3f81058a2ac7c671bd78c5ef7d608c2e',
    },
  },
  {
    id: 'patient',
    name: '神秘病患',
    title: '急诊病人',
    portraitUrl: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_5f41995f-7d90-4cbb-b6a4-0f1d0c55129e.jpeg?sign=1812729966-914fc96f3b-0-bb93b66e8bc6016dd33e327ffe87fd1c25557f125cf6c6a60697ca9737fe6bca',
    emotions: {
      normal: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_5f41995f-7d90-4cbb-b6a4-0f1d0c55129e.jpeg?sign=1812729966-914fc96f3b-0-bb93b66e8bc6016dd33e327ffe87fd1c25557f125cf6c6a60697ca9737fe6bca',
    },
  },
  {
    id: 'doctor_er',
    name: '值班医生',
    title: '急诊值班',
    portraitUrl: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_fb19effa-956e-4bdb-917f-2203528d359f.jpeg?sign=1812729991-28d102a601-0-033380cbc9bf23c910c57870bcf1351ec2e6a224dce947694f0607a9b71626fa',
    emotions: {
      normal: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_fb19effa-956e-4bdb-917f-2203528d359f.jpeg?sign=1812729991-28d102a601-0-033380cbc9bf23c910c57870bcf1351ec2e6a224dce947694f0607a9b71626fa',
    },
  },
  {
    id: 'chenguohua',
    name: '陈国华',
    title: '研究员',
    portraitUrl: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_cf5dcaad-0b00-4a6d-9fa0-5b1df4f6ec57.jpeg?sign=1812730026-e3d9aac1b2-0-29cfd68c597f6f50c4e5c381512516facc498b87e51597428dbc8867f39518c9',
    emotions: {
      normal: 'https://coze-coding-project.tos.coze.site/coze_storage_7631960854501589038/image/generate_image_cf5dcaad-0b00-4a6d-9fa0-5b1df4f6ec57.jpeg?sign=1812730026-e3d9aac1b2-0-29cfd68c597f6f50c4e5c381512516facc498b87e51597428dbc8867f39518c9',
    },
  },
]

export function getCharacterPortrait(speakerCode: string): CharacterPortrait | undefined {
  const charId = speakerToCharacter[speakerCode]
  if (!charId) return undefined
  return characterPortraits.find(c => c.id === charId)
}

export function getSpeakerName(speakerCode: string): string {
  const map: Record<string, string> = {
    player: '我',
    narration: '旁白',
    system: '系统',
    nurse: '护士',
    doctor: '值班医生',
    patient: '神秘病患',
    guard: '保安',
    stranger: '陌生人',
    linxiaoxiao: '林小晓',
    zhangjianguo: '张建国',
    chenguohua: '陈国华',
  }
  return map[speakerCode] || speakerCode
}