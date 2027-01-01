/* sketch 206 (16/dez): Lote 5, Seu Clube online (Top Eleven + OSM + EA FC Mobile).
   1. Seu Clube: o clube fundado no Campeonato online é o seu time em todo o online. A Liga de ranking (Duelo ranqueado)
      joga com ele, com o teto da faixa aplicado no jogo; os pontos de treino ganhos no ranking vão pro Seu Clube.
      Dois bolsos sempre à vista: dinheiro do clube (mercado, salários, estrutura) e moedas da loja (visual).
   2. Um relógio só no online: ciclo de 28 dias (o mesmo do Patrocínio da temporada). Ele carrega o evento do mês,
      a Copa do Elenco e o prêmio das divisões. O Campeonato online começa temporada nova no início do ciclo.
   3. Patrocinador do dia (o nome evita confundir com o Patrocínio da temporada, que é a trilha paga): o patrocinador do clube pinga dinheiro do clube todo dia; acumula até 3 dias.
   4. Presente diário fixo: moedas numa escadinha de 7 dias (o 7º dia vale mais). Sem sorteio.
   5. "Passe da temporada" passa a se chamar "Patrocínio da temporada" (mesma trilha, mesmo preço).
   6. Divisões do Duelo: série de 10 jogos valendo ponto. 18+ pontos sobe de faixa, 9 a 17 fica, menos de 9 cai.
      No fim do ciclo, prêmio em moedas pela melhor faixa do mês.
   7. Copa do Elenco: 5 jogos no ciclo contra rivais cada vez mais fortes; cada jogador entra em no máximo 3 jogos.
      É um modo à parte: não cansa, não lesiona, não suspende nada no Seu Clube.
   8. Evento do mês: uma meta por ciclo (gols, jogos sem sofrer gol, vitórias), contando Campeonato, ranking e Copa do Elenco.
   9. Liga com amigos: mural de campeões e retrospecto contra cada amigo na tela da liga.
  10. Amistoso: testar a tática contra rival mais fraco, igual ou mais forte. 3 por dia, grátis, não conta pra nada. */
