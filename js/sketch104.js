/* sketch 104 (06/dez): telas da aba Clube e treino.
   1) Finanças por área: verde o que entra, vermelho o que sai, na última rodada e na temporada.
   2) Os "+" viraram blocos com seta (CSS).
   3) Complexo do clube com a fase de cada prédio e quanto falta pra próxima.
   4) Camisa da temporada grande, com escudo e patrocínio.
   5) Treino por setor, opcional: o geral continua valendo no jogo; por setor escolhe o que cada setor treina pra evoluir. */

/* ---------- 1. finanças ---------- */
{const _su=stUp;stUp=function(S,k){const car=S.car,c=stCost(car,k),fu=car.freeUp>0,c0=car.cash;const r=_su.apply(this,arguments);try{if(!r&&!fu&&c!=null&&car.cash<c0){car.fin=car.fin||{};car.fin.obra=(car.fin.obra||0)+(c0-car.cash)}}catch(e){logE(e)}return r}}
const FINI=[["tv","TV"],["sp","Patrocínio"],["bi","Bilheteria"],["so","Sócios"],["mk","Loja e marketing"],["cp","Prêmios de copa"]];
const FINO=[["o","Salários"],["cu","Manutenção da estrutura"],["obra","Obras na estrutura"]];
function finCardH(car){const F=car.fin||{},L=car.lastFin||{},fm=v=>money(Math.abs(v||0));
  let ti=0,to=0,ri=0,ro=0;
  const inR=FINI.map(([k,n])=>{const a=F[k]||0,r=L[k]||0;ti+=a;ri+=r;return a||r?[n,r,a]:null}).filter(Boolean);
  const outR=FINO.map(([k,n])=>{const a=F[k]||0,r=L[k]||0;to+=a;ro+=r;return a||r?[n,r,a]:null}).filter(Boolean);
  const mx=Math.max(1e-9,...inR.map(x=>x[2]),...outR.map(x=>x[2]));
  /* o que sobra entre o caixa do começo do ano e o de agora, sem as linhas acima, é mercado (compra e venda) e o resto */
  const net=(car.cash0!=null)?car.cash-car.cash0-(ti-to):0,mkt=Math.abs(net)>0.005?net:0;
  const row=(n,r,a,neg)=>`<div class="fnR"><span>${n}<i class="fnB"><i style="width:${Math.max(3,Math.round(a/mx*100))}%"></i></i></span><b class="fnV">${r?(neg?"−":"+")+fm(r):"·"}</b><b class="fnV">${(neg?"−":"+")+fm(a)}</b></div>`;
  const res=ti-to+mkt,rr=ri-ro;
  return `<div class="card fnC"><h3>Finanças do clube</h3>
  <div class="fnH"><span></span><small>Última rodada</small><small>Na temporada</small></div>
  <div class="fnG in"><div class="fnT">Entra</div>${inR.map(x=>row(x[0],x[1],x[2],false)).join("")||`<p class="small muted">Nada ainda.</p>`}<div class="fnR fnS"><span>Total que entra</span><b class="fnV">+${fm(ri)}</b><b class="fnV">+${fm(ti)}</b></div></div>
  <div class="fnG out"><div class="fnT">Sai</div>${outR.map(x=>row(x[0],x[1],x[2],true)).join("")||`<p class="small muted">Nada ainda.</p>`}<div class="fnR fnS"><span>Total que sai</span><b class="fnV">−${fm(ro)}</b><b class="fnV">−${fm(to)}</b></div></div>
  ${mkt?`<div class="fnG ${mkt>0?"in":"out"}"><div class="fnR"><span>Mercado: compras e vendas</span><b class="fnV">·</b><b class="fnV">${mkt>0?"+":"−"}${fm(mkt)}</b></div></div>`:""}
  <div class="fnRes ${res<0?"neg":"pos"}"><span>Resultado</span><b class="${rr<0?"rN":"rP"}">${rr<0?"−":"+"}${fm(rr)}</b><b class="${res<0?"rN":"rP"}">${res<0?"−":"+"}${fm(res)}</b></div>
  <p class="small muted" style="margin:8px 0 0">Caixa agora: <b>${car.cash<0?"−":""}${fm(car.cash)}</b>. Folha de ${fm(payroll(S))} por ano com ${squad(S).length} jogadores. A cota de TV sobe 5% a cada ano.</p></div>`}

