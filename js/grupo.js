/* ============ DONO DE GRUPO (sketch 42, bloco 3a) ============
   car.grp guarda os clubes que são seus e que você NÃO treina. O clube treinado continua em car.own, como no sketch 38.
   car.grp = { clubs:[G], tabs:{"PAIS:div":{rows,res}}, goal:{k,y,done}|null, dn:[objetivos já cumpridos], tit:[], kcs:[], show }
   G = { n, k (país), paid, y, cash, cash0, warn, mgr:{nm,lv,sal}, opts:[3 técnicos]|null, ins, d0, fin:{i,o}, yj, top:{}, lr (último jogo), rp, sgp }
   Só lógica aqui: nada de S/M/scr de tela (regra 2 do LEIA-ME). A tela fica em ui-grupo.js.

   Como os clubes do grupo jogam:
   - Na MESMA divisão do clube treinado: já são adversários de verdade na tabela da temporada. O técnico contratado soma força na linha da tabela.
   - Em outra divisão ou outro país: a divisão inteira ganha uma tabela resumida (g.tabs), rodada a rodada, junto com a sua liga.
     No fim do ano é essa tabela que decide a ordem da divisão (grpOrd, usado em carEnd e extYear), então placar e tabela final batem.

   Números de calibragem, todos aqui:
   GMAX: clubes no grupo, contando o treinado. GBON: força que o técnico soma, por nível (1 a 5). GSAL: salário do técnico por ano, em fração da cota do clube.
   GFINE: multa pra trocar de técnico (fração do salário anual de quem sai). GCASH0: caixa com que o clube chega (fração da cota).
   GREV: renda por ano em fração da folha do elenco, no meio da tabela (vai de GREV-0,25 no último a GREV+0,25 no primeiro). Somando a premiação da liga, quem fica em cima dá lucro e quem fica embaixo dá prejuízo. GGOAL: prêmio (R$ mi no bolso) e reputação por objetivo. */
const GMAX=3,GLVN=["","Iniciante","Regular","Bom","Muito bom","De ponta"],GBON=[0,-2,-1,0,1.5,3],GSAL=[0,.012,.02,.035,.06,.1],GFINE=0.5,GCASH0=0.25,GREV=0.85;
const GINS={eq:["Equilibrado","Sem ordem especial."],fr:["Jogar pra frente","Mais gols dos dois lados. Vale quando o seu time é o mais forte."],seg:["Segurar resultado","Menos gols dos dois lados. Vale contra time mais forte."],jov:["Minutos aos jovens","O time rende um pouco menos, e as promessas do elenco têm mais chance de evoluir no fim do ano."],poup:["Poupar titulares pra copa","Na liga o time rende um pouco menos; nos jogos da Copa Nacional rende mais."]};
const GGOAL={nat2:{t:"Campeão nacional em 2 países",d:"Ganhar a primeira divisão de dois países diferentes com clubes seus.",pay:6,rep:4},
 pir:{t:"Três degraus no mesmo país",d:"Fechar uma temporada com três clubes seus no mesmo país, cada um numa divisão diferente. Só dá no Brasil e na Inglaterra.",pay:2,rep:2},
 cn:{t:"Continental com um, nacional com outro",d:"Ganhar a Copa Continental com um clube seu e a primeira divisão com outro clube seu.",pay:10,rep:5}};
const grpOf=car=>{const g=car.grp||(car.grp={clubs:[]});g.clubs=g.clubs||[];g.tabs=g.tabs||{};g.dn=g.dn||[];g.tit=g.tit||[];g.kcs=g.kcs||[];g.big=g.big||[];g.cups=g.cups||{};if(g.goal===undefined)g.goal=null;return g};
const grpN=car=>car&&car.grp&&car.grp.clubs?car.grp.clubs.length:0;
const ownedN=car=>grpN(car)+(isOwner(car)?1:0);
const grpHas=(car,n)=>grpN(car)>0&&car.grp.clubs.some(G=>G.n===n);
function grpLoc(car,n){const me=car.pais||"BR";for(let d=0;d<car.world.length;d++){const c=car.world[d].find(x=>x.n===n);if(c)return {c,k:me,d,W:car.world}}
  for(const k of Object.keys(car.ext||{})){const W=car.ext[k].w;for(let d=0;d<W.length;d++){const c=W[d].find(x=>x.n===n);if(c)return {c,k,d,W}}}return null}
const gSame=(car,L)=>L.k===(car.pais||"BR")&&L.d===car.div;
const gStand=tb=>tb.rows.slice().sort((a,b)=>b.pts-a.pts||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf);
function clubPriceW(W,c,d){const rank=W[d].slice().sort((a,b)=>b.r-a.r).findIndex(x=>x.n===c.n)+1,v0=clamp(rd(1+(3-d)*2+(8-rank)/5),1,9),st=STK.reduce((a,k)=>a+(((c.st&&c.st[k])||v0)-1),0);return priceK(CLUBK*cotaC(c)*(1+0.01*st)*Math.sqrt(c.fans||1))}
const gSqPay=sq=>sq?sq.slots.concat(sq.bench||[]).reduce((a,p)=>a+(p?wage(p):0),0):0;
function mgrOpts(car,c){return [R(1,2),3,R(4,5)].map(lv=>({nm:mkRep(c.n,"MEI",70,R(38,62),c.pl).name,lv,sal:GSAL[lv]*cotaC(c)*(0.9+Math.random()*0.2)}))}
const gBon=(G,cup)=>!G?0:(G.mgr?GBON[G.mgr.lv]+(G.ins==="jov"?-1.5:0)+(G.ins==="poup"?(cup?GPOUP:-GPOUP):0):0)+GUPCT*((G.up||{}).ct||0)+(G.rx||0);
const gMul=G=>!G?1:G.ins==="fr"?1.2:G.ins==="seg"?0.78:1;
/* rodízio de todos contra todos: a rodada r devolve os pares por índice */
function rrPairs(r,n){n=n-(n%2);const idx=[...Array(n).keys()],pr=[];for(let k=0;k<r%(n-1);k++)idx.splice(1,0,idx.pop());for(let i=0;i<n/2;i++)pr.push([idx[i],idx[n-1-i]]);return pr}
/* começo de temporada: técnico em toda vaga, tabela resumida de cada divisão com clube seu, extrato zerado */
function grpSeason(S){const car=S.car;if(!car)return;const g=grpOf(car);g.tabs={};g.show=0;g.big=[];g.cups={};g.mvy=0;g.clubs=g.clubs.filter(G=>grpLoc(car,G.n)&&G.n!==car.me);
  g.clubs.forEach(G=>{const L=grpLoc(car,G.n);G.k=L.k;G.d0=L.d;L.c.keep=1;if(!G.mgr)G.mgr=(G.opts&&G.opts[1])||mgrOpts(car,L.c)[1];G.opts=null;if(!GINS[G.ins])G.ins="eq";
    G.cash0=G.cash;G.fin={i:0,o:0,c:0};G.yj=0;G.top={};G.lr=null;G.rp=null;G.sgp=null;G.mvw=null;G.sw=0;G.cup={alive:true,log:[]};G.mk=null;G.ct=G.contNext?gCtStart(car,G,L.k):null;G.contNext=0;if(L.k!==(car.pais||"BR")&&!g.cups[L.k])g.cups[L.k]={br:gCupField(car,L.k)};
    if(gSame(car,L)){const row=S.season.tab.find(r=>r.name===G.n);if(row){row.s0=row.str;row.str=row.s0+gBon(G)}}
    else{getSq(car,L.c);const key=L.k+":"+L.d;if(!g.tabs[key])g.tabs[key]={rows:L.W[L.d].map(c=>({n:c.n,pts:0,w:0,d:0,l:0,gf:0,ga:0})),res:[]}}})}
function gScor(G,L,n){const W={ATA:5,PON:4,MEI:3,VOL:1.5,LAT:1,ZAG:1,GOL:0},w=L.map(p=>p?W[p.pos[0]]||1:0),tot=w.reduce((a,x)=>a+x,0),out=[];
  for(let k=0;k<n;k++){let u=Math.random()*tot,i=0;while(i<L.length-1&&(u-=w[i])>0)i++;const p=L[i];if(!p)continue;out.push([R(1,90),p.name]);G.top[p.name]=(G.top[p.name]||0)+1}
  return out.sort((a,b)=>a[0]-b[0])}
