/* sketch 203 (Lote 2, mercado e jogadores): mercado do mundo inteiro.
   Marcel: "mercado liberado, mercado inteligente e rolando no jogo".
   Antes deste sketch, só os clubes da sua divisão negociavam entre si. Agora, em toda rodada de janela aberta,
   o mundo todo negocia com as mesmas regras (dinheiro, necessidade, política do clube):
   - todas as divisões do seu país (Série A a D), os clubes de fora (ligas grandes) e os sul-americanos;
   - quem compra ataca o titular mais fraco dele (às vezes, oportunidade em outra posição);
   - compra de quem é do mesmo tamanho ou menor: a Série A leva o destaque da Série B, a Europa leva o craque
     da Série A, o clube pequeno vende pra fazer caixa;
   - os clubes da sua divisão entram no mesmo mercado: compram de baixo e de fora, e vendem pra cima e pra fora;
   - quem vende repõe a vaga (reserva, jogador sem clube, garoto da base ou alguém de fora), com nome;
   - ninguém é revendido na mesma temporada; craque quase nunca sai; ninguém compra sem dinheiro;
   - seus jogadores ficam fora daqui (proposta por eles segue pelo sketch 198, com blindagem e conversa).
   Notícias: tudo que envolve a sua liga aparece no Mercado; do resto do mundo, só os negócios grandes
   (no seu país e as vendas pra fora). Todo negócio fica no registro (car.rvLog, escopo "mundo"). */
