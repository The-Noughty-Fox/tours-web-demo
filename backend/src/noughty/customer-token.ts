import { type CryptoKey, SignJWT } from 'jose';

const TTL_SECONDS = 60;

export interface SignCustomerTokenParams {
  /** ES256 private key, e.g. from `importPKCS8(pem, 'ES256')`. */
  key: CryptoKey;
  /** Key id: must match the `kid` served in your JWKS. */
  kid: string;
  /** Your organisation ID, sent as the token's `tenant` claim. */
  organisationId: string;
  /** Your backend's public origin, registered with Noughty Reality. Serves `/.well-known/jwks.json`. */
  issuer: string;
  /** Given by Noughty Reality when you register the issuer. */
  audience: string;
}

export const signCustomerToken = ({
  key,
  kid,
  organisationId,
  issuer,
  audience,
}: SignCustomerTokenParams): Promise<string> =>
  new SignJWT({ tenant: organisationId })
    .setProtectedHeader({ alg: 'ES256', kid, typ: 'JWT' })
    .setIssuer(issuer)
    .setAudience(audience)
    .setIssuedAt()
    .setExpirationTime(Math.floor(Date.now() / 1000) + TTL_SECONDS)
    .setJti(crypto.randomUUID())
    .sign(key);
