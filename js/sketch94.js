/* sketch 94 (25/nov): primeira experiência como Taça de Pré-Temporada (doc "prancheta-primeira-experiencia-torneio", Marcel, 25/nov).
   Substitui o fluxo do sketch 93 (texto, capitão, trecho, cena solta, resumo). Fica: dicas contextuais, rever as dicas e o passeio, encurtado.
   Regras: grupo de 4 todos contra todos (3 jogos), 3/1/0, desempate por saldo, gols pró, confronto direto e sorteio mostrado na tela.
   1º e 2º fazem a final; 3º e 4º a decisão do 3º lugar. Pênaltis só na 4ª partida. Os jogos dos outros dois times rodam no mesmo motor.
   No máximo 2 intervenções de ensino por jogo; a final não tem nenhuma. Velocidade rápida por padrão. Nada vai pra carreira nem pro duelo. */
/* sketch 96: a Taça é o tutorial e pode ser fácil (Marcel, 26/nov). Força crescente: 1º jogo roteirizado, depois 68, 70 e o grupo decide a 4ª.
   Isso vale só pros times da Taça; a dificuldade do jogo de verdade não muda. */
const TCO=[["Unidos do Teste",72,"retranca","4-4-2"],["Atlético Demonstração",68,"posse","4-2-3-1"],["Real Amistoso",70,"pressao","4-4-2"]];
const TCME="Elástico FC",TCR1=["retranca","area","posse"];
let TC=null;
const tcSpec=i=>{const b=TCO[i];return [b[0],b[1],b[2],b[3],b[0]]};
/* rosto fixo pelo nome: o mesmo adversário tem a mesma cara na abertura e no jogo */
function tcFace(L){L.forEach(p=>{if(p&&!p.fc){const t=Object.assign({},p,{id:hsh(p.name)%100000+1});delete t.fc;p.fc=faceNum(t)}})}
function tcOpp(i){const O=oppOfTeam(teamRead(teamCode(botTeam(tcSpec(i)))).o);try{tcFace(O.slots.map(z=>z.p).concat(O.bench||[]))}catch(e){logE(e)}return O}
const tcNm=i=>i===0?TCME:TCO[i-1][0];
/* jogo entre dois times da IA, no mesmo motor, sem tela */
function tcSim(i,j,ko){const s0=S,m0=M;let r=null;
  try{const A=sOfTeam(teamRead(teamCode(botTeam(tcSpec(i-1)))).o);A.dlDif=1;S=A;const X=startMatch(A,tcOpp(j-1));X.league=!ko;M=X;
    for(let k=0;k<30&&!X.done;k++){X.paused=null;stepTick(A,X)}r={a:i,b:j,ga:X.gf,gb:X.ga,pen:X.pens||"",w:X.pens?(X.win?i:j):null}}
  catch(e){logE(e)}finally{S=s0;M=m0}
  return r||{a:i,b:j,ga:0,gb:0,pen:"",w:null,err:1}}
/* tabela com o desempate do doc */
function tcTab(){const R=TC.res.filter(r=>r.g),T=[0,1,2,3].map(i=>({i,n:tcNm(i),j:0,v:0,e:0,d:0,gp:0,gc:0,pts:0}));
  R.forEach(r=>{const A=T[r.a],B=T[r.b];A.j++;B.j++;A.gp+=r.ga;A.gc+=r.gb;B.gp+=r.gb;B.gc+=r.ga;
    if(r.ga>r.gb){A.v++;B.d++;A.pts+=3}else if(r.ga<r.gb){B.v++;A.d++;B.pts+=3}else{A.e++;B.e++;A.pts++;B.pts++}});
  T.forEach(t=>t.sg=t.gp-t.gc);
  const k=t=>t.pts*1e6+(t.sg+500)*1e3+t.gp,grp={};T.forEach(t=>{(grp[k(t)]=grp[k(t)]||[]).push(t)});
  Object.values(grp).forEach(G=>{if(G.length<2)return;const ids=G.map(t=>t.i);
    G.forEach(t=>{t.hp=0;t.hs=0});R.filter(r=>ids.includes(r.a)&&ids.includes(r.b)).forEach(r=>{const A=T[r.a],B=T[r.b];A.hs+=r.ga-r.gb;B.hs+=r.gb-r.ga;if(r.ga>r.gb)A.hp+=3;else if(r.ga<r.gb)B.hp+=3;else{A.hp++;B.hp++}});
    const hk=t=>t.hp*1e3+t.hs,hg={};G.forEach(t=>{(hg[hk(t)]=hg[hk(t)]||[]).push(t)});
    Object.values(hg).forEach(H=>{if(H.length>1&&R.length===6)H.forEach(t=>t.sorteio=1)})});
  return T.sort((a,b)=>b.pts-a.pts||b.sg-a.sg||b.gp-a.gp||(b.hp||0)-(a.hp||0)||(b.hs||0)-(a.hs||0)||TC.draw[a.i]-TC.draw[b.i])}
