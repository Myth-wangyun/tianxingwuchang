import { Module } from '@nestjs/common';
import { CrackBackgroundController } from './crack-background.controller';

@Module({
  controllers: [CrackBackgroundController],
})
export class CrackBackgroundModule {}
