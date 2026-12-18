/* sketch 112 (06/dez): ajustes pedidos pelo Marcel.
   - Prata com fase de grupos: o card do grupo no Início mostra a competição certa.
   - Sala de troféus com os nomes novos e as competições novas.
   - Premium R$ 29,90 sem o Passe; Passe R$ 14,90 por mês. */
/* card do grupo (Copa Elite ou Prata) */
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(S&&S.car&&S.season&&htab==="jogo"){const T=S.season,ev=T.cal[T.step];
  if(ev&&isGrp(T,ev)){const K=T.ko[ev.type],car=S.car;const card=`<div class="card"><h3>Seu grupo na ${esc(KN[ev.type][0])}</h3><table class="tab"><tr><th></th><th>Time</th><th>P</th><th>GP</th><th>GC</th><th>SG</th></tr>${grpRank(K).map((e,k)=>{const x=K.grp.tb[e.n];return `<tr class="${e.n===car.me?"me":""}"><td>${k+1}</td><td>${esc(e.n)}</td><td><b>${x.pts}</b></td><td>${x.gf}</td><td>${x.ga}</td><td>${x.gf-x.ga>0?"+":""}${x.gf-x.ga}</td></tr>`}).join("")}</table><p class="muted small" style="margin:8px 0 0">Os dois primeiros vão pras quartas.</p></div>`;
   const i=h.indexOf('<div class="card"><h3>Seu grupo na Continental</h3>');if(i>=0){const j=h.indexOf("</div>",h.indexOf("</table>",i))+6;h=h.slice(0,i)+card+h.slice(j)}else{const d=h.lastIndexOf('<div class="dock">');h=d>=0?h.slice(0,d)+card+h.slice(d):h+card}}}}catch(e){logE(e)}return h}}
/* troféus */
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(S&&S.car&&htab==="tro"){const car=S.car,kw=t=>Object.keys(car.koW||{}).filter(x=>x.split(":")[0]===t).length,nh=((car.nat||{}).hist||[]).filter(x=>x.won),nn=t=>nh.filter(x=>x.t===t).length;
  h=h.replace(/Copa Continental(?! de Seleções)/g,"Copa Elite").replace(/Mundial de Seleções/g,"Taça Mundial das Nações");
  const L=[["Campeonato Estadual",kw("est")],["Supercopa",kw("sup")],["Copa Continental Prata",kw("pra")],["Supermundial de Clubes",kw("smund")],["Copa dos Campeões Continentais",nn("Copa dos Campeões Continentais")],["Liga das Seleções",nn("Liga das Seleções")]];
  const card=`<div class="card"><h3>Mais conquistas</h3>${L.map(([n,v])=>`<div class="kv"><b>${n}:</b> ${v?pl(v,"título","títulos"):"nenhum ainda"}</div>`).join("")}</div>`;
  const i=h.indexOf('<div class="card"><h3>Recordes</h3>');h=i>=0?h.slice(0,i)+card+h.slice(i):h}}catch(e){logE(e)}return h}}
/* loja: Premium sem o Passe */
try{LJBRL.prem="R$ 29,90"}catch(e){}
psSt=function(){const L=ljLoad(),id=psId();if(!L.ps||L.ps.id!==id)L.ps={id,xp:0,prem:false,f:[],p:[]};return L.ps};
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document!=="undefined")document.querySelectorAll("li").forEach(li=>{if(/Trilha Premium do Passe liberada/.test(li.textContent))li.remove()})}catch(e){}return r}}