const tcEsc=(i,px)=>typeof escH==="function"?escH(tcNm(i),px||28):"";
function tcTabH(){const T=tcTab();return `<table class="tab tcTab"><tr><th></th><th>Time</th><th>P</th><th>J</th><th>SG</th><th>GP</th></tr>${T.map((t,n)=>`<tr class="${t.i===0?"me":""}${n===1?" tcCut":""}"><td><span class="pos">${n+1}</span></td><td><span class="tcTn">${tcEsc(t.i,20)} ${esc(t.n)}</span></td><td><b>${t.pts}</b></td><td>${t.j}</td><td>${t.sg>0?"+":""}${t.sg}</td><td>${t.gp}</td></tr>`).join("")}</table>
 ${T.some(t=>t.sorteio)?`<p class="small muted" style="margin:6px 0 0">Empate total em pontos, saldo, gols e confronto direto: a posição foi definida por sorteio.</p>`:""}
 <p class="small muted" style="margin:6px 0 0">Os 2 primeiros fazem a final. 3º e 4º decidem o 3º lugar.</p>`}
function tcNovo(){const me=teamRead(teamCode(botTeam([TCME,74,"equil","4-3-3",TCME])));if(me.err)return false;
  S=sOfTeam(me.o);S.tut2=1;S.dlDif=1;
  /* ajuste do Silvinho (26/nov, A1): o time de demonstração começa com todo mundo na posição certa.
     Primeiro tenta trocar com um reserva da posição; se não tiver, o jogador passa a ter aquela posição (time de demonstração) */
  S.slots.forEach(z=>{if(!z.p||canPlay(z.p,z.pos))return;const bi=S.bench.findIndex(b=>b&&canPlay(b,z.pos));
    if(bi>=0){const o=z.p;z.p=S.bench[bi];S.bench[bi]=o}else z.p.pos=[z.pos].concat(z.p.pos.filter(x=>x!==z.pos))});const L=S.slots.filter(z=>z.p&&z.pos!=="GOL").map(z=>z.p);
  const tr=[["Líder",3],["Sensível",1],["Esquentado",-2],["Chinelinho",0]];tr.forEach((c,i)=>{const p=L[i*2+1]||L[i];p.trait=c[0];p.moral=c[1];p.pk=1});
  S.cap=(L[1]||L[0]).id;S.vcap=null;Object.assign(S.ins,planIns("equil"));try{setRoles(S)}catch(e){logE(e)}
  TU2=null;TC={step:"abre",round:0,res:[],g:[],draw:[0,1,2,3].map(()=>Math.random()),fast0:fast,ens:[0,0,0,0],plan:null,op0:null,ko:null};fast=true;return true}
