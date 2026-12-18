/* sketch 172 (14/dez): Marcel: "mercado ficou ruim de ver os filtros, tem que ser mais claro o filtro pra abrir tudo" e
   "o campinho da partida tá bem travado, as animações também".
   - Mercado: botão "Filtros e busca" grande em cima dos atalhos (o chip "Filtros" ficava escondido no fim da fileira).
     Com os filtros abertos, o mesmo botão vira "Fechar filtros" e limpa a busca.
   - Campinho: os jogadores andavam meio segundo e paravam até o próximo lance (no modo Lenta, 1,1 s por lance). Agora o
     movimento dura o lance inteiro, num ritmo contínuo, e usa a placa de vídeo (will-change). */
function pdT172(){try{const sp=typeof spdNow==="function"?spdNow():1,t=(typeof SPDT!=="undefined"&&SPDT[sp])||520;document.documentElement.style.setProperty("--pdT",(Math.max(0.3,t*0.95/1000)).toFixed(2)+"s")}catch(e){}}
function mk3(root){const W=root.querySelector(".mk2W"),bar=W&&W.querySelector(".mk2Bar");if(!bar||W.querySelector(".mk3F"))return;
  const all=(mk.q||mk.club||mk.nat||mk.pais)||(mk.v2==="all");const old=bar.querySelector('[data-v="all"]');if(old)old.remove();
  const b=document.createElement("button");b.className="mk3F"+(all?" on":"");b.dataset.act=all?"mk3Clr":"mk2";if(!all)b.dataset.v="all";
  b.innerHTML=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg><span><b>${all?"Fechar filtros":"Filtros e busca"}</b><small>${all?"volta pros atalhos":"nome, idade, posição, preço, clube, país"}</small></span>`;
  bar.before(b)}
{const _ca=clubAct;clubAct=function(a,v,b){if(a==="mk3Clr"&&typeof mk!=="undefined"){mk.q="";mk.club="";mk.nat="";mk.pais="";mk.v2="pra";mk.v2n=8;render();return true}
  if(a==="spd3")setTimeout(pdT172,0);return _ca.apply(this,arguments)}}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document==="undefined")return r;const root=document.getElementById("app");if(!root||!root.querySelector||!root.classList)return r;
  if(scr==="match")pdT172();if(scr==="hub")mk3(root)}catch(e){logE(e)}return r}}
try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=
 '#app .pitch .pd{transition:left var(--pdT,.5s) cubic-bezier(.45,.05,.55,.95),top var(--pdT,.5s) cubic-bezier(.45,.05,.55,.95)!important;will-change:left,top}'+
 '#app .pitch .ball{transition:left calc(var(--pdT,.5s)*.8) cubic-bezier(.3,.1,.3,1),top calc(var(--pdT,.5s)*.8) cubic-bezier(.3,.1,.3,1)!important;will-change:left,top}'+
 '#app input[type=text],#app input[type=search],#app input:not([type]){background:#0B0E13!important;color:#E9EEF3!important;border:1px solid #2C3845!important}#app input::placeholder{color:#7E8C82}'+
 '.mk3F{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:#141B24;border:1.5px solid #2EE6C4;color:#E9EEF3;border-radius:14px;padding:12px 14px;margin:0 0 10px;font:inherit;min-height:56px}'+
 '.mk3F svg{color:#2EE6C4;flex:none}.mk3F span{display:flex;flex-direction:column;gap:2px}.mk3F b{font-size:1rem}.mk3F small{color:#8E9AA7;font-size:.8rem}.mk3F.on{background:#2EE6C4;color:#181E26;border-color:#2EE6C4}.mk3F.on svg{color:#181E26}.mk3F.on small{color:#3A414A}';
 document.head.appendChild(st)}}catch(e){}