/* posição e pontos de um clube do grupo agora */
function gInfo(S,G){const car=S.car,L=grpLoc(car,G.n);if(!L)return null;const same=gSame(car,L),tb=car.grp.tabs[L.k+":"+L.d];let st=null;
  if(same&&S.season)st=standing(S.season).map(r=>({name:r.me?car.me:r.name,me:(r.me?car.me:r.name)===G.n,pts:r.pts,w:r.w,d:r.d,l:r.l,gf:r.gf,ga:r.ga}));
  else if(tb)st=gStand(tb).map(r=>({name:r.n,me:r.n===G.n,pts:r.pts,w:r.w,d:r.d,l:r.l,gf:r.gf,ga:r.ga}));
  const i=st?st.findIndex(r=>r.me):-1,row=i>=0?st[i]:null;
  return {L,same,st,pos:i+1,n:st?st.length:NT,pts:row?row.pts:0,j:row?row.w+row.d+row.l:0,where:(L.k!==(car.pais||"BR")?CT[L.k].n+", ":"")+divNm(L.k,L.d)}}
/* uma rodada de liga: roda as tabelas resumidas, lê o resultado dos clubes que estão na sua liga e fecha o caixa da rodada de cada clube */
function grpRound(S,T,ev){const car=S.car,g=car&&car.grp;if(!g||!g.clubs||!g.clubs.length)return;const own={},me=car.pais||"BR";g.clubs.forEach(G=>{own[G.n]=G});
  Object.keys(g.tabs||{}).forEach(key=>{const tb=g.tabs[key],k=key.split(":")[0],d=+key.split(":")[1],W=k===me?car.world:(car.ext&&car.ext[k]&&car.ext[k].w);if(!W||!W[d])return;const by={};W[d].forEach(c=>{by[c.n]=c});tb.res=[];
    rrPairs(ev.r,tb.rows.length).forEach(([i,j])=>{const a=tb.rows[i],b=tb.rows[j],ca=by[a.n],cb=by[b.n];if(!ca||!cb)return;const Ga=own[a.n],Gb=own[b.n],sa=ca.r+gBon(Ga),sb=cb.r+gBon(Gb),m=gMul(Ga)*gMul(Gb);
      const fx=grpFixRes(S,a.n,b.n,ev.r),ga=fx?fx[0]:pois(1.35*Math.exp((sa-sb)/14)*m),gb=fx?fx[1]:pois(1.35*Math.exp((sb-sa)/14)*m);addRes(a,b,ga,gb);tb.res.push([a.n,ga,gb,b.n]);
      if(Ga){const q=getSq(car,ca);Ga.lr={r:ev.r,opp:b.n,gf:ga,ga:gb,sc:fx&&fx[2]===a.n?fx[3]:gScor(Ga,q.slots,ga),me:fx&&fx[2]===a.n?1:0}}
      if(Gb){const q=getSq(car,cb);Gb.lr={r:ev.r,opp:a.n,gf:gb,ga:ga,sc:fx&&fx[2]===b.n?fx[3]:gScor(Gb,q.slots,gb),me:fx&&fx[2]===b.n?1:0}}})});
  g.clubs.forEach(G=>{const L=grpLoc(car,G.n);if(!L)return;let sq=null;
    if(gSame(car,L)){const i=T.tab.findIndex(r=>r.name===G.n);if(i<0)return;const row=T.tab[i],pr=ev.pairs.find(p=>p.includes(i));sq=row.team&&row.team.roster;
      if(pr){const o=T.tab[pr[0]===i?pr[1]:pr[0]],p0=G.rp||{gf:0,ga:0},gf=Math.max(0,row.gf-p0.gf),ga=Math.max(0,row.ga-p0.ga),old=G.sgp||{},sc=[];
        if(sq)sq.slots.concat(sq.bench).forEach(p=>{if(!p)return;for(let x=(p.sg||0)-(old[p.id]||0);x>0&&sc.length<gf;x--){sc.push([R(1,90),p.name]);G.top[p.name]=(G.top[p.name]||0)+1}});
        G.lr={r:ev.r,opp:o.me?car.me:o.name,gf,ga,sc:sc.sort((x,y)=>x[0]-y[0])}}
      G.rp={gf:row.gf,ga:row.ga};if(sq){G.sgp={};sq.slots.concat(sq.bench).forEach(p=>{if(p&&p.sg)G.sgp[p.id]=p.sg})}row.str=(row.s0!=null?row.s0:row.str)+gBon(G)}
    else sq=getSq(car,L.c);
    if(G.ins==="jov")G.yj=(G.yj||0)+1;
    const inf=gInfo(S,G),n=inf?inf.n:NT,pos=inf&&inf.pos?inf.pos:n/2,u=gUp(G),spo=gSqPay(sq)/T.nr*GSPON*(1+GUPCOM*u.com),inc=gSqPay(sq)/T.nr*(GREV-GSPON-0.25+0.5*(n-pos)/Math.max(1,n-1))*(1+GUPEST*u.est)+spo,out=(gSqPay(sq)+(G.mgr?G.mgr.sal:0))/T.nr;
    G.cash=(G.cash||0)+inc-out;G.fin=G.fin||{i:0,o:0};G.fin.i+=inc;G.fin.o+=out;G.fin.s=(G.fin.s||0)+spo});
  if(ev.r===T.nr-1)grpCtStep(S,6);
  g.big=(g.big||[]).filter(x=>!(x.t==="liga"&&x.stage<=ev.r));if(ev.r===T.nr-2)grpLastAsk(S,T);
  g.show=1}
/* ordem final de uma divisão que teve tabela resumida. Devolve null se não houve tabela */
function grpOrd(car,k,d,L){const tb=car.grp&&car.grp.tabs&&car.grp.tabs[k+":"+d];if(!tb||!tb.rows.some(r=>r.w+r.d+r.l>0))return null;const o=gStand(tb).map(r=>L.find(c=>c.n===r.n));return o.length===L.length&&o.every(Boolean)?o:null}
function grpDrop(car,G){const g=car.grp,L=grpLoc(car,G.n);g.clubs=g.clubs.filter(x=>x!==G);if(L)delete L.c.keep}
/* fim do ano: posição, premiação, quebra por clube, títulos, objetivo e clubes à venda pro grupo. o = {pos,d,kc,owner} do clube treinado */
function grpEnd(S,o){const car=S.car,g=grpOf(car),T=S.season,me=car.pais||"BR",out={clubs:[],goal:null,gsale:[]};
  g.clubs.slice().forEach(G=>{const L=grpLoc(car,G.n);if(!L||G.d0==null)return;const k=G.k||L.k,same=k===me&&G.d0===o.d,tb=g.tabs[k+":"+G.d0];let st=null;
    if(same)st=standing(T).map(r=>r.me?car.me:r.name);else if(tb)st=gStand(tb).map(r=>r.n);if(!st||!st.includes(G.n))return;
    const n=st.length,pos=st.indexOf(G.n)+1,last=CT[k].T.length-1,up=G.d0>0&&pos<=UPN,down=G.d0<last&&pos>n-UPN,champ=pos===1,u=cval({ovr:CT[k].T[G.d0]-3,age:28}),prize=u*(0.8+(n+1-pos)/n*1.6)+(up?2*u:0)+(champ?u:0);
    G.cash=(G.cash||0)+prize;const sq=getSq(car,L.c),grew=[];
    if(G.rx){L.c.r=rd(L.c.r+G.rx);G.rx=0}
    const inv=grpInvest(car,G,L,sq);
    for(let j=0;j<gUp(G).base;j++){const p=sq.slots.concat(sq.bench).filter(q=>q&&(q.age||30)<=21&&q.ovr<(q.pot||q.ovr)&&!grew.includes(q.name)).sort((a,b)=>(a.age||30)-(b.age||30))[0];if(!p)break;(p.pos[0]==="GOL"?["GOL"]:Object.keys(W[p.pos[0]])).forEach(a=>{p.a[a]=clamp(p.a[a]+1,30,99)});p.ovr=rd(ovrAt(p,p.pos[0]));grew.push(p.name)}
    G.contNext=((G.d0===0&&pos<=2)||(G.cup&&G.cup.won))?1:0;if(g.goal&&!g.goal.done&&G.ct&&G.ct.won)g.kcs.push({n:G.n,y:car.year});
    if(G.yj>0)sq.slots.concat(sq.bench).forEach(p=>{if(p&&isProm(p)&&Math.random()<0.8*G.yj/T.nr){(p.pos[0]==="GOL"?["GOL"]:Object.keys(W[p.pos[0]])).forEach(a=>{p.a[a]=clamp(p.a[a]+1,30,99)});p.ovr=rd(ovrAt(p,p.pos[0]));grew.push(p.name)}});
    sq.slots.forEach(p=>{if(p&&p.gmv===car.year&&(p.age||30)<=GMVAGE+1&&p.ovr<(p.pot||p.ovr)&&!grew.includes(p.name)){(p.pos[0]==="GOL"?["GOL"]:Object.keys(W[p.pos[0]])).forEach(a=>{p.a[a]=clamp(p.a[a]+1,30,99)});p.ovr=rd(ovrAt(p,p.pos[0]));grew.push(p.name)}});
    const price=clubPriceW(L.W,L.c,L.d),profit=G.cash-(G.cash0!=null?G.cash0:G.cash),tp=Object.entries(G.top||{}).sort((a,b)=>b[1]-a[1])[0];
    const x={n:G.n,k,d:G.d0,nd:L.d,pos,up,down,champ,prize,profit,price,top:tp?{n:tp[0],sg:tp[1]}:null,fi:(G.fin||{}).i||0,fo:(G.fin||{}).o||0,fc:(G.fin||{}).c||0,cup:G.cup&&G.cup.log&&G.cup.log.length?gCupTxt(G):"",cupW:!!(G.cup&&G.cup.won),grew,mgr:G.mgr?G.mgr.nm:"",ct:G.ct?gCtTxt(G):"",fk:(G.fin||{}).k||0,fs:(G.fin||{}).s||0,fu:(G.fin||{}).u||0,fm:(G.fin||{}).m||0,fv:(G.fin||{}).v||0,cn:G.contNext,inv};
    if(g.goal&&!g.goal.done&&champ&&G.d0===0)g.tit.push({n:G.n,k,y:car.year});
    if(G.cash<0&&G.warn){const debt=-G.cash,get=Math.max(0,price*BROKEK-debt);car.wal=(car.wal||0)+get;grpDrop(car,G);x.broke=true;x.get=get;x.debt=debt}
    else{G.warn=G.cash<0?car.year:0;x.warn=G.warn;x.draw=G.cash>0&&profit>0?Math.min(OWNDRAW*profit,G.cash):0}
    out.clubs.push(x)});
  if(g.goal&&!g.goal.done){if(o.owner&&o.d===0&&o.pos===1)g.tit.push({n:car.me,k:me,y:car.year});if(o.owner&&o.kc)g.kcs.push({n:car.me,y:car.year});
    const k=g.goal.k,own=g.clubs.map(G=>grpLoc(car,G.n)).filter(Boolean).map(L=>({k:L.k,d:L.d})).concat(isOwner(car)?[{k:me,d:car.div}]:[]);let ok=false;
    if(k==="nat2")ok=new Set(g.tit.map(t=>t.k)).size>=2;else if(k==="cn")ok=g.kcs.some(a=>g.tit.some(t=>t.n!==a.n));
    else if(k==="pir")ok=Object.keys(CT).some(c=>new Set(own.filter(x=>x.k===c).map(x=>x.d)).size>=3);
    if(ok){const G0=GGOAL[k];g.goal.done=car.year;g.dn.push(k);car.wal=(car.wal||0)+G0.pay;repAdd(car,G0.rep);out.goal={k,pay:G0.pay,rep:G0.rep}}}
  if(ownedN(car)>=1&&ownedN(car)<GMAX)out.gsale=grpSale(car);
  return out}
