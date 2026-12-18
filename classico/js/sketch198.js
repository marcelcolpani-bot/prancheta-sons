/* sketch 198 (Lote 2, mercado e jogadores): propostas pelos seus jogadores com lógica, recém-contratado blindado,
   insatisfação proporcional.
   1) Janela: cada janela tem uma chave (ano + 1ª ou 2ª). Quem chegou ao elenco nesta janela fica blindado:
      nenhum clube faz proposta, e ele não fica insatisfeito. Única exceção: um clube grande de fora paga a
      multa de 10x o valor. É raro (craque recém-chegado), e o jogador decide se quer ir.
   2) Comprador com motivo: proposta de clube da liga só vem de quem PRECISA da posição (o titular dele ali é pior)
      e tem dinheiro (caixa do clube, sketch 199). Se ninguém precisa, não tem proposta.
   3) Prazo: proposta sem resposta caduca depois de 3 jogos ("o clube desistiu de esperar").
   4) Querer sair não é automático: depende do passo (clube de fora/divisão de cima pesa mais), idade,
      se ele é titular, aumento de salário e perfil. A proposta mostra se ele quer ir e por quê.
   5) Insatisfação proporcional ao caso, em 3 níveis:
      leve: rende 1,5% menos por 5 jogos; média: 3% por 10 jogos; forte: 5% por 20 jogos.
      Pesa: o tamanho do passo que ele perdeu, o valor da proposta, idade (última chance de contrato grande),
      se ele joga pouco e o perfil (ambicioso e mercenário sentem mais, leal quase nada).
      A insatisfação passa sozinha no fim do prazo, ou antes, numa conversa (sketch 200). */
