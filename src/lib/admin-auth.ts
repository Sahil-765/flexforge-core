import crypto from "crypto";
import { getEnv } from "./env";

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, "sha512").toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, storedValue: string): boolean {
  try {
    const [salt, originalHash] = storedValue.split(":");
    if (!salt || !originalHash) return false;
    const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, "sha512").toString("hex");
    return hash === originalHash;
  } catch {
    return false;
  }
}

export function encryptToken(payload: string): string {
  const secret = getEnv().SUPABASE_SERVICE_ROLE_KEY;
  const key = crypto.scryptSync(secret, "salt", 32);
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv("aes-256-cbc", key, iv);
  let encrypted = cipher.update(payload, "utf8", "hex");
  encrypted += cipher.final("hex");
  return `${iv.toString("hex")}.${encrypted}`;
}

export function decryptToken(token: string): string | null {
  try {
    const [ivHex, encrypted] = token.split(".");
    if (!ivHex || !encrypted) return null;
    const secret = getEnv().SUPABASE_SERVICE_ROLE_KEY;
    const key = crypto.scryptSync(secret, "salt", 32);
    const iv = Buffer.from(ivHex, "hex");
    const decipher = crypto.createDecipheriv("aes-256-cbc", key, iv);
    let decrypted = decipher.update(encrypted, "hex", "utf8");
    decrypted += decipher.final("utf8");
    return decrypted;
  } catch {
    return null;
  }
}

export function verifyAdminSession(request: Request): { email: string } | null {
  const cookieHeader = request.headers.get("cookie") || "";
  const match = cookieHeader.match(/admin_session=([^;]+)/);
  if (!match) return null;
  const token = decodeURIComponent(match[1]);
  const decrypted = decryptToken(token);
  if (!decrypted) return null;
  try {
    const payload = JSON.parse(decrypted);
    if (payload.role === "admin" && payload.expiresAt > Date.now()) {
      return { email: payload.email };
    }
    return null;
  } catch {
    return null;
  }
}
