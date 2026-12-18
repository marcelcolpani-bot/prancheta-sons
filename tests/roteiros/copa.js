/* Copa Mundial: monta a seleção e joga até ser eliminado ou campeão. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("copa"); b.check("no início");
  b.tap("mode", d => d.v === "copa");
  if (b.scr() !== "setup") b.tap("go", d => d.to === "setup");
  b.tap("form", d => d.v === "4-3-3"); b.tap("plan", d => d.v === "posse"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  const n = L.play(b, 8, { subUndo: true });
  b.note = `${n} partidas`;
  if (n < 3 || (!b.ended && n < 7)) b.fail("copa", `só jogou ${n} partidas e a Copa não terminou`);
  return b;
};