/* correção de 03/12 (IA na Carreira): o dinheiro do dono vira força. No fim do ano, o técnico usa GINVF do caixa que passar de uma folha de reserva
   pra reforçar o elenco. Cada ponto de força custa GINVK cotas do clube, rende conforme o nível do técnico (GINVM) e tem teto de GINVMAX por ano.
   A força nunca passa do teto da divisão (o mesmo do carEnd). Sobra de fração fica guardada em G.ivr pro ano seguinte. */
const GINVF=0.6,GINVK=1.5,GINVMAX=1.2,GINVM=[0,0.7,0.85,1,1.15,1.3];
function grpInvest(car,G,L,sq){const pay=gSqPay(sq),free=(G.cash||0)-pay;if(!(free>0)||!G.mgr)return null;const T=CT[G.k||L.k].T,top=T[L.d]+(L.d===0?9:6),room=top-L.c.r-(G.ivr||0);if(room<=0)return null;
  const unit=GINVK*cotaC(L.c),gain=Math.min(GINVMAX,room,free*GINVF/unit*GINVM[G.mgr.lv||3]),spend=gain/GINVM[G.mgr.lv||3]*unit;if(!(gain>0.05))return null;
  G.cash-=spend;G.fin=G.fin||{i:0,o:0};G.fin.v=(G.fin.v||0)+spend;const tot=(G.ivr||0)+gain,whole=Math.floor(tot);G.ivr=tot-whole;if(whole)L.c.r=L.c.r+whole;
  if(whole&&L.c.sq){const q=L.c.sq;q.slots.slice().sort((a,b)=>a.ovr-b.ovr).slice(0,whole*2).forEach(p=>{(p.pos[0]==="GOL"?["GOL"]:Object.keys(W[p.pos[0]])).forEach(a=>{p.a[a]=clamp(p.a[a]+2,30,99)});p.ovr=rd(ovrAt(p,p.pos[0]))})}
  return {spend,gain:+gain.toFixed(1)}}
function grpSale(car){const L=[],has=new Set((car.grp.clubs||[]).map(G=>G.n).concat(car.me)),me=car.pais||"BR",add=(k,W,d,c)=>{if(c&&!L.some(x=>x.n===c.n))L.push({n:c.n,k,d,price:clubPriceW(W,c,d)})},cheap=(W,d,m)=>pick(W[d].filter(c=>!has.has(c.n)).sort((a,b)=>clubPriceW(W,a,d)-clubPriceW(W,b,d)).slice(0,m));
  const hl=car.world.length-1;add(me,car.world,hl,cheap(car.world,hl,5));if(hl>=1)add(me,car.world,hl-1,cheap(car.world,hl-1,6));
  const X=getExt(car),ks=shuf(Object.keys(X));ks.slice(0,2).forEach(k=>{const W=X[k].w;add(k,W,W.length-1,cheap(W,W.length-1,6))});
  if(ks[2]){const W=X[ks[2]].w;add(ks[2],W,0,cheap(W,0,8))}
  /* correção de 03/12: todo ano aparece pelo menos 1 clube de 1ª divisão do outro continente (América do Sul vê Europa; Europa e Afro-Ásia veem América do Sul e Europa).
     Mesmo critério de preço dos outros: um dos 8 mais baratos da 1ª divisão daquele país. */
  const myCo=ctOf(car).co,want=myCo==="EU"?"SA":"EU",isW=x=>x.d===0&&CT[x.k]&&CT[x.k].co===want&&(want!=="SA"||["BR","AR"].includes(x.k));
  if(!L.some(isW)){const ok=shuf(Object.keys(X).filter(k=>CT[k]&&CT[k].co===want)).sort((a,b)=>(want==="SA"?(["BR","AR"].includes(b)?1:0)-(["BR","AR"].includes(a)?1:0):0));for(const k of ok){const W=X[k].w,c=cheap(W,0,8);if(c){add(k,W,0,c);break}}}
  return L}
/* quem tem clube no grupo não se muda ao comprar: a lista antiga (ownBuy) fica só com o clube treinado, e convite de clube do grupo some */
function grpSaleFix(car){const e=car.end;if(!e||!grpN(car))return;e.sale=(e.sale||[]).filter(x=>x.cur&&ownedN(car)<GMAX);const of=(e.offers||[]).filter(o=>!grpHas(car,o.n));if(of.length||!(e.fired||e.broke))e.offers=of}
function grpBuy(S,i){const car=S.car,e=car.end,x=e&&e.grp&&(e.grp.gsale||[])[i];if(!x||!buyOk(car)||ownedN(car)<1||ownedN(car)>=GMAX||(car.wal||0)<x.price-1e-9)return false;const L=grpLoc(car,x.n);if(!L||x.n===car.me||grpHas(car,x.n))return false;
  car.wal-=x.price;L.c.keep=1;getSq(car,L.c);grpOf(car).clubs.push({n:x.n,k:L.k,paid:x.price,y:car.year+1,cash:GCASH0*cotaC(L.c),warn:0,mgr:null,opts:mgrOpts(car,L.c),ins:"eq"});
  e.grp.gsale=ownedN(car)<GMAX?e.grp.gsale.filter(y=>y.n!==x.n):[];e.grp.bought=(e.grp.bought||[]).concat(x.n);grpSaleFix(car);return true}
function grpSwap(S,i){const car=S.car,G=car.grp&&car.grp.clubs[i],L=G&&grpLoc(car,G.n);if(!L)return false;G.opts=mgrOpts(car,L.c);return true}
function grpSwapNo(S,i){const G=S.car.grp&&S.car.grp.clubs[i];if(G&&G.mgr)G.opts=null}
/* contrata: na vaga aberta é de graça; trocando, o clube paga a multa de quem sai. Devolve a multa paga (0 se não houve) ou -1 se não deu */
function grpHire(S,i,j){const G=S.car.grp&&S.car.grp.clubs[i],o=G&&G.opts&&G.opts[j];if(!o)return -1;const fine=G.mgr?GFINE*G.mgr.sal:0;G.cash=(G.cash||0)-fine;G.mgr=o;G.opts=null;return fine}
function grpIns(S,i,v){const G=S.car.grp&&S.car.grp.clubs[i];if(!G||!GINS[v])return false;G.ins=v;return true}
function grpPut(S,i,k){const car=S.car,G=car.grp&&car.grp.clubs[i];if(!G)return 0;const v=(car.wal||0)*({q:.25,h:.5,a:1}[k]||0);if(!(v>0))return 0;car.wal-=v;G.cash=(G.cash||0)+v;
  if(G.cash>=0){G.warn=0;const x=car.end&&car.end.grp&&car.end.grp.clubs.find(y=>y.n===G.n);if(x)x.warn=0}return v}