(function(){
 if(typeof M199==="undefined"||typeof rivMov!=="function")return;
 const pol=n=>M199.polOf(n);
 function sqSlots(cl){if(!cl._sl)cl._sl=mkSlots(cl.sq.form,null).map((z,i)=>({pos:z.pos,i}));return cl._sl}
 /* todos os clubes do mundo que têm elenco, menos o seu */
 function clubs(S){const car=S.car,T=S.season,L=[],tabN=new Set(T.tab.map(r=>r.name));
  T.tab.forEach(r=>{if(!r.me&&r.team&&r.team.roster&&r.team.slots)L.push({n:r.name,k:"tab",row:r,r:r.str||70,scope:"liga"})});
  (car.world||[]).forEach((W,d)=>W.forEach(c=>{if(c.n===car.me||tabN.has(c.n)||!sqOk(c.sq))return;L.push({n:c.n,k:"sq",c,sq:c.sq,r:c.r||70,d,scope:"pais"})}));
  try{const SAc=new Set();try{saList(car).forEach(k=>k.clubs.forEach(c=>SAc.add(c)))}catch(e){}
   forClubs(car).forEach(({c,pais})=>{if(!sqOk(c.sq)||c.n===car.me)return;L.push({n:c.n,k:"sq",c,sq:c.sq,r:c.r||70,pais,sa:SAc.has(c)||pais==="Argentina",scope:"fora"})})}catch(e){}
  return L}
 const slotsOf=cl=>cl.k==="tab"?cl.row.team.slots.filter(z=>z.p).map(z=>({pos:z.pos,p:z.p})):sqSlots(cl).map(z=>({pos:z.pos,p:cl.sq.slots[z.i]})).filter(z=>z.p);
 const benchOf=cl=>cl.k==="tab"?cl.row.team.roster.bench:cl.sq.bench;
 const allOf=cl=>slotsOf(cl).map(z=>z.p).concat(benchOf(cl).filter(Boolean));
 function valOf(cl){return slotsOf(cl).map(z=>z.p).sort((a,b)=>b.ovr-a.ovr).slice(0,11).reduce((a,p)=>a+cval(p),0)}
 function cash(car,cl){const C=car.cb=car.cb||{};if(C[cl.n]==null){const k={comprador:0.35,vendedor:0.12,formador:0.18,equilibrado:0.22}[pol(cl.n)]*(cl.scope==="fora"?1.3:1);C[cl.n]=valOf(cl)*k}return C[cl.n]}
 const addC=(car,cl,v)=>{cash(car,cl);car.cb[cl.n]=Math.max(0,car.cb[cl.n]+v)};
 function weakest(cl,pos){let w=null;slotsOf(cl).forEach(z=>{if(pos&&z.pos!==pos)return;if(!w||z.p.ovr<w.p.ovr)w=z});return w}
 function swapIn(cl,old,neu){if(cl.k==="tab"){const R=cl.row.team.roster,O=cl.row.team;let i=R.slots.indexOf(old);if(i>=0){R.slots[i]=neu;O.slots.forEach(z=>{if(z.p===old)z.p=neu});return true}i=R.bench.indexOf(old);if(i>=0){R.bench[i]=neu;O.bench=R.bench.slice();return true}return false}
  let i=cl.sq.slots.indexOf(old);if(i>=0){cl.sq.slots[i]=neu;return true}i=cl.sq.bench.indexOf(old);if(i>=0){cl.sq.bench[i]=neu;return true}return false}
 function star(cl){return slotsOf(cl).map(z=>z.p).filter(p=>p.pos[0]!=="GOL").sort((a,b)=>b.ovr-a.ovr)[0]}
 /* vendedor repõe a vaga */
 function sellOut(S,cl,p){const bn=benchOf(cl),inSlot=slotsOf(cl).some(z=>z.p===p),bs=bn.filter(x=>x&&x!==p&&x.pos[0]===p.pos[0]).sort((a,b)=>b.ovr-a.ovr)[0];let t;
  if(inSlot&&bs){swapIn(cl,p,bs);const rp=M199.repFor(S,cl.n,p.pos[0],p.ovr-6);const k=bn.indexOf(bs);bn[k]=rp.q;if(cl.k==="tab")cl.row.team.bench=cl.row.team.roster.bench.slice();t="promoveu "+bs.name+" e "+rp.t}
  else{const rp=M199.repFor(S,cl.n,p.pos[0],p.ovr-3);swapIn(cl,p,rp.q);t=rp.t}
  if(cl.k==="tab")M199.refresh(cl.row);return t}
 function lbl(car,cl){if(cl.scope==="fora")return cl.n+(cl.pais?" ("+cl.pais+")":"");if(cl.scope==="pais"&&cl.d!=null)return cl.n+" ("+(typeof divNm==="function"?divNm(car.pais||"BR",cl.d):DIVN[cl.d])+")";return cl.n}
 function worldMov(S){const car=S.car;if(!car||car.ol)return;const T=S.season,L=clubs(S);if(L.length<6)return;
  const n=R(2,5),news=[],used=new Set(),y=car.year;
  for(let t=0;t<n;t++){
   const u=Math.random(),scp=u<0.3?"fora":u<0.75?"pais":"liga";
   const W=L.filter(c=>!used.has(c.n)&&c.scope===scp).map(c=>[c,cash(car,c)*(pol(c.n)==="comprador"?1.6:pol(c.n)==="vendedor"?0.5:1)*(1+Math.max(0,c.r-70)/10)]).filter(x=>x[1]>0);
   if(!W.length)break;let tot=W.reduce((a,x)=>a+x[1],0),z=Math.random()*tot,buy=W[0][0];for(const [c,w] of W){z-=w;if(z<=0){buy=c;break}}
   const wk0=weakest(buy);if(!wk0)continue;const cb=cash(car,buy),opp=Math.random()<0.2;
   /* vendedores: mesmo tamanho ou menor, e não dá pra ser liga contra liga (isso é o rivMov) */
   /* clube do país compra quase sempre no país; às vezes de fora (sul-americano ou liga mais fraca). Clube de fora compra no mundo todo */
   const dom=buy.scope!=="fora",abroad=dom?Math.random()<0.12:Math.random()<0.45;
   const sells=shuf(L.filter(c=>c!==buy&&c.r<=buy.r+2&&!(c.k==="tab"&&buy.k==="tab")&&(dom?(abroad?(c.scope==="fora"&&(c.sa||c.r<=buy.r-2)):c.scope!=="fora"):(abroad?c.scope!=="fora":c.scope==="fora")))).slice(0,36),C=[];
   sells.forEach(sc=>{const top=star(sc),pl=pol(sc.n);allOf(sc).forEach(p=>{
     if(!p||p.rvY===y)return;const pos=opp?null:wk0.pos;if(typeof R359!=="undefined"&&R359.topa&&!(sc.scope!=="fora"&&buy.scope!=="fora")&&!R359.topa(car,p,sc.scope==="fora"?sc.pais:null,buy.scope==="fora"?buy.pais:null))return;if(pos&&p.pos[0]!==pos)return;const wk=opp?weakest(buy,p.pos[0]):wk0,below=sc.scope==="pais"&&sc.d!=null&&(buy.k==="tab"?car.div:buy.d)!=null&&sc.d>(buy.k==="tab"?car.div:buy.d);if(!wk||p.ovr<wk.p.ovr+(below?1:2))return;
     let price=cval(p)*(opp?1.0:1.15)*(sc.scope!==buy.scope?1.1:1)*(0.95+Math.random()*0.2);
     if(p===top){if(pl!=="vendedor"&&Math.random()<0.75)return;price*=pl==="vendedor"?1.25:1.6}
     if(price>cb)return;C.push({sc,p,price,wk,gain:p.ovr-wk.p.ovr})})});
   /* aposta: clube do país leva garoto de divisão de baixo (≤23 anos, potencial alto) pro banco, a preço de oportunidade */
   if(buy.scope!=="fora"&&Math.random()<0.2){const lowD=buy.k==="tab"?car.div:buy.d;L.filter(c=>c.k==="sq"&&c.scope==="pais"&&c.d!=null&&c.d>lowD).forEach(sc=>allOf(sc).forEach(p=>{
     if(!p||p.rvY===y||(p.age||25)>23)return;const wk=weakest(buy,p.pos[0]);if(!wk||p.ovr<wk.p.ovr-2||(p.pot||p.ovr)<wk.p.ovr+3)return;const price=cval(p)*0.95;if(price>cb)return;
     C.push({sc,p,price,wk,gain:p.ovr-wk.p.ovr,young:1,s:5+Math.random()*3})}))}
   if(!C.length)continue;C.forEach(c=>{if(c.young)return;c.s=-Math.abs(c.gain-5)-c.price/cb*3+Math.random()*2});C.sort((a,b)=>b.s-a.s);const c=C[0];
   used.add(buy.n);used.add(c.sc.n);
   const wasSlot=slotsOf(c.sc).some(z=>z.p===c.p),rt=sellOut(S,c.sc,c.p),old=c.wk.p,bn=benchOf(buy),wb=bn.map((x,i)=>[x,i]).filter(([x])=>x).sort((a,b)=>a[0].ovr-b[0].ovr)[0];
   const toFree=q=>{try{if(q&&car.shop&&car.shop.free&&car.shop.free.length<40){q.sg=0;car.shop.free.push(q)}}catch(e){}};
   if(c.young&&c.p.ovr<old.ovr){if(wb){toFree(bn[wb[1]]);bn[wb[1]]=c.p}}            /* aposta: chega pro banco */
   else{swapIn(buy,old,c.p);if(wb){toFree(bn[wb[1]]);bn[wb[1]]=old}}
   /* força do clube muda um pouco com o negócio (fora da sua liga; a sua recalcula pelo elenco) */
   if(buy.k==="sq"&&buy.c)buy.c.r=Math.round(((buy.c.r||70)+clamp(Math.max(0,c.p.ovr-old.ovr)*0.05,0,0.3))*10)/10;
   if(c.sc.k==="sq"&&c.sc.c&&wasSlot)c.sc.c.r=Math.round(((c.sc.c.r||70)-clamp(c.p.ovr*0.004,0.1,0.3))*10)/10;
   if(buy.k==="tab"){buy.row.team.bench=buy.row.team.roster.bench.slice();M199.refresh(buy.row)}
   addC(car,buy,-c.price);addC(car,c.sc,c.price);c.p.rvY=y;c.p.arr=M198.wkey(S);c.p.sg=0;
   (car.rvLog=car.rvLog||[]).push({y,id:c.p.id,b:buy.n,s:c.sc.n,n:c.p.name,o:c.p.ovr,pos:c.p.pos[0],pr:c.price,paid:true,weak:!opp&&!c.young,opp:opp&&!c.young,young:!!c.young,gain:c.gain,scope:"mundo",bs:buy.scope,ss:c.sc.scope});
   if(car.rvLog.length>120)car.rvLog=car.rvLog.slice(-120);
   (car.wmLog=car.wmLog||[]).push({y,b:buy.scope,s:c.sc.scope});if(car.wmLog.length>300)car.wmLog=car.wmLog.slice(-300);
   const liga=buy.k==="tab"||c.sc.k==="tab",big=c.p.ovr>=((DIVT&&DIVT[0])||84)+3,out=buy.scope==="fora"&&c.sc.scope!=="fora";
   if(liga||(big&&(out||buy.scope==="pais"))){const txt="O "+lbl(car,buy)+" comprou "+c.p.name+" ("+c.p.ovr+", "+c.p.pos[0]+") do "+lbl(car,c.sc)+(c.young?", uma aposta na garotada":opp?", uma oportunidade de mercado":"")+". O "+c.sc.n+" "+rt+".";news.push((liga?"":"No mundo: ")+txt)}}
  if(news.length)car.mnews=news.slice(0,3).map(t=>"Rodada "+(car.mvR||1)+": "+t).concat(car.mnews||[]).slice(0,MVKEEP)}
 window.worldMov203=worldMov;
 /* virada de temporada: todo clube do mundo recebe a receita do ano (pela política), e o caixa volta devagar pra média */
 const _ce=carEnd;carEnd=function(S){const r=_ce.apply(this,arguments);try{const car=S.car;if(car&&!car.ol&&S.season){const C=car.cb=car.cb||{};
   clubs(S).forEach(cl=>{if(cl.k==="tab")return;const v=valOf(cl),k={comprador:0.22,vendedor:0.10,formador:0.14,equilibrado:0.16}[pol(cl.n)]*(cl.scope==="fora"?1.3:1);
    const c0=C[cl.n]==null?v*k:C[cl.n];C[cl.n]=Math.min(v*1.2,c0*0.8+v*k)});car.mnews=[]}}catch(e){try{logE(e)}catch(x){}}return r};
 const _rv=rivMov;rivMov=function(S){const r=_rv.apply(this,arguments);try{worldMov(S)}catch(e){try{logE(e)}catch(x){}}return r};
})();
