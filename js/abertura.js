/* Pacote visual (22/dez): abertura do jogo em vídeo. Kizukai e, na sequência, o estádio com o nome.
   De dia (6h às 17h59 no relógio do aparelho) toca a versão com sol; de noite, a dos refletores.
   Uma vez por sessão, com o mesmo Pular das outras cinemáticas. Respeita "Menos movimento" e o som desligado.
   Se o vídeo não abrir em 4 s ou der erro, volta a abertura antiga (sketch236). Precisa carregar antes do sketch236. */
(function(){try{
 if(typeof document==="undefined"||typeof document.createElement!=="function"||!document.body||typeof sessionStorage==="undefined")return;
 if(typeof navigator!=="undefined"&&navigator.webdriver&&!window.__abTeste)return;
 if(typeof rmOn==="function"&&rmOn())return;
 if(sessionStorage.getItem("pbAb"))return;sessionStorage.setItem("pbAb","1");
 const antiga=()=>{try{window.pbCine&&pbCine("abertura.webp","","",{inner:'<img src="img/ui/letreiro.webp" alt="Elástico FC" style="width:min(90vw,560px);height:auto;filter:drop-shadow(0 10px 24px rgba(0,0,0,.5))">'})}catch(e){}};
 const h=new Date().getHours(),luz=h>=6&&h<18?"dia":"noite",v=window.innerWidth>window.innerHeight?"h":"v",som=(()=>{try{return localStorage.getItem("prancheta-som")!=="0"}catch(e){return true}})();
 const st=document.createElement("style");st.textContent=`.abV{position:fixed;inset:0;z-index:100000;background:#05070A;transition:opacity .35s}.abV video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
 .abV button{position:absolute;top:max(14px,env(safe-area-inset-top));right:14px;z-index:3;min-height:40px;padding:7px 16px;border-radius:999px;border:1px solid rgba(46,230,196,.6);background:rgba(11,14,19,.6);color:#E9EEF3;font:700 .8rem "JetBrains Mono",monospace;letter-spacing:.08em}`;document.head.appendChild(st);
 const el=document.createElement("div");el.className="abV";el.setAttribute("role","dialog");el.setAttribute("aria-label","Abertura");el.innerHTML=`<video playsinline preload="auto" src="img/cine/ab-${luz}-${v}.mp4"></video><button type="button">PULAR</button>`;
 /* a trilha do menu espera a abertura acabar */
 let aberta=true;if(typeof musPick==="function"){const _m=musPick;musPick=function(){return aberta&&!vd.muted?"":_m.apply(this,arguments)}}
 const solta=()=>{aberta=false;try{typeof musSync==="function"&&musSync()}catch(e){}};
 const vd=el.querySelector("video");let fim=false,abriu=false;
 const fecha=plano=>{if(fim)return;fim=true;clearTimeout(tm);document.removeEventListener("visibilitychange",vis);try{vd.pause()}catch(e){}solta();if(plano)antiga();el.style.opacity="0";setTimeout(()=>{vd.removeAttribute("src");try{vd.load()}catch(e){}el.remove();st.remove()},plano?0:360)};
 const vis=()=>{if(fim)return;if(document.hidden)vd.pause();else{const p=vd.play();p&&p.catch&&p.catch(()=>{})}};
 const tm=setTimeout(()=>{if(!abriu)fecha(true)},4000);
 vd.addEventListener("playing",()=>{abriu=true;clearTimeout(tm)});vd.addEventListener("ended",()=>fecha());vd.addEventListener("error",()=>{if(!fim)fecha(!abriu)});
 el.querySelector("button").addEventListener("click",e=>{e.stopPropagation();fecha()});document.addEventListener("visibilitychange",vis);
 document.body.appendChild(el);vd.muted=!som;vd.volume=.9;
 /* celular costuma barrar som antes do primeiro toque: nesse caso toca muda, e o primeiro toque liga o som */
 const p=vd.play();p&&p.catch&&p.catch(()=>{if(fim)return;vd.muted=true;const q=vd.play();q&&q.catch&&q.catch(()=>fecha(true));if(som)el.addEventListener("pointerdown",()=>{vd.muted=false},{once:true})});
}catch(e){}})();