/* correção de 03/12 (destino pro dinheiro no fim de jogo): dono do clube treinado pode mandar dinheiro do caixa dele pra um clube do grupo.
   Não pode deixar o caixa do clube treinado abaixo de uma folha (GPUTR) nem no vermelho. No fim do ano, o que passar da reserva do clube do grupo vira reforço (grpInvest). */
const GPUTR=1;
function grpPutC(S,i,k){const car=S.car,G=car.grp&&car.grp.clubs[i];if(!G||!isOwner(car))return 0;const free=(car.cash||0)-GPUTR*payroll(S);if(!(free>0))return 0;const v=free*({q:.25,h:.5,a:1}[k]||0);if(!(v>0))return 0;
  car.cash-=v;G.cash=(G.cash||0)+v;if(car.fin)car.fin.gp=(car.fin.gp||0)+v;if(G.cash>=0){G.warn=0;const x=car.end&&car.end.grp&&car.end.grp.clubs.find(y=>y.n===G.n);if(x)x.warn=0}return v}
function grpDraw(S,i){const car=S.car,G=car.grp&&car.grp.clubs[i],x=G&&car.end&&car.end.grp&&car.end.grp.clubs.find(y=>y.n===G.n);if(!x||!(x.draw>0)||x.drawn)return 0;const v=Math.min(x.draw,Math.max(0,G.cash));G.cash-=v;car.wal=(car.wal||0)+v;x.drawn=v;return v}
function grpSell(S,i){const car=S.car,G=car.grp&&car.grp.clubs[i],L=G&&grpLoc(car,G.n);if(!L||car.phase!=="end")return false;const price=clubPriceW(L.W,L.c,L.d),debt=Math.max(0,-(G.cash||0)),get=Math.max(0,price*SELLK-debt);
  car.wal=(car.wal||0)+get;grpDrop(car,G);const e=car.end;if(e){e.grp=e.grp||{clubs:[],gsale:[]};let x=e.grp.clubs.find(y=>y.n===G.n);if(!x){x={n:G.n,k:L.k,d:L.d,nd:L.d};e.grp.clubs.push(x)}x.sold={get,debt}}return true}
function grpGoal(S,k){const car=S.car,g=grpOf(car);if(!GGOAL[k]||ownedN(car)<2||(g.goal&&!g.goal.done)||g.dn.includes(k))return false;g.goal={k,y:car.year};g.tit=[];g.kcs=[];return true}

/* ============ DONO DE GRUPO, segunda entrega (sketch 43, bloco 3b) ============
   Copas: cada clube do grupo disputa a Copa Nacional do país dele. No país do clube treinado é a mesma chave da temporada (T.ko.nac);
   fora, uma chave própria por país em g.cups[país] = {br:[64 clubes]}. G.cup = {alive, won, log:[{st,opp,gf,ga,pen,win}], at, vs}.
   grpCupPre roda ANTES do koAdvance da fase (decide o jogo de cada clube do grupo e marca o vencedor em K.fix); grpCupPost roda DEPOIS (situação e oferta de jogo grande).
   Jogos grandes: g.big = [{n, t:"nac"|"liga", stage, opp:{n,r,pl}, stake, res, no}]. Você assume pelo molde da Seleção (car.natRun com nat.gb); o resultado fica em res
   e é usado quando a fase (ou a última rodada) é processada. Sem res, o técnico contratado decide por simulação.
   Promessa: grpMove. Trocar o clube treinado: grpCoach.
   Números: GPOUP (força que "poupar titulares" tira na liga e soma na copa), GMVY (movimentos por ano), GMVAGE (idade máxima), GCUPK (premiação da copa, igual à do clube treinado). */
const GPOUP=1.5,GMVY=3,GMVAGE=23;
const gCupPrize=(k,s)=>18*wage({ovr:CT[k].T[0]})*0.9*KN.nac[2][s];
function gCupField(car,k){const W=car.ext[k].w,T=CT[k].T,last=T.length-1,lo=T[last]-7-(3-last)*3,pp=CT[k].pp||CPL0,L=W.flatMap((D,d)=>D.map(c=>({n:c.n,r:c.r,pl:c.pl||"CR",d}))),seen=new Set(L.map(x=>x.n));let q=0;
  while(L.length<64&&q++<2000){const n=pick(["Operário","Ferroviário","União","Esportiva","Juventude","Comercial","Industrial","Recreativo"])+" "+pick(pp);if(seen.has(n))continue;seen.add(n);L.push({n,r:lo+R(-3,2),pl:CT[k].pl,am:1})}return shuf(amReg(L))}
const gCupK=(S,G)=>{const car=S.car,me=car.pais||"BR",T=S.season;return (G.k||me)===me?(T&&T.ko&&T.ko.nac):(car.grp.cups||{})[G.k]};
function gCupTxt(G){const cp=G.cup;if(!cp)return "";const N=KN.nac[1],l=cp.log[cp.log.length-1];return cp.won?"campeão":cp.alive?"na disputa"+(l?", vai jogar a fase \""+N[Math.min(5,l.st+1)]+"\"":""):l?"eliminado na fase \""+N[l.st]+"\"":"fora"}
/* elenco de um clube do grupo: na liga do clube treinado é o time da tabela; fora dela é o c.sq */
function gSqOf(S,G){const car=S.car,L=grpLoc(car,G.n);if(!L)return null;if(gSame(car,L)&&S.season){const row=S.season.tab.find(r=>r.name===G.n);if(row&&row.team)return {form:row.team.form0,slots:row.team.roster.slots,bench:row.team.roster.bench,row}}return getSq(car,L.c)}
function grpCupPre(S,T,ev){const car=S&&S.car,g=car&&car.grp;if(!g||!g.clubs||!g.clubs.length||!ev||ev.type!=="nac")return;const own={};g.clubs.forEach(G=>{own[G.n]=G});
  if(g.ctAt!==car.year+":"+ev.stage){g.ctAt=car.year+":"+ev.stage;grpCtStep(S,ev.stage)}
  g.clubs.forEach(G=>{const cp=G.cup;if(!cp||!cp.alive||cp.at===ev.stage)return;const K=gCupK(S,G),L=grpLoc(car,G.n);if(!K||!K.br||K.br.length<2||!L)return;const i=K.br.findIndex(e=>e.n===G.n);if(i<0){cp.alive=false;return}
    const opp=K.br[i^1];if(!opp)return;if(opp.n===car.me){cp.vs=ev.stage;return}
    const Go=own[opp.n],b=(g.big||[]).find(x=>x.t==="nac"&&x.n===G.n&&x.stage===ev.stage&&x.res),k=G.k||L.k;let r;
    if(b)r=b.res;else{const sa=L.c.r+gBon(G,1),sb=opp.r+(Go?gBon(Go,1):0),gf=pois(1.35*Math.exp((sa-sb)/14)),ga=pois(1.35*Math.exp((sb-sa)/14));let win=gf>ga,pen="";if(gf===ga){win=Math.random()<0.5;const x=R(3,5);pen=win?x+" a "+(x-1):(x-1)+" a "+x}
      const q=gSqOf(S,G);r={gf,ga,pen,win,sc:q?gScor(G,q.slots,gf):[]}}
    K.fix=K.fix||{};K.fix[G.n]=!!r.win;cp.at=ev.stage;cp.log.push({st:ev.stage,opp:opp.n,gf:r.gf,ga:r.ga,pen:r.pen||"",win:!!r.win,me:b?1:0});
    if(r.win){const pz=gCupPrize(k,ev.stage);G.cash=(G.cash||0)+pz;G.fin=G.fin||{i:0,o:0};G.fin.c=(G.fin.c||0)+pz}
    if(Go&&Go.cup){Go.cup.at=ev.stage;Go.cup.log.push({st:ev.stage,opp:G.n,gf:r.ga,ga:r.gf,pen:r.pen?r.pen.split(" a ").reverse().join(" a "):"",win:!r.win});if(!r.win){const pz=gCupPrize(Go.k||k,ev.stage);Go.cash=(Go.cash||0)+pz;Go.fin=Go.fin||{i:0,o:0};Go.fin.c=(Go.fin.c||0)+pz}}});
  g.big=(g.big||[]).filter(x=>!(x.t==="nac"&&x.stage<=ev.stage));
  Object.keys(g.cups||{}).forEach(k=>{const K=g.cups[k];if(K.at===ev.stage)return;K.at=ev.stage;koAdvance(K,null,false)})}
