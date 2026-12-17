/* sketch 159 (14/dez): tela inicial v2. Antes eram 8 telas de rolagem: capa grande, lista de texto repetindo os cartões do
   online, 3 modos e 8 cartões de online em tamanho cheio. Agora: capa menor, "Continuar" logo embaixo, os 3 modos em cartões
   baixos, o online e a loja numa grade de 2 colunas, e o resto (novidades, som, editor, backup) no pé. */
function v2Home(root){if(scr!=="home"||root.dataset.v2h==="1"&&root.querySelector(".v2HomeOk"))return;root.classList.add("v2Home");
  const ch=[...root.children],q=s=>root.querySelector(s);
  const hero=q(".heroArt"),cont=ch.find(e=>e.matches("button.btn")&&/^Continuar/.test(e.textContent)),note=ch.find(e=>e.matches("p.muted.small")&&/progresso fica só/.test(e.textContent));
  const snd=ch.find(e=>e.matches(".row")&&e.querySelector('[data-act="snd"]')),ul=q("ul.olExp"),h3=ch.find(e=>e.matches("h3.sec")),nov=q(".card.novo");
  const arts=root.querySelectorAll(".modes.art");
  if(hero&&cont)hero.after(cont);
  if(note)note.classList.add("v2Off");if(ul)ul.classList.add("v2Off");
  if(arts[0])arts[0].classList.add("v2Main");if(arts[1])arts[1].classList.add("v2Grid");
  if(h3){h3.textContent="Online e extras"}
  if(nov&&!nov.dataset.v2){nov.dataset.v2=1;const h=nov.querySelector("h3,b");const d=document.createElement("details");d.className="card v2Nov";d.innerHTML=`<summary><b>Novo nesta versão</b></summary>`;nov.parentNode.insertBefore(d,nov);d.appendChild(nov);nov.classList.remove("card");if(h)h.remove()}
  const tail=ch.find(e=>e.matches(".row")&&e.querySelector('[data-act="nmOpen"]'));if(snd&&tail)tail.after(snd);
  const mk=document.createElement("i");mk.className="v2HomeOk";mk.hidden=true;root.appendChild(mk);root.dataset.v2h="1"}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document!=="undefined"){const a=document.getElementById("app");if(a&&a.classList&&a.querySelector){if(scr==="home"){a.dataset.v2h="";v2Home(a)}else a.classList.remove("v2Home")}}}catch(e){logE(e)}return r}}
try{if(typeof document!=="undefined"&&document.head){const st=document.createElement("style");st.textContent=
 ".v2Home>button.btn{margin:12px 0 4px;min-height:56px}"+
 ".v2Home .modes.v2Main{display:flex;flex-direction:column;gap:10px}.v2Home .modes.v2Main .mode{min-height:96px!important;padding:14px 42% 14px 16px!important;background-size:auto 100%!important;background-position:right center!important;background-repeat:no-repeat!important;border-radius:16px!important}"+
 ".v2Home .modes.v2Main .mode b{font-size:1.5rem!important}.v2Home .modes.v2Main .mode span{font-size:.84rem!important;line-height:1.3}"+
 ".v2Home .modes.v2Grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}"+
 ".v2Home .modes.v2Grid .mode{min-height:118px!important;padding:10px 12px!important;border-radius:14px!important;display:flex;flex-direction:column;justify-content:flex-end;position:relative;overflow:hidden}"+
 ".v2Home .modes.v2Grid .mode .banI{opacity:.45}"+
 ".v2Home .modes.v2Grid .mode b{position:relative;font-size:1.05rem!important;line-height:1.1}.v2Home .modes.v2Grid .mode>span:not(.olTag){position:relative;font-size:.74rem!important;line-height:1.25;color:#D3DDD5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}"+
 ".v2Home .modes.v2Grid .mode .olTag{position:relative;align-self:flex-start;font-size:.58rem!important;margin-bottom:4px;padding:2px 6px!important}"+
 ".v2Nov summary{min-height:40px;display:flex;align-items:center;cursor:pointer}.v2Nov .novo{padding:0;margin:0;border:0;background:none}";
 document.head.appendChild(st)}}catch(e){}
try{if(typeof document!=="undefined"&&document.getElementById&&typeof scr!=="undefined"&&scr==="home")setTimeout(()=>{try{const a=document.getElementById("app");if(a&&a.classList&&a.querySelector){a.dataset.v2h="";v2Home(a)}}catch(e){}},0)}catch(e){}
