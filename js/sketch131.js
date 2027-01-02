/* sketch 131 (08/dez): monetização da Carreira offline nos momentos certos + negociação na venda.
   Regra: nunca pagar pra ganhar título. O que se vende é tempo, alívio e estilo, sempre com limite.
   1) Lesão: anúncio adianta 1 jogo da volta (uma vez por lesão); tratamento intensivo (compra) cura na hora,
      no máximo 2 por temporada.
   2) Moral: "Churrasco do grupo" com anúncio, +1 de moral pro elenco, uma vez por rodada.
   3) Verba relâmpago: anúncio de patrocinador com a janela aberta, uma vez por janela.
   4) Camisa: escolher entre as 3 da diretoria segue grátis; montar a sua vira o Criador de camisa (compra única).
      No teste fica liberado (KIT_PAGO=false).
   5) Proposta pelos seus jogadores: dá pra pedir mais (+10%, +20%, +35%). O clube aceita, faz contraproposta
      (meio-termo ou 70% agora + 30% de uma venda futura) ou desiste. Até 2 pedidos por proposta. */
const KIT_PAGO=false,LESBUY=2;
const isPrem131=()=>{try{return typeof ljLoad==="function"&&ljLoad().prem}catch(e){return false}};
function rw131(k,give){if(typeof rwAd==="function")rwAd(k,give);else give()}
const mon131=car=>(car.mon&&car.mon.y===car.year)?car.mon:(car.mon={y:car.year,les:0,rd:-1,win:null});

/* ---------- 1. lesão ---------- */
function lesH(S,p){const car=S.car,m=mon131(car);if(!(p.unav>0&&/lesão/.test(p.why||"")))return "";
  return `<div class="kv lesC"><b>Departamento médico:</b> ${pl(p.unav,"jogo","jogos")} fora.
   ${!p.lesAd?`<button class="chip" data-act="lesAd" data-id="${p.id}">${isPrem131()?"Premium: adiantar 1 jogo":"Assistir anúncio: adiantar 1 jogo"}</button>`:""}
   ${m.les<LESBUY?(typeof M207!=="undefined"&&M207.armBtn?M207.armBtn("lesBuy",p.id,"les","Tratamento intensivo")+`<span class="small muted"> ${LESBUY-m.les} de ${LESBUY} no ano</span>`:`<button class="chip" data-act="lesBuy" data-id="${p.id}">Tratamento intensivo: até 3 jogos antes</button><span class="small muted"> ${LESBUY-m.les} de ${LESBUY} no ano</span>`):`<span class="small muted"> tratamento intensivo já usado ${LESBUY} vezes este ano</span>`}</div>`}
{const _fh=fichaH;fichaH=function(p){let h=_fh.apply(this,arguments);try{if(S&&S.car&&squad(S).includes(p)){const c=lesH(S,p);if(c){const k=h.lastIndexOf("</div>");h=h.slice(0,k)+c+h.slice(k)}}}catch(e){logE(e)}return h}}

/* ---------- 2 e 3. moral e verba ---------- */
function boostH(S){const car=S.car,T=S.season,m=mon131(car),wi=typeof winInfo==="function"?winInfo(S):{open:false},wk=car.year+":"+(wi.open?(T.cal.slice(0,T.step).filter(e=>e.type==="liga").length<12?"j1":"j2"):"x");
  const can1=m.rd!==T.step,can2=wi.open&&m.win!==wk,v=Math.round(Math.max(car.cota||0,(car.cash0||0)*0.04)*0.5);if(!can1&&!can2)return "";
  return `<div class="card bstC"><b>Uma ajudinha</b><div class="row" style="margin-top:6px;gap:6px">${can1?`<button class="chip" data-act="bstMor">Churrasco do grupo: moral +1 ${isPrem131()?"(Premium)":"(anúncio)"}</button>`:""}${can2&&v>0?`<button class="chip" data-act="bstCash" data-v="${wk}">Patrocinador relâmpago: ${money(v)} ${isPrem131()?"(Premium)":"(anúncio)"}</button>`:""}</div></div>`}

/* ---------- 5. negociação ---------- */
function bidMax(S,b,p){return cval(p)*(b.kind==="fora"?1.9:b.kind==="rumor"?1.5:1.45)*(b.wants?1:1.1)}
function bidAsk(S,i,x){const car=S.car,b=(car.bids||[])[i];if(!b)return "";const p=squad(S).find(q=>q.id===b.id);if(!p)return "";b.neg=(b.neg||0)+1;b.p0=b.p0||b.price;
  const ask=b.price*(1+x),mx=bidMax(S,b,p);b.alt=null;
  if(ask<=mx*0.9){b.price=ask;return "O "+b.club+" topou: "+money(ask)+" por "+p.name+"."}
  if(ask<=mx*1.15){b.alt={mid:(b.price+ask)/2,pct:ask*0.7};return "O "+b.club+" achou caro e voltou com duas propostas."}
  if(Math.random()<0.5){car.bids.splice(i,1);if(b.wants)p.sad=true;return "O "+b.club+" desistiu do negócio."+(b.wants?" "+p.name+" queria ir e ficou chateado.":"")}
  return "O "+b.club+" não subiu nada e mantém "+money(b.price)+"."}
{const _ba=bidAns;bidAns=function(S,i,ok){const car=S.car,b=(car.bids||[])[i],p=b&&squad(S).find(q=>q.id===b.id);const r=_ba.apply(this,arguments);
  try{if(ok&&b&&b.keep&&p){(car.sellOn=car.sellOn||[]).push({n:p.name,pct:b.keep,club:b.club,y:car.year,v:b.price/0.7});return r+" Você ficou com "+b.keep+"% de uma venda futura dele."}}catch(e){logE(e)}return r}}
