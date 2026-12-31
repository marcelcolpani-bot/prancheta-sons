/* 338 (29/dez, Marcel: "faz e sobe tudo junto"): as decisões do técnico passam a pesar. Medido em robô, plano inicial, troca e grito
   sozinhos quase não mudavam nada (1,41 contra 1,39 a 1,44 pontos por jogo). Vale em todos os modos com partida jogada.
   1. PREPARAÇÃO: começou no plano que encaixa contra o deles, o time rende mais até o técnico rival reagir. Antes do jogo só se sabe
      o que eles COSTUMAM fazer: é aposta, e o olheiro ajuda.
   2. TROCA COM FUNÇÃO: quem entra pode trazer um efeito pro setor, se servir pra aquela hora do jogo. Improvisado não traz nada.
   3. GRITO COM RISCO: cada grito tem uma chance de pegar, que sai dos jogadores em campo e do placar. Pegou, ajuda mais do que antes;
      não pegou, atrapalha. A chance aparece no botão.
   Todos os números estão em D.CF. O efeito entra em mult(), só pro seu time e só na partida de verdade (nunca nas simulações). */
var D338={};
(function(){
 if(typeof mult!=="function"||typeof stepTick!=="function"||typeof shoutDo!=="function")return;
 const CF=D338.CF={PREP:.05,PREPMAX:9,/* no máximo até o intervalo */
  FT:6,/* a função dura 30 minutos */ FMAX:3,VEL:.055,CANS:1.35,REF:.045,TRAVA:.055,MAE:.05,
  /* o técnico deles usa as mesmas armas (29/dez, Marcel: "vai ficar fácil demais, pode dificultar"). Índice = nível: 0 Fácil, 1 Média, 2 Difícil.
     RP: força deles enquanto o seu plano for o pior encaixe. RT: efeito da troca deles. RH: em que minuto/5 eles mexem. */
  RP:[0,.035,.05],RT:[.05,.055,.075],RH:[[14],[10,14],[9,12,14]],
  OK:{inc:.05,cob:.07,calm:.05,up:.03,seg:.03},NO:{inc:-.02,cob:-.05,calm:-.02,up:-.03,seg:-.03}};
 const real=()=>typeof S!=="undefined"&&S&&typeof M!=="undefined"&&M&&!M.done;
 const SET=p=>p==="GOL"?null:SECTOR[p];
 const SETOR={DEF:"A defesa",MID:"O meio-campo",ATK:"O ataque"};
 const nome=p=>p.short||p.name;
 /* ---------- 1. preparação ---------- */
 const encaixa=(eu,eles)=>!!eu&&!!COUNTER[eles]&&COUNTER[eles].includes(eu);
 const meu=()=>{try{return planOf(S.ins,S,true)}catch(e){return null}};
 function prepAntes(){const h=M.opp&&M.opp.hist;if(!h)return null;const k=Object.keys(h).sort((a,b)=>h[b]-h[a]),eu=meu();
  const tot=k.reduce((a,x)=>a+h[x],0)||100,ch=Math.round(k.filter(x=>encaixa(eu,x)).reduce((a,x)=>a+h[x],0)/tot*100);
  const op=Object.keys(PLANS).filter(p=>COUNTER[p]).map(p=>[p,Math.round(k.filter(x=>encaixa(p,x)).reduce((a,x)=>a+h[x],0)/tot*100)]).sort((a,b)=>b[1]-a[1]);return {eu,ch,op}}
 D338.prepAntes=prepAntes;
 /* ---------- 2. função de quem entra ---------- */
 const med=(ps,f)=>{const l=M.opp.slots.filter(z=>z.p&&!z.out&&ps.includes(z.pos));return l.length?l.reduce((a,z)=>a+f(z.p),0)/l.length:60};
 /* devolve {k,n,sec,b,t} ou null: o que p faz entrando na posição pos agora */
 function funcao(p,pos){if(!p||!pos||pos==="GOL"||!canPlay(p,pos))return null;const a=p.a,d=M.gf-M.ga,st=SET(pos);
  if(st==="ATK"||pos==="MEI"){const vz=med(["ZAG","LAT"],q=>q.a.VEL),cz=med(["ZAG","LAT"],q=>q.sta==null?90:q.sta);
   if(st==="ATK"&&d<=1&&a.VEL>=vz+3){const c=cz<74;return {k:"vel",n:"Ganha na corrida",sec:"ATK",b:CF.VEL*(c?CF.CANS:1),t:c?"O ataque rende ainda mais: a zaga deles é mais lenta e está cansada.":"O ataque rende mais: a zaga deles é mais lenta."}}
   if(pos==="ATA"&&d<=0&&a.AER>=med(["ZAG"],q=>q.a.AER)+1)return {k:"ref",n:"Ganha pelo alto",sec:"ATK",b:CF.REF,t:"O ataque rende mais: a zaga deles é pior na bola aérea."}}
  if((pos==="MEI"||pos==="VOL")&&d<=0&&a.PAS>=med(["VOL","MEI"],q=>q.a.PAS)+1)return {k:"mae",n:"Acerta mais passes",sec:"MID",b:CF.MAE,t:"O meio-campo rende mais: o deles passa pior."};
  if((st==="DEF"||pos==="VOL")&&d>0&&a.MAR>=med(["PON","ATA"],q=>q.a.FIN)-4)return {k:"tra",n:"Segura o placar",sec:"DEF",b:CF.TRAVA,t:"A defesa rende mais pra segurar a vantagem."};
  return null}
 D338.funcao=funcao;
 function entrou(){const X=M.d3;const on=S.slots.filter(z=>z.p&&!z.out),ids=on.map(z=>z.p.id);if(!X.ids){X.ids=ids;return}
  for(const z of on){if(X.ids.includes(z.p.id))continue;X.ids.push(z.p.id);if(X.f.length>=CF.FMAX)continue;const f=funcao(z.p,z.pos);if(!f||X.f.some(q=>q.k===f.k&&q.u>M.tick))continue;
   X.f.push({k:f.k,n:f.n,sec:f.sec,b:f.b,u:M.tick+CF.FT});M.log.unshift({m:M.min,c:"good",t:f.n+": "+nome(z.p)+" entrou. "+SETOR[f.sec]+" rende mais por 30 minutos"})}}
 /* ---------- o técnico deles ---------- */
 const nivel=()=>S.tut2?0:S.car?(S.car.ol?1:Math.max(0,Math.min(2,S.car.dif||0))):1;D338.nivel=nivel;
 const meio=()=>S.car||S.mode==="duel"?1:.5;/* Copa e Temporada: metade, pra não mexer na curva delas */
 const pior=()=>{const e=meu();return !!e&&!!COUNTER[e]&&COUNTER[e].includes(M.opp.plan)&&!encaixa(e,M.opp.plan)};
 function rival(){const X=M.d3,n=nivel(),t=M.tick;X.r=X.r||[];const pr=pior()?CF.RP[n]*meio():0;
  if(pr>0&&!(X.rp>0))M.log.unshift({m:M.min,c:"opp",t:"O plano deles encaixa no seu: eles rendem mais enquanto você não mudar"});X.rp=pr;
  if(!CF.RH[n].includes(t))return;const d=M.ga-M.gf,sec=d>0?"DEF":d<0?"ATK":t>=14?"ATK":"MID";if(X.r.some(f=>f.sec===sec&&f.u>t))return;
  X.r.push({sec,b:CF.RT[n]*meio(),u:t+CF.FT});M.log.unshift({m:M.min,c:"opp",t:"O técnico do "+M.opp.name+(sec==="ATK"?" reforçou o ataque pra buscar o jogo":sec==="DEF"?" fechou a defesa pra segurar o resultado":" ganhou o meio-campo")})}
 /* ---------- efeito no time ---------- */
 {const _m=mult;mult=function(T,s){let v=_m.apply(this,arguments);try{if(T===S&&real()&&M.d3&&s.pos!=="GOL"){const X=M.d3;if(X.p>0)v*=1+X.p;const k=SET(s.pos);for(const f of X.f)if(f.u>M.tick-1&&f.sec===k)v*=1+f.b}
   else if(real()&&M.d3&&T===M.opp&&s.pos!=="GOL"){const X=M.d3;if(X.rp>0)v*=1+X.rp;const k=SET(s.pos);for(const f of X.r||[])if(f.u>M.tick-1&&f.sec===k)v*=1+f.b}}catch(e){}return v}}
 {const _st=stepTick;stepTick=function(X,Mx){let eu=false;try{eu=real()&&X===S&&Mx===M;
   if(eu){if(!M.d3){const ok=M.tick===0&&encaixa(meu(),M.opp.plan);M.d3={p:ok?CF.PREP:0,ok,f:[]}}
    entrou();rival()}}catch(e){try{logE(e)}catch(x){}}
  const ch0=eu?M.oppCh||0:0,r=_st.apply(this,arguments);
  try{if(eu&&M.d3&&M.d3.p>0&&((M.oppCh||0)>ch0||M.tick>=CF.PREPMAX)){M.d3.p=0;M.d3.fim=M.min;if(!M.done)M.log.unshift({m:M.min,c:"opp",t:"Eles reagiram ao seu plano: a vantagem da preparação acabou"})}}catch(e){}
  return r}}
 /* ---------- 3. grito com risco ---------- */
 function chance(k){const L=act(S).map(z=>z.p),n=t=>L.filter(p=>p.trait===t).length,d=M.gf-M.ga;let c;
  if(k==="cob")c=(d<0?.74:d===0?.6:.25)-.09*n("Sensível")+.05*n("Líder")+.04*n("Casca grossa")-.03*n("Vaidoso")+.03*n("Chinelinho");
  else if(k==="inc")c=(d<0?.6:d===0?.64:.5)+.04*n("Sensível")+.02*n("Líder")-.04*n("Frio");
  else if(k==="calm")c=(d>0?.78:d===0?.5:.3)+.05*n("Frio")-.07*n("Esquentado")+.02*n("Líder");
  else if(k==="up")c=(d<0?.72:d===0?.55:.35)+.03*n("Líder")+.03*n("Esquentado")-.03*n("Sensível");
  else c=(d>0?.74:d===0?.5:.25)+.04*n("Casca grossa")+.03*n("Líder")-.05*n("Esquentado");
  const mor=L.length?L.reduce((a,p)=>a+(p.moral||0),0)/L.length:0;c+=clamp(mor*.02,-.08,.06);
  if(S.tut2)return 1;return clamp(c,.1,.85)}
 D338.chance=chance;
 const culpa=k=>{const t={cob:"Sensível",calm:"Esquentado",seg:"Esquentado",inc:"Frio",up:"Sensível"}[k],z=act(S).find(q=>q.p.trait===t);return z?nome(z.p):""};
 {const _sd=shoutDo;shoutDo=function(k){if(!real())return _sd.apply(this,arguments);const s0=M.sh,p=chance(k);const r=_sd.apply(this,arguments);
  try{if(M.sh&&M.sh!==s0){const ok=p>=1||Math.random()<p;M.sh.b=ok?CF.OK[k]:CF.NO[k];M.sh.u=M.tick<9?9:18;if(M.shX)M.shX.u=M.sh.u;/* vale até a próxima parada (antes eram 10 minutos e não pesava) */M.sh.ok=ok;const q=ok?"":culpa(k);
    if(!ok&&k==="cob")act(S).forEach(z=>{if(z.p.trait==="Sensível")z.p.moral=(z.p.moral||0)-1});
    M.d3r={k:M.paused+":"+M.min,ok,t:ok?"Pegou! O time respondeu.":"Não pegou."+(q?" "+q+" sentiu.":" O time se confundiu.")};
    const i=M.log.findIndex(l=>/^Beira do campo/.test(l.t));if(i>=0)M.log[i]={m:M.log[i].m,c:ok?"good":"bad",t:"Beira do campo: "+(ok?"o grito pegou, o time respondeu":"o grito não pegou"+(q?", "+q+" sentiu":""))};
    render()}}catch(e){try{logE(e)}catch(x){}}return r}}
 if(typeof shS134==="function"){const _s=shS134;shS134=function(){const b={};try{for(const k in SHTX){b[k]=SHTX[k];const c=Math.round(chance(k)*100);SHTX[k]=c+"% de pegar. "+b[k]}
   let h=_s.apply(this,arguments);if(M.d3r&&M.d3r.k===M.paused+":"+M.min)h=h.replace(/Vale nos 10 minutos depois que a bola rolar\.|Vale até a próxima parada\./,`<b class="d3${M.d3r.ok?"ok":"no"}">${esc(M.d3r.t)}</b> Vale até a próxima parada.`);
   return h.replace(/<small>(\d+% de pegar\.)/g,'<small><b class="d3p">$1</b>')}finally{for(const k in b)SHTX[k]=b[k]}}}
 /* ---------- telas ---------- */
 const nm=k=>PLANS[k][0].toLowerCase();
 function cardPre(){const q=prepAntes();if(!q)return "";const m=q.op[0],bom=q.eu&&q.ch>=m[1]-5;
  return `<div class="card d3C"><h3>Preparação</h3><p>${q.eu?`Seu plano (${esc(nm(q.eu))}) tem <b>${q.ch}% de chance</b> de encaixar no que eles costumam fazer.`:"Você está num plano só seu. Plano pronto que encaixa dá vantagem no começo."}</p>
   <p class="small muted">Acertou: o time rende mais até o técnico deles reagir. ${nivel()?"Caiu no pior encaixe: quem rende mais são eles, até você mudar.":"Errou: não perde nada a mais."}</p>${bom?"":`<button class="btn alt" data-act="plan" data-v="${m[0]}">Trocar pra ${esc(nm(m[0]))} (${m[1]}%)</button>`}</div>`}
 /* 346 (Silvinho): etiqueta que diz o que o jogador faz, explicada uma vez por efeito, com posição e no lugar de quem entra.
    Só texto e apresentação: quem aparece e o efeito são os mesmos da 338. Quem sai é sugestão: o de menor nota na posição, contando o fôlego. */
 function cardFun(){if(M.subs>=MAXSUB)return "";const X=M.d3||{},F=X.f||[],on=F.filter(f=>f.u>M.tick),L=[],G=[],us=[];
  const vag=S.slots.filter(z=>z.p&&!z.out&&z.pos!=="GOL"),vale=z=>ovrAt(z.p,z.pos)-(100-(z.p.sta==null?100:z.p.sta))*.3;
  const card=h=>`<div class="card d3C"><h3>Quem muda o jogo agora</h3>${h}${on.some(f=>!G.some(g=>g.f.k===f.k))?`<p class="small" style="margin-top:8px">Valendo agora: ${on.filter(f=>!G.some(g=>g.f.k===f.k)).map(f=>esc(f.n||"")).join(", ")}.</p>`:""}</div>`;
  if(F.length>=CF.FMAX)return card(`<p class="small muted">Você já usou os ${CF.FMAX} efeitos desta partida. Trocar cansado ainda ajuda no fôlego.</p>`);
  (S.bench||[]).forEach(p=>{if(!p||p.left||p.hurt||p.sus||p.pos[0]==="GOL")return;let b=null,zs=[];for(const z of vag){const f=funcao(p,z.pos);if(!f)continue;if(!b||f.b>b.b){b=f;zs=[z]}else if(f.k===b.k)zs.push(z)}if(b)L.push([p,b,zs])});
  if(!L.length)return card('<p class="small muted">Com este placar, ninguém do banco traz efeito especial. Trocar cansado ainda ajuda no fôlego.</p>');
  L.sort((a,b)=>b[1].b-a[1].b).slice(0,3).forEach(([p,f,zs])=>{const o=zs.slice().sort((a,b)=>vale(a)-vale(b)),z=o.find(q=>!us.includes(q))||o[0];us.push(z);let g=G.find(q=>q.f.k===f.k);if(!g)G.push(g={f,l:[]});g.l.push([p,z])});
  return card(`<p class="small muted">Cada reserva pode ter um efeito diferente se entrar agora. O efeito dura 30 minutos.</p>`+G.map(g=>{const ja=on.some(f=>f.k===g.f.k);
   return `<div class="d3G"><p><span class="d3T">${g.f.n}</span> <span class="small">${esc(g.f.t)}</span></p>${g.l.map(([p,z])=>`<p class="d3J"><b>${esc(nome(p))}</b><span class="small muted">${POSN[z.pos]}, no lugar de ${esc(nome(z.p))}</span></p>`).join("")}${ja?'<p class="small muted">Esse já está valendo. Outro igual não soma.</p>':g.l.length>1?'<p class="small muted">Basta um: dois iguais não somam.</p>':""}</div>`}).join(""))}
 function avisoPrep(){const X=M.d3;if(!X)return "";if(X.rp>0&&pior())return `<p class="d3L no">O plano deles encaixa no seu e eles estão rendendo mais. Mude na Tática.</p>`;if(X.p>0)return `<p class="d3L ok">Preparação certa: seu time rende mais até eles reagirem.</p>`;if(X.ok&&X.fim>=M.min-5)return `<p class="d3L">Eles reagiram ao seu plano. Hora de responder na Tática.</p>`;return ""}
 if(V.pre){const _p=V.pre;V.pre=function(){let h=_p.apply(this,arguments);try{if(M&&M.opp&&!S.tut2&&(ptab==="adv"||ptab==="plano")){const c=cardPre(),i=h.lastIndexOf('<div class="dock">'),j=h.indexOf('<div class="card');if(c)h=j>=0?h.slice(0,j)+c+h.slice(j):i>=0?h.slice(0,i)+c+h.slice(i):h+c}}catch(e){try{logE(e)}catch(x){}}return h}}
 if(V.match){const _v=V.match;V.match=function(){let h=_v.apply(this,arguments);try{if(real()&&["p1","ht","p2","red"].includes(M.paused)&&!S.tut2){
   if(tab==="time"){const c=cardFun(),i=h.search(/<div class="card[^"]*"><h3>Substitui/);if(c)h=i>=0?h.slice(0,i)+c+h.slice(i):h}
   if(tab==="aux"){const a=avisoPrep();if(a)h=h.replace(/(<h3>O que o auxiliar está vendo<\/h3>)/,(m)=>m+a)}}}catch(e){try{logE(e)}catch(x){}}return h}}
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=
  `.d3C p{margin:0 0 8px}.d3C p:last-child{margin-bottom:0}.d3C .btn{margin-top:4px}.d3T{display:inline-block;padding:2px 9px;border-radius:999px;background:rgba(46,230,196,.16);color:#2EE6C4;font-weight:700;font-size:.875rem;margin-right:4px}.d3G{border-top:1px solid rgba(255,255,255,.1);padding-top:10px;margin-top:10px}.d3C .d3J{display:flex;flex-wrap:wrap;gap:0 8px;align-items:baseline}
  .d3p{color:#E9EEF3}.shS .shT b.d3ok,.shS .shT b.d3no{text-transform:none;letter-spacing:0;font-size:inherit;color:#2EE6C4}.shS .shT b.d3no{color:#FF8A7A}.d3L{font-weight:700}.d3L.ok{color:#2EE6C4}.d3L.no{color:#FF8A7A}`;document.head.appendChild(st)}}catch(e){}
})();
