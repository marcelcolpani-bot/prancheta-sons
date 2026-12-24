/* sketch 178 (14/dez): varredura, lote 3: tabela, rodada e telas de modo com cara de jogo.
   - Classificação: linhas em faixas, posição em selo colorido pela zona (verde sobe, vermelho cai), seu time em
     destaque dourado, pontos em negrito.
   - Rodada: cada jogo vira uma faixa com o "x" dourado; o seu jogo em destaque.
   - Liga de ranking e Carreira online: o aviso de teste vira um selo pequeno e o texto longo vai pro "Como funciona". */
function v2Rk178(root){if(root.dataset.r178)return;root.dataset.r178=1;const c=root.querySelector(":scope > .card");if(!c)return;const t=c.textContent.trim();
  if(/^Teste com bots/.test(t)&&t.length>120){const b=c.querySelector("b");c.innerHTML=`<span class="tag178">Teste com bots</span><p class="small muted v2Off r178">${esc(t.replace(/^Teste com bots\.?\s*/,""))}</p>`;
    const h=document.createElement("button");h.type="button";h.className="v2HelpB";h.textContent="Como funciona";h.addEventListener("click",()=>{const p=c.querySelector(".r178");p.classList.toggle("v2Off")});c.appendChild(h)}}
function v2CfSum178(root){const h=root.querySelector(".cf170");if(!h)return;let c=h.nextElementSibling;while(c&&!(c.matches("div.card")&&!c.matches(".retro,.glC,.cfConv")))c=c.nextElementSibling;if(!c||c.dataset.s178)return;c.dataset.s178=1;
  const P=[...c.children].filter(x=>x.matches("p,div")&&!x.querySelector("button"));if(P.length<4)return;const d=document.createElement("details");d.className="cf178";d.innerHTML="<summary>Detalhes do ano</summary>";P.slice(2).forEach(p=>d.appendChild(p));c.appendChild(d)}
function v2Cal178(root){root.querySelectorAll(".card").forEach(c=>{const M=[...c.querySelectorAll(":scope > .cgM")];if(M.length<3||c.querySelector(".cgStrip"))return;const w=document.createElement("div");w.className="cgStrip";M[0].before(w);M.forEach(m=>w.appendChild(m));
  const hint=document.createElement("small");hint.className="cgHint";hint.textContent="deslize pros outros meses";w.after(hint)})}
function v2Voce178(root){root.querySelectorAll(".card").forEach(c=>{const h=c.querySelector(":scope > h3");if(!h||h.textContent.trim()!=="Você"||c.dataset.v178)return;const K=[...c.querySelectorAll(":scope > .kv")];if(K.length<3)return;c.dataset.v178=1;
  const d=document.createElement("details");d.className="cf178";d.innerHTML="<summary>Como a reputação funciona</summary>";K.slice(1).forEach(k=>d.appendChild(k));c.appendChild(d)})}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document==="undefined")return r;const root=document.getElementById("app");if(!root||!root.querySelector||!root.classList||typeof document.createElement!=="function")return r;
  if(scr==="rank")v2Rk178(root);if(scr==="hub"){v2Cal178(root);v2Voce178(root);root.querySelectorAll(".v2Hero p,.v2HI p").forEach(p=>{if(/A janela anda a cada semana\./.test(p.textContent)&&!p.children.length)p.textContent=p.textContent.replace(" A janela anda a cada semana.","")})}if(scr==="cfim")v2CfSum178(root)}catch(e){logE(e)}return r}}
