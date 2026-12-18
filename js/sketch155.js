/* sketch 155 (14/dez): negociação com toque certo (Marcel: "escolher valor, negociar, aceitar ou recusar tá estranho nos toques").
   - A folha de negociação trava o fundo: rolar dentro dela não rola a página de trás.
   - Controle deslizante com área de toque grande (o polegar tinha ~16px) e sem brigar com a rolagem.
   - O principal fica à vista: direitos, valor e o botão de oferta. Cláusula, parcelas e troca vão pra "Mais opções".
   - Visual escuro igual ao resto. */
function v2Neg(){if(typeof document==="undefined"||!document.querySelector||!document.body||!document.body.classList)return;const w=document.querySelector(".ngW");document.body.classList.toggle("ngOpen",!!w);if(!w)return;
  const c=w.querySelector(".ngC");if(!c||c.dataset.v2)return;c.dataset.v2=1;
  const lbs=[...c.querySelectorAll(".lb")].filter(l=>/^(Cláusula|Pagamento)/.test(l.textContent.trim()));
  const inc=[...c.querySelectorAll("button")].find(b=>/^Incluir jogador/.test(b.textContent.trim()));
  if(!lbs.length&&!inc)return;
  const d=document.createElement("details");d.className="ngMore";d.innerHTML="<summary>Mais opções <span>cláusula, parcelas, troca</span></summary>";
  const first=lbs[0]||inc;first.parentNode.insertBefore(d,first);
  lbs.forEach(l=>{const nx=l.nextElementSibling;d.appendChild(l);if(nx&&nx.classList.contains("row"))d.appendChild(nx);const p=d.lastElementChild&&d.lastElementChild.nextElementSibling})
  if(inc){const row=inc.closest(".row")||inc;d.appendChild(row)}
  if(c.querySelector('[data-act="ngClaus"][aria-pressed="true"]:not([data-v="0"]),[data-act="ngPay"][aria-pressed="true"]:not([data-v="0"])')||(typeof NG!=="undefined"&&NG&&NG.inc))d.open=true}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{v2Neg()}catch(e){logE(e)}return r}}
try{if(typeof document!=="undefined"&&document.head){const st=document.createElement("style");st.textContent=
 "body.ngOpen{overflow:hidden}.ngC{overscroll-behavior:contain;-webkit-overflow-scrolling:touch;background:#141B24!important;color:#E9EEF3;border:1px solid #2C3845;border-bottom:0}"+
 ".ngBg{background:rgba(4,5,7,.72)!important}.ngSt span{background:#19222D!important;color:#8E9AA7;opacity:1!important}.ngSt .on{background:#2EE6C4!important;color:#0B0E13!important}.ngSt .ok{background:#1F5C3A!important;color:#CFF2DC!important}"+
 ".ngOl{background:#141B24!important;border:1px solid #293340}.ngOl .up{color:#3DBE74!important}.ngOl .dn{color:#F4A27A!important}"+
 ".ngC .row{gap:6px}.ngC .chip{min-height:44px}"+
 ".ngC input[type=range]{width:100%;height:44px;touch-action:none;-webkit-appearance:none;appearance:none;background:transparent;margin:6px 0}"+
 ".ngC input[type=range]::-webkit-slider-runnable-track{height:8px;border-radius:4px;background:#2C3845}"+
 ".ngC input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:30px;height:30px;border-radius:50%;background:#2EE6C4;border:3px solid #0B0E13;margin-top:-11px;box-shadow:0 0 0 6px rgba(46,230,196,.18)}"+
 ".ngC input[type=range]::-moz-range-track{height:8px;border-radius:4px;background:#2C3845}.ngC input[type=range]::-moz-range-thumb{width:28px;height:28px;border-radius:50%;background:#2EE6C4;border:3px solid #0B0E13}"+
 ".ngC input.vpN{font-size:1.6rem!important;min-height:52px;background:#0B0E13!important;color:#E9EEF3!important;border:1px solid #2C3845!important;border-radius:12px!important;text-align:center}"+
 ".ngMore{margin:10px 0;border:1px solid #232D39;border-radius:12px;padding:6px 12px}.ngMore summary{min-height:40px;display:flex;align-items:center;gap:8px;cursor:pointer;font-weight:600}.ngMore summary span{color:#8E9AA7;font-weight:400;font-size:.82rem}";
 document.head.appendChild(st)}}catch(e){}
