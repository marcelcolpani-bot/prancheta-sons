/* sketch 245 (21/dez, Marcel): ajustes do Campeonato online.
   1. Sem meta da temporada: no online ninguém é demitido e o clube é seu. O cartão "Meta da temporada" sai do Clube.
      O patrocinador com bônus paga pelo ACESSO (ficar entre os que sobem; na 1ª divisão, ser campeão).
   2. Sem pré-temporada em semanas e sem "Avançar uma semana": no online o tempo é o relógio. O botão de baixo
      vira o aviso do próximo jogo ("Próximo jogo: hoje, 19h"), que leva pra aba Time pra deixar o time pronto. */
(function(){
 if(typeof V==="undefined"||!V.hub)return;
 const OL=()=>{try{return typeof isOL==="function"&&S&&isOL(S)}catch(e){return false}};
 function cut(h,mark){const i=h.indexOf(mark);if(i<0)return h;let d=0,j=i;const re=/<\/?div\b[^>]*>/g;re.lastIndex=i;let m;
  while((m=re.exec(h))){if(m[0][1]==="/")d--;else d++;if(d===0){j=m.index+m[0].length;break}}return h.slice(0,i)+h.slice(j)}
 const _h=V.hub;V.hub=function(){
  try{if(OL()&&S.car){const car=S.car;
   /* sem pré-temporada no online: as semanas de preparação já contam como feitas */
   if(typeof PREW!=="undefined"&&(!car.pre||car.pre.y!==car.year||car.pre.w<PREW))car.pre={y:car.year,w:PREW};
   /* bônus do patrocinador: acesso (ou título na 1ª divisão) */
   car.goal=car.div===0?1:(typeof UPN==="number"?UPN:3)}}catch(e){logE(e)}
  let h=_h.apply(this,arguments);
  try{if(OL()&&S.car){const car=S.car,o=car.ol;
   h=cut(h,'<div class="boss olMeta">');
   const ac=car.div===0?"se for campeão":"se subir de divisão";
   h=h.replace(/\(com bônus por meta\)/g,"(com bônus por "+(car.div===0?"título":"acesso")+")").replace(/se cumprir a meta/g,ac).replace(/bônus por meta/g,"bônus por "+(car.div===0?"título":"acesso"));
   const nx=o&&!o.end&&o.next?"Próximo jogo: "+olWhen(o.next):o&&o.end?"Temporada encerrada":"";
   if(nx)h=h.replace(/<div class="dock">[\s\S]*?<\/div>(?=[\s\S]*<nav class="nvNav")/,`<div class="dock"><button class="btn ghost olNx" data-act="htab" data-v="elenco">${esc(nx)} · deixar o time pronto</button></div>`);
  }}catch(e){logE(e)}return h};
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`.dock .olNx{background:rgba(46,230,196,.12)!important;color:#E9EEF3!important;border:1px solid rgba(46,230,196,.45)!important;font-size:.95rem}`;document.head.appendChild(st)}}catch(e){}
})();
