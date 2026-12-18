/* sketch 199 (Lote 2, mercado e jogadores): mercado entre os rivais com dinheiro e necessidade, e clubes que
   mudam entre as temporadas.
   Antes: os rivais trocavam jogador por jogador, sem dinheiro, e o comprador era sorteado.
   Agora:
   - cada clube tem caixa (car.cb), do tamanho do elenco dele, e uma política fixa: comprador, vendedor,
     formador (vende garoto caro e sobe da base) ou equilibrado;
   - ~80% das compras atacam o ponto fraco (o titular mais fraco do time); ~20% são oportunidade
     (jogador bom de clube vendedor ou sem caixa, em qualquer posição onde vira titular);
   - só compra quem tem dinheiro; o vendedor recebe e repõe: reserva da posição, jogador sem clube,
     garoto da base (formador) ou alguém de fora, sempre com nome na notícia;
   - craque quase nunca está à venda; quem foi comprado na temporada não é revendido na mesma temporada;
   - a divisão de cima às vezes leva o destaque da sua liga (e paga);
   - você compra de um rival: ele recebe. Você vende pra um rival: ele paga, e se não tiver caixa, desiste.
   Entre temporadas (antes de os elencos evoluírem): receita do ano pela posição; rico reforça de verdade (um
   titular novo, com nome), sem caixa corta (perde um titular), vendedor vende o craque pra fora, formador
   sobe garoto com nome. A média de cada divisão fica igual. */
