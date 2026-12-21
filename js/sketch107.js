/* sketch 107 (06/dez): todas as copas, como na vida real (com outro nome).
   - Copa de cada país com nome próprio.
   - Estadual no Brasil, de janeiro a março, em mata-mata com 16 clubes.
   - Supercopa no começo do ano: campeão da liga contra campeão da copa.
   - Copa Elite (Sul-Americana, Europa, Afro-Asiática) é a principal; Copa Continental Prata é a segunda (4º a 7º da 1ª divisão).
   - Mundial de Clubes anual segue. Supermundial de Clubes a cada 4 anos, com 16 clubes do mundo todo, inclusive de países que não dá pra dirigir. */

/* ---------- nomes ---------- */
const NACN={BR:"Copa Nacional",AR:"Copa da Pátria",EN:"Copa do Reino",ES:"Copa da Coroa",IT:"Copa Tricolor",DE:"Copa Federal",FR:"Copa da República",PT:"Taça Lusitana",NL:"Copa das Tulipas",TR:"Copa do Crescente",US:"Copa da União",MX:"Copa do Sol",KS:"Copa dos Reis",QA:"Copa da Pérola",MA:"Copa do Atlas"};
const praNm=co=>"Copa Continental Prata"+(co==="EU"?" Europa":co==="AA"?" Afro-Asiática":" Sul-Americana");
Object.assign(KN,{est:["Campeonato Estadual",["oitavas","quartas","semifinal","final"],[.004,.008,.04,.056]]/* 21/dez (Marcel): chegar na final paga ~14 mi e o título paga ~20 mi a mais (no fácil) */,sup:["Supercopa",["final"],[.08]],
  pra:["Copa Continental Prata",["grupo, jogo 1","grupo, jogo 2","grupo, jogo 3","quartas","semifinal","final"],[.05,.05,.05,.18,.3,.6]],smund:["Supermundial de Clubes",["oitavas","quartas","semifinal","final"],[1,1.6,2.6,4.5]]});
{const _sc=setCtry;setCtry=function(car){const r=_sc.apply(this,arguments);try{const k=(car&&car.pais)||"BR",kt=ctOf(car);KN.nac[0]=NACN[k]||"Copa Nacional";KN.pra[0]=praNm(kt.co);KN.sup[0]="Supercopa "+(kt.n==="Brasil"?"do Brasil":kt.em.replace(/^(na|no|nos|em) /,"de "));}catch(e){}return r}}

/* ---------- clubes do resto do mundo (não dá pra dirigir, mas jogam o Mundial e o Supermundial) ---------- */
const WCX=[["Azul do Kanto","JP",80],["Vermelho de Kansai","JP",78],["Grená do Rio Han","JP",77],["Dourado do Rio Pérola","JP",76],["Verde-Ouro da Costa Leste","EN",75],
 ["Vermelho do Nilo","AF",79],["Verde do Delta","AF",75],["Laranja da Lagoa","AF",76],["Leões do Cabo Verde Alto","AF",74],["Vermelho das Rochosas","EN",74],["Rubro do Vale Central","HS",75],["Branco do Atlas Alto","AF",77]];
WCX.forEach(([n,pl])=>{if(typeof COL!=="undefined"&&!COL[n])COL[n]=/Azul/.test(n)?["#2B4C9B","#E9EEF3"]:/Verde/.test(n)?["#1F8A4C","#2EE6C4"]:/Dourado|Laranja/.test(n)?["#2EE6C4","#16181A"]:/Branco/.test(n)?["#E9EEF3","#C8382B"]:["#C8382B","#E9EEF3"]});

/* ---------- campos ---------- */
const meE=car=>({n:car.me,r:0,pl:"CR"});
function estField(car){const L=car.world.flatMap((D,d)=>D.filter(c=>c.n!==car.me).map(c=>({n:c.n,r:c.r,pl:c.pl||"CR",d})));const top=shuf(L.filter(x=>x.d<=1)).slice(0,6),rest=shuf(L.filter(x=>x.d>1)).slice(0,9);return top.concat(rest)}
function praField(car){const co=ctOf(car).co,X=getExt(car),n=coN(co);
  let f=Object.keys(X).filter(k=>CT[k].co===co).flatMap(k=>X[k].w[0].slice().sort((a,b)=>b.r-a.r).slice(n,n+3).map(c=>({n:c.n,pl:c.pl||"CR",r:c.r,sa:1})));
  if(co==="SA")f=f.concat(saList(car).flatMap(k=>k.clubs.slice().sort((a,b)=>b.r-a.r).slice(2,4)).map(c=>({n:c.n,pl:"HS",r:c.r,sa:1})));
  f=f.concat(car.world[0].filter(c=>c.n!==car.me).sort((a,b)=>b.r-a.r).slice(3,8).map(c=>({n:c.n,r:c.r,pl:c.pl||"CR",d:0})));
  const seen=new Set(f.map(x=>x.n).concat([car.me]));car.world.slice(0,2).flat().sort((a,b)=>b.r-a.r).forEach(c=>{if(f.length<15&&!seen.has(c.n)){seen.add(c.n);f.push({n:c.n,r:c.r,pl:c.pl||"CR",d:car.world.findIndex(D=>D.includes(c))})}});
  return shuf(f).slice(0,15)}
