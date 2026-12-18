/* sketch 139 (08/dez): informação de campeonato sem poluir (Marcel: "quem joga manager quer saber").
   1) Cada rodada passa a guardar os resultados (ev.res) e o seu jogo (ev.my).
   2) Tabela: toque num time pra abrir a ficha dele (posição, últimos 5, próximo jogo, destaques).
      Embaixo da tabela, "Rodada": resultados da última rodada e jogos da próxima.
   3) Calendário: lista "Seus jogos" com rodada, data, adversário, casa ou fora e o placar de quem já jogou. */
try{if(typeof document!=="undefined"&&document.createElement&&document.head){const st=document.createElement("style");st.textContent=
 "table.tab tr[data-act]{cursor:pointer}table.tab tr.tSel td{background:rgba(46,230,196,.12)}"+
 ".tmC{margin-top:10px;padding:10px 12px;border-radius:12px;border:1.5px solid rgba(46,230,196,.5)}.tmC h4{margin:0;display:flex;align-items:center;gap:8px;font-size:1.05rem}"+
 ".tmF{display:inline-flex;gap:3px;vertical-align:middle}.tmF i{width:16px;height:16px;border-radius:4px;font:800 10px/16px 'Space Grotesk',sans-serif;font-style:normal;text-align:center;color:#181E26}"+
 ".tmF .v{background:#46B37A}.tmF .e{background:#C9C2A8}.tmF .d{background:#E2786B}"+
 ".rdL{display:grid;grid-template-columns:1fr auto 1fr;gap:4px 8px;align-items:center;font-size:.86rem;padding:5px 0;border-bottom:1px solid rgba(255,255,255,.06)}"+
 ".rdL .h{text-align:right}.rdL b{text-align:center;min-width:44px;font-variant-numeric:tabular-nums}.rdL.me{color:#2EE6C4;font-weight:700}"+
 ".sjL{display:grid;grid-template-columns:58px 1fr auto;gap:2px 10px;align-items:center;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.06);font-size:.88rem}"+
 ".sjL small{display:block;font-weight:400;color:#8E9AA7;font-size:.72rem}.sjL .cf{font-size:.7rem;font-weight:800;padding:2px 6px;border-radius:6px;background:rgba(255,255,255,.08)}"+
 ".sjL .cf.c{background:rgba(70,179,122,.25)}.sjL .rs{font-weight:800;min-width:54px;text-align:right}.sjL .rs.v{color:#46B37A}.sjL .rs.d{color:#E2786B}.sjL.nx{background:rgba(46,230,196,.08);border-radius:8px;padding:7px 6px}";document.head.appendChild(st)}}catch(e){}

/* ---------- 1. guardar resultados por rodada ---------- */
let RES139=null;
{const _ar=addRes;addRes=function(a,b,ga,gb){if(RES139)RES139.push([a.name,ga,gb,b.name]);return _ar.apply(this,arguments)}}
{const _sa=seasonApply;seasonApply=function(T,S,M){const ev=T&&T.cal&&T.cal[T.step];RES139=ev&&ev.type==="liga"?[]:null;
  try{return _sa.apply(this,arguments)}finally{try{if(ev){if(RES139)ev.res=RES139;if(M&&M.opp)ev.my=[M.gf,M.ga,M.opp.name,M.pens?(M.win?1:-1):0]}}catch(e){}RES139=null}}}

