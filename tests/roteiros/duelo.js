/* sketch 68: duelo por código. Time sorteado e time da Carreira viram código, jogo contra amigo de teste e contra
   um código colado, resultado colado de volta, mandar pros amigos de teste, código mexido recusado, Carreira intacta. */
const L = require("../lib");
let decViu = 0;
function playTo(b, until) { for (let g = 0; g < 400 && b.scr() !== until && !b.errors.length; g++) { if (b.scr() === "match" && b.ev("M.paused") && /v2Dec/.test(b.html())) decViu++; if (!L.step(b)) break; } return b.scr() === until; }
module.exports = async Bot => {
  const b = new Bot("duelo"); b.check("no início");
  if (!/Duelo com amigos/.test(b.html())) b.fail("tela inicial", "sem o botão do duelo");
  b.tap("dlOpen"); if (b.scr() !== "duel") { b.fail("abrir", "não abriu o duelo"); return b; }
  b.click({ act: "dlNome", v: "Marcel" });
  // time sorteado
  b.tap("dlSort"); b.tap("form", d => d.v === "4-4-2"); b.tap("plan", d => d.v === "contra"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  if (b.scr() !== "duel") { b.fail("sorteio", "não voltou pro duelo, tela " + b.scr()); return b; }
  const me = b.ev("dlLoad().me"); if (!/^PR1-/.test(me || "")) b.fail("código do time", "não gerou");
  const me1 = b.ev("dlMe().o"); if (me1.f !== "4-4-2" || me1.p.length < 18) b.fail("código do time", `formação ${me1.f}, ${me1.p.length} jogadores`);
  b.click({ act: "dlCopy", v: "dlMy" });
  // contra amigo de teste
  b.click({ act: "dlBot", i: "1" }); b.tap("dlPlay");
  if (b.scr() !== "pre") { b.fail("jogar", "não foi pra preparação"); return b; }
  const plan0 = b.ev("M.opp.plan"); if (plan0 !== "equil") b.fail("plano do dono", "o bot Juca joga no Equilibrado, veio " + plan0); L.tourScreen(b);
  if (!playTo(b, "sumula")) { b.fail("partida", "não chegou na súmula, tela " + b.scr()); return b; }
  if (!b.has("dlEnd")) b.fail("súmula", "sem o botão Fechar o duelo");
  if (!decViu) b.fail("parada", "o cartão de decisão do auxiliar não apareceu nas paradas do duelo");
  b.tap("dlEnd"); if (b.scr() !== "duel") b.fail("fim", "não voltou pro duelo");
  let h = b.ev("dlLoad().hist"); if (h.length !== 1 || h[0].lado !== "jogou") b.fail("histórico", JSON.stringify(h));
  // código colado (com texto em volta) e resultado de volta
  const other = b.ev(`teamCode(botTeam(NBOTS[3]))`);
  b.click({ act: "dlRead", v: "olha meu time: " + other + " valeu" });
  if (!b.ev("dl.opp")) b.fail("ler código", b.ev("dl.msg"));
  b.click({ act: "dlRead", v: other.slice(0, -2) + "zz" }); if (b.ev("dl.opp") || !/não confere/.test(b.ev("dl.msg"))) b.fail("código mexido", "foi aceito: " + b.ev("dl.msg"));
  b.click({ act: "dlRead", v: me }); b.tap("dlPlay"); playTo(b, "sumula"); b.tap("dlEnd");
  const rc = b.ev("dl.res"); if (!/^PRR-/.test(rc || "")) b.fail("resultado", "sem código de resultado");
  b.click({ act: "dlRes", v: rc }); h = b.ev("dlLoad().hist");
  if (!h.some(e => e.lado === "recebido")) b.fail("colar resultado", b.ev("dl.msg"));
  b.click({ act: "dlRes", v: rc }); if (!/já estava/.test(b.ev("dl.msg"))) b.fail("resultado repetido", b.ev("dl.msg"));
  // mandar pros amigos de teste (assíncrono)
  b.tap("dlPub"); await new Promise(r => setTimeout(r, 30)); b.check("depois de mandar");
  h = b.ev("dlLoad().hist"); const bots = h.filter(e => e.bot && e.lado === "recebido").length;
  if (bots !== 4) b.fail("amigos de teste", `${bots} resultados, esperava 4 (${b.ev("dl.msg")})`);
  // Carreira: time da Carreira no duelo, sem mexer nela
  b.tap("dlBack");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec"); b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b; L.step(b);
  if (b.scr() !== "hub") { b.fail("carreira", "não chegou na central, tela " + b.scr()); return b; }
  b.tap("htab", d => d.v === "elenco");
  const st0 = b.ev("JSON.stringify({p:S.car.played||0,c:S.car.cash,ids:squad(S).map(p=>p.id+':'+p.ovr)})");
  if (!b.tap("dlCarNow")) { b.fail("aba Time", "sem o botão de desafiar"); return b; }
  const mc = b.ev("dlMe().o"); if (mc.src !== "carr" || mc.n !== b.ev("CSdl.car.me")) b.fail("time da Carreira", JSON.stringify([mc.src, mc.n]));
  b.click({ act: "dlBot", i: "0" }); b.tap("dlPlay"); playTo(b, "sumula"); b.tap("dlEnd");
  b.tap("dlBack"); if (b.scr() === "ad") { b.flush(); b.tap("adSkip"); } if (b.scr() !== "hub" || !b.ev("S.car")) b.fail("voltar", "não voltou pra Carreira");
  const st1 = b.ev("JSON.stringify({p:S.car.played||0,c:S.car.cash,ids:squad(S).map(p=>p.id+':'+p.ovr)})");
  if (st0 !== st1) b.fail("Carreira intacta", "o duelo mexeu na Carreira");
  L.play(b, 2);
  const T = b.ev("dlTab(dlLoad())");
  b.note = `${T.length} adversários, ${b.ev("dlLoad().hist.length")} confrontos; código do time com ${me.length} caracteres; plano do bot ${plan0}; Carreira intacta e jogou mais 2`;
  return b;
};
