import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { RulesService } from './rules.service';
import { CreateRuleDto, UpdateRuleDto } from './types';

@Controller('rules')
export class RulesController {
  constructor(private readonly svc: RulesService) {}

@Get()
async list() {
  const data = await this.svc.findAll();  // ← await aquí
  return { ok: true, data };
}

  @Post()
  create(@Body() dto: CreateRuleDto) {
    return this.svc.create(dto).then(data => ({ ok: true, data }));
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateRuleDto) {
    return this.svc.update(id, dto).then(data => ({ ok: true, data }));
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.svc.remove(id);
    return { ok: true };
  }
}
