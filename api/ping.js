// Rotina diária (Vercel Cron): mantém o Supabase da Kizukai acordado.
const URL_SB = "https://zslcawzirhareaegfdgm.supabase.co";
const KEY = "sb_publishable_0O-PHzoQbFBJ1keo6bHPzg_ezF2GKAx";
module.exports = async (req, res) => {
  try {
    const r = await fetch(URL_SB + "/rest/v1/rpc/kz_ping", { method: "POST", headers: { apikey: KEY, "Content-Type": "application/json" }, body: "{}" });
    const t = await r.text();
    res.status(r.ok ? 200 : 502).json({ ok: r.ok, supabase: t.slice(0, 80) });
  } catch (e) { res.status(500).json({ ok: false, erro: String(e) }); }
};
