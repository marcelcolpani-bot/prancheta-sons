/* sketch 86: Campeonato online (aprovada 22/nov). Uma rodada por dia às 20h de Brasília: você deixa time, tática e ordens prontos e o jogo roda sozinho.
   Temporada mensal: começa no dia 1 (a primeira começa no dia em que você entra), uma rodada ou jogo de copa por dia; acabou, férias até o dia 1.
   Todo mundo começa na 4ª divisão. Sobem 3, caem 3. Liga, Copa Nacional, Continental e Mundial como na carreira.
   Enquanto o servidor (Firebase) não entra, os outros clubes são do próprio jogo; quando entrar, viram pessoas de verdade.
   Loja dentro da lei: vitrine (você vê os 3 jogadores antes de pagar e escolhe 1, com limite por semana), pacote grátis do dia, olheiro premium.
   Negociação entre jogadores reais: depende do servidor (fica registrada a vontade, entra com o Firebase). */
function handleResume(m){const b=document.createElement?document.createElement("button"):null;if(!b||!b.dataset)return false;b.dataset.act="resumeSave";b.dataset.v=m;b.style.display="none";(typeof $!=="undefined"&&$?$:document.body).appendChild(b);b.click();b.remove();return true}
const OLHR=23; /* 20h de Brasília = 23h UTC */
const OLCMAX=40;
function olSlot(t){const d=new Date(t);let x=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate(),OLHR);if(x<=t)x+=864e5;return x}
function olMonth(t){const d=new Date(t-3*36e5);return Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,1,OLHR)}
const olNow=()=>Date.now()+(typeof OLSHIFT!=="undefined"?OLSHIFT:0);
let OLSHIFT=0; /* só pra teste: avança o relógio */
const isOL=X=>!!(X&&X.car&&X.car.ol);
function olWhen(t){const ms=t-olNow();if(ms<=0)return "agora";const h=Math.floor(ms/36e5),m=Math.floor(ms%36e5/6e4),d=new Date(t-3*36e5),dd=String(d.getUTCDate()).padStart(2,"0")+"/"+String(d.getUTCMonth()+1).padStart(2,"0");
  const day=x=>Math.floor((x-3*36e5)/864e5),dl=day(t)-day(olNow());
  return (dl<=0?"hoje às 20h":dl===1?"amanhã às 20h":"dia "+dd+" às 20h")+(ms<864e5?", daqui a "+(h?h+"h ":"")+m+"min":"")}
/* joga um jogo sozinho, do mesmo jeito que a tela de partida faria, sem as telas */
function olPlayOne(S){const T=S.season,ev=seasonEvent(T,S);if(!ev)return false;const car=S.car;
  const O=evTeam(S,T,ev);oppReset(O);M=startMatch(S,O);M.league=ev.type==="liga"||ev.phase==="g"||isGrp(T,ev);M.label=evLabel(ev);{const h=carHome(S,O,ev);M.home=h;if(h!=null)M.label+=h?", em casa":", fora"}
  try{vKick(S,M)}catch(e){logE(e)}
  /* 21/dez (sketch 253): guarda o time que você deixou, pra as trocas e mudanças do plano valerem só neste jogo */
  try{saveBase(S)}catch(e){logE(e)}
  try{if(typeof olPre==="function")olPre(S,M,ev)}catch(e){logE(e)}
  S.ent=entros(S);S.form0=S.form;M.p0=prof(S);M.o0=prof(M.opp);M.cur=null;M.manualPens=false;
  /* pênalti a favor e chance clara (os lances de dedo) o time resolve sozinho: antes eles se perdiam */
  let g=0;while(!M.done&&g++<400){stepTick(S,M);
    try{if(M.pkC&&typeof M230!=="undefined")M230.sim(M,"auto");if(M.tqC&&typeof M211!=="undefined")M211.sim(M,"auto")}catch(e){logE(e);M.pkC=null;M.tqC=null}
    M.paused=null}
  const lbl=M.label,gf=M.gf,ga=M.ga,opp=M.opp&&M.opp.name;
  try{devRun()}catch(e){logE(e)}carRec(S,M);carMoral(S,M);afterMatch(S);seasonApply(S.season,S,M);const more=seasonEvent(S.season,S);if(more)carTick(S);
  car.ol.log=(car.ol.log||[]).concat([[lbl,opp,gf,ga,M.win===true?1:M.win===false?-1:0]]).slice(-30);M=null;
  try{if(S.base)restoreBase(S)}catch(e){logE(e)}
  if(!more){car.ol.end=1}return !!more}
/* abre o app: roda as rodadas que já passaram */
function olCatchUp(S){if(!isOL(S))return 0;const car=S.car,o=car.ol;if(o.sy!==car.year){o.sy=car.year;o.next=car.year===1?olSlot(olNow()):Math.max(olSlot(olNow()),olMonth(o.lastEnd||olNow()));o.end=0}
  if(car.phase&&car.phase!=="season")return 0;if(o.end||o.c247)return 0;let n=0;
  while(o.next<=olNow()&&n<OLCMAX&&!o.end){if(!S.season||!seasonEvent(S.season,S)){o.end=1;break}if(!car.spon){car.spon=sponOffers(car)[0]}olPlayOne(S);o.next+=864e5;n++}
  if(o.end){o.lastEnd=olNow()}if(n){o.seen=0;save()}return n}
