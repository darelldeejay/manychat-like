import { Injectable, OnModuleInit } from '@nestjs/common';
import { PgProvider } from '../infra/pg.provider';

@Injectable()
export class DbInitService implements OnModuleInit {
  constructor(private readonly pg: PgProvider) {}
  async onModuleInit() {
    const sql = `
      CREATE TABLE IF NOT EXISTS rules (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        trigger_type TEXT NOT NULL,
        trigger_value TEXT NOT NULL,
        actions_json JSONB NOT NULL DEFAULT '[]'::jsonb,
        enabled BOOLEAN NOT NULL DEFAULT TRUE,
        priority INTEGER NOT NULL DEFAULT 100,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
      CREATE INDEX IF NOT EXISTS rules_priority_idx ON rules (priority DESC, id ASC);
    `;
    await this.pg.getPool().query(sql);
  }
}