var M199={};
(function(){
 if(typeof rivMov!=="function")return;
 const POL=["comprador","vendedor","formador","equilibrado"];
 function hsh(s){let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h}
 const polOf=n=>POL[hsh(n)%4];window.polOf199=polOf;
 const rosterOf=row=>{try{const R=row.team.roster;return R.slots.concat(R.bench).filter(Boolean)}catch(e){return []}};
 function teamVal(row){return rosterOf(row).slice().sort((a,b)=>b.ovr-a.ovr).slice(0,11).reduce((a,p)=>a+cval(p),0)}
 function cb(car){return car.cb=car.cb||{}}
 function clubCash(car,n){const C=cb(car);if(C[n]==null){try{const row=S.season.tab.find(r=>r.name===n);if(row){const k={comprador:0.35,vendedor:0.12,formador:0.18,equilibrado:0.22}[polOf(n)];C[n]=teamVal(row)*k}else C[n]=0}catch(e){C[n]=0}}return C[n]}
 window.clubCash=clubCash;M199.clubCash=clubCash;M199.polOf=polOf;
 function addCash(car,n,v){clubCash(car,n);cb(car)[n]=Math.max(0,cb(car)[n]+v)}
 window.clubAddCash=addCash;M199.addCash=addCash;
 function star(O){return O.roster.slots.filter(x=>x&&x.pos[0]!=="GOL").sort((a,b)=>b.ovr-a.ovr)[0]}
 function refresh(row){const O=row.team;O.star=star(O);row.str=O.roster.slots.reduce((a,x)=>a+x.ovr,0)/O.roster.slots.length;O.bench=O.roster.bench.slice()}
 function weakest(row,pos){const O=row.team;let w=null;(O.slots||[]).forEach((z,i)=>{if(!z.p||(pos&&z.pos!==pos))return;if(!w||z.p.ovr<w.p.ovr)w={i,p:z.p,pos:z.pos}});return w}
 function newRep(name,pos,ovr,young){const q=mkPlayer([name,"",ovr,"CR"],pos,false,clamp(ovr,52,95),{});carInit(q,young?R(18,20):R(23,29));if(young)q.pot=q.ovr+R(6,12);q.sg=0;return q}
 M199.newRep=newRep;M199.teamVal=teamVal;
 /* reposição do vendedor, sempre com nome */
 function repFor(S,club,pos,ovr){const car=S.car,pol=polOf(club),F=(car.shop&&car.shop.free)||[];
  const f=F.filter(x=>x&&x.pos&&x.pos[0]===pos&&x.ovr>=ovr-3).sort((a,b)=>b.ovr-a.ovr)[0];
  if(f&&Math.random()<0.6){car.shop.free=F.filter(x=>x!==f);f.sg=0;return {q:f,t:"repôs com "+f.name+", que estava sem clube"}}
  if(pol==="formador"||Math.random()<0.3){const q=newRep(club,pos,ovr-R(1,3),true);return {q,t:"subiu o garoto "+q.name+" ("+q.age+" anos) da base"}}
  const q=newRep(club,pos,ovr-R(0,2),false);return {q,t:"trouxe "+q.name+" de fora pra repor"}}
 M199.repFor=(...a)=>repFor(...a);M199.refresh=(...a)=>refresh(...a);M199.sellOut=(...a)=>sellOut(...a);
 function putIn(R,O,old,neu){let i=R.slots.indexOf(old);if(i>=0){R.slots[i]=neu;(O.slots||[]).forEach(z=>{if(z.p===old)z.p=neu});return "slot"}i=R.bench.indexOf(old);if(i>=0){R.bench[i]=neu;return "bench"}return null}
 function sellOut(S,sell,p){const Rs=sell.team.roster,Os=sell.team;
  const bs=Rs.bench.filter(x=>x&&x!==p&&(x.pos[0]===p.pos[0])).sort((a,b)=>b.ovr-a.ovr)[0];let rp;
  if(Rs.slots.includes(p)&&bs){putIn(Rs,Os,p,bs);rp=repFor(S,sell.name,p.pos[0],p.ovr-6);Rs.bench[Rs.bench.indexOf(bs)]=rp.q;rp.t="promoveu "+bs.name+" e "+rp.t}
  else{rp=repFor(S,sell.name,p.pos[0],p.ovr-3);putIn(Rs,Os,p,rp.q)}
  refresh(sell);return rp.t}
 /* na notícia, o tamanho do negócio em palavras (a cifra fica no registro) */
 function priceTx(car,price){const L=(car.rvLog||[]).filter(x=>x.pr).map(x=>x.pr),avg=L.length?L.reduce((a,b)=>a+b,0)/L.length:price,mx=L.reduce((a,b)=>Math.max(a,b),0);
  return price>mx&&L.length>=5?"no maior negócio da liga até aqui":price>avg*1.6?"num dos negócios mais caros do ano":price>avg*0.8?"por um valor de mercado":"por um preço baixo"}
 function deal(S,buy,sell,p,price,wk,opp){const car=S.car,Rb=buy.team.roster,Ob=buy.team,ptx=priceTx(car,price);
  const cash0=clubCash(car,buy.name),rt=sellOut(S,sell,p);
  const old=wk.p;putIn(Rb,Ob,old,p);const wb=Rb.bench.map((x,i)=>[x,i]).filter(([x])=>x).sort((a,b)=>a[0].ovr-b[0].ovr)[0];if(wb)Rb.bench[wb[1]]=old;
  addCash(car,buy.name,-price);addCash(car,sell.name,price);p.arr=M198.wkey(S);p.rvY=car.year;p.sg=0;delete p.bidUp;refresh(buy);
  (car.rvLog=car.rvLog||[]).push({y:car.year,id:p.id,b:buy.name,s:sell.name,n:p.name,o:p.ovr,pos:p.pos[0],pr:price,paid:price>0&&cash0>=price,weak:!opp,opp:!!opp,gain:p.ovr-old.ovr,from:old.ovr});
  if(car.rvLog.length>80)car.rvLog=car.rvLog.slice(-80);
  return "O "+buy.name+" comprou "+p.name+" ("+p.ovr+", "+p.pos[0]+") do "+sell.name+" "+ptx+(opp?", uma oportunidade de mercado":"")+(p.ovr-old.ovr>=4?": o "+buy.name+" tinha "+old.name+" ("+old.ovr+") ali.":".")+" O "+sell.name+" "+rt+"."}
 rivMov=function(S){const car=S.car,T=S.season,rows=T.tab.filter(r=>!r.me&&r.team&&r.team.roster&&r.team.slots);if(rows.length<3)return;
  const st=standing(T),rk=n=>st.findIndex(r=>r.name===n),n=Math.random()<0.35?0:R(1,2),news=[],used=new Set();
  for(let t=0;t<n;t++){
   const W=rows.filter(r=>!used.has(r.name)).map(r=>{const c=clubCash(car,r.name),pol=polOf(r.name),pos=rk(r.name);return [r,c*(pol==="comprador"?1.6:pol==="vendedor"?0.5:1)*(pos<st.length/2?1.3:1)]}).filter(x=>x[1]>0);
   if(!W.length)break;let tot=W.reduce((a,x)=>a+x[1],0),z=Math.random()*tot,buy=W[0][0];for(const [r,w] of W){z-=w;if(z<=0){buy=r;break}}
   const cash=clubCash(car,buy.name),wk0=weakest(buy);if(!wk0)continue;
   const cands=opp=>{const C=[];rows.forEach(sell=>{if(sell===buy)return;const pol=polOf(sell.name),top=star(sell.team),poor=clubCash(car,sell.name)<teamVal(sell)*0.05;rosterOf(sell).forEach(p=>{
     if(!p||p.rvY===car.year)return;
     const pos=opp?null:wk0.pos;if(pos&&p.pos[0]!==pos)return;if(opp&&p.pos[0]===wk0.pos)return;const wk=opp?weakest(buy,p.pos[0]):wk0;if(!wk||p.ovr<wk.p.ovr+2)return;
     if(opp&&pol!=="vendedor"&&!poor&&Math.random()<0.5)return;
     let price=cval(p)*(opp?1.0:1.15)*(0.95+Math.random()*0.2);if(p===top)price*=pol==="vendedor"?1.25:1.6;if(pol==="formador"&&(p.age||25)<=22)price*=1.2;
     if(p===top&&pol!=="vendedor"&&rk(sell.name)<rk(buy.name))return;if(p===top&&Math.random()<0.7)return;
     if(price>cash)return;C.push({sell,p,price,wk,gain:p.ovr-wk.p.ovr})})});
    C.forEach(c=>{c.sc=-Math.abs(c.gain-5)-c.price/cash*3+Math.random()*2});return C.sort((a,b)=>b.sc-a.sc)};
   /* ~80% ataca o ponto fraco; o resto é oportunidade em outra posição */
   const Cw=cands(false),wantOpp=Math.random()<0.2,Co=(wantOpp||!Cw.length)?cands(true):[];
   let c=null,opp=false;if(Cw.length&&(!wantOpp||!Co.length))c=Cw[0];else if(Co.length){c=Co[0];opp=true}
   if(!c)continue;
   used.add(buy.name);news.push(deal(S,buy,c.sell,c.p,c.price,c.wk,opp))}
  /* a divisão de cima leva o destaque da sua liga */
  try{if(car.div>0&&Math.random()<0.12){const L=rows.flatMap(r=>rosterOf(r).map(p=>[r,p])).filter(([r,p])=>p.pos[0]!=="GOL"&&p.rvY!==car.year).sort((a,b)=>b[1].ovr-a[1].ovr).slice(0,4);const x=L.length?pick(L):null;
   if(x){const [sell,p]=x,up=car.world[car.div-1]||[],club=up.length?pick(up).n:"um clube da divisão de cima",price=cval(p)*1.3;addCash(car,sell.name,price);const rt=sellOut(S,sell,p);
    (car.rvLog=car.rvLog||[]).push({y:car.year,b:club,s:sell.name,n:p.name,o:p.ovr,pos:p.pos[0],pr:price,paid:true,up:true});
    news.push("O "+club+", da divisão de cima, levou "+p.name+" ("+p.ovr+") do "+sell.name+" "+priceTx(car,price)+". O "+sell.name+" "+rt+".")}}}catch(e){}
  if(news.length){car.mnews=news.map(t=>"Rodada "+(car.mvR||1)+": "+t).concat(car.mnews||[]).slice(0,MVKEEP)}};
 /* você comprou de um rival: ele recebe o dinheiro */
 const _cb=carBuy;carBuy=function(S,src,id){const car=S.car;let it=null;try{if(src==="liga")it=mkList(S,"liga").find(x=>x.p.id===id)}catch(e){}
  const c0=car?car.cash:0,r=_cb.apply(this,arguments);
  try{if(it&&car&&car.cash<c0&&squad(S).some(p=>p.id===id))addCash(car,it.club,c0-car.cash)}catch(e){}return r};
 /* você vendeu pra um rival: ele paga; sem caixa, desiste */
 const _ba=bidAns;bidAns=function(S,i,ok){const car=S.car,b=(car&&car.bids||[])[i];
  try{if(ok&&b&&S.season.tab.some(x=>x.name===b.club&&!x.me)&&clubCash(car,b.club)<b.price){car.bids.splice(i,1);const p=squad(S).find(q=>q.id===b.id);return "O "+b.club+" gastou o caixa em outro reforço e retirou a proposta por "+(p?p.name:"ele")+"."}}catch(e){}
  const r=_ba.apply(this,arguments);
  try{if(ok&&b&&S.season.tab.some(x=>x.name===b.club))addCash(car,b.club,-b.price)}catch(e){}return r};

 /* ---------- entre temporadas ---------- */
 const _ce=carEnd;carEnd=function(S){const car=S.car;let plan=null;
  /* antes de os elencos evoluírem: decide quem investe, quem corta, e mexe na força do clube */
  try{if(car&&!car.ol&&S.season){const st=standing(S.season),n=st.length,C=cb(car),byN={};car.world.forEach((L,d)=>L.forEach(c=>byN[c.n]=[c,d]));plan=[];
   st.filter(r=>!r.me).forEach(r=>{const i=st.indexOf(r),inc=teamVal(r)*(0.10+0.12*(n-1-i)/(n-1)),cash=(C[r.name]||0)+inc,pol=polOf(r.name),cw=byN[r.name];if(!cw)return;
    let a=null;if(cash>inc*2.2&&pol!=="vendedor"){a="inv";C[r.name]=cash*0.55}else if(cash<inc*0.6){a="corte";C[r.name]=cash*1.1}else if(pol==="vendedor"&&Math.random()<0.5){a="vende";C[r.name]=cash*1.3}else{C[r.name]=cash;if(pol==="formador"&&Math.random()<0.5)a="base"}
    if(a)plan.push({n:r.name,a})});
   const delta={};plan.forEach(x=>{if(x.a==="inv")delta[x.n]=1;if(x.a==="corte"||x.a==="vende")delta[x.n]=-1});
   car.world.forEach(L=>{let D=0;L.forEach(c=>{if(delta[c.n]){c.r+=delta[c.n];D+=delta[c.n]}});
    const adj=L.filter(c=>!delta[c.n]&&c.n!==car.me).sort(()=>Math.random()-0.5);for(let i=0;i<Math.abs(D)&&adj.length;i++){adj[i%adj.length].r-=Math.sign(D)}})}}catch(e){try{logE(e)}catch(x){}}
  const res=_ce.apply(this,arguments);
  /* depois que os elencos foram salvos: cada notícia é uma mudança de verdade no elenco */
  try{if(plan&&car.world){const byN={};car.world.forEach(L=>L.forEach(c=>byN[c.n]=c));const news=[];
   plan.forEach(x=>{const c=byN[x.n];if(!c||!c.sq||!c.sq.slots)return;const sl=c.sq.slots,bn=c.sq.bench||[],avg=sl.reduce((a,p)=>a+p.ovr,0)/sl.length;
    const idx=sl.map((p,i)=>i).filter(i=>sl[i].pos[0]!=="GOL"),wi=idx.slice().sort((a,b)=>sl[a].ovr-sl[b].ovr)[0],bi=idx.slice().sort((a,b)=>sl[b].ovr-sl[a].ovr)[0];
    if(x.a==="inv"&&wi!=null){const q=newRep(c.n,sl[wi].pos[0],Math.round(avg+R(2,4)),false);sl[wi]=q;news.push("O "+c.n+" abriu o cofre e contratou "+q.name+" ("+q.ovr+", "+q.pos[0]+") para a próxima temporada.")}
    if(x.a==="corte"&&bi!=null){const old=sl[bi],q=newRep(c.n,old.pos[0],old.ovr-R(5,8),Math.random()<0.5);sl[bi]=q;news.push("O "+c.n+" está sem dinheiro e vendeu "+old.name+" ("+old.ovr+") pra pagar a folha.")}
    if(x.a==="vende"&&bi!=null){const old=sl[bi],q=newRep(c.n,old.pos[0],old.ovr-R(4,7),false);sl[bi]=q;news.push("O "+c.n+" vendeu o craque "+old.name+" ("+old.ovr+") para fora e fez caixa.")}
    if(x.a==="base"&&bn.length){const k=bn.map((p,i)=>i).sort((a,b)=>bn[a].ovr-bn[b].ovr)[0];const q=newRep(c.n,bn[k].pos[0],Math.round(avg-R(4,7)),true);bn[k]=q;news.push("O "+c.n+" subiu "+q.name+" ("+q.age+" anos, "+q.pos[0]+") da base. Promete.")}});
   news.slice(0,5).forEach(t=>{try{bibNews(car,t)}catch(e){}});car.offN=news}}catch(e){try{logE(e)}catch(x){}}
  return res};
})();