/* novo: 4ª divisão do Brasil, 3 clubes pra escolher */
function olNew(){setup.mode="carr";setup.ins=Z();setup.cpais="BR";setup.cworld=mkWorld("BR");carCols({world:setup.cworld});setup.olc=1;setup.len="curta";setup.cdif=0;setup.turbo=0;
  const L=setup.cworld[3].slice().sort((x,y)=>y.r-x.r);setup.cdiv=3;setup.cclub=null;setup.copts=[pick(L.slice(1,4)),pick(L.slice(6,10)),pick(L.slice(11,15))].map(c=>{const rank=L.indexOf(c)+1;return {n:c.n,rank,goal:goalOf(rank)}});go("olnew")}
V.olnew=function(){return `<div class="top"><h2>Campeonato online</h2><button class="back" data-act="go" data-to="home">Voltar</button></div>
 <div class="card main" style="margin-top:0"><p style="margin:0 0 8px"><b>Uma rodada por dia, às 20h de Brasília.</b> Deixe o time, a tática e as ordens prontos: o jogo roda sozinho na hora e você vê o resultado quando abrir.</p>
 <p class="muted small" style="margin:0">Temporada de um mês, com liga, Copa Nacional, Continental e Mundial. Todo mundo começa na 4ª divisão: sobem 3, caem 3. Por enquanto os outros clubes são do jogo; com o servidor, viram pessoas de verdade.</p></div>
 <div class="card"><h3>Escolha o clube na 4ª divisão</h3><div class="modes">${setup.copts.map(o=>`<button class="mode" data-act="cClub" data-v="${esc(o.n)}" aria-pressed="${setup.cclub===o.n}"><b>${esc(o.n)}</b><span>${o.rank}ª força entre os 16. Meta da diretoria: terminar até o ${o.goal}º.</span></button>`).join("")}</div></div>
 <div class="card"><h3>Começo turbinado</h3><p class="muted small" style="margin:0 0 8px">Um nível a mais em todas as áreas da estrutura, só no começo.</p>${setup.turbo?`<p class="small" style="margin:0;font-weight:600">Turbinado.</p>`:`<button class="chip" data-act="turbo">Turbinar${ljLoad().prem?" (Premium)":" (anúncio)"}</button>`}</div>
 <div class="dock"><button class="btn" data-act="go" data-to="setup" ${setup.cclub?"":"disabled"}>Escolher a formação</button></div>`};
/* cartão do hub: próxima rodada e o que rolou desde a última visita */
function olHubH(S){const o=S.car.ol,L=o.vn?(o.log||[]).slice(-o.vn):[];
  const res=L.length?`<p class="small" style="margin:8px 0 0"><b>Desde a última visita:</b> ${L.map(x=>esc(x[0])+" "+x[2]+" x "+x[3]+" "+esc(x[1]||"")).join("; ")}.</p>`:"";
  return `<div class="card olC"><p style="margin:0"><b>Campeonato online.</b> ${o.end?"Temporada encerrada. A próxima começa "+olWhen(Math.max(olSlot(olNow()),olMonth(o.lastEnd||olNow())))+".":"Próximo jogo: "+olWhen(o.next)+". Deixe o time pronto: ele joga sozinho."}</p>${res}
 <div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap"><button class="chip" data-act="vitOpen">Vitrine de jogadores</button><button class="chip" data-act="olTrade">Negociar com outro técnico</button></div>${olMsg?`<p class="small" style="margin:8px 0 0;font-weight:600">${esc(olMsg)}</p>`:""}</div>`}
let olMsg="";
{const _hub=V.hub;V.hub=function(){if(isOL(S)){const n=olCatchUp(S);if(n)S.car.ol.vn=n;else if(S.car.ol.vn&&S.car.ol.seen++>2)S.car.ol.vn=0;
    if(S.car.ol.end&&S.car.phase!=="end"){/* acabou a temporada: segue pro fim de ano normal */}}
  let h=_hub.apply(this,arguments);if(!isOL(S))return h;
  h=h.replace(/<button class="btn"([^>]*)data-act="prep"([^>]*)>[^<]*<\/button>/,`<button class="btn"$1data-act="olWait"$2>Joga sozinho às 20h</button>`);
  const m=h.match(/data-act="exitSave"[\s\S]*?<\/button>\s*<\/div>/);if(m){const i=h.indexOf(m[0])+m[0].length;return h.slice(0,i)+olHubH(S)+h.slice(i)}return olHubH(S)+h}}
