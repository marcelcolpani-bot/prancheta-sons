/* sketch 253 (21/dez, revisão geral): o Campeonato online de verdade.
   1. AO VIVO: na hora do jogo a sala fica aberta 30 minutos (OLRG.LIVE). Quem está no app entra e joga a partida
      inteira (pré-jogo, lances de dedo, paradas, pênaltis). Quem não entra: o plano automático joga.
      Saiu no meio? O plano termina a partir do minuto e do placar em que parou. Não dá pra recomeçar.
   2. ENTRADA NO MEIO DO MÊS: as rodadas que já passaram são da campanha do clube do jogo que estava na vaga
      (meio da tabela). Não entram moedas, cansaço, cartão, treino nem evento do mês de jogo que você não jogou.
   3. FÔLEGO pelo relógio: jogar às 13h e às 20h do mesmo dia recupera menos do que de um dia pro outro.
      O plano automático descansa quem está abaixo do limite que você escolhe.
   4. O horário combinado não cai antes da copa no mesmo dia. O plano automático não mexe no time quando você joga ao vivo.
   5. O time que você deixou volta igual depois de cada jogo (trocas e mudanças do plano valem só naquele jogo). */
var M253={};
(function(){
 if(typeof OL246==="undefined"||typeof OLRG==="undefined"||typeof olCatchUp!=="function"||typeof V==="undefined")return;
 const H=36e5,now=()=>typeof olNow==="function"?olNow():Date.now(),GR=OLRG.LIVE||30*6e4;
 const OL=()=>{try{return typeof isOL==="function"&&S&&isOL(S)}catch(e){return false}};
 const VK="elastico-ol-vivo";
 const vGet=()=>{try{return JSON.parse(localStorage.getItem(VK)||"null")}catch(e){return null}},vDel=()=>{try{localStorage.removeItem(VK)}catch(e){}};
 const vOf=(X,T)=>{const v=vGet();return v&&v.me===X.car.me&&v.y===X.car.year&&v.st===T.step?v:null};
 const playing=()=>{try{return typeof M!=="undefined"&&M&&M.olLive&&(scr==="match"||scr==="sumula"||scr==="pens"||scr==="pre")}catch(e){return false}};
 /* ---------- 1. ao vivo ---------- */
 OL246.grace=(X,ev)=>{try{if(playing())return 1e12;return vOf(X,X.season)?0:GR}catch(e){return GR}};
 /* estado do próximo jogo: null, ou {ev,t,live,left} */
 function st(X){try{const o=X.car.ol,T=X.season;if(!T||o.end||(X.car.phase&&X.car.phase!=="season"))return null;const ev=seasonEvent(T,X);if(!ev)return null;const t=OL246.evT(X,ev),n=now();
   return {ev,t,live:n>=t&&n<t+GR,left:t+GR-n,to:t-n}}catch(e){return null}}
 M253.st=st;
 /* o jogo que caiu no meio: o plano termina de onde parou. E quem está cansado descansa. */
 globalThis.olPre=function(X,Mx,ev){if(!isOL(X))return;const T=X.season,v=vOf(X,T);
  if(v&&v.k>0){Mx.gf=v.gf;Mx.ga=v.ga;Mx.xgf=v.xf||0;Mx.xga=v.xa||0;vDel();
   if(v.done||v.k>=18){Mx.tick=18;Mx.min=90;Mx.cur={us:prof(X),th:prof(Mx.opp)};finish(X,Mx);if(v.win!=null){Mx.win=v.win;Mx.pens=v.pens||null}}
   else{Mx.tick=v.k;Mx.min=v.k*5;Mx.log.unshift({m:Mx.min,t:"Você saiu aos "+Mx.min+" minutos: o plano automático terminou o jogo."})}
   X.car.ol.vivoN="Você saiu do jogo "+(v.done?"no apito final":"aos "+v.k*5+" minutos")+", com "+v.gf+" x "+v.ga+". "+(v.done?"O resultado ficou esse.":"O plano automático terminou por você.");return}
  if(v)vDel();
  rest(X,Mx)};
 const RESTD=60;
 function restOf(car){const o=ordOf(car);return o&&o.rest!=null?+o.rest:RESTD}
 function rest(X,Mx){const lim=restOf(X.car);if(!lim)return;let n=0;
  X.slots.forEach(s=>{const p=s.p;if(!p||s.out||s.pos==="GOL"||(p.sta==null?100:p.sta)>=lim)return;let bi=-1,bv=-1e9;
   X.bench.forEach((b,i)=>{if(!b||b.unav>0||!canPlay(b,s.pos)||(b.sta==null?100:b.sta)<p.sta+15)return;const q=ovrAt(b,s.pos);if(q<ovrAt(p,s.pos)-10)return;if(q>bv){bv=q;bi=i}});
   if(bi>=0){s.p=X.bench[bi];X.bench[bi]=p;n++;Mx.log.unshift({m:0,t:"Plano automático: "+p.name+" descansa ("+Math.round(p.sta)+"% de fôlego), entra "+s.p.name+"."})}})}
 /* com você em campo, quem manda é você: as ordens automáticas ficam quietas */
 {const _or=ordRun;ordRun=function(X,Mx){if(Mx&&Mx.olLive)return;return _or.apply(this,arguments)}}
 /* guarda o jogo a cada tela, pra não dar pra sair perdendo e recomeçar */
 function keep(){try{if(!(OL()&&M&&M.olLive&&M.olKick&&(scr==="match"||scr==="sumula"||scr==="pens")))return;
   localStorage.setItem(VK,JSON.stringify({me:S.car.me,y:S.car.year,st:S.season.step,k:Math.max(M.tick||0,M.olKick?1:0),gf:M.gf,ga:M.ga,xf:M.xgf,xa:M.xga,done:M.done?1:0,win:M.done&&!M.pensPending?M.win:null,pens:M.pens||null}))}catch(e){}}
 {const _r=render;render=function(){const r=_r.apply(this,arguments);keep();return r}}
 {const _st=stepTick;stepTick=function(X,Mx){const r=_st.apply(this,arguments);if(Mx===M)keep();return r}}
 try{if(vGet()&&typeof LIVEMSG!=="undefined"){LIVEMSG="";LIVEHT=null}}catch(e){}
 const _ca=clubAct;clubAct=function(a,v,b){try{
   if(OL()&&a==="prep"){const x=st(S);if(!x||!x.live){if(typeof fmsg!=="undefined")fmsg="";go("hub");return true}
    const r=_ca.apply(this,arguments);if(r)return r;
    /* mesmo caminho do jogo offline (ui-acoes.js): monta a partida e vai pro pré-jogo */
    const T=S.season,ev=x.ev,O=evTeam(S,T,ev);oppReset(O);M=startMatch(S,O);M.olLive=1;M.league=ev.type==="liga"||ev.phase==="g"||isGrp(T,ev);M.label=evLabel(ev);const h=carHome(S,O,ev);M.home=h;if(h!=null)M.label+=h?", em casa":", fora";try{vKick(S,M)}catch(e){logE(e)}
    ptab="adv";go("pre");return true}
   if(OL()&&a==="kick"&&M&&M.olLive&&!M.olKick){const x=st(S);if(!x||!x.live){M=null;if(typeof ljToast==="function")ljToast("Passaram os 30 minutos: o plano automático jogou por você.");go("hub");return true}M.olKick=1;save()}
  }catch(e){logE(e)}return _ca.apply(this,arguments)};
 /* fim do jogo ao vivo: o que o jogo automático faz depois de cada partida */
 const _sa=seasonApply;seasonApply=function(T,X,Mx){const ol=X&&X.car&&X.car.ol&&T===X.season,ev=ol&&T.cal[T.step],t0=ol&&ev?OL246.evT(X,ev):0;const r=_sa.apply(this,arguments);
  if(ol)try{const o=X.car.ol,nx=seasonEvent(T,X);
   /* 3. fôlego: recuperação proporcional às horas até o próximo jogo */
   if(nx&&o.f253){const k=OLRG.recover((OL246.evT(X,nx)-t0)/H);if(k<1)squad(X).forEach(p=>{const f=o.f253[p.id];if(f)p.sta=Math.min(100,Math.round(f[0]+(55+(X.fr||0))*k+(f[1]?15:0)))});o.curto=k<1?Math.round((OL246.evT(X,nx)-t0)/H):0}
   delete o.f253;
   if(Mx&&Mx.olLive){vDel();const w=Mx.win===true?1:Mx.win===false?-1:0;
    o.log=(o.log||[]).concat([[Mx.label,Mx.opp&&Mx.opp.name,Mx.gf,Mx.ga,w]]).slice(-30);o.vn=0;
    ljAdd(OLPR.jogo+(w===1?OLPR.vit:0),"Campeonato online: "+(w===1?"vitória":"rodada jogada"));
    try{if(M206&&M206.evAdd)M206.evAdd(Mx.gf,Mx.ga)}catch(e){}
    if(nx)o.next=OL246.evT(X,nx);else{o.end=1;o.lastEnd=now()}}}catch(e){logE(e)}
  return r};
 const _am=afterMatch;afterMatch=function(X){let f=null;try{if(X&&X.car&&X.car.ol&&!(typeof natRun!=="undefined"&&natRun)){f={};X.slots.forEach(s=>{if(s.p&&!s.abs)f[s.p.id]=[s.p.sta==null?100:s.p.sta,0]});X.bench.forEach(b=>{if(b&&b.left)f[b.id]=[b.sta==null?100:b.sta,1]})}}catch(e){f=null}
  const r=_am.apply(this,arguments);if(f)X.car.ol.f253=f;return r};
 /* ---------- 4. horário: dia de copa não oferece 12h nem 13h ---------- */
 if(typeof HRPOOL!=="undefined"){const ALL=HRPOOL.slice(),_os=olSch;olSch=function(X){try{const r=olcRod(X),d=r+2,T=X.season,me=X.car.me;
    const cup=T&&T.cal.some((e,i)=>i>=T.step&&e.o247&&e.day===d&&T.ko[e.type]&&T.ko[e.type].alive&&(T.ko[e.type].br||[]).some(z=>z&&z.n===me));
    const L=cup?ALL.filter(h=>h>=18):ALL;if(L.length!==HRPOOL.length)HRPOOL.splice(0,HRPOOL.length,...L)}catch(e){}return _os.apply(this,arguments)}}
 /* o rival da linha do horário é o da LIGA (antes, em dia de copa, aparecia o da copa) */
 olOppTxt=function(X){try{const T=X.season,ev=T.cal.slice(T.step).find(e=>e.type==="liga");return ev?T.tab[eventOpp(T,ev)].name:"o rival"}catch(e){return "o rival"}};
 /* ---------- 2. entrada no meio do mês ---------- */
 OL246.entrar=function(X){const car=X.car,o=car.ol,T=X.season;if(!o.join)return;
  if(o.joinN){o.n246=(o.n246||[]).filter(t=>!/^Você assumiu o clube na rodada/.test(t));return}
  o.joinN=1;if(car.year!==1||T.step>0)return;
  const me=car.me,evs=[];
  /* copas que já passaram: o clube do jogo que estava na vaga caiu */
  let g=0;while(g++<90){const ev=T.cal[T.step];if(!ev||OL246.evT(X,ev)+GR>now())break;
   if(ev.o247){const K=T.ko[ev.type];if(K&&!K.done&&ev.leg!==1){const mine=(K.br||[]).some(e=>e&&e.n===me);koAdvance(K,mine?me:null,false);if(mine)K.alive=false}}
   else if(ev.type==="liga")evs.push(ev);T.step++}
  if(!evs.length)return;
  /* liga: simula as rodadas com o seu clube na força média até ele cair no meio da tabela */
  const F=["pts","w","d","l","gf","ga"],str0=T.tab[0].str,avg=T.tab.slice(1).reduce((a,c)=>a+(c.str||68),0)/(T.tab.length-1);T.tab[0].str=avg;let best=null;
  for(let k=0;k<40;k++){T.tab.forEach(c=>{F.forEach(f=>c[f]=0);c.fm=[]});const R=evs.map(ev=>ev.pairs.map(([i,j])=>{const s=simLg(T,i,j,ev);addRes(T.tab[i],T.tab[j],s[0],s[1]);return [i,j,s[0],s[1]]}));
   const pos=standing(T).findIndex(c=>c.me)+1,d=Math.abs(pos-7);if(!best||d<best.d)best={d,pos,R,t:T.tab.map(c=>F.map(f=>c[f]).concat([(c.fm||[]).slice()]))};if(d===0)break}
  T.tab.forEach((c,i)=>{F.forEach((f,k)=>c[f]=best.t[i][k]);c.fm=best.t[i][F.length]});T.tab[0].str=str0;
  evs.forEach((ev,q)=>{ev.antes=1;ev.res=best.R[q].map(([i,j,a,b])=>{if(i)simGoals(T.tab[i],a);if(j)simGoals(T.tab[j],b);if(!i)ev.my=[a,b,T.tab[j].name,0];if(!j)ev.my=[b,a,T.tab[i].name,0];return [T.tab[i].name,a,b,T.tab[j].name]})});
  T.last=[];const left=T.cal.slice(T.step).filter(e=>e.type==="liga").length;o.entrou={r:olcRod(X)+1,pos:best.pos,left,d:OL246.cy(now()).day};
  if(!T.cal[T.step])o.end=1;save()};
 /* ---------- plano automático: descansar cansado ---------- */
 {const _vo=V.olord;V.olord=function(){let h=_vo.apply(this,arguments);try{const r=restOf(S.car);h=h.replace(/(<p class="small muted"[^>]*>Entra sempre o melhor do banco)/,`<div class="ordR"><span>Antes do jogo, descansar titular com menos de</span>${ordSel("orst",[[0,"(ninguém descansa)"],[50,"50% de fôlego"],[60,"60% de fôlego"],[70,"70% de fôlego"],[80,"80% de fôlego"]],r)}</div>$1`)
    .replace("A rodada roda sozinha no horário combinado, com ou sem você. Estas ordens dizem ao time o que fazer durante o jogo. Quem programa melhor leva vantagem.","Vale quando você não entra pra jogar ao vivo. Estas ordens dizem ao time o que fazer durante o jogo.")}catch(e){logE(e)}return h}}
 {const _rd=ordReadDom;ordReadDom=function(car){const o=_rd.apply(this,arguments);try{const e=document.getElementById("orst");if(e)o.rest=+e.value}catch(x){}return o}}
 {const _ot=ordTxt;ordTxt=function(car){const t=_ot.apply(this,arguments);try{const r=restOf(car);return r?t.replace(/\.$/,"")+"; quem está com menos de "+r+"% de fôlego descansa.":t}catch(e){return t}}}
 M253.GR=GR;M253.vGet=vGet;M253.rest=rest;
 /* a tela acompanha o relógio: quando chega a hora (ou fecha a sala), ela se atualiza sozinha */
 let ph="";const phase=()=>{const x=OL()?st(S):null;return x?(x.live?"L":"W")+S.season.step+(x.to<=6e5&&x.to>0?"t":""):""};
 function tickT(){try{if(typeof scr==="undefined"||scr!=="hub"||!OL()){ph="";return}const p=phase();if(ph&&p!==ph){const live=p[0]==="L"&&ph[0]!=="L";ph=p;if(!document.querySelector(".ngW,.ovl,#ov"))render();if(live&&typeof ljToast==="function")ljToast("Está na hora do seu jogo.");return}ph=p;
   const x=st(S);document.querySelectorAll("[data-ol253]").forEach(e=>{e.textContent=e.dataset.ol253==="left"?mins(x&&x.left):cd(x&&x.to)})}catch(e){}}
 const mins=ms=>ms==null?"":Math.max(1,Math.ceil(ms/6e4))+" min",cd=ms=>{if(ms==null||ms<=0)return "agora";const m=Math.floor(ms/6e4),h=Math.floor(m/60);return h?h+"h "+String(m%60).padStart(2,"0")+"min":Math.max(1,m)+"min"};
 M253.mins=mins;M253.cd=cd;
 try{if(typeof window!=="undefined"&&window.setInterval&&typeof document!=="undefined"&&document.querySelectorAll)window.setInterval(tickT,1e4)}catch(e){}
 M253.tick=tickT;
})();
