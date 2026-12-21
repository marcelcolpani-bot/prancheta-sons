/* sketch 247 (21/dez, Marcel): copas do Campeonato online, dentro da carreira.
   Desenho: claude/elastico-online-desenho-completo-v2.md (v2.2)
   - Copa do País: 4ª, 3ª, 2ª e 1ª divisão juntas. Fase 1 (4ª x 3ª), Fase 2 (vencedores + os 6 mais fracos da 2ª),
     16 avos (10 vencedores + os 8 mais fortes da 2ª + os 14 da 1ª, sem 1ª x 1ª). Até os 16 avos jogo único na casa do menor;
     oitavas, quartas e semi em ida e volta; final em jogo único, campo neutro.
   - Supercopa do País (dia 1, 20h): campeão da 1ª divisão x campeão da Copa do País da temporada anterior.
   - Taça das Divisões (dias 5 e 8): os 4 campeões de divisão da temporada anterior. Semi A x D e B x C, final.
   - Copa às 13h, liga no horário combinado: quem vai longe joga 2 vezes no mesmo dia.
   - Cada jogo acontece na hora dele, com o seu time e o seu plano; o que você não joga roda sozinho.
   - Copa do Elenco e amistoso saem do Seu Clube. */
(function(){
 if(typeof KN==="undefined"||typeof olCatchUp!=="function"||typeof OL246==="undefined")return;
 const {C0,DAY,H}=OL246;
 const now=()=>typeof olNow==="function"?olNow():Date.now();
 const TY=["opais","osup","otd"];
 Object.assign(KN,{opais:["Copa do País",["1ª fase","2ª fase","16 avos","oitavas","quartas","semifinal","final"],[.01,.015,.03,.05,.09,.16,.3]],
  osup:["Supercopa do País",["final"],[.08]],otd:["Taça das Divisões",["semifinal","final"],[.03,.06]]});
 if(typeof CUPMODE!=="undefined")Object.assign(CUPMODE,{opais:["low","low","low","two","two","two","neutral"],osup:["neutral"],otd:["low","low"]});
 if(typeof CALC!=="undefined")Object.assign(CALC,{opais:["#6FD39A","Copa do País"],osup:["#E9EEF3","Supercopa"],otd:["#F2C14E","Taça das Divisões"]});
 /* dia de cada jogo no ciclo */
 const PDAY=[[3],[6],[9],[11,13],[16,18],[20,22],[25]],TDDAY=[5,8],SUPDAY=1;
 const ent=(c,d)=>({n:c.n,r:c.r,pl:c.pl||"CR",d});
 const inBr=(K,me)=>!!(K&&K.br&&K.br.some(e=>e&&e.n===me));
 const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 function champsOf(car){const W=car.world,L=car.lgCh||[];return [0,1,2,3].map(d=>{const n=L[d];const c=n&&W.flat().find(x=>x.n===n);if(c){const dd=W.findIndex(x=>x.includes(c));return ent(c,dd)}
   const t=W[d].filter(x=>x.n!==car.me).sort((a,b)=>b.r-a.r)[0];return ent(t,d)})} /* sem campeão anterior (1ª temporada): os mais fortes de cada divisão, nunca o clube novo */
 function build(S){const car=S.car,T=S.season,W=car.world;if(!W||W.length<4)return;
  /* Copa do País */
  const d3=sh(W[3].map(c=>ent(c,3))),d2=sh(W[2].map(c=>ent(c,2))),br=[];for(let i=0;i<Math.min(d3.length,d2.length);i++)br.push(d3[i],d2[i]);
  const s1=W[1].slice().sort((a,b)=>a.r-b.r).map(c=>ent(c,1));
  const K={alive:true,tp:"opais",br,weak:s1.slice(0,6),strong:s1.slice(6),top:W[0].map(c=>ent(c,0))};
  /* Taça das Divisões e Supercopa (temporada anterior) */
  const ch=champsOf(car),uniq=[];ch.forEach(e=>{if(!uniq.some(u=>u.n===e.n))uniq.push(e)});
  const fill=W.flat().filter(x=>x.n!==car.me).sort((a,b)=>b.r-a.r).map(c=>ent(c,W.findIndex(x=>x.includes(c))));while(uniq.length<4){const f=fill.find(e=>!uniq.some(u=>u.n===e.n));if(!f)break;uniq.push(f)}
  const TD={alive:true,tp:"otd",br:[uniq[0],uniq[3],uniq[1],uniq[2]]};
  const cc=car.o247c&&W.flat().find(x=>x.n===car.o247c);let sa=ch[0],sb=cc?ent(cc,W.findIndex(x=>x.includes(cc))):null;
  if(!sb||sb.n===sa.n){const v=W[0].slice().sort((a,b)=>b.r-a.r).find(c=>c.n!==sa.n);sb=ent(v,0)}
  const SU={alive:true,tp:"osup",br:[sa,sb]};
  T.ko=Object.assign(T.ko||{},{opais:K,otd:TD,osup:SU});
  ["opais","otd","osup"].forEach(k=>{if(!inBr(T.ko[k],car.me)&&k!=="opais")T.ko[k].alive=false});
  /* calendário: cada copa antes da rodada da liga do mesmo dia */
  const ev=[];ev.push({type:"osup",stage:0,day:SUPDAY});TDDAY.forEach((d,k)=>ev.push({type:"otd",stage:k,day:d}));
  PDAY.forEach((ds,k)=>ds.forEach((d,j)=>{const e={type:"opais",stage:k,day:d};if(ds.length>1)e.leg=j+1;ev.push(e)}));
  ev.forEach(e=>{e.o247=1;let i=T.cal.findIndex((x,ix)=>ix>=T.step&&x.type==="liga"&&x.r+2>=e.day);
   if(i<0)i=T.cal.length;
   T.cal.splice(i,0,e)});
  T.o247=1}
 /* entra gente nova na chave na 2ª fase e nos 16 avos */
 function inj(K){if(!K||K.tp!=="opais"||!K.br)return;
  if(K.br.length===14&&!K.i1){K.i1=1;const w=sh(K.br),nb=[];K.weak.forEach((e,i)=>nb.push(w[i],e));for(let i=K.weak.length;i<w.length;i+=2)nb.push(w[i],w[i+1]);K.br=nb.filter(Boolean)}
  else if(K.br.length===10&&K.i1&&!K.i2){K.i2=1;const o=sh(K.br.concat(K.strong)),t=sh(K.top),nb=[];t.forEach((e,i)=>nb.push(o[i],e));for(let i=t.length;i<o.length;i+=2)nb.push(o[i],o[i+1]);K.br=nb.filter(Boolean)}}
 const _ka=koAdvance;koAdvance=function(K){const r=_ka.apply(this,arguments);try{inj(K)}catch(e){logE(e)}
  try{if(K&&K.tp==="opais"&&K.done&&typeof S!=="undefined"&&S&&S.car&&S.car.ol)S.car.o247c=K.champ}catch(e){}return r};
 /* jogos que não são seus (você ainda não entrou, já caiu, ou não está nessa taça) rodam sozinhos */
 const _se=seasonEvent;seasonEvent=function(T,Sx){try{if(Sx&&Sx.car&&Sx.car.ol&&T&&T.ko){const me=Sx.car.me;let g=0;
   while(T.step<T.cal.length&&g++<60){const e=T.cal[T.step];if(!e||TY.indexOf(e.type)<0)break;const K=T.ko[e.type];
    if(K&&K.alive&&inBr(K,me))break;
    if(K&&!K.done&&e.leg!==1){koAdvance(K,null,false)}
    T.step++}}}catch(e){logE(e)}return _se.apply(this,arguments)};
 /* hora de cada jogo */
 const dayT=(cn,d,h)=>C0+(cn*28+d-1)*DAY+(h+3)*H;
 function evT(X,e){const o=X.car.ol,cn=o.cn;if(!e)return Infinity;
  if(e.o247)return dayT(cn,e.day,e.type==="osup"?20:13);
  let t=OL246.rt(cn,e.r);try{if(typeof olSch==="function"&&typeof atHour==="function"&&typeof olcRod==="function"&&olcRod(X)===e.r)t=atHour(t,olSch(X).fx)}catch(er){}return t}
 OL246.evT=evT;
 const _cu=olCatchUp;olCatchUp=function(X){let n=0;
  try{if(typeof isOL==="function"&&isOL(X)&&X.season){OL246.init(X);const car=X.car,o=car.ol,T=X.season;o.c247=1;
   if(!T.o247&&!o.end)build(X);
   const r0=typeof olcRod==="function"?olcRod(X):0;
   if(!(car.phase&&car.phase!=="season")&&!o.end){let g=0;
    while(g++<90){const ev=seasonEvent(T,X);if(!ev){o.end=1;break}if(evT(X,ev)>now())break;if(!car.spon&&typeof sponOffers==="function")car.spon=sponOffers(car)[0];olPlayOne(X);n++;if(o.end)break}
    const nx=o.end?null:seasonEvent(T,X);if(nx)o.next=evT(X,nx);if(o.end)o.lastEnd=now();
    if(n){o.seen=0;if(o.join&&r0===0&&n>1&&car.year===1&&!o.joinN){o.joinN=1;OL246.note(X,"Você assumiu o clube na rodada "+(olcRod(X)+1)+": os jogos anteriores do mês já tinham sido jogados pelo clube do jogo, e os pontos são seus. A partir de agora é com você.")}
     if(typeof save==="function")save()}}}}catch(e){logE(e)}
  let m=0;try{m=_cu.apply(this,arguments)}catch(e){logE(e)}
  try{if(isOL(X)&&X.season&&!X.car.ol.end){const nx=seasonEvent(X.season,X);if(nx)X.car.ol.next=evT(X,nx)}}catch(e){logE(e)}
  return n+m};
 /* rótulo do próximo jogo e do hub */
 if(typeof olHubH==="function"){const _oh=olHubH;olHubH=function(X){let h=_oh.apply(this,arguments);try{const ev=X.season&&seasonEvent(X.season,X);if(ev&&ev.o247)h=h.replace("Próximo jogo:","Próximo jogo ("+KN[ev.type][0]+"):")}catch(e){}return h}}
 const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(typeof S!=="undefined"&&S&&S.car&&S.car.ol&&S.season){const ev=seasonEvent(S.season,S);
   if(ev&&ev.o247)h=h.replace(/(<button class="btn ghost olNx"[^>]*>)Próximo jogo:/,"$1"+KN[ev.type][0]+":")}}catch(e){logE(e)}return h};
 /* Seu Clube: sai a Copa do Elenco e o amistoso (as copas agora são dentro do Campeonato online) */
 function cut(h,mark){const i=h.indexOf(mark);if(i<0)return h;let d=0;const re=/<\/?div\b[^>]*>/g;re.lastIndex=i;let m;while((m=re.exec(h))){if(m[0][1]==="/")d--;else d++;if(d===0)return h.slice(0,i)+h.slice(m.index+m[0].length)}return h}
 if(V.seuclube){const _sc=V.seuclube;V.seuclube=function(){let h=_sc.apply(this,arguments);try{
   h=cut(h,'<div class="card"><small class="muted">Copa do Elenco');h=cut(h,'<div class="card"><small class="muted">Amistoso');
   h=h.replace("na liga com amigos, na Copa do Elenco e nos amistosos","na liga com amigos e nas copas do Campeonato").replace("Vale Campeonato, ranking e Copa do Elenco","Vale Campeonato, copas e ranking")}catch(e){logE(e)}return h}}
})();
