/* sketch 83: bandeira e rosto batem com o país da liga desde o sorteio, e ninguém repete rosto no mesmo elenco ou oferta. */
module.exports = Bot => {
  const all = new Bot("rostos");
  for (const k of ["MA", "QA", "BR", "TR", "EN"]) {
    const b = new Bot("rostos-" + k); b.tap("mode", d => d.v === "carr"); b.tap("cPais", d => d.v === k); b.tap("cDiv", d => d.v === "1");
    b.tap("cClub"); b.tap("cTec"); b.tap("go", d => d.to === "setup"); b.tap("startDraft");
    const nm = b.ev("ctOf(S.car).n");
    for (let r = 0; r < 12 && b.scr() === "draft"; r++) {
      b.check("sorteio");
      const o = JSON.parse(b.ev(`JSON.stringify(S.offer.players.map(p=>[pNat(p),faceNum(p)]))`));
      if (o.some(x => x[0] !== nm)) b.fail("bandeira " + k, "oferta com país errado: " + o.map(x => x[0]).join(","));
      const all2 = JSON.parse(b.ev(`JSON.stringify([...S.slots.map(z=>z.p),...S.bench,...S.offer.players].filter(Boolean).map(p=>faceNum(p)))`));
      if (new Set(all2).size !== all2.length) b.fail("rosto " + k, "rosto repetido no elenco ou na oferta");
      const p = b.ev(`(()=>{const p=S.offer.players.find(x=>dests(S,x).length);if(!p)return null;S.sel=p.id;place(dests(S,p)[0]);return 1})()`); if (!p) break;
    }
    all.errors.push(...b.errors); all.clicks += b.clicks;
  }
  all.note = "Marrocos, Catar, Brasil, Turquia e Inglaterra: bandeira certa e rostos sem repetir no sorteio";
  return all;
};
