/* sketch 180 (14/dez): Estrutura sem "Como funciona" dentro de cada área (Marcel: "apertou, abriu o que ela faz").
   Ao abrir um prédio, a explicação de cada área já aparece direto. */
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document==="undefined")return r;const root=document.getElementById("app");if(!root||!root.querySelector||!root.classList)return r;
  root.querySelectorAll(".cpD .v2HelpB").forEach(b=>{const p=b.nextElementSibling;if(p)p.classList.remove("v2Off");b.remove()})}catch(e){logE(e)}return r}}
