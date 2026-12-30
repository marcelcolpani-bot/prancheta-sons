/* sketch 219: revisão geral, leva 4 (notas do revisor independente, meta 8,5+ em tudo).
   Início: offline em 3 entradas (Carreira; Jogos rápidos = Copa Mundial + Temporada; Desafio da semana), "Achei um
   problema" vai pro rodapé, Extras com uma frase, e o Início é redesenhado depois que todos os sketches carregam
   (a primeira visita saía no layout antigo).
   Primeiro hub: enquanto o sorteio está aberto, também esperam "Precisa de você", o convite do auxiliar e o patrocínio.
   "Pular pro jogo" vira "Pular a pré-temporada" com o que acontece.
   Intervalo: some a sugestão repetida do auxiliar quando o card de recomendação já está na tela.
   Avisos (conquista etc.) saem do rodapé e aparecem no topo.
   Súmula: o "Principal motivo" perde os números do motor entre parênteses.
   Coletiva: efeitos em linguagem de vestiário, fonte do jogo, "Encerrar a coletiva" como botão de verdade.
   Reunião da diretoria: só recolhe depois de usada (com pedidos ainda disponíveis, fica aberta). */
var M219={};
(function(){
 const has=()=>typeof document!=="undefined"&&document.getElementById&&document.createElement&&document.body;
 /* ---------- Início ---------- */
 function home(app){if(app.querySelector(".off219"))return;const main=app.querySelector(":scope > .v2Main");if(!main)return;
  const copa=main.querySelector('[data-v="copa"]'),temp=main.querySelector('[data-v="temp"]');
  if(copa&&temp){const box=document.createElement("div");box.className="dr218 off219";
   box.innerHTML=`<div class="drD"><i class="drI" style="${(copa.querySelector(".banI")||copa).getAttribute("style")||""}"></i><div class="drT"><b>Jogos rápidos</b><span>Sem carreira: uma Copa do Mundo com uma seleção, ou uma temporada inteira de liga e copa.</span></div><div class="drB"><button class="chip" data-act="mode" data-v="copa">Copa Mundial</button><button class="chip" data-act="mode" data-v="temp">Temporada</button></div></div>`;
   copa.remove();temp.remove();main.after(box);const ch=app.querySelector(":scope > .chHome");if(ch)box.after(ch)}
  const pv=app.querySelector(".pvC");if(pv){const ach=[...pv.querySelectorAll("button")].find(b=>/Achei um/.test(b.textContent));if(ach){const ft=app.querySelector(":scope > p.sec");const nb=document.createElement("button");nb.className="chip ach219";nb.setAttribute("data-act",ach.getAttribute("data-act")||"");if(ach.dataset.v)nb.setAttribute("data-v",ach.dataset.v);nb.textContent="Achei um problema";ach.remove();(ft||app.lastElementChild).before(nb)}}
  const ex=[...app.querySelectorAll(":scope > h3.sec")].find(h=>h.textContent==="Extras");if(ex&&!ex.nextElementSibling.classList.contains("exd219")){const p=document.createElement("p");p.className="small muted exd219";p.style.margin="-4px 2px 8px";p.textContent="O patrocínio da temporada é a trilha de prêmios da loja; o vestiário guarda as camisas dos seus títulos.";ex.after(p)}}
 /* ---------- hub ---------- */
 function hub(app){app.querySelectorAll("button").forEach(b=>{if(b.textContent.trim()==="Pular pro jogo"){const pausa=b.getAttribute("data-v")==="brk";b.textContent=pausa?"Pular a pausa":"Pular a pré-temporada";const n=b.nextElementSibling;if(!n||!n.classList||!n.classList.contains("pj219")){const p=document.createElement("p");p.className="small muted pj219";p.style.margin="6px 0 0";p.textContent="As semanas que faltam passam sozinhas e você vai direto pro "+(pausa?"próximo":"primeiro")+" jogo. \"Avançar uma semana\" anda uma por vez.";(b.closest(".row")||b).after(p)}}});
  if(typeof htab!=="undefined"&&htab!=="jogo")return;const draw=app.querySelector('[data-act="drawOk"]');if(!draw)return;
  const hide=[...app.querySelectorAll(":scope > *")].filter(c=>!c.contains(draw)&&(c.classList.contains("nvSec")||/quer ajuda pra montar/.test(c.textContent||"")||c.querySelector('[data-act="spon"]')));hide.forEach(c=>c.classList.add("w218"))}
 /* ---------- partida ---------- */
 function match(app){if(app.querySelector(".v2DecB"))app.querySelectorAll(".sugP").forEach(c=>c.classList.add("w218"))}
 /* ---------- súmula ---------- */
 function sum(app){app.querySelectorAll(".card.main").forEach(c=>{if(c.dataset.s219)return;if(/Principal motivo|motivo|O que decidiu/i.test(c.textContent)){c.dataset.s219=1;c.innerHTML=c.innerHTML.replace(/\s*\((?=[^()]*\d)[^()]*\)/g,"")}})}
 const CVL=[[/^Grupo \+$/,"o grupo gosta"],[/^Grupo −$|^Grupo -$/,"o grupo não gosta"],[/^Moral \+$/,"o time se anima"],[/^Moral −$|^Moral -$/,"o time sente"],[/^Sensível sente$/,"quem é sensível pode se abater"],[/^Grupo focado$/,"o grupo fica focado"],[/^Credibilidade \+(\d+)$/,"você ganha credibilidade (+$1)"],[/^Credibilidade [−-](\d+)$/,"você perde credibilidade (−$1)"],[/^Torcida \+$/,"a torcida gosta"],[/^Torcida [−-]$/,"a torcida não gosta"],[/^Rival \+$/,"esquenta o rival"]];
 function cv(app){const c=app.querySelector("#cv181");if(!c)return;c.querySelectorAll(".cvA em i").forEach(i=>{const t=i.textContent.trim();for(const [re,to] of CVL){if(re.test(t)){i.textContent=t.replace(re,to);break}}});
  const e=c.querySelector(".cvEnd");if(e)e.classList.add("cvEnd219")}
 /* ---------- reunião: só recolhe depois de usada ---------- */
 if(typeof M216!=="undefined"){const _r0=render;render=function(){try{if(has()){const app=document.getElementById("app");if(app&&typeof scr!=="undefined"&&scr==="hub")M219.pre=true}}catch(e){}return _r0.apply(this,arguments)}}
 function bd(app){app.querySelectorAll(".bdC").forEach(c=>{const box=c.querySelector(".bd216");if(!box)return;if(box.querySelector('[data-act="bdAsk"]:not([disabled])')){box.style.display="";const b=c.querySelector(".bd216b");if(b)b.remove()}})}
 const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(!has())return r;const app=document.getElementById("app");if(!app||!app.querySelector)return r;const s=typeof scr!=="undefined"?scr:"";
   if(s==="home")home(app);if(s==="hub"){hub(app);bd(app)}if(s==="match")match(app);if(s==="sumula"){sum(app);cv(app)}}catch(e){logE(e)}return r};
 /* a primeira tela já foi desenhada antes destes sketches carregarem: desenha de novo */
 try{if(has()){const re=()=>{try{if(typeof scr!=="undefined"&&scr==="home")render()}catch(e){}};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",re);else setTimeout(re,0)}}catch(e){}
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
 html body .ljToast{bottom:auto!important;top:calc(env(safe-area-inset-top,0px) + 116px)!important}
 html body #app .ach219{display:block;margin:12px auto 4px;background:transparent;border:0;color:inherit;opacity:.6;text-decoration:underline;font-size:13px}
 html body #app .cv181,html body #app .cv181 *,html body .tq211,html body .tq211 *,html body .ft214,html body .ft214 *{font-family:"Space Grotesk",system-ui,-apple-system,"Segoe UI",sans-serif}
 html body #app .cv181 .cvEnd219{display:block;width:100%;margin-top:12px;min-height:44px;border-radius:12px;border:1px solid rgba(255,255,255,.2);text-decoration:none;color:inherit;font-weight:700;font-size:14px}`;document.head.appendChild(st)}}catch(e){}
})();
