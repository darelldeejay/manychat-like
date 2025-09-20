import { Injectable, NotFoundException } from '@nestjs/common';
import { PgProvider } from '../infra/pg.provider';
import { CreateTemplateDto, UpdateTemplateDto, TemplateDTO } from './types';

function mapRow(r: any): TemplateDTO {
  return {
    id: r.id,
    name: r.name,
    content: r.content,
    createdAt: (r.created_at instanceof Date ? r.created_at.toISOString() : r.created_at),
    updatedAt: (r.updated_at instanceof Date ? r.updated_at.toISOString() : r.updated_at),
  };
}

@Injectable()
export class TemplatesService {
  constructor(private readonly pg: PgProvider) {}

  async list(): Promise<TemplateDTO[]> {
    const res = await this.pg.getPool().query(`SELECT * FROM templates ORDER BY id DESC`);
    return res.rows.map(mapRow);
  }

  async create(dto: CreateTemplateDto): Promise<TemplateDTO> {
    const res = await this.pg.getPool().query(
      `INSERT INTO templates (name, content) VALUES ($1,$2) RETURNING *`,
      [dto.name, dto.content],
    );
    return mapRow(res.rows[0]);
  }

  async update(id: number, dto: UpdateTemplateDto): Promise<TemplateDTO> {
    const fields: string[] = [];
    const vals: any[] = [];
    let i = 1;

    if (dto.name !== undefined)    { fields.push(`name = $${i++}`);    vals.push(dto.name); }
    if (dto.content !== undefined) { fields.push(`content = $${i++}`); vals.push(dto.content); }

    if (fields.length === 0) {
      const res0 = await this.pg.getPool().query(`SELECT * FROM templates WHERE id = $1`, [id]);
      if (res0.rowCount === 0) throw new NotFoundException('Template not found');
      return mapRow(res0.rows[0]);
    }

    const res = await this.pg.getPool().query(
      `UPDATE templates SET ${fields.join(', ')}, updated_at = NOW() WHERE id = $${i} RETURNING *`,
      [...vals, id],
    );
    if (res.rowCount === 0) throw new NotFoundException('Template not found');
    return mapRow(res.rows[0]);
  }

  async remove(id: number): Promise<void> {
    const res = await this.pg.getPool().query(`DELETE FROM templates WHERE id = $1`, [id]);
    if (res.rowCount === 0) throw new NotFoundException('Template not found');
  }
}
