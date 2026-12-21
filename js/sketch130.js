/* sketch 130 (08/dez): pedidos do Marcel.
   1) Demissão em qualquer momento da temporada (média e difícil; nunca na fácil), só depois de 12 jogos no comando.
      Antes vem o ultimato. Na hora H nunca é sem volta: salve com anúncio, verba de emergência ou fato novo
      dão rodadas de folga pra virar. Cada salve uma vez por temporada.
   2) Sem clube: candidatura e convites a qualquer momento. Assumir no meio do ano: o clube novo entra com a
      tabela andando (as rodadas que já passaram são simuladas), meta de curto prazo e renovação se cumprir.
   3) Com clube: clube que demitiu o técnico pode te chamar no meio do ano, e dá pra se candidatar às vagas.
   4) Pacote do começo do ano: sai o veterano de fora, ficam só os da base.
   5) Coletiva: cobrar com ressalva que tira a culpa do grupo ("mas o pênalti não marcado mudou o jogo",
      "mas o time jogou bem") não é cobrança injusta ao grupo. Vira proteção. */

const FIREMIN=12,FIREHOT=5,ULTHOT=3,HOLDR=3;
const jobOn=car=>!!car&&!car.ol&&(car.dif||0)>=1&&!(typeof isOwner==="function"&&isOwner(car));
function gpcOf(car){if(car.gpcC!==car.me){car.gpcC=car.me;car.gpc=car.gpc==null&&car.year>1?FIREMIN:0}return car.gpc||0}
function myPos(S){try{return standing(S.season).findIndex(r=>r.me)+1}catch(e){return 0}}
function lgPlayed(T){return T.cal.slice(0,T.step).filter(e=>e.type==="liga").length}
const rescUsed=car=>(car.resc&&car.resc.y===car.year)?car.resc:(car.resc={y:car.year,ad:0,buy:0,fato:0});

/* pressão por rodada da liga */
{const _cr=carRound;carRound=function(S,T,M,ev){const r=_cr.apply(this,arguments);try{const car=S&&S.car;if(!car||car.ol)return r;gpcOf(car);
  if(!ev||ev.type!=="liga"||!jobOn(car))return r;const pos=myPos(S),goal=car.goal||8,bad=M.win===false||pos>=goal+4,good=M.win===true&&pos<goal+4;
  car.hot=Math.max(0,(car.hot||0)+(bad?1:good?-1:0));if(car.hold>0){car.hold--;return r}
  if(car.gpc<FIREMIN)return r;
  if(car.hot>=FIREHOT&&pos>=goal+3&&!car.fire){car.fire={y:car.year,pos,goal};bibNews(car,"Reunião de emergência no "+car.me+": a diretoria quer a cabeça do técnico")}
  else if(car.hot>=ULTHOT&&!car.ult){car.ult={y:car.year};bibNews(car,"Ultimato no "+car.me+": diretoria cobra resultado já")}
  if(car.hot<ULTHOT)car.ult=null}catch(e){logE(e)}return r}}

{const _am=afterMatch;afterMatch=function(S){const r=_am.apply(this,arguments);try{const car=S&&S.car;if(car&&!car.ol&&S.mode==="carr"&&S.season&&!car.natRun){car.gpc=gpcOf(car)+1}}catch(e){}return r}}
/* salves */
function rescDo(S,k){const car=S.car,u=rescUsed(car);if(!car.fire||u[k])return;
  const give=()=>{u[k]=1;car.fire=null;car.hold=HOLDR+(k==="buy"?1:0);car.hot=ULTHOT;
    if(k==="ad"){squad(S).forEach(p=>{p.moral=clamp((p.moral||0)+1.5,-5,5)});fmsg="A diretoria te deu mais "+car.hold+" jogos. O grupo sentiu o recado e a moral subiu."}
    if(k==="buy"){const v=Math.round(Math.max(car.cota||0,(car.cash0||car.cash||0)*0.12));car.cash+=v;fmsg="Verba de emergência: "+money(v)+" no caixa e mais "+car.hold+" jogos pra virar. A janela aberta é a hora de reforçar."}
    if(k==="fato"){squad(S).forEach(p=>{p.moral=clamp((p.moral||0)+(p.trait==="Sensível"?1:2),-5,5)});fmsg="Fato novo no vestiário: concentração fechada e conversa franca. Moral lá em cima e mais "+car.hold+" jogos."}
    bibNews(car,"Fica! A diretoria do "+car.me+" banca o técnico por mais "+car.hold+" jogos");if(typeof save==="function")save();render()};
  if(k==="ad"&&typeof rwAd==="function"){rwAd("salve",give);return}give()}