function tcEnd(st){if(TC)fast=TC.fast0;clearTimeout(typeof timer!=="undefined"?timer:0);TC=null;tu2Fim(st)}
/* rodada: n=0,1,2 grupo (adversário TCO[n]); n=3 final ou 3º lugar */
const TCSCH=[[1,[2,3]],[2,[1,3]],[3,[1,2]]];
function tcOppIdx(n){if(n<3)return TCSCH[n][0];const T=tcTab(),me=T.findIndex(t=>t.i===0);return me<2?T[1-me].i:T[me===2?3:2].i}
function tcIsFinal(){const T=tcTab();return T.findIndex(t=>t.i===0)<2}
function tcJogo(n,direto){const oi=tcOppIdx(n),O=tcOpp(oi-1);TC.round=n;
  /* pré-temporada: cada jogo começa descansado e sem lesão ou suspensão herdada (os adversários também vêm inteiros) */
  if(S.base)restoreBase(S);S.slots.concat(S.bench.map(p=>({p}))).forEach(z=>{const p=z.p;if(!p)return;p.sta=100;p.hurt=false;p.injN=0;p.unav=0});TC.oi=oi;
  S.dlOpp={h:"tut",n:O.name,bot:1,tc:1};M=startMatch(S,O);M.league=n<3;M.tu2=n+1;
  M.label=n<3?"Taça Pré-Temporada, jogo "+(n+1)+" de 3":tcIsFinal()?"Taça Pré-Temporada, final":"Taça Pré-Temporada, 3º lugar";
  TC.cur={plan0:planOf(S.ins,S,true)||"",plans:[],snap:null};
  if(direto){sfxWhistle(1);M.manualPens=true;saveBase(S);S.ent=entros(S);S.form0=S.form;M.p0=prof(S);M.o0=prof(M.opp);M.cur=null;go("match");loop()}else go("pre")}
