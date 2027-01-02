/* sketch 100 (30/nov): pedidos do Marcel do mesmo dia.
   Ficha com nota e direitos; repasse na venda de quem foi comprado em parte; jogador que quer sair (pouco tempo de jogo)
   e torcida que pega no pé (nota baixa); setinha nas áreas da Estrutura; Gala de fim de ano com Melhor do Mundo,
   Melhor das Américas, Melhor da Europa e o melhor de cada liga. */

/* ficha: nota no ano, prêmios e direitos */
{const _fh=fichaH;fichaH=function(p){let h=_fh.apply(this,arguments);try{if(!S||!S.car)return h;const m=ssMed(p),y=S.car.year;
  const L=[];if(m!=null)L.push(`<b>Nota média:</b> ${m.toFixed(1).replace(".",",")} em ${pl(p.ss.j,"jogo","jogos")}${p.ss.a?", "+pl(p.ss.a,"assistência","assistências"):""}${p.ss.j>=3?(formV(p)>1.06?". Em alta: está valendo mais.":formV(p)<0.94?". Em baixa: está valendo menos.":"."):"."}`);
  if(p.awd)L.push(`<b>Prêmios:</b> ${pl(p.awd,"prêmio","prêmios")} de liga${p.bdo?" e "+pl(p.bdo,"Bola de Ouro","Bolas de Ouro"):""}.`);else if(p.bdo)L.push(`<b>Prêmios:</b> ${pl(p.bdo,"Bola de Ouro","Bolas de Ouro")}.`);
  if(p.dir&&p.dir<100)L.push(`<b>Seus direitos:</b> ${p.dir}%. Os outros ${100-p.dir}% são do ${esc(p.dirC||"clube de origem")}: na venda, essa parte vai pra eles.`);
  if(p.qs===y)L.push(`<b>Quer sair:</b> está jogando pouco. Se chegar proposta, ele vai querer ir.`);
  if(L.length){const k=h.indexOf('<div class="kv"><b>Moral:</b>');const add=L.map(t=>`<div class="kv">${t}</div>`).join("");h=k>=0?h.slice(0,k)+add+h.slice(k):h+add}}catch(e){logE(e)}return h}}

/* venda de jogador comprado em parte: o clube de origem leva a fatia dele */
function dirRep(S,p,c0){const car=S.car;if(!p||!p.dir||p.dir>=100)return;const d=car.cash-c0;if(d<=0)return;const v=d*(100-p.dir)/100;car.cash-=v;
  car.note=(car.note||"")+" "+(100-p.dir)+"% da venda de "+p.name+" ("+money(v)+") foi pro "+(p.dirC||"clube de origem")+", dono do resto dos direitos.";delete p.dir}
{const _cs=carSell;carSell=function(S,id){const p=squad(S).find(x=>x.id===id),c0=S.car.cash,r=_cs.apply(this,arguments);try{if(!r)dirRep(S,p,c0)}catch(e){logE(e)}return r}}
{const _ba=bidAns;bidAns=function(S,i,ok){const b=(S.car.bids||[])[i],p=b&&squad(S).find(x=>x.id===b.id),c0=S.car.cash,r=_ba.apply(this,arguments);try{if(ok&&p&&!squad(S).includes(p))dirRep(S,p,c0)}catch(e){logE(e)}return r}}

/* quem joga pouco quer sair; quem joga mal ouve a torcida */
{const _cr=carRec;carRec=function(S,M){const r=_cr.apply(this,arguments);try{const car=S&&S.car;if(!car)return r;const n=car.played||0,y=car.year;if(n<8||n%3)return r;
  const sq=squad(S),med=sq.map(p=>p.ovr).sort((a,b)=>a-b)[Math.floor(sq.length/2)],open=winInfo(S).open;
  sq.forEach(p=>{const g=(p.gp||0)-(p.gp0||0),a=p.age||26,pf=typeof pfOf==="function"?pfOf(p):"E";
    if(p.qs!==y&&g/n<0.3&&p.ovr>=med&&a>=(car.ol?20:22)&&a<=31&&pf!=="L"&&pf!=="V"){p.qs=y;p.moral=clamp((p.moral||0)-1,-5,5);
      car.note=(car.note||"")+" "+p.name+" quer sair: jogou "+g+" de "+pl(n,"jogo","jogos")+".";
      if(open&&!(car.bids||[]).some(b=>b.id===p.id)&&typeof forBid==="function"){car.bids=(car.bids||[]).concat([{id:p.id,club:forBid(car),price:cval(p)*(0.95+Math.random()*0.2),kind:"fora",wants:true}]).slice(-5)}}
    const m=ssMed(p);if(m!=null&&p.ss.j>=6&&m<5.8&&p.vaia!==y){p.vaia=y;p.moral=clamp((p.moral||0)-1,-5,5);car.note=(car.note||"")+" A torcida pega no pé de "+p.name+" (nota "+m.toFixed(1).replace(".",",")+"): a moral dele caiu."}})}catch(e){logE(e)}return r}}

