/* sketch 110 (06/dez): o resto da lista do mercado aprovada pelo Marcel.
   1) Rumores: com a janela aberta, o jornal solta boatos. "O X está de olho no seu jogador" (e a proposta costuma vir)
      e "jogador do rival quer sair" (o clube dele vende 15% mais barato até a janela fechar).
   2) Pedido de reforço: a diretoria pede um jogador pra posição mais fraca. Cumpriu até a janela fechar, ganha bônus e a torcida gosta.
   3) Empresário: de vez em quando um empresário oferece um jogador livre. Sem custo de transferência, mas com luvas e salário mais alto.
   4) Empréstimo completo: chamar de volta quem você emprestou (paga uma taxa) e obrigação de compra nas propostas de empréstimo.
   5) Pagamento parcelado na negociação: entrada de um terço e o resto em 10 rodadas, com 8% a mais. */

/* ---------- 1. rumores ---------- */
{const _m0=mkList0;mkList0=function(S,src){const L=_m0.apply(this,arguments);try{const y=S.car.year;L.forEach(x=>{if(x.p&&x.p.qsOut===y&&!x.qsc){x.price*=0.85;x.qsc=1}})}catch(e){logE(e)}return L}}
function rumTick(S){const car=S.car,T=S.season,out=[];if(!winInfo(S).open)return out;
  if(Math.random()<0.22){const sq=squad(S).filter(p=>!p.lin&&p.ovr>=DIVT[car.div]-2).sort((a,b)=>b.ovr-a.ovr).slice(0,6),p=sq.length?pick(sq):null;
    if(p){const club=typeof forBid==="function"&&Math.random()<0.5?forBid(car):pick(car.world[Math.max(0,car.div-1)].filter(c=>c.n!==car.me)).n;out.push("Rumor: o "+club+" está de olho em "+p.name+".");
      if(Math.random()<0.55&&!(car.bids||[]).some(b=>b.id===p.id)){car.bids=(car.bids||[]).concat([{id:p.id,club,price:rd2(cval(p)*(0.95+Math.random()*0.3)),kind:"rumor"}]).slice(-6)}}}
  if(Math.random()<0.18&&T){const rows=T.tab.slice(1).filter(r=>r.team&&r.team.roster);if(rows.length){const r=pick(rows),pool=r.team.roster.slots.concat(r.team.roster.bench).filter(p=>p&&p.ovr>=DIVT[car.div]);
    if(pool.length){const p=pick(pool);p.qsOut=car.year;out.push("Rumor: "+p.name+" ("+p.ovr+") quer sair do "+r.name+". Até a janela fechar, o clube vende 15% mais barato.")}}}
  return out}

/* ---------- 2. pedido de reforço ---------- */
const POSNM={GOL:"goleiro",ZAG:"zagueiro",LAT:"lateral",VOL:"volante",MEI:"meia",PON:"ponta",ATA:"atacante"};
function askMake(S){if(typeof isOwner==="function"&&isOwner(S.car))return null;/* 338: dono não recebe pedido de diretoria */const car=S.car,xi=S.slots.filter(z=>z.p);if(xi.length<11)return null;const avg=xi.reduce((a,z)=>a+ovrAt(z.p,z.pos),0)/xi.length;
  const w=xi.map(z=>({pos:z.pos,v:ovrAt(z.p,z.pos)})).sort((a,b)=>a.v-b.v)[0];if(!w||w.v>avg-3)return null;
  return {y:car.year,pos:w.pos,min:Math.round(Math.max(w.v+3,avg)),done:false,ok:null,ids:squad(S).map(p=>p.id)}}
function askCheck(S){const car=S.car,a=car.ask;if(!a||a.y!==car.year||a.done)return null;
  const hit=squad(S).find(p=>!a.ids.includes(p.id)&&p.pos.includes(a.pos)&&p.ovr>=a.min);
  if(hit){a.done=true;a.ok=hit.name;const v=0.05*(car.cota||cotaOf(car));car.cash+=v;car.fin=car.fin||{};car.fin.ask=(car.fin.ask||0)+v;try{car.fan=Math.min(100,(car.fan==null?50:car.fan)+3)}catch(e){}
    return "Pedido da diretoria cumprido: "+hit.name+" chegou. Bônus de "+money(v)+" no caixa e a torcida gostou."}
  if(!winInfo(S).open){a.done=true;a.ok=false;return "A janela fechou sem o "+POSNM[a.pos]+" que a diretoria pediu. Fica pra próxima."}
  return null}

