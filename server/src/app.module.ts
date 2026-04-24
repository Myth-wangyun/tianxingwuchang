import { Module } from '@nestjs/common';
import { AppController } from '@/app.controller';
import { AppService } from '@/app.service';
import { FetchUrlModule } from './fetch-url/fetch-url.module';
import { CrackBackgroundModule } from './crack-background/crack-background.module';

@Module({
  imports: [FetchUrlModule, CrackBackgroundModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