function grpCupPost(S,T,ev){const car=S&&S.car,g=car&&car.grp;if(!g||!g.clubs||!g.clubs.length||!ev||ev.type!=="nac")return;
  g.clubs.forEach(G=>{const cp=G.cup;if(!cp||!cp.alive)return;const K=gCupK(S,G);if(!K||!K.br)return;const i=K.br.findIndex(e=>e.n===G.n);
    if(cp.vs===ev.stage){cp.log.push({st:ev.stage,opp:car.me,win:i>=0,vs:1});cp.vs=null;cp.at=ev.stage}
    if(i<0){cp.alive=false;return}if(K.br.length===1){cp.alive=false;cp.won=true;return}
    const nx=ev.stage+1,opp=K.br[i^1];
    if(nx>=4&&opp&&opp.n!==car.me&&!grpHas(car,opp.n)&&!g.big.some(x=>x.t==="nac"&&x.n===G.n&&x.stage===nx))g.big.push({n:G.n,t:"nac",stage:nx,opp:{n:opp.n,r:opp.r,pl:opp.pl||"CR",am:opp.am?1:0},res:null})})}
/* última rodada da liga: vale título, acesso ou queda? Só olha os pontos (quem pode passar quem). */
function gStake(inf){if(!inf||!inf.st||!inf.pos)return "";const st=inf.st,P=st[inf.pos-1].pts,n=st.length,ot=st.filter(r=>!r.me),best=1+ot.filter(o=>o.pts>P+3).length,worst=1+ot.filter(o=>o.pts+3>=P).length,d=inf.L.d,last=CT[inf.L.k].T.length-1;
  return d===0&&best===1&&worst>1?"o título":d>0&&best<=UPN&&worst>UPN?"o acesso":d<last&&worst>n-UPN&&best<=n-UPN?"a permanência":""}
function grpLastAsk(S,T){const car=S.car,g=car.grp,lr=T.nr-1;g.clubs.forEach(G=>{const inf=gInfo(S,G),stake=gStake(inf);if(!stake)return;let o=null;
    if(inf.same){const lev=T.cal.find(e=>e.type==="liga"&&e.r===lr),i=T.tab.findIndex(r=>r.name===G.n),pr=lev&&lev.pairs.find(p=>p.includes(i));if(!pr)return;const row=T.tab[pr[0]===i?pr[1]:pr[0]];if(row.me)return;o={n:row.name,r:rd(row.s0!=null?row.s0:row.str),pl:"CR"}}
    else{const tb=g.tabs[inf.L.k+":"+inf.L.d];if(!tb)return;const i=tb.rows.findIndex(r=>r.n===G.n),pr=rrPairs(lr,tb.rows.length).find(p=>p.includes(i));if(!pr)return;const nm=tb.rows[pr[0]===i?pr[1]:pr[0]].n,c=inf.L.W[inf.L.d].find(x=>x.n===nm);if(!c)return;o={n:c.n,r:c.r,pl:c.pl||"CR"}}
    if(grpHas(car,o.n))return;g.big.push({n:G.n,t:"liga",stage:lr,opp:o,stake,res:null})})}
/* placar de um jogo da última rodada que você jogou no lugar do técnico: [gols de a, gols de b, clube seu, gols com minuto] ou null */
function grpFixRes(S,an,bn,r){const g=S.car&&S.car.grp,x=g&&(g.big||[]).find(y=>y.t==="liga"&&y.res&&y.stage===r&&(y.n===an||y.n===bn));return !x?null:x.n===an?[x.res.gf,x.res.ga,x.n,x.res.sc||[]]:[x.res.ga,x.res.gf,x.n,x.res.sc||[]]}
const grpBigTxt=b=>b.t==="nac"?"Copa Nacional, "+KN.nac[1][b.stage]:b.t==="cont"?"Copa Continental, "+GCTS[b.stage]:b.t==="mund"?"Mundial de Clubes, "+GMDS[b.stage-5]:"Última rodada da liga, valendo "+b.stake;
/* monta o jogo grande: o elenco do clube do grupo entra numa partida avulsa, como a Seleção. Lesão e cansaço não voltam para o clube */
function grpBigBuild(S,i){const car=S.car,g=car.grp,b=g&&(g.big||[])[i],G=b&&g.clubs.find(x=>x.n===b.n),sq=G&&gSqOf(S,G);if(!sq||b.res||b.no||car.phase!=="season")return null;
  const N=newRun(FORMS[sq.form]?sq.form:S.form,S.ins,"nat");N.offer=null;N.spin=false;
  N.res=sq.slots.concat(sq.bench).filter(Boolean).map(p=>{const q=JSON.parse(JSON.stringify(p));if(!q.age)carInit(q);return Object.assign(q,{sta:100,unav:0,why:"",hurt:false,injN:0,sat:false,moral:0,sad:false,yc:0,nota:6,ms:MS(),left:false,gone:false,sg:0,gp:0,gp0:0,tc:0,tg:0,idb:0,mine:true,clubN:G.n,country:G.n})});
  autoXI(N);const xi=N.slots.filter(z=>z.p).reduce((a,z)=>a+ovrAt(z.p,z.pos),0)/11;
  N.nat={t:grpBigTxt(b),wc:false,y:car.year,stage:0,xi,log:[],opps:[{n:b.opp.n,r:b.opp.r,pl:b.opp.pl||"CR"}],gb:{n:G.n,t:b.t,st:b.stage,stake:b.stake||"",mgr:G.mgr?G.mgr.nm:""}};return N}
function grpBigOpp(S0,nt){const car=S0.car,e=nt.opps[0],T=S0.season,row=T&&T.tab.find(r=>r.team&&r.name===e.n);if(row)return row.team;const c=clubFind(car,e.n);if(c)return sqTeam(car,c,getSq(car,c));
  const O=mkOppFrom([e.n,"",e.r,e.pl],clamp(e.r,58,97));O.name=e.n;O.key=e.n;O.slots.map(z=>z.p).concat(O.bench).forEach(p=>{carInit(p);p.sg=0});O.roster={slots:O.slots.map(s=>s.p),bench:O.bench.slice()};return O}
function grpBigDone(S,N,M){const car=S.car,g=grpOf(car),gb=N.nat.gb,b=g.big.find(x=>x.n===gb.n&&x.t===gb.t&&x.stage===gb.st),G=g.clubs.find(x=>x.n===gb.n);delete car.natRun;car.phase="season";if(!b||!G)return null;
  const sc=[];squad(N).forEach(p=>{for(let k=0;k<(p.tg||0);k++){sc.push([R(1,90),p.name]);G.top=G.top||{};G.top[p.name]=(G.top[p.name]||0)+1}});
  b.res={gf:M.gf,ga:M.ga,win:gb.t!=="liga"?!!M.win:M.gf>M.ga,pen:M.pens||"",sc:sc.sort((x,y)=>x[0]-y[0])};return b}
function grpBigNo(S,i){const b=S.car.grp&&(S.car.grp.big||[])[i];if(b&&!b.res)b.no=1}

/* ---- caminho da promessa: jogador de até GMVAGE anos muda de um clube seu para outro, sem custo ---- */
function gWinId(S){const T=S.season;if(!T||!winInfo(S).open)return -1;const ev=T.cal.slice(T.step).find(e=>e.type==="liga"),r=ev?ev.r+1:0;return (T.nr>15?[[1,5],[15,18]]:[[1,3],[8,9]]).findIndex(x=>r>=x[0]&&r<=x[1])}
const gMvKey=S=>S.car.year+":"+gWinId(S);
/* quem pode sair de cada ponta. e = "m" (clube treinado) ou índice do clube no grupo */
function grpMvList(S,e){const car=S.car;if(e==="m")return isOwner(car)?squad(S).filter(p=>(p.age||30)<=GMVAGE):[];const G=car.grp.clubs[+e],sq=G&&gSqOf(S,G);return sq?sq.slots.concat(sq.bench).filter(p=>p&&(p.age||30)<=GMVAGE):[]}
function grpMvWhy(S,from,to){const car=S.car,g=car.grp;if(!g||from===to)return "Movimento inválido.";if(car.phase!=="season"||gWinId(S)<0)return "Só dá para mover jogador com a janela de transferências aberta.";
  if((g.mvy||0)>=GMVY)return "Você já moveu "+GMVY+" jogadores neste ano. É o limite.";if((from==="m"||to==="m")&&!isOwner(car))return "O "+car.me+" não é seu: você só move jogador entre clubes dos quais é dono.";
  const key=gMvKey(S);for(const e of [from,to]){if(e==="m")continue;const G=g.clubs[+e];if(!G)return "Clube não encontrado.";if(G.mvw===key)return "O "+G.n+" já teve um movimento nesta janela.";if(G.opts&&!G.mgr)return "Escolha antes o técnico do "+G.n+"."}
  return ""}
