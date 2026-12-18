/* Carreira longa: 4 temporadas curtas seguidas, pra passar por renovação de contrato, janela,
   patrocínio, seleção, mudança de clube e virada de ano várias vezes. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("carreira-longa"); b.check("no início");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "1"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  let n = 0;
  for (let i = 0; i < 24 && !b.errors.length && b.ev("(CS||S)&&(CS||S).car?(CS||S).car.year:9") <= 4; i++) n += L.play(b, 10, { tourAll: i % 3 === 0 });
  const yr = b.ev("(CS||S)&&(CS||S).car?(CS||S).car.year:0");
  b.note = `${n} partidas, chegou no ano ${yr}`;
  if (yr < 4) b.fail("carreira longa", `parou no ano ${yr}`);
  return b;
};
