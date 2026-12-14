// ISOM 835 · Front Row reactions. Phones tap 👏 🔥 💡 🤯 while a team presents; the board floats them up.
// Kept apart from the main front-row function so a problem here can't touch the notes.
import postgres from "npm:postgres@3.4.4";

const sql = postgres(Deno.env.get("SUPABASE_DB_URL")!, { prepare: false, max: 3 });
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type, authorization, apikey, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (d: unknown, status = 200) => new Response(JSON.stringify(d), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const clip = (s: unknown, n: number) => String(s ?? "").trim().slice(0, n);
const code = (s: unknown) => clip(s, 16).toUpperCase().replace(/[^A-Z0-9]/g, "");
const KINDS = ["clap", "fire", "idea", "wow"];

async function handle(a: Record<string, any>) {
  if (a.action === "react") {
    const [n] = await sql`select night, open, current_team from front_row.nights where code = ${code(a.code)}`;
    if (!n) return { error: "bad code" };
    const team_id = Number(a.team_id), voter = clip(a.voter, 60), kind = String(a.kind);
    if (!n.open || !voter || !KINDS.includes(kind) || team_id !== n.current_team) return { ok: false };
    // gentle rate limit: one tap every 0.6 s per phone, at most 80 per team
    const [r] = await sql`select
        (select count(*)::int from front_row.reactions where voter = ${voter} and created_at > now() - interval '600 milliseconds') as recent,
        (select count(*)::int from front_row.reactions where voter = ${voter} and team_id = ${team_id}) as total`;
    if (r.recent > 0 || r.total >= 80) return { ok: false };
    await sql`insert into front_row.reactions (team_id, voter, kind) values (${team_id}, ${voter}, ${kind})`;
    return { ok: true };
  }
  if (a.action === "stream") {
    const [n] = await sql`select night, current_team from front_row.nights where admin = ${code(a.admin)}`;
    if (!n) return { error: "bad admin" };
    const since = Number(a.since) || 0;
    const counts = await sql`select r.team_id, r.kind, count(*)::int as n from front_row.reactions r join front_row.teams t on t.id = r.team_id
      where t.night = ${n.night} group by r.team_id, r.kind`;
    const recent = n.current_team == null ? [] : await sql`select id::int, kind from front_row.reactions where team_id = ${n.current_team} and id > ${since} order by id desc limit 40`;
    const [{ last }] = await sql`select coalesce(max(id), 0)::int as last from front_row.reactions`;
    return { counts, recent: since ? recent : [], last };
  }
  return { error: "unknown action" };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  try { return json(await handle(await req.json().catch(() => ({})))); }
  catch (e) { return json({ error: e instanceof Error ? e.message : String(e) }, 500); }
});
