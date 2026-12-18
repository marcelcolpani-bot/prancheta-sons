/* sketch 176 (14/dez): varredura de telas, lote 1 (Marcel: "passe em todas as telas... design poluído, muita tela
   rolando, cara de AI, explicações mal feitas, coisas mal posicionadas, que não estimula").
   - Duelo: faixa e números viram o topo da tela (sobre a arte); os 3 jeitos de jogar viram cartões de modo com o botão
     na cara; aviso de teste, colar resultado e confrontos vão pro fim, recolhidos.
   - Conquistas: medalhas em grade de 3 (era lista de 6,8 telas); toque mostra o que fazer; resumo com anel de progresso.
   - "Como funciona" repetido lado a lado some. */
function v2Duel176(root){if(root.dataset.d176)return;root.dataset.d176=1;const K=[...root.children],ban=K.find(k=>k.matches(".banr.banS")),dlP=K.find(k=>k.matches(".card.dlP"));
  const byH=t=>K.find(k=>k.matches(".card")&&((k.querySelector(":scope > h3")||{}).textContent||"").includes(t));
  const note=K.find(k=>k.matches(".card")&&/Teste no aparelho/.test(k.textContent)&&!k.querySelector("h3")),time=byH("Seu time de duelo"),esc=byH("Escada de duelos"),sem=byH("Desafio da semana"),ami=byH("Jogar contra o time"),col=byH("Colar resultado"),conf=byH("Confrontos");
  if(ban&&dlP){const hero=document.createElement("div");hero.className="dl176Hero";ban.replaceWith(hero);hero.appendChild(ban);dlP.classList.add("dl176P");hero.appendChild(dlP)}
  [esc,sem,ami].forEach(c=>{if(c)c.classList.add("dl176M")});
  const fold=(c,t)=>{if(!c)return;const d=document.createElement("details");d.className="card v2Fd";d.innerHTML=`<summary>${t}</summary>`;const h=c.querySelector(":scope > h3");if(h)h.remove();while(c.firstChild)d.appendChild(c.firstChild);c.replaceWith(d);root.appendChild(d)};
  if(time){const on=time.querySelector('[data-act="dlCar"][aria-pressed="true"],[data-act="dlSort"][aria-pressed="true"]');time.classList.add("dl176T")}
  fold(col,"Colar resultado de um amigo");fold(conf,"Confrontos");if(note){note.classList.add("dl176N");root.appendChild(note)}}
function v2Cq176(root){root.querySelectorAll(".cqI").forEach(c=>{if(c.dataset.c176)return;c.dataset.c176=1;c.setAttribute("role","button");c.tabIndex=0;c.addEventListener("click",()=>{const o=c.classList.contains("op");root.querySelectorAll(".cqI.op").forEach(x=>x.classList.remove("op"));if(!o)c.classList.add("op")})});
  const top=root.querySelector(":scope > .card");if(top&&!top.dataset.c176){const m=top.textContent.match(/(\d+) de (\d+)/);if(m){top.dataset.c176=1;const p=+m[1]/+m[2];top.classList.add("cq176H");top.insertAdjacentHTML("afterbegin",`<div class="cqRing" style="--p:${(p*100).toFixed(1)}"><b>${m[1]}</b><small>de ${m[2]}</small></div>`)}}}
function v2HelpDup176(root){root.querySelectorAll(".card,.foldIn").forEach(c=>{const B=[...c.querySelectorAll(":scope > .v2HelpB")];if(B.length<2||c.dataset.h176)return;c.dataset.h176=1;B.slice(1).forEach(b=>b.style.display="none");B[0].addEventListener("click",()=>B.slice(1).forEach(b=>b.click()))});root.querySelectorAll(".v2HelpB + .v2HelpB, a + a").forEach(b=>{if(b.previousElementSibling&&b.previousElementSibling.textContent.trim()===b.textContent.trim()&&/Como funciona/.test(b.textContent))b.remove()});
  root.querySelectorAll("p,div").forEach(p=>{if(p.children.length===2&&p.children[0].textContent==="Como funciona"&&p.children[1].textContent==="Como funciona")p.children[1].remove()})}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document==="undefined")return r;const root=document.getElementById("app");if(!root||!root.querySelector||!root.classList||typeof document.createElement!=="function")return r;
  if(scr==="duel")v2Duel176(root);if(scr==="conq")v2Cq176(root);if(scr!=="match")v2HelpDup176(root)}catch(e){logE(e)}return r}}
try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
.dl176Hero{position:relative;border-radius:22px;overflow:hidden;margin:0 0 14px;box-shadow:0 10px 26px rgba(0,0,0,.4)}
.dl176Hero .banr{margin:0!important;border-radius:0!important;height:200px}
.dl176Hero .dl176P{position:absolute!important;left:0;right:0;bottom:0;margin:0!important;border-radius:0!important;border:0!important;background:linear-gradient(180deg,rgba(14,23,18,0),rgba(14,23,18,.92) 30%)!important;box-shadow:none!important;padding:40px 14px 12px!important}
.dl176P .dlN{display:grid!important;grid-template-columns:repeat(6,1fr);gap:4px;margin-top:8px}.dl176P .dlN span{display:flex;flex-direction:column;align-items:center;font-size:.62rem;color:#9AA79E}.dl176P .dlN b{font-size:1.2rem;font-stretch:70%;font-weight:900;color:#F2EFE4}
.dl176Hero{min-height:300px}.dl176Hero .banr{height:300px}
#app .dl176M{border-color:#3A5A45!important}#app .dl176M h3{font-size:1.25rem}#app .dl176M .btn{width:100%}
.dl176N{font-size:.8rem;opacity:.8}
.cqL{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.cqI{display:flex!important;flex-direction:column;align-items:center;text-align:center;gap:6px;background:linear-gradient(180deg,#1A2920,#141F19);border:1px solid #2A3C31;border-radius:16px;padding:10px 6px;min-height:118px;cursor:pointer;box-shadow:inset 0 1px 0 rgba(255,255,255,.05)}
.cqI > div{display:flex;flex-direction:column;gap:3px}.cqI b{font-size:.78rem;line-height:1.15}.cqI span{display:none;font-size:.7rem;color:#C9D3CC;line-height:1.25}.cqI.op span{display:block}.cqI.op{grid-column:span 3;flex-direction:row;text-align:left;min-height:0;border-color:#F2C230}
.cqI .i19.off{filter:grayscale(1) brightness(.6);opacity:.7}.cqI:has(.i19:not(.off)){border-color:#F2C230;background:radial-gradient(80% 60% at 50% 30%,rgba(242,194,48,.18),#141F19 70%)}
.cq176H{display:flex;align-items:center;gap:14px}.cqRing{flex:none;width:82px;height:82px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(closest-side,#141F19 78%,transparent 80% 100%),conic-gradient(#F2C230 calc(var(--p)*1%),#24332A 0)}
.cqRing b{font-size:1.6rem;font-stretch:70%;font-weight:900;line-height:1}.cqRing small{font-size:.7rem;color:#9AA79E}
#app h3.sec{font-stretch:75%;font-weight:900;font-size:1.15rem;margin:16px 2px 8px}
`;document.head.appendChild(st)}}catch(e){}
