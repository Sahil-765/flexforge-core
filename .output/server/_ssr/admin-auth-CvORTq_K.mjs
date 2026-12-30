import { t as getEnv } from "./supabase-server-Dmh_mzsJ.mjs";
import { Buffer } from "node:buffer";
import crypto from "node:crypto";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-auth-CvORTq_K.js
function hashPassword(password) {
	const salt = crypto.randomBytes(16).toString("hex");
	return `${salt}:${crypto.pbkdf2Sync(password, salt, 1e3, 64, "sha512").toString("hex")}`;
}
function verifyPassword(password, storedValue) {
	try {
		const [salt, originalHash] = storedValue.split(":");
		if (!salt || !originalHash) return false;
		return crypto.pbkdf2Sync(password, salt, 1e3, 64, "sha512").toString("hex") === originalHash;
	} catch {
		return false;
	}
}
function encryptToken(payload) {
	const secret = getEnv().SUPABASE_SERVICE_ROLE_KEY;
	const key = crypto.scryptSync(secret, "salt", 32);
	const iv = crypto.randomBytes(16);
	const cipher = crypto.createCipheriv("aes-256-cbc", key, iv);
	let encrypted = cipher.update(payload, "utf8", "hex");
	encrypted += cipher.final("hex");
	return `${iv.toString("hex")}.${encrypted}`;
}
function decryptToken(token) {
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
function verifyAdminSession(request) {
	const match = (request.headers.get("cookie") || "").match(/admin_session=([^;]+)/);
	if (!match) return null;
	const decrypted = decryptToken(decodeURIComponent(match[1]));
	if (!decrypted) return null;
	try {
		const payload = JSON.parse(decrypted);
		if (payload.role === "admin" && payload.expiresAt > Date.now()) return { email: payload.email };
		return null;
	} catch {
		return null;
	}
}
//#endregion
export { verifyPassword as i, hashPassword as n, verifyAdminSession as r, encryptToken as t };
