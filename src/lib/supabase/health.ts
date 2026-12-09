// Verifica se o serviço de contas (Supabase Auth) está respondendo.
// Usado para não exigir conta quando o serviço está fora do ar (ex.: projeto pausado):
// nesse caso o aluno pratica com progresso local em vez de cair num cadastro quebrado.
// O resultado fica em cache por instância para não atrasar as páginas.

let cache: { ok: boolean; at: number } | null = null;
const OK_TTL = 5 * 60_000;
const FAIL_TTL = 60_000;

export async function accountsServiceUp(): Promise<boolean> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return false;

  const now = Date.now();
  if (cache && now - cache.at < (cache.ok ? OK_TTL : FAIL_TTL)) return cache.ok;

  let ok = false;
  try {
    const response = await fetch(`${url}/auth/v1/health`, { headers: { apikey: key }, cache: "no-store", signal: AbortSignal.timeout(1500) });
    ok = response.ok;
  } catch {
    ok = false;
  }
  if (!ok) console.error("[auth] Accounts service is not responding; lessons fall back to local progress.");
  cache = { ok, at: now };
  return ok;
}
