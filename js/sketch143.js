/* sketch 143 (08/dez): Tabela com seletor de competição (Marcel: "escolher a competição que você está pra ver a tabela dela,
   não pra baixo"). Botões no topo: a liga e cada copa do ano em que você entrou. Cada copa mostra o seu grupo (quando tem),
   a fase atual com os confrontos, as fases que já passaram, os seus jogos nela e os artilheiros. */
try{if(typeof document!=="undefined"&&document.createElement&&document.head){const st=document.createElement("style");st.textContent=
 ".cpK{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px;margin:6px 0 4px;scrollbar-width:none}.cpK::-webkit-scrollbar{display:none}.cpK .chip{flex:0 0 auto;white-space:nowrap}"+
 ".cpPr{display:grid;grid-template-columns:1fr auto 1fr;gap:4px 8px;align-items:center;font-size:.86rem;padding:6px 0;border-bottom:1px solid rgba(255,255,255,.06)}"+
 ".cpPr .h{text-align:right}.cpPr b.x{text-align:center;color:#9FA89F;font-weight:600;min-width:36px}.cpPr.me{color:#F2C230;font-weight:700}.cpPr .w{font-weight:800}.cpPr .l{color:#9FA89F;text-decoration:line-through}"+
 ".cpSt{font-size:.75rem;letter-spacing:.08em;text-transform:uppercase;color:#9FA89F;margin:12px 0 2px}";document.head.appendChild(st)}}catch(e){}

let CP143="liga";
/* guarda cada fase: confrontos e quem passou */
{const _ka=koAdvance;koAdvance=function(K,me,myWin){const b0=K&&K.br?K.br.slice():null;const r=_ka.apply(this,arguments);
  try{if(b0&&b0.length>=2&&K.br){const ns=new Set(K.br.map(e=>e.n)),P=[];for(let i=0;i<b0.length;i+=2){const a=b0[i],b=b0[i+1];if(!b)continue;P.push([a.n,b.n,ns.has(a.n)?0:ns.has(b.n)?1:-1])}
    (K.rnd=K.rnd||[]).push({n:b0.length,p:P})}}catch(e){}return r}}

function cpList143(S){const T=S.season,car=S.car;if(!T||!T.ko||!car)return [];
  return Object.keys(T.ko).filter(k=>{const K=T.ko[k];if(k==="fifa"||!K||K.dummy||!KN[k])return false;const inBr=(K.br||[]).some(e=>e&&e.n===car.me),inG=K.grp&&K.grp.teams&&K.grp.teams.some(e=>e.n===car.me),past=(K.rnd||[]).some(r=>r.p.some(p=>p[0]===car.me||p[1]===car.me));
    return inBr||inG||past||K.won||(T.cal||[]).some(e=>e.type===k&&e.my)})}
