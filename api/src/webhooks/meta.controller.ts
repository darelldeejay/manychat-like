import { Controller, Get, Post, Query, Body, Res, HttpCode } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Response } from 'express';

@Controller('webhooks/meta')
export class MetaWebhooksController {
  constructor(private cfg: ConfigService) {}

  // Verificación (GET) – Meta hará ?hub.mode=subscribe&hub.verify_token=...&hub.challenge=...
  @Get()
  verify(@Query('hub.mode') mode: string,
         @Query('hub.verify_token') token: string,
         @Query('hub.challenge') challenge: string,
         @Res() res: Response) {
    const expected = this.cfg.get<string>('META_VERIFY_TOKEN');
    if (mode === 'subscribe' && token === expected) {
      return res.status(200).send(challenge);
    }
    return res.status(403).send('Forbidden');
  }

  // Recepción de eventos (POST)
  @Post()
  @HttpCode(200)
  async receive(@Body() payload: any) {
    // Por ahora, log seguro para ver qué llega
    console.log('[META WEBHOOK]', JSON.stringify(payload));
    // TODO: aquí disparar motor de reglas cuando venga un mensaje entrante
    return { ok: true };
  }
}