function gRowFix(row,G){const O=row.team;O.bench=O.roster.bench.slice();O.slots.forEach((z,k)=>{z.p=O.roster.slots[k]});O.star=O.roster.slots.filter(x=>x.pos[0]!=="GOL").sort((a,b)=>b.ovr-a.ovr)[0];row.s0=O.roster.slots.reduce((a,x)=>a+x.ovr,0)/O.roster.slots.length;row.str=row.s0+gBon(G)}
function grpMove(S,from,to,id){const car=S.car,g=car.grp,er=grpMvWhy(S,from,to);if(er)return er;const p=grpMvList(S,from).find(x=>x.id===id);if(!p)return "Esse jogador não pode ser movido: só quem tem até "+GMVAGE+" anos.";
  const sqs=squad(S);
  if(from==="m"){if(sqs.length<=MINSQ)return "O elenco do "+car.me+" não pode ficar com menos de "+MINSQ+" jogadores.";if(p.pos[0]==="GOL"&&sqs.filter(x=>x.pos[0]==="GOL").length<2)return p.name+" é o único goleiro do elenco."}
  if(to==="m"&&sqs.length>=SQN)return "O elenco do "+car.me+" está cheio.";
  let dest=car.me,src=car.me,outN="";
  if(from==="m"){txPrep(S);dropP(S,id);if(S.base)saveBase(S);car.bids=(car.bids||[]).filter(b=>b.id!==id)}
  else{const G=g.clubs[+from],L=grpLoc(car,G.n),sq=gSqOf(S,G),kid=natTag(L.c,mkRep(G.n,p.pos[0],Math.max(56,p.ovr-R(3,6)),R(18,21),L.c.pl));src=G.n;
    let k=sq.slots.indexOf(p);if(k>=0)sq.slots[k]=kid;else{k=sq.bench.indexOf(p);if(k>=0)sq.bench[k]=kid}if(sq.row)gRowFix(sq.row,G);G.mvw=gMvKey(S)}
  if(to==="m"){Object.assign(p,{cg:p.cg||0,tit:p.tit||0,yrs:p.yrs||0,ct:p.ct>0?p.ct:4,wm:p.wm||1,idb:0,idl:p.idl||0,hy:p.hy||[],gp:p.gp||0,gp0:p.gp||0,sg:0,yc:0,unav:0,why:"",injN:0,hurt:false,sat:false,sta:100,moral:0,nota:6,dv:0,gs:0,left:false,ms:MS()});if(!p.age)carInit(p);plog(p,car.year,"veio do "+src+", clube do mesmo grupo");
    txPrep(S);winTake(S,p,null);if(S.base)saveBase(S)}
  else{const G=g.clubs[+to],sq=gSqOf(S,G),sl=mkSlots(sq.form,null);dest=G.n;p.sg=0;p.gmv=car.year;plog(p,car.year,"foi para o "+G.n+", clube do mesmo grupo");
    const wb=()=>sq.bench.map((x,k)=>k).filter(k=>sq.bench[k]).sort((x,y)=>sq.bench[x].ovr-sq.bench[y].ovr)[0];
    const ks=sl.map((z,k)=>k).filter(k=>canPlay(p,sl[k].pos)&&sq.slots[k].ovr<p.ovr).sort((x,y)=>sq.slots[x].ovr-sq.slots[y].ovr)[0];
    if(ks!=null){const old=sq.slots[ks];sq.slots[ks]=p;const k=wb();if(k!=null&&sq.bench[k].ovr<old.ovr){outN=sq.bench[k].name;sq.bench[k]=old}else outN=old.name}
    else{const k=wb();if(k==null)return "O "+G.n+" não tem vaga no banco.";outN=sq.bench[k].name;sq.bench[k]=p}
    if(sq.row)gRowFix(sq.row,G);G.mvw=gMvKey(S)}
  g.mvy=(g.mvy||0)+1;return p.name+" saiu do "+src+" e foi para o "+dest+"."+(outN?" Para abrir a vaga, o "+dest+" dispensou "+outN+".":"")+" Movimentos no ano: "+g.mvy+" de "+GMVY+"."}

/* ---- trocar o clube que você treina, no fim do ano: cada elenco fica no seu clube ---- */
function grpCoach(S,i){const car=S.car,g=car.grp,G=g&&g.clubs[i],L=G&&grpLoc(car,G.n),e=car.end;if(!L||car.phase!=="end"||!e)return false;
  const oc=carClub(car),was=isOwner(car),oldK=car.pais||"BR",oldN=car.me;
  if(S.base)restoreBase(S);autoXI(S);S.slots.forEach(z=>{if(!z.p)z.p=mkRep(oldN,z.pos,oc.r-4,R(18,21),oc.pl)});
  const bn=S.bench.filter(Boolean).concat(S.res||[]);while(bn.length<NB)bn.push(mkRep(oldN,pick(["ZAG","MEI","ATA"]),oc.r-6,R(18,21),oc.pl));
  oc.sq={form:S.form,slots:S.slots.map(z=>z.p),bench:bn};oc.sq.slots.concat(bn).forEach(p=>{p.sg=0});
  const q=getSq(car,L.c),pls=q.slots.concat(q.bench).filter(Boolean);delete L.c.sq;
  pls.forEach(p=>{if(!p.age)carInit(p);Object.assign(p,{cg:p.cg||0,tit:p.tit||0,yrs:p.yrs||0,ct:p.ct>0?p.ct:ctNew(p),wm:p.wm||1,idb:0,idl:p.idl||0,hy:p.hy||[],log:p.log||[[car.year,"já estava no "+G.n+" quando você assumiu"]],gp:p.gp||0,gp0:p.gp||0,sg:0,yc:0,unav:0,why:"",injN:0,hurt:false,sat:false,sta:100,moral:0,nota:6,dv:0,gs:0,left:false,gone:false,ms:MS()})});
  g.clubs.splice(i,1);
  if(was){oc.keep=1;g.clubs.push({n:oldN,k:oldK,paid:car.own.paid,y:car.own.y,cash:car.cash,warn:car.own.warn||0,mgr:null,opts:mgrOpts(car,oc),ins:"eq",sw:car.year,contNext:car.contNext?1:0})}
  car.own={n:G.n,y:G.y,paid:G.paid,warn:G.warn||0};car.cash=G.cash||0;
  if(L.k!==oldK)swapTo(car,L.k);car.me=G.n;car.div=L.d;car.contNext=!!G.contNext;car.freeUp=0;car.loans=[];car.ren=[];car.bids=[];car.shop=null;
  S.slots=mkSlots(S.form,S.ins);S.bench=Array(NB).fill(null);S.res=pls;S.sent=[];S.base=null;S.takers={fk:null,ck:null,pk:null};autoXI(S);carCols(car);
  e.sw={from:oldN,to:G.n,emp:!was};e.own={sw:true};e.offers=[];e.sale=[];e.fired=false;const x=e.grp&&(e.grp.clubs||[]).find(y=>y.n===G.n);if(x)x.now=1;
  if(e.grp)e.grp.gsale=ownedN(car)<GMAX?(e.grp.gsale||[]).filter(y=>y.n!==car.me&&!grpHas(car,y.n)):[];
  return true}

/* ============ DONO DE GRUPO, sobras (sketch 45, bloco 3º-d) ============
   Copa Continental e Mundial dos clubes do grupo: joga no ano seguinte quem fica em 1º ou 2º da primeira divisão ou ganha a Copa Nacional (a mesma regra do clube treinado).
   Tudo resumido, no ritmo das fases da Copa Nacional. Passo 0 = grupo (jogos 1 e 2); 1 = grupo (jogo 3) e classificação; 2 = quartas; 3 = semifinal; 4 = final;
   5 = semifinal do Mundial; 6 = final do Mundial (fechada junto com a última rodada da liga). Semifinal e final viram jogo grande (g.big com t "cont" ou "mund", stage = passo).
   G.ct = {alive, at, gr:[3 do grupo], op:[pontos deles], rest:[outros classificados], pts, br:[chave], mbr:[chave do Mundial], log:[{c,s,opp,gf,ga,pen,win,me}], won, mw, out}
   Patrocínio, estrutura e mercado enxutos: GSPON (fatia da folha que entra como patrocínio fixo; saiu de dentro da renda antiga, então o total de base não mudou),
   GUPK (as quatro melhorias, uma por ano por clube), GUPC (custo em fração da cota, cresce 40% a cada nível), GUPMAX, e o efeito de cada nível: GUPEST (renda de jogo),
   GUPCOM (patrocínio), GUPCT (força). Mercado: a cada janela o técnico sugere GMKN compras e GMKN vendas; o dinheiro é do caixa do clube. */
