/* sketch 242 (21/dez, vídeo do Marcel): "Fazer a troca" do auxiliar não levava a lugar nenhum (só trocava pra aba Elenco,
   que já estava aberta). Agora:
   1. "Fazer a troca" abre o Elenco, marca o cansado como quem vai sair, rola até o campinho e diz "escolha no banco quem entra".
      Tocou num reserva, a troca já sai (não precisa tocar no titular depois). Tocou em outro titular, vale o jeito normal.
   2. Qualquer botão no meio da tela que manda pra outra aba (Elenco, Clube, Tabela...) agora rola até a aba aberta,
      em vez de mudar lá em cima sem a pessoa ver. Os botões da própria barra de abas continuam iguais. */
(function(){
 if(typeof V==="undefined"||!V.match||typeof document==="undefined"||!document.addEventListener)return;
 let OUT=null; /* índice do titular que vai sair, escolhido pelo auxiliar */
 const tired=()=>{try{const t=act(S).filter(s=>s.pos!=="GOL").sort((a,b)=>a.p.sta-b.p.sta)[0];return t?S.slots.indexOf(t):-1}catch(e){return -1}};
 const tabBar=()=>document.querySelector('[role="tablist"],.tabs');
 /* rola até o elemento descontando o que fica grudado no topo (o placar da partida), pra nada ficar escondido atrás dele */
 const goTo=sel=>setTimeout(()=>{try{const el=typeof sel==="function"?sel():document.querySelector(sel);if(!el)return;
   let top=0;document.querySelectorAll(".sb,.stk,header").forEach(x=>{const cs=getComputedStyle(x),r=x.getBoundingClientRect();if(cs.position==="sticky"||(cs.position==="fixed"&&r.top<=4)){const b=(parseFloat(cs.top)||0)+r.height;if(b>top&&b<window.innerHeight*.5)top=b}});
   window.scrollTo({top:Math.max(0,el.getBoundingClientRect().top+(window.scrollY||0)-top-8),behavior:"smooth"})}catch(e){}},60);
 /* troca o botão do auxiliar */
 const _vm=V.match;V.match=function(){let h=_vm.apply(this,arguments);
  try{h=h.replace('<button class="btn" data-act="tab" data-v="time">Fazer a troca</button>','<button class="btn" data-act="v2Swap">Fazer a troca</button>');
   if(OUT!=null&&typeof tab!=="undefined"&&tab==="time"&&M&&M.paused&&S.slots[OUT]&&S.slots[OUT].p&&sub===null&&swp===null){
    const p=S.slots[OUT].p;
    h=h.replace(/(<h3>Substituições \(\d+ restantes\)<\/h3><p class="small muted" style="margin:-4px 0 10px">)[\s\S]*?(<\/p>)/,`$1<b class="out242t">Sai ${esc(p.short||p.name)} (${Math.round(p.sta)}% de fôlego). Agora toque no reserva que entra.</b> Mudou de ideia? Toque em outro titular.$2`)}
  }catch(e){logE(e)}return h};
 const mark=()=>setTimeout(()=>{try{document.querySelectorAll(".out242").forEach(e=>e.classList.remove("out242"));if(OUT==null)return;
   const el=document.querySelector(`[data-act="subOut"][data-i="${OUT}"]`);if(el)el.classList.add("out242");
   document.querySelectorAll('[data-act="subIn"]').forEach(e=>e.classList.add("in242"))}catch(e){}},20);
 document.addEventListener("click",e=>{try{const b=e.target.closest&&e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  if(a==="v2Swap"){e.stopPropagation();const i=tired();if(i<0)return;OUT=i;tab="time";sub=null;swp=null;M.v2k=M.v2k||{};M.v2k[M.paused]=1;render();mark();
   goTo(()=>{const o=document.querySelector(`[data-act="subOut"][data-i="${OUT}"]`);const c=o&&o.closest(".card");return c||o});return}
  if(OUT!=null){
   if(a==="subIn"){const keep=OUT;setTimeout(()=>{try{OUT=null;if(sub!==null){const el=document.querySelector(`[data-act="subOut"][data-i="${keep}"]`);if(el)el.click()}
     document.querySelectorAll(".in242,.out242").forEach(x=>x.classList.remove("in242","out242"))}catch(x){}},0);return}
   if(a==="subOut"||a==="tab"||a==="resume"||a==="v2Keep"){OUT=null;document.querySelectorAll(".in242,.out242").forEach(x=>x.classList.remove("in242","out242"))}
  }
  /* botão de dentro da tela que muda de aba: rola até a barra de abas pra pessoa ver o que abriu */
  if((a==="tab"||a==="htab"||a==="ptab")&&!b.closest('[role="tablist"],.tabs,.nvSub,.lsTabs,.cpK,nav')){setTimeout(()=>goTo(tabBar),0)}
 }catch(x){logE(x)}},true);
 const _rd=render;render=function(){const r=_rd.apply(this,arguments);if(OUT!=null)mark();return r};
 try{if(document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
 .out242{animation:out242 1s ease-in-out infinite;border-radius:50%}
 @keyframes out242{0%,100%{box-shadow:0 0 0 3px #FF6B5E,0 0 14px rgba(255,107,94,.6)}50%{box-shadow:0 0 0 6px rgba(255,107,94,.35),0 0 22px rgba(255,107,94,.4)}}
 .in242{animation:in242 1.2s ease-in-out infinite}
 @keyframes in242{0%,100%{box-shadow:0 0 0 0 rgba(46,230,196,0)}50%{box-shadow:0 0 0 3px rgba(46,230,196,.55)}}
 .out242t{color:#FFB4A8}
 `;document.head.appendChild(st)}}catch(e){}
})();
