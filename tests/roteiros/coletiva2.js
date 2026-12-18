/* sketch 181: coletiva nova (sala de imprensa): 3 perguntas, respostas inteiras, efeito em cada resposta e manchete no fim. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("coletiva2"); b.check("no início");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "2"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  for (let k = 0; k < 4; k++) { L.play(b, 1, {}); b.ev("S.car.prN=9;M.cv=undefined;stab='res';go('sumula')"); if (b.has("cvA")) break; }
  if (!b.has("cvA")) { b.fail("coletiva", "não apareceu"); return b; }
  const h = b.html();
  try { require("fs").writeFileSync("/tmp/col.html", h) } catch (e) {}
  if (!/Sala de imprensa/.test(h)) b.fail("visual", "card da sala de imprensa não apareceu");
  if (/\{[a-zA-Z_:|]+\}/.test(h)) b.fail("texto", "marcador sem trocar no texto: " + (h.match(/\{[a-zA-Z_:|]+\}/) || [""])[0]);
  const nb = b.btns().filter(x => x.ds.act === "cvA").length;
  if (nb < 2) b.fail("respostas", "só " + nb + " respostas");
  let n = 0; while (b.has("cvA") && n < 9) { b.click({ act: "cvA", v: "0" }); n++; }
  if (!b.ev("M.cv.done")) b.fail("fim", "a coletiva não terminou depois de " + n + " respostas");
  if (n > 3 || n < 1) b.fail("tamanho", n + " perguntas (esperado 1 a 3)");
  const hl = b.ev("M.cv.hl||''");
  if (!hl || /\{/.test(hl)) b.fail("manchete", "sem manchete ou com marcador: " + hl);
  b.note = `${n} perguntas; manchete: ${hl}; 1ª: ${b.ev("M.cv.log[0].q")} / ${b.ev("M.cv.log[0].a")}`.slice(0, 300);
  return b;
};
