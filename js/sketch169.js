/* sketch 169 (14/dez): tela inicial na identidade nova e o nome Elástico FC (Marcel: "sim" pra trocar o nome).
   - Capa mais baixa, escura embaixo, nome em branco com "FC" amarelo; a frase vira texto simples (era um quadro bege).
   - Cartões dos modos com borda discreta (era tudo contornado de amarelo).
   - Nome visível troca em todo o jogo: título da aba, boas-vindas, Taça do tutorial ("Elástico FC"), moldura Premium,
     imagem de compartilhar. Chaves de save e a marca do backup continuam "prancheta" pra não perder progresso. */
try{if(typeof document!=="undefined"&&document.title!==undefined)document.title="Elástico FC"}catch(e){}
try{if(typeof BVT!=="undefined"&&BVT[0]&&BVT[0][0]==="Prancheta")BVT[0][0]="Elástico FC"}catch(e){}
try{const it=ljItem("mold-prem");if(it)it.n="Elástico Premium"}catch(e){}
const RN169=[["Prancheta FC","Elástico FC"],["Prancheta Premium","Elástico Premium"],["Elástico FC","Elástico FC"],["Elástico Premium","Elástico Premium"],["Unidos da Prancheta","Unidos da Várzea"],["Nome provisório. ",""]];
function rn169(root){try{const w=document.createTreeWalker(root,4);let n;while(n=w.nextNode()){let t=n.nodeValue;if(t.indexOf("Prancheta")<0&&t.indexOf("Elástico")<0)continue;RN169.forEach(([a,b])=>{t=t.split(a).join(b)});if(t!==n.nodeValue)n.nodeValue=t}
  root.querySelectorAll("[placeholder*='Prancheta']").forEach(e=>{let t=e.getAttribute("placeholder");RN169.forEach(([a,b])=>{t=t.split(a).join(b)});e.setAttribute("placeholder",t)})}catch(e){}}
{const _vh=V.home;V.home=function(){let h=_vh.apply(this,arguments);try{h=h.replace("<h1>Prancheta</h1>",'<h1 class="lgE"><img src="img/ui/letreiro.webp" alt="Elástico FC" width="960" height="173"></h1>')}catch(e){}return h}}
try{if(typeof CanvasRenderingContext2D!=="undefined"){const _ft=CanvasRenderingContext2D.prototype.fillText;CanvasRenderingContext2D.prototype.fillText=function(t){if(t==="Prancheta")arguments[0]="Elástico FC";return _ft.apply(this,arguments)}}}catch(e){}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document==="undefined"||!document.createTreeWalker)return r;const root=document.getElementById("app");if(!root||!root.querySelector||!root.classList)return r;
  rn169(root);if(scr==="home")root.classList.add("v2Home2");else root.classList.remove("v2Home2")}catch(e){logE(e)}return r}}
try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=
 '#app.v2Home2 .heroArt{height:clamp(300px,44vh,380px)!important;background:#0B0E13!important;box-shadow:none!important;border-radius:0 0 24px 24px!important}'+
 '#app.v2Home2 .heroArt img{object-position:center 92%!important}'+
 '#app.v2Home2 .heroArt::after{height:100%!important;background:linear-gradient(180deg,rgba(14,18,23,.55) 0%,rgba(14,18,23,0) 30%,rgba(14,18,23,.15) 55%,rgba(14,18,23,.96) 100%)!important;z-index:1}'+
 '#app.v2Home2 .heroT{top:auto!important;bottom:0;text-align:left!important;padding:0 20px 18px!important;z-index:2}'+
 '#app.v2Home2 .heroT h1{color:#E9EEF3!important;text-shadow:0 2px 12px rgba(0,0,0,.45)!important;font-size:clamp(2.8rem,14vw,4rem)!important;font-stretch:70%;font-weight:900}'+
 '#app.v2Home2 .heroT h1 span{color:#2EE6C4}'+
 '#app.v2Home2 .heroT .lead{background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:6px 0 0!important;color:#C3CCD5!important;font-weight:500!important;font-size:.95rem;max-width:26em;display:block!important}'+
 '#app.v2Home2 .modes.art .mode{border:1px solid #2C3845!important;box-shadow:none!important}#app.v2Home2 .pvT{border:1px solid #2C3845!important;box-shadow:none!important}'+
 '#app.v2Home2 .olTag{background:#232D39!important;color:#C3CCD5!important;border:0!important}';
 document.head.appendChild(st)}}catch(e){}