/* ---------- 3. empresário ---------- */
const AGNM=["Duda Kaiser","Toninho Bueno","Marcão Sales","Rafa Leal","Gil Moreno","Beto Prado"];
function agMake(S){const car=S.car,pos=pick(["ZAG","LAT","VOL","MEI","PON","ATA","GOL"]),lv=DIVT[car.div]+R(0,4),age=R(24,31);
  const p=mkRep("Sem clube",pos,lv,age,pick(["CR","CR","HS","PT","IT","FR"]));p.team="Sem clube";p.wf=wbase(p)*1.25;
  return {p,ag:pick(AGNM),fee:rd2(cval(p)*0.3),y:car.year,st:S.season.step}}
function agTake(S){const car=S.car,o=car.agOf;if(!o)return "";if(squad(S).length>=SQN)return "Elenco cheio. Libere uma vaga antes.";if(car.cash<o.fee-1e-9)return "Falta dinheiro pras luvas: "+money(o.fee)+".";
  car.cash-=o.fee;car.fin=car.fin||{};car.fin.ag=(car.fin.ag||0)+o.fee;const p=o.p;p.ct=2;p.auc=car.year;txPrep(S);S.res=(S.res||[]).concat([p]);if(S.base)saveBase(S);car.agOf=null;
  return p.name+" assinou por 2 anos. Luvas de "+money(o.fee)+" e salário de "+money(wage(p))+" por ano, acertado com o empresário "+o.ag+"."}

/* ---------- rodada: rumores, empresário e pedido ---------- */
{const _cr=carRound;carRound=function(S,T,M,ev){const r=_cr.apply(this,arguments);try{const car=S&&S.car;if(!car||car.ol||!M)return r;const news=[];
  news.push(...rumTick(S));
  if(winInfo(S).open&&!car.agOf&&Math.random()<0.12){car.agOf=agMake(S);news.push("O empresário "+car.agOf.ag+" ofereceu "+car.agOf.p.name+" ("+car.agOf.p.pos[0]+", "+car.agOf.p.ovr+"), sem clube. Veja no Mercado.")}
  if(car.agOf&&(!winInfo(S).open||S.season.step-car.agOf.st>6)){car.agOf=null}
  if(winInfo(S).open&&(!car.ask||car.ask.y!==car.year)){const a=askMake(S);if(a){car.ask=a;news.push("A diretoria pede um "+POSNM[a.pos]+" de nível "+a.min+" ou mais até a janela fechar.")}else car.ask={y:car.year,done:true,ok:null,none:1}}
  const ak=askCheck(S);if(ak)news.push(ak);
  /* parcelas */
  (car.parc||[]).forEach(x=>{if(x.left>0){car.cash-=x.per;x.left--;car.fin=car.fin||{};car.fin.parc=(car.fin.parc||0)+x.per;if(car.lastFin)car.lastFin.parc=(car.lastFin.parc||0)+x.per}});car.parc=(car.parc||[]).filter(x=>x.left>0);
  if(news.length)car.mnews=news.map(t=>"Rodada "+(ev&&ev.r!=null?ev.r+1:"")+": "+t).concat(car.mnews||[]).slice(0,MVKEEP)}catch(e){logE(e)}return r}}
FINO.push(["parc","Parcelas de compras"],["ag","Luvas de jogador livre"]);FINI.push(["ask","Bônus da diretoria"]);

