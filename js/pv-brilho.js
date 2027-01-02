/* Pacote visual, entrega 4: brilho de metal em item especial. 3 níveis: 1 prata, 2 ouro, 3 lendário.
   Cartas: promessa (1), ouro grande (2), ídolo e lenda (3). Taças ganhas: pela competição. Anel do escudo e itens da loja: pela raridade.
   Segue o dedo e, se a pessoa ligar, a inclinação do celular. Pronto pra virar cosmético: basta pôr data-brilho="1|2|3" em qualquer peça. */
(function(){const PV=globalThis.PV;if(!PV||!PV.real)return;
 const RAR=it=>{try{const n=String(ljRar(it)[0]);return /lend|mít/i.test(n)?3:/épic|ouro/i.test(n)?2:/rar/i.test(n)?1:0}catch(e){return 0}};
 const vis=new Set(),io=typeof IntersectionObserver==="function"?new IntersectionObserver(E=>E.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target)),{threshold:.05}):null;
 function poe(el,n,masc){if(!n||el.dataset.pvB)return;el.dataset.pvB=n;const i=document.createElement("i");i.className="pvF n"+n+(masc?" pvMs":"");i.setAttribute("aria-hidden","true");if(masc)for(const k in masc)i.style.setProperty(k,masc[k]);i.style.setProperty("--dl",(-PV.rnd()*4.2).toFixed(2)+"s");i.innerHTML="<i></i>"+(n>1?Array.from({length:n===3?4:3},()=>`<u style="left:${8+PV.rnd()*84|0}%;top:${6+PV.rnd()*62|0}%;--s:${(.7+PV.rnd()*.8).toFixed(2)};animation-delay:${(-PV.rnd()*4).toFixed(2)}s"></u>`).join(""):"");el.appendChild(i);if(io)io.observe(i);else vis.add(i)}
 const TR=n=>/Mundial|Elite|Continental|Novo Mundo|Velho Mundo|Copa Oriente/i.test(n)?3:(/Série A|Copa Nacional|1ª|Primeira/i.test(n)||Object.values(NACN).includes(n)||Object.values(CT).some(c=>c.dn&&c.dn[0]===n))?2:1;
 function varre(){for(const v of vis)if(!v.isConnected){vis.delete(v);io&&io.unobserve(v)}
  const A=document.getElementById("app");if(!A)return;
  A.querySelectorAll("[data-brilho]").forEach(e=>poe(e,+e.dataset.brilho));
  A.querySelectorAll(".fig.t-lenda,.fig.t-idolo").forEach(e=>poe(e,3));A.querySelectorAll(".fig.img.t-ouro").forEach(e=>poe(e,2));A.querySelectorAll(".fig.img.t-promessa").forEach(e=>poe(e,1));
  A.querySelectorAll(".trG .tr:not(.off)").forEach(e=>{const n=TR((e.querySelector("small")||{}).textContent||"");e.classList.add("pvTr","t"+n);poe(e,n)});
  /* anel do escudo: o brilho usa o próprio desenho do anel como máscara; só em tamanho que dá pra ver */
  A.querySelectorAll(".ezR.enc").forEach(e=>{if(e.dataset.pvB||e.offsetWidth<70)return;const id=(e.className.match(/ez-([\w-]+)/)||[])[1],it=id&&LJC.find(x=>x.id===id);if(!it||it.i==null)return;poe(e,Math.max(2,RAR(it)),{"--mi":"url(img/l15/aneis.webp)","--mp":artPos(it.i,4,4)})})}
 PV.varre=varre;
 let rx=.5,ry=.5,quem=null,raf=0;
 const aplica=()=>{raf=0;const L=quem?[quem]:vis;for(const v of L){v.style.setProperty("--bx",((rx-.5)*130).toFixed(1)+"%");v.style.setProperty("--hx",(rx*100).toFixed(0)+"%");v.style.setProperty("--hy",(ry*100).toFixed(0)+"%");v.classList.add("mv")}};
 const pede=()=>{if(!raf)raf=requestAnimationFrame(aplica)};
 document.addEventListener("pointermove",e=>{if(PV.rm()||PV.leve())return;const c=e.target&&e.target.closest&&e.target.closest("[data-pv-b]");const f=c&&c.querySelector(":scope>.pvF");if(!f){if(quem){quem.classList.remove("mv");quem=null}return}const r=c.getBoundingClientRect();if(quem&&quem!==f)quem.classList.remove("mv");quem=f;rx=(e.clientX-r.left)/r.width;ry=(e.clientY-r.top)/r.height;pede()},{passive:true});
 const solta=()=>{if(quem){const q=quem;quem=null;setTimeout(()=>q.classList.remove("mv"),250)}};document.addEventListener("pointerup",solta,{passive:true});document.addEventListener("pointercancel",solta,{passive:true});
 /* inclinação: no iPhone precisa de permissão, então só pede quando a pessoa liga nos ajustes */
 const DO=window.DeviceOrientationEvent,toque=typeof matchMedia==="function"&&matchMedia("(pointer:coarse)").matches;let g0=null,on=false,ug=0;
 const gira=e=>{if(e.gamma==null||PV.rm()||PV.leve()||quem||document.hidden||!vis.size)return;const n=performance.now();if(n-ug<33)return;ug=n;if(!g0)g0=[e.gamma,e.beta];g0[0]+=(e.gamma-g0[0])*.01;g0[1]+=(e.beta-g0[1])*.01;rx=Math.max(0,Math.min(1,.5+(e.gamma-g0[0])/36));ry=Math.max(0,Math.min(1,.5+(e.beta-g0[1])/36));pede()};
 const liga=()=>{if(!on){on=true;window.addEventListener("deviceorientation",gira,{passive:true})}};
 PV.incOk=()=>!!DO&&toque;PV.incT=async b=>{try{if(PV.P.inc){PV.P.inc=0;on=false;window.removeEventListener("deviceorientation",gira);vis.forEach(v=>v.classList.remove("mv"))}else{let ok=true;if(DO.requestPermission)ok=await DO.requestPermission()==="granted";if(ok){PV.P.inc=1;liga()}}}catch(e){}PV.guarda();b.textContent="Brilho ao inclinar: "+(PV.P.inc?"sim":"não")};
 if(PV.P.inc&&DO){if(DO.requestPermission){const u=()=>{document.removeEventListener("click",u);DO.requestPermission().then(r=>r==="granted"&&liga()).catch(()=>{})};document.addEventListener("click",u)}else liga()}
 const s=document.createElement("style");s.textContent=`
[data-pv-b]{isolation:isolate}#app .tr[data-pv-b],#app .fig.sm[data-pv-b]{position:relative}
.pvF{position:absolute!important;inset:0;overflow:hidden;border-radius:inherit;pointer-events:none;z-index:5;display:block;--bx:0%;--hx:50%;--hy:35%}
.fig.sm .pvF{inset:0;border-radius:inherit}
/* faixa de reflexo: passa sozinha de vez em quando; com dedo ou inclinação, obedece */
.pvF>i{position:absolute;inset:-30% -60%;transform:translate3d(-75%,0,0);animation:pvV 4.2s ease-in-out infinite;animation-delay:var(--dl);mix-blend-mode:screen}
.pvF.mv>i{animation:none;transform:translate3d(var(--bx),0,0);transition:transform .09s linear}
.n1>i{background:linear-gradient(112deg,transparent 40%,rgba(214,230,244,.10) 44%,rgba(244,250,255,.62) 50%,rgba(214,230,244,.10) 56%,transparent 60%)}
.n2>i{background:linear-gradient(112deg,transparent 36%,rgba(255,206,92,.16) 42%,rgba(255,244,196,.66) 49%,rgba(255,214,110,.32) 53%,transparent 60%)}
.n3>i{background:linear-gradient(112deg,transparent 34%,rgba(46,230,196,.15) 42%,rgba(159,216,255,.20) 46%,rgba(255,255,255,.60) 50%,rgba(255,220,130,.22) 53.5%,rgba(240,150,200,.13) 58%,transparent 66%)}
.pvF::before{content:"";position:absolute;inset:0;mix-blend-mode:screen;opacity:.0;transition:opacity .25s}
.pvF.mv::before{opacity:1}
.n1::before{background:radial-gradient(60% 45% at var(--hx) var(--hy),rgba(226,238,250,.26),transparent 70%)}
.n2::before{background:radial-gradient(60% 45% at var(--hx) var(--hy),rgba(255,226,140,.20),transparent 70%)}
.n3::before{background:radial-gradient(60% 45% at var(--hx) var(--hy),rgba(170,245,230,.20),transparent 70%);}
/* cintilo de quatro pontas */
.pvF>u{position:absolute;width:16px;height:16px;margin:-8px;background:radial-gradient(closest-side,#fff 0,rgba(255,255,255,.55) 12%,transparent 34%),conic-gradient(from 0deg,transparent 0 100%);opacity:0;animation:pvC 4s ease-in-out infinite;mix-blend-mode:screen}
.pvF>u::before,.pvF>u::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.95),transparent) center/100% 1.6px no-repeat}.pvF>u::after{transform:rotate(90deg)}
@keyframes pvC{0%,70%,100%{opacity:0;transform:scale(0) rotate(-20deg)}82%{opacity:1;transform:scale(var(--s)) rotate(12deg)}}
html[data-pvl="1"] .pvF>u,html[data-rm="1"] .pvF>u{display:none}@media (prefers-reduced-motion:reduce){.pvF>u{display:none}}
/* lendário: fio de luz na borda */
.fig.img .n3::after,.tr .n3::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px rgba(170,245,230,.35),inset 0 0 18px rgba(46,230,196,.22)}
.pvF.pvMs{-webkit-mask-image:var(--mi);mask-image:var(--mi);-webkit-mask-size:400% 400%;mask-size:400% 400%;-webkit-mask-position:var(--mp);mask-position:var(--mp);border-radius:0;z-index:1}
html body .tr.pvTr{opacity:1;border-color:rgba(214,226,238,.35);background:radial-gradient(80% 60% at 50% 18%,rgba(214,226,238,.16),transparent 70%),var(--card2)}
html body .tr.pvTr.t2{border-color:rgba(255,206,92,.5);background:radial-gradient(80% 60% at 50% 18%,rgba(255,206,92,.24),transparent 70%),var(--card2)}
html body .tr.pvTr.t3{border-color:rgba(46,230,196,.55);background:radial-gradient(80% 60% at 50% 18%,rgba(46,230,196,.24),transparent 70%),linear-gradient(160deg,rgba(159,216,255,.10),rgba(255,214,110,.08)),var(--card2)}
@keyframes pvV{0%,48%{transform:translate3d(-75%,0,0)}92%,100%{transform:translate3d(75%,0,0)}}
html[data-pvl="1"] .pvF>i{animation:none;transform:translate3d(-12%,0,0);opacity:.55}html[data-pvl="1"] .pvF{mix-blend-mode:normal}
html[data-rm="1"] .pvF>i{animation:none;transform:translate3d(-12%,0,0);opacity:.55}@media (prefers-reduced-motion:reduce){.pvF>i{animation:none;transform:translate3d(-12%,0,0);opacity:.55}}
.pvCh{display:flex;flex-wrap:wrap;gap:8px}.pvCh .chip{min-height:36px}`;document.head.appendChild(s);
 const lev=()=>{document.documentElement.dataset.pvl=PV.leve()?"1":""};lev();const _mu=PV.muda;PV.muda=()=>{lev();_mu&&_mu()};
 const _r=render;render=function(){const r=_r.apply(this,arguments);try{lev();varre();
  /* ajustes de gráfico na partida: linha própria, abaixo do botão de vibração */
  if(scr==="match"&&!document.querySelector("#app .pvCh")){const b=[...document.querySelectorAll("#app button")].find(x=>/^Vibração/.test(x.textContent.trim()));if(b){const d=document.createElement("div");d.className="pvCh";d.style.cssText="justify-content:center;margin-top:10px";d.innerHTML=PV.bt();const row=b.closest(".row")||b;row.after(d)}}}catch(e){try{logE(e)}catch(x){}}return r};
})();
