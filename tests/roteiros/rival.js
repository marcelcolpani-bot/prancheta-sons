/* Sketch 60: técnico rival da Carreira muda 1 vez no fácil (intervalo), 2 na média (25' e intervalo) e 3 no difícil
   (30', 50' e 75', com pista do olheiro na parada antes); e o empurrão do acesso cai no caixa com 1 nível grátis. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("rival"); b.check("no início");
  const want = [[1, 1], [2, 1], [3, 3]], seen = [];
  for (const dif of [0, 1, 2]) {
    const c = new Bot("rival-" + dif); c.check("início");
    c.tap("mode", d => d.v === "carr"); c.tap("cDiv", d => d.v === "3"); c.tap("cClub"); c.tap("cTec"); c.tap("len", d => d.v === "curta"); c.tap("cDif", d => d.v === String(dif));
    c.tap("go", d => d.to === "setup"); c.tap("startDraft"); if (!L.draft(c)) { b.fail("rival", "draft"); return b; }
    c.ev("(()=>{const o=finish;finish=function(S,M){(globalThis.__C=globalThis.__C||[]).push([M.oppCh||0,M.log.filter(l=>/^Olheiro/.test(l.t)).length]);return o.apply(this,arguments)}})()");
    L.play(c, 2, {});
    const C = c.ev("globalThis.__C") || [];
    if (c.errors.length) b.fail("rival", "erro na dificuldade " + dif + ": " + c.errors[0].slice(0, 120));
    if (!C.length || C.some(x => x[0] !== want[dif][0] || x[1] !== want[dif][1])) b.fail("rival", `dificuldade ${dif}: esperava ${want[dif]}, veio ${JSON.stringify(C)}`);
    seen.push(JSON.stringify(C[0]));
  }
  // empurrão do acesso
  const a = new Bot("acesso"); a.check("início");
  a.tap("mode", d => d.v === "carr"); a.tap("cDiv", d => d.v === "3"); a.tap("cClub"); a.tap("cTec"); a.tap("len", d => d.v === "curta");
  a.tap("go", d => d.to === "setup"); a.tap("startDraft"); L.draft(a);
  a.ev("squad(S).forEach(p=>{for(const k of ATTR)p.a[k]=Math.min(99,p.a[k]+12);p.ovr=Math.round(ovrAt(p,p.pos[0]))})");
  let g = 0; while (a.scr() !== "cfim" && g++ < 80 && !a.errors.length) L.play(a, 1, {});
  if (!a.ev("S.car.end&&S.car.end.up")) b.note = "acesso não aconteceu nesta rodada do teste";
  else if (!(a.ev("S.car.end.acc") > 0) || !/Empurrão do acesso/.test(a.html())) b.fail("acesso", "bônus de acesso não entrou ou não apareceu");
  b.note = (b.note ? b.note + "; " : "") + "mudanças/pistas por dificuldade " + seen.join(" ");
  return b;
};
