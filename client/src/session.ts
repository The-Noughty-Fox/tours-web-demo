// What the backend returns from POST /users/sign-in, kept across reloads.
export interface Session {
  sessionToken: string;
  user: {
    id: string;
    email: string;
    name: string;
    organisationIds: string[];
  };
}

const KEY = "session";

export const getSession = (): Session | null => {
  const raw = localStorage.getItem(KEY);
  return raw ? (JSON.parse(raw) as Session) : null;
};

export const setSession = (session: Session) =>
  localStorage.setItem(KEY, JSON.stringify(session));

export const clearSession = () => localStorage.removeItem(KEY);
