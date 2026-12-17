/* sketch 114 (06/dez): Início enxuto (pedido do Marcel).
   - Topo junta tudo: posição e caixa no escudo, e logo abaixo uma faixa com moral, torcida e caixa da rodada.
     Os 4 quadrados (Tabela, Caixa da rodada, Elenco, Torcida) saem do meio da tela.
   - Semana e data na pílula do topo; tocar abre o calendário.
   - "O que o vestiário achou" e "Treino da semana" vão pra aba Time (lugar de olhar o grupo com calma).
   - Mundo da bola vira uma faixa que passa embaixo; sem o Jornal repetindo o último resultado.
   - Prêmio do dia numa linha só (some depois de pegar). Último resultado mais curto. */
try{if(typeof document!=="undefined"){const st=document.createElement("style");st.textContent=
 ".hdStrip{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 2px}"+
 ".hdStrip button,.hdStrip span{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:5px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:999px;padding:5px 10px;font-size:.82rem;color:#E9E4D4;white-space:nowrap}"+
 ".hdStrip small{color:#9FA89F;font-size:.72rem;text-transform:uppercase;letter-spacing:.06em}.hdStrip b{font-weight:700}.hdStrip b.pos{color:#6FD39A}.hdStrip b.neg{color:#E2786B}"+
 ".evL .pill.wkP{cursor:pointer}"+
 ".tick{overflow:hidden;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);margin:12px 0;padding:8px 0;position:relative}"+
 ".tick small{position:absolute;left:0;top:0;bottom:0;display:flex;align-items:center;padding:0 10px;background:#1B2A20;z-index:1;color:#F2C230;font-weight:700;font-size:.72rem;letter-spacing:.08em;text-transform:uppercase}"+
 ".tick .tkR{display:inline-block;white-space:nowrap;padding-left:100%;animation:tkM 60s linear infinite;font-size:.85rem;color:#D8D3C4}"+
 ".tick .tkR i{font-style:normal;color:#F2C230;margin:0 12px}"+
 "@keyframes tkM{from{transform:translateX(0)}to{transform:translateX(-100%)}}"+
 "@media (prefers-reduced-motion:reduce){.tick .tkR{animation:none;padding-left:90px;white-space:normal}}"+
 ".dlyL{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px!important}.dlyL p{margin:0}.dlyL .btn{width:auto;padding:8px 14px;margin:0;font-size:.95rem}"+
 ".resL h3{font-size:.8rem;letter-spacing:.08em;color:#9FA89F;margin:0 0 4px}";document.head.appendChild(st)}}catch(e){}

