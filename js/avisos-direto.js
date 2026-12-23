/* 23/dez (feedback do Silvinho): o aviso abre no lugar certo do Clube, não na última aba usada (que costuma ser Dinheiro).
   O nível grátis vale pra qualquer área: abre a Estrutura inteira, com o prêmio no topo, sem escolher o Estádio pelo jogador. */
(function(){if(typeof clubAct!=="function"||typeof V2SEG==="undefined")return;
 const ALVO=[[/Nível grátis/,"est",".avPr"],[/Caixa no vermelho/,"din",""],[/Camisa nova/,"",'[data-act="kitPick"]']];
 const segDe=s=>{for(const k of["din","est","tor","voc"]){V2SEG.car=k;render();const e=document.querySelector(s);if(e&&e.offsetParent)return k}return "din"};
 const _c=clubAct;clubAct=function(a,v,b){
  if(a!=="htab"||v!=="car"||!b||!b.closest||!b.closest(".nvNd,.abR"))return _c.apply(this,arguments);
  const t=(b.textContent||"").trim(),A=ALVO.find(x=>x[0].test(t));if(!A)return _c.apply(this,arguments);
  sub=null;swp=null;htab="car";if(A[1])V2SEG.car=A[1];else segDe(A[2]);render();
  let n=0;const vai=()=>{try{const e=A[2]&&[...document.querySelectorAll(A[2])].find(x=>x.offsetParent),y=e?e.getBoundingClientRect().top+window.scrollY-90:0;window.scrollTo({top:Math.max(0,y),behavior:"instant"});if(n++)return;setTimeout(vai,520);if(e){const c=e.closest(".card")||e;c.classList.add("avDest");setTimeout(()=>c.classList.remove("avDest"),2600)}}catch(x){logE(x)}};setTimeout(vai,140);
  return true};
 /* cartão do prêmio na Estrutura: diz o que ganhou e onde usar */
 const _r=render;render=function(){const r=_r.apply(this,arguments);try{
  if(scr==="hub"&&htab==="car"&&S&&S.car&&S.car.freeUp>0&&document.querySelectorAll){const b=[...document.querySelectorAll('[data-act="stUp"]')].find(x=>x.closest(".cpxC,.card")),c=b&&b.closest(".cpxC,.card");
   if(c&&c.offsetParent&&!document.querySelector(".avPr"))c.insertAdjacentHTML("beforebegin",`<div class="card avPr"><b>${S.car.freeUp>1?S.car.freeUp+" níveis grátis pra usar":"Você ganhou 1 nível grátis"}</b><p class="small" style="margin:4px 0 0">Vale pra qualquer área aqui embaixo. Toque numa área e depois em <b>Grátis</b>.</p></div>`)}}catch(e){logE(e)}return r};
 if(document.head&&document.createElement){const s=document.createElement("style");s.textContent=".avPr{border-left:4px solid #2EE6C4!important}.avDest{box-shadow:0 0 0 2px #2EE6C4,0 0 26px rgba(46,230,196,.35)!important;transition:box-shadow .5s}";document.head.appendChild(s)}
})();
