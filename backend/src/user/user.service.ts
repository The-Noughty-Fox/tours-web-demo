import { Injectable, UnauthorizedException } from '@nestjs/common';
import { SessionService } from './session.service.js';
import { UserRepository } from './user.repository.js';
import type { SignInDto, SignInResult, User } from './user.types.js';

@Injectable()
export class UserService {
  constructor(
    private readonly users: UserRepository,
    private readonly sessions: SessionService,
  ) {}

  async signIn({ email, password }: SignInDto): Promise<SignInResult> {
    const user = await this.users.findByEmail(email);
    if (!user || user.password !== password) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const { password: _omit, ...publicUser } = user;
    return { user: publicUser, sessionToken: this.sessions.create(user.id) };
  }

  /** The signed-in user behind an `Authorization` header. */
  async fromAuthorization(authorization: string | undefined): Promise<User> {
    const user = await this.users.findById(
      this.sessions.userIdFrom(authorization),
    );
    if (!user) {
      throw new UnauthorizedException('Sign in first');
    }
    return user;
  }
}
