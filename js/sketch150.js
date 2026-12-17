/* sketch 150 (14/dez): Mercado v2. Abre em "Pra você": só quem cabe no caixa e entra no seu time titular, do maior ganho
   pro menor, com o ganho escrito ("+3 no lugar do Bené"). Uma linha de atalhos: Pra você, posições e Promessas.
   O filtro completo antigo continua, atrás de "Filtros". Corrige o "Promessas" que trazia jogador de 34 anos
   (ordenava por potencial sem filtrar idade): agora é até 21 anos, ordenado pelo quanto ainda pode crescer. */
const MKV2POS=["GOL","ZAG","LAT","VOL","MEI","PON","ATA"];
function mk2Gain(S,x){const sl=S.slots.filter(z=>z.p&&x.p.pos.includes(z.pos));if(!sl.length)return null;const w=sl.slice().sort((a,b)=>a.p.ovr-b.p.ovr)[0];return {d:x.p.ovr-w.p.ovr,who:w.p,pos:w.pos}}
function mk2List(S){const car=S.car,v=mk.v2||"pra";let L=mkList(S,"all").filter(x=>x&&x.p&&!(car.sq||[]).includes(x.p));
  const cash=Math.max(0,car.cash||0),fit=x=>x.price<=cash+1e-9;
  if(v==="pra"){L=L.filter(fit).map(x=>{const g=mk2Gain(S,x);return Object.assign(x,{g})}).filter(x=>x.g&&x.g.d>=1);L.sort((a,b)=>b.g.d-a.g.d||a.price-b.price);
    return L.map(x=>Object.assign(x,{tag:`+${x.g.d} no lugar de ${x.g.who.short||x.g.who.name}`,good:1}))}
  if(v==="prom"){L=L.filter(x=>(x.p.age||25)<=21);L.sort((a,b)=>(fit(b)-fit(a))||(isProm(b.p)-isProm(a.p))||((b.p.pot||0)-(b.p.ovr||0))-((a.p.pot||0)-(a.p.ovr||0))||(b.p.pot||0)-(a.p.pot||0));
    return L.map(x=>Object.assign(x,{tag:isProm(x.p)?`promessa · ${x.p.age} anos`:`${x.p.age} anos`,good:isProm(x.p)?1:0}))}
  if(v.startsWith("pos:")){const ps=v.slice(4);L=L.filter(x=>x.p.pos.includes(ps));L.sort((a,b)=>(fit(b)-fit(a))||b.p.ovr-a.p.ovr);
    return L.map(x=>{const g=mk2Gain(S,x);return Object.assign(x,{tag:g&&g.d>=1?`+${g.d} no lugar de ${g.who.short||g.who.name}`:"",good:g&&g.d>=1?1:0})})}
  return null}
function mk2H(S){const car=S.car,v=mk.v2||"pra",L=mk2List(S),n=mk.v2n||8,cash=Math.max(0,car.cash||0);
  const ch=(k,t)=>`<button class="chip" data-act="mk2" data-v="${k}" aria-pressed="${v===k}">${t}</button>`;
  const bar=`<div class="mk2Bar">${ch("pra","Pra você")}${ch("prom","Promessas")}${MKV2POS.map(p=>ch("pos:"+p,p)).join("")}${ch("all","Filtros")}</div>`;
  if(!L)return bar;
  const sub=v==="pra"?"Cabem no caixa e entram no seu time titular. Maior ganho primeiro.":v==="prom"?"Até 21 anos. Quem ainda pode crescer mais vem primeiro.":"Os que cabem no caixa vêm primeiro.";
  const row=x=>`<button class="pkr mk2R${mk.sel===x.p.id?" on":""}" data-act="mSel" data-id="${x.p.id}"><b class="pkn">${x.p.ovr}</b><span class="eln"><b>${esc(x.p.name)}</b><small>${esc(x.p.pos.join(" "))} · ${x.p.age||"?"} anos · ${esc(x.club)}</small>${x.tag?`<small class="${x.good?"mk2G":""}">${esc(x.tag)}</small>`:""}</span><span class="pkf"><b class="${cash<x.price-1e-9?"dn":""}">${x.price<=0.0005?"grátis":money(x.price)}</b><small>${money(wage(x.p))}/ano</small></span></button>`;
  return bar+`<p class="small muted mk2Sub">${sub}</p><div class="mk2L">${L.length?L.slice(0,n).map(row).join(""):`<p class="small muted" style="margin:8px 2px">${v==="pra"?"Ninguém que caiba no caixa melhora seu time agora. Tente uma posição ou os Filtros.":"Ninguém aqui."}</p>`}</div>${L.length>n?`<button class="btn alt mk2M" data-act="mk2M">Ver mais ${Math.min(8,L.length-n)}</button>`:""}`}
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(!S||!S.car||S.car.ol||htab!=="merc"||mk.tab!=="buy")return h;
  h=h.replace(/<div class="card prmC">[\s\S]*?<\/button><\/div>/,"");
  const a=h.indexOf('<div class="card"><div class="lb">Buscar pelo nome');if(a<0)return h;
  const v=(mk.q||mk.club||mk.nat||mk.pais)?"all":(mk.v2||"pra");if(v==="all")return h.slice(0,a)+`<div class="mk2W">${mk2H(S)}</div>`+h.slice(a);
  /* esconde filtros e lista antigos */
  const L0=h.indexOf('<div class="card"><h3>',a);let z=-1;if(L0>=0){const end=h.indexOf("Os rivais mantêm o elenco de um ano para o outro.</p></div>",L0);if(end>=0)z=end+"Os rivais mantêm o elenco de um ano para o outro.</p></div>".length}
  if(z<0)return h;
  return h.slice(0,a)+`<div class="mk2W">${mk2H(S)}</div>`+h.slice(z)}catch(e){logE(e)}return h}}
{const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="mk2"&&S&&S.car){mk.v2=v;mk.v2n=8;mk.sel=null;if(v==="all"){mk.src="all"}render();return true}
  if(a==="mk2M"&&S&&S.car){mk.v2n=(mk.v2n||8)+8;render();return true}
  if(a==="mkProm"&&S&&S.car){mk.v2="prom";render();return true}
  return _ca.apply(this,arguments)}}
/* o "Promessas" do filtro antigo passa a filtrar a idade também */
{const _ca=clubAct;clubAct=function(a,v,b){if(a==="mSort"&&v==="pot"&&S&&S.car){mk.sort="pot";mk.age="j";render();return true}return _ca.apply(this,arguments)}}
try{if(typeof document!=="undefined"&&document.head){const st=document.createElement("style");st.textContent=
 ".mk2Bar{display:flex;gap:6px;overflow-x:auto;padding:12px 0 6px;scrollbar-width:none}.mk2Bar::-webkit-scrollbar{display:none}.mk2Bar .chip{flex:0 0 auto;white-space:nowrap}"+
 ".mk2Sub{margin:2px 2px 8px}.mk2L{display:flex;flex-direction:column;gap:8px}.mk2R{background:var(--card)!important;border:1px solid var(--line)!important;border-radius:14px!important;padding:10px 12px!important;margin:0!important}"+
 ".mk2R .eln small{display:block}.mk2G{color:var(--green)!important;font-weight:600}.mk2R .pkf{text-align:right}.mk2R .pkf small{display:block;color:var(--muted);font-size:.72rem}.mk2M{margin-top:10px;width:100%}";
 document.head.appendChild(st)}}catch(e){}
