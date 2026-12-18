/* sketch 233 (18/dez): maquetes novas do complexo. As peças novas têm a base do prédio a ~28% da altura,
   contando de baixo; o encaixe antigo (87px fixos) deixava tudo torto. Aqui cada peça ancora pelo centro da base. */
(function(){if(typeof CPXH==="undefined")return;Object.keys(CPXH).forEach(k=>{CPXH[k]=400})})();
(function(){if(typeof CPX==="undefined")return;const P={estadio:[50,50,52],sede:[22,41,31],ct:[78,41,31],base:[24,71,31],clinica:[76,71,31]};CPX.forEach(r=>{const v=P[r[0]];if(v){r[3]=v[0];r[4]=v[1];r[5]=v[2]}})})();
/* a maquete vira a peça principal da aba Clube: sobe pro topo, ocupa a largura e ganha luz de vitrine */
(function(){if(typeof render!=="function"||typeof document==="undefined"||typeof document.createElement!=="function")return;
 const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof htab!=="undefined"&&htab==="car"){const c=document.getElementById("cpx");
  if(c&&!c.dataset.top){const first=c.parentNode&&[...c.parentNode.children].find(e=>e.classList&&e.classList.contains("card")&&e!==c);if(first){c.parentNode.insertBefore(c,first);c.dataset.top="1";c.classList.add("cpxHero")}}}}catch(e){}return r};
 try{const s=document.createElement("style");s.textContent=`
 .cpxC.cpxHero{padding:14px 10px 12px;background:radial-gradient(80% 60% at 50% 35%,rgba(46,230,196,.16),transparent 70%),linear-gradient(180deg,#141B24,#0E131A)!important;border:1px solid rgba(46,230,196,.3)!important;box-shadow:0 14px 34px rgba(0,0,0,.45)!important}
 .cpxC.cpxHero h3{font-family:var(--mono);font-size:.72rem;letter-spacing:.16em;color:#9FD8FF;margin:0 0 2px 6px}
 .cpxC.cpxHero .cpx{margin:6px -4px 4px}
 .cpxC.cpxHero .cpL{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
 .cpxC.cpxHero .cpL span{font-size:.7rem;padding:4px 8px;border-radius:999px;background:rgba(255,255,255,.06);border:1px solid rgba(159,216,255,.18)}
 `;document.head.appendChild(s)}catch(e){}
})();
