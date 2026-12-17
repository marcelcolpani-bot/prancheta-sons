/* sketch 193 (Lote 1, mundo vivo): os outros jogos da liga deixam de ser sorteio com força fixa.
   Cada jogo entre outros clubes agora leva em conta:
   - mando de campo (calibrado pra ~48% vitória do mandante, ~25% empate, ~27% visitante, ~2,5 gols por jogo,
     perto da Série A recente);
   - fase do time (últimos 5 jogos: time embalado rende mais, time em crise rende menos);
   - desfalques: de vez em quando um clube perde peças por algumas rodadas (lesão, suspensão, rodízio);
   - técnico: o gás do técnico novo e a reputação dele em relação ao tamanho do clube (sketch 195).
   E isso chega no SEU jogo: o rival desfalcado, com técnico novo ou com técnico acima do tamanho do clube
   entra com o rendimento ajustado, e o lance a lance avisa antes de a bola rolar.
   Na rodada, o placar dos outros jogos aparece com o mandante primeiro.
   Calibração em /home/claude/audit/l1/cal2.js. */
(function(){
 const LGH=0.22,LGF=0.3,LGK=1.16/1.31,INJP=0.04;
 function lgHomeA(T,ev,i,j){const h=T.tab.length-1,r=ev.r||0,rr=r%h;return ((i+j+rr)%2===0)!==(r>=h)}
 window.lgHomeA=lgHomeA;
 const cb=t=>{try{return typeof coachBon==="function"?coachBon(t):0}catch(e){return 0}};
 function extra(t){let v=0;if(t.tmp&&t.tmp.n>0)v-=t.tmp.v;if(t.bounce&&t.bounce.n>0)v+=t.bounce.v;return v+cb(t)}
 function eff(t){let v=(t.str||70)+extra(t);if(t.fm&&t.fm.length)v+=t.fm.reduce((a,x)=>a+x,0)*LGF;return v}
 const curCar=()=>{try{return typeof S!=="undefined"&&S&&S.car?S.car:null}catch(e){return null}};
 function tick(T,t){if(t.tmp&&--t.tmp.n<=0)t.tmp=null;if(t.bounce&&--t.bounce.n<=0)t.bounce=null;
  if(!t.tmp&&Math.random()<INJP){t.tmp={v:+(1.5+Math.random()*2).toFixed(1),n:2+Math.floor(Math.random()*4)};
   try{const car=curCar();if(car&&!car.ol&&t.tmp.v>=3&&typeof bibNews==="function"&&T.newsR!==T.step){const top=standing(T).slice(0,6).some(r=>r===t);
    if(top){T.newsR=T.step;bibNews(car,pick([t.name+" perde titulares e fica desfalcado nas próximas "+t.tmp.n+" rodadas",t.name+" tem baixas importantes: "+t.tmp.n+" rodadas sem peças do time titular"]))}}}catch(e){}}}
 window.lgEff=eff;window.lgExtra=extra;
 simLg=function(T,i,j,ev){const a=T.tab[i],b=T.tab[j];
  const aH=ev&&ev.type==="liga"?lgHomeA(T,ev,i,j):null,H=aH==null?0:aH?LGH:-LGH,d=(eff(a)-eff(b))/14;
  const sk=(()=>{try{return typeof coachStyK==="function"?coachStyK(a)*coachStyK(b):1}catch(e){return 1}})(),g=GL*1.35*LGK*sk;let ga=pois(g*Math.exp(d+H)),gb=pois(g*Math.exp(-d-H));
  if(Math.abs(ga-gb)===1&&Math.random()<0.06){if(ga>gb)ga=gb;else gb=ga} /* gols correlacionados: empate um pouco mais comum, como na vida real */
  try{if(i!==0)tick(T,a);if(j!==0)tick(T,b)}catch(e){}
  if(ev&&aH===false)(ev.hm=ev.hm||{})[i+"-"+j]=1;
  return [ga,gb]};
 /* placar dos outros jogos com o mandante primeiro */
 const _sa=seasonApply;seasonApply=function(T,Sx,M){const ev=T&&T.cal&&T.cal[T.step];const r=_sa.apply(this,arguments);
  try{if(ev&&ev.type==="liga"&&ev.hm&&T.last){const fl={};ev.pairs.forEach(([i,j])=>{if(ev.hm[i+"-"+j])fl[T.tab[i].name+"|"+T.tab[j].name]=1});
   T.last=T.last.map(x=>{const m=x.match(/^(.+) (\d+) x (\d+) (.+)$/);if(m&&fl[m[1]+"|"+m[4]])return m[4]+" "+m[3]+" x "+m[2]+" "+m[1];return x})}}catch(e){}
  return r};
 /* o mundo vivo chega no seu jogo (O.wv: ajuste em %, separado da dificuldade) */
 const _mu=mult;mult=function(T,s){const v=_mu.apply(this,arguments);return T&&T.wv?v*(1+T.wv/100):v};
 const _ch=carHome;carHome=function(Sx,O,ev){const h=_ch.apply(this,arguments);
  try{const car=Sx.car,T=Sx.season;if(car&&!car.ol&&T&&T.tab&&O){O.wv=0;const row=T.tab.find(r=>!r.me&&(r.team===O||r.name===O.name));
   if(row){const x=extra(row);O.wv=Math.max(-4,Math.min(3,x));
    if(typeof M!=="undefined"&&M&&M.opp===O){const L=[];
     if(row.tmp&&row.tmp.n>0)L.push("O "+O.name+" vem desfalcado: peças do time titular fora por mais "+row.tmp.n+" rodada"+(row.tmp.n>1?"s":"")+".");
     if(row.bounce&&row.bounce.n>0)L.push("Técnico novo no "+O.name+": o time vem mordido, querendo mostrar serviço.");
     const ci=typeof coachInfo==="function"?coachInfo(car,O.name):null;if(ci)L.push("Técnico deles: "+ci.n+(ci.tit&&ci.tit.length?" (campeão em "+ci.tit.length+" temporada"+(ci.tit.length>1?"s":"")+")":"")+".");
     L.reverse().forEach(t=>M.log.unshift({m:0,c:"opp",t}))}}}}catch(e){}
  return h};
})();
