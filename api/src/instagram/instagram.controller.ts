import { Body, Controller, Post } from '@nestjs/common';
import { InstagramService } from './instagram.service';

@Controller('instagram')
export class InstagramController {
  constructor(private readonly ig: InstagramService) {}

  // Endpoint rápido para pruebas de envío manual
  @Post('test-send')
  async testSend(@Body() body: { recipientId: string; text: string }) {
    const res = await this.ig.sendText(body.recipientId, body.text || 'Hola desde ManyChat-like!');
    return { ok: true, data: res };
  }
}