const tcSkip=`<button class="chip" data-act="tu2Pular">Pular</button>`;
const tcBan=(t,extra)=>`<div class="card tut tu2 tcBan"><div class="tutH"><b>Taça Pré-Temporada</b>${tcSkip}</div><p style="margin:6px 0 ${extra?"10px":"0"}">${t}</p>${extra||""}</div>`;
const tcPN=k=>k&&PLANS[k]?PLANS[k][0]:"plano próprio";
/* ---------- telas ---------- */
const tcPrev=V.tut2;
V.tut2=function(){if(!TC||!S)return tcPrev.apply(this,arguments);const st=TC.step,top=`<div class="top"><h2>Taça Pré-Temporada</h2>${tcSkip}</div>`;
  if(st==="abre"){const O=TC.o1||(TC.o1=tcOpp(0)),po=prof(O),us=prof(S),hk=Object.keys(O.hist)[0],XI=S.slots.filter(z=>z.p).map(z=>z.p),pk=TC.plan;
    const q=rmOn()||TC.anim;TC.anim=1;
    return top+`<div class="tcAbre${q?" tcQ":""}" data-tcab="1"><div class="tcPack" aria-hidden="true"><span></span></div>
     <p class="tcL">Pré-temporada. 3 jogos e a final.</p>
     <div class="tcEscs">${[0,1,2,3].map(i=>`<span class="${i===0?"me":""}">${tcEsc(i,34)}<small>${esc(typeof nmShort==="function"?nmShort(tcNm(i)):tcNm(i))}</small></span>`).join("")}</div>
     <div class="card tcOp"><div class="rol">${tcEsc(1,40)}<div><p class="muted small" style="margin:0">Jogo 1</p><h3 style="margin:0">${esc(O.name)}</h3></div></div>
      <div class="advG" style="margin-top:8px">${fig(O.star,{tag:"span",sm:true,sub:"o perigo"})}<div><div class="lb">Plano que mais usa</div><p style="margin:2px 0 8px"><b>${esc(PLANS[hk][0])}</b> ${O.hist[hk]}%</p>
       ${duel("Jogo aéreo: seu ataque x zaga deles",us.atkAER,po.zagAER)}${duel("Velocidade: seu ataque x zaga deles",us.atkVEL,po.zagVEL)}${duel("Saída de bola: seu passe x pressão deles",us.build,po.fisAll)}</div></div>
      <div class="lb" style="margin-top:10px">Seu plano</div><div class="tcPl">${TCR1.map(k=>`<button class="chip" data-act="tcPlan" data-v="${k}" aria-pressed="${pk===k}">${esc(PLANS[k][0])}</button>`).join("")}</div>
      ${pk?`<button class="btn" data-act="tcKick" style="margin-top:10px">Começar o jogo</button>`:""}</div>
     <div class="tcXI">${XI.map((p,i)=>`<span class="tcC" style="--d:${i*70}ms"><b>${p.ovr}</b>${faceOf(p)}<i>${esc(p.pos[0])}</i><em>${esc(p.short||p.name)}</em></span>`).join("")}</div></div>`}
  if(st==="taca"){const last=TC.res.filter(r=>r.n===TC.round),me=last.find(r=>r.a===0),n=TC.round+1;
    const rl=r=>`<div class="kv"><span>${esc(tcNm(r.a))} <b>${r.ga} x ${r.gb}</b> ${esc(tcNm(r.b))}${r.pen?" ("+esc(r.pen)+" nos pênaltis)":""}</span></div>`;
    const nx=n<3?`<button class="btn" data-act="tcNext">Jogo ${n+1}: ${esc(tcNm(tcOppIdx(n)))}</button>`:`<button class="btn" data-act="tcNext">${tcIsFinal()?"Jogar a final":"Jogar o 3º lugar"} contra ${esc(tcNm(tcOppIdx(3)))}</button>`;
    const fb=n===1&&TC.fb1?`<div class="card tut tu2 tcBan"><div class="tutH"><b>${TC.g[0]&&TC.g[0].gf>TC.g[0].ga?"Parabéns":"Taça Pré-Temporada"}</b></div><p style="margin:6px 0 0">${esc(TC.fb1)}</p></div>`:"";
    return top+fb+`<div class="card"><h3>Rodada ${n}</h3>${last.map(rl).join("")}</div><div class="card"><h3>Grupo</h3>${tcTabH()}</div><div class="dock">${nx}</div>`}
  if(st==="fim"){const F=TC.res.filter(r=>r.n===3),me=F.find(r=>r.a===0),fin=TC.ko==="final",won=me&&(me.w!=null?me.w===0:me.ga>me.gb);
    const tit=fin?(won?"Campeão da Taça Pré-Temporada":"Vice da Taça Pré-Temporada"):(won?"3º lugar na Taça Pré-Temporada":"4º lugar na Taça Pré-Temporada");
    const outro=F.find(r=>r.a!==0),camp=fin?(won?TCME:tcNm(me.b)):outro?(outro.w!=null?tcNm(outro.w):outro.ga>outro.gb?tcNm(outro.a):tcNm(outro.b)):"";
    const G=TC.g,dec=G.some(g=>g.chg||g.subs||g.talk);
    const lin=(g,i)=>`<li><b>Jogo ${i+1}${i===3?(fin?" (final)":" (3º lugar)"):""}, ${g.gf} x ${g.ga}${g.pen?" ("+esc(g.pen)+" nos pênaltis)":""} contra ${esc(g.op)}:</b> ${esc(g.planos)}${g.chg?", mudou o plano "+pl(g.chg,"vez","vezes"):""}${g.subs?", "+pl(g.subs,"troca","trocas"):""}${g.talk?". "+esc(g.talk):""}.</li>`;
    return top+`<div class="card main ${won?"w":"n"}"><h3>${esc(tit)}</h3>${camp&&!(fin&&won)?`<p class="small" style="margin:0">Campeão: ${esc(camp)}.</p>`:""}</div>
     <div class="card"><h3>O que você fez</h3><ul class="small" style="margin:0 0 8px;padding-left:18px">${G.map(lin).join("")}</ul>
     <p class="small muted" style="margin:0">${dec?"Isso é o que o jogo registrou. O resultado também depende da qualidade dos times e do acaso.":"Você não mexeu em plano, troca ou vestiário durante os jogos: o time jogou com o que foi definido antes."}</p></div>
     <div class="dock"><button class="btn" data-act="tcCarr">Começar sua carreira</button></div>`}
  return top};
/* ---------- ações ---------- */
{const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="tu2Start"){clearTimeout(typeof timer!=="undefined"?timer:0);if(tcNovo())go("tut2");return true}
  if(a==="tu2Pular"&&TC){tcEnd("pulado");fmsg="";go("home");return true}
  if(a==="tcPlan"&&TC){TC.plan=v;Object.assign(S.ins,planIns(v));try{setRoles(S)}catch(e){logE(e)}TC.ens[0]=1;render();return true}
  if(a==="tcKick"&&TC){if(!TC.plan)return true;tcJogo(0,true);return true}
  if(a==="tcNext"&&TC){tcJogo(TC.round+1,false);return true}
  if(a==="tcCarr"&&TC){tcEnd("feito");TU2T=0;go("home");try{setTimeout(()=>{const e=document.querySelector(TU2TOUR[0][0]);if(e&&e.scrollIntoView)e.scrollIntoView({block:"center"})},60)}catch(e){logE(e)}return true}
  if(a==="mode"&&TU2T!=null){TU2T=null}
  return _ca(a,v,b)}}