/* ---------- 4. empréstimo completo ---------- */
{const _lm=lofMake;lofMake=function(S,p){const o=_lm.apply(this,arguments);try{if(o&&o.opt&&Math.random()<0.35)o.obr=true}catch(e){}return o}}
{const _la=lofAns;lofAns=function(S,i,ok){const o=(S.car.lof||[])[i];const r=_la.apply(this,arguments);try{if(ok&&o&&o.obr){const L=(S.car.loans||[]).find(x=>x.p&&x.p.id===o.id&&x.club===o.club);if(L){L.obr=true;L.opt=L.opt||o.opt}}}catch(e){}return r}}
/* no fim do ano, obrigação de compra: o clube compra de qualquer jeito */
{const _cg=carGrow;carGrow=function(S,n){const car=S&&S.car,done=[];try{if(car)(car.loans||[]).filter(L=>L.obr&&L.opt).forEach(L=>{car.cash+=L.opt;try{recTx(car,"sell",L.p,L.opt)}catch(e){}car.fin=car.fin||{};done.push(L.p.name+" ficou no "+L.club+": obrigação de compra de "+money(L.opt))});if(car)car.loans=(car.loans||[]).filter(L=>!(L.obr&&L.opt))}catch(e){logE(e)}
  const r=_cg.apply(this,arguments);try{if(car&&done.length){car.lnEnd=car.lnEnd||{y:car.year,t:[]};car.lnEnd.t=(car.lnEnd.t||[]).concat(done);car.lnLog=(car.lnLog||[]).concat(done).slice(-12)}}catch(e){}return r}}
function loanRecall(S,id){const car=S.car,L=(car.loans||[]).find(x=>x.p&&x.p.id===id);if(!L)return "";if(squad(S).length>=SQN)return "Elenco cheio. Libere uma vaga antes.";
  const fee=rd2(cval(L.p)*0.1);if(car.cash<fee-1e-9)return "A taxa pra chamar de volta é "+money(fee)+" e falta dinheiro.";
  car.cash-=fee;const R0=lnFindRos(S,L.club);if(R0){const i=R0.slots.findIndex(p=>p&&p.id===id);if(i>=0){const bb=R0.bench.filter(Boolean).sort((x,y)=>y.ovr-x.ovr)[0]||mkRep(L.club,L.p.pos[0],Math.max(56,L.p.ovr-4),25);R0.slots[i]=bb;R0.bench=R0.bench.filter(x=>x!==bb)}else R0.bench=R0.bench.filter(p=>!(p&&p.id===id))}
  car.loans=car.loans.filter(x=>x!==L);txPrep(S);S.res=(S.res||[]).concat([L.p]);if(S.base)saveBase(S);
  return L.p.name+" voltou do "+L.club+". Taxa de "+money(fee)+"."}

/* ---------- 5. parcelado ---------- */
{const _oc=ngOfertaClube;ngOfertaClube=function(S,v){const car=S.car,b=NG&&NG.parc?v*2/3:0;car.cash+=b;try{return _oc.apply(this,arguments)}finally{car.cash-=b}}}
{const _oj=ngOfertaJog;ngOfertaJog=function(S){const car=S.car,b=NG&&NG.parc?(NG.deal||0)*2/3:0;car.cash+=b;try{return _oj.apply(this,arguments)}finally{car.cash-=b}}}
{const _nf=ngFecha;ngFecha=function(S,sal){const car=S.car,parc=!!(NG&&NG.parc),deal=NG?NG.deal:0,c0=car.cash,bump=parc?deal*2/3:0;car.cash+=bump;let r;try{r=_nf.apply(this,arguments)}finally{car.cash-=bump}
  try{if(!r&&parc&&deal>0){const p=squad(S).find(x=>x.id===NG.id);const rest=deal*2/3,tot=rest*1.08;car.cash+=rest;car.parc=(car.parc||[]).concat([{n:p?p.name:"",tot,per:tot/10,left:10}])}}catch(e){logE(e)}return r}}
{const _nh=ngH;ngH=function(S){let h=_nh.apply(this,arguments);try{if(NG&&!NG.fim&&/data-act="ngSo"/.test(h)){const i=h.lastIndexOf('data-act="ngSo"');const j=h.indexOf("</div>",i)+6;
  const row=`<div class="lb">Pagamento</div><div class="row"><button class="chip" data-act="ngParc" data-v="0" aria-pressed="${!NG.parc}">À vista</button><button class="chip" data-act="ngParc" data-v="1" aria-pressed="${!!NG.parc}">Entrada de 1/3 e 10 parcelas (+8%)</button></div>`;
  h=h.slice(0,j)+row+h.slice(j)}}catch(e){logE(e)}return h}}

