import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

// Pequeño wrapper para Graph API
@Injectable()
export class InstagramService {
  private readonly base = 'https://graph.facebook.com/v20.0';

  constructor(private cfg: ConfigService) {}

  private get pageToken() {
    const t = this.cfg.get<string>('META_PAGE_ACCESS_TOKEN');
    if (!t) throw new Error('META_PAGE_ACCESS_TOKEN vacío');
    return t;
  }

  async sendText(recipientIgUserId: string, text: string) {
    const url = `${this.base}/${recipientIgUserId}/messages?access_token=${encodeURIComponent(this.pageToken)}`;
    const body = {
      messaging_product: 'instagram',
      recipient: { id: recipientIgUserId },
      message: { text },
    };

    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const json = await r.json().catch(() => ({}));
    if (!r.ok) {
      throw new Error(`IG sendText ${r.status}: ${r.statusText} -> ${JSON.stringify(json)}`);
    }
    return json;
  }
}