/* ---------- ensino dentro do jogo (máximo 2 por jogo; a final não tem) ---------- */
function tcTeach(){if(!TC||!M||!M.tu2||!M.paused||M.alert)return "";const n=TC.round,c=TC.cur,pz=M.paused,key=n+":"+pz;
  if(TC.shown&&TC.shown[key])return TC.shown[key];let t="",x="";
  if(n===0&&pz==="ht")t=M.gf<M.ga?"Você está perdendo. É no intervalo que se vira um jogo: mude o plano ou a formação na aba Tática, ou faça uma substituição no Elenco. Depois, volte pro jogo.":"Intervalo. Se quiser mudar o jogo, a aba Tática troca plano e formação, e o Elenco faz substituições.";
  if(n===0&&pz==="p2"&&M.tcH){const h=M.tcH,d=(a,b)=>"+"+String(Math.round((a-b)*10)/10).replace(".",",");
    t=M.tcVira?`Sua mudança no intervalo está funcionando: desde então, jogadas criadas ${M.stats.shU-h.shU} x ${M.stats.shT-h.shT} e gol esperado ${d(M.xgf,h.xgf)} x ${d(M.xga,h.xga)}. Placar: ${M.gf} x ${M.ga}.`:`Você não mexeu no intervalo. Desde então: jogadas criadas ${M.stats.shU-h.shU} x ${M.stats.shT-h.shT}. Ainda dá tempo de mudar na aba Tática ou no Elenco.`;
    TC.ens[0]=Math.min(TC.ens[0],1)}
  if(n===1&&pz==="p1"){c.snap={shU:M.stats.shU,shT:M.stats.shT,xgf:M.xgf,xga:M.xga,plan:planOf(S.ins,S,true)||""};
    const ch=(M.log||[]).filter(l=>l.c==="opp"&&!/^Olheiro/.test(l.t)).map(l=>l.t);
    t=ch.length?"O adversário reagiu: "+ch[0].replace("O técnico do "+M.opp.name,"o técnico deles")+". Responder ou manter? O auxiliar aconselha, quem decide é você.":"O adversário não mudou nada até aqui. Confira os números do auxiliar: se está funcionando, manter também é decisão."}
  if(n===1&&pz==="ht"&&c.snap){const s=c.snap,p=planOf(S.ins,S,true)||"",d=(a,b)=>"+"+String(Math.round((a-b)*10)/10).replace(".",",");
    t=`Desde a parada dos 25': jogadas criadas ${M.stats.shU-s.shU} x ${M.stats.shT-s.shT}, gol esperado ${d(M.xgf,s.xgf)} x ${d(M.xga,s.xga)}. Você ${p!==s.plan?"mudou para "+tcPN(p).toLowerCase():"manteve o "+tcPN(p).toLowerCase()}.`}
  if(n===2&&pz==="ht"){t="Intervalo. No Vestiário dá pra falar com o grupo ou com um jogador só. O perfil e a moral de cada um aparecem: cada jogador tem um jeito.";x=`<button class="chip" data-act="tab" data-v="vest">Abrir o Vestiário</button>`}
  if(n===2&&pz==="p2"){const tz=act(S).filter(s=>s.pos!=="GOL").sort((a,b)=>a.p.sta-b.p.sta)[0];
    if(tz){t=`Fôlego: ${tz.p.name} está com ${Math.round(tz.p.sta)}%, o mais cansado do time. Trocar ele, trocar outro ou manter? Restam ${MAXSUB-M.subs} substituições.`;x=`<button class="chip" data-act="tab" data-v="time">Abrir o Elenco</button>`}}
  if(!t||TC.ens[n]>=2)return "";TC.ens[n]++;const h=tcBan(esc(t),x);(TC.shown=TC.shown||{})[key]=h;return h}
{const _vm=V.match;V.match=function(){const h=_vm.apply(this,arguments);if(!TC||!M||!M.tu2||(typeof fx!=="undefined"&&fx))return h;let c="";try{c=tcTeach()}catch(e){logE(e)}
  if(!c)return h;const k=h.indexOf('<div class="tabs');return k>=0?h.slice(0,k)+c+h.slice(k):c+h}}
{const _vp=V.pre;V.pre=function(){const h=_vp.apply(this,arguments);if(!TC||!M||!M.tu2)return h;
  return h.replace(/(<div class="top">[\s\S]*?<\/div>)/,`$1<p class="small tcPre">${M.tu2===4?"Sem dicas agora: é com você.":"Ajuste o que quiser e comece."} ${tcSkip}</p>`)}}
