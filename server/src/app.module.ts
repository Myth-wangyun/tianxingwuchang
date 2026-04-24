import { Module } from '@nestjs/common';
import { AppController } from '@/app.controller';
import { AppService } from '@/app.service';
import { FetchUrlModule } from './fetch-url/fetch-url.module';

@Module({
  imports: [FetchUrlModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