/* venda futura: a cada virada de ano, chance do clube revender e você receber a sua parte */
{const _ce=carEnd;carEnd=function(S){const r=_ce.apply(this,arguments);try{const car=S.car,L=car.sellOn||[];if(L.length){const keep=[];L.forEach(x=>{if(car.year-x.y>=1&&Math.random()<0.3){const v=Math.round((x.v||0)*(1.1+Math.random()*0.5)*x.pct/100);car.cash+=v;bibNews(car,"O "+x.club+" revendeu "+x.n+": "+x.pct+"% da venda, "+money(v)+", caem no caixa do "+car.me)}else keep.push(x)});car.sellOn=keep.slice(-8)}}catch(e){logE(e)}return r}}

/* ---------- telas ---------- */
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(!S||!S.car||!S.season||S.car.job)return h;const car=S.car;/* 21/dez: no online também dá pra pedir mais pela venda (antes era só offline) */
  if(htab==="elenco"&&!car.ol){const c=boostH(S);if(c)h=nvTop128(h,c)}
  if(htab==="merc"&&mk.tab==="bids")h=h.replace(/(<button class="chip" data-act="bidNo" data-i="(\d+)">Recusar<\/button><\/div>)/g,(m0,a,i)=>{const b=(car.bids||[])[+i];if(!b)return m0;
    let x=`<div class="ngR">`;if(b.alt)x+=`<div class="small" style="margin-bottom:6px">Contraproposta do ${esc(b.club)}:</div><div class="grid2"><button class="chip" data-act="bidAlt" data-i="${i}" data-v="mid">${money(b.alt.mid)} à vista</button><button class="chip" data-act="bidAlt" data-i="${i}" data-v="pct">${money(b.alt.pct)} agora + 30% de uma venda futura</button></div>`;
    else if((b.neg||0)<2)x+=`<div class="small" style="margin-bottom:6px">Pedir mais${b.neg?" (última chance)":""}:</div><div class="row" style="gap:6px"><button class="chip" data-act="bidAsk" data-i="${i}" data-v="0.1">+10%</button><button class="chip" data-act="bidAsk" data-i="${i}" data-v="0.2">+20%</button><button class="chip" data-act="bidAsk" data-i="${i}" data-v="0.35">+35%</button></div>`;
    else x+=`<div class="small muted">Já negociou o que dava. Agora é aceitar ou recusar.</div>`;return a+x+`</div>`});
  if(KIT_PAGO===false)h=h.replace(/<summary><b>Montar a minha<\/b><\/summary>/,'<summary><b>Montar a minha</b> <span class="small muted">Criador de camisa, compra única no app (liberado no teste)</span></summary>')}catch(e){logE(e)}return h}}
{const _c=clubAct;clubAct=function(a,v,b){const car=S&&S.car;if(!car)return _c.apply(this,arguments);const id=b&&b.dataset?+b.dataset.id:NaN,i=b&&b.dataset?+b.dataset.i:NaN;
  if(a==="lesAd"){const p=squad(S).find(x=>x.id===id);if(p&&!p.lesAd)rw131("les",()=>{p.lesAd=1;p.unav=Math.max(0,p.unav-1);if(!p.unav){p.why="";p.hurt=false}fmsg=p.unav?p.name+" volta 1 jogo antes: faltam "+pl(p.unav,"jogo","jogos")+".":p.name+" está liberado!";if(typeof save==="function")save();render()});return true}
  if(a==="lesBuy"){const p=squad(S).find(x=>x.id===id),m=mon131(car);if(p&&m.les<LESBUY){m.les++;const off=S.car&&!S.car.ol;p.unav=off?Math.max(0,p.unav-3):0;/* 356: lesão grave não some com moeda, encurta 3 jogos */if(!p.unav){p.why="";p.hurt=false;p.injN=0}fmsg="Tratamento intensivo: "+p.name+(p.unav?" volta 3 jogos antes: faltam "+pl(p.unav,"jogo","jogos")+".":" está liberado pro próximo jogo.");if(typeof save==="function")save()}render();return true}
  if(a==="bstMor"){const m=mon131(car),T=S.season;if(m.rd!==T.step)rw131("mor",()=>{m.rd=T.step;squad(S).forEach(p=>{p.moral=clamp((p.moral||0)+1,-5,5)});fmsg="Churrasco do grupo: todo mundo com a moral 1 ponto acima.";if(typeof save==="function")save();render()});return true}
  if(a==="bstCash"){const m=mon131(car);if(m.win!==v){const val=Math.round(Math.max(car.cota||0,(car.cash0||0)*0.04)*0.5);rw131("cash",()=>{m.win=v;car.cash+=val;fmsg="Patrocinador relâmpago: "+money(val)+" no caixa.";if(typeof save==="function")save();render()})}return true}
  if(a==="bidAsk"){fmsg=bidAsk(S,i,+v);if(typeof save==="function")save();render();return true}
  if(a==="bidAlt"){const bd=(car.bids||[])[i];if(bd&&bd.alt){if(v==="mid")bd.price=bd.alt.mid;else{bd.price=bd.alt.pct;bd.keep=30}bd.alt=null;bd.neg=2;fmsg="Fechado o formato. Agora é só aceitar a proposta.";if(typeof save==="function")save()}render();return true}
  return _c.apply(this,arguments)}}
try{if(typeof document!=="undefined"){const st=document.createElement("style");st.textContent=`.ngR{margin-top:10px;padding-top:10px;border-top:1px solid rgba(127,127,127,.25)}.lesC .chip{margin:6px 6px 0 0}.bstC .chip{flex:1 1 45%}`;document.head.appendChild(st)}}catch(e){}
