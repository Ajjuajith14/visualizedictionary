import { type NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function json(res: Record<string, any>, status = 200) {
  return NextResponse.json(res, { status });
}
function badRequest(error: string) {
  return json({ ok: false, error }, 400);
}
function serverError(error: string) {
  return json({ ok: false, error }, 500);
}
async function parseBody(req: NextRequest) {
  const ct = req.headers.get("content-type") || "";
  if (ct.includes("application/json")) return await req.json();
  if (ct.includes("multipart/form-data")) {
    const fd = await req.formData();
    return Object.fromEntries(fd.entries());
  }
  throw new Error("Unsupported Content-Type");
}

export async function POST(request: NextRequest) {
  try {
    const body = await parseBody(request);

    const rating = Number(body.rating);
    const message = String(body.message || "").trim();
    const name = body.name ? String(body.name).trim() : null;
    const email = body.email ? String(body.email).trim().toLowerCase() : null;
    const age = body.age != null ? Number(body.age) : null;
    const feedback_type = body.feedback_type ? String(body.feedback_type) : "general";

    if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
      return badRequest("Rating must be between 1 and 5");
    }
    if (!message) return badRequest("Message is required");

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!supabaseUrl || !supabaseServiceKey) {
      return serverError("Server configuration error");
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const userAgent = request.headers.get("user-agent") || null;

    const { data, error } = await supabase
      .from("user_feedback")
      .insert({
        name,
        email,
        age,
        feedback_type,
        message,
        rating,
        user_agent: userAgent,
        created_at: new Date().toISOString(),
      })
      .select("id")
      .single();

    if (error) return serverError("Database insert failed");

    return json({ ok: true, id: data.id }, 201);
  } catch {
    return serverError("Internal server error");
  }
}
