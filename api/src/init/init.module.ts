import { Module } from '@nestjs/common';
import { DbInitService } from './init.service';

@Module({ providers: [DbInitService] })
export class InitModule {}