function fireNow(S){const car=S.car,T=S.season;car.job={st:"sem",from:car.me,r0:lgPlayed(T),w:0,y:car.year,offs:null};car.fire=null;car.ult=null;car.hot=0;
  bibNews(car,car.me+" demite o técnico. Fim de uma era?");jobOffs(S,true);if(typeof save==="function")save();render()}

/* vagas e convites */
function vacList(S){const car=S.car,W=car.world,out=[];W.forEach((L,d)=>{if(Math.abs(d-car.div)>1)return;L.forEach(c=>{if(c.n===car.me)return;const x=(car.rv||{})[c.n];if(x&&x.g>0&&x.fy===car.year)out.push({n:c.n,d})})});return out.slice(0,6)}
function jobGoal(car,d,n){try{const rk=carRank(car.world,d,n);return goalOf(rk)}catch(e){return 10}}
function jobOffs(S,fired){const car=S.car,j=car.job;let o=[];try{o=carOffers(car,car.div,fired).map(x=>Object.assign({},x,{via:"conv"}))}catch(e){}
  vacList(S).forEach(v=>{if(!o.some(x=>x.n===v.n)&&Math.random()<0.5)o.push({n:v.n,d:v.d,rank:carRank(car.world,v.d,v.n),goal:jobGoal(car,v.d,v.n),via:"conv"})});
  if(j)j.offs=o.slice(0,3);return o}
function applyTo(S,n,d){const car=S.car,rk=carRank(car.world,d,n),need=(car.div-d)*0.18+(10-Math.min(10,rk))*0.03,ch=clamp(0.75-need+(car.rep||0)*0.02,0.1,0.9);
  if(Math.random()<ch){const o={n,d,rank:rk,goal:jobGoal(car,d,n),via:"cand"};return o}return null}

/* assumir no meio do ano */
function midJoin(S,o){const car=S.car,T=S.season,r0=car.job?car.job.r0+car.job.w:lgPlayed(T),y=car.year;const N=carJoin(S,o);const c2=N.car;c2.year=y;c2.midJ={r:r0,goal:o.goal};c2.job=null;c2.gpcC=o.n;c2.gpc=0;c2.hot=0;c2.hold=0;c2.fire=null;c2.ult=null;
  return N}
{const _cs=carSeason;carSeason=function(S){const r=_cs.apply(this,arguments);try{const car=S.car,J=car&&car.midJ;if(J){const T=S.season;let done=0;
  for(const k in T.ko||{})if(T.ko[k]&&!T.ko[k].dummy)T.ko[k].alive=false;if(T.cup)T.cup.alive=false;
  const me=T.tab[0];if(me.str==null)me.str=S.slots.filter(z=>z.p).reduce((a,z)=>a+ovrAt(z.p,z.pos),0)/11;
  /* J.last (desafio da semana): simula tudo menos as últimas J.last rodadas da liga, seja qual for o tamanho dela (21/dez) */
  if(J.last){const nL=T.cal.filter(e=>e.type==="liga").length;J.r=Math.max(0,nL-J.last)}
  let g=0;while(T.step<T.cal.length&&done<J.r&&g++<400){const e=T.cal[T.step];
    if(e.type==="liga"){e.pairs.forEach(([i,j])=>{const a=T.tab[i],b=T.tab[j],sp=simLg(T,i,j,e);addRes(a,b,sp[0],sp[1])});done++;T.step++}
    else{const s0=T.step;seasonEvent(T,S);if(T.step===s0)T.step++}}
  const pos=standing(T).findIndex(x=>x.me)+1,n=T.tab.length;car.goal=Math.max(1,Math.min(n-3,pos-2));car.midJ=null;
  car.midG={y:car.year,goal:car.goal,from:pos};
  T.last=["Você assumiu o "+car.me+" com a temporada andando: "+pos+"º com "+T.tab[0].pts+" pontos. Meta até o fim do ano: terminar em "+car.goal+"º ou melhor. Se cumprir, o contrato é renovado. As copas deste ano já tinham passado pra ele."];
  bibNews(car,"Novo técnico no "+car.me+": chega com a missão de subir pro "+car.goal+"º lugar")}}catch(e){logE(e)}return r}}

