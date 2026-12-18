/* Seleção (sketch 112): técnico da Seleção joga as datas de seleção; quem não é técnico passa reto. Prata com fase de grupos. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("selecao2"); b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "1"); b.tap("cClub"); b.tap("cTec");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b;
  // Prata com grupos
  b.ev("S.car.praNext=true;S.car.contNext=false;carCal(S);save()");
  const pk = b.ev("JSON.stringify(S.season.ko.pra?[S.season.ko.pra.grp.teams.length,S.season.ko.pra.og.map(g=>g.length)]:null)");
  if (pk !== "[4,[4,4,4]]") b.fail("prata", "grupos errados: " + pk);
  // quem não é técnico: datas passam reto
  b.ev("S.car.nat={on:false,hist:[]}");
  let g = 0; while (g++ < 60 && !b.errors.length && !(b.ev("(S.car.fifaLog||[]).length") > 0)) L.play(b, 1, {});
  if (!(b.ev("(S.car.fifaLog||[]).length") > 0)) b.fail("data de seleção", "não passou nenhuma data sem ser técnico");
  if (b.ev("!!S.car.fifaN")) b.fail("data de seleção", "mostrou card sem ser técnico");
  // vira técnico: a próxima data trava e é jogada
  b.ev("S.car.nat={on:true,hist:[]}");
  g = 0; while (g++ < 80 && !b.errors.length && !(b.scr() === "hub" && b.ev("(S.season.cal[S.season.step]||{}).type") === "fifa")) { if (!L.step(b)) break; }
  if (b.ev("(S.season.cal[S.season.step]||{}).type") !== "fifa") { b.fail("técnico", "não parou na data de seleção"); return b; }
  b.tap("htab", d => d.v === "jogo");
  if (!b.has("fdGo")) { b.fail("técnico", "sem botão de jogar a data"); return b; }
  const q0 = b.ev("qualOf(S.car).j+((S.car.natLS||{}).j||0)");
  b.tap("fdGo"); if (b.scr() !== "nat") b.fail("técnico", "não abriu a seleção: " + b.scr());
  g = 0; while (g++ < 300 && !b.errors.length && b.scr() !== "hub") { if (!L.step(b)) break; }
  if (b.scr() !== "hub") b.fail("técnico", "não voltou pro clube: " + b.scr());
  const q1 = b.ev("qualOf(S.car).j+((S.car.natLS||{}).j||0)");
  if (q1 !== q0 + 2 || !b.ev("S.car.fifaN&&S.car.fifaN.coach")) b.fail("técnico", "os 2 jogos não contaram: " + q0 + "→" + q1);
  if (b.ev("(S.season.cal[S.season.step]||{}).type") === "fifa") b.fail("técnico", "data não saiu do calendário");
  L.play(b, 4, {});
  const pd = b.ev("JSON.stringify(S.season.ko.pra&&S.season.ko.pra.grp?Object.values(S.season.ko.pra.grp.tb).map(x=>x.pts):null)");
  b.note = `prata ${pk}, datas sem técnico passaram reto, técnico jogou 2 jogos (${q0}→${q1}), pontos no grupo da Prata ${pd}`;
  return b;
};