const GCTS=["grupo","grupo","quartas","semifinal","final"],GMDS=["semifinal","final"],GOUT={grupo:"na fase de grupos",quartas:"nas quartas",semifinal:"na semifinal",final:"na final"};
const GSPON=0.2,GUPC=0.05,GUPMAX=6,GUPEST=0.05,GUPCOM=0.1,GUPCT=0.4,GMKN=2; /* correção de 03/12: GUPCT era 0,25 (6 níveis davam só 1,5 de força; agora 2,4) */
const GUPK={est:["Estádio e sócios","Cada nível aumenta em 5% a renda de jogo."],com:["Comercial","Cada nível aumenta o patrocínio em 10%."],ct:["Centro de treinamento","Cada nível soma 0,4 de força ao time."],base:["Base","Cada nível faz um jovem do elenco ganhar um ponto no fim do ano."]};
const gUp=G=>G.up||(G.up={est:0,com:0,ct:0,base:0});
const gUpCost=(c,G,k)=>GUPC*cotaC(c)*(1+0.4*gUp(G)[k])*(k==="est"?1.3:1);
const gSponY=(S,G)=>{const sq=gSqOf(S,G);return gSqPay(sq)*GSPON*(1+GUPCOM*gUp(G).com)};
function grpUp(S,i,k){const car=S.car,G=car.grp&&car.grp.clubs[i],L=G&&grpLoc(car,G.n);if(!L||!GUPK[k])return "Clube não encontrado.";const u=gUp(G);
  if(G.upY===car.year)return "O "+G.n+" já fez a melhoria deste ano.";if(u[k]>=GUPMAX)return GUPK[k][0]+" já está no máximo no "+G.n+".";
  const c=gUpCost(L.c,G,k);if((G.cash||0)<c-1e-9)return "Falta caixa no "+G.n+": a melhoria custa "+money(c)+" e o clube tem "+money(Math.max(0,G.cash||0))+".";
  G.cash-=c;G.fin=G.fin||{i:0,o:0};G.fin.u=(G.fin.u||0)+c;u[k]++;G.upY=car.year;
  const rank=L.W[L.d].slice().sort((a,b)=>b.r-a.r).findIndex(x=>x.n===L.c.n)+1,v0=clamp(rd(1+(3-L.d)*2+(8-rank)/5),1,9),st=L.c.st=L.c.st||{};st[k]=Math.min(STMAX,(st[k]||v0)+1);
  if(k==="ct"&&gSame(car,L)&&S.season){const row=S.season.tab.find(r=>r.name===G.n);if(row&&row.s0!=null)row.str=row.s0+gBon(G)}
  return GUPK[k][0]+" do "+G.n+" subiu para o nível "+u[k]+". Custou "+money(c)+" ao caixa do clube."}
/* mercado: sugestões do técnico na janela aberta. Compra reforça a posição mais fraca dos titulares; venda tira um reserva valorizado e sobe um garoto */
function grpMkOf(S,G){const car=S.car;if(car.phase!=="season"||!S.season||gWinId(S)<0||!G.mgr)return null;const key=gMvKey(S);if(G.mk&&G.mk.key===key)return G.mk;
  const L=grpLoc(car,G.n),sq=gSqOf(S,G);if(!L||!sq)return null;const sl=mkSlots(sq.form,null);
  const buy=sq.slots.map((p,k)=>k).filter(k=>sq.slots[k]&&sl[k].pos!=="GOL").sort((a,b)=>sq.slots[a].ovr-sq.slots[b].ovr).slice(0,GMKN).map(k=>{const p=natTag(L.c,mkRep(G.n,sl[k].pos,sq.slots[k].ovr+R(2,4),R(22,28),L.c.pl));return {p,pos:sl[k].pos,price:cval(p)*1.1}});
  const sell=sq.bench.filter(p=>p&&p.pos[0]!=="GOL").sort((a,b)=>cval(b)-cval(a)).slice(0,GMKN).map(p=>({id:p.id,price:cval(p)*(0.9+Math.random()*0.3)}));
  return G.mk={key,buy,sell}}
function grpMk(S,i,v){const car=S.car,G=car.grp&&car.grp.clubs[i],mk=G&&grpMkOf(S,G),sq=G&&gSqOf(S,G),j=+String(v).slice(1);if(!mk||!sq)return "A janela de transferências está fechada.";G.fin=G.fin||{i:0,o:0};
  if(String(v)[0]==="b"){const x=mk.buy[j];if(!x)return "Essa sugestão não existe mais.";if((G.cash||0)<x.price-1e-9)return "Falta caixa no "+G.n+": "+x.p.name+" custa "+money(x.price)+".";
    const sl=mkSlots(sq.form,null),k=sl.map((z,q)=>q).filter(q=>sl[q].pos===x.pos&&sq.slots[q]).sort((a,b)=>sq.slots[a].ovr-sq.slots[b].ovr)[0];if(k==null)return "O "+G.n+" não tem mais vaga nessa posição.";
    const old=sq.slots[k],p=x.p;p.sg=0;plog(p,car.year,"contratado pelo "+G.n);sq.slots[k]=p;let outN=old.name;
    const wb=sq.bench.map((q,n)=>n).filter(n=>sq.bench[n]).sort((a,b)=>sq.bench[a].ovr-sq.bench[b].ovr)[0];if(wb!=null&&sq.bench[wb].ovr<old.ovr){outN=sq.bench[wb].name;sq.bench[wb]=old}
    G.cash-=x.price;G.fin.m=(G.fin.m||0)-x.price;if(sq.row)gRowFix(sq.row,G);else G.rx=(G.rx||0)+(p.ovr-old.ovr)/11;mk.buy.splice(j,1);
    return p.name+" ("+p.ovr+") chegou ao "+G.n+" por "+money(x.price)+". Para abrir a vaga, saiu "+outN+"."}
  const x=mk.sell[j];if(!x)return "Essa sugestão não existe mais.";const k=sq.bench.findIndex(p=>p&&p.id===x.id);if(k<0){mk.sell.splice(j,1);return "Esse jogador não está mais no banco do "+G.n+"."}
  const p=sq.bench[k],L=grpLoc(car,G.n);sq.bench[k]=natTag(L.c,mkRep(G.n,p.pos[0],Math.max(56,p.ovr-R(4,7)),R(18,20),L.c.pl));G.cash=(G.cash||0)+x.price;G.fin.m=(G.fin.m||0)+x.price;if(sq.row)gRowFix(sq.row,G);mk.sell.splice(j,1);
  return p.name+" ("+p.ovr+") foi vendido pelo "+G.n+" por "+money(x.price)+". Um garoto da base subiu para o banco."}

/* ---- Copa Continental e Mundial dos clubes do grupo ---- */
const gCtName=k=>coNm(CT[k].co);
const gCtPrize=(k,t,s)=>18*wage({ovr:CT[k].T[0]})*0.9*KN[t][2][s];
/* os n mais fortes da primeira divisão de cada país do continente co, fora o país k e fora os seus clubes */
function gCtPool(car,k,co,n){const me=car.pais||"BR",mine=new Set([car.me].concat(((car.grp||{}).clubs||[]).map(G=>G.n))),out=[];getExt(car);
  Object.keys(CT).forEach(c=>{if(CT[c].co!==co||c===k)return;const W=c===me?car.world:(car.ext[c]&&car.ext[c].w);if(!W)return;
    W[0].slice().sort((a,b)=>b.r-a.r).filter(x=>!mine.has(x.n)).slice(0,n).forEach(x=>out.push({n:x.n,r:x.r,pl:x.pl||"CR"}))});
  if(co==="SA")saList(car).forEach(s=>s.clubs.slice().sort((a,b)=>b.r-a.r).slice(0,n).forEach(x=>out.push({n:x.n,r:x.r,pl:"HS"})));return out}
function gCtStart(car,G,k){const f=shuf(gCtPool(car,k,CT[k].co,coN(CT[k].co)));if(f.length<9)return null;return {alive:true,gr:f.slice(0,3),op:[0,0,0],rest:f.slice(3,9),pts:0,log:[]}}
function gCtTxt(G){const ct=G.ct;if(!ct)return "";return ct.mw?"campeão continental e campeão mundial":ct.won?(ct.alive?"campeão continental, na disputa do Mundial de Clubes":"campeão continental; no Mundial de Clubes, caiu "+ct.out):ct.alive?"na disputa":"caiu "+ct.out}
function gKoSim(S,G,opp,ko,b){if(b&&b.res)return Object.assign({me:1},b.res);const car=S.car,L=grpLoc(car,G.n),sa=L.c.r+gBon(G,1),sb=opp.r,gf=pois(1.35*Math.exp((sa-sb)/14)),ga=pois(1.35*Math.exp((sb-sa)/14));let win=gf>ga,pen="";
  if(ko&&gf===ga){win=Math.random()<0.5;const x=R(3,5);pen=win?x+" a "+(x-1):(x-1)+" a "+x}const q=gSqOf(S,G);return {gf,ga,pen,win,sc:q?gScor(G,q.slots,gf):[]}}