/* ajuste do Silvinho (26/nov, A2): no 1º jogo da Taça o time começa perdendo e, se o jogador mexer no intervalo
   (plano, formação, ajuste fino ou substituição), o 2º tempo vira. Só no 1º jogo; os outros ficam abertos.
   Como: força de finalização do motor (A.tf) e, se o acaso não resolver, um lance a mais pelo próprio motor (attack). */
const tcSnap=X=>JSON.stringify([X.form,X.ins,X.slots.map(z=>z.p&&z.p.id)]);
function tcForce(us,alvo,livre){const A=us?S:M.opp,D=us?M.opp:S,t0=A.tf;A.tf=8;try{/* livre: gol de bola rolando, do jeito do plano do time (antes era sempre falta direta, e a análise do jogo falava em bola parada) */
  if(livre)for(let k=0;k<40&&!alvo();k++){const p0=M.pkC;attack(A,D,prof(A),prof(D),M,us,M.min-R(0,3));if(M.pkC&&!p0)M.pkC=null}
  for(let k=0;k<40&&!alvo();k++)attack(A,D,prof(A),prof(D),M,us,M.min-R(0,3),"fk")}finally{A.tf=t0}}
{const _st1=stepTick;stepTick=function(X,Mm){if(!(TC&&Mm&&Mm.tu2===1&&X===S))return _st1.apply(this,arguments);
  const O=Mm.opp,t=Mm.tick+1;
  if(t===10&&Mm.tcHt!=null)Mm.tcVira=tcSnap(S)!==Mm.tcHt;
  if(t<=9){S.tf=0.15;O.tf=Mm.ga>0?0.12:0.5}else if(Mm.tcVira){S.tf=Mm.gf>Mm.ga?0.6:2.6;O.tf=t>=15?0.05:0.12}else{S.tf=1;O.tf=1}
  const r=_st1.apply(this,arguments);
  try{if(t===3&&Mm.ga===0)tcForce(false,()=>Mm.ga>0,1);
    if(t===8&&Mm.gf>=Mm.ga){const g=Mm.gf;tcForce(false,()=>Mm.ga>g,1)}
    if(t===9&&Mm.gf>=Mm.ga)tcForce(false,()=>Mm.ga>Mm.gf,1); /* o intervalo é sempre perdendo: é a aula */
    if(t===9){Mm.tcHt=tcSnap(S);Mm.tcH={shU:Mm.stats.shU,shT:Mm.stats.shT,xgf:Mm.xgf,xga:Mm.xga,gf:Mm.gf,ga:Mm.ga,form:S.form,plan:planOf(S.ins,S,true)||"",subs:Mm.subs||0}}
    if(t===10)Mm.tcAf={form:S.form,plan:planOf(S.ins,S,true)||"",subs:Mm.subs||0};
    /* 21/dez (Marcel): quem perde vai pra cima, quem ganha fecha. A virada sai antes dos 70', pra dar tempo de ensinar a segunda metade */
    if(Mm.tcVira&&t>=11&&t<=13&&Mm.gf<=Mm.ga&&(t!==12||Mm.gf<Mm.ga)){const g=Mm.gf;tcForce(true,()=>Mm.gf>g,1)}
    if(Mm.tcVira&&t===14&&Mm.gf>Mm.ga&&!Mm.done){O.plan="pressao";O.ins=planIns("pressao");setRoles(O);O.fixed=[];Mm.log.unshift({m:Mm.min,c:"opp",t:"O técnico do "+O.name+" precisa do empate e mandou o time pra cima: agora vêm na pressão alta"})}
    if(Mm.tcVira&&t>=16&&Mm.gf<=Mm.ga)tcForce(true,()=>Mm.gf>Mm.ga)}catch(e){logE(e)}
  if(Mm.done||t>=18){S.tf=1;O.tf=1}
  return r}}
