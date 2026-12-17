/* sketch 167 (14/dez): pré-jogo e Loja na identidade nova (Marcel: "quero o jogo todo na mesma identidade nova").
   Pré-jogo: o confronto vira o cartão principal (escudos, nomes, o que está em jogo e o plano deles), como no Início.
   Some a faixa de imagem solta e o cartão "O que está em jogo" separado; o nome do rival não se repete;
   "Onde o jogo se decide" mostra as 3 disputas mais desequilibradas e guarda o resto.
   Loja: moedas no topo, filtros recolhidos, grade de 3 colunas e itens em lotes de 24 (a tela tinha 16 mil pixels). */
let lj167n=24,lj167k="";
function v2Pre167(root){if(root.querySelector(".v2PreH")||typeof M==="undefined"||!M||!M.opp)return;const q=s=>root.querySelector(s);
  const top=q(".top"),tabs=q(".tabs.ic"),ban=q(".banr.banS"),stk=q(".card.preStk");if(!top||!tabs)return;
  let me="Seu time";try{me=S.car?S.car.me:(S.dlNm||((S.slots.find(z=>z.p)||{p:{}}).p.country)||"Seu time")}catch(e){}
  const on=String(M.opp.name||"Adversário"),cr=n=>{try{return escH(n,62,"big")}catch(e){return ""}};
  let plan="";try{const h=M.opp.hist;if(h){const k=Object.keys(h).sort((a,b)=>h[b]-h[a])[0];if(k&&PLANS[k])plan=PLANS[k][0]}}catch(e){}
  const lines=stk?[...stk.querySelectorAll("p")].map(p=>p.textContent.trim()).filter(Boolean):[];
  const bg=/fora/i.test(M.label||"")?"fora":"tarde";
  const hero=document.createElement("div");hero.className="v2Hero v2PreH";
  hero.innerHTML=`<div class="mup" style="background-image:linear-gradient(180deg,rgba(18,33,26,.5),rgba(18,33,26,.92)),url(img/gol/fundo-${bg}.webp)"><small class="mL">${esc(M.label||"Próximo jogo")}</small><div class="mR"><div class="mT">${cr(me)}<b>${esc(me)}</b></div><span class="vs">x</span><div class="mT">${cr(on)}<b>${esc(on)}</b></div></div></div><div class="v2HI">${lines.length?`<div class="v2Stk">${lines.map(t=>`<p>${esc(t)}</p>`).join("")}</div>`:""}${plan?`<div class="v2Form">plano deles: <b>${esc(String(plan).toLowerCase())}</b></div>`:""}</div>`;
  top.after(hero);hero.after(tabs);const h2=top.querySelector("h2");if(h2)h2.textContent="Pré-jogo";if(ban)ban.remove();if(stk)stk.remove();
  root.querySelectorAll(".card").forEach(c=>{const rol=c.querySelector(":scope > .rol");if(rol&&c.querySelector(".advG")){const h=document.createElement("h3");h.textContent="Como eles jogam";rol.replaceWith(h)}
    const h3=c.querySelector(":scope > h3");if(h3&&h3.textContent.trim()==="Onde o jogo se decide"){const D=[...c.querySelectorAll(":scope > .duel")];if(D.length>3){const gap=d=>{const b=d.querySelectorAll(":scope > b");return b.length===2?Math.abs(+b[0].textContent-+b[1].textContent):0};
      const S2=D.slice().sort((a,b)=>gap(b)-gap(a)),keep=new Set(S2.slice(0,3));const det=document.createElement("details");det.className="v2More2";det.innerHTML=`<summary>Ver as outras ${D.length-3} disputas</summary>`;D.forEach(d=>{if(!keep.has(d))det.appendChild(d)});c.appendChild(det)}}
    const ax=c.querySelector(':scope > [data-act="autoXI"]');if(ax){const p=c.querySelector(":scope > p");if(p)p.remove();c.classList.add("v2AxC")}})}
