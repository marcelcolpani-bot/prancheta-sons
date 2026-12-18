/* sketch 131: lesão, moral, verba, contraproposta na venda. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("monetiza"); const n = [];
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec"); b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b; L.step(b);
  b.ev("TC=false;typeof TU2!=='undefined'&&(TU2=false);rwAd=(k,g)=>g()");
  // lesão
  b.ev("(()=>{const p=squad(S)[3];p.unav=3;p.why='lesão';p.hurt=true;window.__lp=p.id})()");
  if (!/Departamento médico/.test(b.ev("fichaH(squad(S).find(p=>p.id===window.__lp))"))) b.fail("lesão", "sem opção na ficha");
  b.click({ act: "lesAd", id: String(b.ev("window.__lp")) }); if (b.ev("squad(S).find(p=>p.id===window.__lp).unav") !== 2) b.fail("lesão", "anúncio não adiantou 1 jogo");
  b.ev("(()=>{const L=ljLoad();L.mo=Math.max(L.mo,200);ljSave()})()"); /* Lote 6: tratamento custa kit ou moeda, com 2º toque */ b.click({ act: "lesBuy", id: String(b.ev("window.__lp")) }); b.click({ act: "solOk" }); if (b.ev("squad(S).find(p=>p.id===window.__lp).unav") !== 0) b.fail("lesão", "tratamento não curou");
  // moral
  b.ev("htab='elenco';render()"); const m0 = b.ev("squad(S)[0].moral||0"); b.tap("bstMor"); if (!(b.ev("squad(S)[0].moral||0") > m0)) b.fail("moral", "churrasco não subiu a moral");
  if (b.has("bstMor")) b.fail("moral", "churrasco liberado duas vezes na mesma rodada");
  // contraproposta
  b.ev("(()=>{const p=squad(S).sort((a,c)=>a.ovr-c.ovr)[0];S.car.bids=[{id:p.id,club:'Clube Teste',price:cval(p),kind:'acima'}];htab='merc';mk.tab='bids';render()})()");
  if (!b.has("bidAsk")) b.fail("venda", "sem botão de pedir mais");
  b.click({ act: "bidAsk", i: "0", v: "0.1" }); const st = b.ev("JSON.stringify(S.car.bids[0]||null)"); n.push("pediu +10%: " + (b.ev("fmsg") || "").slice(0, 60));
  if (st === "null") n.push("desistiram");
  b.note = n.join(", ");
  return b;
};
