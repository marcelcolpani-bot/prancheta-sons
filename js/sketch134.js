/* sketch 134 (08/dez): o que é novo fica à vista (pedido do Marcel: "visualmente estão fáceis de enxergar?").
   1) Campinho da escalação: estrela no jogador que tem habilidade especial e borda colorida
      quando o plano tático pede algo (borda verde encaixa muito, borda laranja encaixe fraco). Legenda de uma linha.
      Ao tocar no jogador, o painel mostra as habilidades e o encaixe dele naquela vaga.
   2) Gritos: saem do jogo ao vivo (não dava tempo) e viram decisão das paradas, um por parada.
   3) Aba Time > Elenco: a escalação sobe pro topo; Treino da semana e Uma ajudinha viram linhas
      recolhidas com resumo, abrem ao tocar e continuam abertas enquanto você mexe. */
try{if(typeof document!=="undefined"&&document.createElement&&document.head){const st=document.createElement("style");st.textContent=
 ".mag .dot{position:relative}"+
 ".hbB{position:absolute;top:-6px;right:-8px;min-width:15px;height:15px;padding:0 3px;border-radius:999px;background:#2EE6C4;color:#181E26;font:800 9px/15px 'Space Grotesk',sans-serif;font-style:normal;border:1.5px solid #181E26;box-sizing:border-box;text-align:center}"+
 ".cmp .hbB{top:-5px;right:-6px;min-width:13px;height:13px;line-height:12px;font-size:8px}"+
 ".mag.fit134g .dot{border:3px solid #2faa62!important}.mag.fit134b .dot{border:3px solid #e0702a!important}"+
 ".bdLg{margin:8px 2px 0;font-size:.72rem;color:#8E9AA7;display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center}"+
 ".bdLg span{display:inline-flex;align-items:center;gap:5px}.bdLg .hbB{position:static}"+
 ".bdLg i.lgG,.bdLg i.lgB{display:inline-block;width:11px;height:11px;border-radius:50%;background:#E9EEF3}.bdLg i.lgG{border:3px solid #2faa62}.bdLg i.lgB{border:3px solid #e0702a}"+
 ".pz.hb{border-color:#2EE6C4}"+
 ".shS{margin:8px 0;padding:8px 10px 10px;border-radius:12px;background:var(--card);border:2px solid var(--line)}"+
 ".shS .shT{display:flex;justify-content:space-between;align-items:baseline;font-size:.78rem;color:var(--muted);margin-bottom:6px}.shS .shT b{color:var(--ink);font-size:.8rem;letter-spacing:.06em;text-transform:uppercase}"+
 ".shS .shB{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}"+
 ".shS .shB .chip{min-height:40px;padding:6px 1px;font-size:.78rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"+
 ".shOn{margin:6px 2px;font-size:.8rem;color:var(--muted)}.shOn b{color:var(--ink)}"+
 ".foldIn{padding:4px 0 0}.foldIn .bstC,.foldIn>.row{margin-top:0}";document.head.appendChild(st)}}catch(e){}

/* ---------- 1. campinho ---------- */
function hb134(p){try{return p&&typeof habOf==="function"?habOf(p):[]}catch(e){return []}}
function fit134(p,pos){try{if(!p||typeof fitDem!=="function"||!S||!S.ins)return null;if(!Object.keys(fitDem(pos,S.ins)).length)return null;return fitOf(p,pos)}catch(e){return null}}
{const _mg=mag;mag=function(s,i,o){let h=_mg.apply(this,arguments);try{const p=s&&s.p;if(!p||s.out)return h;
  const n=hb134(p).length,f=fit134(p,s.pos),c=f==null?"":f>=85?" fit134g":f<58?" fit134b":"";
  if(c)h=h.replace('class="mag','class="mag'+c);
  if(n){const k=h.indexOf('<span class="dot">');if(k>=0){const e=h.indexOf("</span>",k);if(e>0)h=h.slice(0,e)+`<i class="hbB" aria-label="${n} habilidade${n>1?"s":""}">★${n>1?n:""}</i>`+h.slice(e)}}}catch(e){logE(e)}return h}}
{const _bd=board;board=function(o){o=o||{};let h=_bd.apply(this,arguments);try{if(o.cmp||o.live||!S||!S.slots)return h;
  const on=S.slots.filter(z=>z.p&&!z.out);const st=on.some(z=>hb134(z.p).length),fs=on.map(z=>fit134(z.p,z.pos)).filter(v=>v!=null);
  const g=fs.some(v=>v>=85),b=fs.some(v=>v<58);if(!st&&!g&&!b)return h;
  const lg=`<p class="bdLg">${st?'<span><i class="hbB">★</i>habilidade especial</span>':""}${g?'<span><i class="lgG"></i>encaixa muito no plano</span>':""}${b?'<span><i class="lgB"></i>encaixe fraco no plano</span>':""}</p>`;
  let k=h.indexOf('<div class="info">');if(k<0)k=h.indexOf('<p class="small muted" style="margin:10px 0 0">Toque num jogador');h=k>=0?h.slice(0,k)+lg+h.slice(k):h+lg}catch(e){logE(e)}return h}}
{const _ih=infoH;infoH=function(p,z){let h=_ih.apply(this,arguments);try{const L=hb134(p),f=z?fit134(p,z.pos):null;
  const add=`<div class="lb" style="margin-top:6px">Habilidades</div><div class="pzs">${L.length?L.map(k=>`<span class="pz hb" title="${esc(HAB[k].d)}">★ ${esc(HAB[k].n)}</span>`).join(""):'<span class="pz">nenhuma ainda</span>'}</div>${f!=null?`<div class="lb" style="margin-top:6px">Encaixe no plano, nesta vaga</div><div class="pzs">${fitPill(f)}</div>`:""}`;
  const k=h.indexOf('<div class="infoA">');h=k>=0?h.slice(0,k)+add+h.slice(k):h}catch(e){logE(e)}return h}}

