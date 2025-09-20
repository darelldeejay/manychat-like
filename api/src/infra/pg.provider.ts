import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { Pool } from 'pg';

@Injectable()
export class PgProvider implements OnModuleDestroy {
  private pool: Pool;

  constructor() {
    const conn = process.env.DATABASE_URL || 'postgresql://localhost:5432/postgres';
    this.pool = new Pool({
      connectionString: conn,
      // valores seguros para RasPi
      max: 5,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 5_000,
    });
  }

  getPool(): Pool {
    return this.pool;
  }

  async ping(): Promise<boolean> {
    const res = await this.pool.query('SELECT 1 as ok');
    return res.rows?.[0]?.ok === 1;
  }

  async onModuleDestroy() {
    await this.pool.end();
  }
}
