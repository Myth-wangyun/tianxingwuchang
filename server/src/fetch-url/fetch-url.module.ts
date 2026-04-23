import { Module } from '@nestjs/common';
import { FetchUrlController } from './fetch-url.controller';

@Module({
  controllers: [FetchUrlController],
})
export class FetchUrlModule {}