/* ---------- 2. gritos nas paradas ----------
   Ao vivo não dava tempo de ler e clicar (Marcel, 08/dez). O grito agora é uma decisão das paradas:
   um em cada parada técnica (25' e 75'); o intervalo fica só com o vestiário, vale pelos 10 minutos seguintes quando a bola volta a rolar. */
const SHPZ=["p1","p2"];
function shKey134(){return M.paused+":"+M.min}
{const _sd=shoutDo;shoutDo=function(k){if(!M||M.done||!SHPZ.includes(M.paused))return _sd.apply(this,arguments);
  M.shP=M.shP||{};const key=shKey134();if(M.shP[key])return;const pz=M.paused,s0=M.sh;
  M.paused=null;M.shCd=0;try{_sd(k)}finally{M.paused=pz}
  if(M.sh&&M.sh!==s0){M.shP[key]=k;M.shCd=0}render()}}
function shS134(){M.shP=M.shP||{};const u=M.shP[shKey134()],nm=u?(SHK.find(x=>x[0]===u)||[0,""])[1]:"";
  const t=u?"Você já gritou: "+nm.toLowerCase().replace("!","")+". Vale quando a bola rolar.":"Um por parada, vale nos 10 minutos seguintes";
  return `<div class="shS"><div class="shT"><b>Grito</b><span>${t}</span></div><div class="shB">${SHK.map(([k,n])=>`<button class="chip" data-act="shout" data-v="${k}" aria-pressed="${u===k}" ${u?"disabled":""}>${n}</button>`).join("")}</div></div>`}
{const _vm=V.match;V.match=function(){let h=_vm.apply(this,arguments);try{if(!M||M.done||typeof SHK==="undefined")return h;
  if(!M.paused){let vibB="";const a=h.indexOf('<div class="card shC">');
    if(a>=0){const v=h.indexOf('data-act="vibT"',a);if(v>0){const bs=h.lastIndexOf("<button",v),be=h.indexOf("</button>",v)+9,ce=h.indexOf("</div>",be)+6;vibB=h.slice(bs,be);h=h.slice(0,a)+h.slice(ce)}}
    if(vibB){const s=h.indexOf('data-act="speed" data-v="1"');if(s>0){const e=h.indexOf("</button>",s)+9;h=h.slice(0,e)+vibB+h.slice(e)}}
    const on=M.sh&&M.tick<M.sh.u,p=h.indexOf('<div class="pitch');
    if(on&&p>=0){const nm=(SHK.find(x=>x[0]===M.sh.k)||[0,""])[1];h=h.slice(0,p)+`<p class="shOn">Grito valendo: <b>${esc(nm)}</b> até os ${M.sh.u*5}’</p>`+h.slice(p)}}
  else if(SHPZ.includes(M.paused)&&!(typeof fx!=="undefined"&&fx)){const t=h.indexOf('<div class="tabs ic"');if(t>=0)h=h.slice(0,t)+shS134()+h.slice(t)}}catch(e){logE(e)}return h}}

/* ---------- 3. aba Elenco mais curta ---------- */
const OPEN134=new Set();
try{if(typeof document!=="undefined"&&document.addEventListener)document.addEventListener("toggle",e=>{const d=e.target;if(d&&d.dataset&&d.dataset.f){if(d.open)OPEN134.add(d.dataset.f);else OPEN134.delete(d.dataset.f)}},true)}catch(e){}
const card134=(R,t)=>[...R.querySelectorAll(".card")].find(c=>{const x=c.querySelector("h3,.banr,b");return x&&x.textContent.trim().toLowerCase().startsWith(t)});
function fold134(inner,key,title,sub){const d=document.createElement("details");d.className="card fold";d.dataset.f=key;if(OPEN134.has(key))d.open=true;
  d.innerHTML=`<summary><b>${title}</b> <span class="muted small">${sub}</span></summary>`;inner.classList.remove("card");inner.classList.add("foldIn");d.appendChild(inner);return d}
function trSub134(car){try{const k=TRN[car.train]?car.train:"eq",g=trainGC(trainFx(car)).g[0]||"",n=squad(S).filter(p=>p.chT).length;
  return "Foco "+TRN[k][0].toLowerCase()+(g?", "+g:"")+". "+(n?pl(n,"jogador treinando","jogadores treinando")+" habilidade.":"Ninguém treinando habilidade.")}catch(e){return "Foco do treino e treino de habilidade."}}
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(typeof document==="undefined"||!document.createElement||!S||!S.car||htab!=="elenco"||h.indexOf("card tEd")<0)return h;
  const tp=document.createElement("template");tp.innerHTML=h;const R=tp.content,ed=R.querySelector(".card.tEd");if(!ed)return h;
  const tr=card134(R,"treino da semana"),bs=R.querySelector(".card.bstC"),ves=card134(R,"o que o vestiário achou");
  const seq=[];if(ves)seq.push(ves);seq.push(ed);
  if(tr)seq.push(fold134(tr,"tr","Treino da semana",trSub134(S.car)));
  if(bs){const n=bs.querySelectorAll("button").length;seq.push(fold134(bs,"bst","Uma ajudinha",pl(n,"opção liberada","opções liberadas")+" agora: moral do grupo e verba extra."))}
  const anc=R.querySelector(".nvSub");if(anc)anc.after(...seq);else{const f=R.firstElementChild;if(f)f.before(...seq)}
  return tp.innerHTML}catch(e){logE(e)}return h}}
