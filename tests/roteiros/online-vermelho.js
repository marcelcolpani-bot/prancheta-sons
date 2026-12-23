/* 23/dez: no online, caixa no vermelho trava contratação e nunca tira o clube; na Carreira a quebra continua. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("online-vermelho"), ok = (c, m) => { if (!c) b.fail("vermelho", m); };
  b.tap("olcNew");
  b.ev(`(()=>{const z=olZ();z.n="Unidos do Teste FC";z.a="o Leão";z.e="Estádio do Teste";z.c=["#C8382B","#F2EFE4"]})()`);
  b.tap("olSet", d => d.k === "f" && d.v === "3"); b.tap("olGo"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  for (let i = 0; i < 6 && b.scr() !== "hub"; i++) { const x = b.btns()[0]; if (!x) break; b.click(x.ds); }
  if (b.has("spon")) b.tap("spon");
  ok(b.ev("isOwner(S.car)"), "não começou dono");
  // negociação, livre, empréstimo e o fechamento de um negócio já aceito
  b.ev("S.car.cash=-5");
  for (const q of ["ngStart(S,'free',1)", "ngStart(S,'br',1)", "ngFecha(S,1)", "lnStart(S,'br',1)", "carBuy(S,'br',1)"]) ok(/vermelho/.test(String(b.ev(q))), "não travou: " + q);
  ok(/Contratação travada/.test(b.ev("(()=>{htab='merc';return V.hub()})()")), "Mercado sem o aviso");
  b.ev("S.car.cash=5"); ok(!/vermelho/.test(String(b.ev("ngStart(S,'free',-1)"))), "travou no azul");
  ok(!/Contratação travada/.test(b.ev("(()=>{htab='merc';return V.hub()})()")), "aviso no azul");
  // três fins de temporada seguidos no vermelho: continua dono
  const O = "{pos:9,goal:5,owner:true,nd:S.car.div,natN:null}";
  for (let i = 0; i < 3; i++) { const r = b.ev(`(()=>{S.car.cash=-9;const r=carPayEnd(S,${O});return JSON.stringify([r.broke,isOwner(S.car),S.car.cash])})()`); ok(r === "[false,true,-9]", "perdeu o clube no online: " + r); }
  // a mesma conta fora do online quebra
  const c = b.ev(`(()=>{const X=JSON.parse(JSON.stringify(S));delete X.car.ol;X.car.cash=-9;X.car.own.warn=1;X.car.hist=[{y:1,club:X.car.me}];return carPayEnd(X,${O}).broke})()`); ok(c === true, "a Carreira deixou de quebrar");
  // quem já tinha perdido recebe de volta
  b.ev("(()=>{const h=S.car.hist=S.car.hist||[];h.push({y:1,club:S.car.me,pos:9,d:3,broke:true});S.car.own=null;olCatchUp(S)})()"); ok(b.ev("isOwner(S.car)"), "não devolveu o clube");
  b.note = "trava em 5 portas, 3 temporadas no vermelho, Carreira igual, clube devolvido";
  return b;
};
