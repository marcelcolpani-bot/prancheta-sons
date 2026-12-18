/* sketch 192 (Lote 1, mundo vivo): mando de campo em toda copa.
   Copa Nacional (modelo Copa do Brasil): 1ª fase em jogo único na casa do time menor, e o empate classifica o visitante;
     2ª fase em jogo único na casa do menor (empate vai pros pênaltis); oitavas, quartas, semifinal e FINAL em ida e volta.
   Copa Continental e Prata: grupo com mando alternado; quartas e semifinal em ida e volta; final em campo neutro.
   Estadual: mata-mata em jogo único na casa de quem é maior (melhor campanha); final em ida e volta.
   Supercopa e Mundial: campo neutro.
   Ida e volta são dois eventos do calendário, com uma rodada da liga no meio. Na volta vale o agregado
   (sem gol fora); empate no agregado vai pros pênaltis. A nota dos jogadores e o veredito usam o placar real do jogo.
   O técnico rival e o lance a lance conhecem o agregado. Jogo de copa em casa dá bilheteria.
   Os confrontos entre outros clubes também pesam mando (jogo único) e os dois jogos (menos zebra). */
(function(){
 if(typeof KN==="undefined"||typeof isHome!=="function")return;
 const MODE={nac:["low1","low","two","two","two","two"],cont:["alt","alt","alt","two","two","neutral"],pra:["alt","alt","alt","two","two","neutral"],
  mund:["neutral","neutral"],est:["high","high","high","two"],sup:["neutral"],smund:["neutral","neutral","neutral","neutral"]};
 const modeOf=(tp,st)=>(MODE[tp]||[])[st]||null;
 const cupTwoLeg=ev=>!!ev&&modeOf(ev.type,ev.stage)==="two";
 const cupNeutral=ev=>!!ev&&modeOf(ev.type,ev.stage)==="neutral";
 window.cupTwoLeg=cupTwoLeg;window.cupNeutral=cupNeutral;window.CUPMODE=MODE;
 const CUPGATE=1.2; /* mata-mata em casa enche mais que rodada de liga */
 const lvl=(tp,r,d)=>(r||70)-(tp==="nac"&&d!=null&&d>=0?d*6:0);
 function sides(S,ev){const car=S.car,K=S.season.ko[ev.type],e=koOpp(K,car.me,ev);if(!e)return null;
  const c=carClub(car),d=e.d!=null?e.d:car.world.findIndex(L=>L.some(x=>x.n===e.n));
  return {mine:lvl(ev.type,c?c.r:70,car.div),his:lvl(ev.type,e.r,d)}}
 function strongMe(S,ev){const x=sides(S,ev);if(!x)return null;return x.mine>x.his||(x.mine===x.his&&(S.car.year||1)%2===0)}
 const _isHome=isHome;
 isHome=function(S,ev){
  if(!ev||ev.type==="liga"||!S||!S.car||!S.season||!S.season.ko||!S.season.ko[ev.type])return _isHome.apply(this,arguments);
  try{const md=modeOf(ev.type,ev.stage);if(!md||md==="neutral")return null;
   const K=S.season.ko[ev.type];
   if(md==="alt"){if(!(K.grp&&!K.grp.done))return null;return (ev.stage+(S.car.year||1)+(S.car.hs||0))%2===0}
   const st=strongMe(S,ev);if(st==null)return null;
   if(md==="low"||md==="low1")return !st;
   if(md==="high")return st;
   if(md==="two")return ev.leg===2?st:!st;
  }catch(e){}
  return null};

 /* ---------- calendário: a volta vira um evento próprio, depois da rodada seguinte da liga ---------- */
 /* Mundial depois da última rodada da liga (no fim do ano, como na vida real), não colado na final continental */
 function mundEnd(T){if(T.mundMv)return;T.mundMv=1;const st=T.step||0,mv=[];for(let i=T.cal.length-1;i>=st;i--){if(T.cal[i].type==="mund"){mv.unshift(T.cal[i]);T.cal.splice(i,1)}}
  if(!mv.length)return;let j=-1;T.cal.forEach((e,i)=>{if(e.type==="liga")j=i});let k=j+1;while(k<T.cal.length&&T.cal[k].type!=="smund")k++;
  T.cal.splice(Math.max(st,k),0,...mv)}
 function split(T){if(!T||!T.cal)return;try{mundEnd(T)}catch(e){}for(let i=Math.max(0,T.step||0);i<T.cal.length;i++){const e=T.cal[i];
   if(e.type==="liga"||e.leg||!cupTwoLeg(e))continue;
   e.leg=1;if(e.type==="est"){T.cal.splice(i+1,0,{type:e.type,stage:e.stage,leg:2});continue}
   let j=i+1;while(j<T.cal.length&&T.cal[j].type!=="liga")j++;
   const v={type:e.type,stage:e.stage,leg:2};
   if(j<T.cal.length)T.cal.splice(j+1,0,v);else T.cal.splice(i+1,0,v)}}
 const voltaOf=(T,i)=>{const e=T.cal[i];for(let k=i+1;k<T.cal.length;k++){const v=T.cal[k];if(v.type===e.type&&v.stage===e.stage&&v.leg===2)return v}return null};
 const tag=T=>{try{if(T&&T.ko)Object.keys(T.ko).forEach(k=>{if(T.ko[k])T.ko[k].tp=k})}catch(e){}};
 const _se=seasonEvent;seasonEvent=function(T,S){tag(T);try{if(S&&S.car&&!S.car.ol)split(T)}catch(e){}return _se.apply(this,arguments)};

 /* ---------- chave: a ida de quem já caiu não avança nada; o avanço acontece na volta ---------- */
 const nz=()=>(Math.random()+Math.random()+Math.random()-1.5)*6;
 const KOHB=1.2;window.KOHB=KOHB;
 const _ka=koAdvance;koAdvance=function(K,me,myWin){
  try{if(K&&K.br&&K.br.length>=2&&K.tp&&!(K.grp&&!K.grp.done)){const n=K.br.length,tp=K.tp,nm=KN[tp]?KN[tp][1].length:0,st=nm-1-Math.round(Math.log2(n/2)),md=modeOf(tp,st);
   const olc=(()=>{try{return typeof S!=="undefined"&&S&&S.car&&S.car.ol}catch(e){return false}})();
   if(md==="two"&&me==null&&!olc){if(K.hold!==st){K.hold=st;return}K.hold=null} /* chamada da ida (você fora): espera a volta */
   if(md&&md!=="alt"){const fx=Object.assign({},K.fix||{});
    for(let k=0;k<n;k+=2){const a=K.br[k],b=K.br[k+1];if(!b||(me&&(a.n===me||b.n===me))||fx[a.n]!=null||fx[b.n]!=null)continue;
     const la=lvl(tp,a.r,a.d),lb=lvl(tp,b.r,b.d);let sa,sb;
     if(md==="two"){sa=la+(nz()+nz())/1.6;sb=lb+(nz()+nz())/1.6}
     else if(md==="neutral"){sa=la+nz();sb=lb+nz()}
     else{const aHome=md==="high"?(la>lb||(la===lb&&Math.random()<0.5)):(la<lb||(la===lb&&Math.random()<0.5));
      sa=la+nz()+(aHome?KOHB:0);sb=lb+nz()+(aHome?0:KOHB);
      if(md==="low1"){if(aHome)sb+=1.5;else sa+=1.5}} /* 1ª fase: empate classifica o visitante */
     fx[a.n]=sa>=sb}
    K.fix=fx}}}catch(e){}
  return _ka.apply(this,arguments)};

 /* ---------- perna atual ---------- */
 const curEv=S=>{try{return S&&S.car&&S.season?S.season.cal[S.season.step]:null}catch(e){return null}};
 function legOf(S){const ev=curEv(S);if(!ev||!ev.leg||!S.season.ko||!S.season.ko[ev.type]||!cupTwoLeg(ev))return 0;return ev.leg===2?2:1}
 const legTxt=ev=>{try{if(cupTwoLeg(ev)&&!ev.leg)return "";if(cupTwoLeg(ev))return ev.leg===2?", volta"+(ev.l1?" (ida: "+ev.l1.gf+" x "+ev.l1.ga+")":""):", ida";if(cupNeutral(ev))return ", campo neutro";if(modeOf(ev.type,ev.stage)==="low1")return ", empate classifica o visitante"}catch(e){}return ""};
 window.cupLegTxt=legTxt;
 const _ch=carHome;carHome=function(Sx,O,ev){const h=_ch.apply(this,arguments);
  try{if(typeof M!=="undefined"&&M&&M.opp===O&&ev&&ev.type!=="liga"){const t=legTxt(ev);if(t&&typeof M.label==="string"&&M.label.indexOf(t)<0)M.label+=t;
   M.leg=cupTwoLeg(ev)&&ev.leg?(ev.leg===2?2:1):0;M.ko1=!M.leg&&!isGrp(Sx.season,ev)&&!!(Sx.season.ko&&Sx.season.ko[ev.type]);M.l1=ev.leg===2&&ev.l1?{gf:ev.l1.gf,ga:ev.l1.ga}:null;
   if(M.leg===2&&M.l1)M.log.unshift({m:0,c:"opp",t:"Volta. Na ida ficou "+M.l1.gf+" x "+M.l1.ga+(M.l1.gf>M.l1.ga?": você joga pelo empate.":M.l1.gf<M.l1.ga?": você precisa tirar a diferença.":": quem vencer passa; empate no agregado vai pros pênaltis.")});
   else if(M.leg===1)M.log.unshift({m:0,c:"opp",t:"Jogo de ida. A decisão fica pra volta, "+(isHome(Sx,Object.assign({},ev,{leg:2}))?"na sua casa":"na casa deles")+"."});
  }}catch(e){}return h};
 window.aggNow=M=>M&&M.leg===2&&M.l1?[M.gf+M.l1.gf,M.ga+M.l1.ga]:null;

 /* ---------- fim de jogo ---------- */
 function autoPens(M){const p=clamp(0.5+(M.cur.us.gk-M.cur.th.gk)/160+(M.cur.us.pkFIN-M.cur.th.pkFIN)/300,0.34,0.66),w=Math.random()<p;
  M.pens=w?pick(["5 a 4","4 a 3","4 a 2"]):pick(["4 a 5","3 a 4","2 a 4"]);M.win=w}
 const _fin=finish;finish=function(Sx,M){
  if(!M||M.league)return _fin.apply(this,arguments);
  const ev=curEv(Sx),leg=legOf(Sx),md=ev&&Sx.season&&Sx.season.ko&&Sx.season.ko[ev.type]?modeOf(ev.type,ev.stage):null;
  if(leg===1){M.leg=1;M.league=true;return _fin.apply(this,arguments)} /* ida: vale empate; notas e moral com o placar real */
  if(leg===2||(md==="low1"&&M.gf===M.ga)){
   M.league=true;const r=_fin.apply(this,arguments);M.league=false;
   if(leg===2){const l1=ev.l1||{gf:0,ga:0},tf=M.gf+l1.gf,ta=M.ga+l1.ga;M.leg=2;M.agg=[tf,ta];
    if(tf!==ta)M.win=tf>ta;else if(M.manualPens){M.win=null;M.pensPending=true}else autoPens(M);
    M.log.unshift({m:90,c:"opp",t:"Agregado "+tf+" x "+ta+(M.win===true?": classificado.":M.win===false?": eliminado.":": pênaltis.")})}
   else{const h=isHome(Sx,ev);M.win=h===false;M.log.unshift({m:90,c:"opp",t:M.win?"Empate classifica o visitante: você passa.":"Empate classifica o visitante: você está fora."})}
   return r}
  return _fin.apply(this,arguments)};
 if(typeof resTxt==="function"){const _rt=resTxt;resTxt=function(){try{if(typeof M!=="undefined"&&M&&S&&S.car){
   if(M.leg===1)return (M.gf>M.ga?"Vitória":M.gf<M.ga?"Derrota":"Empate")+" na ida";
   if(M.leg===2&&M.agg&&M.win!=null)return (M.win?"Classificado":"Eliminado")+" (agregado "+M.agg[0]+" x "+M.agg[1]+(M.pens?", pênaltis "+M.pens:"")+")"}}catch(e){}
  return _rt.apply(this,arguments)}}

 /* ---------- temporada: a ida não mexe na chave nem na artilharia das copas; bilheteria de copa ---------- */
 /* bilheteria de copa: valor por jogo que não depende do tamanho da temporada (19 jogos em casa por ano de referência),
    com peso por competição e fase (estadual no começo enche pouco; final enche o dobro) */
 const GW={est:[0.35,0.45,0.7,1.2],nac:[0.6,0.6,1.0,1.1,1.3,2.0],cont:[1.0,1.0,1.0,1.2,1.4,2.0],pra:[0.8,0.8,0.8,1.0,1.2,1.6],sup:[1.5],mund:[1.5,2.0],smund:[1.2,1.4,1.6,2.0]};
 function gate(Sx,T,home,ev){try{const car=Sx.car;if(!car||car.ol||home!==true||!ev)return;const pos=standing(T).findIndex(c=>c.me)+1,n=T.tab.length;
  const w=((GW[ev.type]||[])[ev.stage])||1,base=0.3*(car.cota||0)*DM[car.dif||0]/19*(1+0.22*(stOf(car).est-1))*(0.7+0.6*(n-pos)/(n-1)),b=base*w;
  car.cash=(car.cash||0)+b;const f=car.fin=car.fin&&car.fin.sp!=null?car.fin:{sp:0,bi:0,mk:0,o:0};f.bi+=b;(T.last=T.last||[]).push("Bilheteria do jogo de copa: "+money(b)+".")}catch(e){}}
 const _sa=seasonApply;seasonApply=function(T,Sx,M){const ev=T&&T.cal&&T.cal[T.step];
  let home=null;try{if(Sx&&Sx.car&&ev&&ev.type!=="liga"&&T.ko&&T.ko[ev.type])home=isHome(Sx,ev)}catch(e){}
  if(Sx&&Sx.car&&ev&&ev.leg===1&&T.ko&&T.ko[ev.type]&&!isGrp(T,ev)){
   T.last=[];Sx.car.played=(Sx.car.played||0)+1;try{oppGoals(M)}catch(e){}
   const inf=KN[ev.type],v=voltaOf(T,T.step);if(v)v.l1={gf:M.gf,ga:M.ga,opp:M.opp?M.opp.name:""};
   ev.my=[M.gf,M.ga,M.opp?M.opp.name:"",0];
   T.last.push(inf[0]+", "+inf[1][ev.stage]+", ida: "+((typeof S!=="undefined"&&S&&S.car&&S.car.me)?S.car.me:"Seu time")+" "+M.gf+" x "+M.ga+" "+(M.opp?M.opp.name:"")+". A volta é "+(v&&isHome(Sx,v)?"em casa":"fora")+".");
   gate(Sx,T,home,ev);T.step++;return}
  const r=_sa.apply(this,arguments);
  try{if(ev&&ev.leg===2&&M&&M.agg){const pre=KN[ev.type][0]+", "+KN[ev.type][1][ev.stage]+":";
   T.last=T.last.map(x=>x.indexOf(pre)===0?x.replace(KN[ev.type][1][ev.stage]+":",KN[ev.type][1][ev.stage]+", volta:").replace(/ x (\d+) (.+?)( \(pênaltis|$)/,(m,a,b,c)=>" x "+a+" "+b+" (agregado "+M.agg[0]+" x "+M.agg[1]+")"+c):x)}}catch(e){}
  try{if(ev&&ev.type!=="liga"&&ev.leg!==1&&T.ko&&T.ko[ev.type])gate(Sx,T,home,ev)}catch(e){}
  return r};
})();
