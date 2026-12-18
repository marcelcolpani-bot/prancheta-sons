/* Save antigo: um save sem os campos do sketch 38 (bolso, extrato pessoal, caixa de partida, dono)
   tem que abrir, mostrar o bolso zerado, pagar salário e chegar no fim do ano sem erro. */
const L = require("../lib");
module.exports = Bot => {
  const a = new Bot("antigo-antes"); a.check("no início");
  a.tap("mode", d => d.v === "carr"); a.tap("cDiv", d => d.v === "2"); a.tap("cClub"); a.tap("cTec"); a.tap("len", d => d.v === "curta");
  a.tap("go", d => d.to === "setup"); a.tap("startDraft");
  if (!L.draft(a)) return a;
  L.play(a, 2, {});
  const b = new Bot("save-antigo"); b.errors.push(...a.errors);
  for (const k of Object.keys(a.B.store)) {
    let v = a.B.store[k];
    try { const d = JSON.parse(v); if (d && d.S && d.S.car) { for (const f of ["wal", "pfin", "cash0", "own", "pais", "ext", "wnews", "grp"]) delete d.S.car[f]; v = JSON.stringify(d); } } catch (e) {}
    b.B.store[k] = v;
  }
  b.check("ao reabrir");
  if (!b.tap("resumeSave", d => d.v === "carr") && !b.tap("resumeSave")) { b.fail("save antigo", "botão Continuar não apareceu"); return b; }
  if (b.ev("S.car.wal") !== 0) b.fail("save antigo", "bolso devia começar em zero, veio " + b.ev("S.car.wal"));
  b.tap("htab", d => d.v === "car");
  if (!/Seu bolso/.test(b.html())) b.fail("save antigo", "aba Clube sem o cartão do bolso");
  b.tap("htab", d => d.v === "jogo");
  let g = 0; while (b.scr() !== "cfim" && g++ < 60 && !b.errors.length) L.play(b, 1, {});
  if (b.scr() === "cfim" && !/Seu bolso/.test(b.html())) b.fail("save antigo", "fim do ano sem o cartão do bolso");
  if (!(b.ev("S.car.wal") > 0)) b.fail("save antigo", "não recebeu salário depois de reabrir");
  const n = L.play(b, 2, {});
  b.clicks += a.clicks; a.seen.forEach(s => b.seen.add(s));
  b.note = `abriu sem os campos novos, fechou o ano com ${b.ev("money(S.car.wal)")} no bolso e jogou mais ${n}`;
  return b;
};
