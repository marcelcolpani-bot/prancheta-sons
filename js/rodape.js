/* 351 (01/jan/2027, Silvinho): botão e menu de baixo paravam no meio da tela no iPhone.
   Causa: o menu é position:fixed e o botão é sticky, e os dois seguem a "janela de layout" do navegador. No iOS 26 essa janela pode ficar
   deslocada depois que o teclado fecha (WebKit 297779 e 300523). O jogo piorava: ao tocar em "Pedir mais" a tela era redesenhada com o campo
   ainda em foco, e o teclado fechava porque o campo sumiu.
   1. Gatilho: toque num botão com o teclado aberto tira o foco do campo antes de a tela mudar.
   2. Depois que o teclado fecha, pede pro navegador recalcular a janela.
   3. Se mesmo assim a borda de baixo estiver errada, mede a diferença e recoloca menu e botão. Só no iOS, só acima de 60 px, e sai sozinho quando o iOS se acerta. */
var RD351={MIN:60,gap:0};
/* conta pura: quanto falta pra borda de baixo da janela chegar na borda visível. 0 = está certo. */
RD351.falta=o=>{if(o.campo||Math.abs((o.escala||1)-1)>.02)return 0;const g=(o.topo||0)+Math.max(o.alt||0,o.janela||0,o.cheia||0)-o.base;return g>RD351.MIN&&g<(o.janela||o.alt)*.75?Math.round(g):0};
(function(){
 if(typeof document==="undefined"||!document.body||typeof document.body.appendChild!=="function"||typeof window==="undefined"||!window.addEventListener||typeof getComputedStyle!=="function")return;
 const nav=window.navigator||{},R=document.documentElement,ios=()=>RD351.forca||/iP(hone|ad|od)/.test(nav.userAgent||"")||(/Mac/.test(nav.platform||"")&&nav.maxTouchPoints>1);
 const campo=()=>{const a=document.activeElement;return !!(a&&(a.tagName==="TEXTAREA"||a.tagName==="INPUT"&&!/^(range|checkbox|radio|button|submit|file|color)$/.test(a.type))&&!a.readOnly)};
 const app=()=>document.getElementById("app");
 /* 1. gatilho */
 document.addEventListener("click",e=>{try{const a=document.activeElement,b=e.target&&e.target.closest&&e.target.closest("button,[data-act]");if(b&&campo()&&a!==e.target&&!b.contains(a)&&app()&&app().contains(a))a.blur()}catch(x){}},true);
 /* sonda: o que o navegador acha que é a borda de baixo */
 let P=null,ult=0,tm=0,dedo=false;const cheia={};
 const sonda=()=>{if(!P||!P.isConnected){P=document.createElement("i");P.id="rd351";P.setAttribute("aria-hidden","true");P.style.cssText="position:fixed;left:0;bottom:0;width:1px;height:1px;visibility:hidden;pointer-events:none";document.body.appendChild(P)}return P.getBoundingClientRect().bottom};
 const ler=()=>{const v=window.visualViewport||{},c=campo(),j=window.innerHeight||0,so=nav.standalone===true||(window.matchMedia&&matchMedia("(display-mode: standalone)").matches),w=window.innerWidth;
  if(!c)cheia[w]=Math.max(cheia[w]||0,j);return RD351.falta({campo:c,escala:v.scale,topo:v.offsetTop||0,alt:v.height||0,janela:j,cheia:so?cheia[w]:0,base:sonda()})};
 const poe=g=>{if(g===RD351.gap)return;RD351.gap=g;if(g){R.style.setProperty("--rd",g+"px");R.classList.add("rd351")}else{R.classList.remove("rd351");R.style.removeProperty("--rd")}};
 /* sai na hora; só entra com duas leituras iguais e sem dedo na tela */
 const confere=()=>{if(!ios())return;try{const g=ler();if(!g){ult=0;poe(0);return}if(dedo)return;if(Math.abs(g-ult)<=2)poe(g);else{ult=g;agenda(140)}}catch(e){}};
 const agenda=ms=>{clearTimeout(tm);tm=setTimeout(confere,ms==null?160:ms)};
 RD351.confere=confere;
 /* 2. pede o recálculo: um pixel de rolagem, ida e volta, e o menu sai e volta do desenho */
 const acorda=()=>{if(!ios()||campo()||dedo)return;try{const y=window.scrollY||0,n=document.querySelector("#app>.nvNav");window.scrollTo(0,y>0?y-1:1);window.scrollTo(0,y);if(n){n.style.display="none";void n.offsetHeight;n.style.display=""}}catch(e){}};
 document.addEventListener("focusout",()=>{[80,420].forEach(t=>setTimeout(()=>{acorda();agenda()},t))});
 document.addEventListener("focusin",()=>{if(campo())poe(0)});
 window.addEventListener("touchstart",()=>{dedo=true},{passive:true});["touchend","touchcancel"].forEach(k=>window.addEventListener(k,()=>{dedo=false;agenda(260)},{passive:true}));
 ["scroll","resize","orientationchange","pageshow"].forEach(k=>window.addEventListener(k,()=>agenda(),{passive:true}));
 document.addEventListener("visibilitychange",()=>agenda(300));
 if(window.visualViewport)["resize","scroll"].forEach(k=>window.visualViewport.addEventListener(k,()=>agenda()));
 {const _r=render;render=function(){const r=_r.apply(this,arguments);agenda(300);return r}}
 const st=document.createElement("style");st.textContent=`
 html.rd351 body #app .nvNav{bottom:calc(0px - var(--rd,0px))!important}
 html.rd351 body #app:has(>.nvNav)>.dock{bottom:calc(68px - var(--rd,0px))!important}
 html.rd351 body #app:not(:has(>.nvNav))>.dock{bottom:calc(0px - var(--rd,0px))!important}`;document.head.appendChild(st);
})();
