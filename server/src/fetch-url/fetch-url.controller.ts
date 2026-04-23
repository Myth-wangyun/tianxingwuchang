import { Controller, Post, Body } from '@nestjs/common';
import { FetchClient, Config, HeaderUtils } from 'coze-coding-dev-sdk';

interface FetchUrlDto {
  url: string;
}

@Controller('fetch-url')
export class FetchUrlController {
  @Post()
  async fetchUrl(@Body() dto: FetchUrlDto): Promise<any> {
    const config = new Config();
    const client = new FetchClient(config);

    console.log('Fetching URL:', dto.url);

    const response = await client.fetch(dto.url);

    console.log('Fetch response status:', response.status_code);
    console.log('Fetch response title:', response.title);

    // 提取文本内容
    const textContent = response.content
      .filter(item => item.type === 'text')
      .map(item => item.text)
      .join('\n');

    return {
      title: response.title,
      content: textContent,
      originalContent: response.content,
      status_code: response.status_code,
    };
  }
}
