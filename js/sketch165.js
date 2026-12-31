/* sketch 165 (14/dez): o visual novo em todas as telas e modos (Marcel: "precisa atualizar todos os modos de jogo, todas as
   telas, tudo; não é pra ficar um frankenstein").
   - Escolha selecionada (clube, dificuldade, tamanho, plano) vira contorno amarelo, não bloco amarelo inteiro.
   - Botão desabilitado fica neutro (não amarelo apagado).
   - Abas com ícone (pré-jogo, partida) iguais às outras abas.
   - Textos longos de explicação viram "Como funciona" em qualquer tela, não só no Início.
   - Parágrafo repetido some (o "Plano pronto é um atalho" aparecia duas vezes na Copa).
   - Começo da carreira: países numa faixa que desliza, só a escolhida mostra a descrição.
   - "Precisa de você": pendências da mesma aba viram um item só.
   - Filtros das Conquistas legíveis. */
const V2SKIP165={match:1,pens:1};
function v2HelpAll165(root){root.querySelectorAll(".card p.muted,.card p.small.muted,section p.muted").forEach(p=>{if(p.dataset.v2h||p.closest(".v2Dec,.v2Hero,.nvNd,.mk2W,.v2Tip,#cmO,.vind,.repB,.retro"))return;
  const t=p.textContent.trim();if(t.length<160)return;p.dataset.v2h=1;const b=document.createElement("button");b.type="button";b.className="v2HelpB";b.textContent="Como funciona";
  b.addEventListener("click",()=>{p.classList.toggle("v2Off");b.textContent=p.classList.contains("v2Off")?"Como funciona":"Fechar"});p.classList.add("v2Off");p.before(b)})}
function v2Dedup165(root){root.querySelectorAll(".card").forEach(c=>{const seen=new Set();c.querySelectorAll("p").forEach(p=>{const k=p.textContent.trim().slice(0,48);if(k.length<30)return;if(seen.has(k))p.classList.add("v2Off");else seen.add(k)})})}
function v2Cnew165(root){root.querySelectorAll(".card").forEach(c=>{const h=c.querySelector("h3");if(!h)return;const t=h.textContent.trim();
  if(t==="Dificuldade")c.classList.add("cnDif");if(t==="Tamanho de cada temporada")c.classList.add("cnLen");
  if(t==="Você, técnico"){const p=c.querySelector("p.muted");if(p)p.textContent="O rosto envelhece com a carreira. Dá pra trocar depois na aba Clube."}
  if(t==="Onde você começa"){const p=c.querySelector("p.muted");if(p)p.textContent="Clubes, ligas e copas têm nome inventado.";const g=c.querySelector(".grid2 .pcB");if(g){const gr=g.parentNode;gr.classList.add("pcStrip");const on=gr.querySelector('[aria-pressed="true"]');if(on&&on.scrollIntoView&&!gr.dataset.sc){gr.dataset.sc=1;try{gr.scrollLeft=Math.max(0,on.offsetLeft-12)}catch(e){}}}}})}
function v2Needs165(root){const sec=root.querySelector("section.nvSec:not(.wkS)");if(!sec||sec.dataset.g165)return;sec.dataset.g165=1;
  const m=sec.querySelector(".v2More");if(m)m.remove();const L=[...sec.querySelectorAll(".nvNd")];L.forEach(b=>b.classList.remove("v2Hide"));
  const G=new Map();L.forEach(b=>{const k=(b.dataset.act||"")+"|"+(b.dataset.v||"");if(!G.has(k))G.set(k,[]);G.get(k).push(b)});
  const TN={elenco:"no elenco",merc:"no mercado",car:"no clube",time:"no time"},rk=b=>b.classList.contains("r")?0:b.classList.contains("y")?1:2;
  G.forEach((arr,k)=>{if(arr.length<2)return;arr.sort((a,b)=>rk(a)-rk(b));const f=arr[0],v=k.split("|")[1],tt=arr.map(b=>{const x=b.querySelector("b");return x?x.textContent.trim():""}).filter(Boolean);
    const bt=f.querySelector("b"),sm=f.querySelector("small");if(bt)bt.textContent=`${arr.length} pendências ${TN[v]||""}`.trim();if(sm)sm.textContent=tt.join(" · ");arr.slice(1).forEach(b=>b.remove())});
  const L2=[...sec.querySelectorAll(".nvNd")];if(L2.length>3){L2.slice(3).forEach(b=>b.classList.add("v2Hide"));const mm=document.createElement("button");mm.type="button";mm.className="v2More";mm.textContent="Ver mais "+(L2.length-3);mm.addEventListener("click",()=>{L2.forEach(b=>b.classList.remove("v2Hide"));mm.remove()});sec.appendChild(mm)}
  const h=sec.querySelector(".nvH");if(h)h.textContent=L2.length?"Precisa de você · "+L2.length:"Precisa de você"}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document==="undefined")return r;const root=document.getElementById("app");if(!root||!root.querySelector||!root.classList)return r;
  if(V2SKIP165[scr])return r;v2Dedup165(root);if(scr!=="hub")v2HelpAll165(root);if(scr==="cnew")v2Cnew165(root);if(scr==="hub"&&typeof htab!=="undefined"&&htab==="jogo")v2Needs165(root)}catch(e){logE(e)}return r}}
try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=
 '#app .v2Off,#app p.v2Off{display:none!important}'+
 '#app .len[aria-pressed="true"]{background:rgba(46,230,196,.08)!important;border-color:var(--yellow,#2EE6C4)!important;color:var(--ink,#E9EEF3)!important;transform:none!important;box-shadow:0 0 0 1px var(--yellow,#2EE6C4) inset!important}'+
 '#app .len[aria-pressed="true"] b{color:var(--yellow,#2EE6C4)}#app .len[aria-pressed="true"] span{color:#C3CCD5}'+
 '#app .btn:disabled,#app .btn[disabled]{background:#1B2026!important;color:#7E8C82!important;box-shadow:none!important;border:1px solid #2C323B!important;opacity:1!important}'+
 '#app .tabs.ic button[aria-selected="true"]{background:#E9EEF3!important;color:#0B0E13!important}'+
 '.pcStrip{display:flex!important;overflow-x:auto;gap:10px;scroll-snap-type:x proximity;padding:2px 2px 8px;grid-template-columns:none!important;-webkit-overflow-scrolling:touch;scrollbar-width:none}.pcStrip::-webkit-scrollbar{display:none}'+
 '.pcStrip .pcB{flex:0 0 112px!important;scroll-snap-align:start;font-size:.82rem}'+
 '.cnDif .len[aria-pressed="false"] span,.cnLen .len[aria-pressed="false"] span{display:none}.cnDif .len,.cnLen .len{padding:10px 14px}'+
 '.tabs.sm.cqT{display:flex;overflow-x:auto;flex-wrap:nowrap;gap:6px;scrollbar-width:none}.tabs.sm.cqT button{font-size:.85rem!important;white-space:nowrap;padding:8px 12px!important;flex:0 0 auto}'+
 '.cmp164{display:inline-block;font-size:.78rem;font-weight:700;padding:3px 9px;border-radius:99px;margin:4px 0 6px;background:#232D39;color:#C3CCD5}.cmp164.up{color:#5FD38E}.cmp164.down{color:#E8A57E}'+
 'button.mode .cmp164,button .cmp164{display:table;margin-top:6px}';
 document.head.appendChild(st)}}catch(e){}
