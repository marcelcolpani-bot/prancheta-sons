/* sketch 216: revisão geral, leva 2 (uma história por vez, nada de contradição).
   - Reunião da diretoria recolhida: mostra título, presidente e confiança; o resto abre num toque ("Abrir a reunião").
     Abre sozinha de novo se você já tinha aberto nesta reunião.
   - Súmula: "Craque do jogo" só quando você vence; senão é "Melhor do seu time" (antes um goleiro que levou 4 virava craque).
   - Hub: o card "Próximo jogo da liga" some quando o próximo jogo de verdade é de copa ou estadual (ajuste em sketch 205). */
var M216={open:{}};
(function(){
 function bdFold(app){app.querySelectorAll(".bdC").forEach(c=>{if(c.dataset.f216)return;const kids=[...c.children];if(kids.length<5)return;c.dataset.f216=1;
   const key=((c.querySelector("h3")||{}).textContent||"r")+":"+(typeof S!=="undefined"&&S&&S.car?S.car.year:"");if(M216.open[key])return;
   const keepN=kids.findIndex((k,i)=>i>0&&/Confiança/.test(k.textContent))+1||3;const box=document.createElement("div");box.className="bd216";kids.slice(keepN).forEach(k=>box.appendChild(k));
   const b=document.createElement("button");b.className="chip bd216b";b.type="button";b.textContent="Abrir a reunião";b.addEventListener("click",e=>{e.stopPropagation();M216.open[key]=1;box.style.display="";b.remove()});
   box.style.display="none";c.appendChild(b);c.appendChild(box)})}
 function craque(app){if(typeof M==="undefined"||!M)return;if(M.gf>M.ga)return;app.querySelectorAll("h3").forEach(h=>{if(h.textContent.trim()==="Craque do jogo")h.textContent="Melhor do seu time"})}
 const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document==="undefined"||!document.getElementById)return r;const app=document.getElementById("app");if(!app||!app.querySelectorAll||!document.createElement)return r;
   const s=typeof scr!=="undefined"?scr:"";if(s==="hub")bdFold(app);if(s==="sumula")craque(app)}catch(e){logE(e)}return r};
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`html body #app .bd216b{display:block;width:100%;margin-top:10px;min-height:44px;border-radius:12px;border:1.5px solid rgba(46,230,196,.7);background:transparent;color:#2EE6C4;font-weight:800}`;document.head.appendChild(st)}}catch(e){}
})();
