import { Controller, Get, Post, Query, Body, ForbiddenException } from '@nestjs/common';

@Controller('webhooks')
export class WebhooksController {
  // Verificación de Meta (GET /webhooks/meta?hub.mode=subscribe&hub.verify_token=...&hub.challenge=...)
  @Get('meta')
  verifyMeta(
    @Query('hub.mode') mode: string,
    @Query('hub.verify_token') token: string,
    @Query('hub.challenge') challenge: string,
  ) {
    const expected = process.env.META_VERIFY_TOKEN;
    if (mode === 'subscribe' && token && token === expected) {
      return challenge || 'OK';
    }
    throw new ForbiddenException('Invalid verify token');
  }

  // Recepción de eventos (Facebook/Instagram)
  @Post('meta')
  receiveMeta(@Body() body: any) {
    // Por ahora devolvemos eco y 200.
    return { ok: true, received: body };
  }
}
