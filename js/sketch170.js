/* sketch 170 (14/dez): o resto do jogo na identidade nova + sininho de avisos.
   - Fim de temporada: título primeiro, retrospectiva, resumo e convites em cima; o resto (prêmios, reputação, dinheiro,
     elenco, bolso...) vira seções que abrem com um toque. Convites em contorno, não em bloco amarelo.
   - Escudo (fundar clube online e personalizar): mostra 12 símbolos e "Ver todos".
   - Sorteio da copa no Início: confronto com escudos, igual ao pré-jogo; sem bolinhas.
   - Lição do tutorial vira cartão discreto.
   - Explorar: o 2º nível de filtro (Sul-Americana, Europa, países) fica em contorno, pra não ter duas fileiras amarelas.
   - Sininho no topo do Início: junta propostas, convite de clube, prêmios do passe, pacote grátis, desafio do dia e
     pendências do elenco num lugar só, com o número de avisos. */
function fold170(c,open){const h=c.querySelector(":scope > h3");if(!h)return;const d=document.createElement("details");d.className=c.className+" v2Fd";if(open)d.open=true;
  const s=document.createElement("summary");s.innerHTML=h.innerHTML;h.remove();d.appendChild(s);while(c.firstChild)d.appendChild(c.firstChild);c.replaceWith(d)}
function v2Cfim170(root){if(root.dataset.cf170===String(Date.now()).slice(0,-4))return;const kids=[...root.children];if(kids.some(k=>k.classList&&k.classList.contains("cf170")))return;
  const rib=kids.find(k=>k.matches("span.ribbon")),h2=kids.find(k=>k.matches("h2")),ban=kids.find(k=>k.matches(".banr.banS")),retro=kids.find(k=>k.matches(".card.retro"));
  const conv=kids.find(k=>k.matches(".card")&&/^Convites?$/.test(((k.querySelector(":scope > h3")||{}).textContent||"").trim()));
  const sum=h2?kids.slice(kids.indexOf(h2)+1).find(k=>k.matches("div.card")&&!k.matches(".retro,.glC,.fxY,.repB,.prC,.tut")):null;
  const head=document.createElement("div");head.className="cf170";if(rib)head.appendChild(rib);if(h2)head.appendChild(h2);root.prepend(head);if(ban)ban.remove();
  let at=head;[retro,sum,conv].forEach(e=>{if(e){at.after(e);at=e}});if(conv)conv.classList.add("cfConv");
  const gala=kids.find(k=>k.matches(".card.glC"));if(gala){at.after(gala);at=gala}
  [...root.children].forEach(c=>{if(c===head||c===retro||c===sum||c===conv||c===gala)return;if(c.matches("div.card")&&c.querySelector(":scope > h3"))fold170(c,false)})}
function v2Esc170(root){root.querySelectorAll(".czS.czG").forEach(g=>{if(g.dataset.c170)return;const B=[...g.children];if(B.length<=14)return;g.dataset.c170=1;
  const keep=new Set(B.slice(0,12));B.forEach(b=>{if(b.getAttribute("aria-pressed")==="true")keep.add(b)});B.forEach(b=>{if(!keep.has(b))b.classList.add("v2Hide")});
  const m=document.createElement("button");m.type="button";m.className="v2More";m.textContent=`Ver todos os ${B.length} símbolos`;m.addEventListener("click",()=>{B.forEach(b=>b.classList.remove("v2Hide"));m.remove()});g.after(m)})}
function v2Drw170(root){root.querySelectorAll(".drwB").forEach(d=>{if(d.dataset.c170)return;d.dataset.c170=1;const me=d.querySelector(".drwMe");if(!me)return;const B=me.querySelectorAll("b");if(B.length<2)return;
  const a=B[0].textContent,b=B[1].textContent,cr=n=>{try{return escH(n,52,"big")}catch(e){return ""}};const n=document.createElement("div");n.className="drwMe2";
  n.innerHTML=`<div>${cr(a)}<b>${esc(a)}</b></div><i>x</i><div>${cr(b)}<b>${esc(b)}</b></div>`;me.replaceWith(n);const p=d.querySelector(".drwPot");if(p)p.remove()})}
/* ---- sininho ---- */
let bell170=false;
function bellL170(S){const L=[];const car=S&&S.car;
  try{if(car&&car.midOff&&car.midOff.y===car.year)L.push(["htab","jogo","Convite: "+car.midOff.n,"Um clube quer você como técnico","y"])}catch(e){}
  try{nvNeeds(S).forEach(x=>L.push(["htab",x.v,x.t,x.sub,x.tone]))}catch(e){}
  try{const n=psPend168();if(n)L.push(["psOpen","",`${pl(n,"prêmio","prêmios")} no Patrocínio da temporada`,"Pegue no Patrocínio da temporada","g"])}catch(e){}
  try{if(ljPackOk())L.push(["ljOpen","","Pacote grátis de hoje","Na Loja","g"])}catch(e){}
  try{if(!diaOf(ljDay()))L.push(["diaOpen","","Desafio diário novo","A mesma partida pra todo mundo","g"])}catch(e){}
  return L}
