import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { PgProvider } from '../infra/pg.provider';
import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';

@Injectable()
export class MigrationsService implements OnModuleInit {
  private readonly log = new Logger('Migrations');

  constructor(private readonly pg: PgProvider) {}

  async onModuleInit() {
    const pool = this.pg.getPool();
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query('SELECT pg_advisory_lock(1234567890)');
      await client.query(`
        CREATE TABLE IF NOT EXISTS schema_migrations (
          id SERIAL PRIMARY KEY,
          name TEXT UNIQUE NOT NULL,
          applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `);
      await client.query('COMMIT');

      const dir = join(process.cwd(), 'migrations');
      const files = readdirSync(dir).filter(f => f.endsWith('.sql')).sort();

      for (const file of files) {
        const seen = await pool.query('SELECT 1 FROM schema_migrations WHERE name = $1', [file]);
        if (seen.rowCount) continue;

        const sql = readFileSync(join(dir, file), 'utf8');
        const up = sql.split('-- down')[0].replace('-- up', '').trim();

        this.log.log(`Aplicando migración ${file}...`);
        await client.query('BEGIN');
        await client.query(up);
        await client.query('INSERT INTO schema_migrations (name) VALUES ($1)', [file]);
        await client.query('COMMIT');
        this.log.log(`OK: ${file}`);
      }
    } catch (e) {
      await client.query('ROLLBACK');
      this.log.error('Error migrando', e as any);
      throw e;
    } finally {
      try { await client.query('SELECT pg_advisory_unlock(1234567890)'); } catch {}
      client.release();
    }
  }
}
