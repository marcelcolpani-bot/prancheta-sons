/* sketch 157 (14/dez): tirar promessas do sub-17 de outros clubes (Marcel: "deveria poder tirar promessas under 17 de outros clubes").
   No Mercado, atalho "Sub-17 de fora": garotos de 14 a 16 anos das bases de outros clubes do país e de fora.
   O olheiro mostra o potencial numa faixa (quanto melhor o Scouting, mais estreita). Paga uma compensação de formação
   e o garoto entra no seu sub-17, onde cresce com a sua base. Janela aberta e no máximo 2 por temporada. */
const S17O_N=24,S17O_MAX=2,S17O_CAP=16;
function s17oFee(p,c){const k=Math.max(0,(p.pot||70)-62);return Math.round(Math.max(0.001,0.0012*k*Math.pow(((c&&c.r)||70)/70,2))*1e4)/1e4}
function s17oOf(car){if(!car||car.ol)return null;if(car.s17o&&car.s17o.y===car.year)return car.s17o;
  const pool=[];try{car.world.forEach((L,d)=>L.forEach(c=>{if(c.n!==car.me)pool.push({c,ct:(CT[car.pais||"BR"]||{}).n||"",d})}))}catch(e){}
  try{const X=getExt(car);Object.keys(X).forEach(k=>X[k].w[0].forEach(c=>pool.push({c,ct:CT[k].n,d:0})))}catch(e){}
  pool.sort((a,b)=>b.c.r-a.c.r);const pick2=[];const top=pool.slice(0,60),rest=pool.slice(60);
  for(let i=0;i<S17O_N&&(top.length||rest.length);i++){const src=(i%3===2&&rest.length)?rest:top.length?top:rest;const j=Math.floor(Math.random()*src.length);pick2.push(src.splice(j,1)[0])}
  const kids=pick2.filter(Boolean).map(x=>{const r=(x.c.r||70)+(typeof CARB!=="undefined"?CARB:0),ps=pick(["GOL","ZAG","ZAG","LAT","VOL","MEI","MEI","PON","PON","ATA","ATA"]);
    const p=carP(car,ps,rd(r-R(17,23)),R(14,16));p.pot=clamp(p.ovr+R(12,26),p.ovr+6,96);if(p.pot>=94&&Math.random()<0.6)p.pot=R(88,93);
    return {p,club:x.c.n,ct:x.ct,fee:s17oFee(p,x.c)}});
  car.s17o={y:car.year,kids,n:0};return car.s17o}
function s17oErr(car){let v={lb:1,ol:1};try{v=s17Lv(car)}catch(e){}return Math.max(1,6-Math.floor((v.lb+v.ol)/3))}
function s17oH(S){const car=S.car,o=s17oOf(car);if(!o)return "";const e=s17oErr(car),wi=winInfo(S),left=S17O_MAX-(o.n||0),s=s17Of(car),full=s&&s.kids.length>=S17O_CAP;
  const L=o.kids.slice().sort((a,b)=>b.p.pot-a.p.pot);
  const why=!wi.open?"Só com a janela aberta.":left<=0?`Você já trouxe ${S17O_MAX} garotos de fora nesta temporada.`:full?"Seu sub-17 está cheio.":"";
  return `<p class="small muted mk2Sub">Garotos de 14 a 16 anos da base de outros clubes. Entram no seu sub-17 e crescem com a sua base. ${left>0?`Pode trazer mais ${left} nesta temporada.`:""}</p>
   ${why?`<p class="small" style="margin:0 2px 8px;color:#F4B79A">${esc(why)}</p>`:""}
   <div class="mk2L">${L.slice(0,12).map(k=>{const i=o.kids.indexOf(k),lo=Math.max(k.p.ovr+1,k.p.pot-e),hi=Math.min(99,k.p.pot+e),cant=!!why||car.cash<k.fee-1e-9;
    return `<div class="pkr mk2R s17oR"><b class="pkn">${k.p.ovr}</b><span class="eln"><b>${esc(k.p.name)}</b><small>${esc(k.p.pos[0])} · ${k.p.age} anos · ${esc(k.club)}${k.ct?" ("+esc(k.ct)+")":""}</small><small class="mk2G">potencial ${lo===hi?lo:lo+" a "+hi}</small></span><span class="pkf"><b>${money(k.fee)}</b><button class="chip" data-act="s17oBuy" data-i="${i}" ${cant?"disabled":""}>Trazer</button></span></div>`}).join("")}</div>`}
{const _mh=mk2H;mk2H=function(S){let h=_mh.apply(this,arguments);try{h=h.replace(`${'<button class="chip" data-act="mk2" data-v="all"'}`,`<button class="chip" data-act="mk2" data-v="s17o" aria-pressed="${mk.v2==="s17o"}">Sub-17 de fora</button><button class="chip" data-act="mk2" data-v="all"`);
  if(mk.v2==="s17o"){const bar=h.match(/<div class="mk2Bar">[\s\S]*?<\/div>/);return (bar?bar[0]:"")+s17oH(S)}}catch(e){logE(e)}return h}}
{const _ml=mk2List;mk2List=function(S){if(mk.v2==="s17o")return [];return _ml.apply(this,arguments)}}
{const _ca=clubAct;clubAct=function(a,v,b){if(a==="s17oBuy"&&S&&S.car){const car=S.car,o=s17oOf(car),k=o&&o.kids[+b.dataset.i];if(!k)return true;const wi=winInfo(S),s=s17Of(car);
  if(!wi.open||(o.n||0)>=S17O_MAX||s.kids.length>=S17O_CAP||car.cash<k.fee-1e-9){render();return true}
  car.cash-=k.fee;o.n=(o.n||0)+1;const p=k.p;p.s17=1;p.g17=0;p.log=[[car.year,"veio do sub-17 do "+k.club]];try{p.ovr0=p.ovr;p.age0=p.age;p.y0=car.year}catch(e){}s.kids.push(p);o.kids.splice(o.kids.indexOf(k),1);
  fmsg=`${p.name} (${p.age} anos) chegou do sub-17 do ${k.club} por ${money(k.fee)}. Está no seu sub-17, na aba Clube.`;try{save()}catch(e){}render();return true}
  return _ca.apply(this,arguments)}}
try{if(typeof document!=="undefined"&&document.head){const st=document.createElement("style");st.textContent=".s17oR .pkf{display:flex;flex-direction:column;align-items:flex-end;gap:6px}.s17oR .pkf .chip{min-height:36px;padding:0 14px}";document.head.appendChild(st)}}catch(e){}
