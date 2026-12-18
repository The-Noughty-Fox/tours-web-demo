import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController, WellKnownController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UserModule } from './user/user.module.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), UserModule],
  controllers: [AppController, WellKnownController],
  providers: [AppService],
})
export class AppModule {}
