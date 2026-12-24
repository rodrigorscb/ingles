import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Chamada uma vez por dia pelo Vercel Cron (vercel.json). Faz uma consulta real
// ao banco do Supabase para o projeto gratuito não ser pausado por inatividade.
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return NextResponse.json({ ok: false, reason: "not-configured" });

  const started = Date.now();
  const headers = { apikey: key, Authorization: `Bearer ${key}` };
  const ping = async (path: string, init: RequestInit = {}) => {
    try {
      const response = await fetch(`${url}${path}`, {
        ...init,
        headers: { ...headers, ...(init.headers ?? {}) },
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      });
      return response.status;
    } catch {
      return 0;
    }
  };

  // Uma consulta negada (401) não conta como atividade para o Supabase. A função
  // public.keepalive() grava uma linha de heartbeat: é uma escrita real no Postgres.
  const [database, auth] = await Promise.all([
    ping("/rest/v1/rpc/keepalive", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" }),
    ping("/auth/v1/health"),
  ]);
  const ok = database === 200 && auth === 200;
  if (!ok) console.error("[keepalive] Supabase did not respond as expected:", { database, auth });

  return NextResponse.json({ ok, database, auth, ms: Date.now() - started }, { headers: { "Cache-Control": "no-store" } });
}