const phN143=(k,n)=>n<=2?"Final":n<=4?"Semifinal":n<=8?"Quartas de final":n<=16?"Oitavas de final":"Fase de "+n;
function cpPairs143(L,me,res){return L.map(([a,b,w])=>`<div class="cpPr${a===me||b===me?" me":""}"><span class="h ${w===0?"w":w===1?"l":""}">${esc(nmShort(a))}</span><b class="x">${res&&res[a+"|"+b]||"x"}</b><span class="${w===1?"w":w===0?"l":""}">${esc(nmShort(b))}</span></div>`).join("")}
function cpH143(S,k){const T=S.season,car=S.car,K=T.ko[k],me=car.me,nm=KN[k][0];let h="";
  const mine=(T.cal||[]).filter(e=>e.type===k&&e.my),res={};mine.forEach(e=>{const [gf,ga,op]=e.my;res[me+"|"+op]=gf+" x "+ga;res[op+"|"+me]=ga+" x "+gf});
  let st="";try{st=koTxt(K)}catch(e){}
  h+=`<div class="card"><h3 style="margin:0 0 4px">${esc(nm)}</h3><p class="small muted" style="margin:0 0 6px">${esc(st)}${K.done&&K.champ?` · campeão: <b>${esc(K.champ)}</b>`:""}</p>`;
  if(K.grp&&K.grp.teams&&K.grp.tb&&typeof grpRank==="function"){const R=grpRank(K);
    h+=`<div class="cpSt">Seu grupo</div><table class="tab"><tr><th></th><th>Time</th><th>P</th><th>GP</th><th>GC</th><th>SG</th></tr>${R.map((e,i)=>{const x=K.grp.tb[e.n]||{pts:0,gf:0,ga:0};return `<tr class="${e.n===me?"me":""}"><td>${i+1}</td><td>${esc(nmShort(e.n))}</td><td><b>${x.pts}</b></td><td>${x.gf}</td><td>${x.ga}</td><td>${x.gf-x.ga>0?"+":""}${x.gf-x.ga}</td></tr>`}).join("")}</table><p class="small muted" style="margin:4px 0 0">Os dois primeiros passam pro mata-mata.</p>`}
  if(K.br&&K.br.length>=2&&!K.done){const P=[];for(let i=0;i<K.br.length;i+=2){const a=K.br[i],b=K.br[i+1];if(b)P.push([a.n,b.n,-1])}
    h+=`<div class="cpSt">${phN143(k,K.br.length)}</div>`+cpPairs143(P,me,null)}
  const R=(K.rnd||[]).slice().reverse();
  if(R.length)h+=`<details style="margin-top:10px"><summary class="small">Fases que já passaram (${R.length})</summary>${R.map(r=>`<div class="cpSt">${phN143(k,r.n)}</div>`+cpPairs143(r.p,me,res)).join("")}</details>`;
  if(!K.br&&!K.grp&&!R.length)h+=`<p class="small muted">A copa ainda não começou.</p>`;
  h+=`</div>`;
  if(mine.length)h+=`<div class="card"><h3 style="margin:0 0 6px">Seus jogos</h3>${mine.map(e=>{const [gf,ga,op,pn]=e.my;let lb="";try{lb=evLabel(e).split(", ").slice(1).join(", ")}catch(x){}return `<div class="sjL"><span><b style="font-size:.78rem">${esc(lb||"")}</b><small>${e.t?evDate(e):""}</small></span><span>${esc(nmShort(op))}</span><span class="rs ${gf>ga||pn>0?"v":gf<ga||pn<0?"d":""}">${gf} x ${ga}${pn?" (pên.)":""}</span></div>`}).join("")}</div>`;
  const C=car.cupS&&car.cupS.y===car.year&&car.cupS[k];
  if(C){const L=Object.values(C).filter(x=>x.g>0).sort((a,b)=>b.g-a.g||b.a-a.a).slice(0,8);if(L.length)h+=`<div class="card"><h3 style="margin:0 0 6px">Artilharia</h3>${L.map((x,i)=>`<div class="exP${x.c===me?" me":""}"><b>${i+1}</b><span><b>${esc(x.n)}</b><small>${esc(x.pos||"")} · ${esc(nmShort(x.c||""))}</small></span><i>${x.g}<small>gols</small></i></div>`).join("")}</div>`}
  return h}
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(!S||!S.car||!S.season||S.car.ol||htab!=="tab")return h;const L=cpList143(S);if(!L.length)return h;
  if(CP143!=="liga"&&!L.includes(CP143))CP143="liga";
  const lgN=typeof DIVN!=="undefined"&&DIVN[S.car.div]?DIVN[S.car.div]:"Liga";
  const chips=`<div class="cpK" role="tablist"><button class="chip" data-act="cpSel" data-v="liga" aria-pressed="${CP143==="liga"}">${esc(lgN)}</button>${L.map(k=>`<button class="chip" data-act="cpSel" data-v="${k}" aria-pressed="${CP143===k}">${esc(KN[k][0])}</button>`).join("")}</div>`;
  const a=h.indexOf('<div class="nvSub"');if(a<0)return h;const z=h.indexOf("</div>",a)+6;
  if(CP143==="liga")return h.slice(0,z)+chips+h.slice(z);
  const d=h.indexOf('<div class="dock',z);const tail=d>=0?h.slice(d):"";
  const nav=h.lastIndexOf('<nav class="nvNav"');const end=d>=0?d:(nav>z?nav:h.length);
  return h.slice(0,z)+chips+cpH143(S,CP143)+h.slice(end)}catch(e){logE(e)}return h}}
{const _ca=clubAct;clubAct=function(a,v,b){if(a==="cpSel"){CP143=v;render();try{window.scrollTo(0,0)}catch(e){}return true}return _ca.apply(this,arguments)}}
