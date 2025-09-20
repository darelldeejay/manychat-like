import { Global, Module } from '@nestjs/common';
import { RedisProvider } from './redis.provider';
import { PgProvider } from './pg.provider';

@Global()
@Module({
  providers: [RedisProvider, PgProvider],
  exports: [RedisProvider, PgProvider],
})
export class InfraModule {}