/* Prata com fase de grupos: 4 grupos de 4, os dois primeiros vão pras quartas */
function praInit(car){const f=praField(car),K={alive:true,grp:{teams:[meE(car),f[0],f[1],f[2]],tb:{}},og:[f.slice(3,7),f.slice(7,11),f.slice(11,15)]};K.grp.teams.forEach(e=>K.grp.tb[e.n]={pts:0,gf:0,ga:0});return K}
function smField(car){const X=getExt(car);
  let f=Object.keys(X).flatMap(k=>X[k].w[0].slice().sort((a,b)=>b.r-a.r).slice(0,CT[k].co==="EU"?2:1).map(c=>({n:c.n,pl:c.pl||"CR",r:c.r,sa:1})));
  f=f.sort((a,b)=>b.r-a.r).slice(0,10).concat(shuf(WCX).slice(0,5).map(([n,pl,r])=>({n,pl,r:r+R(-1,1)})));
  return shuf(f).slice(0,15)}
function supOpp(car,S){const T=S.season,st=standing(T),me=car.me,cupC=T.ko&&T.ko.nac&&T.ko.nac.champ,pos=st.findIndex(c=>c.me)+1;
  const champ=car.div===0?(st[0].me?me:st[0].name):(car.world[0].slice().sort((a,b)=>b.r-a.r)[0]||{}).n;
  const wonLiga=car.div===0&&pos===1,wonCup=cupC===me;if(!wonLiga&&!wonCup)return null;
  let on=wonLiga?(cupC&&cupC!==me?cupC:(st[1]&&st[1].name)):champ;if(!on||on===me)on=st.find(r=>!r.me).name;
  const c=car.world.flat().find(x=>x.n===on)||{n:on,r:DIVT[0]};return {n:c.n,r:c.r,pl:c.pl||"CR",d:car.world.findIndex(D=>D.includes(c))}}
const smYear=car=>((car.year||1)%4)===0;
const smOk=car=>smYear(car)&&(!!car.contNext||(car.hist||[]).some(h=>h.kc&&h.y>(car.year||1)-4)||(car.div===0&&(car.hist||[]).slice(-1).some(h=>h.d===0&&h.pos===1)));

/* ---------- vaga: Prata e Supercopa decididas no fim do ano ---------- */
{const _ce=carEnd;carEnd=function(S){const car=S.car,T=S.season;let sup=null,pos=0;try{pos=standing(T).findIndex(c=>c.me)+1;sup=supOpp(car,S)}catch(e){logE(e)}
  const r=_ce.apply(this,arguments);try{car.supNext=sup;car.praNext=!car.contNext&&car.div===0&&pos>=4&&pos<=7&&!(car.end&&car.end.down);
   if(car.end){car.end.praNext=car.praNext;car.end.supNext=!!sup}}catch(e){logE(e)}return r}}

