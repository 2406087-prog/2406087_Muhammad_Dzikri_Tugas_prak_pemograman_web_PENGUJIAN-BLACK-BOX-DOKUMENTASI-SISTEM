import { cookies } from "next/headers";

export const SESSION_COOKIE = "dzikri_market_session";

export interface SessionUser {
  id: number;
  name: string;
  username: string;
  role: string;
  loginAt: string;
}

export function encodeSession(user: SessionUser): string {
  return encodeURIComponent(JSON.stringify(user));
}

export function decodeSession(value: string | undefined): SessionUser | null {
  if (!value) return null;
  try {
    const raw = value.startsWith("%") ? decodeURIComponent(value) : value;
    const parsed = JSON.parse(raw) as SessionUser;
    if (typeof parsed.id !== "number" || typeof parsed.username !== "string") {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  return decodeSession(cookieStore.get(SESSION_COOKIE)?.value);
}
