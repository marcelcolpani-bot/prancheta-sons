/* sketch 246 (21/dez, Marcel): calendário de 28 dias do online, janelas e prazos de negociação.
   Desenho: claude/elastico-online-desenho-completo-v2.md
   1. A temporada online segue o relógio de 28 dias de todo mundo (o mesmo da Copa e do evento do mês):
      dia 1 pré-temporada, dias 2 a 27 as 26 rodadas, dia 28 encerramento.
      Quem entra no meio do mês assume a campanha de um clube do jogo: as rodadas que já passaram são jogadas
      pelo plano pré-programado, e ele segue dali.
   2. Janelas do online: dia 1 até a rodada 3 (dias 1 a 4), rodadas 14 a 16 (dias 15 a 17) e o dia 28.
   3. Propostas pelos seus jogadores: valem 2 dias. Uma contraproposta de cada lado, cada volta com até 12h
      pra responder. O clube do jogo responde no tempo dele, como um técnico de verdade faria. */
(function(){
 if(typeof olCatchUp!=="function"||typeof V==="undefined")return;
 const DAY=864e5,H=36e5,C0=Date.UTC(2026,10,2);
 const now=()=>typeof olNow==="function"?olNow():Date.now();
 const OL=()=>{try{return typeof isOL==="function"&&typeof S!=="undefined"&&S&&isOL(S)}catch(e){return false}};
 function cy(t){const d=new Date(new Date(t-3*H).toISOString().slice(0,10)+"T12:00:00Z").getTime();const n=Math.floor((d-C0)/(28*DAY));return {n,day:Math.floor((d-(C0+n*28*DAY))/DAY)+1}}
 /* rodada k (0 a 25) do ciclo n: dia k+2, às 20h de Brasília (o horário combinado ajusta a hora depois) */
 const rt=(n,k)=>C0+(n*28+k+1)*DAY+23*H;
 const dayStart=(n,d)=>C0+(n*28+d-1)*DAY+3*H;
 const WIN=[[1,4,"rodada 3"],[15,17,"rodada 16"],[28,28,"fim do dia"]];
 function win(t){const c=cy(t==null?now():t),d=c.day,w=WIN.find(x=>d>=x[0]&&d<=x[1]);
  if(w){const fim=dayStart(c.n,w[1]+1);const hrs=Math.max(1,Math.ceil((fim-now())/H));
   return {open:true,d,txt:w[1]===28?"Janela de fechamento aberta hoje (dia 28). Contratações já valem pro próximo ano.":"Janela aberta até o fim do dia "+w[1]+" ("+w[2]+"). Faltam "+(hrs>=48?Math.round(hrs/24)+" dias":hrs+"h")+"."}}
  const nx=WIN.find(x=>x[0]>d)||WIN[0];const dl=nx[0]>d?nx[0]-d:28-d+nx[0];
  return {open:false,d,txt:"Janela fechada. Abre de novo no dia "+nx[0]+" do mês"+(nx[0]===15?" (rodada 14)":nx[0]===28?" (fechamento)":" (pré-temporada)")+", daqui a "+dl+(dl===1?" dia":" dias")+"."}}
 globalThis.OL246={cy,rt,win,C0,DAY,H};

 /* ---------- 1. calendário ---------- */
 function init(X){if(!(isOL(X)&&X.season))return;const car=X.car,o=car.ol;
   if(o.sy!==car.year){const cn=cy(now()).n;o.cn=car.year===1||o.cn==null?cn:Math.max(o.cn+1,cn);o.sy=car.year;o.end=0;
    /* o primeiro jogo que ainda não aconteceu: as rodadas que já passaram são jogadas pelo plano */
    o.next=rt(o.cn,0);o.join=car.year===1?cy(now()).day:0}
   else if(!o.end&&o.cn==null){/* save de antes do calendário: entra no calendário de todo mundo */o.cn=cy(now()).n;const k=typeof olcRod==="function"?olcRod(X):0;o.next=rt(o.cn,k);if(k===0&&car.year===1)o.join=cy(now()).day}
   else if(!o.end&&o.cn!=null&&!o.c247){const k=typeof olcRod==="function"?olcRod(X):0;const t=rt(o.cn,k);if(Math.abs(t-o.next)>20*H)o.next=t}}
 const _cu=olCatchUp;olCatchUp=function(X){try{init(X)}catch(e){logE(e)}
  const r0=(()=>{try{return isOL(X)&&X.season&&typeof olcRod==="function"?olcRod(X):0}catch(e){return 0}})();
  const n=_cu.apply(this,arguments);
  try{const o=X.car&&X.car.ol;if(o&&o.join&&r0===0&&n>1&&X.car.year===1&&!o.joinN){o.joinN=1;note(X,"Você assumiu o clube na rodada "+(olcRod(X)+1)+": as rodadas anteriores do mês já tinham sido jogadas pelo clube do jogo, e os pontos são seus. A partir de agora é com você.")}}catch(e){logE(e)}
  try{if(isOL(X)){const o=X.car.ol;if(o.end&&o.cn!=null)o.lastEnd=Math.min(o.lastEnd||now(),rt(o.cn,25))}}catch(e){logE(e)}
  try{res(X)}catch(e){logE(e)}return n};
 OL246.init=init;OL246.note=(X,t)=>note(X,t);OL246.res=X=>res(X);
 /* próxima temporada: no dia 2 do próximo ciclo (o dia 1 é a pré-temporada) */
 if(typeof olMonth==="function"){const _om=olMonth;olMonth=function(t){try{if(OL()){const c=cy(t==null?now():t);return rt(c.n+1,0)}}catch(e){}return _om.apply(this,arguments)}}

 /* ---------- 2. janelas ---------- */
 const _wi=winInfo;winInfo=function(X){try{if(isOL(X))return win()}catch(e){logE(e)}return _wi.apply(this,arguments)};

 /* ---------- 3. propostas pelos seus jogadores: 2 dias, 1 contraproposta de cada lado, 12h por volta ---------- */
 const fmt=t=>{const d=new Date(t-3*H);return String(d.getUTCHours()).padStart(2,"0")+"h"+String(d.getUTCMinutes()).padStart(2,"0")};
 const left=t=>{const ms=t-now();if(ms<=0)return "agora";const h=Math.floor(ms/H),m=Math.floor(ms%H/6e4);return h>=24?Math.floor(h/24)+" dia"+(h>=48?"s":"")+" e "+(h%24)+"h":h?h+"h"+(m?" "+m+"min":""):m+"min"};
 function note(X,t){const o=X.car.ol;o.n246=(o.n246||[]).concat([t]).slice(-6);if(typeof olMsg!=="undefined")olMsg=t}
 function res(X){if(!isOL(X))return;const car=X.car,L=car.bids||[],t=now();let ch=false;
  for(let i=L.length-1;i>=0;i--){const b=L[i];if(!b)continue;if(b.t0==null){b.t0=t;ch=true}
   if(b.pend&&t>=b.pend.at){const x=b.pend.x;delete b.pend;const neg=b.neg;b.neg=0;const msg=_ba(X,i,x);const still=(car.bids||[])[i]===b;if(still){b.neg=Math.max(neg||0,1);if(b.alt)b.altAt=t+12*H;b.ans=msg}note(X,msg);ch=true;continue}
   if(b.alt&&b.altAt&&t>=b.altAt){L.splice(i,1);note(X,"Você não respondeu a contraproposta do "+b.club+" em 12h e o negócio caiu.");ch=true;continue}
   if(!b.pend&&!b.alt&&t-b.t0>=48*H){L.splice(i,1);const p=squad(X).find(q=>q.id===b.id);note(X,"A proposta do "+b.club+(p?" por "+p.name:"")+" venceu (2 dias sem resposta).");ch=true}}
  if(ch&&typeof save==="function")save()}
 const _ba=bidAsk;bidAsk=function(X,i,x){try{if(isOL(X)){const car=X.car,b=(car.bids||[])[i];if(!b)return "";
   if(b.pend)return "Contraproposta já enviada. O "+b.club+" responde em até 12h.";
   if((b.neg||0)>=1||b.alt)return "Você já usou a sua contraproposta neste negócio. Agora é aceitar ou recusar.";
   /* um técnico de verdade não responde na hora: entre 20 minutos e 12 horas, quase sempre nas primeiras 6 */
   const r=Math.random(),d=r<0.75?(0.33+Math.random()*5.7):(6+Math.random()*6);b.pend={x,at:now()+d*H,sent:now()};b.neg=1;
   return "Contraproposta enviada ao "+b.club+": "+money(b.price*(1+x))+". Ele tem até 12h pra responder."}}catch(e){logE(e)}return _ba.apply(this,arguments)};
 /* aceitar a contraproposta deles (bidAlt) ou a proposta original encerra o prazo */
 function cutDiv(h,i){let d=0;const re=/<\/?div\b[^>]*>/g;re.lastIndex=i;let m;while((m=re.exec(h))){if(m[0][1]==="/")d--;else d++;if(d===0)return m.index+m[0].length}return -1}
 const _vh=V.hub;V.hub=function(){try{if(OL())res(S)}catch(e){logE(e)}let h=_vh.apply(this,arguments);
  try{if(OL()){const car=S.car;
   /* aviso da janela no topo do mercado */
   if(htab==="merc"){const w=win();const card=`<div class="card win246 ${w.open?"on":""}"><b>${w.open?"Mercado aberto":"Mercado fechado"}</b><span class="small">${esc(w.txt)}</span><span class="small muted">Janelas do mês: dias 1 a 4, dias 15 a 17 e dia 28.</span></div>`;
    const j=h.indexOf('<div class="card');if(j>=0&&!h.includes("win246"))h=h.slice(0,j)+card+h.slice(j)}
   if(htab==="merc"&&mk.tab==="bids")(car.bids||[]).forEach((b,i)=>{const k=h.indexOf('data-act="bidNo" data-i="'+i+'"');if(k<0)return;
    if(b.pend){h=h.replace(new RegExp('<button class="chip[^"]*" data-act="bidOk" data-i="'+i+'">Aceitar</button>'),"");
     const k2=h.indexOf('data-act="bidNo" data-i="'+i+'"');const s=h.indexOf('<div class="ngR">',k2);
     if(s>=0){const e=cutDiv(h,s);if(e>0)h=h.slice(0,s)+`<div class="ngR"><div class="small"><b>Aguardando o ${esc(b.club)}.</b> Você pediu ${money(b.price*(1+b.pend.x))}. Ele tem até ${fmt(b.pend.sent+12*H)} pra responder.</div></div>`+h.slice(e)}}
    else{const s=h.indexOf('<div class="ngR">',k);const tx=b.alt&&b.altAt?"Responda a contraproposta em "+left(b.altAt)+", senão o negócio cai.":"Proposta vale mais "+left((b.t0||now())+48*H)+".";
     if(s>=0){const e=cutDiv(h,s);if(e>0)h=h.slice(0,e)+`<div class="small muted" style="margin-top:6px">${tx}${b.ans?" "+esc(b.ans):""}</div>`+h.slice(e)}}})}}catch(e){logE(e)}return h};
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`.win246{display:flex;flex-direction:column;gap:2px;border-left:3px solid rgba(255,120,120,.7)}.win246.on{border-left-color:rgba(46,230,196,.85)}`;document.head.appendChild(st)}}catch(e){}
})();
