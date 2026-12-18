import { Module } from '@nestjs/common';
import { SessionService } from './session.service.js';
import { UserController } from './user.controller.js';
import { UserRepository } from './user.repository.js';
import { UserService } from './user.service.js';

@Module({
  controllers: [UserController],
  providers: [UserService, UserRepository, SessionService],
  exports: [UserService],
})
export class UserModule {}
