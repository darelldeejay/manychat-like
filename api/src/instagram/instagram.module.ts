import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { InstagramService } from './instagram.service';
import { InstagramController } from './instagram.controller';

@Module({
  imports: [ConfigModule],
  providers: [InstagramService],
  controllers: [InstagramController],
  exports: [InstagramService],
})
export class InstagramModule {}
