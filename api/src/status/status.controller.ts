import { Controller, Get } from '@nestjs/common';
import { RedisProvider } from '../infra/redis.provider';
import { PgProvider } from '../infra/pg.provider';

const bootTime = Date.now();

@Controller('status')
export class StatusController {
  constructor(
    private readonly redis: RedisProvider,
    private readonly pg: PgProvider,
  ) {}

  @Get()
  async getStatus() {
    const now = Date.now();
    const uptimeSec = Math.floor((now - bootTime) / 1000);

    // Redis
    let redisOk = false;
    let redisInfo: string | undefined;
    try {
      redisInfo = await this.redis.ping();
      redisOk = redisInfo === 'PONG';
    } catch (e: any) {
      redisInfo = e?.message || 'error';
    }

    // Postgres
    let pgOk = false;
    let pgInfo: string | undefined;
    try {
      pgOk = await this.pg.ping();
      pgInfo = pgOk ? 'SELECT 1 ok' : 'ping failed';
    } catch (e: any) {
      pgInfo = e?.message || 'error';
    }

    const ok = redisOk && pgOk;

    return {
      ok,
      env: process.env.NODE_ENV || 'development',
      port: process.env.PORT || 3000,
      uptime_sec: uptimeSec,
      services: {
        redis: { ok: redisOk, info: redisInfo },
        postgres: { ok: pgOk, info: pgInfo },
      },
      time: new Date().toISOString(),
    };
  }
}
