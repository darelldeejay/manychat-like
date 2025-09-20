import { Controller, Get } from '@nestjs/common';
import { PgProvider } from '../infra/pg.provider';
import { RulesService } from './rules.service';

@Controller('rules-expanded')
export class RulesExpandedController {
  constructor(private readonly svc: RulesService, private readonly pg: PgProvider) {}

  @Get()
  async listExpanded() {
    const rules = await this.svc.findAll();
    const ids = new Set<number>();
    for (const r of rules) {
      for (const a of r.actions) {
        // @ts-ignore
        if (a.type === 'reply_template' && a.templateId != null) ids.add(a.templateId);
      }
    }
    const map = new Map<number, string>();
    if (ids.size) {
      const res = await this.pg.getPool().query(
        `SELECT id, content FROM templates WHERE id = ANY($1::int[])`,
        [Array.from(ids)],
      );
      for (const row of res.rows) map.set(row.id, row.content);
    }
    const data = rules.map(r => ({
      ...r,
      actions: r.actions.map(a => {
        // @ts-ignore
        if (a.type === 'reply_template' && a.templateId != null) {
          return { ...a, template: map.get(a.templateId) ?? a.template };
        }
        return a;
      })
    }));
    return { ok: true, data };
  }
}
