/* sketch 209 (17/dez): Campeonato online com 14 clubes por divisão (decisão do Marcel).
   26 rodadas, uma por dia, e 2 dias de fechamento: a temporada cabe no ciclo de 28 dias do online
   (o mesmo do evento do mês, da Copa do Elenco e do Patrocínio da temporada).
   Sobem 3 e caem 3, como antes. Nas divisões de cima saem os 2 clubes mais fracos; na 4ª, todos iguais,
   saem os 2 últimos da lista (nenhum deles é o seu). O offline continua com 16 (ou 20 onde a liga real tem 20). */
const OLCLUBS=14;
{const _on=olNew;olNew=function(){const r=_on.apply(this,arguments);try{const W=setup.cworld;for(let d=0;d<W.length&&d<4;d++){const L=W[d];if(!L||L.length<=OLCLUBS)continue;
   if(d===3){const keep=new Set((setup.copts||[]).map(o=>o.n));keep.add(L[0].n);let i=L.length-1;while(L.length>OLCLUBS&&i>0){if(!keep.has(L[i].n))L.splice(i,1);i--}}
   else{L.sort((a,b)=>b.r-a.r);L.length=OLCLUBS}}}catch(e){logE(e)}return r}}
