/* sketch 118 (07/dez): coletiva com respostas que respondem a pergunta.
   Cada resposta = abertura (por tom) + miolo (escrito pra cada pergunta) + fecho opcional (sabe o que aconteceu no jogo).
   O efeito continua vindo do tom, do alvo e do fecho (conferido com os fatos), como antes. As últimas 40 falas usadas não voltam. */
try{if(typeof document!=="undefined"){const st=document.createElement("style");st.textContent=
 ".prCs{display:flex;flex-direction:column;gap:8px;margin:6px 0 10px}.prC{position:relative;display:block;text-align:left;padding:10px 40px 10px 12px;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);cursor:pointer}"+
 ".prC[aria-pressed=true]{border-color:#2EE6C4;background:rgba(46,230,196,.12)}.prC small{display:block;color:#2EE6C4;font-weight:800;letter-spacing:.06em;text-transform:uppercase;font-size:.68rem;margin-bottom:3px}"+
 ".prC span{font-size:.92rem;line-height:1.35}.prC .prO{position:absolute;right:6px;top:6px;width:30px;height:30px;border-radius:50%;border:1px solid rgba(255,255,255,.18);background:rgba(0,0,0,.2);color:#E9E4D4;font-size:1rem;line-height:28px;text-align:center;cursor:pointer}"+
 ".prFx{display:flex!important;flex-direction:column;gap:6px;margin:2px 0 8px}.prFx .chip{white-space:normal;text-align:left;font-size:.86rem;width:100%;padding:8px 12px}.prSay{margin:6px 0 10px;font-size:.92rem}";document.head.appendChild(st)}}catch(e){}

const PRT18=["prot","val","cob","prov","prom","desc"],PRMEM18=40;
const POLC18=t=>/pênalti/.test(t||"")?"o pênalti que não foi marcado":/anulou/.test(t||"")?"o gol anulado":/falta/.test(t||"")?"aquela falta inventada":"o lance polêmico";
function prSaid18(S){const o=prCred(S);return o.prSaid=o.prSaid||[]}
/* lista de miolos do tom pra pergunta (ou réplica) atual */
function prPool18(P,t){const i=PRT18.indexOf(t);let src=null;
  if(P.fk&&typeof PRF18!=="undefined")src=PRF18[P.fk];
  else if(typeof PRM18!=="undefined"&&PRM18[P.k]&&PRM18[P.k][P.j])src=PRM18[P.k][P.j][P.vi!=null?P.vi:0];
  if(!src)return null;const L=(src.split("~")[i]||"").split("|").filter(Boolean);return L.length?L:null}
function prFill18(P,s){const j=P.jj||{},c=P.cx||{};return s.replace(/\{op\}/g,j.op||"adversário").replace(/\{pl\}/g,j.pl||"").replace(/\{n\}/g,j.n||"").replace(/\{ga\}/g,j.ga!=null?j.ga:"")
  .replace(/\{p\}/g,j.pn?(String(j.pn).split(" ").slice(-1)[0]):"garoto").replace(/\{lb\}/g,(j.lb||"").toLowerCase()).replace(/\{g\}/g,j.g!=null?j.g:"").replace(/\{pos\}/g,j.pos!=null?j.pos:"").replace(/\{age\}/g,j.age!=null?j.age:"").replace(/\{polc\}/g,c.polc||"o lance").replace(/\{pol\}/g,j.pol||"o lance")}
/* sorteia a fala de um tom, sem repetir as últimas usadas nem a que está na tela */
function prRoll18(S,P,t){const L=prPool18(P,t);if(!L)return null;const U=prSaid18(S),cur=(P.o18||{})[t];
  let c=L.map((x,i)=>i).filter(i=>!U.includes(L[i])&&!(cur&&cur.mi===i));if(!c.length)c=L.map((x,i)=>i).filter(i=>!(cur&&cur.mi===i&&L.length>1));
  const mi=c[Math.floor(Math.random()*c.length)],mt=(L[mi]||"").replace(/^@\w+\s+/,""),low=mt.toLowerCase();
  const A=(typeof PRAB18!=="undefined"&&PRAB18[t])||[];let ab=-1;
  if(A.length&&!/^Quando\b/.test(mt)&&Math.random()<0.55){const ca=A.map((x,i)=>i).filter(i=>!(cur&&cur.ab===i)&&!A[i].toLowerCase().split(/[^a-zà-ú]+/).some(w=>w.length>5&&low.includes(w)));if(ca.length)ab=ca[Math.floor(Math.random()*ca.length)]}
  return {mi,ab}}
