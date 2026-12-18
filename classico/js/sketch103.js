/* sketch 103 (06/dez): status sempre à vista, pré-jogo e ficha no visual novo, mercado mais real.
   1) Ícones de status em todo lugar que aparece jogador seu (lista do elenco e campinho): lesão, suspensão, cansaço,
      quer sair, emprestado, promessa, contrato acabando.
   2) Pré-jogo e telas de fim de jogo/temporada da Carreira no tema escuro; prévia do jogo no topo do pré-jogo.
   3) Mercado: último dia da janela (corrida de propostas, quem não responder perde), contrato no último ano
      (o clube vende mais barato pra não perder de graça), cláusula de venda futura (na negociação, sketch 98)
      e repasse dela quando você vende. */

/* ---------- 1. status ---------- */
const STI={les:['#E2786B','Lesão','<path d="M12 5 V19 M5 12 H19" stroke-width="3.2"/>'],sus:['#E2786B','Suspenso','<rect x="8" y="4" width="9" height="15" rx="1.5" fill="currentColor" stroke="none" transform="rotate(8 12 12)"/>'],
  can:['#F2C230','Cansado','<rect x="3" y="8" width="16" height="9" rx="2"/><path d="M21 11 V14"/><rect x="5" y="10" width="4" height="5" fill="currentColor" stroke="none"/>'],
  sai:['#E2786B','Quer sair','<path d="M14 5 H19 V19 H14 M4 12 H14 M10 8 L14 12 L10 16"/>'],emp:['#9FD7B6','Emprestado','<path d="M4 9 H18 L15 6 M20 15 H6 L9 18"/>'],
  pro:['#6FD39A','Promessa','<path d="M12 4 L14.4 9 L20 9.6 L15.8 13.3 L17 19 L12 16 L7 19 L8.2 13.3 L4 9.6 L9.6 9 Z" fill="currentColor" stroke="none"/>'],
  ctr:['#C9D1CB','Contrato acaba este ano','<circle cx="12" cy="12" r="8"/><path d="M12 7 V12 L15 14"/>']};
function stKeys(p){const y=S&&S.car?S.car.year:0,k=[];if(p.unav>0)k.push(/susp/.test(p.why||"")?"sus":"les");else if(p.sta!=null&&p.sta<70)k.push("can");
  if(p.qs===y)k.push("sai");if(p.lin)k.push("emp");if(typeof isProm==="function"&&isProm(p))k.push("pro");if(p.ct!=null&&p.ct<=1&&!p.lin)k.push("ctr");return k}
function stIcH(p,max){const k=stKeys(p).slice(0,max||4);if(!k.length)return "";
  return `<i class="stIc">${k.map(x=>`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${STI[x][0]}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${STI[x][1]}" style="color:${STI[x][0]}"><title>${STI[x][1]}</title>${STI[x][2]}</svg>`).join("")}</i>`}
function stDecor(h){if(!S||!S.car)return h;const by=new Map(squad(S).map(p=>[String(p.id),p]));
  h=h.replace(/(data-act="rSel" data-id="(\d+)"><b class="pkn">[^<]*<\/b><span class="eln"><b>[^<]*)(<\/b>)/g,(m,a,id,c)=>{const p=by.get(id);return p?a+stIcH(p)+c:m});
  h=h.replace(/(data-act="rSel" data-id="(\d+)"[^>]*>(?:(?!<\/button>)[\s\S])*?<span class="nm">[^<]*)(<\/span>)/g,(m,a,id,c)=>{const p=by.get(id);return p?a+stIcH(p,2)+c:m});
  return h}
const STLEG=`<p class="stLeg small muted">${Object.keys(STI).map(k=>`<span>${stIcH({unav:k==="les"||k==="sus"?1:0,why:k==="sus"?"suspenso":"",sta:k==="can"?50:100,qs:k==="sai"?-1:0,lin:k==="emp",age:k==="pro"?19:30,pot:k==="pro"?90:0,ovr:60,ct:k==="ctr"?1:5}).replace('<i class="stIc">','<i class="stIc">')} ${STI[k][1]}</span>`).join("")}</p>`;
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(S&&S.car){h=stDecor(h);if(htab==="elenco"&&/stIc/.test(h)){const k=h.indexOf('<div class="nvOld">');const i=h.indexOf('<div class="card',k>=0?k:0);if(i>=0)h=h.slice(0,i)+`<div class="card stLegC">${STLEG}</div>`+h.slice(i)}}}catch(e){logE(e)}return h}}
if(typeof V.pre==="function"){const _vp=V.pre;V.pre=function(){let h=_vp.apply(this,arguments);try{if(S&&S.car)h=stDecor(h)}catch(e){logE(e)}return h}}

