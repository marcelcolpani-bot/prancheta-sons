/* sketch 148 (09/dez): força do clube pelo elenco de verdade (Marcel: "diz que eu sou a 20ª força e a meta é 17º; hoje eu já
   sou a 14ª força e a meta devia ser meio de tabela"). A força vinha de uma nota fixa do clube, que não muda quando você
   monta o elenco. Agora: a força mostrada é a posição da média dos 11 melhores do seu elenco entre os elencos da liga, ao
   vivo. E no começo de cada temporada a meta do presidente sai dessa força (não no meio do ano: a meta combinada vale até
   o fim da temporada). */
const t11_148=L=>{const v=L.filter(Boolean).map(p=>p.ovr||0).sort((a,b)=>b-a).slice(0,11);return v.length?v.reduce((a,b)=>a+b,0)/v.length:0};
function liveRank148(S){const T=S.season,car=S.car;if(!T||!T.tab)return null;const me=t11_148(squad(S));
  const vs=T.tab.filter(r=>r.name!==car.me).map(r=>{try{const R=r.team&&r.team.roster;if(!R)return null;return t11_148(R.slots.map(z=>z&&z.p?z.p:z).concat(R.bench||[]))}catch(e){return null}}).filter(x=>x!=null);
  if(vs.length<T.tab.length-2)return null;return {rank:1+vs.filter(v=>v>me+0.05).length,n:T.tab.length}}
{const _cs=carSeason;carSeason=function(S){const mid=!!(S&&S.car&&S.car.midJ);const out=_cs.apply(this,arguments);
  try{const car=S.car;if(car&&!car.ol&&!mid&&S.season&&!(S.season.step>0)){const R=liveRank148(S);if(R){car.rank=R.rank;car.goal=clamp(R.rank+2,3,R.n-3)}}}catch(e){logE(e)}return out}}
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(S&&S.car&&S.season){const R=liveRank148(S);if(R)h=h.replace(/O clube é a \d+ª força entre os \d+ da série\./,`Pelo seu elenco de hoje, o clube é a ${R.rank}ª força entre os ${R.n} da série.`)}}catch(e){logE(e)}return h}}
