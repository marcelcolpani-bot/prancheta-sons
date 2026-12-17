/* sketch 132 (08/dez): mais três monetizáveis da Carreira offline, aprovados pelo Marcel.
   1) Olheiro express (compra): relatório completo na hora, com o potencial cravado. Até 5 por temporada.
   2) Renovação com desconto (anúncio): o empresário aceita 10% a menos no aumento. Uma vez por renovação.
   3) Segunda chance no pênalti decisivo (anúncio): errou a cobrança que te elimina (ou na morte súbita),
      dá pra bater de novo. Uma vez por copa em cada temporada. */
const OEXMAX=5;
function oexLeft(car){const m=mon131(car);return OEXMAX-(m.oex||0)}
{const _pt=potTxt;potTxt=function(car,p){try{if(p&&p.oex===car.year&&(p.age||25)<=25&&(p.pot||p.ovr)>p.ovr)return "Relatório express: ele chega a "+p.pot+". Hoje é "+p.ovr+"."}catch(e){}return _pt.apply(this,arguments)}}
function oexBtn(car,p){if(!p||p.oex===car.year||(p.age||25)>25)return "";const l=oexLeft(car);
  return l>0?`<button class="chip" data-act="oexGo" data-id="${p.id}">Olheiro express: relatório na hora</button><span class="small muted"> compra no app, ${l} de ${OEXMAX} no ano</span>`:`<span class="small muted">Olheiro express esgotado este ano.</span>`}
{const _fh=fichaH;fichaH=function(p){let h=_fh.apply(this,arguments);try{if(S&&S.car&&!S.car.ol&&!squad(S).includes(p)){const b=oexBtn(S.car,p);if(b){const k=h.lastIndexOf("</div>");h=h.slice(0,k)+`<div class="kv">${b}</div>`+h.slice(k)}}}catch(e){logE(e)}return h}}
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(!S||!S.car||S.car.ol||S.car.job||htab!=="merc"||mk.tab!=="buy"||mk.sel==null)return h;
  const x=mkList(S,mk.src).find(q=>q.p.id===mk.sel);if(!x)return h;const b=oexBtn(S.car,x.p);if(!b)return h;
  h=h.replace(/(<div class="card main mkD" id="selF">[\s\S]*?)(<\/div><\/div>)/,(m,a,z)=>a+`<p class="small" style="margin:6px 0 0">${b}</p>`+z)}catch(e){logE(e)}return h}}

/* renovação */
{const _rv=V.renov;V.renov=function(){let h=_rv.apply(this,arguments);try{const car=S.car;h=h.replace(/(<button class="chip" data-act="renOk" data-id="(\d+)">[^<]*<\/button>)/g,(m,a,id)=>{const x=(car.ren||[]).find(r=>r.id===+id);if(!x||x.disc||!(x.raise>0))return m;
  return a+`<button class="chip" data-act="renDisc" data-id="${id}">${isPrem131()?"Premium":"Anúncio"}: empresário aceita 10% a menos</button>`})}catch(e){logE(e)}return h}}

/* pênalti */
function pkKey(){return (S.car?S.car.year:"x")+":"+String((M&&M.label)||"copa").split(",")[0]}
function pkUsed(){const o=S.car?(S.car.pkRt=S.car.pkRt||{}):(S.pkRt=S.pkRt||{});return o}
{const _pv=V.pens;V.pens=function(){let h=_pv.apply(this,arguments);try{const P=pk&&pk.P;if(P&&P.rt&&pk.phase==="retry"){const c=`<div class="card main l pkRt"><h3>Ainda dá!</h3><p style="margin:0 0 8px">Essa cobrança perdida pode custar a vaga. Uma vez por copa dá pra bater de novo.</p><div class="grid2"><button class="btn" data-act="pkRetry">${isPrem131()?"Premium: bater de novo":"Assistir anúncio e bater de novo"}</button><button class="btn alt" data-act="pkSeg">Seguir</button></div></div>`;
  const k=h.indexOf('<details class="card"');h=k>=0?h.slice(0,k)+c+h.slice(k):h+c}}catch(e){logE(e)}return h}}

{const _c=clubAct;clubAct=function(a,v,b){const id=b&&b.dataset?+b.dataset.id:NaN;
  if(a==="oexGo"&&S&&S.car){const car=S.car,m=mon131(car);let p=null;try{p=(mkList(S,"all")||[]).map(x=>x.p).find(q=>q.id===id)}catch(e){}if(!p)try{p=(car.world||[]).flat().flatMap(c=>c.sq?[].concat(c.sq.slots||[],c.sq.bench||[]):[]).find(q=>q&&q.id===id)}catch(e){}
    if(p&&oexLeft(car)>0){m.oex=(m.oex||0)+1;p.oex=car.year;fmsg="Olheiro express: "+p.name+" chega a "+p.pot+". Relatório completo na ficha.";if(typeof save==="function")save()}render();return true}
  if(a==="renDisc"&&S&&S.car){const x=(S.car.ren||[]).find(r=>r.id===id);if(x&&!x.disc)rw131("ren",()=>{x.disc=1;x.raise=Math.max(0,x.raise-0.10);fmsg="O empresário topou: 10% a menos no aumento.";if(typeof save==="function")save();render()});return true}
  if(a==="pkZone"&&pk&&pk.phase==="aim"){const P=pk.P,s0={kl:P.kicks.length,nu:P.nu,su:P.su,nt:P.nt,st:P.st,done:P.done,win:P.win};const r=pensKick(S,P,{z:+v,v:pkVal()});pk.cur=Object.assign({ph:"res"},r);
    const dec=r.us&&!r.ok&&((P.done&&!P.win)||(P.nu>=5&&!P.done))&&!pkUsed()[pkKey()];
    if(dec){P.rt=s0;pk.phase="retry";render();return true}
    pk.phase="run";render();timer=setTimeout(pkRun,fast?600:1500);return true}
  if(a==="pkRetry"&&pk&&pk.P&&pk.P.rt){const P=pk.P;rw131("pk",()=>{const s0=P.rt;P.kicks.length=s0.kl;Object.assign(P,{nu:s0.nu,su:s0.su,nt:s0.nt,st:s0.st,done:s0.done,win:s0.win});P.rt=null;pkUsed()[pkKey()]=1;
    pk.phase="aim";pk.cur=Object.assign({},pk.cur,{ph:"aim",ok:undefined,how:undefined});pk.t0=Date.now()-Math.random()*PKPER;render();pkTick()});return true}
  if(a==="pkSeg"&&pk&&pk.P){pk.P.rt=null;pk.phase="run";render();timer=setTimeout(pkRun,300);return true}
  return _c.apply(this,arguments)}}