/* setinha nas áreas da Estrutura: mostra que dá pra abrir */
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(htab==="car"&&S&&S.car){h=h.replace(/<details class="stD"><summary><span><b>([^<]*)<\/b>/g,'<details class="stD"><summary><span><b>$1 <i class="stAr" aria-hidden="true">▾</i></b>').replace("Toque no nome de uma área para ver o que ela faz.","Toque na setinha ▾ de uma área para ver o que ela faz.")}}catch(e){logE(e)}return h}}

/* ---- Gala de fim de ano ---- */
let GALA=null;
function galaPool(S){const car=S.car,T=S.season,out=[],seen=new Set(),me=car.pais||"BR";
  const add=(p,club,k,d,mine)=>{if(!p||seen.has(p.id))return;seen.add(p.id);const co=k&&CT[k]?CT[k].co:"SA",lt=(k&&CT[k]?CT[k].T[0]:78)-84,m=ssMed(p);
    const sc=p.ovr+lt*0.6-(d||0)*5+Math.min(14,(p.sg||0)*0.35)+(m!=null&&p.ss.j>=5?(m-6.5)*4:0)+(p.pos[0]==="GOL"?-3:0)+(p.ovr>=90?3:0)+((((+p.id||7)*9301+car.year*49297)%233280)/233280-0.5)*2;
    out.push({p,club,k,co,d:d||0,mine:!!mine,sc})};
  try{squad(S).forEach(p=>add(p,car.me,me,car.div,true));
    if(car.div===0&&T)T.tab.forEach(r=>{if(r.team&&r.team.roster)r.team.roster.slots.forEach(p=>add(p,r.name,me,0))});
    else (car.world[0]||[]).forEach(c=>{if(c.n!==car.me)getSq(car,c).slots.forEach(p=>add(p,c.n,me,0))});
    Object.keys(getExt(car)).forEach(k=>(car.ext[k].w[0]||[]).forEach(c=>getSq(car,c).slots.forEach(p=>add(p,c.n,k,0))));
    saList(car).forEach(L=>L.clubs.forEach(c=>getSq(car,c).slots.forEach(p=>add(p,c.n,null,0))))}catch(e){logE(e)}
  return out.sort((a,b)=>b.sc-a.sc)}
const galaX=x=>({n:x.p.name,c:x.club,ovr:x.p.ovr,sg:x.p.sg||0,me:x.mine,pais:x.k&&CT[x.k]?CT[x.k].n:"América do Sul",id:x.p.id});
function galaMake(S){const P=galaPool(S),car=S.car;if(!P.length)return null;
  const w=P.slice(0,3),am=P.find(x=>x.co==="SA"),eu=P.find(x=>x.co==="EU");
  const ligas=[car.pais||"BR"].concat(Object.keys(car.ext||{})).filter(k=>CT[k]).map(k=>{const b=P.find(x=>x.k===k&&x.d===0);return b?Object.assign(galaX(b),{lg:"Melhor jogador "+CT[k].em}):null}).filter(Boolean);
  return {w:w.map(galaX),am:am?galaX(am):null,eu:eu?galaX(eu):null,ligas}}