/* ---------- 2. pré-jogo e fim de jogo no visual novo ---------- */
const NVSCR=["pre","sumula","report","cfim","janela","renov","pens"];
/* 06/dez: o visual novo vale pro jogo inteiro (Copa, Temporada, online, loja, boas-vindas); só a partida e o sorteio ficam no estilo próprio deles */
const NVOFF=["match","draft"];
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document!=="undefined"&&document.body)document.body.classList.toggle("nv",!NVOFF.includes(scr))}catch(e){}return r}}
function preStakeH(S){const car=S.car,T=S.season;if(!T)return "";const ev=seasonEvent(T,S);if(!ev)return "";const st=standing(T),me=st.findIndex(c=>c.me)+1;
  let opp=null;try{opp=ev.type==="liga"?T.tab[eventOpp(T,ev)]:null}catch(e){}const op=opp?st.indexOf(opp)+1:0,hm=isHome(S,ev),f=fanOf(car),s=car.fxS||0;
  const L=[];if(op){const dp=(opp.pts||0)-(st[me-1].pts||0);L.push(me===1&&dp>=-3?"Ganhar abre vantagem na ponta.":dp>0&&dp<=3?"Vencendo, você passa o "+opp.name+".":op<=4&&me>4?"Jogo contra quem está em cima: dá pra encostar.":me>st.length-4?"Ponto aqui vale muito na briga lá embaixo.":"Três pontos que contam na tabela.")}
  else L.push(evLabel(ev)+": "+(T.ko&&T.ko[ev.type]?"passar de fase vale "+money(koPrize(car,ev.type,ev.stage))+".":"jogo de copa."));
  if(hm===true)L.push("Em casa, com a torcida "+fanTxt(f).toLowerCase()+".");else if(hm===false)L.push("Fora de casa: o empurrão é deles.");
  if(s>=3)L.push("Seu time vem de "+pl(s,"vitória","vitórias")+" seguidas.");else if(s<=-3)L.push("Seu time vem de "+pl(-s,"derrota","derrotas")+": a pressão é grande.");
  const out=squad(S).filter(p=>p.unav>0);if(out.length)L.push("Fora: "+out.map(p=>p.name+" ("+p.why+")").join(", ")+".");
  return `<div class="card preStk"><small>O que está em jogo</small>${L.map(t=>`<p>${esc(t)}</p>`).join("")}</div>`}
if(typeof V.pre==="function"){const _vp2=V.pre;V.pre=function(){let h=_vp2.apply(this,arguments);try{if(S&&S.car){const c=preStakeH(S);const i=h.indexOf('<div class="card');h=i>=0?h.slice(0,i)+c+h.slice(i):c+h}}catch(e){logE(e)}return h}}

