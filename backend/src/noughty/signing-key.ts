import { calculateJwkThumbprint, exportJWK, importPKCS8 } from 'jose';
import { createPublicKey } from 'node:crypto';

const load = async () => {
  const pem = process.env.NOUGHTY_SIGNING_KEY;

  if (!pem) {
    throw new Error('NOUGHTY_SIGNING_KEY is not set');
  }

  const key = await importPKCS8(pem, 'ES256');
  const publicJwk = await exportJWK(createPublicKey(pem)); // goes in your JWKS
  const kid = await calculateJwkThumbprint(publicJwk);

  return { key, kid, publicJwk };
};

let signingKey: ReturnType<typeof load> | undefined;

export const getSigningKey = () => (signingKey ??= load());
