/* sketch 65: capitão, pênaltis mirados, mercado com filtros e mais movimento, prêmio do dia. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("sketch65"); b.check("no início");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "2"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  L.step(b);
  const notes = [];
  // capitão: escolhido sozinho, troca pela aba Time, bônus dentro do teto
  b.ev("capFix(S)");
  if (b.ev("S.cap==null")) b.fail("capitão", "sem capitão automático");
  b.ev("go('hub')"); b.tap("htab", d => d.v === "elenco");
  if (!/Capitão/.test(b.html())) b.fail("capitão", "card do capitão não apareceu na aba Time");
  const novo = b.ev("S.slots.filter(z=>z.p).map(z=>z.p).find(p=>p.id!==S.cap).id");
  b.click({ act: "capSet", v: String(novo) });
  if (b.ev("S.cap") !== novo) b.fail("capitão", "troca de capitão não gravou");
  const vice = b.ev("S.slots.filter(z=>z.p).map(z=>z.p).find(p=>p.id!==S.cap).id");
  b.click({ act: "vcapSet", v: String(vice) });
  if (b.ev("S.vcap") !== vice) b.fail("capitão", "vice não gravou");
  const mx = b.ev("(()=>{const p=capP(S),m0=p.moral,t0=p.trait;p.trait='Líder';p.pk=1;p.moral=5;p.capj=99;const a=capB(p);p.moral=-3;const c=capB(p);p.trait='Frio';p.moral=5;const d=capB(p);p.moral=m0;p.trait=t0;return [a,c,d]})()");
  if (mx[0] !== 2 || mx[1] !== -1 || mx[2] !== 1) b.fail("capitão", "bônus fora do esperado: " + JSON.stringify(mx));
  // braçadeira passa pro vice quando o capitão sai
  const pass = b.ev("(()=>{const z=S.slots.find(z=>z.p&&z.p.id===S.cap),v=S.slots.find(z=>z.p&&z.p.id===S.vcap);if(!z||!v)return 'skip';z.out=true;const r=capOn(S).id===S.vcap;z.out=false;return r})()");
  if (pass === false) b.fail("capitão", "braçadeira não passou pro vice");
  notes.push("capitão e vice trocados, bônus " + mx.join("/"));
  // pênaltis: mesmo gesto, finalização alta converte mais; forte demais erra
  const pk = b.ev(`(()=>{const mk=f=>({a:{FIN:f},sta:100}),run=(f,v)=>{let g=0;for(let i=0;i<3000;i++)if(penAim(mk(f),75,0,v).ok)g++;return g/3000};return [run(92,70),run(62,70),run(92,99),run(92,10)]})()`);
  if (!(pk[0] > pk[1] + 0.1)) b.fail("pênaltis", "finalização não pesou: " + pk.join(" "));
  if (pk[2] > 0.15 || pk[3] > 0.15) b.fail("pênaltis", "forte ou fraco demais não erra: " + pk.join(" "));
  notes.push("pênalti mirado: craque " + Math.round(pk[0] * 100) + "%, fraco " + Math.round(pk[1] * 100) + "%, forte demais " + Math.round(pk[2] * 100) + "%");
  // mercado: todo o mercado, filtro e busca
  b.tap("htab", d => d.v === "merc");
  const tot = b.ev("mkList(S,'all').length");
  if (tot < 50) b.fail("mercado", "todo o mercado com poucos jogadores: " + tot);
  const nm = b.ev("mkList(S,'all')[5].p.name");
  b.ev(`mk.q=${JSON.stringify(nm.split(" ").slice(-1)[0])};mk.ovr='60';render()`);
  if (!b.html().includes(nm.split(" ").slice(-1)[0])) b.fail("mercado", "busca por nome não achou " + nm);
  b.click({ act: "mAge", v: "j" }); b.click({ act: "mAff" }); b.click({ act: "mClr" });
  if (b.ev("mk.q||mk.age||mk.aff")) b.fail("mercado", "limpar filtros não limpou");
  // mais movimento: força uma rodada de negócios entre rivais
  b.ev("S.car.mvR=-1;rivMov(S);rivMov(S);rivMov(S)");
  notes.push("mercado: " + tot + " jogadores, " + b.ev("(S.car.mnews||[]).length") + " negócios entre rivais");
  // prêmio do dia
  const c0 = b.ev("S.car.cash"); b.tap("htab", d => d.v === "jogo");
  if (b.has("dClaim")) { b.tap("dClaim"); if (!(b.ev("S.car.cash") > c0)) b.fail("prêmio do dia", "caixa não subiu"); if (b.has("dClaim")) b.fail("prêmio do dia", "deu pra pegar 2 vezes no mesmo dia"); }
  else b.fail("prêmio do dia", "botão não apareceu");
  b.ev("S.car.dly.last='2000-01-01'"); if (!b.ev("dlyCan(S)")) b.fail("prêmio do dia", "dia seguinte não liberou");
  // save antigo sem os campos novos
  b.ev("delete S.cap;delete S.vcap;delete S.car.dly;delete S.car.mnews;save()");
  const n = L.play(b, 3, {});
  if (b.ev("S.cap==null")) b.fail("save antigo", "capitão não foi refeito");
  b.note = notes.join("; ") + "; jogou mais " + n;
  return b;
};
