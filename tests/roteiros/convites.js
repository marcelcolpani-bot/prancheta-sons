/* Convites naturais (sketch 164): clubes maiores, do mesmo porte e menores; em qualquer rodada. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("convites"); b.check("no início");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "2"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  const dist = b.ev("(()=>{const c=S.car,o={up:0,eq:0,down:0};for(let i=0;i<600;i++){const x=pickNat164(c,1);o[cmp164(c,x)]++}return o})()");
  if (!dist.up || !dist.eq || !dist.down) b.fail("mistura", "faltou porte: " + JSON.stringify(dist));
  const dist2 = b.ev("(()=>{const c=S.car,o={up:0,eq:0,down:0};for(let i=0;i<600;i++){const x=pickNat164(c,3.5);o[cmp164(c,x)]++}return o})()");
  if (dist2.up <= dist.up) b.fail("indo bem", "ir bem não puxou clube maior: " + JSON.stringify(dist2));
  b.ev("S.car.rep=6;S.car.goal=16;squad(S).forEach(p=>{for(const k in p.a)p.a[k]=Math.min(99,p.a[k]+7);p.ovr=rd(ovrAt(p,p.pos[0]))})"); /* 356: o robô não roda o elenco; time mais forte garante o "ano indo bem" que o roteiro precisa */
  let g = 0, viu = 0, rounds = new Set();
  while (b.scr() !== "cfim" && g++ < 60 && !b.errors.length) { L.play(b, 1, {}); const o = b.ev("S.car.midOff&&S.car.midOff.nat?lgPlayed(S.season):0"); if (o) { viu++; rounds.add(o); if (!/cmp164/.test(b.html()) && b.scr() === "hub") b.fail("cartão", "convite sem porte"); b.ev("S.car.midOff=null"); } }
  if (!viu) b.fail("rodadas", "nenhum convite no ano indo bem");
  b.note && b.note(`convites no ano: ${viu} nas rodadas ${[...rounds].join(",")}; mistura ${JSON.stringify(dist)} / ${JSON.stringify(dist2)}`);
  console.log("convites:", viu, [...rounds], dist, dist2);
  return b;
};