try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
#app table.tab{border-collapse:separate!important;border-spacing:0 4px!important}
#app table.tab th{font-size:.68rem!important;color:#7E8C82!important;font-weight:800!important;letter-spacing:.04em;background:none!important;border:0!important}
#app table.tab tr:not(:first-child) td{background:#161C23;border:0!important;padding-top:7px!important;padding-bottom:7px!important}
#app table.tab tr:not(:first-child) td:first-child{border-radius:12px 0 0 12px}#app table.tab tr:not(:first-child) td:last-child{border-radius:0 12px 12px 0}
#app table.tab td:nth-child(3){font-weight:900;color:#E9EEF3;font-size:1rem}
#app table.tab .pos{display:inline-flex!important;align-items:center;justify-content:center;width:24px;height:24px;border-radius:8px;background:#232D39!important;color:#C3CCD5!important;font-weight:900;font-size:.8rem}
#app table.tab tr.zu .pos{background:linear-gradient(160deg,#7FE3A8,#2FA862)!important;color:#06200F!important}
#app table.tab tr.zd .pos{background:linear-gradient(160deg,#F2A07A,#C9542A)!important;color:#2A0C02!important}
#app table.tab tr.me td{background:linear-gradient(90deg,rgba(46,230,196,.22),rgba(46,230,196,.08))!important;color:#E9EEF3}
#app table.tab tr.me td:first-child{box-shadow:inset 3px 0 0 #2EE6C4}
#app .rdL{display:grid!important;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;background:#161C23;border-radius:12px;padding:9px 12px;margin:0 0 5px;font-size:.85rem}
#app .rdL .h{text-align:right}#app .rdL b{color:#2EE6C4;font-weight:900;font-size:.9rem;min-width:28px;text-align:center}
#app .rdL.me{background:linear-gradient(90deg,rgba(46,230,196,.2),rgba(46,230,196,.06));box-shadow:inset 0 0 0 1px rgba(46,230,196,.45);font-weight:800}
.retro .kv{display:flex!important;justify-content:space-between;gap:10px}.retro .kv b{text-align:right}.cf178 summary{cursor:pointer;color:#2EE6C4;font-weight:800;min-height:40px;display:flex;align-items:center}.cgStrip{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px;scrollbar-width:none}.cgStrip::-webkit-scrollbar{display:none}.cgStrip .cgM{flex:0 0 100%;scroll-snap-align:start}.cgHint{display:block;text-align:center;color:#7E8C82;font-size:.72rem;margin:4px 0 8px}.tag178{display:inline-block;background:#232D39;color:#2EE6C4;font-weight:800;font-size:.75rem;border-radius:99px;padding:4px 10px;margin-right:8px}
`;document.head.appendChild(st)}}catch(e){}
/* abertura do dia: oferta do dia na lista (venda) */
try{const _ar=ab168Rows;ab168Rows=function(){const R=_ar.apply(this,arguments);try{const O=ljOffers173().filter(x=>!ljOwn(x.id));if(O.length){const it=O[0];R.splice(1,0,["ljOpen","",`Oferta do dia: ${it.n}`,`${LJK[it.k]} de ${it.p} por ${ofPr173(it)} moedas · acaba em ${untilMid173()}`,"Ver"])}}catch(e){}return R}}catch(e){}
/* camisas sem arte própria (as de evento e as antigas): desenhadas sobre a base certa, nas cores delas.
   "Listras de giz" aparecia como um quadradinho preto no Vestiário (Marcel). */
const KITB179={"kit-giz":3,"kit-sol":7,"kit-ouro":1,"kit-neon":5,"kit-creme":8,"kit-mar":4,"kit-grena":0};
try{const _ii=itImg;itImg=function(it,g){try{if(it&&it.k==="kit"&&!it.s&&!it.mk&&KITB179[it.id]!=null&&Array.isArray(it.c))return shirtImg(KITB179[it.id],it.c,g)}catch(e){}return _ii.apply(this,arguments)}}catch(e){}
/* "Voltar": botão de jogo (era um link sublinhado) */
try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
#app .top .back,#app button.back{display:inline-flex!important;align-items:center;gap:4px;text-decoration:none!important;background:linear-gradient(180deg,#2C3541,#222A34)!important;color:#E9EEF3!important;border:0!important;border-radius:999px!important;padding:8px 14px 8px 10px!important;font-weight:800!important;font-size:.9rem!important;min-height:40px;box-shadow:0 3px 0 #0D1117,inset 0 1px 0 rgba(255,255,255,.1)!important}
#app .top .back::before,#app button.back::before{content:"";width:8px;height:8px;border-left:2.5px solid #2EE6C4;border-bottom:2.5px solid #2EE6C4;transform:rotate(45deg);margin-right:3px}
#app .top .back:active,#app button.back:active{transform:translateY(2px);box-shadow:0 1px 0 #0D1117!important}
`;document.head.appendChild(st)}}catch(e){}
