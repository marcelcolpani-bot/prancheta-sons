/* sketch 181: coletiva nova confere o que você afirma; mentira derruba a credibilidade e traz réplica com o número. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("imprensa"); b.check("no início");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "2"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  let n = L.play(b, 1, {});
  // derrota por 1 jogando mal; o técnico diz que jogou bem (mentira)
  b.ev("S.car.prN=9;M.gf=0;M.ga=1;M.goals=[{min:30,us:false,name:'X',how:'jogada'}];M.pens=null;M.xgf=0.3;M.xga=2.5;M.stats.bigU=0;M.stats.bigT=5;M.stats.mid=3;M.pol=null;M.stats.rU=0;M.gone=[];M.cv=cvNew(S,M,{q1:'o_der',all:1});stab='res';go('sumula')");
  if (!b.has("cvA", d => d.m === "contestar")) { b.fail("imprensa", "resposta de contestar não apareceu"); return b; }
  const c0 = b.ev("prCred(S).cred");
  const k = b.btns().find(x => x.ds.act === "cvA" && x.ds.m === "contestar").ds.v;
  b.click({ act: "cvA", v: k, m: "contestar" });
  const c1 = b.ev("prCred(S).cred");
  if (!(c1 < c0)) b.fail("imprensa", "mentir que jogou bem não derrubou a credibilidade: " + c0 + " -> " + c1);
  if (b.ev("M.cv.qs[1]&&M.cv.qs[1].id") !== "rep") b.fail("imprensa", "o jornalista não rebateu a mentira");
  if (!/chance/.test(b.ev("M.cv.qs[1]&&M.cv.qs[1].rep||''"))) b.fail("imprensa", "a réplica não trouxe o número");
  const kr = b.btns().find(x => x.ds.act === "cvA" && x.ds.m === "recuar");
  if (kr) { b.click({ act: "cvA", v: kr.ds.v, m: "recuar" }); if (!(b.ev("prCred(S).cred") > c1)) b.fail("imprensa", "reconhecer o erro não recuperou credibilidade"); }
  // verdade: jogou bem e perdeu
  b.ev("M.xgf=2.6;M.xga=0.9;M.stats.bigU=5;M.stats.bigT=1;M.stats.mid=12;M.cv=cvNew(S,M,{q1:'o_der',all:1});render()");
  const c2 = b.ev("prCred(S).cred");
  const k2 = b.btns().find(x => x.ds.act === "cvA" && x.ds.m === "contestar");
  if (k2) b.click({ act: "cvA", v: k2.ds.v, m: "contestar" });
  if (b.ev("prCred(S).cred") < c2) b.fail("imprensa", "falar a verdade derrubou a credibilidade");
  if (b.ev("M.cv.qs[1]&&M.cv.qs[1].id") === "rep") b.fail("imprensa", "verdade não deveria gerar réplica");
  const say = b.ev("M.cv.log[0].a");
  // variação: 3 coletivas seguidas da mesma situação não repetem a pergunta
  const qs = b.ev("(()=>{const out=[];for(let i=0;i<3;i++){const C=cvNew(S,M,{q1:'o_der'});out.push(cvQText(S,M,C.qs[0]))}return out})()");
  const dup = qs.length - new Set(qs).size;
  if (dup > 0) b.fail("imprensa", dup + " perguntas repetidas em 3 coletivas iguais");
  n += L.play(b, 2, {});
  b.note = "mentira " + c0 + "→" + c1 + " com réplica; verdade sem réplica; exemplo: " + say.slice(0, 90) + "...; jogou mais " + n;
  return b;
};
