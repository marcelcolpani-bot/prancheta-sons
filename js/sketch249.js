/* sketch 249 (21/dez, Marcel): livres e banco de fora no online.
   - Mercado do exterior sai: no online só se negocia com os outros técnicos (hoje bots, amanhã gente).
   - "Livres e de fora": todo dia 1 chegam uns 40 jogadores sem clube, com força até a média da 3ª divisão.
     Servem pra completar elenco, não pra montar time campeão. Sem custo de transferência: só salário.
   - Só com a janela aberta e no máximo 2 por janela. Quem não for contratado some no fim do mês. */
(function(){
 if(typeof OLRG==="undefined"||typeof mkList0!=="function")return;
 const now=()=>typeof olNow==="function"?olNow():Date.now();
 const OL=X=>{try{return typeof isOL==="function"&&X&&isOL(X)}catch(e){return false}};
 const POS=["GOL","GOL","ZAG","ZAG","ZAG","LAT","LAT","VOL","VOL","MEI","MEI","PON","PON","ATA","ATA"];
 function bank(car){const o=car.ol,c=OLRG.cycle(now());if(!o.fr||o.fr.n!==c.n){const cap=DIVT[OLRG.FREE.capLevel]||DIVT[2],L=[];
   for(let i=0;i<OLRG.FREE.perMonth;i++){const org=typeof carOrig==="function"?carOrig(car,.45):{pl:"CR",nat:"Brasil"};
    const age=R(19,33),ov=clamp(cap-R(0,9)-(age>=31?1:0),52,cap),p=carInit(mkPlayer(["De fora","",cap,org.pl],POS[i%POS.length],false,ov,{}),age);p.nat=org.nat;p.fora=1;L.push(p)}
   o.fr={n:c.n,list:L}}return o.fr}
 const frN=car=>{const s=OL248.st(car),w=OLRG.winOf(now()).id;return (s.fr||{})[w]||0};
 const _m=mkList0;mkList0=function(X,src){try{if(OL(X)){if(src==="sa")return [];
   if(src==="free")return bank(X.car).list.map(p=>({p,club:"Livre",price:0}))}}catch(e){logE(e)}return _m.apply(this,arguments)};
 const _ns=ngStart;ngStart=function(X,src,id){try{if(OL(X)&&src==="free"){const w=OLRG.winOf(now());if(!w.open)return "Livres só com a janela aberta (dias 1 a 4, 15 a 17 e 28).";
   if(frN(X.car)>=OLRG.NEG.maxFree)return "Limite de "+OLRG.NEG.maxFree+" contratações de livres nesta janela."}}catch(e){logE(e)}
  const r=_ns.apply(this,arguments);try{if(!r&&OL(X)&&src==="free"&&NG){NG.deal=0;NG.ask=0}}catch(e){}return r};
 const _nf=ngFecha;ngFecha=function(X){const g=typeof NG!=="undefined"&&NG?{id:NG.id,src:NG.src}:null;const err=_nf.apply(this,arguments);
  try{if(!err&&g&&g.src==="free"&&OL(X)){const car=X.car,s=OL248.st(car),w=OLRG.winOf(now()).id;s.fr=s.fr||{};s.fr[w]=(s.fr[w]||0)+1;s.buy[w]=Math.max(0,(s.buy[w]||1)-1);
   const b=bank(car);b.list=b.list.filter(p=>p.id!==g.id)}}catch(e){logE(e)}return err};
 const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(OL(S)&&htab==="merc"){
   h=h.replace(/<option value="sa"[^>]*>Exterior<\/option>/g,"").replace(/(<option value="free"[^>]*>)Sem clube</,"$1Livres e de fora<");
   if(typeof mk!=="undefined"&&mk.src==="free"&&!h.includes("fr249"))h=h.replace(/(<div class="card"><h3>)/,`<div class="card fr249"><b>Livres e de fora</b><span class="small muted"> Chegam ${OLRG.FREE.perMonth} todo dia 1, com força até a média da 3ª divisão. Sem custo de transferência, só salário. No máximo ${OLRG.NEG.maxFree} por janela (você já contratou ${frN(S.car)}). Quem sobrar some no fim do mês.</span></div>$1`)}}catch(e){logE(e)}return h};
})();
