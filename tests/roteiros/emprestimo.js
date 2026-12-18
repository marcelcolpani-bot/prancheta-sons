/* sketch 101: lista de empréstimo, lista de venda, pedir empréstimo, opção de compra, volta no fim do ano */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("emprestimo");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta"); b.tap("cDif", d => d.v === "0");
  b.tap("go", d => d.to === "setup"); b.tap("plan", d => d.v === "pressao"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  L.step(b);
  if (b.scr() !== "hub") { b.fail("hub", "não chegou no hub: " + b.scr()); return b; }
  b.ev("S.car.cash=Math.max(S.car.cash,60);if(squad(S).length>=SQN){const p=squad(S).slice(-1)[0];S.bench=S.bench.filter(x=>x!==p)}");
  /* 1. lista de empréstimo: botão na ficha, propostas chegam com a janela aberta */
  const jov = b.ev(`(()=>{const p=squad(S).filter(p=>(p.age||25)<=LOANAGE&&p.pos[0]!=="GOL").sort((a,b)=>a.ovr-b.ovr)[0];return p?p.id:null})()`);
  if (jov == null) { b.fail("lista", "sem jovem no elenco"); return b; }
  b.ev(`htab="elenco";render()`); b.click({ act: "rSel", id: String(jov) });
  if (!b.has("lstEmp")) b.fail("ficha", "sem botão da lista de empréstimo");
  if (b.has("loan")) b.fail("ficha", "botão antigo de emprestar na hora ainda aparece");
  b.tap("lstEmp");
  if (b.ev(`(squad(S).find(p=>p.id===${jov}).lst||{}).t`) !== "emp") b.fail("lista", "não entrou na lista");
  let tries = 0; while (!b.ev("(S.car.lof||[]).length") && tries++ < 40) b.ev(`carRound.__t=1;(()=>{const T=S.season;const o=lofMake(S,squad(S).find(p=>p.id===${jov}));if(o&&Math.random()<0.5)S.car.lof=(S.car.lof||[]).concat([o])})()`);
  /* propostas pelo caminho de verdade: rodada com janela aberta */
  const viaRound = b.ev(`(()=>{S.car.lof=[];const T=S.season;let n=0;for(let i=0;i<12&&!S.car.lof.length;i++){try{const L0=S.car.lastFin;carRound(S,T,null,{type:"liga",r:0});n++}catch(e){return "erro "+e.message}}return S.car.lof.length})()`);
  if (!(viaRound > 0)) b.fail("propostas", "nenhuma proposta de empréstimo chegou pela rodada: " + viaRound);
  b.ev(`htab="merc";render()`);
  if (!/Suas listas/.test(b.html()) || !b.has("lofA")) b.fail("mercado", "propostas não aparecem no Mercado");
  const n0 = b.ev("squad(S).length");
  b.tap("lofA");
  if (b.ev("squad(S).length") !== n0 - 1 || !b.ev(`(S.car.loans||[]).some(L=>L.p.id===${jov}&&L.pay!=null)`)) b.fail("aceitar", "jogador não saiu emprestado com as condições: " + b.ev("fmsg"));
  /* 2. lista de venda gera oferta nas propostas */
  const ven = b.ev(`(()=>{const p=squad(S).filter(p=>p.pos[0]!=="GOL").sort((a,b)=>a.ovr-b.ovr)[1];return p.id})()`);
  b.ev(`htab="elenco";render()`); b.click({ act: "rSel", id: String(ven) }); b.tap("lstVen");
  const bid = b.ev(`(()=>{const T=S.season;for(let i=0;i<15;i++){carRound(S,T,null,{type:"liga",r:0});if((S.car.bids||[]).some(x=>x.id===${ven}&&x.kind==="lista"))return true}return false})()`);
  if (!bid) b.fail("venda", "anúncio não gerou oferta");
  /* 3. pedir empréstimo */
  const alvo = b.ev(`(()=>{const L=mkList(S,"all").filter(x=>x.s!=="free"&&(x.p.age||26)<=30&&x.p.lno!==S.car.year);return L.length?L[0].p.id:null})()`);
  if (alvo == null) { b.fail("pedir", "sem alvo"); return b; }
  b.ev(`htab="merc";mk.src="all";mk.sel=${alvo};render()`);
  if (!b.has("mLoan")) { b.fail("pedir", "sem botão Pedir empréstimo"); return b; }
  b.tap("mLoan");
  if (!/Empréstimo:/.test(b.html()) || !/Olheiro:/.test(b.html())) b.fail("pedir", "mesa do empréstimo não abriu: " + b.ev("fmsg"));
  const c1 = b.ev("lnChance(S).c"); b.tap("lnPay", d => d.v === "1"); const c2 = b.ev("lnChance(S).c");
  if (!(c2 > c1)) b.fail("chance", "pagar salário inteiro não subiu a chance");
  b.tap("lnOpt", d => d.v === "1");
  const cash0 = b.ev("S.car.cash"), n1 = b.ev("squad(S).length");
  b.ev("Math._r=Math.random;Math.random=()=>0.001"); b.tap("lnGo"); b.ev("Math.random=Math._r");
  if (!b.ev("LN&&LN.ok")) b.fail("pedir", "não fechou com chance forçada: " + b.ev("LN&&LN.msg"));
  else {
    if (b.ev("squad(S).length") !== n1 + 1) b.fail("pedir", "não entrou no elenco");
    if (Math.abs(b.ev("S.car.cash") - cash0) > 0.001) b.fail("pedir", "cobrou dinheiro pelo empréstimo");
    if (!b.ev(`!!(squad(S).find(p=>p.id===${alvo})||{}).lin`)) b.fail("pedir", "sem marca de emprestado");
    b.tap("lnX");
    b.ev(`htab="elenco";render()`); b.click({ act: "rSel", id: String(alvo) });
    if (!/Emprestado<\/b> pelo/.test(b.html()) || !b.has("linBuy")) b.fail("ficha", "ficha do emprestado sem dados ou sem opção de compra");
  }
  /* 4. fim do ano: emprestado volta pro clube de origem */
  b.ev("htab='jogo';render()");
  const n = L.play(b, 64, {});
  const still = b.ev(`squad(S).some(p=>p.id===${alvo})`), back = b.ev(`(S.car.lnEnd&&S.car.lnEnd.t||[]).join(" | ")`);
  if (still && !b.ev(`!!(squad(S).find(p=>p.id===${alvo})||{}).lin===false`)) {}
  if (still) b.fail("volta", "emprestado não voltou pro clube dele no fim do ano");
  b.note = `${n} partidas; propostas na rodada: ${viaRound}; fim do ano: ${back} log: ${b.ev("(S.car.lnLog||[]).join(\" | \")")}`;
  return b;
};