/* ---------- 3. complexo ---------- */
function cpxLegH(car){return `<div class="cpG">${CPX.map(([k,nm,ks])=>{const l=cpxLv(car,ks),ph=cpxPh(l),nx=ph<5?ph*3+1:null,pct=ph>=5?100:Math.round(((l-(ph-1)*3-1)+1)/3*100);
  return `<div class="cpI"><img src="img/cpx/${k}-${ph}.webp" alt=""><div><b>${nm}</b><small>Fase ${ph} de 5 · ${ks.map(x=>STN[x]).join(", ")}</small><i class="fnB"><i style="width:${Math.min(100,pct)}%"></i></i><small class="muted">${nx?"Próxima fase com média "+nx+" nessas áreas":"Fase máxima"}</small></div></div>`}).join("")}</div>`}

/* ---------- 4. camisa grande ---------- */
let SHB=0;
function kitBigSvg(c,spon){const a=c[0],b=c[1]||c[0],p=c[2]||0,id="kb"+(SHB++);
  const body="M70 18 C78 30 92 34 100 34 C108 34 122 30 130 18 L168 34 L196 78 L166 96 L156 86 L156 210 C130 216 70 216 44 210 L44 86 L34 96 L4 78 L32 34 Z";
  const pat=p===1?[60,80,100,120,140].map(x=>`<rect x="${x-5}" y="0" width="10" height="230" fill="${b}"/>`).join(""):p===2?`<path d="M20 20 L190 220" stroke="${b}" stroke-width="34"/>`:p===3?`<rect x="100" y="0" width="110" height="230" fill="${b}"/>`:p===4?[96,128,160,192].map(y=>`<rect x="0" y="${y-8}" width="210" height="16" fill="${b}"/>`).join(""):"";
  const sl=p===3?a:b,ink=colDist(a,"#16181A")<160?"#E9EEF3":"#16181A";
  return `<svg viewBox="0 0 200 222" class="kitBig" aria-hidden="true"><defs><clipPath id="${id}c"><path d="${body}"/></clipPath>
  <linearGradient id="${id}l" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".22" stop-color="#000" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".12"/><stop offset=".78" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
  <linearGradient id="${id}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient>
  <pattern id="${id}t" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 4 L4 0" stroke="#000" stroke-opacity=".06" stroke-width="1"/></pattern></defs>
  <g clip-path="url(#${id}c)"><rect width="210" height="230" fill="${a}"/>${pat}
   <path d="M4 78 L32 34 L44 86 L34 96 Z M196 78 L168 34 L156 86 L166 96 Z" fill="${sl}"/><path d="M4 78 L34 96 L30 102 L0 84 Z M196 78 L166 96 L170 102 L200 84 Z" fill="${b===a?ink:b}" opacity=".9"/>
   <path d="M60 60 C70 120 64 170 70 214 M140 60 C130 120 136 170 130 214" stroke="#000" stroke-opacity=".08" stroke-width="6" fill="none"/>
   <rect width="210" height="230" fill="url(#${id}t)"/><rect width="210" height="230" fill="url(#${id}l)"/><rect width="210" height="230" fill="url(#${id}v)"/></g>
  <path d="M70 18 C78 30 92 34 100 34 C108 34 122 30 130 18 C122 40 110 46 100 46 C90 46 78 40 70 18 Z" fill="${b===a?ink:b}"/>
  <path d="${body}" fill="none" stroke="#090C10" stroke-width="3" stroke-linejoin="round"/>
  ${spon?`<text x="100" y="146" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="900" font-stretch="70%" font-size="${spon.length>11?13:16}" fill="${ink}" opacity=".92" letter-spacing=".5">${esc(spon.toUpperCase())}</text>`:""}</svg>`}
function kitHeroH(car){const c=kitOf(car);let crest="";try{crest=escH(car.me,30,"kitCr")}catch(e){}
  return `<div class="kitHero"><div class="kitHw">${kitBigSvg(c,car.spon&&String(car.spon.n).replace(/\s*\(.*\)\s*/,""))}${crest?`<span class="kitHc">${crest}</span>`:""}</div><div class="kitHt"><small>Camisa oficial</small><b>${esc(car.me)}</b><span class="muted small">${KITP[c[2]]||""}${car.spon?" · patrocínio "+esc(String(car.spon.n).replace(/\s*\(.*\)\s*/,"")):""}</span></div></div>`}

/* ---------- 5. treino por setor ---------- */
const TRSG=[["g","Goleiros",["GOL"],[["def","Defesas",["GOL"]],["pas","Saída de bola",["PAS"]],["des","Descanso",[]]]],
 ["d","Defesa",["ZAG","LAT"],[["mar","Marcação",["MAR"]],["aer","Jogo aéreo",["AER"]],["apo","Apoio",["PAS","VEL"]],["des","Descanso",[]]]],
 ["m","Meio",["VOL","MEI"],[["pas","Passe",["PAS"]],["mar","Marcação",["MAR"]],["che","Chegada",["FIN"]],["des","Descanso",[]]]],
 ["a","Ataque",["PON","ATA"],[["fin","Finalização",["FIN"]],["vel","Velocidade",["VEL"]],["pre","Pressão",["MAR","FIS"]],["des","Descanso",[]]]]];
