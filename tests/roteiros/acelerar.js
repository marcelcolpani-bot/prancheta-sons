/* sketch 84 virou: correção de 03/12 (auditoria da economia) tirou os aceleradores da loja. Moeda agora é só pra visual. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("acelerar");
  b.tap("mode", d => d.v === "carr"); b.tap("cPais", d => d.v === "BR"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec"); b.tap("go", d => d.to === "setup"); b.tap("startDraft"); L.draft(b);
  b.ev(`ljAdd(2000,"teste")`);
  const c0 = b.ev("S.car.cash");
  if (!/saíram da loja/.test(b.ev(`aceBuy("ace-aporte")`))) b.fail("aporte", "acelerador ainda vende");
  if (b.ev("S.car.cash") !== c0) b.fail("aporte", "mexeu no caixa");
  b.note = "aceleradores fora da loja (moeda só pra visual)";
  return b;
};
