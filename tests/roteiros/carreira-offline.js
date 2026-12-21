/* Lote 4: Carreira offline. Joga uma temporada com os lances ligados em "Sempre" e confere:
   relatório único no pré-jogo, dificuldade 1 a 5 (e se ela bate com os resultados), toque no lance,
   termômetro da torcida, prêmios do mês, vagas no Início e o desafio da semana em save separado. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("carreira-offline"); b.check("no início");
  b.ev("localStorage.setItem('elastico-lances','2')");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "1"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  const me0 = b.ev("S.car.me");
  /* grava o relatório do pré-jogo e a dificuldade de cada jogo, com o resultado */
  b.ev(`window.__pre=[];window.__df=[];{const _p=V.pre;V.pre=function(){const h=_p.apply(this,arguments);try{if(ptab==='adv')window.__pre.push(h.length);if(M&&M.opp&&!M.__df){const T=S.season,row=T.tab.find(r=>r.name===M.opp.name);const sl=M.opp.slots.filter(s=>s.p);M.__df=M205.diffOf(S,sl.reduce((a,s)=>a+ovrAt(s.p,s.pos),0)/sl.length,M.home,row).lv}}catch(e){}return h}}
   {const _r=carRec;carRec=function(S,M){try{if(M.__df)window.__df.push([M.__df,M.gf>M.ga?3:M.gf===M.ga?1:0,(M.tqR||[]).length,M.tq211n||0])}catch(e){}return _r.apply(this,arguments)}}`);
  const hub = b.ev("(()=>{htab='jogo';return V.hub()})()");
  const nxLiga = b.ev("(()=>{const T=S.season,e=T&&T.cal&&T.cal[T.step];return !e||e.type==='liga'})()");
  if (nxLiga && !/Próximo jogo da liga/.test(hub)) b.fail("dificuldade", "Início sem o próximo jogo com dificuldade");
  if (!nxLiga && /Próximo jogo da liga/.test(hub)) b.fail("dificuldade", "card da liga aparece quando o próximo jogo é de copa");
  let n = 0;
  for (let i = 0; i < 12 && !b.errors.length && b.ev("S.car.year") === 1 && b.scr() !== "cfim"; i++) n += L.play(b, 10, {});
  const preHtml = b.ev("(()=>{try{ptab='adv';const ev=seasonEvent(S.season,S);return ''}catch(e){return ''}})()");
  const df = b.ev("window.__df") || [];
  const st = b.ev(`(()=>{const c=S.car;return {aw:(c.awM||[]).length,awT:(c.awM||[]).slice(-2),fanR:(c.fanR||[]).length,fanY:(c.fanY||[]).length,pre:window.__pre.length,me:c.me}})()`);
  const tqN = df.reduce((a, x) => a + x[3], 0), tqUsed = df.reduce((a, x) => a + x[2], 0);
  const lo = df.filter(x => x[0] <= 2), hi = df.filter(x => x[0] >= 4), ppg = L2 => L2.length ? L2.reduce((a, x) => a + x[1], 0) / L2.length : null;
  const dist = [1, 2, 3, 4, 5].map(k => df.filter(x => x[0] === k).length);
  b.note = `${n} partidas; dificuldade ${dist.join("/")} (níveis 1-5); pontos por jogo fácil ${ppg(lo) == null ? "-" : ppg(lo).toFixed(2)} x difícil ${ppg(hi) == null ? "-" : ppg(hi).toFixed(2)}; lances ${tqN} oferecidos, ${tqUsed} usados; prêmios do mês ${st.aw} ${JSON.stringify(st.awT)}; torcida ${st.fanR} pontos na curva, ${st.fanY} anos`;
  if (!st.pre) b.fail("pré-jogo", "relatório do jogo nunca apareceu");
  if (df.length >= 8 && dist.filter(x => x > 0).length < 3) b.fail("dificuldade", "a dificuldade quase não varia: " + dist.join("/"));
  if (lo.length >= 6 && hi.length >= 6 && ppg(lo) <= ppg(hi)) b.fail("dificuldade", "jogo marcado como fácil rendeu menos que o difícil");
  if (df.length >= 8 && tqN === 0) b.fail("lances", "nenhum lance oferecido com o ajuste em Sempre");
  /* sem limite de lances por jogo (decisão do Marcel, 17/dez): o lance só aparece quando o seu time cria chance */
  if (st.aw < 2) b.fail("prêmios", "menos de 2 prêmios do mês na temporada");
  if (st.fanR < 3 && st.fanY < 1) b.fail("torcida", "termômetro sem histórico");
  /* lance jogável (sketch 211): mira boa, mira ruim, automático e desligado, 400 jogos cada contra o mesmo rival */
  const flow = b.ev(`(()=>{const T=S.season,ev=seasonEvent(T,S);if(!ev)return null;const O=evTeam(S,T,ev);const keep=M,keepS=S,snapS=svStr({S:keepS});
    const run=(mode,n)=>{S=svParse(snapS).S;let g=0,off=0,used=0,ks=0,left=0;for(let i=0;i<n;i++){oppReset(O);const X=startMatch(S,O);M=X;let gd=0;while(!X.done&&gd++<80){stepTick(S,X);if(X.paused==="tq"&&X.tqC){off++;M211.sim(X,mode)}if(X.pkC)M230.sim(X,"auto");X.paused=null}if(X.tqC)left++;g+=X.gf;(X.tqR||[]).forEach(r=>{used++;ks+=r.k})}return {g:g/n,off,used,left,k:used?ks/used:null}};
    localStorage.setItem('elastico-lances','2');const a=run('best',400),c=run('worst',400),au=run('auto',400),ps=run('pass',400);localStorage.setItem('elastico-lances','0');const z=run('auto',400);localStorage.setItem('elastico-lances','2');M=keep;S=keepS;
    return {best:a,worst:c,auto:au,pass:ps,off:z}})()`);
  if (flow) {
    b.note += `; lance jogável: gols por jogo mira boa ${flow.best.g.toFixed(2)} / mira ruim ${flow.worst.g.toFixed(2)} / automático ${flow.auto.g.toFixed(2)} / desligado ${flow.off.g.toFixed(2)}; lances por jogo ${(flow.best.off/400).toFixed(1)}; k médio ${flow.best.k&&flow.best.k.toFixed(2)} x ${flow.worst.k&&flow.worst.k.toFixed(2)}`;
    if (flow.best.left || flow.worst.left) b.fail("lances", "lance ficou pendurado no fim do jogo");
    if (flow.off.off) b.fail("lances", "lance apareceu com o ajuste desligado");
    if (!(flow.best.k > 1.1 && flow.worst.k < 1)) b.fail("lances", "a mira não chegou ao chute com o efeito certo");
    if (Math.abs(flow.auto.g - flow.off.g) > 0.15) b.fail("lances", "automático diferente do jogo sem lance: " + flow.auto.g.toFixed(2) + " x " + flow.off.g.toFixed(2));
    if (flow.worst.g - flow.off.g > 0.1) b.fail("lances", "mirar mal rende mais que deixar desligado");
    const lpg = Math.max(0.5, flow.best.off / 400); /* sem limite de lances: a vantagem é medida por lance, não por jogo */
    if ((flow.best.g - flow.off.g) / lpg > 0.36) /* margem pro ruído da simulação: medido entre 0,26 e 0,34 em 21/dez */ b.fail("lances", "vantagem por lance grande demais: " + ((flow.best.g - flow.off.g) / lpg).toFixed(2));
    if (flow.best.g <= flow.off.g) b.fail("lances", "mirar bem não ajuda nada");
    b.note += `; com passe ${flow.pass.g.toFixed(2)}`;
    if ((flow.pass.g - flow.off.g) / lpg > 0.38 || flow.pass.g > flow.best.g * 1.2) b.fail("lances", "passe estoura o teto do lance: " + flow.pass.g.toFixed(2) + " x mira boa " + flow.best.g.toFixed(2));
  }
  /* desafio: distância do alvo na largada, nos 6 desafios, 8 largadas cada (simula as 20 rodadas e afina) */
  const gaps = b.ev(`(()=>{const keepS=S,consist=[],keepSet=JSON.stringify({mode:setup.mode,cdiv:setup.cdiv,cclub:setup.cclub}),out={};
    M205.CH.forEach(c=>{out[c.id]=[];for(let i=0;i<8;i++){const W=mkWorld("BR");carCols({world:W});const L=W[c.div].slice().sort((x,y)=>y.r-x.r),cl=c.pick==="last"?L[L.length-1]:L[Math.min(L.length-1,c.pick-1)];
      const car=carNew(W,c.div,cl.n,"curta",1,"BR");S=svParse(svStr({S:keepS})).S;S.car=car;S.season=null;car.ch={id:c.id,wk:0,t:c.t,d:c.d,st:"run"};car.midJ={r:20,goal:car.goal};
try{carSeason(S)}catch(e){out[c.id].push("erro:"+e.message);continue}out[c.id].push(S.car.ch.gap);const T=S.season;const sw=T.tab.reduce((a,r)=>a+r.w,0),sl=T.tab.reduce((a,r)=>a+r.l,0),gf=T.tab.reduce((a,r)=>a+r.gf,0),ga=T.tab.reduce((a,r)=>a+r.ga,0),pt=T.tab.every(r=>r.pts===3*r.w+r.d);if(sw!==sl||gf!==ga||!pt)consist.push([c.id,sw,sl,gf,ga,pt])}});out.consist=consist;
    S=keepS;return out})()`);
  b.note += "; distância inicial dos desafios " + JSON.stringify(gaps);
  if (gaps && gaps.consist && gaps.consist.length) b.fail("desafio", "tabela incoerente depois do ajuste: " + JSON.stringify(gaps.consist.slice(0, 3)));
  Object.entries(gaps || {}).forEach(([id, L]) => { if (id === "fortaleza" || id === "consist") return; const bad = L.filter(g => typeof g !== "number" || g < 0 || g > 9); if (bad.length > 1) b.fail("desafio", id + " começa decidido ou impossível: " + JSON.stringify(L)); });
  /* regras do desafio nas fronteiras (sobem e caem UPN) */
  const rules = b.ev(`(()=>{const C=id=>M205.CH.find(x=>x.id===id),u=typeof UPN==='number'?UPN:3;return {u,ac:[C('acesso').ok(u,16,{}),C('acesso').ok(u+1,16,{})],qd:[C('queda').ok(16-u,16,{}),C('queda').ok(16-u+1,16,{})]}})()`);
  if (!(rules.ac[0] && !rules.ac[1] && rules.qd[0] && !rules.qd[1])) b.fail("desafio", "regra de fronteira errada: " + JSON.stringify(rules));
  /* desafio da semana: save separado, carreira intacta */
  const carSave = b.ev("localStorage.getItem(SKM('carr'))");
  b.ev("save()");
  const carSave2 = b.ev("localStorage.getItem(SKM('carr'))");
  b.ev("go('home')");
  if (!/Desafio da semana/.test(b.html())) b.fail("desafio", "card do desafio não aparece no início");
  b.tap("chGo");
  const ch = b.ev("(()=>({ch:S&&S.car&&S.car.ch,me:S&&S.car&&S.car.me,des:!!localStorage.getItem(SKM('des'))}))()");
  if (!ch.ch) b.fail("desafio", "desafio não começou");
  if (!ch.des) b.fail("desafio", "save do desafio não foi gravado");
  b.ev("save()");
  const carSave3 = b.ev("localStorage.getItem(SKM('carr'))");
  if (carSave3 !== carSave2) b.fail("desafio", "o desafio mexeu no save da carreira");
  const back = b.ev("(()=>{const d=loadSave('carr');return d&&d.S&&d.S.car&&d.S.car.me})()");
  if (back !== st.me) b.fail("desafio", "carreira não ficou guardada: " + back);
  b.note += "; desafio " + JSON.stringify(ch.ch);
  const ch2 = b.ev("(()=>({midJ:S.car.midJ,step:S.season?S.season.step:null,setupClub:setup.cclub}))()");
  b.note += "; desafio começa com " + JSON.stringify(ch2);
  /* joga o desafio até o fim e confere a tela de resultado */
  b.note += "; tela " + b.scr(); if (b.scr() === "draft") L.draft(b);
  b.ev("window.__chFim=null;{const _f=V.cfim;V.cfim=function(){const h=_f.apply(this,arguments);try{if(S&&S.car&&S.car.ch&&S.car.ch.st!=='run'&&!window.__chFim)window.__chFim={h:/Desafio da semana/.test(h),st:S.car.ch.st,pos:S.car.ch.pos}}catch(e){}return h}}");
  for (let i = 0; i < 25 && !b.errors.length && !b.ev("window.__chFim"); i++) { b.ended = false; if (b.scr() === "home" && b.has("resumeSave", d => d.v === "des")) b.tap("resumeSave", d => d.v === "des"); L.play(b, 2, {}); }
  const fim = b.ev("window.__chFim");
  if (!fim) b.fail("desafio", "o desafio não chegou ao fim (tela " + b.scr() + ")");
  else { if (!fim.h) b.fail("desafio", "fim do desafio sem tela de resultado"); b.note += "; fim do desafio " + JSON.stringify(fim);
    b.ev("clubAct('chEnd')"); if (b.ev("!!localStorage.getItem(SKM('des'))")) b.fail("desafio", "save do desafio não fechou"); if (b.scr() !== "home") b.fail("desafio", "Voltar ao início não voltou"); }

  return b;
};