/* conta as mudanças de plano de cada jogo */
{const _st=stepTick;stepTick=function(X,Mm){try{if(TC&&Mm&&Mm.tu2&&X===S&&!Mm.paused&&TC.cur){const p=planOf(X.ins,X,true)||"livre",L=TC.cur.plans;if(L[L.length-1]!==p)L.push(p)}}catch(e){logE(e)}return _st.apply(this,arguments)}}
/* fim de cada partida: guarda, roda o outro jogo da rodada e volta pra Taça */
{const _de=dlEnd;dlEnd=function(){const op=S&&S.dlOpp;if(!op||!op.tc||!TC)return _de.apply(this,arguments);const n=TC.round,oi=TC.oi;
  const pls=TC.cur.plans.length?TC.cur.plans:[TC.cur.plan0||"livre"],nm=k=>k==="livre"?"plano ajustado à mão":tcPN(k);
  if(n===0){const h=M.tcH;let fb="";
    if(h){const mud=[];const af=M.tcAf||{form:S.form,plan:planOf(S.ins,S,true)||"",subs:M.subs||0};if(af.form!==h.form)mud.push("a formação para "+af.form);const p=af.plan,pf=planOf(S.ins,S,true)||"";if(p!==h.plan)mud.push(p?"o plano para "+tcPN(p).toLowerCase():"o ajuste fino do plano");if(af.subs>h.subs)mud.push(pl(af.subs-h.subs,"substituição","substituições"));const fecho=pf==="retranca"&&p!=="retranca"?" Na frente, fechou o time com retranca e contra-ataque pra segurar.":"";
      if(M.tcVira&&!mud.length)mud.push("o ajuste fino do time");
      fb=M.tcVira?`Você virou o jogo. No intervalo você mudou ${mud.join(" e ")}.${fecho} Do intervalo até o fim: ${M.stats.shU-h.shU} jogadas criadas contra ${M.stats.shT-h.shT}, e o placar foi de ${h.gf} x ${h.ga} para ${M.gf} x ${M.ga}. Perdendo, vá pra cima. Ganhando, feche a casa.`
        :`Você não mexeu no intervalo e o placar foi de ${h.gf} x ${h.ga} para ${M.gf} x ${M.ga}. Na próxima, use o intervalo: a aba Tática e o Elenco são onde se vira um jogo.`}
    TC.fb1=fb}
  TC.g[n]={gf:M.gf,ga:M.ga,pen:M.pens||"",op:tcNm(oi),planos:pls.map(nm).join(" → "),chg:Math.max(0,pls.length-1),subs:M.subs||0,talk:M.talkNote||""};
  TC.res.push({n,g:n<3,a:0,b:oi,ga:M.gf,gb:M.ga,pen:M.pens||"",w:M.pens?(M.win?0:oi):null});
  if(n<3){const pr=TCSCH[n][1],r=tcSim(pr[0],pr[1],false);r.n=n;r.g=1;TC.res.push(r)}
  else{TC.ko=TC.ko||"x";const T=tcTab(),me=T.findIndex(t=>t.i===0),ou=me<2?[T[2].i,T[3].i]:[T[0].i,T[1].i],r=tcSim(ou[0],ou[1],true);r.n=3;TC.res.push(r)}
  M=null;S.dlOpp=null;TC.cur=null;TC.step=n<3?"taca":"fim";go("tut2")}}
{const _ns=tcJogo;tcJogo=function(n,d){if(n===3)TC.ko=tcIsFinal()?"final":"3o";return _ns(n,d)}}
{const _cta=cta;cta=function(){if(TC&&S&&S.dlOpp&&S.dlOpp.tc)return `<button class="btn" data-act="dlEnd">${TC.round<3?"Ver o grupo":"Ver o fim da Taça"}</button>`;return _cta()}}
/* animação do pacote: tocar em qualquer lugar da abertura termina a animação */
if(typeof document!=="undefined")document.addEventListener("pointerdown",e=>{const a=e.target&&e.target.closest&&e.target.closest("[data-tcab]");if(a)a.classList.add("tcQ")},true);
/* ---------- passeio curto e lições ---------- */
TU2TOUR.splice(0,TU2TOUR.length,['[data-act="mode"][data-v="carr"]',"Essa é a sua casa. A Carreira é o coração do jogo: clube, mercado e anos de história."],
 ['[data-act="ljOpen"]',"A loja: camisas, escudos e o pacote grátis do dia. Nada que compre vitória."],
 ['[data-act="cqOpen"]',"Conquistas valem pra qualquer carreira e ficam neste aparelho."],
 ['[data-act="tu2Rev"]',"As dicas da Taça ficam aqui pra rever."]);
