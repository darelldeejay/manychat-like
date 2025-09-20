import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { TemplatesService } from './templates.service';
import { CreateTemplateDto, UpdateTemplateDto } from './types';

@Controller('templates')
export class TemplatesController {
  constructor(private readonly svc: TemplatesService) {}

  @Get()
  async list() {
    const data = await this.svc.list();
    return { ok: true, data };
  }

  @Post()
  async create(@Body() dto: CreateTemplateDto) {
    const data = await this.svc.create(dto);
    return { ok: true, data };
  }

  @Put(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTemplateDto) {
    const data = await this.svc.update(id, dto);
    return { ok: true, data };
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.svc.remove(id);
    return { ok: true };
  }
}
