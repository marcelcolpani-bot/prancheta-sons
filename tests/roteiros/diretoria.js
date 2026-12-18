/* Lote 3: Diretoria v2. Joga uma temporada e confere reuniões, objetivos, confiança, boletim e renovação.
   Depois simula 200 temporadas por perfil de presidente com 3 estilos de técnico (sensato, agressivo, mentiroso). */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("diretoria"); b.check("no início");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "1"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  const pre = b.ev("(()=>{const B=S.car.bd;return {cur:B&&B.cur&&B.cur.k,goals:B?B.goals.length:0,conf:B&&B.conf,pf:B&&B.pres.pf,n:B&&B.pres.n,html:M204.mtH(S).length}})()");
  if (pre.cur !== "pre") b.fail("reunião", "pré-temporada não abriu: " + JSON.stringify(pre));
  if (pre.goals < 3) b.fail("objetivos", "menos de 3 objetivos");
  const asks = b.ev("(()=>{const o=[];o.push(M204.ask(S,'verba',false));o.push(M204.ask(S,'meta',false));if(S.car.bd.cur&&S.car.bd.cur.pend)o.push(M204.answer(S,'half'));o.push(M204.ask(S,'prazo',false));M204.closeMt(S);return o})()");
  b.ev("S.car.bd.sal.yrs=1");
  b.ev("window.__fired=0;{const _f=fireNow;fireNow=function(S){window.__fired=1;return _f.apply(this,arguments)}}");
  b.ev("window.__cf=[];{const _r=carRec;carRec=function(S,M){const r=_r.apply(this,arguments);try{window.__cf.push(S.car.bd.conf)}catch(e){}return r}}");
  let n = 0;
  for (let i = 0; i < 12 && !b.errors.length && b.ev("S.car.year") === 1 && b.scr() !== "cfim"; i++) n += L.play(b, 10, {});
  const st = b.ev("(()=>{const B=S.car.bd;return {yrs:B.sal.yrs,yExp:B.ren&&B.ren.done?B.ren.o.yrs:0,mt:B.mt[1]||B.mt[S.car.year]||{},bol:!!B.bol,ren:!!B.ren,cf:window.__cf,offer:B.ren&&B.ren.o,G:B.bol&&B.bol.G.length,fort:B.fort}})()");
  const cf = st.cf || [];
  b.note = `${n} partidas; presidente ${pre.n} (${pre.pf}), confiança ${pre.conf} → ${cf.slice(-1)[0]} (mín ${Math.min(...cf)}, máx ${Math.max(...cf)}); reuniões ${JSON.stringify(st.mt)}; boletim ${st.G} metas; proposta ${st.offer ? "x" + Math.round(st.offer.k * 100) / 100 + " por " + st.offer.yrs + " anos" : "-"}; pedidos: ${asks.join(" | ")}`;
  const fired = b.ev("window.__fired");
  if (fired) { b.note += "; DEMITIDO no meio do ano (caminho de demissão)"; if (b.ev("!!(S.car.bd&&S.car.bd.ren)")) b.fail("fechamento", "demitido recebeu proposta de renovação"); }
  else {
  if (!st.mt.mid) b.fail("reunião", "reunião do meio do ano não aconteceu");
  if (!st.bol || !st.ren) b.fail("fechamento", "sem boletim ou proposta de renovação");
  if (st.bol && st.yrs !== st.yExp) b.fail("contrato", "contrato com " + st.yrs + " anos, esperado " + st.yExp + " (o teste começa com 1 ano; o fim do ano desconta 1 só uma vez)");
  if (cf.length > 5 && Math.max(...cf) - Math.min(...cf) < 5) b.fail("confiança", "a confiança não se mexe");
  if (st.bol) {
    b.note += "; ren " + b.ev("JSON.stringify({y:S.car.year,ph:S.car.phase,ren:S.car.bd.ren,bol:S.car.bd.bol&&S.car.bd.bol.y})");
    const rn = b.ev("(()=>{const B=S.car.bd;B.ren={o:Object.assign({},B.ren.o),done:0};const o=[];o.push(M204.renew(S,'mais','metas'));o.push(M204.renew(S,'bonus'));o.push(M204.renew(S,'ok'));return o})()");
    b.note += "; renovação: " + rn.join(" | ");
    if (!/assinou/.test(rn[2])) b.fail("renovação", "não assinou");
  }
  }
  /* 1) faixa de resposta por perfil e confiança, direto no decide do jogo */
  const band = b.ev(`(()=>{const out={},PF=Object.keys(M204.PF),base=JSON.parse(JSON.stringify(S.car));
   PF.forEach(pf=>{out[pf]={};[85,50,20].forEach(cf=>{const n={sim:0,preco:0,naoagora:0,nao:0};const car=JSON.parse(JSON.stringify(base));car.bd.pres.pf=pf;car.bd.hist=[];car.bd.gv=[];car.bd.conf=cf;
     ['verba','meta','estr','prazo'].forEach(k=>[false,true].forEach(pr=>{const r=M204.decide(car,k,pr);n[r.ans]++;if(r.ans==='preco'){n.pc=(n.pc||0)+1;if(r.s>=M204.HALF[pf])n.half=(n.half||0)+1}}));out[pf][cf]=n})});return out})()`);
  b.note += "; S85for " + b.ev(`(()=>{const car=JSON.parse(JSON.stringify(S.car));car.bd.pres.pf="for";car.bd.hist=[];car.bd.gv=[];car.bd.conf=85;return ["verba","meta","estr","prazo"].map(k=>k+":"+M204.decide(car,k,false).s.toFixed(2)+"/pw"+M204.power(car,car.bd,false).toFixed(2)).join(" ")})()`);
  let preT = 0, totT = 0; const bandBad = [];
  Object.entries(band).forEach(([pf, r]) => Object.entries(r).forEach(([cf, n]) => { const t = n.sim + n.preco + n.naoagora + n.nao; preT += n.preco; totT += t; if (cf === "85" && n.sim / t > 0.7) bandBad.push(pf + " diz sim " + Math.round(n.sim / t * 100) + "% com confiança 85"); }));
  b.note += `; preço em ${Math.round(preT / totT * 100)}% das respostas`;
  let pcT = 0, hT = 0; Object.values(band).forEach(r => Object.values(r).forEach(n => { pcT += n.pc || 0; hT += n.half || 0; }));
  b.note += `; metade aceita em ${Math.round(hT / Math.max(1, pcT) * 100)}% dos preços`;
  if (hT / Math.max(1, pcT) >= 0.4) b.fail("negociação", "metade sem condição aceita demais: " + Math.round(hT / pcT * 100) + "%");
  b.note += "; por faixa " + Object.entries(band).map(([pf, r]) => pf + " " + ["85", "50", "20"].map(c => "s" + r[c].sim + "p" + r[c].preco).join("/")).join(" ");
  if (preT / totT < 0.25 || preT / totT > 0.42) b.fail("negociação", "fatia de 'sim com preço' fora da faixa: " + Math.round(preT / totT * 100) + "%");
  bandBad.forEach(x => b.fail("negociação", x));
  /* 2) 200 temporadas com as reuniões de verdade (openMt, ask, answer, settle, closeMt), 3 estilos, 6 perfis */
  const sim = b.ev(`(()=>{const out={},PF=Object.keys(M204.PF),base=JSON.parse(JSON.stringify(S.car));
   const best=pf=>Object.entries(M204.VAL[pf]).sort((a,b)=>b[1]-a[1])[0][0];
   const run=(pf,style)=>{const car=JSON.parse(JSON.stringify(base)),S0={car,season:S.season,slots:S.slots,bench:S.bench};const B=car.bd;B.pres.pf=pf;B.hist=[];B.gv=[];B.goals=[];B.conf=60;B.cur=null;car.cash=car.cota*0.8;car.hold=0;
    let fired=0,firstBroken=null,punish=null,brokenSeen=0;
    const meet=(k,y,u)=>{B.mt[y]=B.mt[y]||{};M204.openMt(S0,k);const C=B.cur;if(!C)return;
     const rd=()=>['verba','meta','estr','prazo'].map(k=>[k,M204.decide(car,k,false).s]).sort((a,b)=>b[1]-a[1])[0];const reqs=style==='agressivo'?['verba','estr']:style==='sensato'?(rd()[1]>=0.05?[rd()[0]]:[]):['verba'];
     reqs.forEach(r=>{const prom=style==='mentiroso'||(style==='sensato'&&Math.random()<0.2);const n0=C.log.length;M204.ask(S0,r,prom);const t=C.log.slice(n0).join(' ');
      if(firstBroken!=null&&punish==null&&!/"Sim\./.test(t)&&!/Posso/.test(t))punish=brokenSeen;
      if(C.pend){if(style==='agressivo')M204.answer(S0,'half');else M204.answer(S0,'ok')}});
     M204.closeMt(S0)};
    for(let y=2;y<=201;y++){car.year=y;const u=Math.min(1,Math.max(0,0.5+(Math.random()+Math.random()+Math.random()-1.5)*0.35));
     meet('pre',y,u);
     B.goals.filter(g=>!g.done&&g.y===y).forEach(g=>{const ok=g.prom?(style==='mentiroso'?Math.random()<0.2:u>0.5):Math.random()<u;M204.settle(S0,g,ok);if(g.prom&&!ok&&firstBroken==null)firstBroken=y});
     M204.setConf(S0,B.conf+(u-0.5)*36);
     if(firstBroken!=null&&punish==null)brokenSeen++;
     meet('mid',y,u);
     if(B.conf<12){fired++;B.conf=55;B.hist=[];B.gv=[]}}
    const got=(B.gv||[]).length+((B.got||0)/Math.max(1,car.cota)*0);return {got:B.gvAll||0,fired,punish}};
   /* conta concessões ao longo da carreira */
   const _give=null;
   PF.forEach(pf=>{out[pf]={};['sensato','agressivo','mentiroso'].forEach(st=>{let g=0,f=0,pu=[];for(let i=0;i<3;i++){const r=run(pf,st);g+=r.got;f+=r.fired;if(r.punish!=null)pu.push(r.punish)}out[pf][st]={got:Math.round(g/3),fired:Math.round(f/3),punish:pu.length?Math.max(...pu):null}})});return out})()`);
  const bad = [];
  Object.entries(sim).forEach(([pf, r]) => {
    const score = s => r[s].got - 4 * r[s].fired;
    if (!(score("sensato") > score("agressivo") && score("sensato") > score("mentiroso"))) bad.push(pf + ": sensato não ganha mais (" + JSON.stringify(r) + ")");
    if ((r.mentiroso.punish == null && r.mentiroso.got > r.sensato.got * 0.5) || r.mentiroso.punish > 2) bad.push(pf + ": mentiroso não foi punido em até 2 reuniões (" + r.mentiroso.punish + ")");
  });
  b.note += "; simulação (concessões/demissões): " + Object.entries(sim).map(([pf, r]) => pf + " " + ["sensato", "agressivo", "mentiroso"].map(s => s[0] + r[s].got + "/d" + r[s].fired).join(",")).join(" · ");
  bad.forEach(x => b.fail("simulação", x));
  return b;
};