TU2LIC.splice(0,TU2LIC.length,["Perdendo ou ganhando","Quem está atrás precisa propor o jogo: posse de bola, pressão ou bola na área. Retranca e contra-ataque é arma de quem está na frente, ou empatado contra um time que se lança."],["Ler o adversário","Antes do jogo, veja o plano que ele mais usa e os números de cada setor. São pistas, não resposta pronta."],
 ["Reagir ou manter","O adversário pode mudar durante o jogo. O auxiliar aconselha; quem decide é você. Manter também é decisão."],
 ["Fôlego e trocas","Na parada, a aba Elenco mostra o fôlego de cada um. Você tem 5 substituições."],
 ["Vestiário","No intervalo, fale com o grupo ou com um jogador. Cada um reage do seu jeito, e repetir a mesma fala perde efeito."],
 ["Capitão","A braçadeira depende do perfil e da moral de quem usa. Isso aparece no Vestiário."]);
{const _vh=V.home;V.home=function(){let h=_vh.apply(this,arguments);
  h=h.replace("Faça o tutorial: 5 minutos jogando com um time de demonstração.","Jogue a Taça de Pré-Temporada: 3 jogos e a final com um time de demonstração.").replace(">Fazer o tutorial<",">Jogar a Taça<");
  /* a oferta ficava presa atrás da capa (inserida no primeiro </div>, dentro do heroArt): agora vai logo abaixo da capa */
  {const m=h.match(/<div class="card main tu2Ofe">[\s\S]*?<\/div><\/div>/);if(m){h=h.replace(m[0],"");const k=h.indexOf('data-act="snd"'),j=k>=0?h.lastIndexOf("<div",k):-1;h=j>=0?h.slice(0,j)+m[0]+h.slice(j):h}}
  if(TU2T===TU2TOUR.length-1)h=h.replace(/<button class="btn" data-act="tu2TNext">[^<]*<\/button>/,`<button class="btn" data-act="mode" data-v="carr">Começar a carreira</button><button class="btn alt" data-act="tu2TNext">Depois</button>`);
  return h}}
{const _vr=V.tut2rev;V.tut2rev=function(){return _vr.apply(this,arguments).replace("Fazer o tutorial de novo","Jogar a Taça de novo").replace("<h2>Dicas do tutorial</h2>","<h2>Dicas da Taça</h2>")}}
/* as 8 dicas antigas da tela inicial saem: a Taça e as dicas contextuais tomam o lugar */
try{const t=tutSt();if(!t.off){t.off=true;tutSave(t)}}catch(e){logE(e)}
/* primeira vez de verdade (nenhum jogo salvo): a Taça abre sozinha */
try{const o=tu2Load();if(!o.st&&typeof scr!=="undefined"&&scr==="home"&&!(typeof navigator!=="undefined"&&navigator.webdriver)&&!SMODES.some(m=>loadSave(m))){if(tcNovo())go("tut2")}else if(typeof scr!=="undefined"&&scr==="home")render()}catch(e){logE(e)}
