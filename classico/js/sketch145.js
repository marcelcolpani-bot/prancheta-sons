/* sketch 145 (08/dez): quem troca de clube herda o elenco que está lá (Marcel: "nada de draftar no meio da temporada, só drafta
   no começo de um time"). O draft fica só pro começo da carreira. Ao assumir outro clube, os titulares e o banco de lá viram
   seus, e o clube que você deixou fica com os seus jogadores. Vale pro convite no meio do ano, pra quem está sem clube e
   pros convites de fim de temporada. "Ver o clube" passa a mostrar os principais jogadores. */
function sqOf145(S,n){const car=S.car,T=S.season;try{const r=T&&T.tab.find(x=>x.name===n);if(r&&r.team&&r.team.roster){const R=r.team.roster;const sl=R.slots.map(z=>z&&z.p?z.p:z);if(sl.length===11&&sl.every(Boolean))return {form:r.team.form0||r.team.form,slots:sl,bench:(R.bench||[]).filter(Boolean)}}}catch(e){}
  const c=car.world.flat().find(k=>k.n===n);if(!c)return null;try{return getSq(car,c)}catch(e){return null}}
let INH145=false;
{const _cj=carJoin;carJoin=function(S,o){const car=S.car;let sq=null,old=null;
  try{if(!o.x||o.x===(car.pais||"BR")){sq=sqOf145(S,o.n);if(sq&&!sqOk(sq))sq=null}
    const oc=car.world.flat().find(c=>c.n===car.me);if(oc){const bn=S.bench.filter(Boolean).concat(S.res||[]).slice(0,NB+4);old={oc,sq:{form:S.form,slots:S.slots.map(z=>z.p),bench:bn}}}}catch(e){logE(e)}
  const N=_cj.apply(this,arguments);
  try{if(old&&sqOk(old.sq)){old.sq.slots.concat(old.sq.bench).forEach(p=>{if(p){p.sg=0;p.qs=null;p.qsP=null}});old.oc.sq=old.sq}
    if(sq){N.form=sq.form;N.slots=mkSlots(N.form,N.ins);N.slots.forEach((z,i)=>{z.p=sq.slots[i]});const all=sq.bench.slice();N.bench=all.slice(0,NB).concat(Array(NB).fill(null)).slice(0,NB);N.res=all.slice(NB);
      squad(N).forEach(p=>{if(!p.age)carInit(p);p.team=o.n;p.qs=null;p.qsP=null;if(p.ct==null)p.ct=R(1,3);p.moral=p.moral||0});
      N.round=NPICK+1;N.offer=null;INH145=true;const nc=car.world.flat().find(c=>c.n===o.n);if(nc)delete nc.sq}}catch(e){logE(e);INH145=false}
  return N}}
{const _go=go;go=function(s){if(s==="draft"&&INH145&&S&&S.car){INH145=false;try{carSeason(S);if(typeof save==="function")save();
  const T=S.season;if(T){T.last=(T.last||[]).map(t=>String(t).replace("terminar em 1º ou melhor","terminar em 1º")).concat(["Você herdou o elenco do "+S.car.me+". Dá pra mexer no Mercado e na aba Time."])}}catch(e){logE(e)}return _go("hub")}
  if(s==="draft")INH145=false;return _go.apply(this,arguments)}}
/* principais jogadores no "Ver o clube" */
{const _mh=moH144;moH144=function(S){let h=_mh.apply(this,arguments);try{const o=S.car.midOff,sq=sqOf145(S,o.n);if(sq){const L=sq.slots.concat(sq.bench).filter(Boolean).sort((a,b)=>b.ovr-a.ovr).slice(0,5);
  h=h.replace('<div class="moA">',`<div class="cpSt">Principais jogadores</div>${L.map(p=>`<div class="kv"><b>${p.ovr}</b> ${esc(p.name)} <span class="small muted">${esc((p.pos||[""])[0])} · ${p.age||"?"} anos</span></div>`).join("")}<div class="moA">`)}
  h=h.replace("Ao assumir, você monta o elenco no draft com os olheiros do clube, no nível dele.","Ao assumir, o elenco de lá vira seu. O seu fica no "+esc(S.car.me)+".")}catch(e){logE(e)}return h}}
/* nível do elenco pelo elenco de verdade (média dos 11 melhores) */
{const _m=mo144;mo144=function(S){const X=_m.apply(this,arguments);try{if(X){const q=sqOf145(S,X.o.n);if(q){const v=q.slots.concat(q.bench).filter(Boolean).map(p=>p.ovr).sort((a,b)=>b-a).slice(0,11);if(v.length)X.r=Math.round(v.reduce((a,b)=>a+b,0)/v.length)}}}catch(e){logE(e)}return X}}
