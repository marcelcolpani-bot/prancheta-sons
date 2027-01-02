/* Mundo vivo (sketch 109): campeões de tudo ano a ano, futuros craques, 94+ raro e vida do técnico. */
const L = require("../lib");
const toEnd = b => { let g = 0; while (b.scr() !== "cfim" && g++ < 240 && !b.errors.length && !b.ended) L.play(b, 1, {}); return b.scr() === "cfim"; };
module.exports = Bot => {
  const b = new Bot("mundo"); b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b;
  const el0 = b.ev("allPl(S).filter(x=>x.p.ovr>93&&!x.p.leg).length");
  if (el0 > 14) b.fail("94+", "começo com " + el0 + " jogadores acima de 93");
  b.ev("S.car.wal=5;save()");
  b.click({ act: "invPut", v: "q" }); if (!(b.ev("S.car.inv") > 1)) b.fail("vida", "investimento não entrou");
  b.click({ act: "vidaBuy", v: "car" }); if (!b.ev("!!(S.car.vida&&S.car.vida.car)")) b.fail("vida", "compra não entrou");
  b.ev("S.car.goal=16");
  if (!toEnd(b)) { b.fail("ano", "não chegou no fim do ano"); return b; }
  const C = b.ev("JSON.stringify(S.car.champs[S.car.year])"), c = JSON.parse(C);
  if (!c || Object.keys(c.liga).length < 10 || !c.liga[b.ev("S.car.pais||'BR'")][0] || !c.el.EU || !c.el.SA || !c.mund || !c.nat || !c.nat.c) b.fail("campeões", C && C.slice(0, 300));
  const F = b.ev("(S.car.fut[S.car.year]||[]).length"); if (F !== 20) b.fail("futuros craques", "lista com " + F);
  if (!(b.ev("S.car.invG") > 0)) b.fail("vida", "investimento não rendeu na virada");
  L.step(b); L.play(b, 1, {});
  const el1 = b.ev("allPl(S).filter(x=>x.p.ovr>93&&!x.p.leg).length"); if (el1 > 14) b.fail("94+", "ano 2 com " + el1 + " acima de 93");
  b.tap("htab", d => d.v === "tab"); b.tap("htab", d => d.v === "champ");
  if (!/Futuros craques/.test(b.html()) || !/Mundial Interclubes/.test(b.html())) b.fail("tela", "Campeões sem os blocos");
  b.note = `campeões de ${Object.keys(c.liga).length} países no ano 1, 20 futuros craques, ${el0}→${el1} jogadores acima de 93, investimento rendeu`;
  return b;
};
