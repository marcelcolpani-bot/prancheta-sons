/* Temporada curta: joga a liga e a copa até o fim. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("temporada"); b.check("no início");
  b.tap("mode", d => d.v === "temp"); b.tap("len", d => d.v === "curta");
  if (b.scr() !== "setup") b.tap("go", d => d.to === "setup");
  b.tap("plan", d => d.v === "retranca"); b.tap("fine"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  const n = L.play(b, 40, {});
  b.note = `${n} partidas`;
  if (!b.ended) b.fail("temporada", "a temporada não chegou ao fim"); if (n < 12) b.fail("temporada", `só jogou ${n} partidas`);
  return b;
};
