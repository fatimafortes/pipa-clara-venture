import { createClient } from "@supabase/supabase-js";
import { TABLES } from "@/lib/supabase/names";

// Week 16 fix F2: Supabase's free plan pauses a project after 7 days of low activity, and a
// group orders a pipa about every 15 days. Vercel's cron calls this once a day (vercel.json).
// It makes one anonymous read: RLS returns no rows, so it touches the database without
// reading anyone's data. Only Vercel's cron (Authorization: Bearer CRON_SECRET) may call it.
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("No autorizado", { status: 401 });
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    { auth: { persistSession: false } },
  );
  const { error } = await supabase.from(TABLES.cisterns).select("id", { head: true, count: "exact" });
  if (error) {
    console.error("[keepalive] failed:", error.code, error.message);
    return Response.json({ ok: false }, { status: 500 });
  }
  console.info("[keepalive] ok", new Date().toISOString());
  return Response.json({ ok: true });
}
