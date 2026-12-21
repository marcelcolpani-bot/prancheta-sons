/* sketch 239 (21/dez, feedback do Joe, amigo do Marcel, montando o time no sorteio):
   1. No banco do sorteio aparece a posição de cada reserva (antes só nota e nome).
   2. Tocar num jogador que você já escolheu (no campo ou no banco) abre a ficha dele embaixo do campo;
      tocar de novo, ou em "Fechar", esconde. Com uma figurinha escolhida, o toque continua colocando ela na vaga.
   3. Uma linha "Reservas por posição" mostra quais posições já têm alguém no banco e quais ainda não,
      pra montar o elenco melhor enquanto as cartas saem. */
(function(){
 if(typeof V==="undefined"||!V.draft)return;
 const POS7=["GOL","ZAG","LAT","VOL","MEI","PON","ATA"];
 const findP=id=>{if(!S)return null;for(const z of S.slots)if(z.p&&z.p.id===id)return z.p;return (S.bench||[]).find(b=>b&&b.id===id)||null};
 const _dr=V.draft;V.draft=function(){let h=_dr.apply(this,arguments);
  try{
   h=h.replace('<div class="bench cmp"','<div class="bench cmp drB"');
   const bench=(S.bench||[]).filter(Boolean);
   const cov=POS7.map(q=>{const n=bench.filter(p=>p.pos.includes(q)).length,t=S.slots.some(z=>z.pos===q&&z.p);return `<span class="drC${n?" ok":""}" title="${POSN[q]}">${q}${n?` <b>${n}</b>`:""}</span>`}).join("");
   let add=`<div class="drCov"><span class="drL">Reservas por posição</span><div class="drCs">${cov}</div></div>`;
   const p=S.dInfo!=null&&!S.sel?findP(S.dInfo):null;
   if(p&&typeof infoH==="function")add+=`<div class="drInfo">${infoH(p,null)}<button class="chip" data-act="drInfoX">Fechar</button></div>`;
   else if(!S.sel&&(S.slots.some(z=>z.p)||bench.length))add+=`<p class="small muted drHint">Toque num jogador que você já pegou pra ver a ficha dele.</p>`;
   const k=h.indexOf('<div class="pack">');h=k>=0?h.slice(0,k)+add+h.slice(k):h+add;
  }catch(e){logE(e)}return h};
 /* o toque num jogador já escolhido abre a ficha (antes do clique chegar no sorteio, que tentaria colocar alguém ali) */
 if(typeof document!=="undefined"&&document.addEventListener)document.addEventListener("click",e=>{try{
  if(typeof scr==="undefined"||scr!=="draft"||!S)return;const b=e.target.closest&&e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  if(a==="drInfoX"){S.dInfo=null;render();e.stopPropagation();return}
  if((a==="slot"||a==="bench")&&!S.sel){const i=+b.dataset.i,p=a==="slot"?S.slots[i]&&S.slots[i].p:S.bench[i];
   if(p){S.dInfo=S.dInfo===p.id?null:p.id;render();e.stopPropagation();setTimeout(()=>{try{const x=document.querySelector(".drInfo");if(x)x.scrollIntoView({block:"nearest",behavior:"smooth"})}catch(q){}},30)}}
  if(a==="selP")S.dInfo=null;
 }catch(x){logE(x)}},true);
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
 .drB .sb2{display:block!important;font-size:.6rem;opacity:.75;letter-spacing:.04em}
 .drCov{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 2px 4px}
 .drCov .drL{font-size:.68rem;letter-spacing:.08em;text-transform:uppercase;opacity:.6}
 .drCov .drCs{display:flex;gap:5px;flex-wrap:wrap}
 .drCov .drC{font-size:.68rem;font-weight:700;padding:3px 7px;border-radius:8px;border:1px dashed rgba(233,238,243,.25);opacity:.55}
 .drCov .drC.ok{border:1px solid rgba(46,230,196,.6);background:rgba(46,230,196,.12);color:#2EE6C4;opacity:1}
 .drInfo{margin:6px 0 10px;padding:10px;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid rgba(46,230,196,.35)}
 .drInfo .chip{margin-top:8px}
 .drHint{margin:2px 2px 8px}
 `;document.head.appendChild(st)}}catch(e){}
})();
