/* sketch 248 (21/dez, Marcel): compra no online do jeito que vai ser com o servidor.
   - Sua proposta vai pro clube e ele responde em até 12h (entre 20 minutos e 12h, como um técnico faria).
   - Uma contraproposta de cada lado. Depois que ele responde, você tem 12h pra seguir; a negociação vale no máximo 2 dias.
   - O valor da proposta fica reservado no caixa até a resposta.
   - Travas: 50% a 300% do valor, uma negociação por jogador, 5 contratações e 5 vendas por janela,
     2 negócios com o mesmo clube por temporada, quem chegou nesta janela não sai nela.
   Regras em js/ol-regras.js (as mesmas do servidor). */
(function(){
 if(typeof OLRG==="undefined"||typeof ngOfertaClube!=="function"||typeof V==="undefined")return;
 const H=OLRG.H,now=()=>typeof olNow==="function"?olNow():Date.now();
 const OL=X=>{try{return typeof isOL==="function"&&X&&isOL(X)}catch(e){return false}};
 const st=car=>{const o=car.ol;o.ng=o.ng||{recs:[],buy:{},sell:{},pair:{}};return o.ng};
 const res=car=>st(car).recs.filter(r=>r.live&&r.wait).reduce((a,r)=>a+r.v,0);
 const pairN=(car,club)=>((st(car).pair[car.year]||{})[club]||0);
 const pairAdd=(car,club)=>{const s=st(car),y=s.pair[car.year]=s.pair[car.year]||{};y[club]=(y[club]||0)+1};
 const winId=()=>OLRG.winOf(now()).id;
 const fmt=t=>{const d=new Date(t-3*H);return String(d.getUTCHours()).padStart(2,"0")+"h"+String(d.getUTCMinutes()).padStart(2,"0")};
 const left=t=>{const ms=t-now();if(ms<=0)return "agora";const h=Math.floor(ms/H),m=Math.floor(ms%H/6e4);return h>=24?Math.floor(h/24)+"d "+(h%24)+"h":h?h+"h"+(m?" "+m+"min":""):m+"min"};
 const delay=()=>{const r=Math.random();return (r<0.75?0.33+Math.random()*5.7:6+Math.random()*6)*H};
 const clone=o=>JSON.parse(JSON.stringify(o));
 const note=(X,t)=>{try{OL246.note(X,t)}catch(e){}};
 let resolving=false;
 /* mandar proposta ao clube: no online vira proposta com prazo */
 const _oc=ngOfertaClube;ngOfertaClube=function(X,v){if(resolving||!OL(X)||!NG)return _oc.apply(this,arguments);
  try{const car=X.car,p=ngP(X);if(!p)return;const s=st(car);
   const err=OLRG.checkOffer({value:cval(p),offer:v+(typeof ngIncV==="function"?0:0),cash:car.cash,reserved:res(car),now:now(),
    pendingSameBuyer:s.recs.some(r=>r.live&&r.id===NG.id&&r.key!==NG.key),buysInWindow:s.buy[winId()]||0,pairDealsSeason:pairN(car,NG.club)});
   if(err){NG.msg=err;return}
   if(NG.tc>=2){NG.msg="Você já fez as suas 2 ofertas.";return}
   const key=NG.key||("n"+now()+"_"+NG.id);NG.key=key;
   let r=s.recs.find(x=>x.key===key);if(!r){r={key,id:NG.id,name:p.name,club:NG.club,t0:now(),live:true};s.recs.unshift(r);s.recs=s.recs.slice(0,12)}
   r.v=v;r.wait=true;try{typeof OLAPI!=='undefined'&&OLAPI.emit("proposta",{jogador:p.name,id:NG.id,clube:NG.club,valor:v,chave:key})}catch(e){};r.at=now()+delay();r.sent=now();r.turnEnd=null;r.ng=clone(NG);r.msg="";r.st="enviada";
   NG.stage="fim";NG.ok=false;NG.wait=1;NG.msg="Proposta de "+money(v)+" enviada ao "+NG.club+". O valor fica reservado no caixa. Ele responde em até 12h (até "+fmt(r.sent+12*H)+"). Você acompanha em Mercado > Suas propostas.";
   if(typeof save==="function")save()}catch(e){logE(e)}};
 /* resposta do clube, quando chega a hora */
 function tick(X){if(!OL(X))return;const car=X.car,s=st(car),t=now();let ch=false;
  s.recs.forEach(r=>{if(!r.live)return;
   if(r.wait&&t>=r.at){r.wait=false;const keep=typeof NG!=="undefined"?NG:null;
    try{resolving=true;NG=clone(r.ng);_oc(X,r.v);r.ng=clone(NG)}catch(e){logE(e)}finally{resolving=false;NG=keep}
    const g=r.ng;if(g.stage==="jog"){r.st="aceita";r.msg="O "+r.club+" aceitou "+money(r.v)+". Falta acertar com o jogador.";r.turnEnd=t+12*H}
    else if(g.stage==="clube"&&g.counter){r.st="contra";r.msg="O "+r.club+" pediu "+money(g.counter)+".";r.turnEnd=t+12*H}
    else{r.st="recusada";r.live=false;r.msg=g.msg||("O "+r.club+" recusou.")}
    try{typeof OLAPI!=="undefined"&&OLAPI.emit("resposta",{chave:r.key,estado:r.st})}catch(e){}note(X,"Resposta do "+r.club+" sobre "+r.name+": "+r.msg);ch=true;return}
   if(!r.wait&&(r.turnEnd&&t>=r.turnEnd||t-r.t0>=OLRG.NEG.life)){r.live=false;r.st="vencida";r.msg="Passou o prazo e o negócio caiu.";note(X,"A negociação por "+r.name+" com o "+r.club+" venceu.");ch=true}
   else if(r.wait&&t-r.t0>=OLRG.NEG.life+12*H){r.live=false;r.st="vencida";ch=true}});
  if(!OLRG.winOf(t).open)s.recs.forEach(r=>{if(r.live&&!r.wait){r.live=false;r.st="vencida";r.msg="A janela fechou.";ch=true}});
  if(ch&&typeof save==="function")save()}
 globalThis.OL248={tick,st};
 const _cu=olCatchUp;olCatchUp=function(X){const n=_cu.apply(this,arguments);try{tick(X)}catch(e){logE(e)}return n};
 /* fechou com o jogador: conta a contratação, o par de clubes e marca a janela */
 const _nf=ngFecha;ngFecha=function(X,sal){const g=typeof NG!=="undefined"&&NG?{id:NG.id,club:NG.club,key:NG.key}:null;const err=_nf.apply(this,arguments);
  try{if(!err&&g&&OL(X)){const car=X.car,s=st(car),w=winId();s.buy[w]=(s.buy[w]||0)+1;pairAdd(car,g.club);const p=squad(X).find(q=>q.id===g.id);if(p)p.bw=w;
   const r=s.recs.find(x=>x.key===g.key);if(r){r.live=false;r.st="fechada";r.msg="Contratado."}try{typeof OLAPI!=="undefined"&&OLAPI.emit("fechou",{id:g.id,clube:g.club,janela:w})}catch(e){}}}catch(e){logE(e)}return err};
 /* contratação rápida no online: vira proposta no valor pedido */
 const _ca=clubAct;clubAct=function(a,v,b){
  try{if(OL(S)&&a==="mFast"&&typeof mk!=="undefined"&&mk.sel!=null){const it=mkList(S,mk.src).find(x=>x.p.id===mk.sel);if(!it)return true;const err=ngStart(S,it.s||mk.src,it.p.id);if(err){fmsg=err;render();return true}
    if(NG.stage==="clube")ngOfertaClube(S,NG.ask);render();return true}
   if(OL(S)&&a==="ng248"){const r=st(S.car).recs.find(x=>x.key===v);if(r&&r.live&&!r.wait){NG=clone(r.ng);NG.key=r.key;NG.msg=r.msg;render()}return true}
   if(OL(S)&&a==="ng248x"){const r=st(S.car).recs.find(x=>x.key===v);if(r&&r.live){r.live=false;r.st="desistiu";r.msg="Você desistiu.";save()}render();return true}
   /* venda: travas */
   if(OL(S)&&(a==="bidOk"||a==="mSellOk")){const car=S.car,i=b&&b.dataset?+b.dataset.i:NaN,bd=a==="bidOk"?(car.bids||[])[i]:null,id=bd?bd.id:(b&&b.dataset&&b.dataset.id?+b.dataset.id:mk&&mk.sel),p=squad(S).find(q=>q.id===id);
    if(p){const s=st(car),err=OLRG.checkSell({now:now(),boughtWindow:p.bw,sellsInWindow:s.sell[winId()]||0,pairDealsSeason:bd?pairN(car,bd.club):0});if(err){fmsg=err;render();return true}
     const n0=squad(S).length,r=_ca.apply(this,arguments);if(squad(S).length<n0){const w=winId();s.sell[w]=(s.sell[w]||0)+1;try{typeof OLAPI!=="undefined"&&OLAPI.emit("venda",{id,clube:bd?bd.club:"mercado",janela:w})}catch(e){}if(bd)pairAdd(car,bd.club);save()}return r}}}catch(e){logE(e)}
  return _ca.apply(this,arguments)};
 /* Mercado: suas propostas */
 const _vh=V.hub;V.hub=function(){try{if(OL(S))tick(S)}catch(e){logE(e)}let h=_vh.apply(this,arguments);
  try{if(OL(S)&&htab==="merc"){const car=S.car,s=st(car),L=s.recs.filter(r=>r.live||now()-(r.sent||r.t0)<24*H).slice(0,6),w=winId(),rz=res(car);
   const lim=`<span class="small muted">Nesta janela: ${s.buy[w]||0} de ${OLRG.NEG.maxBuy} contratações, ${s.sell[w]||0} de ${OLRG.NEG.maxSell} vendas.${rz>0?" Reservado em propostas: "+money(rz)+".":""}</span>`;
   const it=L.map(r=>{const tag=r.wait?`aguardando, responde até ${fmt(r.sent+12*H)}`:r.st==="contra"?`contraproposta, você tem ${left(r.turnEnd)}`:r.st==="aceita"?`aceita, acerte com o jogador em ${left(r.turnEnd)}`:r.st;
     const bt=r.live&&!r.wait?`<button class="chip" data-act="ng248" data-v="${r.key}">Continuar</button>`:"";const bx=r.live?`<button class="chip" data-act="ng248x" data-v="${r.key}">Desistir</button>`:"";
     return `<div class="ng248i"><div><b>${esc(r.name)}</b> <span class="small muted">· ${esc(r.club)} · ${money(r.v)}</span><br><span class="small">${esc(tag)}</span>${r.msg?`<br><span class="small muted">${esc(r.msg)}</span>`:""}</div><div class="row" style="gap:6px">${bt}${bx}</div></div>`}).join("");
   const card=`<div class="card ng248"><b>Suas propostas</b>${lim}${it||`<span class="small muted">Nenhuma negociação aberta. Proposta vale 2 dias; o clube responde em até 12h.</span>`}</div>`;
   const j=h.indexOf('<div class="card win246');if(j>=0){const e=h.indexOf("</div>",h.indexOf("</span>",h.indexOf("Janelas do mês",j)))+6;h=h.slice(0,e)+card+h.slice(e)}}}catch(e){logE(e)}return h};
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const s=document.createElement("style");s.textContent=`.ng248{display:flex;flex-direction:column;gap:6px}.ng248i{display:flex;justify-content:space-between;gap:8px;align-items:center;padding:8px 0;border-top:1px solid rgba(255,255,255,.08)}`;document.head.appendChild(s)}}catch(e){}
})();
