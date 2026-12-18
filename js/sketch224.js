/* sketch 224: acabamento final da revisão.
   - Avisos (conquista, loja etc.) viram uma faixa no topo da tela que EMPURRA o conteúdo pra baixo enquanto aparece,
     em vez de ficar por cima do cabeçalho; somem sozinhos em 2,8 s ou num toque.
   - (motor.js) Técnico rival: no fácil e no médio o olheiro também dá 1 pista antes da mudança do intervalo. */
var M224={};
(function(){
 if(typeof ljToast!=="function")return;
 ljToast=function(t){try{if(typeof document==="undefined"||!document.createElement||!document.body)return;let bar=document.getElementById("tb224");
   if(!bar){bar=document.createElement("div");bar.id="tb224";bar.setAttribute("role","status");document.body.appendChild(bar);bar.addEventListener("click",()=>hide())}
   bar.textContent=t;void bar.offsetWidth;bar.classList.add("on");document.body.classList.add("tb224on");clearTimeout(M224.t);M224.t=setTimeout(hide,2800)}catch(e){try{logE(e)}catch(x){}}};
 function hide(){try{const bar=document.getElementById("tb224");if(bar)bar.classList.remove("on");document.body.classList.remove("tb224on")}catch(e){}}
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
 #tb224{position:fixed;left:0;right:0;top:0;z-index:120;padding:calc(env(safe-area-inset-top,0px) + 12px) 16px 12px;background:linear-gradient(180deg,#293340,#1E262F);color:#E9EEF3;font:700 14px/1.3 "Space Grotesk",system-ui,sans-serif;text-align:center;border-bottom:1px solid rgba(46,230,196,.45);box-shadow:0 8px 24px rgba(0,0,0,.45);transform:translateY(-110%);transition:transform .35s cubic-bezier(.2,.9,.3,1.15)}
 #tb224.on{transform:none}
 body #app{transition:padding-top .35s cubic-bezier(.2,.9,.3,1.15)}body.tb224on #app{padding-top:calc(env(safe-area-inset-top,0px) + 52px)}
 @media (prefers-reduced-motion:reduce){#tb224,body #app{transition:none}}`;document.head.appendChild(st)}}catch(e){}
})();