/* ---------- 2. tabela: ficha do time e rodada ---------- */
let TSEL139=null,RDV139="last";
const fmH139=fm=>`<span class="tmF">${(fm||[]).map(v=>`<i class="${v>0?"v":v<0?"d":"e"}">${v>0?"V":v<0?"D":"E"}</i>`).join("")||'<small class="muted">sem jogos</small>'}</span>`;
function nextOf139(T,name){const i=T.tab.findIndex(r=>r.name===name);if(i<0)return null;for(let s=T.step;s<T.cal.length;s++){const e=T.cal[s];if(e.type!=="liga")continue;const pr=e.pairs.find(p=>p.includes(i));if(pr){const o=T.tab[pr[0]===i?pr[1]:pr[0]];return {e,o,home:pr[0]===i}}}return null}
function tmCardH(S,name){const T=S.season,st=standing(T),pos=st.findIndex(r=>r.name===name)+1,r=st[pos-1];if(!r)return "";
  const nx=nextOf139(T,name),me=r.me,ro=r.team&&r.team.roster&&r.team.roster.slots?r.team.roster.slots.filter(Boolean).slice().sort((a,b)=>b.ovr-a.ovr).slice(0,3):[];
  const coach=!me&&typeof rvCoach==="function"?(()=>{try{return rvCoach(S.car,{n:name})}catch(e){return ""}})():"";
  return `<div class="tmC"><h4>${escH(name,26)} ${esc(name)}</h4>
   <p class="small" style="margin:6px 0 0"><b>${pos}º</b>, ${r.pts} pontos em ${r.w+r.d+r.l} jogos · ${r.gf} gols feitos, ${r.ga} sofridos</p>
   <p class="small" style="margin:6px 0 0">Últimos jogos: ${fmH139(r.fm)}</p>
   ${nx?`<p class="small" style="margin:6px 0 0">Próximo: rodada ${nx.e.r+1}, ${nx.home?"em casa":"fora"}, contra ${esc(nmShort(nx.o.name))}${nx.o.me?" (você)":""}${nx.e.t?", "+evDate(nx.e):""}</p>`:""}
   ${ro.length&&!me?`<p class="small" style="margin:6px 0 0">Destaques: ${ro.map(p=>esc(p.name)+" ("+p.pos[0]+" "+p.ovr+")").join(", ")}</p>`:""}
   ${coach?`<p class="small muted" style="margin:6px 0 0">Técnico: ${esc(coach)}</p>`:""}</div>`}
function lastLg139(T){for(let s=T.step-1;s>=0;s--){const e=T.cal[s];if(e&&e.type==="liga")return e}return null}
function nextLg139(T){for(let s=T.step;s<T.cal.length;s++){const e=T.cal[s];if(e&&e.type==="liga")return e}return null}
function rodH139(S){const T=S.season;if(!T||!T.tab)return "";const L=lastLg139(T),N=nextLg139(T),me=T.tab[0]&&T.tab[0].name;
  const v=RDV139==="next"||!L||!L.res?"next":"last";
  const tabs=`<div class="row" style="gap:6px;margin:0 0 6px">${L&&L.res?`<button class="chip" data-act="rdV" data-v="last" aria-pressed="${v==="last"}">Rodada ${L.r+1} · resultados</button>`:""}${N?`<button class="chip" data-act="rdV" data-v="next" aria-pressed="${v==="next"}">Rodada ${N.r+1} · jogos</button>`:""}</div>`;
  let rows="";
  if(v==="last"&&L&&L.res)rows=L.res.map(x=>`<div class="rdL${x[0]===me||x[3]===me?" me":""}"><span class="h">${esc(nmShort(x[0]))}</span><b>${x[1]} x ${x[2]}</b><span>${esc(nmShort(x[3]))}</span></div>`).join("");
  else if(N)rows=N.pairs.map(([i,j])=>{const a=T.tab[i],b=T.tab[j];return `<div class="rdL${i===0||j===0?" me":""}"><span class="h">${esc(nmShort(a.name))}</span><b>x</b><span>${esc(nmShort(b.name))}</span></div>`}).join("")+(N.t?`<p class="small muted" style="margin:6px 0 0">${evDate(N)}. O primeiro de cada jogo é o mandante.</p>`:"");
  if(!rows)return "";return `<div class="card"><h3 style="margin:0 0 8px">Rodada</h3>${tabs}${rows}</div>`}
{const _th=tabH;tabH=function(st){let h=_th.apply(this,arguments);try{if(!S||!S.season||!S.car)return h;let k=0;
  h=h.replace(/<tr class="([^"]*)"><td><span class="pos">/g,(m,c)=>{const r=st[k++];if(!r)return m;return `<tr class="${c}${TSEL139===r.name?" tSel":""}" data-act="tmSel" data-v="${esc(r.name)}"><td><span class="pos">`});
  if(TSEL139&&st.some(r=>r.name===TSEL139))h+=tmCardH(S,TSEL139);else if(st.length)h+=`<p class="small muted" style="margin:8px 0 0">Toque num time pra ver a ficha dele.</p>`}catch(e){logE(e)}return h}}
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(!S||!S.car||!S.season||S.car.ol||htab!=="tab")return h;const c=rodH139(S);if(!c)return h;
  const k=h.indexOf('<div class="card"><h3>Artilharia')>=0?h.indexOf('<div class="card"><h3>Artilharia'):h.search(/<div class="card">\s*<h3[^>]*>Artilharia/i);
  if(k>=0)h=h.slice(0,k)+c+h.slice(k);else{const d=h.indexOf('<div class="dock');h=d>=0?h.slice(0,d)+c+h.slice(d):h+c}}catch(e){logE(e)}return h}}

