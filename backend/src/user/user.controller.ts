import {
  BadRequestException,
  Body,
  Controller,
  ForbiddenException,
  Headers,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { UserService } from './user.service.js';
import type { SignInDto, SignInResult } from './user.types.js';
import { getSigningKey } from '../noughty/signing-key.js';
import { signCustomerToken } from '../noughty/customer-token.js';

@Controller('users')
export class UserController {
  private readonly issuer: string;
  private readonly audience: string;

  constructor(
    private readonly userService: UserService,
    config: ConfigService,
  ) {
    this.issuer = config.getOrThrow<string>('ISSUER');
    this.audience = config.get<string>(
      'AUDIENCE',
      'https://api.staging.noughtyreality.com/auth',
    );
  }

  @Post('sign-in')
  @HttpCode(HttpStatus.OK)
  signIn(@Body() body: Partial<SignInDto> | undefined): Promise<SignInResult> {
    const { email, password } = body ?? {};
    if (
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !email ||
      !password
    ) {
      throw new BadRequestException('email and password are required');
    }
    return this.userService.signIn({ email, password });
  }

  @Post('noughty/customer-token')
  @HttpCode(HttpStatus.OK)
  async getCustomerToken(
    @Headers('authorization') authorization: string | undefined,
    @Body() body: { organisationId?: unknown } | undefined,
  ): Promise<{ customer_token: string }> {
    // 401 unless signed in.
    const user = await this.userService.fromAuthorization(authorization);

    const organisationId = body?.organisationId;
    if (typeof organisationId !== 'string' || !organisationId) {
      throw new BadRequestException('organisationId is required');
    }

    // Only sign tokens for organisations the signed-in user belongs to:
    // the token lets its holder act as that organisation in Noughty Reality.
    if (!user.organisationIds.includes(organisationId)) {
      throw new ForbiddenException('Not a member of this organisation');
    }

    const { key, kid } = await getSigningKey();

    return {
      customer_token: await signCustomerToken({
        key,
        kid,
        organisationId,
        issuer: this.issuer,
        audience: this.audience,
      }),
    };
  }
}
