/* Save: joga 2 partidas na Carreira, fecha o jogo, abre de novo e continua de onde parou. */
const L = require("../lib");
module.exports = Bot => {
  const a = new Bot("save-antes"); a.check("no início");
  a.tap("mode", d => d.v === "carr"); a.tap("cDiv", d => d.v === "2"); a.tap("cClub"); a.tap("cTec"); a.tap("len", d => d.v === "curta");
  a.tap("go", d => d.to === "setup"); a.tap("startDraft");
  if (!L.draft(a)) return a;
  L.play(a, 2, {});
  const played = a.ev("S.car.played"), club = a.ev("S.car.me"), cash = a.ev("S.car.cash");
  const b = new Bot("save-depois"); Object.assign(b.B.store, a.B.store); b.errors.push(...a.errors);
  b.check("ao reabrir");
  if (!b.tap("resumeSave", d => d.v === "carr") && !b.tap("resumeSave")) { b.fail("save", "botão Continuar não apareceu ao reabrir. Botões: " + L.acts(b).join(" ")); return b; }
  const p2 = b.ev("S&&S.car?S.car.played:-1"), c2 = b.ev("S&&S.car?S.car.me:''"), cash2 = b.ev("S&&S.car?S.car.cash:-1");
  if (p2 !== played || c2 !== club || cash2 !== cash) b.fail("save", `voltou diferente: partidas ${played} -> ${p2}, clube ${club} -> ${c2}, caixa ${cash} -> ${cash2}`);
  const n = L.play(b, 2, {});
  b.clicks += a.clicks; a.seen.forEach(s => b.seen.add(s));
  b.note = `reabriu com ${p2} partidas no clube ${c2} e jogou mais ${n}`;
  if (n < 2) b.fail("save", "não conseguiu continuar jogando depois de reabrir");
  return b;
};
