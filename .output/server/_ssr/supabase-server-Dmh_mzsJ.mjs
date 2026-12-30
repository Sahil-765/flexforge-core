import { l as stringType, s as objectType } from "../_libs/zod.mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/supabase-server-Dmh_mzsJ.js
var envSchema = objectType({
	SUPABASE_URL: stringType().trim().url({ message: "SUPABASE_URL must be a valid URL" }),
	SUPABASE_SERVICE_ROLE_KEY: stringType().trim().min(20, { message: "SUPABASE_SERVICE_ROLE_KEY must be a valid service role key" }),
	ADMIN_EMAIL: stringType().trim().email().default("admin@muscleflex.club"),
	ADMIN_PASSWORD: stringType().trim().min(6).default("flexforge-admin-2026")
});
function getEnv() {
	const result = envSchema.safeParse({
		SUPABASE_URL: processModule.env.SUPABASE_URL,
		SUPABASE_SERVICE_ROLE_KEY: processModule.env.SUPABASE_SERVICE_ROLE_KEY,
		ADMIN_EMAIL: processModule.env.ADMIN_EMAIL,
		ADMIN_PASSWORD: processModule.env.ADMIN_PASSWORD
	});
	if (!result.success) {
		const issues = result.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join(", ");
		console.error("❌ Environment configuration error:", issues);
		throw new Error(`Environment configuration error: ${issues}`);
	}
	return result.data;
}
function getSupabaseServiceClient() {
	const env = getEnv();
	return createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: {
		persistSession: false,
		autoRefreshToken: false
	} });
}
//#endregion
export { getSupabaseServiceClient as n, getEnv as t };