/* ---------- calendário do ano com todas as competições ---------- */
carCal=function(S){const car=S.car,T=S.season,lg=T.cal.filter(e=>e.type==="liga"),n=lg.length,at={},put=(r,e)=>{(at[r]=at[r]||[]).push(e)},sc=r=>Math.max(0,Math.min(n-1,Math.round(r*n/30)));
  [2,6,10,15,20,26].forEach((r,k)=>put(sc(r),{type:"nac",stage:k}));
  if(car.contNext){[4,8,12,18,22,25].forEach((r,k)=>put(sc(r),{type:"cont",stage:k}));put(n-2,{type:"mund",stage:0});put(n-1,{type:"mund",stage:1})}
  const pra=!!car.praNext&&!car.contNext;if(pra)[5,9,13,19,23,26].forEach((r,k)=>put(sc(r),{type:"pra",stage:k}));
  const pre=[];if((car.pais||"BR")==="BR"&&!car.ol)for(let k=0;k<4;k++)pre.push({type:"est",stage:k});
  const sup=car.supNext&&!car.ol;if(sup)pre.push({type:"sup",stage:0});
  const sm=!car.ol&&smOk(car),post=sm?[0,1,2,3].map(k=>({type:"smund",stage:k})):[];
  T.cal=pre.slice();lg.forEach((e,i)=>{T.cal.push(e);(at[i]||[]).forEach(x=>T.cal.push(x))});post.forEach(x=>T.cal.push(x));
  T.cup={alive:false,won:false,champ:null,in:[]};
  T.ko={nac:{alive:true,br:shuf(cupFill(car,car.world.flatMap((L,d)=>L.map(c=>({n:c.n,r:c.r,pl:c.pl||"CR",d})))))}};
  if(car.contNext){T.ko.cont=contInit(car);T.ko.mund={alive:false}}
  if(pra)T.ko.pra=praInit(car);
  if(pre.some(e=>e.type==="est"))T.ko.est={alive:true,br:shuf([meE(car)].concat(estField(car)))};
  if(sup)T.ko.sup={alive:true,br:[meE(car),car.supNext]};
  if(sm)T.ko.smund={alive:true,br:shuf([meE(car)].concat(smField(car)))};
  car.inCont=!!car.contNext;car.inPra=pra;car.contNext=false;car.praNext=false;car.supNext=null;
  try{calDates(S)}catch(e){logE(e)}};

/* datas: estadual de fevereiro a março (domingos), supercopa uma semana antes da estreia, Supermundial depois da liga */
{const _cd=calDates;calDates=function(S){_cd.apply(this,arguments);try{const T=S.season,F=calFrame(S.car),first=T.cal.findIndex(e=>e.type==="liga");
  const pre=T.cal.slice(0,first);const est=pre.filter(e=>e.type==="est");
  est.forEach((e,k)=>{e.t=addD(F.d0,-7*(2*(est.length-k))-7).getTime();e.wk=-1});
  pre.filter(e=>e.type==="sup").forEach(e=>{e.t=addD(F.d0,-7).getTime();e.wk=-1});
  const lastL=T.cal.filter(e=>e.type==="liga").slice(-1)[0],sm=T.cal.filter(e=>e.type==="smund");sm.forEach((e,k)=>{e.t=addD(new Date(lastL.t),10+7*k).getTime();e.wk=(lastL.wk||0)+2+k})}catch(e){logE(e)}}}
Object.assign(CALC,{est:["#C9A0F2","Estadual"],sup:["#E9EEF3","Supercopa"],pra:["#B8C2CC","Prata"],smund:["#2EE6C4","Supermundial"],cont:["#7DB7E8","Copa Elite"]});
/* pré-temporada: com estadual, ela acontece durante o estadual (o mercado anda junto) */

/* ---------- campeões do ano: registro pras outras telas ---------- */
{const _ka=koApply;koApply=function(S,T,M,ev){const r=_ka.apply(this,arguments);try{const K=T.ko&&T.ko[ev.type];if(K&&(K.won||K.done)&&S.car){const car=S.car;car.koW=car.koW||{};if(K.won)car.koW[ev.type+":"+car.year]=1}}catch(e){logE(e)}return r}}
/* card das competições do ano, na tela de Calendário */
function compCardH(S){const T=S.season;if(!T||!T.ko)return "";const L=Object.keys(T.ko).filter(k=>k!=="fifa"&&KN[k]&&T.ko[k]&&(T.ko[k].br||T.ko[k].grp));
  return `<div class="card"><h3>Competições do ano</h3>${L.map(k=>{const K=T.ko[k];return `<div class="kv"><i class="calDot" style="background:${(CALC[k]||CALC.liga)[0]}"></i><b>${esc(KN[k][0])}</b>: ${koTxt(K)}${K.champ&&!K.won?" · campeão: "+esc(K.champ):""}</div>`}).join("")}</div>`}
{const _cs=calScrH;calScrH=function(S){return compCardH(S)+_cs.apply(this,arguments)}}
/* copa de outro país pros clubes do seu grupo: chave de 64 também */
{const _gf=gCupField;gCupField=function(car,k){let r=_gf.apply(this,arguments);try{if(r&&r.length>64){const own=new Set(((car.grp||{}).clubs||[]).map(G=>G.n));r=r.filter(x=>own.has(x.n)).concat(r.filter(x=>!own.has(x.n)).sort((a,b)=>b.r-a.r)).slice(0,64)}}catch(e){logE(e)}return r}}