var M198={};
(function(){
 if(typeof mkBids!=="function"||typeof bidAns!=="function")return;
 /* ---------- janela e chegada ---------- */
 function wins(T){return T.nr>15?[[1,5],[15,18]]:[[1,3],[8,9]]} /* mesmas janelas do winInfo */
 function rnd(S){const T=S.season,ev=T.cal.slice(T.step).find(e=>e.type==="liga");return ev?ev.r+1:null}
 function wkey(S){try{const car=S.car;if(!car||!S.season)return null;if(car.phase&&car.phase!=="season")return "pre";const r=rnd(S);if(r==null)return null;
  try{if(typeof preOf==="function"&&preOf(car,S.season))return car.year+":a";if(typeof brkOf==="function"&&brkOf(car,S.season))return car.year+":b"}catch(e){}
  const W=wins(S.season),i=W.findIndex(w=>r>=w[0]&&r<=w[1]);if(i>=0)return car.year+":"+(i===0?"a":"b");
  /* janela aberta por outro caminho: antes da metade é a 1ª, depois a 2ª */
  if(winInfo(S).open){const T=S.season;return car.year+":"+(r<=Math.max(1,(T.brkW!=null?T.brkW:Math.round((T.nr||30)/2)))?"a":"b")}return null}catch(e){return null}}
 M198.wins=wins;M198.rnd=rnd;
 window.wkey198=wkey;M198.wkey=wkey;
 function arrSync(S){try{const car=S.car;if(!car||car.ol)return;const sq=squad(S),k=wkey(S);
  if(!car.kid){car.kid=sq.map(p=>p.id);return}
  const known=new Set(car.kid);sq.forEach(p=>{if(known.has(p.id))return;const base=(p.log||[]).some(l=>/subiu da base/.test(l[1]||""));if(!base)p.arr=k||"pre"});car.kid=sq.map(p=>p.id)}catch(e){}}
 window.arrSync198=arrSync;M198.arrSync=arrSync;
 function bh(S){const car=S.car,k=wkey(S)||"x";if(!car.bh||car.bh.k!==k)car.bh={k,ref:{},n:{}};return car.bh}
 const blind=(S,p)=>{const k=wkey(S);return !!(p&&p.arr&&k&&p.arr===k)};
 window.blind198=blind;M198.blind=blind;
 const _cb=carBuy;carBuy=function(S){const r=_cb.apply(this,arguments);arrSync(S);return r};
 const _cs=carSeason;carSeason=function(S){const r=_cs.apply(this,arguments);try{arrSync(S);squad(S).forEach(p=>{if(p.arr==="pre")p.arr=S.car.year+":a"});squad(S).forEach(p=>{p.prM=null;if(p.sad){p.sadL=2;p.sadN=SADL[2].n;p.sadW="pediu aumento e não ganhou";p.sadY=S.car.year}else{p.sadL=0;p.sadN=0;p.sadW=""}})}catch(e){}return r};

 /* ---------- querer sair ---------- */
 const isTit=(S,p)=>S.slots.some(z=>z.p===p);
 function wantP(S,b,p){const pf=pfOf(p),a=p.age||26,tit=isTit(S,p),why=[];
  let w=b.multa?0.7:b.kind==="fora"?0.62:b.kind==="acima"?0.55:0.18;
  if(b.kind==="fora")why.push("clube grande de fora");if(b.kind==="acima")why.push("divisão de cima");
  if(!tit){w+=0.18;why.push("joga pouco")}else w-=0.08;
  if(a<=24){w+=0.08}else if(a>=31){w-=0.1}else if(a>=28&&b.kind==="fora"){w+=0.08;why.push("última chance de contrato grande")}
  if(b.sal&&b.sal>1.15){w+=0.1;why.push("salário maior")}
  w+=({A:0.12,M:0.15,L:-0.4,V:-0.05,E:0})[pf]||0;if(pf==="A")why.push("ambicioso");if(pf==="M")why.push("pensa no salário");if(pf==="L")why.push("leal ao clube");
  return {p:clamp(w,0.03,0.95),why}}
 /* ---------- comprador com necessidade e dinheiro ---------- */
 function needOf(row,pos){try{const O=row.team;const st=(O.slots||[]).filter(z=>z.p&&(z.pos===pos||(z.p.pos||[])[0]===pos));if(!st.length)return null;
   return st.map(z=>z.p.ovr).sort((a,b)=>a-b)[0]}catch(e){return null}}
 function leagueBuyer(S,p,price){const car=S.car,T=S.season,pos=p.pos[0];
  const L=T.tab.filter(r=>!r.me&&r.team&&r.team.roster).map(r=>({r,w:needOf(r,pos)})).filter(x=>x.w!=null&&x.w<p.ovr-1&&(typeof M199!=="undefined"&&M199.clubCash?M199.clubCash(car,x.r.name)>=price:true));
  if(!L.length)return null;L.sort((a,b)=>(p.ovr-b.w)-(p.ovr-a.w)+(Math.random()-0.5)*3);return L[0]}
 const _mb=mkBids;mkBids=function(S){arrSync(S);let out=_mb.apply(this,arguments);
  try{const car=S.car;if(!car||car.ol)return out;const sq=squad(S);
   out=out.filter(b=>{const p=sq.find(q=>q.id===b.id);if(!p||blind(S,p))return false;
    if(b.kind==="rival"){const x=leagueBuyer(S,p,b.price);if(!x)return false;b.club=x.r.name;b.need=x.w}
    b.exp=(car.played||0)+3;const w=wantP(S,b,p);b.wants=b.wants===false&&pfOf(p)==="L"?false:Math.random()<w.p;b.wantP=w.p;b.why=w.why;b.v0=cval(p);return true});
   /* multa de 10x: craque recém-chegado, clube grande de fora */
   const top=sq.slice().sort((a,b)=>b.ovr-a.ovr).slice(0,5);
   sq.filter(p=>blind(S,p)&&top.includes(p)&&p.pos[0]!=="GOL").forEach(p=>{if(Math.random()<(car.multaSeen?0.025:0.15)&&!out.some(o=>o.id===p.id)&&!(car.bids||[]).some(o=>o.id===p.id)){
    const b={id:p.id,club:forBid(car,1),price:cval(p)*10,kind:"fora",multa:true,exp:(car.played||0)+3,v0:cval(p)};const w=wantP(S,b,p);b.wants=Math.random()<w.p;b.wantP=w.p;b.why=["pagaram a multa"].concat(w.why);car.multaSeen=1;out.push(b)}})
  }catch(e){try{logE(e)}catch(x){}}
  return out};
 /* prazo das propostas */
 const _ct=carTick;carTick=function(S){arrSync(S);const car=S.car;
  try{if(car&&!car.ol&&car.bids&&car.bids.length){const pl=car.played||0,gone=car.bids.filter(b=>b.exp!=null&&pl>=b.exp);
    if(gone.length){car.bids=car.bids.filter(b=>!gone.includes(b));gone.forEach(b=>{const p=squad(S).find(q=>q.id===b.id);if(p)car.note=(car.note||"")+" O "+b.club+" cansou de esperar resposta por "+p.name+" e desistiu."})}}
   /* blindado não recebe proposta velha */
   if(car&&car.bids)car.bids=car.bids.filter(b=>{const p=squad(S).find(q=>q.id===b.id);return p&&(b.multa||!blind(S,p))})}catch(e){}
  const r=_ct.apply(this,arguments);
  try{if(car&&car.bids){const sq=squad(S),tabN=new Set(S.season.tab.filter(x=>!x.me).map(x=>x.name));
    car.bids=car.bids.filter(b=>{const p=sq.find(q=>q.id===b.id);if(!p||(!b.multa&&!b.prom&&blind(S,p)))return false;
     /* toda proposta de rival da liga passa por necessidade e caixa (rumor, último dia, quer sair, venda prometida) */
     if(tabN.has(b.club)&&b.need==null){const row=S.season.tab.find(x=>x.name===b.club),w=needOf(row,p.pos[0]),cash=typeof M199!=="undefined"?M199.clubCash(car,b.club):1e9;
      if(w!=null&&w<p.ovr-1&&cash>=b.price)b.need=w;else{const x=leagueBuyer(S,p,b.price);if(!x)return false;b.club=x.r.name;b.need=x.w}}
     if(b.wantP==null){const w=wantP(S,b,p);b.wants=b.prom?true:b.wants===false?false:Math.random()<w.p;b.wantP=w.p;b.why=w.why;b.v0=b.v0||cval(p)}
     if(b.exp==null&&!b.dl)b.exp=(car.played||0)+3;
     /* sem chuva: clube recusado não volta pelo mesmo jogador na janela; no máximo 2 propostas por jogador por janela; a 2ª só se for maior */
     const H=bh(S);if(!b.seen){const ref=H.ref[p.id]||{};if(ref.c&&ref.c.includes(b.club))return false;if((H.n[p.id]||0)>=2)return false;
      if(ref.max&&b.price<ref.max*1.1){if(b.prom||b.multa)b.price=ref.max*1.12;else return false}if(ref.max){b.up=1;b.why=["subiram a oferta"].concat(b.why||[])}
      b.seen=1;H.n[p.id]=(H.n[p.id]||0)+1}
     return true});
    /* um clube, uma proposta por jogador */
    const seen=new Set();car.bids=car.bids.filter(b=>{const k=b.id+"|"+b.club;if(seen.has(k))return false;seen.add(k);return true})}}catch(e){}
  return r};

 /* ---------- insatisfação proporcional ---------- */
 const SADL=[null,{pen:0.015,n:5,t:"leve"},{pen:0.03,n:10,t:"média"},{pen:0.05,n:20,t:"forte"}];
 window.SADL198=SADL;M198.SADL=SADL;
 function sadLevel(S,b,p){const pf=pfOf(p),a=p.age||26;let s=b?(b.multa?1.3:b.kind==="fora"?0.9:b.kind==="acima"?0.7:0.3):0.8;
  if(b&&b.v0)s+=clamp(b.price/b.v0-1,0,1)*0.6;
  if(a>=28&&a<=31)s+=0.2;if(!isTit(S,p))s+=0.3;
  s+=({A:0.3,M:0.35,L:-0.6,V:-0.1,E:0})[pf]||0;
  return s<1.15?1:s<1.85?2:3}
 function setSad(S,p,L,why){const x=SADL[L];p.sad=true;p.sadL=L;p.sadN=x.n;p.sadW=why||"";p.sadY=S.car.year;
  return "Ficou chateado ("+x.t+"): rende "+String(x.pen*100).replace(".",",")+"% menos nos próximos "+x.n+" jogos. Dá pra conversar com ele na ficha."}
 window.setSad198=setSad;M198.setSad=setSad;
 const fixMsg=(r,txt)=>String(r||"").replace(/ e ficou insatisfeito: rende 4% menos até o fim do ano\./," e ficou insatisfeito. "+txt).replace(/ queria ir e ficou chateado\./," queria ir. "+txt);
 const _ba=bidAns;bidAns=function(S,i,ok){const car=S.car,b=(car&&car.bids||[])[i],p=b&&squad(S).find(q=>q.id===b.id),was=!!(p&&p.sad);
  if(!ok&&b&&p&&blind(S,p)&&!b.multa){car.bids.splice(i,1);return "Proposta do "+b.club+" recusada. "+p.name+" acabou de chegar e nem pensa em sair."}
  try{if(b&&p&&!ok){const H=bh(S),x=H.ref[p.id]=H.ref[p.id]||{c:[],max:0};x.c.push(b.club);x.max=Math.max(x.max,b.price)}}catch(e){}
  let r=_ba.apply(this,arguments);
  try{if(p&&!ok&&p.sad&&!was){const L=sadLevel(S,b,p);r=fixMsg(r,setSad(S,p,L,"proposta do "+b.club))}
   if(p&&ok){p.sad=false;p.sadL=0;p.sadN=0}}catch(e){}
  return r};
 if(typeof bidAsk==="function"){const _bk=bidAsk;bidAsk=function(S,i,x){const car=S.car,b=(car&&car.bids||[])[i],p=b&&squad(S).find(q=>q.id===b.id),was=!!(p&&p.sad);
  let r=_bk.apply(this,arguments);try{if(p&&p.sad&&!was){const L=Math.max(1,sadLevel(S,b,p)-1);r=fixMsg(r,setSad(S,p,L,"negócio desfeito com o "+b.club))}}catch(e){}return r}}
 /* tudo que deixa alguém insatisfeito por outro caminho (promessa quebrada, renovação negada) entra com nível */
 function sadNorm(S){try{squad(S).forEach(p=>{if(p.sad&&!p.sadL){const L=p.prB?3:2;p.sadL=L;p.sadN=SADL[L].n;p.sadY=S.car.year}})}catch(e){}}
 window.sadNorm198=sadNorm;
 const _cr=carRec;carRec=function(S,M){sadNorm(S);const r=_cr.apply(this,arguments);
  try{const car=S.car;if(car&&!car.ol){sadNorm(S);squad(S).forEach(p=>{if(p.sad&&p.sadN>0){p.sadN--;if(p.sadN<=0){p.sad=false;p.sadL=0;car.note=(car.note||"")+" "+p.name+" virou a página e voltou a render normal."}}})}}catch(e){}
  return r};
 /* rendimento: troca os 4% fixos pelo nível */
 const _mu=mult;mult=function(T,s){const v=_mu.apply(this,arguments);try{const p=s&&s.p;if(p&&p.sad&&p.sadL&&SADL[p.sadL])return v*(1+0.04-SADL[p.sadL].pen)}catch(e){}return v};
 window.wantP198=wantP;window.sadLevel198=sadLevel;M198.wantP=wantP;M198.sadLevel=sadLevel;M198.isTit=isTit;M198.leagueBuyer=leagueBuyer;
})();
