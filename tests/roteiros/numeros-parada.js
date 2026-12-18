/* sketch 126: aba de números em toda parada (25', intervalo, 75'), com os números da súmula até o minuto. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("numeros-parada"); const seen = [];
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec"); b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b; L.step(b);
  b.ev("TC=false;typeof TU2!=='undefined'&&(TU2=false)");
  for (let g = 0; g < 60 && b.scr() !== "match"; g++) { if (b.scr() === "pre") { b.tap("kick"); continue } if (!L.step(b)) break }
  for (let g = 0; g < 400 && b.scr() === "match"; g++) {
    b.flush();
    const pz = b.ev("M&&!fx&&M.paused");
    if (pz) {
      if (!b.has("tab", d => d.v === "est")) b.fail("aba", "sem a aba Números na parada " + pz);
      b.click({ act: "tab", v: "est" });
      const h = b.html();
      if (!/Números até os \d+’/.test(h) || !/Posse de bola/.test(h) || !/Finalizações/.test(h) || !/Gol esperado/.test(h)) b.fail("números", "card incompleto na parada " + pz);
      if (/NaN|undefined/.test(h.slice(h.indexOf("pzSt"), h.indexOf("pzSt") + 4000))) b.fail("números", "NaN/undefined na parada " + pz);
      seen.push(pz + "@" + b.ev("M.min"));
      b.click({ act: "tab", v: "aux" }); b.tap("resume");
    }
  }
  if (!seen.some(x => /^p1/.test(x)) || !seen.some(x => /^ht/.test(x)) || !seen.some(x => /^p2/.test(x))) b.fail("paradas", "não passou pelas três: " + seen.join(", "));
  b.note = "paradas com números: " + seen.join(", ");
  return b;
};
