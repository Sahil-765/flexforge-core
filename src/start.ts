import { createStart, createMiddleware } from "@tanstack/react-start";
import { SupabaseClient } from "@supabase/supabase-js";

import { emailSchema } from "./lib/lead-schema";
import { renderErrorPage } from "./lib/error-page";
import { getSupabaseServiceClient } from "./lib/supabase-server";
import { getEnv } from "./lib/env";
import { encryptToken, hashPassword, verifyAdminSession, verifyPassword } from "./lib/admin-auth";
import { processLeadSubmission } from "./lib/contact-server";
import {
  replaceGalleryImageAdmin,
  uploadGalleryImageAdmin,
} from "./lib/gallery/gallery-queries.server";

const CONTACT_PATH = "/api/contact";

function jsonResponse(body: unknown, init?: ResponseInit) {
  return new Response(JSON.stringify(body), {
    ...init,
    headers: {
      "content-type": "application/json; charset=utf-8",
      ...(init?.headers ?? {}),
    },
  });
}

const contactMiddleware = createMiddleware().server(async ({ request, next }) => {
  const url = new URL(request.url);
  if (request.method !== "POST" || url.pathname !== CONTACT_PATH) {
    return next();
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const result = await processLeadSubmission(payload, request);
  const headers: HeadersInit | undefined =
    result.retryAfterSeconds != null
      ? { "retry-after": String(result.retryAfterSeconds) }
      : undefined;

  if (!result.ok) {
    return jsonResponse(
      {
        ok: false,
        error: result.error,
        fieldErrors: result.fieldErrors,
        offerInvalid: result.offerInvalid,
      },
      { status: result.status, headers },
    );
  }

  return jsonResponse({ ok: true }, { status: result.status });
});

let adminsSeeded = false;

async function ensureAdminsSeeded(supabase: SupabaseClient) {
  if (adminsSeeded) return;
  try {
    const { count, error } = await supabase
      .from("admins")
      .select("*", { count: "exact", head: true });

    if (error) {
      console.error("Error checking admins count", error);
      return;
    }

    if (count === 0) {
      console.log("No admins found in database. Seeding default super admin...");
      const env = getEnv();
      const defaultEmail = env.ADMIN_EMAIL;
      const defaultPassword = env.ADMIN_PASSWORD;
      const hash = hashPassword(defaultPassword);
      const { error: insertError } = await supabase.from("admins").insert({
        email: defaultEmail.toLowerCase().trim(),
        password_hash: hash,
      });

      if (insertError) {
        console.error("Failed to seed default admin", insertError);
      } else {
        console.log(`Default admin seeded successfully: ${defaultEmail}`);
        adminsSeeded = true;
      }
    } else {
      adminsSeeded = true;
    }
  } catch (err) {
    console.error("Catastrophic error during admin seeding check", err);
  }
}

const adminMiddleware = createMiddleware().server(async ({ request, next }) => {
  const url = new URL(request.url);
  if (!url.pathname.startsWith("/api/admin")) {
    return next();
  }

  const supabase = getSupabaseServiceClient();

  // 1. POST /api/admin/login
  if (request.method === "POST" && url.pathname === "/api/admin/login") {
    try {
      const body = (await request.json().catch(() => ({}))) as {
        email?: string;
        password?: string;
      };
      if (!body.email || !body.password) {
        return jsonResponse({ ok: false, error: "Missing email or password" }, { status: 400 });
      }

      const parsedEmail = emailSchema.safeParse(body.email);
      if (!parsedEmail.success) {
        return jsonResponse(
          { ok: false, error: parsedEmail.error.issues[0]?.message ?? "Invalid email format" },
          { status: 400 },
        );
      }

      await ensureAdminsSeeded(supabase);

      const email = parsedEmail.data.toLowerCase();
      const password = body.password;

      const { data: admin, error } = await supabase
        .from("admins")
        .select("*")
        .eq("email", email)
        .maybeSingle();

      if (error) {
        console.error("Login database error", error);
        return jsonResponse(
          { ok: false, error: "Database error during login check" },
          { status: 500 },
        );
      }

      if (!admin || !verifyPassword(password, admin.password_hash)) {
        return jsonResponse({ ok: false, error: "Invalid email or password" }, { status: 401 });
      }

      const tokenPayload = JSON.stringify({
        role: "admin",
        email: admin.email,
        expiresAt: Date.now() + 86400 * 1000,
      });
      const token = encryptToken(tokenPayload);

      return jsonResponse(
        { ok: true, email: admin.email },
        {
          status: 200,
          headers: {
            "Set-Cookie": `admin_session=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=86400`,
          },
        },
      );
    } catch (error) {
      console.error("Login failed", error);
      return jsonResponse(
        { ok: false, error: "An unexpected login error occurred" },
        { status: 500 },
      );
    }
  }

  // 2. POST /api/admin/logout
  if (request.method === "POST" && url.pathname === "/api/admin/logout") {
    return jsonResponse(
      { ok: true },
      {
        status: 200,
        headers: {
          "Set-Cookie": `admin_session=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`,
        },
      },
    );
  }

  // ALL other /api/admin/* endpoints require session verification
  const session = verifyAdminSession(request);
  if (!session) {
    return jsonResponse(
      { ok: false, error: "Unauthorized access. Please login first." },
      { status: 401 },
    );
  }

  // 3. GET /api/admin/leads
  if (request.method === "GET" && url.pathname === "/api/admin/leads") {
    try {
      const { data: leads, error } = await supabase
        .from("leads")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Failed to fetch leads", error);
        return jsonResponse(
          { ok: false, error: "Failed to fetch leads from database" },
          { status: 500 },
        );
      }

      const offerIds = Array.from(
        new Set(
          (leads ?? [])
            .map((lead) => (lead as { offer_id?: string | null }).offer_id)
            .filter((id): id is string => typeof id === "string" && id.length > 0),
        ),
      );

      let offerMap = new Map<string, Record<string, unknown>>();
      if (offerIds.length > 0) {
        const { data: offersData, error: offersError } = await supabase
          .from("offers")
          .select("id, title, category, discount_type, discount_value, benefit_description")
          .in("id", offerIds);

        if (!offersError && offersData) {
          offerMap = new Map(
            offersData.map((offer) => [String((offer as { id: string }).id), offer]),
          );
        }
      }

      const enrichedLeads = (leads ?? []).map((lead) => {
        const offerId = (lead as { offer_id?: string | null }).offer_id ?? null;
        return {
          ...lead,
          offer_id: offerId,
          offer: offerId ? (offerMap.get(offerId) ?? null) : null,
        };
      });

      return jsonResponse({ ok: true, leads: enrichedLeads });
    } catch (error) {
      console.error("Error in leads endpoint", error);
      return jsonResponse(
        { ok: false, error: "An unexpected database error occurred" },
        { status: 500 },
      );
    }
  }

  // 4. POST /api/admin/leads/status
  if (request.method === "POST" && url.pathname === "/api/admin/leads/status") {
    try {
      const body = (await request.json().catch(() => ({}))) as { id?: string; status?: string };
      if (!body.id || !body.status) {
        return jsonResponse({ ok: false, error: "Missing lead ID or status" }, { status: 400 });
      }

      const { error } = await supabase
        .from("leads")
        .update({ status: body.status })
        .eq("id", body.id);

      if (error) {
        console.error("Failed to update status", error);
        return jsonResponse({ ok: false, error: "Failed to update lead status" }, { status: 500 });
      }

      return jsonResponse({ ok: true });
    } catch (error) {
      console.error("Error in update status endpoint", error);
      return jsonResponse(
        { ok: false, error: "An unexpected status update error occurred" },
        { status: 500 },
      );
    }
  }

  // 5. DELETE /api/admin/leads
  if (request.method === "DELETE" && url.pathname === "/api/admin/leads") {
    try {
      const body = (await request.json().catch(() => ({}))) as { id?: string };
      if (!body.id) {
        return jsonResponse({ ok: false, error: "Missing lead ID" }, { status: 400 });
      }

      const { error } = await supabase.from("leads").delete().eq("id", body.id);

      if (error) {
        console.error("Failed to delete lead", error);
        return jsonResponse({ ok: false, error: "Failed to delete lead" }, { status: 500 });
      }

      return jsonResponse({ ok: true });
    } catch (error) {
      console.error("Error in delete endpoint", error);
      return jsonResponse(
        { ok: false, error: "An unexpected deletion error occurred" },
        { status: 500 },
      );
    }
  }

  // 6. GET /api/admin/list-admins
  if (request.method === "GET" && url.pathname === "/api/admin/list-admins") {
    try {
      const { data: adminsList, error } = await supabase
        .from("admins")
        .select("id, email, created_at")
        .order("created_at", { ascending: true });

      if (error) {
        console.error("Failed to fetch admins", error);
        return jsonResponse({ ok: false, error: "Failed to fetch admins list" }, { status: 500 });
      }

      return jsonResponse({ ok: true, admins: adminsList, currentAdminEmail: session.email });
    } catch (error) {
      console.error("Error listing admins", error);
      return jsonResponse(
        { ok: false, error: "An unexpected database error occurred" },
        { status: 500 },
      );
    }
  }

  // 7. POST /api/admin/create-admin
  if (request.method === "POST" && url.pathname === "/api/admin/create-admin") {
    try {
      const body = (await request.json().catch(() => ({}))) as {
        email?: string;
        password?: string;
      };
      if (!body.email || !body.password) {
        return jsonResponse({ ok: false, error: "Missing email or password" }, { status: 400 });
      }

      const parsedEmail = emailSchema.safeParse(body.email);
      if (!parsedEmail.success) {
        return jsonResponse(
          { ok: false, error: parsedEmail.error.issues[0]?.message ?? "Invalid email format" },
          { status: 400 },
        );
      }

      const newEmail = parsedEmail.data.toLowerCase();
      const newPassword = body.password;

      if (newPassword.length < 6) {
        return jsonResponse(
          { ok: false, error: "Password must be at least 6 characters long" },
          { status: 400 },
        );
      }

      const hash = hashPassword(newPassword);

      const { error } = await supabase
        .from("admins")
        .insert({ email: newEmail, password_hash: hash });

      if (error) {
        if (error.code === "23505") {
          return jsonResponse(
            { ok: false, error: "Email is already registered as an admin" },
            { status: 400 },
          );
        }
        console.error("Failed to insert new admin", error);
        return jsonResponse(
          { ok: false, error: "Failed to save new admin credentials" },
          { status: 500 },
        );
      }

      return jsonResponse({ ok: true });
    } catch (error) {
      console.error("Error creating admin", error);
      return jsonResponse(
        { ok: false, error: "An unexpected admin creation error occurred" },
        { status: 500 },
      );
    }
  }

  // 8. DELETE /api/admin/delete-admin
  if (request.method === "DELETE" && url.pathname === "/api/admin/delete-admin") {
    try {
      const body = (await request.json().catch(() => ({}))) as {
        id?: string;
        email?: string;
      };
      const targetId = typeof body.id === "string" ? body.id.trim() : "";
      const targetEmail = typeof body.email === "string" ? body.email.toLowerCase().trim() : "";

      if (!targetId && !targetEmail) {
        return jsonResponse({ ok: false, error: "Missing admin ID or email" }, { status: 400 });
      }

      const { data: adminsList, error: fetchError } = await supabase
        .from("admins")
        .select("id, email");

      if (fetchError) {
        console.error("Failed to verify admins before deletion", fetchError);
        return jsonResponse(
          { ok: false, error: "Failed to verify administrator records" },
          { status: 500 },
        );
      }

      if (!adminsList || adminsList.length <= 1) {
        return jsonResponse(
          { ok: false, error: "Cannot remove the last remaining administrator" },
          { status: 400 },
        );
      }

      const targetAdmin = adminsList.find((admin) =>
        targetId ? admin.id === targetId : admin.email.toLowerCase() === targetEmail,
      );

      if (!targetAdmin) {
        return jsonResponse({ ok: false, error: "Administrator not found" }, { status: 404 });
      }

      if (targetAdmin.email.toLowerCase() === session.email.toLowerCase()) {
        return jsonResponse(
          { ok: false, error: "You cannot remove your own active admin account" },
          { status: 400 },
        );
      }

      const { error: deleteError } = await supabase
        .from("admins")
        .delete()
        .eq("id", targetAdmin.id);

      if (deleteError) {
        console.error("Failed to delete admin", deleteError);
        return jsonResponse(
          { ok: false, error: "Failed to remove administrator" },
          { status: 500 },
        );
      }

      return jsonResponse({ ok: true });
    } catch (error) {
      console.error("Error deleting admin", error);
      return jsonResponse(
        { ok: false, error: "An unexpected admin deletion error occurred" },
        { status: 500 },
      );
    }
  }

  // 9. POST /api/admin/gallery/upload
  if (request.method === "POST" && url.pathname === "/api/admin/gallery/upload") {
    try {
      const formData = await request.formData();
      const result = await uploadGalleryImageAdmin(request, formData);
      if (!result.ok) {
        return jsonResponse({ ok: false, error: result.error }, { status: result.status });
      }
      return jsonResponse(
        {
          ok: true,
          image: result.image,
          autoHiddenDueToLimit: result.autoHiddenDueToLimit,
        },
        { status: 201 },
      );
    } catch (error) {
      console.error("Gallery upload route error", error);
      return jsonResponse(
        { ok: false, error: "Failed to parse uploaded image form data" },
        { status: 400 },
      );
    }
  }

  // 10. POST /api/admin/gallery/replace
  if (request.method === "POST" && url.pathname === "/api/admin/gallery/replace") {
    try {
      const formData = await request.formData();
      const result = await replaceGalleryImageAdmin(request, formData);
      if (!result.ok) {
        return jsonResponse({ ok: false, error: result.error }, { status: result.status });
      }
      return jsonResponse({ ok: true, image: result.image }, { status: 200 });
    } catch (error) {
      console.error("Gallery replace route error", error);
      return jsonResponse(
        { ok: false, error: "Failed to parse replacement image form data" },
        { status: 400 },
      );
    }
  }

  return jsonResponse({ ok: false, error: "Not Found" }, { status: 404 });
});

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

export const startInstance = createStart(() => ({
  requestMiddleware: [adminMiddleware, contactMiddleware, errorMiddleware],
}));