/* ---------- 3. calendário: seus jogos ---------- */
function sjIn139(S,T,e,s){if(e.my)return true;if(s<T.step)return false;if(e.type==="liga")return true;
  const K=T.ko&&T.ko[e.type];if(K){if(K.alive===false||K.done)return false;if(K.br&&!K.br.some(x=>x&&x.n===S.car.me)&&!K.grp)return false}
  if(e.type==="copa"&&T.cup&&T.cup.out)return false;return true}
function sjRow139(S,T,e,s){const tag=e.type==="liga"?"R"+(e.r+1):(typeof K115S!=="undefined"&&K115S[e.type])||"COPA",
  ph=e.type==="liga"?"":(()=>{try{return evLabel(e).split(", ").slice(1).join(", ")}catch(x){return ""}})();
  let op="",cf=null;
  if(e.my){op=e.my[2]}else if(e.type==="liga"){const pr=e.pairs.find(p=>p.includes(0));if(pr)op=T.tab[pr[0]===0?pr[1]:pr[0]].name}
  else if(s===T.step){try{const O=evTeam(S,T,e);op=O&&O.name||""}catch(x){}}
  if(e.type==="liga"&&typeof isHome==="function"){try{cf=isHome(S,e)}catch(x){}}
  let rs="",rc="";if(e.my){const [gf,ga,,pn]=e.my;rs=gf+" x "+ga+(pn?" (pên.)":"");rc=gf>ga||pn>0?"v":gf<ga||pn<0?"d":""}
  return `<div class="sjL${s===T.step?" nx":""}"><span><b>${tag}</b><small>${e.t?evDate(e).replace(/^(\w+), /,""):""}</small></span><span>${op?esc(nmShort(op)):'<span class="muted">adversário a definir</span>'}${cf!=null?` <span class="cf${cf?" c":""}">${cf?"CASA":"FORA"}</span>`:""}${ph?`<small>${esc(ph)}</small>`:""}</span><span class="rs ${rc}">${rs||(s===T.step?"próximo":"")}</span></div>`}
function sjH139(S){const T=S.season;if(!T||!T.cal)return "";const ev=T.cal.map((e,s)=>[e,s]).filter(([e,s])=>e&&e.type&&e.type!=="fifa"&&sjIn139(S,T,e,s));if(!ev.length)return "";
  const i=ev.findIndex(([e,s])=>s>=T.step),a=Math.max(0,(i<0?ev.length:i)-2),near=ev.slice(a,a+8);
  return `<div class="card"><h3 style="margin:0 0 6px">Seus jogos</h3>${near.map(([e,s])=>sjRow139(S,T,e,s)).join("")}
   ${ev.length>near.length?`<details style="margin-top:6px"><summary class="small">Ver a temporada inteira (${ev.length} jogos)</summary>${ev.map(([e,s])=>sjRow139(S,T,e,s)).join("")}</details>`:""}</div>`}
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(!S||!S.car||!S.season||S.car.ol||htab!=="cal")return h;const c=sjH139(S);if(!c)return h;
  const k=h.search(/<div class="card[^"]*">\s*<h3[^>]*>Calendário/i);if(k>=0){const e=h.indexOf("</div>",h.indexOf("Próximo:",k));h=k>=0?h.slice(0,k)+c+h.slice(k):h}else{const s=h.indexOf('</div>',h.indexOf('class="nvSub"'))+6;h=h.slice(0,s)+c+h.slice(s)}}catch(e){logE(e)}return h}}

{const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="tmSel"){TSEL139=TSEL139===v?null:v;render();return true}
  if(a==="rdV"){RDV139=v;render();return true}
  return _ca.apply(this,arguments)}}