function grpCtStep(S,s){const car=S.car,g=car&&car.grp;if(!g||!g.clubs)return;
  g.clubs.forEach(G=>{const ct=G.ct;if(!ct||!ct.alive||ct.at>=s)return;if(ct.inMain&&s>=5)return; /* entrou no Mundial do clube treinado: quem resolve é grpMundPre/Post */const L=grpLoc(car,G.n);if(!L)return;const k=G.k||L.k;ct.at=s;
    const pay=(t,i,f)=>{const pz=gCtPrize(k,t,i)*(f||1);G.cash=(G.cash||0)+pz;G.fin=G.fin||{i:0,o:0};G.fin.k=(G.fin.k||0)+pz};
    const big=t=>(g.big||[]).find(x=>x.t===t&&x.n===G.n&&x.stage===s&&x.res);
    if(s<=1){(s===0?[0,1]:[2]).forEach(j=>{const o=ct.gr[j],r=gKoSim(S,G,o,false);ct.pts+=r.gf>r.ga?3:r.gf===r.ga?1:0;ct.op[j]+=r.ga>r.gf?3:r.gf===r.ga?1:0;ct.log.push({c:"cont",s:"grupo",opp:o.n,gf:r.gf,ga:r.ga,win:r.gf>r.ga});if(r.gf>r.ga)pay("cont",j);else if(r.gf===r.ga)pay("cont",j,.4)});
      if(s===1){[[0,1],[0,2],[1,2]].forEach(([a,b])=>{const x=pois(1.3*Math.exp((ct.gr[a].r-ct.gr[b].r)/14)),y=pois(1.3*Math.exp((ct.gr[b].r-ct.gr[a].r)/14));ct.op[a]+=x>y?3:x===y?1:0;ct.op[b]+=y>x?3:x===y?1:0});
        if(ct.op.filter(p=>p>ct.pts||(p===ct.pts&&Math.random()<0.5)).length>=2){ct.alive=false;ct.out=GOUT.grupo}
        else{pay("cont",0,2);const q=ct.gr[ct.op.indexOf(Math.max.apply(null,ct.op))];ct.br=shuf(ct.rest.concat([q]));ct.br.splice(R(0,6),0,{n:G.n,r:L.c.r,pl:L.c.pl||"CR"});ct.br=ct.br.slice(0,8)}}}
    else if(s<=4){const i=ct.br.findIndex(e=>e.n===G.n),o=ct.br[i^1],b=big("cont"),r=gKoSim(S,G,o,true,b),K={br:ct.br};
      ct.log.push({c:"cont",s:GCTS[s],opp:o.n,gf:r.gf,ga:r.ga,pen:r.pen||"",win:!!r.win,me:b?1:0});koAdvance(K,G.n,!!r.win);ct.br=K.br;
      if(!r.win){ct.alive=false;ct.out=GOUT[GCTS[s]]}else{pay("cont",s+1);
        if(s===4){ct.won=true;const co=coOpp(CT[k].co);ct.mbr=shuf(gCtPool(car,k,co,1).sort((a,b)=>b.r-a.r).slice(0,3));ct.mbr.splice(R(0,3),0,{n:G.n,r:L.c.r,pl:L.c.pl||"CR"});if(ct.mbr.length<4){ct.alive=false;ct.out="sem adversários"}}}}
    else{const i=ct.mbr.findIndex(e=>e.n===G.n),o=ct.mbr[i^1],b=big("mund"),r=gKoSim(S,G,o,true,b),K={br:ct.mbr};
      ct.log.push({c:"mund",s:GMDS[s-5],opp:o.n,gf:r.gf,ga:r.ga,pen:r.pen||"",win:!!r.win,me:b?1:0});koAdvance(K,G.n,!!r.win);ct.mbr=K.br;
      if(!r.win){ct.alive=false;ct.out=GOUT[GMDS[s-5]]}else{pay("mund",s-5);if(s===6){ct.mw=true;ct.alive=false}}}
    const nx=s+1;if(ct.alive&&nx>=3&&nx<=6){const br=nx<=4?ct.br:ct.mbr,i=br?br.findIndex(e=>e.n===G.n):-1,o=i>=0?br[i^1]:null,t=nx<=4?"cont":"mund";
      if(o&&!g.big.some(x=>x.t===t&&x.n===G.n&&x.stage===nx))g.big.push({n:G.n,t,stage:nx,opp:{n:o.n,r:o.r,pl:o.pl||"CR"},res:null})}});
  g.big=(g.big||[]).filter(x=>!((x.t==="cont"||x.t==="mund")&&x.stage<=s))}

/* ---- correção de 03/12 (IA na Carreira): Mundial com dois clubes seus ----
   Se o clube treinado ganha a Continental e um clube do grupo de OUTRO continente também ganhou a dele no mesmo ano, o clube do grupo entra
   no Mundial do clube treinado, do outro lado da chave (só se encontram na final). A semifinal dele é decidida por força, como as copas do grupo;
   a final contra você é jogada por você, com o elenco de verdade do clube do grupo. */
function grpMundJoin(S,T){const car=S.car,g=car&&car.grp,K=T&&T.ko&&T.ko.mund;if(!g||!g.clubs||!g.clubs.length||!K||!K.br)return;const myCo=ctOf(car).co;
  const G=g.clubs.find(x=>x.ct&&x.ct.won&&x.ct.alive&&!x.ct.mw&&!x.ct.inMain&&CT[x.k]&&CT[x.k].co!==myCo);if(!G)return;const L=grpLoc(car,G.n);if(!L)return;
  const i=K.br.findIndex(e=>e.n===car.me);if(i<0)return;const j=i<2?2:0,ent={n:G.n,r:rd(L.c.r+gBon(G,1)),pl:L.c.pl||"CR",g:1},p=K.br.findIndex(e=>e.n===G.n);
  if(p>=0){if((p>>1)===(i>>1)){K.br[p]=K.br[j]}else K.br[p]=ent} /* já estava na chave como um dos melhores do continente: vai pro outro lado */
  if(p<0||(p>>1)===(i>>1))K.br[j]=ent;G.ct.inMain=1;G.ct.mbr=null;g.big=(g.big||[]).filter(x=>!(x.t==="mund"&&x.n===G.n));
  T.last.push("O "+G.n+", do seu grupo, também é campeão continental e vai para o mesmo Mundial, do outro lado da chave. Se os dois passarem, a final é entre clubes seus.")}
function grpMundG(S){const g=S.car&&S.car.grp;return g&&g.clubs?g.clubs.find(x=>x.ct&&x.ct.inMain&&x.ct.alive):null}
function grpMundPay(G,k,st){const pz=gCtPrize(k,"mund",st);G.cash=(G.cash||0)+pz;G.fin=G.fin||{i:0,o:0};G.fin.k=(G.fin.k||0)+pz}
function grpMundPre(S,T,ev){if(!ev||ev.type!=="mund")return;const car=S.car,G=grpMundG(S),K=T.ko&&T.ko.mund;if(!G||!K||!K.br)return;const i=K.br.findIndex(e=>e.n===G.n);if(i<0)return;const o=K.br[i^1];if(!o||o.n===car.me)return;
  const L=grpLoc(car,G.n),r=gKoSim(S,G,o,true);K.fix=K.fix||{};K.fix[G.n]=!!r.win;G.ct.log.push({c:"mund",s:GMDS[ev.stage],opp:o.n,gf:r.gf,ga:r.ga,pen:r.pen||"",win:!!r.win});
  if(r.win)grpMundPay(G,G.k||L.k,ev.stage);else{G.ct.alive=false;G.ct.out=GOUT[GMDS[ev.stage]]}}
function grpMundPost(S,T,ev,M){if(!ev||ev.type!=="mund")return;const car=S.car,G=grpMundG(S),K=T.ko&&T.ko.mund;if(!G||!K||!K.br)return;const L=grpLoc(car,G.n),k=G.k||(L&&L.k),ct=G.ct;
  if(M&&M.opp&&M.opp.name===G.n){const gw=!M.win;ct.log.push({c:"mund",s:GMDS[ev.stage],opp:car.me,gf:M.ga,ga:M.gf,pen:M.pens?String(M.pens).split(" a ").reverse().join(" a "):"",win:gw,me:1});
    if(gw){grpMundPay(G,k,ev.stage);if(ev.stage===1){ct.mw=true;ct.alive=false}}else{ct.alive=false;ct.out=GOUT[GMDS[ev.stage]]}return}
  if(!K.br.some(e=>e.n===G.n)){ct.alive=false;ct.out=ct.out||GOUT[GMDS[ev.stage]];return}
  if(ev.stage===0&&!K.alive&&!K.won&&K.br.length===2){const o=K.br.find(e=>e.n!==G.n),r=gKoSim(S,G,o,true);ct.log.push({c:"mund",s:GMDS[1],opp:o.n,gf:r.gf,ga:r.ga,pen:r.pen||"",win:!!r.win});
    if(r.win){grpMundPay(G,k,1);ct.mw=true}else ct.out=GOUT[GMDS[1]];ct.alive=false}}
