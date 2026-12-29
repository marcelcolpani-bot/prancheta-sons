/* sketch 223: resumo da sessão (vontade de jogar, revisor). Ao sair da Carreira pro Início depois de jogar,
   aparece um cartão de 2,5 s: jogos de hoje, vitórias, empates e derrotas, posição na liga antes e agora,
   confiança da diretoria e conquistas novas. Toque fecha. Também: a bola do campinho vai pro lado da jogada. */
var M223={};
(function(){
 const has=()=>typeof document!=="undefined"&&document.body&&document.createElement;
 function snap(){try{if(!S||!S.car||S.car.ol)return null;const car=S.car,T=S.season,me=T&&T.tab?T.tab.find(r=>r.me):null,pos=T&&typeof standing==="function"?standing(T).findIndex(r=>r.me)+1:null;
   let conf=null;try{conf=M204.temBd&&!M204.temBd(car)?null:M204.bd(car).conf}catch(e){}let cq=0;try{cq=Object.keys(cqLoad()).length}catch(e){}
   const R=M223.r||{w:0,d:0,l:0};return {k:car.me+":"+car.year,pl:car.played||0,w:R.w,d:R.d,l:R.l,lg:me?me.w+me.d+me.l:0,pos,conf,cq}}catch(e){return null}}
 if(typeof carRec==="function"){const _cr=carRec;carRec=function(Sx,Mx){try{if(Mx&&!(Sx.car&&Sx.car.ol)){const R=M223.r=M223.r||{w:0,d:0,l:0};if(Mx.gf>Mx.ga)R.w++;else if(Mx.gf<Mx.ga)R.l++;else R.d++}}catch(e){}return _cr.apply(this,arguments)}}
 const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof scr!=="undefined"&&scr==="hub"){const s=snap();if(s&&(!M223.a||M223.a.k!==s.k))M223.a=s}}catch(e){}return r};
 function card(a,b){const n=b.pl-a.pl;if(n<=0)return null;const w=b.w-a.w,d=b.d-a.d,l=b.l-a.l,dc=a.conf!=null&&b.conf!=null?b.conf-a.conf:null,nc=b.cq-a.cq;
  const L=[`<b>${n} ${n>1?"jogos":"jogo"}</b>: ${w} ${w===1?"vitória":"vitórias"}, ${d} ${d===1?"empate":"empates"}, ${l} ${l===1?"derrota":"derrotas"}`];
  if(a.pos&&b.pos&&b.lg>0)L.push(b.pos<a.pos?`Subiu de ${a.pos}º pra <b>${b.pos}º</b> na liga`:b.pos>a.pos?`Caiu de ${a.pos}º pra <b>${b.pos}º</b> na liga`:`Seguiu em <b>${b.pos}º</b> na liga`);
  if(dc)L.push(`Confiança da diretoria ${dc>0?"+":""}${dc}`);if(nc>0)L.push(`${nc} ${nc>1?"conquistas novas":"conquista nova"}`);
  return `<div class="ss223in"><p class="ssK">Hoje na Carreira</p>${L.map(x=>`<p>${x}</p>`).join("")}<p class="ssT">toque pra fechar</p></div>`}
 const _g=go;go=function(s){try{if(s==="home"&&typeof scr!=="undefined"&&(scr==="hub"||scr==="sumula"||scr==="report")&&M223.a&&has()){const b=snap();const h=b&&b.k===M223.a.k?card(M223.a,b):null;M223.a=null;
   if(h){const ov=document.createElement("div");ov.className="ss223";ov.innerHTML=h;const close=()=>{try{ov.classList.add("out");setTimeout(()=>ov.remove(),250)}catch(e){}};ov.addEventListener("click",close);document.body.appendChild(ov);setTimeout(close,3200)}}}catch(e){logE(e)}return _g.apply(this,arguments)};
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
 .ss223{position:fixed;inset:0;z-index:96;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(3,8,5,.82);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);animation:ssIn .3s ease-out both;font-family:"Space Grotesk",system-ui,sans-serif}
 .ss223.out{animation:ssOut .25s ease-in both}.ss223in{width:100%;max-width:360px;border-radius:20px;padding:20px 22px;background:linear-gradient(180deg,#212933,#161C23);border:1px solid rgba(46,230,196,.35);box-shadow:0 24px 60px rgba(0,0,0,.6);animation:ssUp .45s cubic-bezier(.2,.9,.3,1.25) both}
 .ss223 p{margin:8px 0;font-size:15px}.ss223 .ssK{margin:0 0 10px;font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#2EE6C4}.ss223 .ssT{font-size:12px;opacity:.5;margin-top:14px}
 @keyframes ssIn{from{opacity:0}to{opacity:1}}@keyframes ssOut{to{opacity:0}}@keyframes ssUp{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}
 @media (prefers-reduced-motion:reduce){.ss223,.ss223in{animation:none}}`;document.head.appendChild(st)}}catch(e){}
})();
/* legenda da dificuldade nas 3 primeiras vezes que o relatório aparece */
(function(){if(typeof V==="undefined"||!V.pre)return;const K="elastico-dfl";const _p=V.pre;V.pre=function(){let h=_p.apply(this,arguments);try{let n=0;try{n=+(localStorage.getItem(K)||0)}catch(e){}if(n<3&&/class="dfD"/.test(h)){h=h.replace(/(<span class="dfD"[\s\S]*?<\/span><br><small>[^<]*<\/small>)/,'$1<br><small class="muted dfl223">de 1 a 5: força deles, mando e fase</small>');if(!M223.dfl){M223.dfl=1;try{localStorage.setItem(K,String(n+1))}catch(e){}}}}catch(e){}return h}})();