function prRaw18(P,t){const o=(P.o18||{})[t],L=prPool18(P,t);if(!o||!L)return null;const m=L[o.mi]||L[0],tag=(m.match(/^@(\w+)\s+/)||[])[1]||null;return {tag,m:m.replace(/^@\w+\s+/,""),ab:o.ab>=0?PRAB18[t][o.ab]:""}}
/* texto do fecho escolhido conforme o jogo */
const prCxOk18=(c,cx)=>c==="*"||c.split("").every(ch=>!!cx[ch]);
function prFxPick18(P,r){const L=(typeof PRFX18!=="undefined"&&PRFX18[r])||null;if(!L)return null;P.fx18=P.fx18||{};if(P.fx18[r]!=null&&L[P.fx18[r]])return L[P.fx18[r]][1];
  const cx=P.cx||{},sp=L.map((x,i)=>i).filter(i=>L[i][0]!=="*"&&prCxOk18(L[i][0],cx)),gn=L.map((x,i)=>i).filter(i=>L[i][0]==="*");
  const pool=sp.length&&(Math.random()<0.75||!gn.length)?sp:gn.length?gn:L.map((x,i)=>i);P.fx18[r]=pool[Math.floor(Math.random()*pool.length)];return L[P.fx18[r]][1]}
function prBody18(P,t){const R0=prRaw18(P,t);if(!R0)return null;let m=prFill18(P,R0.m);const ab=R0.ab;
  if(ab)m=/,$/.test(ab)?ab+" "+m.charAt(0).toLowerCase()+m.slice(1):ab+" "+m;return m}
function prSay18(S,P){if(!P.t)return "";P.o18=P.o18||{};if(!P.o18[P.t]){const o=prRoll18(S,P,P.t);if(!o)return null;P.o18[P.t]=o}
  let t=prBody18(P,P.t);if(t==null)return null;
  if(P.r&&prRsOk(P,P.r)){const f=prFxPick18(P,P.r);if(f){const ff=prFill18(P,f);t=/[?!]$/.test(t)?t+" "+ff.charAt(0).toUpperCase()+ff.slice(1)+".":t.replace(/\.$/,"")+", "+ff+"."}}
  return t}
/* alvo vem da própria fala */
function prTag18(S,P){if(!PRTN[P.t])return;const R0=prRaw18(P,P.t),g=R0&&R0.tag;
  if(g==="jog"&&P.jj&&P.jj.pid!=null){P.a="jog";P.pid=P.jj.pid}else if(g&&PRAL[g]){P.a=g;P.pid=null}else{P.a="grupo";P.pid=null}}
/* liga no motor: prSay usa as falas novas quando existem */
{const _ps=prSay;prSay=function(S,P){try{const t=prSay18(S,P);if(t!=null)return t}catch(e){logE(e)}return _ps(S,P)}}
/* fecho novo: "o resultado foi nosso", conferido com o placar */
PRR.venc={p:[0,1],x:["e o resultado veio","e o que importa é que ganhamos","e a vitória ficou aqui","e os três pontos são nossos","e o resultado foi nosso"],t:F=>F.win,ok:{g:0.1,cr:1},no:{cr:-8},why:F=>"o placar foi "+F.gf+" a "+F.ga};
["pol","gol_f","seq_v","big_pos_w"].forEach(k=>{if(PRRT[k]&&!PRRT[k].includes("venc"))PRRT[k].unshift("venc")});
/* só sorteia perguntas que já têm respostas escritas (as outras ficam guardadas pra próximas levas) */
{const _pq=prPickQ;prPickQ=function(S,k){const W=typeof PRM18!=="undefined"&&PRM18[k];if(!W)return _pq.apply(this,arguments);
  const o=prCred(S),U=o.prUsed=o.prUsed||[],c=[];for(let j=0;j<3;j++)for(let v=0;v<(W[j]||[]).length;v++){if(!W[j][v]||!PRQ[k][j]||!PRQ[k][j][v])continue;const id=k+":"+j+":"+v;if(!U.includes(id))c.push([j,v,id])}
  if(!c.length)for(let j=0;j<3;j++)for(let v=0;v<(W[j]||[]).length;v++)if(W[j][v]&&PRQ[k][j]&&PRQ[k][j][v])c.push([j,v,k+":"+j+":"+v]);
  if(!c.length)return _pq.apply(this,arguments);const x=pick(c);U.unshift(x[2]);o.prUsed=U.slice(0,typeof PRMEMX!=="undefined"?PRMEMX:40);return x}}
/* pergunta: guarda qual das 3 variações saiu e o contexto do jogo */
{const _pm=prMake;prMake=function(S,M,pre){const P=_pm.apply(this,arguments);if(!P)return P;
  try{const id=String((prCred(S).prUsed||[])[0]||"").split(":");P.vi=id[0]===P.k&&+id[1]===P.j?+id[2]:0;
    const st=M.stats||{},w=!pre&&M.gf>M.ga,l=!pre&&M.gf<M.ga;P.cx=pre?{}:{w,l,d:!w&&!l,p:!!M.pol,r:(st.rU||0)>0,polc:M.pol?POLC18(M.pol.t):""};
    if(P.jj&&P.jj.ga==null)P.jj.ga=M.ga;if(M.pol&&P.jj)P.jj.pol=M.pol.t;
    const sh=PRT18.slice().sort(()=>Math.random()-0.5);P.c18=sh.slice(0,4);P.o18={}}catch(e){logE(e)}return P}}
