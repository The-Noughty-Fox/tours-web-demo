import { Injectable, UnauthorizedException } from '@nestjs/common';
import { randomBytes } from 'node:crypto';

/**
 * Keeps signed-in users in memory: token -> user id.
 * Fine for a demo; restarting the backend signs everyone out.
 * A real backend uses its existing session or auth system here.
 */
@Injectable()
export class SessionService {
  private readonly sessions = new Map<string, string>();

  create(userId: string): string {
    const token = randomBytes(32).toString('base64url');
    this.sessions.set(token, userId);
    return token;
  }

  /** Reads `Authorization: Bearer <token>` and returns the signed-in user's id. */
  userIdFrom(authorization: string | undefined): string {
    const token = authorization?.match(/^Bearer (.+)$/)?.[1];
    const userId = token && this.sessions.get(token);
    if (!userId) {
      throw new UnauthorizedException('Sign in first');
    }
    return userId;
  }
}