/* ---------- telas ---------- */
function mkExtraH(S){const car=S.car,a=car.ask,o=car.agOf;let h="";
  if(a&&a.y===car.year&&!a.done&&!a.none)h+=`<div class="card askC"><small>Pedido da diretoria</small><b>Um ${POSNM[a.pos]} de nível ${a.min} ou mais</b><span class="small muted">Até a janela fechar. Bônus de ${money(0.05*(car.cota||cotaOf(car)))} e a torcida gosta.</span><div class="row" style="margin-top:8px"><button class="chip" data-act="askGo" data-v="${a.pos}">Procurar ${POSNM[a.pos]}</button></div></div>`;
  if(o)h+=`<div class="card agC"><small>Empresário ${esc(o.ag)}</small><div class="mkD">${fig(o.p,{tag:"span",sm:true,sub:(o.p.age||"")+" anos"})}<div><b>${esc(o.p.name)}</b><p class="small" style="margin:4px 0">${esc(o.p.pos.join("/"))}, ${o.p.ovr}. Sem clube: não paga transferência.</p><p class="small muted" style="margin:0 0 8px">Luvas de ${money(o.fee)} e salário de ${money(wage(o.p))} por ano (25% acima do normal). Contrato de 2 anos.</p><div class="row" style="gap:6px"><button class="chip" data-act="agOk">Contratar</button><button class="chip" data-act="agNo">Dispensar</button></div></div></div></div>`;
  if((car.parc||[]).length)h+=`<div class="card"><small class="muted">Parcelas</small>${car.parc.map(x=>`<div class="kv small"><b>${esc(x.n)}</b>: ${x.left} de 10 parcelas de ${money(x.per)}</div>`).join("")}</div>`;
  return h}
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(S&&S.car&&!S.car.ol){
  if(htab==="merc"&&(typeof mk==="undefined"||mk.sel==null)){const x=mkExtraH(S);if(x){const i=h.indexOf('<div class="card prmC"');const j=i>=0?i:h.indexOf('<div class="card"><div class="lb">Buscar pelo nome');h=j>=0?h.slice(0,j)+x+h.slice(j):h+x}}
  if(htab==="car"&&(S.car.loans||[]).length){h=h.replace(/(<div class="kv"><b>Emprestados:<\/b>[^]*?Voltam no fim do ano\.<\/div>)/,m=>m+`<div class="row" style="gap:6px;flex-wrap:wrap;margin:6px 0 4px">${S.car.loans.map(L=>`<button class="chip" data-act="lnBack" data-id="${L.p.id}">Chamar ${esc(L.p.name)} de volta${L.obr?" (obrigação de compra)":""}</button>`).join("")}</div>`)}
 }}catch(e){logE(e)}return h}}
/* proposta de empréstimo mostra a obrigação de compra */
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(S&&S.car&&htab==="merc")(S.car.lof||[]).forEach(o=>{if(o.obr&&o.opt)h=h.replace("opção de compra por "+money(o.opt),"obrigação de compra por "+money(o.opt)+" se ele jogar bem")})}catch(e){}return h}}
{const _c=clubAct;clubAct=function(a,v,b){const car=S&&S.car;
  if(a==="agOk"&&car){fmsg=agTake(S);save();render();return true}
  if(a==="agNo"&&car){car.agOf=null;fmsg="Dispensou a oferta do empresário.";save();render();return true}
  if(a==="askGo"&&car){mk.src="all";mk.pos=v;mk.ovr=String(car.ask&&car.ask.min||"");mk.age="";mk.q="";mk.sel=null;mk.sort="ovr";htab="merc";render();return true}
  if(a==="lnBack"&&car){fmsg=loanRecall(S,b&&b.dataset?+b.dataset.id:NaN);save();render();return true}
  if(a==="ngParc"&&NG){NG.parc=v==="1";NG.counter=null;render();return true}
  return _c.apply(this,arguments)}}
/* trava de 20% por fonte vale com a torcida também */
{const _fw=fxWhy;fxWhy=function(){const W=_fw.apply(this,arguments);try{Object.keys(W).forEach(k=>{const a=W[k];if(!Array.isArray(a))return;const t=a.reduce((s,x)=>s+x[0],0);if(Math.abs(t)>0.2){const f=0.2/Math.abs(t);a.forEach(x=>{x[0]*=f})}})}catch(e){}return W}}