/* bola de ouro antiga passa a usar a gala (mesmo formato) */
bdoCands=function(S){return galaPool(S).map(x=>({p:x.p,club:x.club,div:x.d,ext:x.k!==(S.car.pais||"BR"),sc:x.sc}))};
{const _ce=carEnd;carEnd=function(S){let G=null;try{G=galaMake(S)}catch(e){logE(e)}const r=_ce.apply(this,arguments);
  try{const car=S.car;if(G){car.galaH=(car.galaH||[]).concat([{y:car.year,w:G.w[0].n,me:G.w[0].me}]).slice(-30)}if(G&&car.end){car.end.gala=G;GALA={rev:false};[G.am,G.eu].concat(G.ligas).forEach(x=>{if(x&&x.me){const p=squad(S).find(q=>q.id===x.id);if(p){p.awd=(p.awd||0)+1;p.awdY=car.year;p.moral=clamp((p.moral||0)+1,-5,5)}}})}}catch(e){logE(e)}return r}}
function galaH(G){const rev=GALA&&GALA.rev,W=G.w,me=W.some(x=>x.me);
  const fin=W.map((x,i)=>`<div class="glF${rev&&i===0?" win":""}${x.me?" me":""}"><b>${esc(x.n)}</b><small>${esc(x.c)}, ${x.ovr}${x.sg?", "+pl(x.sg,"gol","gols"):""}</small>${rev?`<i>${i+1}º</i>`:""}</div>`);
  const ord=rev?fin:[fin[1],fin[0],fin[2]];
  const cont=[["Melhor das Américas",G.am],["Melhor da Europa",G.eu]].filter(x=>x[1]).map(([t,x])=>`<div class="kv${x.me?" me":""}"><span><b>${t}:</b> ${esc(x.n)} <small class="muted">${esc(x.c)}, ${x.ovr}</small></span></div>`).join("");
  return `<div class="card glC"><img class="glO" src="img/medalhas/u-bolaouro.webp" alt=""><div class="glH"><small>Gala de fim de ano</small><h3>Bola de Ouro: o Melhor do Mundo</h3></div>
   ${rev?`<p class="small" style="margin:0 0 8px">${W[0].me?"<b>É do seu time!</b> ":""}O melhor jogador do mundo no ano é <b>${esc(W[0].n)}</b>, do ${esc(W[0].c)}.</p>`:`<p class="small" style="margin:0 0 8px">Os 3 finalistas${me?", com gente do seu time":""}. Quem leva?</p>`}
   <div class="glFs">${ord.join("")}</div>${rev?"":`<button class="btn" data-act="galaRev" style="margin-top:10px">Revelar o vencedor</button>`}
   ${rev?`<div class="glCo">${cont}</div>${G.ligas.length?`<details><summary class="small"><b>O melhor de cada liga</b>${G.ligas.some(x=>x.me)?" (tem gente sua)":""}</summary>${G.ligas.map(x=>`<div class="kv small${x.me?" me":""}"><span><b>${esc(x.lg)}:</b> ${esc(x.n)} <span class="muted">${esc(x.c)}, ${x.ovr}</span></span></div>`).join("")}</details>`:""}`:""}</div>`}
{const _vf=V.cfim;V.cfim=function(){let h=_vf.apply(this,arguments);const e=S&&S.car&&S.car.end;if(!e||!e.gala)return h;try{
  const i=h.indexOf('<div class="card bdoC');if(i>=0){let j=i,dep=0;const re=/<\/?div\b/g;re.lastIndex=i;let m;while((m=re.exec(h))){if(m[0]==="<div")dep++;else{dep--;if(!dep){j=h.indexOf(">",m.index)+1;break}}}h=h.slice(0,i)+h.slice(j)}
  const card=galaH(e.gala),k=h.indexOf('<div class="card');h=k>=0?h.slice(0,k)+card+h.slice(k):h+card}catch(er){logE(er)}return h}}
{const _c=clubAct;clubAct=function(a,v,b){if(a==="galaRev"){GALA=GALA||{};GALA.rev=true;render();try{if(typeof confete==="function")confete(90);if(typeof sfxInaug==="function")sfxInaug()}catch(e){}
    setTimeout(()=>{try{const el=document.querySelector(".glC");el&&el.scrollIntoView&&el.scrollIntoView({block:"start"})}catch(e){}},30);return true}return _c(a,v,b)}}
