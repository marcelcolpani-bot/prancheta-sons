/* sketch 212: passe de direção (aprendizados Disney, 17/dez). Movimento com aceleração e freio, antecipação e
   ação sobreposta, sem mexer em regra nenhuma do jogo.
   - Troca de tela e de aba: os blocos entram em cascata (cada um um pouco depois do outro), sobem e assentam.
   - Placar: quando muda, pula e assenta (overshoot), com brilho rápido.
   - Botões: afundam no toque e voltam com mola.
   - Uma luz por tela: na parada do jogo só "Voltar para o jogo" fica dourado cheio.
   - Respeita "reduzir movimento" do aparelho. */
var M212={};
(function(){
 let enter=false,lastSc=null;
 if(typeof go==="function"){const _g=go;go=function(){enter=true;return _g.apply(this,arguments)}}
 if(typeof clubAct==="function"){const _c=clubAct;clubAct=function(a,v,b){if(a==="htab"||a==="ptab"||a==="stab")enter=true;return _c.apply(this,arguments)}}
 const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document==="undefined"||!document.getElementById)return r;const app=document.getElementById("app");if(!app||!app.classList)return r;
   if(enter){enter=false;app.classList.remove("scrIn");void app.offsetWidth;app.classList.add("scrIn");clearTimeout(M212.t);M212.t=setTimeout(()=>{try{app.classList.remove("scrIn")}catch(e){}},900)}
   if(typeof scr!=="undefined"&&scr==="match"){const n=app.querySelector(".sb .n, .sb2 .n");if(n){const t=n.textContent;if(lastSc!=null&&t!==lastSc){n.classList.remove("scPop");void n.offsetWidth;n.classList.add("scPop")}lastSc=t}}else lastSc=null}catch(e){logE(e)}return r};
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
 #app.scrIn > *{animation:dIn .42s cubic-bezier(.2,.85,.25,1.08) both}
 #app.scrIn > *:nth-child(2){animation-delay:.04s}#app.scrIn > *:nth-child(3){animation-delay:.08s}#app.scrIn > *:nth-child(4){animation-delay:.12s}
 #app.scrIn > *:nth-child(5){animation-delay:.16s}#app.scrIn > *:nth-child(6){animation-delay:.2s}#app.scrIn > *:nth-child(n+7){animation-delay:.24s}
 #app.scrIn .card{animation:dIn .45s cubic-bezier(.2,.85,.25,1.08) both}
 #app.scrIn .card:nth-of-type(2){animation-delay:.05s}#app.scrIn .card:nth-of-type(3){animation-delay:.1s}#app.scrIn .card:nth-of-type(4){animation-delay:.15s}#app.scrIn .card:nth-of-type(n+5){animation-delay:.2s}
 @keyframes dIn{0%{opacity:0;transform:translateY(10px) scale(.985)}100%{opacity:1;transform:none}}
 .scPop{display:inline-block;animation:scPop .6s cubic-bezier(.2,.9,.3,1.6) both}
 @keyframes scPop{0%{transform:scale(1);filter:brightness(1)}25%{transform:scale(1.38);filter:brightness(1.6) drop-shadow(0 0 10px rgba(242,201,76,.7))}100%{transform:scale(1);filter:brightness(1)}}
 .btn,.chip,.nvNd,button{transition:transform .18s cubic-bezier(.2,.9,.3,1.5),filter .15s}
 .btn:active,.chip:active,.nvNd:active,button:active{transform:scale(.96);transition-duration:.06s;filter:brightness(.92)}
 /* uma luz por tela: na parada, a sugestão do auxiliar vira contorno dourado; o único botão cheio é "Voltar para o jogo" */
 html body #app .v2DecB .btn:not(.alt){background:transparent!important;color:#F2C94C!important;border:1.5px solid rgba(242,201,76,.7)!important;box-shadow:none!important}
 @media (prefers-reduced-motion:reduce){#app.scrIn *,.scPop{animation:none!important}.btn,.chip,button{transition:none}}`;document.head.appendChild(st)}}catch(e){}
})();
