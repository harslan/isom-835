// ISOM 835 · Front Row. Final presentations: phones give each team a verdict, a forecast, one word, what landed and a question.
// Students type the night's code (on the board). The professor's board uses the admin code.
// Stored: first name + last initial, and a random per-phone voter token. Presenters see their notes without names.
import postgres from "npm:postgres@3.4.4";

const sql = postgres(Deno.env.get("SUPABASE_DB_URL")!, { prepare: false, max: 3 });

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "content-type, authorization, apikey, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (d: unknown, status = 200) => new Response(JSON.stringify(d), { status, headers: { ...CORS, "Content-Type": "application/json" } });
class Oops extends Error { constructor(msg: string, public status = 400) { super(msg); } }
const clip = (s: unknown, n: number) => String(s ?? "").trim().replace(/\s+/g, " ").slice(0, n);
const code = (s: unknown) => clip(s, 16).toUpperCase().replace(/[^A-Z0-9]/g, "");

async function night(c: string) {
  const [d] = await sql`select night, label, code, open, current_team from front_row.nights where code = ${c}`;
  if (!d) throw new Oops("That code isn't right. It's on the screen.", 401);
  return d;
}
async function adminNight(a: string) {
  const [d] = await sql`select night, label, code, open, current_team from front_row.nights where admin = ${a} order by night desc limit 1`;
  if (!d) throw new Oops("That admin code isn't right.", 401);
  return d;
}
const teamList = (n: string) => sql`
  select t.id, t.name, t.members, t.pitch, count(x.id)::int as notes
  from front_row.teams t left join front_row.notes x on x.team_id = t.id
  where t.night = ${n} group by t.id order by t.created_at`;

async function handle(a: Record<string, any>) {
  switch (a.action) {
    case "join": {
      const d = await night(code(a.code));
      const teams = await teamList(d.night);
      return { label: d.label, open: d.open, current: d.current_team, teams };
    }
    case "register": {
      const d = await night(code(a.code));
      if (!d.open) throw new Oops("Front Row is closed for tonight.");
      const name = clip(a.name, 60), members = clip(a.members, 160), pitch = clip(a.pitch, 280);
      if (name.length < 2) throw new Oops("Give your team or project a short name.");
      if (pitch.length < 10) throw new Oops("Add your one-line prediction story.");
      const token = crypto.randomUUID();
      const [row] = await sql`insert into front_row.teams (night, name, members, pitch, token) values (${d.night}, ${name}, ${members}, ${pitch}, ${token})
        on conflict (night, name) do update set members = excluded.members, pitch = excluded.pitch returning id, token`;
      return { id: row.id, token: row.token };
    }
    case "note": {
      const d = await night(code(a.code));
      if (!d.open) throw new Oops("Front Row is closed for tonight.");
      const team_id = Number(a.team_id), voter = clip(a.voter, 60), voter_name = clip(a.voter_name, 40);
      if (!team_id || !voter) throw new Oops("Pick a team first.");
      const [t] = await sql`select id from front_row.teams where id = ${team_id} and night = ${d.night}`;
      if (!t) throw new Oops("That team isn't on tonight's list.");
      const verdict = String(a.verdict);
      if (!["yes", "maybe", "notyet"].includes(verdict)) throw new Oops("Pick a verdict: Yes, Maybe or Not yet.");
      const f = Math.round(Number(a.forecast));
      if (!(f >= 0 && f <= 100)) throw new Oops("Your forecast is a percent, 0 to 100.");
      const v = { verdict, forecast: f, word: clip(a.word, 24).replace(/\s.*/, ""), landed: clip(a.landed, 240), question: clip(a.question, 240), voter_name };
      await sql`insert into front_row.notes ${sql({ team_id, voter, ...v })}
        on conflict (team_id, voter) do update set verdict = excluded.verdict, forecast = excluded.forecast, word = excluded.word,
          landed = excluded.landed, question = excluded.question, voter_name = excluded.voter_name`;
      const [{ n }] = await sql`select count(*)::int as n from front_row.notes where voter = ${voter} and team_id in (select id from front_row.teams where night = ${d.night})`;
      return { ok: true, given: n };
    }
    case "mine": {
      const d = await night(code(a.code));
      const [t] = await sql`select id, name, members, pitch from front_row.teams where id = ${Number(a.team_id)} and token = ${clip(a.token, 60)} and night = ${d.night}`;
      if (!t) throw new Oops("That team page isn't yours.", 401);
      const notes = await sql`select verdict, forecast, word, landed, question from front_row.notes where team_id = ${t.id} order by created_at`;
      return { team: t, notes };
    }
    case "board": {
      const d = await adminNight(code(a.admin));
      const teams = await sql`
        select t.id, t.name, t.members, t.pitch, t.created_at, count(x.id)::int as n,
          count(*) filter (where x.verdict = 'yes')::int as yes, count(*) filter (where x.verdict = 'maybe')::int as maybe,
          count(*) filter (where x.verdict = 'notyet')::int as notyet,
          round(avg(x.forecast)::numeric, 1)::float as forecast,
          coalesce(json_agg(json_build_object('word', x.word, 'landed', x.landed, 'question', x.question, 'verdict', x.verdict) order by x.created_at) filter (where x.id is not null), '[]') as notes
        from front_row.teams t left join front_row.notes x on x.team_id = t.id
        where t.night = ${d.night} group by t.id order by t.created_at`;
      const forecasters = await sql`
        with team_yes as (
          select team_id, 100.0 * avg((verdict = 'yes')::int) as yes_pct from front_row.notes group by team_id)
        select x.voter, max(x.voter_name) as name, count(*)::int as teams,
          round(avg(abs(x.forecast - ty.yes_pct))::numeric, 1)::float as miss
        from front_row.notes x join team_yes ty on ty.team_id = x.team_id join front_row.teams t on t.id = x.team_id
        where t.night = ${d.night} group by x.voter order by miss asc, teams desc`;
      return { label: d.label, code: d.code, open: d.open, current: d.current_team, teams, forecasters };
    }
    case "current": {
      const d = await adminNight(code(a.admin));
      const id = a.team_id == null ? null : Number(a.team_id);
      await sql`update front_row.nights set current_team = ${id} where night = ${d.night}`;
      return { ok: true, current: id };
    }
    case "open": {
      const d = await adminNight(code(a.admin));
      await sql`update front_row.nights set open = ${!!a.open} where night = ${d.night}`;
      return { ok: true, open: !!a.open };
    }
    case "remove": {
      const d = await adminNight(code(a.admin));
      await sql`delete from front_row.teams where id = ${Number(a.team_id)} and night = ${d.night}`;
      return { ok: true };
    }
    default: throw new Oops("Unknown action.");
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  if (req.method !== "POST") return json({ error: "POST only" }, 405);
  try {
    const a = await req.json().catch(() => ({}));
    return json(await handle(a));
  } catch (e) {
    const status = e instanceof Oops ? e.status : 500;
    return json({ error: e instanceof Error ? e.message : String(e) }, status);
  }
});