/* depois de responder: guarda a fala usada; se o jornalista replicar, a réplica tem falas próprias */
{const _pg=prGo;prGo=function(S,M,P){let used=null;try{const R0=P.t&&prRaw18(P,P.t);if(R0)used=prPool18(P,P.t)[(P.o18[P.t]||{}).mi]}catch(e){}
  const r=_pg.apply(this,arguments);
  try{if(used){const U=prSaid18(S);U.unshift(used);prCred(S).prSaid=U.slice(0,PRMEM18)}
    if(!P.done&&P.fu===1&&!P.fk){const q=P.q||"";P.fk=/promet|Promessa|promessas/i.test(q)?"prom":/Fugiu|Sem comentários\?|Silêncio/.test(q)?"desc":"men";
      P.o18={};P.fx18={};P.c18=PRT18.slice().sort(()=>Math.random()-0.5).slice(0,4)}}catch(e){logE(e)}
  return r}}

/* tela da coletiva */
function prCard(P,pre){const J=PRJ[P.j],w=pre?1:0,o=prCred(S);P.o18=P.o18||{};if(!P.c18)P.c18=PRT18.slice(0,4);
  const ok=P.c18.every(t=>prPool18(P,t));
  if(!P.done&&ok)P.c18.forEach(t=>{if(!P.o18[t]){const x=prRoll18(S,P,t);if(x)P.o18[t]=x}});
  const card=t=>{const b=prBody18(P,t)||"";return `<div class="prC" data-act="prT" data-v="${t}" data-w="${w}" aria-pressed="${P.t===t}"><small>${PRT[t]}</small><span>${esc(b)}</span><b class="prO" data-act="prO" data-v="${t}" data-w="${w}" title="Outra frase">↻</b></div>`};
  const fx=P.t&&P.rs.length?P.rs.filter(r=>prRsOk(P,r)).map(r=>{const f=prFxPick18(P,r);return f?`<button class="chip" data-act="prR" data-v="${r}" data-w="${w}" aria-pressed="${P.r===r}">${esc(prFill18(P,f))}</button>`:""}).join(""):"";
  return `<div class="card pr${P.done?"":" main"}"><h3>${pre?"Coletiva antes do jogo":"Coletiva"}</h3><p class="small muted" style="margin:-4px 0 6px">${esc(J[0])}, ${esc(J[1])} · sua credibilidade: ${Math.round(o.cred)}</p>
 ${P.res?`<p class="small planst" style="margin:0 0 8px">${esc(P.res)}</p>`:""}
 ${P.cap&&!P.fu?`<p class="small" style="margin:0 0 6px"><i class="armT">C</i> ${esc(P.cap.txt)}</p>`:""}
 ${P.done?"":`<p style="margin:0 0 6px"><b>"${esc(P.q)}"</b></p>
 ${ok?`<div class="prCs">${P.c18.map(card).join("")}</div><div class="row" style="margin:-2px 0 8px"><button class="chip" data-act="prN18" data-w="${w}">Outras respostas</button></div>`:
   `<div class="lb">Tom</div><div class="row prw">${Object.keys(PRT).map(k=>`<button class="chip" data-act="prT" data-v="${k}" data-w="${w}" aria-pressed="${P.t===k}">${PRT[k]}</button>`).join("")}</div>`}
 ${fx?`<div class="lb">E fechar com... (opcional)</div><div class="row prFx">${fx}</div>`:""}
 ${P.t&&P.r?`<p class="prSay"><i>"${esc(prSay(S,P))}"</i></p>`:P.t?"":`<p class="small muted" style="margin:4px 0 8px">Escolha uma resposta. O tom decide o efeito, e o que você afirmar no fecho é conferido com o jogo.</p>`}
 <div class="row"><button class="btn" data-act="prGo" data-w="${w}" ${P.t?"":"disabled"}>Responder</button><button class="chip" data-act="prX" data-w="${w}">Sem comentários</button></div>`}</div>`}
{const _ca=clubAct;clubAct=function(a,v,b){
  if(["prT","prO","prN18","prR"].includes(a)&&typeof M!=="undefined"&&M){const P=b&&b.dataset.w==="1"?M.prPre:M.pr;if(!P||P.done)return true;
    if(a==="prO"){const x=prRoll18(S,P,v);if(x){P.o18[v]=x}if(P.t===v)prTag18(S,P);render();return true}
    if(a==="prN18"){const rest=PRT18.filter(t=>!P.c18.includes(t)).sort(()=>Math.random()-0.5),keep=P.c18.filter(t=>t===P.t);
      P.c18=keep.concat(rest,PRT18.filter(t=>t!==P.t&&!rest.includes(t)).sort(()=>Math.random()-0.5)).slice(0,4);P.c18.forEach(t=>{if(t!==P.t){const x=prRoll18(S,P,t);if(x)P.o18[t]=x}});render();return true}
    if(a==="prT"){const r=_ca.apply(this,arguments);prTag18(S,P);render();return r}}
  return _ca.apply(this,arguments)}}
