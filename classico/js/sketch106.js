/* sketch 106 (06/dez): ligas no tamanho real e todo país com 4 divisões.
   Brasil 20 clubes por série; Inglaterra 20, 24 e 24; Espanha 20, 22 e 20; Alemanha 18, 18 e 20; e assim por diante.
   Save antigo: na virada do ano, as divisões ganham os clubes que faltam e os países ganham a 3ª divisão. */
Object.assign(CTN,{TR:[20,20,18,18],US:[20,20,18,18],MX:[18,18,18,18],KS:[18,16,16,16],QA:[12,12,12,12],MA:[16,16,16,16]});
/* divisões que ainda têm menos clubes que o tamanho real ganham clubes novos */
function worldGrow(car){const grow=(code,W)=>{const kt=CT[code];if(!kt||!W)return;const seen=new Set([].concat(...W).map(c=>c.n)),xk=kt===CT.BR?null:{k:code,pl:kt.pl};
    for(let d=W.length;d<kt.T.length;d++)W.push(mkDiv(code,kt.T[d],seen,xk,lnSz(code,d)).map(c=>Object.assign(c,{fans:c.fans||1})));
    W.forEach((L,d)=>{const need=lnSz(code,d)-L.length;if(need<=0)return;const add=mkDiv(code,kt.T[d],seen,xk,lnSz(code,d)).slice(0,need).map(c=>Object.assign(c,{fans:c.fans||1}));add.forEach(c=>seen.add(c.n));L.push(...add)})};
  try{grow(car.pais||"BR",car.world);Object.keys(car.ext||{}).forEach(k=>grow(k,car.ext[k].w))}catch(e){logE(e)}}
{const _cs=carSeason;carSeason=function(S){try{if(S&&S.car){worldGrow(S.car);setCtry(S.car)}}catch(e){logE(e)}const r=_cs.apply(this,arguments);try{if(S&&S.car)setCtry(S.car)}catch(e){}return r}}
/* textos que falavam em 16 clubes */
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(S&&S.car&&S.season)h=h.replace(/entre os 16 da série/g,"entre os "+S.season.tab.length+" da série")}catch(e){}return h}}
/* liga com mais rodadas que semanas: algumas rodadas caem no meio da semana */
calDates=function(S){const car=S.car,T=S.season;if(!car||!T||!T.cal)return;const F=calFrame(car),lg=T.cal.filter(e=>e.type==="liga"),n=lg.length;if(!n)return;
  const usable=F.span-F.brk,half=Math.floor(n/2),days=(usable-1)*7;
  lg.forEach((e,i)=>{let dd=n>1?Math.round(i*days/(n-1)):0;const wd=dd%7;dd=dd-wd+(wd<2?0:wd<5?3:7);if(i>=half)dd+=F.brk*7;e.wk=Math.floor(dd/7);e.t=addD(F.d0,dd).getTime()});
  for(let i=1;i<lg.length;i++)if(lg[i].t<=lg[i-1].t)lg[i].t=addD(new Date(lg[i-1].t),3).getTime();
  let last=null,mid=0;T.cal.forEach(e=>{if(e.type==="liga"){last=e;mid=0;return}
    const base=last?last.t:addD(F.d0,-7).getTime();mid++;e.wk=last?last.wk:-1;e.t=addD(new Date(base),mid===1?3:mid===2?4:5).getTime()});
  T.brkW=half;T.cal0=F.d0.getTime()};
/* Campeonato online fica com 16 clubes por divisão (30 rodadas, uma por dia no mês) */
{const _on=olNew;olNew=function(){const sv=CTN.BR;CTN.BR=[16,16,16,16];try{return _on.apply(this,arguments)}finally{CTN.BR=sv}}}
{const _wg=worldGrow;worldGrow=function(car){if(car&&car.ol)return;return _wg.apply(this,arguments)}}
/* Copa Nacional segue com chave de 64: com as ligas maiores, ficam de fora os mais fracos da última divisão (o seu clube sempre entra) */
{const _cf=cupFill;cupFill=function(car,L){let r=_cf.apply(this,arguments);try{if(r&&r.length>64){const me=car&&car.me;r=r.filter(x=>x.n===me).concat(r.filter(x=>x.n!==me).sort((a,b)=>b.r-a.r)).slice(0,64)}}catch(e){logE(e)}return r}}
