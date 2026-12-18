import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module.js';
import { getSigningKey } from './noughty/signing-key.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);

  // The client sends its session as an Authorization header, not a cookie.
  app.enableCors({ origin: 'http://localhost:3000' });

  await getSigningKey();
  await app.listen(config.get<number>('PORT', 5555));
}
await bootstrap();
