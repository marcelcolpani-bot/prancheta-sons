/* sketch 153 (14/dez): Time e Clube em partes, uma de cada vez (antes eram 5 telas de rolagem cada).
   Time: Escalação | Tática | Elenco. Clube: Dinheiro | Estrutura | Torcida | Você.
   Parágrafos de ajuda longos viram um "Como funciona" que abre no toque. A dica do auxiliar fica só no Início. */
let V2SEG={elenco:"esc",car:"din"};
const v2Txt=e=>((e.querySelector("h3,summary,b")||e).textContent||"").trim();
const V2DEF={
 elenco:[["esc","Escalação",e=>e.matches(".tEd,.stLegC,.capC")||/^(Treino da semana|Uma ajudinha)/.test(v2Txt(e))],
  ["tat","Tática",e=>/^Formação e plano/.test(v2Txt(e))||e.matches(".aula")],
  ["ele","Elenco",e=>/^(Elenco|Relacionados|Fora da lista|Duelo com amigos)/.test(v2Txt(e))]],
 car:[["din","Dinheiro",e=>e.matches(".fnC")||!!e.querySelector(".tiles4")],
  ["est","Estrutura",e=>e.matches(".cpxC,.s17C,.mnC")],
  ["tor","Torcida",e=>e.matches(".fanC")||(e.matches(".kitC")&&!S.car.ol)],
  ["voc","Você",e=>e.matches(".tecX,.edC,.es258")||(e.matches(".kitC")&&S.car.ol)||/^(Personalizar|Regras da carreira|Histórico)/.test(v2Txt(e))]]};
function v2Seg(root){if(!S||!S.car||scr!=="hub")return;const D=V2DEF[htab];if(!D||root.querySelector(".v2Seg"))return;
  const kids=[...root.children].filter(e=>e.matches(".card,details"));const cur=V2SEG[htab]||D[0][0];
  const used=D.map(d=>kids.filter(e=>d[2](e)));if(used.every(L=>!L.length))return;
  D.forEach((d,i)=>used[i].forEach(e=>{if(d[0]!==cur)e.classList.add("v2Off")}));
  const bar=document.createElement("div");bar.className="v2Seg";bar.setAttribute("role","tablist");
  bar.innerHTML=D.filter((d,i)=>used[i].length).map(d=>`<button role="tab" data-act="v2seg" data-v="${d[0]}" aria-selected="${d[0]===cur}">${d[0]==="voc"&&S.car.ol?"Estilo":d[1]}</button>`).join("");
  const sub=root.querySelector(".nvSub");const first=used.flat().sort((a,b)=>a.compareDocumentPosition(b)&4?-1:1)[0];
  if(sub)sub.after(bar);else if(first)first.before(bar)}
function v2Help(root){if(scr!=="hub")return;root.querySelectorAll(".card p.small,.card p.muted").forEach(p=>{if(p.dataset.v2h||p.closest(".v2Dec,.v2Hero,.nvNd,.mk2W,.v2Tip"))return;const t=p.textContent.trim();
  if(t.length<150||!p.classList.contains("muted")&&!/^(Toque|Toda|Plano pronto|O que você|Só os|Até|Cada|Com mais|Titular de rival)/.test(t))return;p.dataset.v2h=1;
  const b=document.createElement("button");b.type="button";b.className="v2HelpB";b.textContent="Como funciona";b.addEventListener("click",()=>{p.classList.toggle("v2Off");b.textContent=p.classList.contains("v2Off")?"Como funciona":"Fechar"});
  p.classList.add("v2Off");p.before(b)})}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document!=="undefined"){const root=document.getElementById("app");if(root&&root.querySelector&&root.children&&S&&S.car&&scr==="hub"){
  v2Seg(root);v2Help(root);if(htab!=="jogo")root.querySelectorAll(".card.tut.tu2T").forEach(e=>e.classList.add("v2Off"))}}}catch(e){logE(e)}return r}}
{const _ca=clubAct;clubAct=function(a,v,b){if(a==="v2seg"){V2SEG[htab]=v;render();try{window.scrollTo(0,0)}catch(e){}return true}
  if(a==="htab"&&v&&V2DEF[v]&&b&&b.closest&&!b.closest(".nvNav"))V2SEG[v]=V2SEG[v]||V2DEF[v][0][0];return _ca.apply(this,arguments)}}
try{if(typeof document!=="undefined"&&document.head){const st=document.createElement("style");st.textContent=
 "#app .v2Off,#app .card.v2Off,#app .card.main.v2Off,.v2Off{display:none!important}.v2Seg{display:flex;gap:4px;background:var(--card2);border:1px solid var(--line);border-radius:14px;padding:4px;margin:10px 0 4px;overflow-x:auto;scrollbar-width:none}"+
 ".v2Seg button{flex:1 0 auto;min-height:40px;padding:0 12px;border:0;border-radius:10px;background:transparent;color:var(--muted);font:inherit;font-size:.88rem;white-space:nowrap}"+
 ".v2Seg button[aria-selected=\"true\"]{background:#2C3845;color:var(--ink);font-weight:700}"+
 ".v2HelpB{display:inline-flex;align-items:center;gap:4px;border:0;background:none;color:var(--muted);font:inherit;font-size:.82rem;text-decoration:underline;min-height:32px;padding:0;margin:2px 0}";
 document.head.appendChild(st)}}catch(e){}
