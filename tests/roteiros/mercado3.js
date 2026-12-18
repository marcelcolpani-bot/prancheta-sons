/* Mercado (sketch 110): rumores, pedido de reforço, empresário, empréstimo completo e parcelado. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("mercado3"); b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec"); b.tap("cDif", d => d.v === "0");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b;
  if (!b.ev("winInfo(S).open")) b.fail("janela", "começou com a janela fechada");
  // rumores
  const rum = b.ev("(()=>{let n=0,q=0;for(let i=0;i<60;i++){const r=rumTick(S);n+=r.filter(t=>/está de olho/.test(t)).length;q+=r.filter(t=>/quer sair/.test(t)).length}return [n,q]})()");
  if (!(rum[0] > 0) || !(rum[1] > 0)) b.fail("rumores", JSON.stringify(rum));
  const cut = b.ev("(()=>{const y=S.car.year;const L=mkList0(S,'liga');const x=L.find(z=>z.p.qsOut===y);return x?!!x.qsc:null})()");
  if (cut === false) b.fail("rumores", "quem quer sair não ficou mais barato");
  // empresário
  b.ev("S.car.cash=Math.max(S.car.cash,50);S.car.agOf=agMake(S);htab='merc';mk.sel=null;render()");
  if (!/Empresário/.test(b.html())) b.fail("empresário", "card não apareceu no Mercado");
  const n0 = b.ev("squad(S).length"); b.tap("agOk");
  if (b.ev("squad(S).length") !== n0 + 1 || b.ev("!!S.car.agOf")) b.fail("empresário", "não contratou: " + b.ev("fmsg"));
  // pedido de reforço
  b.ev("(()=>{const z=S.slots.find(z=>z.p&&z.pos==='ZAG');z.p.a.MAR=40;z.p.a.AER=40;z.p.ovr=rd(ovrAt(z.p,'ZAG'));S.car.ask=null})()");
  const a = b.ev("JSON.stringify(askMake(S))");
  if (a === "null") b.fail("pedido", "não pediu reforço com um titular bem fraco");
  else { b.ev(`S.car.ask=${a};render()`); b.ev("htab='merc';render()"); if (!/Pedido da diretoria/.test(b.html())) b.fail("pedido", "card não apareceu");
    const ok = b.ev(`(()=>{const a=S.car.ask,p=mkRep('X',a.pos,a.min+2,25);p.pos=[a.pos];p.ovr=a.min+2;S.res.push(p);const c0=S.car.cash;const t=askCheck(S);return [!!t&&/cumprido/.test(t),S.car.cash>c0]})()`);
    if (!ok[0] || !ok[1]) b.fail("pedido", "não reconheceu o reforço ou não pagou o bônus " + JSON.stringify(ok)); }
  // empréstimo com obrigação de compra e chamar de volta
  const lid = b.ev("(()=>{const p=squad(S).filter(p=>(p.age||30)<=23&&!p.lin)[0];if(!p)return null;lstSet(S,p.id,'emp');const o=lofMake(S,p);o.opt=1;o.obr=true;S.car.lof=[o];lofAns(S,0,true);return p.id})()");
  if (lid == null) b.note = "sem jovem pra emprestar";
  else {
    if (!b.ev(`(S.car.loans||[]).some(L=>L.p.id===${lid}&&L.obr)`)) b.fail("empréstimo", "obrigação de compra não ficou no empréstimo");
    b.ev("S.car.cash+=50;htab='car';render()"); if (b.has("spon")) b.tap("spon"); b.ev("htab='car';render()");
    if (!b.has("lnBack")) b.fail("empréstimo", "sem botão de chamar de volta: " + (b.html().match(/Emprestados[^<]{0,200}/)||["sem linha"])[0] + " | " + b.scr() + " | htab=" + b.ev("htab") + " fin=" + /Finanças do clube/.test(b.html()) + " loans=" + b.ev("S.car.loans.length") + " err=" + b.ev("(window.LOGE||[]).slice(-2).join('|')||(typeof ERRS!=='undefined'?ERRS.slice(-2).join('|'):'')") + " html=" + b.html().replace(/<[^>]+>/g," ").replace(/\s+/g," ").slice(0,400));
    b.click({ act: "lnBack", id: String(lid) });
    if (!b.ev(`squad(S).some(p=>p.id===${lid})`) || b.ev(`(S.car.loans||[]).some(L=>L.p.id===${lid})`)) b.fail("empréstimo", "não voltou: " + b.ev("fmsg"));
  }
  // parcelado
  const pr = b.ev(`(()=>{const L=mkList(S,"liga").sort((a,b)=>a.price-b.price);const it=L[0];mk.src="liga";mk.sel=it.p.id;ngStart(S,"liga",it.p.id);NG.parc=true;NG.deal=it.price;NG.stage="jog";const c0=S.car.cash;S.car.cash=Math.max(S.car.cash,it.price);const c1=S.car.cash;const e=ngFecha(S,wage(it.p));return [e,c1-S.car.cash,it.price,(S.car.parc||[]).length]})()`);
  if (pr[0] || pr[3] !== 1 || Math.abs(pr[1] - pr[2] / 3) > 0.01) b.fail("parcelado", JSON.stringify(pr));
  const left0 = b.ev("S.car.parc[0].left"); for (let z = 0; z < 8 && b.ev("S.car.parc&&S.car.parc[0]?S.car.parc[0].left:0") === left0; z++) L.play(b, 1, {});
  if (!(b.ev("S.car.parc&&S.car.parc[0]?S.car.parc[0].left:0") < left0)) b.fail("parcelado", "parcela não foi cobrada na rodada");
  b.note = (b.note ? b.note + "; " : "") + `rumores ${rum[0]}/${rum[1]}, empresário ok, pedido ok, empréstimo de volta, entrada de 1/3`;
  return b;
};