function bellH170(L){return `<div class="abO" id="bellO"><div class="abS" role="dialog" aria-label="Avisos"><div class="abH"><b>Avisos</b><button class="abX" type="button" aria-label="Fechar">×</button></div>
  ${L.length?L.map(r=>`<button class="abR bR ${r[4]||""}" data-act="${r[0]}"${r[1]?` data-v="${r[1]}"`:""}><span><b>${esc(r[2])}</b><small>${esc(r[3]||"")}</small></span><em>›</em></button>`).join(""):`<p class="muted" style="margin:6px 0 12px">Nada pendente. Bom jogo.</p>`}
  <button class="btn alt abF" type="button">Fechar</button></div></div>`}
function v2Bell170(root){if(!S||!S.car||S.car.ol)return;const top=root.querySelector(".v2Top");if(!top||top.querySelector(".v2Bell"))return;const L=bellL170(S),ex=top.querySelector('[data-act="exitSave"]');
  const b=document.createElement("button");b.type="button";b.className="v2Ic v2Bell";b.setAttribute("aria-label","Avisos");b.innerHTML=`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>${L.length?`<i>${L.length>9?"9+":L.length}</i>`:""}`;
  b.addEventListener("click",()=>{bell170=true;render()});if(ex)ex.before(b);else top.appendChild(b);
  if(bell170&&!root.querySelector("#bellO")){root.insertAdjacentHTML("beforeend",bellH170(L));const o=root.querySelector("#bellO");o.addEventListener("click",e=>{if(e.target===o||e.target.closest(".abX,.abF,[data-act]"))bell170=false;if(e.target===o||e.target.closest(".abX,.abF"))o.remove()})}}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document==="undefined")return r;const root=document.getElementById("app");if(!root||!root.querySelector||!root.classList)return r;
  if(scr==="cfim")v2Cfim170(root);v2Esc170(root);if(scr==="hub"){v2Drw170(root);v2Bell170(root)}else bell170=false}catch(e){logE(e)}return r}}
try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=
 '.cf170{margin:0 0 10px}.cf170 h2{margin:6px 0 0}'+
 '#app details.v2Fd{padding:0!important}#app details.v2Fd > summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:14px 16px;min-height:52px;cursor:pointer;font-weight:800;font-size:1.05rem}'+
 '#app details.v2Fd > summary::-webkit-details-marker{display:none}#app details.v2Fd > summary::after{content:"";width:9px;height:9px;border-right:2px solid #2EE6C4;border-bottom:2px solid #2EE6C4;transform:rotate(45deg);margin-right:4px;flex:none}'+
 '#app details.v2Fd[open] > summary::after{transform:rotate(-135deg)}#app details.v2Fd > :not(summary){margin-left:16px;margin-right:16px}#app details.v2Fd[open]{padding-bottom:12px!important}'+
 '#app .cfConv .mode,#app .cfConv button.mode{background:#141B24!important;border:1px solid #2C3845!important;color:#E9EEF3!important;box-shadow:none!important}#app .cfConv .mode b{color:#2EE6C4!important}#app .cfConv .mode span{color:#C3CCD5!important}'+
 '#app .drwB{background:#141B24!important;border:1px solid #2C3845!important;color:#E9EEF3!important}#app .drwT{color:#8E9AA7!important;font-size:.75rem!important;letter-spacing:.06em}'+
 '.drwMe2{display:flex;align-items:center;justify-content:center;gap:10px;margin:8px 0 12px}.drwMe2 div{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px}.drwMe2 b{font-size:.9rem;line-height:1.2}.drwMe2 i{font-style:normal;color:#2EE6C4;font-weight:900;font-size:1.4rem}'+
 '#app .tuP{border:1px solid #2C3845!important;background:#141B24!important;padding:12px 14px!important}#app .tuP small{color:#8E9AA7!important;letter-spacing:.02em!important;text-transform:none!important;font-weight:600!important}#app .tuP h3{font-size:1rem!important}#app .tuP .chip{min-height:36px;font-size:.85rem}'+
 '#app .exK ~ .exK .chip[aria-pressed="true"]{background:transparent!important;box-shadow:inset 0 0 0 1.5px #2EE6C4!important;color:#2EE6C4!important}'+
 '.v2Bell{position:relative}.v2Bell i{position:absolute;top:2px;right:0;min-width:18px;height:18px;border-radius:99px;background:#E0702A;color:#fff;font:800 .68rem/18px "Space Grotesk",sans-serif;font-style:normal;text-align:center;padding:0 4px}'+
 '.bR{border-left:3px solid #232D39!important}.bR.r{border-left-color:#E0702A!important}.bR.y{border-left-color:#2EE6C4!important}.bR.g{border-left-color:#3DBE74!important}.bR em{color:#8E9AA7!important;font-size:1.3rem!important}';
 document.head.appendChild(st)}}catch(e){}
