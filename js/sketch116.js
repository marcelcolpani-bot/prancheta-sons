/* sketch 116 (06/dez): pedidos do Marcel.
   - Fora da véspera de jogo (pré-temporada e pausa do meio do ano), o botão de baixo vira "Avançar uma semana".
   - Patrocínio da camisa quebra em 2 linhas pra caber no peito. */
try{if(typeof document!=="undefined"){const st=document.createElement("style");st.textContent=
 ".kitHw.kitImg .kitSp{left:30%!important;right:30%!important;top:51%!important;white-space:normal!important;overflow:visible!important;line-height:1.02;font-size:11px!important;word-break:break-word}";document.head.appendChild(st)}}catch(e){}
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(typeof document==="undefined"||!S||!S.car||S.mode!=="carr"||!S.season)return h;const car=S.car,T=S.season;
  const k=preOf(car,T)?"pre":brkOf(car,T)?"brk":null;if(!k)return h;
  h=h.replace(/<div class="dock">[\s\S]*?<\/div>(?=[\s\S]*<nav class="nvNav")/,`<div class="dock"><button class="btn" data-act="wkPass" data-v="${k}">Avançar uma semana</button></div>`);
  /* o card da semana fica só com "Pular pro jogo" */
  h=h.replace(/(<div class="card wkC">[\s\S]*?)<button[^>]*data-act="wkPass"[^>]*>[\s\S]*?<\/button>/,"$1")}catch(e){logE(e)}return h}}
/* "Procurar ponta" (pedido da diretoria) abre a lista de contratação já filtrada */
{const _c=clubAct;clubAct=function(a,v,b){const r=_c.apply(this,arguments);if(a==="askGo"){try{mk.tab="buy";render()}catch(e){logE(e)}}return r}}
/* cards do mercado que caíam embaixo do botão voltam pra cima dele */
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);if(typeof document==="undefined"||htab!=="merc")return h;
  try{const tp=document.createElement("template");tp.innerHTML=h;const R=tp.content,d=R.querySelector(".dock");if(d){let moved=false;
    R.querySelectorAll(".askC,.agC").forEach(c=>{if(d.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_FOLLOWING){d.before(c);moved=true}});if(moved)h=tp.innerHTML}}catch(e){logE(e)}return h}}
