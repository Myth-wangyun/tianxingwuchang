import { Controller, Post, Body } from '@nestjs/common';
import { ImageGenerationClient, Config } from 'coze-coding-dev-sdk';

interface GenerateImageDto {
  prompt?: string;
  style?: 'cosmic' | 'dimensional' | 'ethereal' | 'dramatic';
  size?: string;
}

@Controller('generate-crack-background')
export class CrackBackgroundController {
  @Post()
  async generateCrackBackground(@Body() dto: GenerateImageDto): Promise<any> {
    const config = new Config();
    const client = new ImageGenerationClient(config);

    // 根据风格选择提示词
    let prompt = dto.prompt;

    if (!prompt && dto.style) {
      const stylePrompts: Record<string, string> = {
        cosmic: 'A dramatic cracked void in a dark cosmic background, glowing amber and blue energy emanating from the cracks, shattered reality with floating debris and light particles, cinematic lighting, highly detailed texture, ominous atmosphere, epic scale, dynamic composition',
        dimensional: 'A shattered dimensional portal with intricate glowing blue and gold cracks, dark void behind, floating crystal shards and energy wisps, mystical atmosphere, highly detailed fractal patterns, ethereal light rays, cinematic composition',
        ethereal: 'Ethereal cracks in reality, glowing purple and white energy, floating particles, dreamlike atmosphere, soft lighting, intricate details, 4K quality, mystical',
        dramatic: 'A dramatic shattered sky with lightning-like cracks, glowing orange and red energy, dark clouds, dramatic lighting, cinematic composition, epic scale, highly detailed',
      };
      prompt = stylePrompts[dto.style] || stylePrompts.cosmic;
    }

    if (!prompt) {
      prompt = 'A dramatic cracked void in a dark cosmic background, glowing amber and blue energy emanating from the cracks, shattered reality with floating debris and light particles, cinematic lighting, highly detailed texture';
    }

    console.log('Generating crack background with prompt:', prompt);

    const response = await client.generate({
      prompt,
      size: dto.size || '3840x2160',
      watermark: false,
    });

    const helper = client.getResponseHelper(response);

    if (helper.success) {
      console.log('Image generated successfully:', helper.imageUrls[0]);
      return {
        success: true,
        imageUrl: helper.imageUrls[0],
        prompt,
      };
    } else {
      console.error('Image generation failed:', helper.errorMessages);
      return {
        success: false,
        errors: helper.errorMessages,
      };
    }
  }
}
