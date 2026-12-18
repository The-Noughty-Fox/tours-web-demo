import { getSession } from "../session";

const AUTH_URL = "https://api.noughtyreality.com/auth/v1";
const YOUR_BACKEND_URL = "https://swine-enjoyed-martin.ngrok-free.app";

// Your publishable key we gave you
const PUBLISHABLE_KEY = "your publishable key";

let cached: { token: string; expiresAt: number } | null = null;

const exchange = async (organisationId: string) => {
  // Your own backend: checks the signed-in user belongs to organisationId,
  // then signs a short-lived customer token for it.
  const tokenResponse = await fetch(
    `${YOUR_BACKEND_URL}/users/noughty/customer-token`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getSession()?.sessionToken ?? ""}`
      },
      body: JSON.stringify({ organisationId })
    }
  );

  if (!tokenResponse.ok) {
    throw new Error(
      `Customer token request failed with ${tokenResponse.status}`
    );
  }

  const { customer_token } = (await tokenResponse.json()) as {
    customer_token: string;
  };

  // Noughty Reality: swaps the customer token for an access token.
  const response = await fetch(`${AUTH_URL}/token/exchange`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Publishable-Key": PUBLISHABLE_KEY
    },
    body: JSON.stringify({ customerToken: customer_token })
  });

  if (!response.ok) {
    throw new Error(`Token exchange failed with ${response.status}`);
  }

  return (await response.json()) as { accessToken: string; expiresIn: number };
};

export const getNoughtyToken = async (): Promise<string> => {
  if (cached && cached.expiresAt - Date.now() > 60_000) {
    return cached.token;
  }

  // The organisation the user works in: here, their first one.
  const organisationId = getSession()?.user.organisationIds[0];

  if (!organisationId) {
    throw new Error("Not signed in");
  }

  const { accessToken, expiresIn } = await exchange(organisationId);

  cached = { token: accessToken, expiresAt: Date.now() + expiresIn * 1000 };

  return accessToken;
};

export const clearNoughtyToken = () => {
  cached = null;
};
