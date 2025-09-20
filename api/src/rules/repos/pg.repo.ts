import { Injectable } from '@nestjs/common';
import { PgProvider } from '../../infra/pg.provider';
import { CreateRuleDto, UpdateRuleDto, Rule as RuleDTO, RuleAction } from '../types';
import { IRulesRepo } from '../ports/rules.repo';

function mapRow(r: any): RuleDTO {
  return {
    id: r.id,
    name: r.name,
    triggerType: r.trigger_type,
    triggerValue: r.trigger_value,
    actions: r.actions_json || [],
    enabled: r.enabled,
    priority: r.priority,
    createdAt: (r.created_at instanceof Date ? r.created_at.toISOString() : r.created_at),
    updatedAt: (r.updated_at instanceof Date ? r.updated_at.toISOString() : r.updated_at),
  };
}

async function ensureTemplateExists(pg: PgProvider, id?: number) {
  if (id == null) return;
  const res = await pg.getPool().query(`SELECT 1 FROM templates WHERE id = $1`, [id]);
  if (res.rowCount === 0) throw new Error(`Template ${id} not found`);
}

function actionsRequireTemplatesCheck(actions?: RuleAction[]) {
  if (!actions) return [];
  return actions
    .filter(a => a && (a as any).type === 'reply_template' && (a as any).templateId != null)
    .map(a => Number((a as any).templateId));
}

@Injectable()
export class PgRulesRepo implements IRulesRepo {
  constructor(private readonly pg: PgProvider) {}

  async findAll(): Promise<RuleDTO[]> {
    const res = await this.pg.getPool().query(`SELECT * FROM rules ORDER BY priority DESC, id ASC`);
    return res.rows.map(mapRow);
  }

  async create(dto: CreateRuleDto): Promise<RuleDTO> {
    // validar templateId si viene
    for (const id of actionsRequireTemplatesCheck(dto.actions)) {
      await ensureTemplateExists(this.pg, id);
    }

    const q = `
      INSERT INTO rules (name, trigger_type, trigger_value, actions_json, enabled, priority)
      VALUES ($1, $2, $3, $4::jsonb, $5, $6)
      RETURNING *;
    `;
    const vals = [
      dto.name,
      dto.triggerType,
      dto.triggerValue,
      JSON.stringify(dto.actions ?? []),
      dto.enabled ?? true,
      dto.priority ?? 100,
    ];
    const res = await this.pg.getPool().query(q, vals);
    return mapRow(res.rows[0]);
  }

  async update(id: number, dto: UpdateRuleDto): Promise<RuleDTO> {
    // validar templateId si viene en la actualización
    if (dto.actions !== undefined) {
      for (const tId of actionsRequireTemplatesCheck(dto.actions)) {
        await ensureTemplateExists(this.pg, tId);
      }
    }

    const fields: string[] = [];
    const vals: any[] = [];
    let i = 1;

    if (dto.name !== undefined)        { fields.push(`name = $${i++}`);          vals.push(dto.name); }
    if (dto.triggerType !== undefined) { fields.push(`trigger_type = $${i++}`);   vals.push(dto.triggerType); }
    if (dto.triggerValue !== undefined){ fields.push(`trigger_value = $${i++}`);  vals.push(dto.triggerValue); }
    if (dto.actions !== undefined)     { fields.push(`actions_json = $${i++}::jsonb`); vals.push(JSON.stringify(dto.actions)); }
    if (dto.enabled !== undefined)     { fields.push(`enabled = $${i++}`);        vals.push(dto.enabled); }
    if (dto.priority !== undefined)    { fields.push(`priority = $${i++}`);       vals.push(dto.priority); }

    if (fields.length === 0) {
      const res0 = await this.pg.getPool().query(`SELECT * FROM rules WHERE id = $1`, [id]);
      if (res0.rowCount === 0) throw new Error('Rule not found');
      return mapRow(res0.rows[0]);
    }

    const q = `
      UPDATE rules
      SET ${fields.join(', ')}, updated_at = NOW()
      WHERE id = $${i}
      RETURNING *;
    `;
    vals.push(id);

    const res = await this.pg.getPool().query(q, vals);
    if (res.rowCount === 0) throw new Error('Rule not found');
    return mapRow(res.rows[0]);
  }

  async remove(id: number): Promise<void> {
    const res = await this.pg.getPool().query(`DELETE FROM rules WHERE id = $1`, [id]);
    if (res.rowCount === 0) throw new Error('Rule not found');
  }
}
