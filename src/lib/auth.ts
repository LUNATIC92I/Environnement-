import "server-only";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { query, queryOne } from "./db";
import { SESSION_COOKIE, SESSION_TTL_SECONDS, signSession, verifySession } from "./session";
import { can, type Permission, type Role } from "./permissions";

export type AdminUser = { id: number; name: string; email: string; role: Role; token_version: number };

const MAX_FAILURES = 5;
const LOCK_WINDOW_MINUTES = 15;
let DUMMY_HASH: string | undefined;

export async function hashPassword(pw: string) {
  return bcrypt.hash(pw, 12);
}

/** Politique de mot de passe : 10 caractères, majuscule, minuscule, chiffre. */
export function passwordProblems(pw: string) {
  const issues: string[] = [];
  if (pw.length < 10) issues.push("au moins 10 caractères");
  if (!/[A-Z]/.test(pw)) issues.push("une majuscule");
  if (!/[a-z]/.test(pw)) issues.push("une minuscule");
  if (!/[0-9]/.test(pw)) issues.push("un chiffre");
  return issues;
}

export async function clientIp() {
  const h = await headers();
  return (h.get("x-forwarded-for")?.split(",")[0] ?? h.get("x-real-ip") ?? "local").trim();
}

/** Vérifie si l'identifiant ou l'adresse IP est temporairement bloqué. */
export async function isLocked(identifier: string, ip: string) {
  const row = await queryOne<{ by_id: string; by_ip: string }>(
    `SELECT
       COUNT(*) FILTER (WHERE identifier = $1) AS by_id,
       COUNT(*) FILTER (WHERE ip = $2) AS by_ip
     FROM login_attempts
     WHERE success = FALSE AND created_at > NOW() - ($3 || ' minutes')::interval`,
    [identifier, ip, String(LOCK_WINDOW_MINUTES)],
  );
  return Number(row?.by_id ?? 0) >= MAX_FAILURES || Number(row?.by_ip ?? 0) >= MAX_FAILURES * 3;
}

export async function recordAttempt(identifier: string, ip: string, success: boolean) {
  await query("INSERT INTO login_attempts (identifier, ip, success) VALUES ($1, $2, $3)", [identifier, ip, success]);
  if (success) await query("DELETE FROM login_attempts WHERE identifier = $1 AND success = FALSE", [identifier]);
}

/** Authentifie un utilisateur. Renvoie l'utilisateur ou un message d'erreur générique. */
export async function authenticate(email: string, password: string) {
  const ip = await clientIp();
  const identifier = email.toLowerCase().trim();
  if (await isLocked(identifier, ip)) {
    return { error: `Trop de tentatives infructueuses. Réessayez dans ${LOCK_WINDOW_MINUTES} minutes.` } as const;
  }
  const user = await queryOne<AdminUser & { password_hash: string; active: boolean }>(
    "SELECT id, name, email, role, token_version, password_hash, active FROM users WHERE email = $1",
    [identifier],
  );
  // Comparaison systématique pour limiter les attaques temporelles.
  const hash = user?.password_hash ?? (DUMMY_HASH ??= await bcrypt.hash("compte-inexistant", 12));
  const ok = await bcrypt.compare(password, hash);
  if (!user || !ok || !user.active) {
    await recordAttempt(identifier, ip, false);
    return { error: "Identifiants incorrects ou compte désactivé." } as const;
  }
  await recordAttempt(identifier, ip, true);
  await query("UPDATE users SET last_login_at = NOW() WHERE id = $1", [user.id]);
  await audit(user.id, "connexion", "session", String(user.id));
  return { user } as const;
}

export async function startSession(user: AdminUser) {
  const token = await signSession({ uid: user.id, role: user.role, tv: user.token_version });
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function endSession() {
  const jar = await cookies();
  jar.delete(SESSION_COOKIE);
}

/** Utilisateur courant (vérification du jeton ET de l'état en base). */
export async function currentUser(): Promise<AdminUser | null> {
  const jar = await cookies();
  const payload = await verifySession(jar.get(SESSION_COOKIE)?.value);
  if (!payload) return null;
  const user = await queryOne<AdminUser & { active: boolean }>(
    "SELECT id, name, email, role, token_version, active FROM users WHERE id = $1",
    [payload.uid],
  );
  if (!user || !user.active || user.token_version !== payload.tv) return null;
  return user;
}

/** Exige un utilisateur connecté et, si précisée, une permission. */
export async function requireUser(permission?: Permission) {
  const user = await currentUser();
  if (!user) redirect("/admin/connexion");
  if (permission && !can(user.role, permission)) redirect("/admin?refus=1");
  return user;
}

export async function audit(userId: number | null, action: string, entity: string, entityId?: string | null, details?: string) {
  await query("INSERT INTO audit_log (user_id, action, entity, entity_id, details) VALUES ($1, $2, $3, $4, $5)", [
    userId,
    action,
    entity,
    entityId ?? null,
    details ?? null,
  ]);
}