var M206={};
(function(){
 const XK="elastico-seuclube";
 function xLoad(){let o=null;try{o=JSON.parse(localStorage.getItem(XK)||"null")}catch(e){}return o&&o.v===1?o:{v:1}}
 function xSave(o){try{localStorage.setItem(XK,JSON.stringify(o))}catch(e){}}
 const today=()=>typeof ljDay==="function"?ljDay():new Date(Date.now()-3*36e5).toISOString().slice(0,10);
 const DAY=864e5,C0=Date.UTC(2026,10,2);
 /* ---------- 2. relógio de 28 dias ---------- */
 function cyc(t){t=t==null?Date.now():t;const d=new Date(new Date(t-3*36e5).toISOString().slice(0,10)+"T12:00:00Z").getTime();const n=Math.floor((d-C0)/(28*DAY));const st=C0+n*28*DAY;
  return {n,day:Math.floor((d-st)/DAY)+1,left:28-Math.floor((d-st)/DAY)-1,end:st+28*DAY}}
 M206.cyc=cyc;
 if(typeof olMonth==="function"){olMonth=function(t){const c=cyc(t);return c.end-12*36e5+(typeof OLHR==="number"?OLHR:23)*36e5}}
 /* ---------- Seu Clube: o save do Campeonato online ---------- */
 const curOl=()=>typeof S!=="undefined"&&S&&S.car&&S.car.ol?S:null;
 function olGet(){const c=curOl();if(c)return {S:c,live:true};try{const d=loadSave("ol");if(d&&d.S&&d.S.car)return {S:d.S,d,live:false}}catch(e){}return null}
 function olPut(o){try{if(o.live){save();return}const d=o.d;d.t=Date.now();const str=svStr(d);mem.ol=str;try{SAVEIO.set(SKM("ol"),str)}catch(e){}}catch(e){logE(e)}}
 function clubOf(o){const car=o.S.car;return {n:car.me,div:car.div||0,cash:car.cash||0}}
 const DIVN=["1ª","2ª","3ª","4ª"];
 /* ---------- 3. patrocínio diário ---------- */
 const SPV=[0.6,0.4,0.25,0.15];
 /* relógio do aparelho: guarda o maior dia já visto; se a data voltar, nada de bônus (com o servidor, vale a hora dele) */
 function dayOk(x){const t=today();if(x.max&&t<x.max)return false;if(!x.max||t>x.max)x.max=t;return true}
 /* e no mínimo 12 h entre um resgate e outro (sem servidor não dá pra ter certeza da hora; com ele, vale a hora do servidor) */
 const gap20=(last)=>!last||Date.now()-last>=12*36e5||Date.now()<last;
 function sponDue(x){const t=today();if(!x.sp){x.sp={last:t};return 1}const d=Math.round((new Date(t+"T12:00:00Z")-new Date(x.sp.last+"T12:00:00Z"))/DAY);return Math.max(0,Math.min(3,d))}
 function sponTake(){const o=olGet();if(!o)return "Funde o Seu Clube no Campeonato online primeiro.";const x=xLoad();if(!dayOk(x)){xSave(x);return "A data do aparelho voltou: o patrocinador do dia espera a data certa."}const n=sponDue(x);if(!n||!gap20(x.spT))return "O patrocinador do dia já pagou hoje. Volte amanhã.";
  const car=o.S.car,v=+(SPV[Math.min(3,car.div||0)]*n).toFixed(2);car.cash=(car.cash||0)+v;x.sp={last:today()};x.spT=Date.now();xSave(x);olPut(o);return "Patrocinador do dia: +"+money(v)+" no caixa do clube"+(n>1?" ("+n+" dias)":"")+"."}
 /* ---------- 4. presente diário ---------- */
 const GIFT=[10,10,15,15,20,20,40];
 function giftIdx(){return (cyc().day-1)%7}
 function giftTake(){const x=xLoad();if(!dayOk(x)){xSave(x);return "A data do aparelho voltou: o presente espera a data certa."}if(x.gf===today()||!gap20(x.gfT))return "O presente de hoje já foi aberto.";const v=GIFT[giftIdx()];x.gf=today();x.gfT=Date.now();xSave(x);ljAdd(v,"presente do dia");return "Presente do dia: +"+v+" moedas."}
 /* ---------- 8. evento do mês ---------- */
 const EVS=[{id:"gols",t:"Mês dos gols",d:"Marque 30 gols com o Seu Clube",goal:30,g3:[30,250,470],d3:"Marque gols com o Seu Clube",f:r=>r.gf},{id:"muro",t:"Mês da muralha",d:"Termine 8 jogos sem sofrer gol",goal:8,g3:[8,30,58],d3:"Termine jogos sem sofrer gol",f:r=>r.ga===0?1:0},{id:"vit",t:"Mês das vitórias",d:"Vença 15 jogos",goal:15,g3:[15,60,110],d3:"Vença jogos",f:r=>r.gf>r.ga?1:0}];
 const EVP=150,EVP3=[70,40,40],EVD=10;
 function evNow(){const c=cyc();return Object.assign({cyc:c.n},EVS[((c.n%EVS.length)+EVS.length)%EVS.length])}
 function evAdd(gf,ga){const x=xLoad(),e=evNow();if(!x.ev||x.ev.cyc!==e.cyc)x.ev={cyc:e.cyc,n:0,got:0};
  /* 353: a partir de 25/01/2027 são três marcas, com 10 jogos por dia valendo */
  if(e.cyc>=3){const d=today();if(x.ev.d!==d){x.ev.d=d;x.ev.dn=0}if(x.ev.dn>=EVD){xSave(x);return}x.ev.dn++;x.ev.n+=e.f({gf,ga});while((x.ev.got||0)<3&&x.ev.n>=e.g3[x.ev.got||0]){const j=x.ev.got||0;x.ev.got=j+1;ljAdd(EVP3[j],"evento do mês: "+e.t+", marca "+(j+1));if(!j)x.pkP=(x.pkP||[]).concat([{k:"base",why:e.t}])}xSave(x);return}
  x.ev.n+=e.f({gf,ga});if(x.ev.n>=e.goal&&!x.ev.got){x.ev.got=1;ljAdd(EVP,"evento do mês: "+e.t);x.pkP=(x.pkP||[]).concat([{k:"base",why:e.t}])}xSave(x)}
 M206.evAdd=evAdd;M206.evNow=evNow;
 if(typeof olPlayOne==="function"){const _op=olPlayOne;olPlayOne=function(S2){const n0=(S2.car.ol.log||[]).length;const r=_op.apply(this,arguments);try{const L=S2.car.ol.log||[];if(L.length>n0||L.length===30){const g=L[L.length-1];evAdd(g[2],g[3])}}catch(e){}return r}}
 /* ---------- 6. divisões do Duelo (Liga de ranking) ---------- */
 const SERN=10,SERUP=18,SERST=9,PRZ=f=>50+25*f;
 if(typeof rkCiclo==="function"){rkCiclo=function(o){const w=rkWeek();if(o.wk===w)return "";o.pts=0;o.wn=0;o.wk=w;o.ciclo="Semana nova: a tabela semanal zerou. Subir e cair agora é pela série de 10 jogos.";return o.ciclo}}
 function serPrize(o){const c=cyc().n;if(o.cyc==null){o.cyc=c;o.cb=o.f||0;return ""}if(o.cyc===c)return "";if(typeof M257!=="undefined"&&M257.mes)return M257.mes(o,c);const f=o.cb||0,v=PRZ(f);o.cyc=c;o.cb=o.f||0;ljAdd(v,"Duelo: prêmio do mês ("+RKF[f]+")");if(f>=6&&typeof M256!=="undefined"&&M256.fila)M256.fila(f>=9?"cra":"tit","Melhor faixa do mês, "+RKF[f]);return "Prêmio do mês pela faixa "+RKF[f]+": +"+v+" moedas."}
 if(typeof dlEnd==="function"){const _de=dlEnd;dlEnd=function(){const op=typeof S!=="undefined"&&S&&S.dlOpp;let gf=null,ga=null,counted=false,pts0=0;
   try{if(op&&op.rk){gf=M.gf;ga=M.ga;const o=rkLoad();rkDia(o);counted=o.day.n<RKDIA;pts0=o.pts}}catch(e){}
   const r=_de.apply(this,arguments);
   try{if(op&&op.rk){evAdd(gf,ga);const o=rkLoad();let m=serPrize(o);if(counted){const p=Math.max(0,o.pts-pts0);o.ser=o.ser||{n:0,p:0,h:[]};o.ser.n++;o.ser.p+=p;
     if(o.ser.n>=SERN){const P=o.ser.p,old=o.f;if(P>=SERUP&&o.f<RKF.length-1){o.f++;if(o.f>(o.cb||0))ljAdd(50,"Ranking: faixa nova no mês, "+RKF[o.f])}else if(P<SERST&&o.f>0)o.f--;
      m+=(m?" ":"")+"Série fechada com "+P+" de 30 pontos: "+(o.f>old?"subiu pra "+RKF[o.f]+"!":o.f<old?"caiu pra "+RKF[o.f]+".":"ficou na "+RKF[o.f]+".");o.ser.h=[{p:P,f0:old,f1:o.f,t:Date.now()}].concat(o.ser.h||[]).slice(0,10);o.ser.n=0;o.ser.p=0}
     o.cb=Math.max(o.cb||0,o.f||0)}rkSave(o);if(m&&typeof rkq!=="undefined")rkq.msg=(rkq.msg?rkq.msg+" ":"")+m;if(typeof scr!=="undefined"&&scr==="rank")render()/* a tela abria antes de a série somar */}}catch(e){logE(e)}return r}}
 function serH(){try{const o=rkLoad(),s=o.ser||{n:0,p:0};return `<div class="card serC"><h3 style="margin:0 0 4px">Série de 10 jogos</h3><p class="small" style="margin:0">Faixa ${esc(RKF[o.f||0])}. Jogos da série: ${s.n} de ${SERN}, ${s.p} pontos.</p><div class="serB"><i style="width:${Math.min(100,s.p/30*100)}%"></i><span style="left:${SERST/30*100}%"></span><span style="left:${SERUP/30*100}%"></span></div><p class="small muted" style="margin:4px 0 0">${SERUP}+ pontos sobe, ${SERST} a ${SERUP-1} fica, menos de ${SERST} cai. ${typeof M257!=="undefined"&&M257.mesTx?"Fim do mês, pela melhor faixa: "+M257.mesTx(o)+".":""}</p></div>`}catch(e){return ""}}
 M206.SER={SERN,SERUP,SERST};
 /* ranking joga com o Seu Clube (teto da faixa aplicado só no jogo) */
 /* teto de verdade: baixa os atributos (o que o motor usa) e recalcula a nota; primeiro o teto individual, depois a média dos titulares */
 function qOvr(q,n){const p=dlMk(q,n);return {p,o:ovrAt(p,p.pos[0])}}
 function qDown(q,n,steps){const {p}=qOvr(q,n);for(let i=0;i<steps;i++)DLA.forEach(k=>{if(p.a[k]>20)p.a[k]--});q[3]=DLA.map(x=>Math.round(p.a[x]));q[5]=Math.round(ovrAt(p,p.pos[0]))}
 function capTeam(t,f){try{const cap=RKCAP[Math.max(0,Math.min(RKCAP.length-1,f||0))];
   t.p.forEach(q=>{let g=0;while(qOvr(q,t.n).o>cap[1]+0.4&&g++<40)qDown(q,t.n,1)});
   const XI=t.s.map(i=>t.p[i]).filter(Boolean);const av=()=>XI.reduce((a,q)=>a+qOvr(q,t.n).o,0)/Math.max(1,XI.length);
   let g=0;while(av()>cap[0]+0.2&&g++<40){const top=XI.slice().sort((a,b)=>qOvr(b,t.n).o-qOvr(a,t.n).o).slice(0,4);top.forEach(q=>qDown(q,t.n,1))}}catch(e){logE(e)}return t}
 M206.capTeam=capTeam;
 if(typeof rkMe==="function"){const _rm=rkMe;rkMe=function(o){try{if(!(typeof S!=="undefined"&&S&&S.dlOpp&&S.dlOpp.rk)){/* fora do jogo: mostra o time salvo */}const g=olGet();if(g&&g.S.car.ol&&o&&o.useClub!==false){const C=JSON.parse(JSON.stringify(g.S));const t=teamOf(C,{n:g.S.car.me,src:"ol"});capTeam(t,o.f);return teamRead(teamCode(t))}}catch(e){logE(e)}return _rm.apply(this,arguments)}}
 if(typeof rkSpend==="function"){const _rs=rkSpend;rkSpend=function(){try{if(olGet())return "O ranking joga com o Seu Clube: treine o time no Campeonato online."}catch(e){}return _rs.apply(this,arguments)}}
 if(typeof ptAdd==="function"){const _pa=ptAdd;ptAdd=function(o,v,clean){try{if(typeof S!=="undefined"&&S&&S.dlOpp&&S.dlOpp.rk&&o&&o.v===1&&o.me!==undefined){const g=olGet();if(g){const m=_pa.call(this,g.S.car,v,clean);olPut(g);return m}}}catch(e){logE(e)}return _pa.apply(this,arguments)}}
 /* ---------- 7. Copa do Elenco e 10. amistoso: jogos de mentira, num clone ---------- */
 function simVs(X,str,name){const keepM=typeof M!=="undefined"?M:null;const b=[name,Math.round(str),"equil","4-3-3",name];
  const r=teamRead(teamCode(botTeam(b)));const O=oppOfTeam(r.o);O.name=name;let Mx=null;
  try{M=null;Mx=startMatch(X,O);let g=0;while(!Mx.done&&g++<60){stepTick(X,Mx);Mx.paused=null}}finally{M=keepM}
  if(Mx.pensPending||Mx.pens){}return {gf:Mx.gf,ga:Mx.ga,xgf:Mx.xgf,xga:Mx.xga,pens:Mx.pens||"",win:Mx.win,plan:O.plan}}
 function cloneFresh(S0){const X=svParse(svStr({S:S0})).S;squad(X).forEach(p=>{p.sta=100;p.unav=0;p.susp=0});X.car=null;X.mode="duel";X.rules=RULES.duel||X.rules;return X}
 const xiAvg=X=>{const L=X.slots.filter(s=>s.p);return L.length?L.reduce((a,s)=>a+ovrAt(s.p,s.pos),0)/L.length:70};
 const CEN=5,CEMAX=3,CED=[-4,-2,0,2,4],CEP=[20,25,30,40,80];
 const CEOPP=["Unidos da Serra","Real Planalto","Atlético Ventania","Estrela Litoral","Sporting Aurora"];
 /* 353: a partir de 25/01/2027 a Copa do Elenco é semanal, com um quarto do prêmio em cada */
 const ceW=()=>cyc().n>=3,CEP4=[5,6,8,10,20],ceP=k=>(ceW()?CEP4:CEP)[k];
 function ceSt(){const x=xLoad(),cy=cyc(),c=cy.n>=3?cy.n+"."+Math.floor((cy.day-1)/7):cy.n;if(!x.ce||x.ce.cyc!==c)x.ce={cyc:c,g:[],u:{},done:0,rest:[]};x.ce.rest=x.ce.rest||[];
  if(x.ce.base==null){try{const o=olGet();if(o){const X=cloneFresh(o.S);bestXI(X);x.ce.base=Math.round(xiAvg(X)*10)/10}}catch(e){}}return {x,ce:x.ce}}
 function cePlay(){const o=olGet();if(!o)return "Funde o Seu Clube no Campeonato online primeiro.";const {x,ce}=ceSt();if(ce.g.length>=CEN||ce.done)return ceW()?"A Copa do Elenco desta semana acabou. Na semana que vem tem outra.":"A Copa do Elenco deste ciclo acabou.";
  const X=cloneFresh(o.S);squad(X).forEach(p=>{if((ce.u[p.id]||0)>=CEMAX||ce.rest.includes(p.id))p.unav=9});X.form=o.S.form;X.ins=JSON.parse(JSON.stringify(o.S.ins||{}));bestXI(X);const XI=X.slots.filter(s=>s.p&&!(s.p.unav>0));
  if(XI.length<11)return "Não há 11 jogadores com jogo sobrando (cada um entra em no máximo "+CEMAX+"). Tire alguém do descanso.";
  const ids=XI.map(s=>s.p.id),k=ce.g.length,base=ce.base!=null?ce.base:xiAvg(X),R=simVs(X,base+CED[k],CEOPP[k]);
  ids.forEach(id=>{ce.u[id]=(ce.u[id]||0)+1});const won=R.win===true;ce.g.push({o:CEOPP[k],gf:R.gf,ga:R.ga,pens:R.pens,w:won});
  if(won)ljAdd(ceP(k),"Copa do Elenco: vitória no jogo "+(k+1));if(!won)ce.done=1;xSave(x);evAdd(R.gf,R.ga);
  return (won?"Vitória":"Eliminado")+" contra "+CEOPP[k]+": "+R.gf+" x "+R.ga+(R.pens?" (pênaltis "+R.pens+")":"")+"."+(won?" +"+ceP(k)+" moedas.":"")}
 function ceRest(id){const {x,ce}=ceSt();id=+id;ce.rest=ce.rest.includes(id)?ce.rest.filter(i=>i!==id):ce.rest.concat([id]);xSave(x)}
 function ceSquadH(o,ce){try{const L=squad(o.S).slice().sort((a,b)=>b.ovr-a.ovr);return `<details class="ceSq"><summary class="small"><b>Escalação da Copa</b> · quem ainda tem jogo (toque pra pôr ou tirar do descanso)</summary><div class="row" style="gap:4px;flex-wrap:wrap;margin-top:6px">${L.map(p=>{const u=ce.u[p.id]||0,r=ce.rest.includes(p.id),out=u>=CEMAX;return `<button class="chip${r||out?"":" on"}" data-act="ceRest" data-v="${p.id}" ${out?"disabled":""}>${esc(p.short||p.name)} ${p.pos[0]} ${CEMAX-u}/${CEMAX}${r?" · descanso":""}</button>`}).join("")}</div><p class="small muted" style="margin:6px 0 0">O time entra com o melhor de cada posição entre quem não está de descanso. A força do rival foi marcada no começo do ciclo, pelo seu melhor time: rodar o elenco custa caro.</p></details>`}catch(e){return ""}}
 M206.cePlay=cePlay;M206.ceRest=ceRest;M206.ceSt=ceSt;M206.CEMAX=CEMAX;
 const AMN=3;
 function amPlay(v){const o=olGet();if(!o)return "Funde o Seu Clube no Campeonato online primeiro.";const x=xLoad();if(!x.am||x.am.d!==today())x.am={d:today(),n:0};if(x.am.n>=AMN)return "Já foram "+AMN+" amistosos hoje. Amanhã tem mais.";
  const X=cloneFresh(o.S);X.form=o.S.form;X.ins=JSON.parse(JSON.stringify(o.S.ins||{}));const d=v==="fraco"?-4:v==="forte"?4:0,R=simVs(X,xiAvg(X)+d,"Combinado da Várzea");x.am.n++;xSave(x);
  return "Amistoso contra rival "+(v==="fraco"?"mais fraco":v==="forte"?"mais forte":"do seu nível")+": "+R.gf+" x "+R.ga+". Chances: "+f1(R.xgf)+" a "+f1(R.xga)+". Eles jogaram "+(PLANS[R.plan]?PLANS[R.plan][0].toLowerCase():"no equilíbrio")+". Não conta pra nada."}
 M206.amPlay=amPlay;
 /* ---------- 9. liga com amigos ---------- */
 function ligaExtraH(){try{const D=olLoad(),L=D.liga;if(!L)return "";const camp=(L.camp||[]).slice(-6).reverse();const H={};(L.res||[]).forEach(()=>{});
   let h2h="";try{const me=olMeI(L);const R={};(L.hist||[]).forEach(g=>{if(g.h!==me&&g.a!==me)return;const op=g.h===me?g.a:g.h,gf=g.h===me?g.gh:g.ga,ga=g.h===me?g.ga:g.gh;const r=R[op]=R[op]||{v:0,e:0,d:0};if(gf>ga)r.v++;else if(gf<ga)r.d++;else r.e++});
    const ks=Object.keys(R);if(ks.length)h2h=`<p class="small" style="margin:8px 0 2px"><b>Retrospecto contra cada um</b></p>`+ks.map(k=>{const c=L.clubs[k],r=R[k];return `<p class="small" style="margin:2px 0">${esc(c?c.n:"?")}${c&&c.dono?" ("+esc(c.dono)+")":""}: ${r.v}V ${r.e}E ${r.d}D</p>`}).join("")}catch(e){}
   return `<div class="card lgX"><h3 style="margin:0 0 6px">Mural da liga</h3>${camp.length?camp.map(c=>`<p class="small" style="margin:2px 0">Temporada ${c.s}: <b>${esc(c.n)}</b>${c.dono?" ("+esc(c.dono)+")":""}${c.me?" · você!":""}</p>`).join(""):`<p class="small muted" style="margin:0">Ainda sem campeão. O primeiro sai no fim desta temporada.</p>`}${h2h}<p class="small muted" style="margin:8px 0 0">Ciclo do online: dia ${cyc().day} de 28. O retrospecto conta a partir desta versão. A liga joga com o Seu Clube, e os jogos da liga não cansam nem lesionam o elenco. O mercado entre amigos entra com o servidor.</p></div>`}catch(e){return ""}}
 if(typeof olRound==="function"){const _or=olRound;olRound=function(L,mine){const r=_or.apply(this,arguments);try{if(Array.isArray(r)){L.hist=(L.hist||[]).concat(r.filter(g=>g&&g.h!=null&&g.gh!=null).map(g=>({h:g.h,a:g.a,gh:g.gh,ga:g.ga}))).slice(-200)}}catch(e){}return r}}
 if(typeof V!=="undefined"&&V.liga){const _vl=V.liga;V.liga=function(){let h=_vl.apply(this,arguments);try{const x=ligaExtraH();if(x){const k=h.lastIndexOf('<div class="dock');h=k>=0?h.slice(0,k)+x+h.slice(k):h+x}}catch(e){logE(e)}return h}}
 /* liga com amigos joga com o Seu Clube: o elenco e a escalação vêm do Campeonato online a cada rodada;
    o mercado entre amigos fica desligado até o servidor entrar (sem servidor, os "amigos" são bots) */
 const LGOFF={olBid:1,olBuyF:1,olOf:1,olSell:1,olSel:1,olLk:1};
 function ligaSync(){try{const g=olGet(),D=olLoad();if(!g||!D||!D.club)return false;const C=JSON.parse(JSON.stringify(g.S));const t=olTag(teamOf(C,{n:g.S.car.me,src:"ol"}),D.liga?D.liga.season:0);t.n=g.S.car.me;
   D.club.team=t;D.club.n=g.S.car.me;D.club.sc=1;if(D.liga){const me=D.liga.clubs.find(c=>c.me);if(me)me.n=g.S.car.me}olSave();return true}catch(e){logE(e);return false}}
 M206.ligaSync=ligaSync;
 if(typeof olPlay==="function"){const _pl=olPlay;olPlay=function(){ligaSync();return _pl.apply(this,arguments)}}
 if(typeof olBotBid==="function"){const _bb=olBotBid;olBotBid=function(L){try{if(olGet())return}catch(e){}return _bb.apply(this,arguments)}}
 if(typeof olAct==="function"){const _oa=olAct;olAct=function(a,v,b){try{if(LGOFF[a]&&olGet()){ol.msg="A liga joga com o Seu Clube: elenco e escalação vêm do Campeonato online. O mercado entre amigos entra junto com o servidor.";render();return true}if(a==="olOpen")ligaSync()}catch(e){}return _oa.apply(this,arguments)}}
 /* ---------- tela do Seu Clube ---------- */
 let scMsg="";
 function scH(){try{if(typeof rkLoad==="function"){const r=rkLoad();if(r.cyc!=null&&r.cyc!==cyc().n){const m=serPrize(r);rkSave(r);if(m)scMsg=(scMsg?scMsg+" ":"")+m}}}catch(e){}const o=olGet(),c=cyc(),x=xLoad(),L=ljLoad(),e=evNow(),ev=x.ev&&x.ev.cyc===e.cyc?x.ev:{n:0,got:0},{ce}=ceSt();
  const club=o?clubOf(o):null,due=sponDue(JSON.parse(JSON.stringify(x))),gi=giftIdx(),am=x.am&&x.am.d===today()?x.am.n:0;
  return `<div class="top"><h2>Seu Clube</h2><button class="back" data-act="go" data-to="home">Voltar</button></div>${scMsg?`<p class="small planst fb">${esc(scMsg)}</p>`:""}
  <div class="card main scH"><small class="muted">Ciclo do online · dia ${c.day} de 28 · ${pl(c.left+1,"dia","dias")} pro fim</small><h3 style="margin:4px 0 8px">${club?esc(club.n):"Você ainda não fundou o seu clube"}</h3>
   ${club?`<p class="small" style="margin:0 0 8px">${DIVN[club.div]||""} divisão do Campeonato online. É o mesmo time no Campeonato, na Liga de ranking, na liga com amigos, na Copa do Elenco e nos amistosos.</p>`:`<button class="btn" data-act="olcNew">Fundar o Seu Clube</button>`}
   <div class="pk2"><div><small>Dinheiro do clube</small><b>${club?money(club.cash):"sem clube"}</b><span class="small muted">mercado, salários, estrutura</span></div><div><small>Moedas da loja</small><b>${L.mo}</b><span class="small muted">visual e conforto</span></div></div></div>
  <div class="card"><div class="row" style="justify-content:space-between;align-items:center;gap:8px"><div><b>Patrocinador do dia</b><br><small class="muted">${club?money(SPV[Math.min(3,club.div)])+" por dia, acumula até 3 dias":"Precisa do clube fundado"}</small></div><button class="chip" data-act="scSpon" ${club&&due?"":"disabled"}>${due?"Receber"+(due>1?" ("+due+" dias)":""):"Amanhã tem"}</button></div>
   <div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin-top:10px"><div><b>Presente do dia</b><br><small class="muted">${GIFT.map((v,i)=>i===gi?"<b>"+v+"</b>":v).join(" · ")} moedas</small></div><button class="chip" data-act="scGift" ${x.gf===today()?"disabled":""}>${x.gf===today()?"Aberto":"Abrir"}</button></div></div>
  <div class="card"><small class="muted">Evento do mês</small><h3 style="margin:2px 0 4px">${esc(e.t)}</h3><p class="small" style="margin:0">${e.cyc>=3?esc(e.d3)+`. ${EVD} jogos por dia contam.</p><div class="serB"><i style="width:${Math.min(100,ev.n/e.g3[2]*100)}%"></i></div><span class="r3M">${e.g3.map((k,i)=>`<span class="${(ev.got||0)>i?"ok":""}"><b>${k}</b>${i?"":"Pacote Base e "}${EVP3[i]} moedas</span>`).join("")}</span><p class="small muted" style="margin:4px 0 0">${(ev.got||0)>=3?"Completo!":ev.n+" de "+e.g3[ev.got||0]}`:esc(e.d)+`. Prêmio: ${EVP} moedas e um Pacote Base.</p><div class="serB"><i style="width:${Math.min(100,ev.n/e.goal*100)}%"></i></div><p class="small muted" style="margin:4px 0 0">${ev.got?"Cumprido!":ev.n+" de "+e.goal}`}. Vale Campeonato, ranking e Copa do Elenco.</p></div>
  <div class="card"><small class="muted">Copa do Elenco · ${ceW()?"uma por semana":"modo à parte"}</small><h3 style="margin:2px 0 4px">${ce.done?(ceW()?"Eliminado nesta semana":"Eliminado neste ciclo"):ce.g.length>=CEN?"Campeão da Copa do Elenco!":"Jogo "+(ce.g.length+1)+" de "+CEN}</h3>
   <p class="small" style="margin:0 0 6px">Cada jogador entra em no máximo ${CEMAX} jogos: rode o elenco. Não cansa nem lesiona ninguém no Seu Clube.</p>
   ${ce.g.map((g,i)=>`<p class="small" style="margin:2px 0">${i+1}. ${esc(g.o)}: ${g.gf} x ${g.ga}${g.pens?" (pên. "+esc(g.pens)+")":""} ${g.w?"✓":"✗"}</p>`).join("")}
   ${club&&!ce.done&&ce.g.length<CEN?ceSquadH(o,ce)+`<button class="btn" data-act="scCe" style="margin-top:6px">Jogar o jogo ${ce.g.length+1}</button>`:""}</div>
  <div class="card"><small class="muted">Amistoso · ${am} de ${AMN} hoje</small><h3 style="margin:2px 0 6px">Testar a tática</h3><div class="row" style="gap:6px;flex-wrap:wrap">${[["fraco","Rival mais fraco"],["igual","Do seu nível"],["forte","Mais forte"]].map(v=>`<button class="chip" data-act="scAm" data-v="${v[0]}" ${club&&am<AMN?"":"disabled"}>${v[1]}</button>`).join("")}</div><p class="small muted" style="margin:6px 0 0">Não cansa, não lesiona, não conta pra nada.</p></div>
  ${typeof rkLoad==="function"?serH():""}`}
 if(typeof V!=="undefined"){V.seuclube=scH}
 if(typeof onlineH==="function"){const _oh=onlineH;onlineH=function(){const h=_oh.apply(this,arguments);try{const o=olGet(),c=cyc();
   return h.replace(/(<h3 class="sec">[^<]*<\/h3>)/,`$1<button class="card scBtn" data-act="go" data-to="seuclube" style="display:block;width:100%;text-align:left"><small class="muted">Seu Clube · dia ${c.day} de 28</small><br><b>${o?esc(o.S.car.me):"Funde o seu clube"}</b> <span class="small muted">${o?money(o.S.car.cash||0)+" no caixa · ":""}${ljLoad().mo} moedas</span></button>`)}catch(e){return h}}}
 /* ---------- 5. Patrocínio da temporada: renomeado na fonte (loja2, ui-loja2, sketch168/170/174) ---------- */
 /* ---------- ações ---------- */
 const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="scSpon"){scMsg=sponTake();render();return true}
  if(a==="scGift"){scMsg=giftTake();render();return true}
  if(a==="scCe"){scMsg=cePlay();render();return true}
  if(a==="ceRest"){ceRest(v);render();return true}
  if(a==="scAm"){scMsg=amPlay(v);render();return true}
  if(a==="go"&&v===undefined&&b&&b.dataset&&b.dataset.to==="seuclube"){scMsg="";}
  return _ca.apply(this,arguments)};
 M206.sponTake=sponTake;M206.giftTake=giftTake;M206.olGet=olGet;M206.xLoad=xLoad;M206.xSave=xSave;
 try{if(typeof document!=="undefined"&&document.createElement){const st=document.createElement("style");st.textContent=
  ".pk2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.pk2>div{background:rgba(255,255,255,.05);border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:2px}.pk2 b{font-size:20px}"+
  ".serB{position:relative;height:8px;border-radius:6px;background:rgba(255,255,255,.12);margin:8px 0 0;overflow:visible}.serB i{display:block;height:100%;border-radius:6px;background:#2EE6C4}.serB span{position:absolute;top:-3px;width:2px;height:14px;background:rgba(255,255,255,.5)}";
  document.head.appendChild(st)}}catch(e){}
})();
