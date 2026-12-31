/* sketch 179 (14/dez): varredura, lote 4: ficha do jogador e súmula (Marcel: "dá uma passada aí").
   - Ficha: era uma parede de "Rótulo: texto" (10 linhas). Agora: a carta do jogador, 4 blocos com o que importa
     (moral, contrato, temporada, potencial) e o resto em "Ficha completa", recolhida.
   - Súmula: "O que decidiu" sobe pra logo abaixo do placar, como destaque; some a faixa de imagem solta entre as
     abas e o craque. */
function fichaKv179(k){const t=k.textContent.trim(),i=t.indexOf(":");return i>0?[t.slice(0,i).trim(),t.slice(i+1).trim()]:[t,""]}
function v2Ficha179(root){root.querySelectorAll(".card").forEach(c=>{if(c.dataset.f179||!c.querySelector(":scope > .mkD"))return;const K=[...c.querySelectorAll(":scope > .kv")];if(K.length<4)return;c.dataset.f179=1;
  const get=l=>{const k=K.find(x=>fichaKv179(x)[0]===l);return k?fichaKv179(k)[1]:""},first=s=>(s||"").split(/[.(]/)[0].trim();
  const moral=first(get("Moral")),ctr=first(get("Contrato")).replace(/^mais /,""),ano=first(get("No ano")),pot=first(get("Potencial"));
  const ctrV=(get("Contrato").match(/Vale (R\$ [\d.,]+(?: (?:mil|mi|bi)\b)?)/)||[])[1]||"";
  const box=document.createElement("div");box.className="fc179";
  box.innerHTML=[["Moral",moral],["Contrato",ctr+(ctrV?`<small>vale ${ctrV}</small>`:"")],["Temporada",ano],["Potencial",pot]].filter(x=>x[1]).map(([l,v])=>`<div><small>${l}</small><b>${v}</b></div>`).join("");
  const mk=c.querySelector(":scope > .mkD");mk.after(box);
  const d=document.createElement("details");d.className="fc179D";d.innerHTML="<summary>Ficha completa</summary>";const hb=c.querySelector(":scope > .habTop");if(hb)d.appendChild(hb);K.forEach(k=>d.appendChild(k));box.after(d);
  const p=c.querySelector(":scope > p.muted");if(p)p.classList.add("fc179P")})}
function v2Sum179(root){if(root.dataset.s179)return;root.dataset.s179=1;const K=[...root.children],sb=K.find(k=>k.matches(".sb")),ban=K.find(k=>k.matches(".banr.banS")),dec=K.find(k=>k.matches(".card")&&/^(O que decidiu|Principal motivo)/.test(k.textContent.trim()));
  if(ban)ban.remove();if(sb&&dec){dec.classList.add("dec179");sb.after(dec)}}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document==="undefined")return r;const root=document.getElementById("app");if(!root||!root.querySelector||!root.classList||typeof document.createElement!=="function")return r;
  if(scr==="hub"||scr==="ficha"||scr==="ljVer")v2Ficha179(root);if(scr==="sumula")v2Sum179(root)}catch(e){logE(e)}return r}}
try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
.fc179{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0 10px}
.fc179 div{background:#0D1117;border:1px solid #232D39;border-radius:14px;padding:9px 11px;display:flex;flex-direction:column;gap:2px;box-shadow:inset 0 1px 3px rgba(0,0,0,.35)}
.fc179 small{font-size:.68rem;color:#7E8C82;font-weight:800;letter-spacing:.04em;text-transform:uppercase}.fc179 b{font-size:.95rem;line-height:1.2}.fc179 b small{display:block;text-transform:none;letter-spacing:0;font-weight:600;color:#9AA79E;font-size:.72rem}
.fc179D{margin:0 0 10px}.fc179D summary{cursor:pointer;color:#2EE6C4;font-weight:800;min-height:40px;display:flex;align-items:center}.fc179D .kv{font-size:.85rem;margin:6px 0}
.fc179P{font-size:.75rem!important}
#app .dec179{background:radial-gradient(90% 100% at 0% 0%,rgba(46,230,196,.16),#14191F 70%)!important;border-color:#16302B!important;font-size:.95rem!important;padding:12px 14px!important;margin-top:10px}
`;document.head.appendChild(st)}}catch(e){}
