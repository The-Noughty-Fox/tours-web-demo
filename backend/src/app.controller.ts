import { Controller, Get, Req, Res } from '@nestjs/common';
import { AppService } from './app.service.js';
import { getSigningKey } from './noughty/signing-key.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}
}

@Controller('.well-known')
export class WellKnownController {
  @Get('jwks.json')
  async getJwks(@Req() req: any, @Res() res: any) {
    const { kid, publicJwk } = await getSigningKey();

    res.set('Cache-Control', 'public, max-age=300');
    res.json({ keys: [{ ...publicJwk, kid, alg: 'ES256', use: 'sig' }] });
  }
}