const h114Card=(root,title)=>[...root.querySelectorAll(".card")].find(c=>{const t=c.querySelector("h3,.banr");return t&&t.textContent.trim().toLowerCase().startsWith(title)});
function h114Jogo(S,h){if(typeof document==="undefined")return h;const tp=document.createElement("template");tp.innerHTML=h;const R=tp.content;
  /* faixa do topo a partir dos quadrados */
  const tiles=R.querySelector("section.nvTiles");
  if(tiles){const T=[...tiles.querySelectorAll(".nvT")],get=n=>T.find(t=>(t.querySelector("small")||{}).textContent===n);
    const it=[];const cx=get("Caixa da rodada"),el=get("Elenco"),fa=get("Torcida");
    if(el){const b=el.querySelector("b");it.push(`<button data-act="htab" data-v="elenco"><small>Moral</small><b>${esc((b?b.textContent:"").replace(/^Moral\s*/i,""))}</b></button>`)}
    if(fa){const b=fa.querySelector("b");it.push(`<span><small>Torcida</small><b>${esc(b?b.textContent:"")}</b></span>`)}
    if(cx){const b=cx.querySelector("b");if(b&&b.textContent.trim()!=="—")it.push(`<button data-act="htab" data-v="car"><small>Rodada</small><b class="${b.classList.contains("neg")?"neg":"pos"}">${esc(b.textContent)}</b></button>`)}
    const hd=R.querySelector(".clubH");if(hd&&it.length){const d=document.createElement("div");d.className="hdStrip";d.innerHTML=it.join("");hd.after(d)}
    tiles.remove()}
  /* semana na pílula: toca e abre o calendário */
  try{const T=S.season;if(T&&T.cal&&T.cal.some(e=>!e.t)&&typeof calDates==="function")calDates(S);const p=R.querySelector(".evL .pill"),ev=T&&T.cal[T.step];
    if(p&&ev&&ev.wk!=null&&ev.wk>=0){const lab=p.textContent;p.classList.add("wkP");p.setAttribute("data-act","htab");p.setAttribute("data-v","cal");p.setAttribute("role","button");
      p.textContent="Semana "+(ev.wk+1)+(ev.t?" · "+evDate(ev):"");const s=R.querySelector(".evL .small");const rd=lab.split(" · ")[0];if(s)s.textContent=rd+(/Janela aberta/.test(s.textContent)?" · janela aberta":"")}}catch(e){logE(e)}
  /* sai do Início: vestiário e treino (vão pra aba Time) */
  [h114Card(R,"o que o vestiário achou"),h114Card(R,"treino da semana")].forEach(c=>c&&c.remove());
  /* jornal + mundo da bola: vira faixa */
  const hs=[...R.querySelectorAll("h2.nvH")],hj=hs.find(x=>/Jornal da rodada/i.test(x.textContent)),hm=hs.find(x=>/Mundo da bola/i.test(x.textContent));
  const news=[...R.querySelectorAll("article.nvFd")].map(a=>{const k=a.firstElementChild,t=a.textContent.replace(k?k.textContent:"","").trim();return t.replace(/^Disputa:\s*/,"")}).filter(Boolean);
  const man=R.querySelector("article.nvMan");
  if(news.length){const tk=document.createElement("div");tk.className="tick";tk.setAttribute("aria-label","Mundo da bola");
    tk.innerHTML=`<small>Mundo</small><span class="tkR">${news.map(esc).join("<i>•</i>")}</span>`;
    const anchor=(hm||hj||man);if(anchor)anchor.before(tk);else{const dock=R.querySelector(".dock");dock?dock.before(tk):R.appendChild(tk)}}
  [...R.querySelectorAll("article.nvFd")].forEach(a=>a.remove());if(hm)hm.remove();
  const res=h114Card(R,"último resultado");
  if(man)man.remove();if(hj)hj.remove();
  /* sec vazia some */
  R.querySelectorAll("section.nvSec").forEach(s=>{if(!s.querySelector("article,.nvNeeds,.card,button"))s.remove()});
  /* último resultado mais curto */
  if(res){res.classList.add("resL");const t=res.querySelector("h3");if(t)t.textContent="Último resultado"}
  /* prêmio do dia numa linha */
  const dly=R.querySelector(".card.dly");
  if(dly){const b=[...dly.querySelectorAll("button")].find(x=>/Pegar/.test(x.textContent));
    if(!b)dly.remove();else{const v=(dly.querySelector("p.small")||{}).textContent||"";const m=/R\$\s?[\d.,]+\s?(mil|mi)?/.exec(v);
      dly.className="card dly dlyL";dly.innerHTML=`<p><b>Prêmio do dia</b>${m?" · "+esc(m[0]):""}</p>`;dly.appendChild(b);b.textContent="Pegar"}}
  return tp.innerHTML}
function h114Time(S,h,jogoH){if(typeof document==="undefined")return h;const a=document.createElement("template");a.innerHTML=jogoH;
  const cs=[h114Card(a.content,"o que o vestiário achou"),h114Card(a.content,"treino da semana")].filter(Boolean);if(!cs.length)return h;
  const tp=document.createElement("template");tp.innerHTML=h;const R=tp.content,anchor=R.querySelector(".nvSub")||R.querySelector(".nvOld")||R.querySelector(".evL");
  const box=document.createDocumentFragment();cs.forEach(c=>box.appendChild(c));
  if(anchor&&anchor.parentNode)anchor.after(box);else R.prepend(box);return tp.innerHTML}
{const _vh=V.hub;let busy=false;V.hub=function(){let h=_vh.apply(this,arguments);if(busy||typeof document==="undefined"||!S||!S.car||S.mode!=="carr")return h;
  try{if(htab==="jogo")h=h114Jogo(S,h);
    else if(htab==="elenco"){const sv=htab;busy=true;let j="";try{htab="jogo";j=_vh.apply(this,arguments)}finally{htab=sv;busy=false}h=h114Time(S,h,j)}}catch(e){logE(e)}
  return h}}
