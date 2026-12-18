/* sketch 85: sorteio automático pega o melhor de cada pacote e fecha o time */
module.exports = Bot => {
  const b = new Bot("autodraft");
  b.tap("mode", d => d.v === "copa"); b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (b.scr() !== "draft") { b.fail("início", "sem sorteio: " + b.scr()); return b; }
  const best = b.ev(`Math.max(...S.offer.players.filter(p=>dests(S,p).some(d=>d[0]==="s")).map(p=>p.ovr))`);
  b.tap("autoP"); const got = b.ev(`S.slots.map(z=>z.p).filter(Boolean)[0].ovr`);
  if (got !== best) b.fail("melhor", `pegou ${got}, o melhor era ${best}`);
  b.tap("autoAll"); if (b.scr() === "draft") b.fail("completar", "não terminou o sorteio");
  if (b.ev("S.slots.some(z=>!z.p)")) b.fail("completar", "ficou titular vazio");
  b.note = "pegou o melhor do pacote e completou o time, tela final: " + b.scr();
  return b;
};
