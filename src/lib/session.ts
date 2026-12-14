import { SignJWT, jwtVerify } from "jose";

/**
 * Jetons de session signés (HS256). Compatible avec l'environnement Edge
 * utilisé par le middleware : ce module ne dépend d'aucune API Node.
 */
export const SESSION_COOKIE = "mepdd_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 heures

export type SessionPayload = { uid: number; role: string; tv: number };

function secret() {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 32) throw new Error("AUTH_SECRET manquant ou trop court (32 caractères minimum).");
  return new TextEncoder().encode(s);
}

export async function signSession(payload: SessionPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .setIssuer("mepdd-portail")
    .sign(secret());
}

export async function verifySession(token: string | undefined): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret(), { issuer: "mepdd-portail", algorithms: ["HS256"] });
    if (typeof payload.uid !== "number" || typeof payload.role !== "string" || typeof payload.tv !== "number") return null;
    return { uid: payload.uid, role: payload.role, tv: payload.tv };
  } catch {
    return null;
  }
}