/* convite no meio do ano quando um rival demite */
{const _bn=bibNews;bibNews=function(car,t){const r=_bn.apply(this,arguments);try{if(car&&!car.ol&&!car.job&&!car.midOff&&/demite|manda .* embora|Fim da linha/.test(t)&&!/\(/.test(t)&&(car.rep||0)>=2&&Math.random()<0.3){
  const n=(car.world||[]).flat().find(c=>c.n!==car.me&&t.indexOf(c.n)>=0);if(n){const d=car.world.findIndex(L=>L.includes(n));if(d<=car.div)car.midOff={n:n.n,d,rank:carRank(car.world,d,n.n),goal:jobGoal(car,d,n.n),y:car.year}}}}catch(e){}return r}}

/* telas */
function fireH(S){const car=S.car,u=rescUsed(car),f=car.fire,prem=typeof ljLoad==="function"&&ljLoad().prem;
  return `<div class="card main l frC"><h3>A diretoria decidiu te demitir</h3><p style="margin:0 0 8px">${car.gpc} jogos no comando, ${f.pos}º lugar com meta de ${f.goal}º. O presidente chamou pra uma conversa. Ainda dá pra virar a mesa:</p>
   <div class="frO">${!u.ad?`<button class="btn" data-act="rescAd">${prem?"Premium: ganhar mais "+HOLDR+" jogos":"Assistir anúncio: mais "+HOLDR+" jogos e moral do grupo"}</button>`:""}
   ${!u.buy?`<button class="btn alt" data-act="rescBuy">Verba de emergência: dinheiro no caixa e mais ${HOLDR+1} jogos</button><p class="small muted" style="margin:2px 0 6px">No app isso é uma compra. No teste sai de graça.</p>`:""}
   ${!u.fato?`<button class="btn alt" data-act="rescFato">Fato novo no vestiário: moral lá em cima e mais ${HOLDR} jogos</button>`:""}
   <button class="btn alt" data-act="rescNo">Aceitar a demissão</button></div></div>`}
function ultH(S){const car=S.car;return `<div class="card ultC"><b>Ultimato da diretoria.</b> <span class="small">A paciência acabou: mais derrotas e a conversa vai ser outra. Você está no comando há ${car.gpc} jogos (a partir de ${FIREMIN} a demissão pode acontecer).</span></div>`}
function offH(o,btn){return `<div class="kv jobO"><b>${esc(o.n)}</b> <span class="small muted">${esc(typeof divNm==="function"?divNm((S.car&&S.car.pais)||"BR",o.d):(DIVN[o.d]||""))} · ${o.rank}ª força · meta ${o.goal}º</span>${btn}</div>`}
function jobH(S){const car=S.car,j=car.job,offs=j.offs||[],vac=vacList(S).filter(v=>!offs.some(o=>o.n===v.n));
  return `<div class="top"><h2>Sem clube</h2></div><div class="card main"><h3>Você está sem clube</h3><p style="margin:0">Saiu do ${esc(j.from)} na rodada ${j.r0}. ${j.w?"Faz "+pl(j.w,"semana","semanas")+" que você espera.":""} Dá pra assumir um clube a qualquer momento: ele entra com a tabela andando, meta curta e renovação se cumprir.</p></div>
   ${car.jmsg?`<p class="small planst fb">${esc(car.jmsg)}</p>`:""}
   <div class="card"><h3>Convites</h3>${offs.length?offs.map((o,i)=>offH(o,`<button class="chip" data-act="jobTake" data-i="${i}">Assumir</button>`)).join(""):`<p class="small muted">Nenhum convite agora.</p>`}</div>
   <div class="card"><h3>Vagas abertas</h3>${vac.length?vac.map(v=>offH({n:v.n,d:v.d,rank:carRank(car.world,v.d,v.n),goal:jobGoal(car,v.d,v.n)},`<button class="chip" data-act="jobApply" data-v="${esc(v.n)}" data-i="${v.d}">Me candidatar</button>`)).join(""):`<p class="small muted">Nenhuma vaga aberta agora. Esperar uma semana faz o mercado de técnicos andar.</p>`}</div>
   <div class="dock"><button class="btn" data-act="jobWait">Esperar uma semana</button><button class="btn alt" data-act="exitSave" style="margin-top:8px">Salvar e sair</button></div>`}
function midOffH(S){const o=S.car.midOff;return `<div class="card main l"><h3>Convite: ${esc(o.n)}</h3><p style="margin:0 0 8px">O clube acabou de demitir o técnico e quer você agora. Meta até o fim do ano: ${o.goal}º lugar; cumprindo, o contrato é renovado. Se aceitar, você deixa o ${esc(S.car.me)} hoje.</p><div class="row"><button class="btn" data-act="midYes">Aceitar</button><button class="btn alt" data-act="midNo">Recusar</button></div></div>`}
function vacCardH(S){const car=S.car,v=vacList(S);if(!v.length||car.job)return "";return `<div class="card"><h3 style="margin:0 0 6px">Vagas de técnico</h3><p class="small muted" style="margin:0 0 6px">Clubes que demitiram o técnico este ano. Se a candidatura for aceita, vira convite.</p>${v.map(x=>offH({n:x.n,d:x.d,rank:carRank(car.world,x.d,x.n),goal:jobGoal(car,x.d,x.n)},`<button class="chip" data-act="jobApply" data-v="${esc(x.n)}" data-i="${x.d}">Me candidatar</button>`)).join("")}</div>`}

{const _vh=V.hub;V.hub=function(){try{if(S&&S.car&&S.car.job&&S.car.job.st==="sem"&&!S.car.ol)return jobH(S)}catch(e){logE(e)}let h=_vh.apply(this,arguments);try{if(!S||!S.car||!S.season||S.car.ol)return h;const car=S.car;
  if(htab==="jogo"){let c="";if(car.fire)c+=fireH(S);else if(car.midOff&&car.midOff.y===car.year)c+=midOffH(S);if(car.ult&&!car.fire)c+=ultH(S);if(c)h=nvTop128(h,c);
    if(car.fire)h=h.replace(/<div class="dock">[\s\S]*?<\/div>(?=[\s\S]*<nav class="nvNav")/,'<div class="dock"><button class="btn" disabled>Decida com a diretoria primeiro</button></div>')}
  if(htab==="car"){const v=vacCardH(S);if(v)h=nvTop128(h,v)}}catch(e){logE(e)}return h}}
{const _c=clubAct;clubAct=function(a,v,b){const car=S&&S.car;if(!car)return _c.apply(this,arguments);const i=b&&b.dataset?+b.dataset.i:NaN;
  if(a==="rescAd"){rescDo(S,"ad");return true}if(a==="rescBuy"){rescDo(S,"buy");return true}if(a==="rescFato"){rescDo(S,"fato");return true}
  if(a==="rescNo"){fireNow(S);return true}
  if(a==="jobWait"&&car.job){car.job.w++;car.jmsg="";jobOffs(S,false);if(typeof save==="function")save();render();return true}
  if(a==="jobApply"){const o=applyTo(S,v,i);if(car.job){if(o){car.job.offs=(car.job.offs||[]).filter(x=>x.n!==o.n).concat(o);car.jmsg="O "+v+" topou conversar. O convite está na lista."}else car.jmsg="O "+v+" preferiu outro nome."}
    else{if(o){car.midOff=Object.assign(o,{y:car.year});fmsg="O "+v+" aceitou sua candidatura. O convite está no Início."}else fmsg="O "+v+" preferiu outro nome."}
    if(typeof save==="function")save();render();return true}
  if(a==="jobTake"&&car.job){const o=(car.job.offs||[])[i];if(!o)return true;S=midJoin(S,o);M=null;if(typeof save==="function")save();go("draft");return true}
  if(a==="midYes"&&car.midOff){const o=car.midOff;car.midOff=null;S=midJoin(S,o);M=null;if(typeof save==="function")save();go("draft");return true}
  if(a==="midNo"){car.midOff=null;render();return true}
  return _c.apply(this,arguments)}}

/* pacote do começo do ano: só a base */
{const _mw=mkWindow;mkWindow=function(S){const w=_mw.apply(this,arguments);try{if(w&&w.packs&&w.packs.some(p=>p.k==="base"))w.packs=w.packs.filter(p=>p.k!=="ref")}catch(e){logE(e)}return w}}

/* coletiva: cobrar com ressalva que tira a culpa do grupo vira proteção */
{const _pg=prGo;prGo=function(S,M,P){let sw=false;try{if(P&&!P.done&&P.t==="cob"&&P.a!=="eu"&&P.r&&["juiz","bem"].includes(P.r)&&PRR[P.r]&&PRR[P.r].t){const F=prFacts(S,M);
  if(PRR[P.r].t(F)){const tg=P.a==="jog"?capAll(S).filter(x=>x.id===P.pid):null,fair=tg?((tg[0]||{}).nota||6)<6:P.a&&PRSEC[P.a]?(P.a==="def"?F.nDef:F.nAtk)<6.2:F.nAll<6.2;if(!fair){P.s0=prSay(S,P);P.t="prot";P.s1=prSay(S,P);sw=true}}}}catch(e){}
  let r;try{r=_pg.apply(this,arguments)}finally{if(sw)P.t="cob"}
  try{if(sw&&typeof r==="string"&&P.s1&&P.s0)r=r.split(P.s1).join(P.s0);if(sw&&typeof r==="string")r=r.replace(/sentiu o apoio/,P.r==="juiz"?"entendeu que a cobrança foi pro árbitro, não pra eles":"entendeu que a cobrança veio junto com o reconhecimento")}catch(e){}return r}}

try{if(typeof document!=="undefined"){const st=document.createElement("style");st.textContent=`.frC .frO{display:grid;gap:8px}.frC h3{color:#e0573a}.ultC{border-left:4px solid #e0573a}.jobO{display:flex;flex-wrap:wrap;align-items:center;gap:8px;justify-content:space-between}`;document.head.appendChild(st)}}catch(e){}
