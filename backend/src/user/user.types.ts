export interface User {
  id: string;
  email: string;
  name: string;
  password: string;
  /** Noughty Reality organisation IDs this user may get tokens for. */
  organisationIds: string[];
}

export type PublicUser = Omit<User, 'password'>;

export interface SignInDto {
  email: string;
  password: string;
}

export interface SignInResult {
  user: PublicUser;
  /** Send back as `Authorization: Bearer <sessionToken>`. */
  sessionToken: string;
}