/* ---- vitrine: 3 jogadores à mostra, você escolhe 1 e paga sabendo quem leva. Moedas da loja. Limite: 3 por semana. Sem sorteio pago. ---- */
const VITP=120,VITMAX=3;
function vitWeek(){const d=new Date(olNow());return d.getUTCFullYear()+"-"+Math.floor((d-Date.UTC(d.getUTCFullYear(),0,1))/6048e5)}
function vitSt(){const L=ljLoad();L.vit=L.vit&&L.vit.w===vitWeek()?L.vit:{w:vitWeek(),n:0};return L.vit}
function vitOffer(S){const car=S.car;if(car.vit&&car.vit.y===car.year&&car.vit.r===(S.season?S.season.step:0))return car.vit;
  const r=carClub(car).r,ps=fyS(["ZAG","MEI","ATA"]);
  const P=ps.map((x,i)=>carP(car,x,rd(r+2+i*2+R(0,2)),R(22,29)));car.vit={y:car.year,r:S.season?S.season.step:0,P,taken:0};return car.vit}
let vitM="";
V.vit=function(){const v=vitOffer(S),st=vitSt(),L=ljLoad(),left=VITMAX-st.n;
  return `<div class="top"><h2>Vitrine de jogadores</h2><button class="back" data-act="go" data-to="hub">Voltar</button></div>
 <div class="card" style="margin-top:0"><p style="margin:0">Três jogadores à mostra. Você vê quem é antes de pagar e leva o que escolher, por <b>${VITP} moedas</b>. ${left>0?"Restam "+pl(left,"compra","compras")+" esta semana.":"Limite da semana atingido."} Você tem ${L.mo||0} moedas.</p></div>
 ${v.taken?`<div class="card"><p style="margin:0">Você já levou um jogador desta vitrine. Ela muda na próxima rodada.</p></div>`:`<div class="modes">${v.P.map((p,i)=>`<button class="mode" data-act="vitBuy" data-v="${i}" ${left>0&&(L.mo||0)>=VITP?"":"disabled"}><b>${esc(p.name)}, ${p.ovr}</b><span>${p.pos.join(" ")}, ${ageTxt(p)}. ${FAMN[fameOf(p)]}. Salário: ${money(wage(p))} por ano.</span></button>`).join("")}</div>`}
 ${vitM?`<p class="small" style="font-weight:600">${esc(vitM)}</p>`:""}
 <p class="muted small sec">Sem sorteio pago: o pacote surpresa é só o grátis do dia. O jogador entra no elenco e recebe salário do clube.</p>`};
{const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="olcNew"){/* já tem clube? "Campeonato online" abre ele, nunca começa outro por cima */
    if(v!=="novo"&&loadSave("ol"))return handleResume("ol");olNew();return true}
  if(a==="olWait"){olMsg="No campeonato online o jogo roda sozinho às 20h. Ajuste o time, a tática e as ordens até lá.";render();return true}
  if(a==="olTrade"){olMsg="Negociação entre técnicos de verdade entra junto com o servidor online. As propostas dos clubes do jogo continuam no Mercado.";render();return true}
  if(a==="vitOpen"){vitM="";go("vit");return true}
  if(a==="vitBuy"){const i=+v,vo=vitOffer(S),st=vitSt(),L=ljLoad();const p=vo.P[i];if(!p||vo.taken||st.n>=VITMAX||(L.mo||0)<VITP)return true;
    const free=S.bench.findIndex(x=>!x);S.res=S.res||[];
    L.mo-=VITP;L.log=L.log||[];L.log.unshift([Date.now(),-VITP,"vitrine: "+p.name]);st.n++;ljSave();vo.taken=1;
    if(free>=0)S.bench[free]=p;else S.res.push(p);vitM=p.name+" chegou ao elenco.";save();render();return true}
  if(a==="mode")setup.olc=0;
  return _ca(a,v,b)}}
{const _cw=carNew;carNew=function(){const car=_cw.apply(this,arguments);if(setup.olc&&car){car.ol={t0:olNow(),next:olSlot(olNow()),sy:car.year,log:[]};setup.olc=0}return car}}
/* fim de temporada no online: sem seleção (ela pede telas), e o ano novo espera o dia 1 */
/* cartão na área online da tela inicial */
{const _oh=onlineH;onlineH=function(){const h=_oh.apply(this,arguments),sv=loadSave("ol");
  const c=`<button class="mode mS olMode" data-act="${sv?"resumeSave":"olcNew"}"${sv?' data-v="ol"':""}><i class="banI banW" style="background-image:url(img/l19/modo-online.webp)"></i><span class="olTag">NOVO · JOGA ÀS 20H</span><b>Campeonato online</b><span>${sv?"Continuar: "+esc(saveLabel(sv).replace("Campeonato online, ","")):"Uma rodada por dia às 20h. Todo mundo começa na 4ª divisão."}</span></button>`;
  return h.replace(/(<h3 class="sec">[^<]*<\/h3><div class="modes art">)/,"$1"+c)}}
if(typeof scr!=="undefined"&&scr==="home")render();
