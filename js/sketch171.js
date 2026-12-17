/* sketch 171 (14/dez): "Ver" do auxiliar no Início não fazia nada e o botão sumia (Marcel). O cartão aberto com o que ele
   viu ficava escondido pela versão nova do Início. Agora, aberto, ele aparece no lugar da linha do auxiliar, com "Fechar". */
let ax171=false;
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document==="undefined")return r;const root=document.getElementById("app");if(!root||!root.querySelector||!root.classList||scr!=="hub")return r;
  const ax=root.querySelector(".card.axC");if(ax&&ax.querySelector(".axL")){ax.classList.remove("v2Hide");const ln=root.querySelector(".v2Ax");if(ln){ln.after(ax);ln.remove()}
    if(ax171&&ax.scrollIntoView){ax171=false;try{ax.scrollIntoView({block:"center",behavior:"smooth"})}catch(e){}}}}catch(e){logE(e)}return r}}
{const _ca=clubAct;clubAct=function(a,v,b){if(a==="axGo")ax171=true;return _ca.apply(this,arguments)}}