const trsOf=car=>car.trs=car.trs||{on:false,g:"def",d:"mar",m:"pas",a:"fin"};
{const _tg=trainGrow;trainGrow=function(S){const car=S.car;if(!car||!car.trs||!car.trs.on)return _tg.apply(this,arguments);
  try{const T=trsOf(car);squad(S).forEach(p=>{const g=TRSG.find(x=>x[2].includes(p.pos[0]));if(!g)return;const f=g[3].find(x=>x[0]===T[g[0]])||g[3][0];
    if(!f[2].length){if(p.sta!=null)p.sta=Math.min(100,p.sta+6);return}
    if(p.nota==null||Math.random()>=0.05)return;const k=pick(f[2]);if(p.a&&p.a[k]!=null&&p.a[k]<99){p.a[k]++;p.ovr=rd(ovrAt(p,p.pos[0]));p.trg=(p.trg||0)+1}})}catch(e){logE(e)}}}
function trsH(car){const T=trsOf(car);
  return `<div class="trsW"><div class="row" style="gap:6px;margin-top:10px"><button class="chip" data-act="trsOn" data-v="0" aria-pressed="${!T.on}">Só o geral</button><button class="chip" data-act="trsOn" data-v="1" aria-pressed="${!!T.on}">Também por setor</button></div>
  ${T.on?`<p class="small muted" style="margin:8px 0 6px">O foco geral vale no jogo. Por setor, cada grupo treina o que você escolher pra evoluir ao longo da temporada. Descanso recupera o fôlego do setor.</p>${TRSG.map(([k,n,pos,ops])=>`<div class="trsR"><b>${n}</b><div class="row">${ops.map(o=>`<button class="chip" data-act="trsSet" data-k="${k}" data-v="${o[0]}" aria-pressed="${T[k]===o[0]}">${o[1]}</button>`).join("")}</div></div>`).join("")}`:`<p class="small muted" style="margin:8px 0 0">Pra quem quer ser minucioso: dá pra separar o treino de goleiros, defesa, meio e ataque.</p>`}</div>`}
{const _th=trainH;trainH=function(){let h=_th.apply(this,arguments);try{if(S&&S.car){const k=h.lastIndexOf("</div>");h=h.slice(0,k)+trsH(S.car)+h.slice(k)}}catch(e){logE(e)}return h}}
{const _c=clubAct;clubAct=function(a,v,b){
  if(a==="trsOn"&&S&&S.car){trsOf(S.car).on=v==="1";save();render();return true}
  if(a==="trsSet"&&S&&S.car){const k=b&&b.dataset?b.dataset.k:null;if(k){trsOf(S.car)[k]=v;save();render()}return true}
  return _c.apply(this,arguments)}}

/* ---------- montagem da aba Clube ---------- */
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(S&&S.car&&htab==="car"){const car=S.car;
  /* tira o "Dinheiro em detalhe" e põe o card de finanças logo depois do primeiro card */
  h=h.replace(/<details class="fold"><summary><b>Dinheiro em detalhe<\/b>[\s\S]*?<\/details>/,"");
  const w=h.indexOf('<div class="card"><h3>Seu bolso</h3>');const fc=finCardH(car);
  if(w>=0)h=h.slice(0,w)+fc+h.slice(w);
  /* complexo: legenda vira lista de prédios com a fase */
  h=h.replace(/<div class="cpL">[\s\S]*?<\/div><p class="small muted" style="margin:6px 0 0">Cada prédio muda de cara[^<]*<\/p>/,cpxLegH(car)+'<p class="small muted" style="margin:8px 0 0">Cada prédio muda de cara a cada 3 níveis das áreas dele. As obras aparecem quando você compra uma melhoria na Estrutura, logo abaixo.</p>');
  /* camisa grande no topo do card da camisa */
  h=h.replace(/<div class="card kitC"><div class="kitR">[\s\S]*?<\/div><\/div><\/div>/,m=>`<div class="card kitC"><h3>Camisa da temporada</h3>${kitHeroH(car)}<p class="small muted" style="margin:8px 0 0">Camisa nova só na virada do ano, antes do primeiro jogo.</p></div>`);
  if(!/kitHero/.test(h))h=h.replace(/(<div class="card kitC main"[^>]*>[\s\S]*?<\/h3>)/,m=>m+kitHeroH(car));
 }}catch(e){logE(e)}return h}}