/* ---------- 3. mercado ---------- */
/* contrato no último ano: o clube prefere vender barato a perder de graça */
const ctLast=p=>p.ct!=null?p.ct<=1:(((p.id||0)*7+3)%6===0&&(p.age||25)>=23);
const CTDESC=0.62;
{const _m0=mkList0;mkList0=function(S,src){const L=_m0.apply(this,arguments);try{if(src!=="free")L.forEach(x=>{if(ctLast(x.p)){x.price*=CTDESC;x.ctEnd=true}})}catch(e){logE(e)}return L}}
/* último dia da janela: corrida de propostas; o que não for respondido some quando a janela fecha */
function winLast(S){const wi=winInfo(S);if(!wi.open||!/até a rodada (\d+)/.test(wi.txt))return false;const lr=+RegExp.$1,ev=S.season.cal.slice(S.season.step).find(e=>e.type==="liga");return !!ev&&ev.r+1>=lr}
{const _cr=carRound;carRound=function(S,T,M,ev){const car=S&&S.car,had=car?(car.bids||[]).length:0;const r=_cr.apply(this,arguments);try{if(!car)return r;
  if(winLast(S)&&car.wlY!==car.year+"-"+(car.mvR||0)){car.wlY=car.year+"-"+(car.mvR||0);const sq=squad(S).filter(p=>!(car.bids||[]).some(b=>b.id===p.id)&&!p.lin).sort((a,b)=>b.ovr-a.ovr),n=Math.min(2,Math.max(0,sq.length-MINSQ));const news=[];
    for(let i=0;i<n;i++){const p=sq[R(0,Math.min(4,sq.length-1))];if(!p||(car.bids||[]).some(b=>b.id===p.id))continue;const club=Math.random()<0.5&&typeof forBid==="function"?forBid(car):pick(car.world[Math.max(0,car.div-1)].filter(c=>c.n!==car.me)).n;
      const price=cval(p)*(1.05+Math.random()*0.35);car.bids=(car.bids||[]).concat([{id:p.id,club,price,kind:"ultima",dl:1}]).slice(-6);news.push("Último dia: o "+club+" fez uma proposta relâmpago por "+p.name+" ("+money(price)+"). Responde agora ou ela cai.")}
    const riv=(car.mnews||[]);if(news.length)car.note=(car.note||"")+" "+news.join(" ")}
  if(!winInfo(S).open&&had){const lost=(car.dlLost||0);car.dlLost=lost}}catch(e){logE(e)}return r}}
/* cláusula de venda futura: quando você vende, a parte combinada vai pro clube de origem */
function soRep(S,p,c0){const car=S.car;if(!p||!p.sellOn)return;const d=car.cash-c0;if(d<=0)return;const v=d*p.sellOn.pct/100;car.cash-=v;car.note=(car.note||"")+" "+p.sellOn.pct+"% da venda de "+p.name+" ("+money(v)+") foi pro "+p.sellOn.c+", pela cláusula de venda futura.";delete p.sellOn}
{const _cs=carSell;carSell=function(S,id){const p=squad(S).find(x=>x.id===id),c0=S.car.cash;const r=_cs.apply(this,arguments);try{if(!r)soRep(S,p,c0)}catch(e){logE(e)}return r}}
{const _ba=bidAns;bidAns=function(S,i,ok){const b=(S.car.bids||[])[i],p=b&&squad(S).find(x=>x.id===b.id),c0=S.car.cash;const r=_ba.apply(this,arguments);try{if(ok&&p&&!squad(S).includes(p))soRep(S,p,c0)}catch(e){logE(e)}return r}}
/* telas do mercado: aviso de contrato no fim e de proposta relâmpago */
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(S&&S.car&&htab==="merc"){
    if(typeof mk!=="undefined"&&mk.sel!=null){const it=mkList(S,mk.src).find(x=>x.p.id===mk.sel);if(it&&it.ctEnd)h=h.replace(/(<button class="btn" data-act="mBuy")/,`<p class="small ctEnd"><b>Contrato no último ano:</b> o ${esc(it.club)} vende mais barato pra não perder de graça no fim do ano.</p>$1`)}
    if(winLast(S))h=h.replace('<div class="card','<div class="card wlC"><b>Último dia da janela.</b> Proposta que ficar sem resposta cai quando a janela fechar, e quem não fechar agora só na próxima janela.</div><div class="card')}
  if(S&&S.car&&htab==="merc"&&(S.car.bids||[]).some(b=>b.kind==="ultima"))h=h.replace(/(Proposta[s]? pelos seus jogadores)/,"$1 · relâmpago no último dia")}catch(e){logE(e)}return h}}
/* nada de nome real: a camisa de estampa de folhas se chama Folhagem */
try{LJC.forEach(x=>{if(x.n==="Palmeiras")x.n="Folhagem"})}catch(e){}