function v2Loja167(root){if(root.dataset.lj167)return;const q=s=>root.querySelector(s);
  const tp=q(".card.ljTop"),top=q(".top");if(tp&&top&&!q(".ljCoin")){const n=(tp.querySelector(".ljMo")||{}).textContent||"0";const b=document.createElement("button");b.className="ljCoin";b.dataset.act="ljMoedas";b.innerHTML=`<i></i><b>${esc(n)}</b><span>+</span>`;const bk=top.querySelector(".back");if(bk)bk.before(b);else top.appendChild(b);tp.remove()}
  const F=[...root.querySelectorAll(".row.ljF")];if(F.length){const card=F[0].parentNode,sel=[...card.querySelectorAll('.ljF [aria-pressed="true"]')].map(x=>x.textContent.trim());const cnt=card.querySelector(".ljF small");
    const d=document.createElement("details");d.className="ljFd";d.innerHTML=`<summary><span>Filtros</span><small>${esc(sel.join(" · "))}${cnt?" · "+esc(cnt.textContent.trim()):""}</small></summary>`;F[0].before(d);F.forEach(f=>d.appendChild(f));
    const help=card.querySelector(":scope > p.small.muted");if(help)help.classList.add("ljHelp")}
  const G=q(".itG");if(G){const tab=q('.ljTabs [aria-pressed="true"]'),k=(tab?tab.textContent:"")+"|"+[...root.querySelectorAll('.ljF [aria-pressed="true"]')].map(x=>x.textContent).join();if(k!==lj167k){lj167k=k;lj167n=24}
    const L=[...G.children];if(L.length>lj167n){L.slice(lj167n).forEach(x=>x.remove());const m=document.createElement("button");m.type="button";m.className="v2More";m.textContent=`Ver mais (${L.length-lj167n} restantes)`;m.addEventListener("click",()=>{lj167n+=24;render()});G.after(m)}}}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document==="undefined")return r;const root=document.getElementById("app");if(!root||!root.querySelector||!root.classList)return r;
  if(scr==="pre")v2Pre167(root);if(scr==="loja"||root.querySelector(".ljTabs,.card.ljTop"))v2Loja167(root)}catch(e){logE(e)}return r}}
try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=
 '.v2PreH{margin-bottom:10px}.v2PreH .v2Stk p{margin:0 0 2px;font-size:.95rem;line-height:1.35}.v2PreH .v2Stk p:first-child{font-weight:700}'+
 '#app .tabs.ic{margin:0 0 10px}.v2More2{margin-top:6px}.v2More2 summary{font-size:.85rem;color:var(--muted,#9FA89F);cursor:pointer;min-height:36px;display:flex;align-items:center}'+
 '.v2AxC{padding:10px!important}.v2AxC .btn{margin:0!important;width:100%}'+
 '.ljCoin{display:inline-flex;align-items:center;gap:6px;background:#1E2C24;border:1px solid #2E4236;color:#F2EFE4;border-radius:99px;padding:6px 10px 6px 8px;font:inherit;font-weight:800;margin-left:auto;margin-right:10px;min-height:36px}'+
 '.ljCoin i{width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#FFE27A,#D9A520);box-shadow:inset 0 -1px 0 rgba(0,0,0,.25)}.ljCoin span{background:#F2C230;color:#16261D;border-radius:50%;width:20px;height:20px;display:inline-flex;align-items:center;justify-content:center;font-size:.9rem}'+
 '.ljFd{margin:8px 0}.ljFd summary{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:40px;cursor:pointer;font-weight:700}.ljFd summary small{color:var(--muted,#9FA89F);font-weight:500;font-size:.8rem;text-align:right}.ljFd .ljF{margin-top:6px}'+
 '.ljHelp{margin:6px 0 0!important}.ljTabs{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto;gap:6px;scrollbar-width:none;padding-bottom:4px}.ljTabs::-webkit-scrollbar{display:none}.ljTabs .chip{flex:0 0 auto;white-space:nowrap}'+
 '#app .itG{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:8px!important}#app .itG .itT{padding:8px 6px!important}#app .itG .itT b{font-size:.78rem;line-height:1.15}#app .itG .itT small{font-size:.72rem}'+
 '#app .itI-sm{transform:scale(.85)}.kitQ{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}';
 document.head.appendChild(st)}}catch(e){}
