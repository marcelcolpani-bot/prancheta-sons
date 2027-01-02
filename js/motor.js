/* ============ GERAÇÃO ============ */
function ovrAt(p,pos){if(pos==="GOL")return p.a.GOL;let s=0;for(const k in W[pos])s+=p.a[k]*W[pos][k];return s}
function mkName(pool,used){const P=POOLS[pool];let f,l,i=0;do{f=pick(P[0]);l=pick(P[1]);i++}while(used&&i<20&&(used.has(l)||used.has(f)));if(used){used.add(l);used.add(f)}return f+" "+l}
function mkPlayer(team,pos,star,target,o){
  o=o||{};const [c,y,tier,pool]=team;
  const t=target||clamp(tier+(star?R(4,8):R(-9,4)),62,97),a={};
  if(pos==="GOL"){Object.assign(a,{GOL:t,VEL:R(35,60),PAS:R(48,82),FIN:20,MAR:25,FIS:R(60,85),AER:R(60,85)})}
  else{
    for(const k of ATTR)a[k]=W[pos][k]?t+(o.name?R(-8,1):R(-10,10)):t-R(12,32);
    let ov=0;for(const k in W[pos])ov+=a[k]*W[pos][k];
    for(const k in W[pos])a[k]+=t-ov;
    (o.boost||[]).forEach(k=>{a[k]=Math.max(a[k],t+R(5,8))});
    if(o.adj){for(const k in o.adj)a[k]+=o.adj[k];let o2=0;for(const k in W[pos])o2+=a[k]*W[pos][k];for(const k of ATTR)a[k]+=t-o2}
    for(const k of ATTR)a[k]=rd(clamp(a[k],30,99));a.GOL=20;
  }
  const p={ms:MS(),id:UID++,name:o.name||o.nm||mkName(pool,o.used),leg:!!o.name||!!o.leg,pos:o.pos||[pos],a,trait:pick(TRAITS),team:c+" "+y,country:c,sta:100,moral:0,nota:6};if(!o.name&&!o.nm&&typeof nickSet==="function")nickSet(p,pool);
  p.ovr=rd(ovrAt(p,pos));p.short=o.name?shortName(o.name):o.nm?shortN(o.nm):p.name.split(" ")[0];
  if(!o.pos&&SECOND[pos].length&&Math.random()<.45)p.pos.push(pick(SECOND[pos]));
  return p;
}
const ROLEK={LAT:"rLat",VOL:"rVol",PON:"rPon",ATA:"rAta",ZAG:"rZag",MEI:"rMei"};
function mkSlots(form,ins){const s=[];FORMS[form].forEach((ln,li)=>ln.forEach(pos=>s.push({pos,line:li,p:null,role:ins&&ROLEK[pos]?Math.round(ins[ROLEK[pos]]||0):0})));return s}
function setRoles(T){T.slots.forEach(s=>{s.role=ROLEK[s.pos]?Math.round(T.ins[ROLEK[s.pos]]||0):0})}
function syncRoles(T){for(const pos in ROLEK){const l=T.slots.filter(s=>s.pos===pos&&s.p&&!s.out);T.ins[ROLEK[pos]]=l.length?l.reduce((a,s)=>a+(s.role||0),0)/l.length:0}}
const P=x=>Math.max(0,x),N=x=>Math.max(0,-x);
function taker(T,kind){
  const l=act(T).filter(s=>s.pos!=="GOL"),id=T.takers&&T.takers[kind],f=kind==="pk"?(s=>s.p.a.FIN):kind==="ck"?(s=>s.p.a.PAS):(s=>(s.p.a.PAS+s.p.a.FIN)/2);
  return l.find(s=>s.p.id===id)||l.slice().sort((a,b)=>f(b)-f(a))[0]||act(T)[0];
}
/* troca de formação: realoca quem está em campo nas vagas novas pelo melhor encaixe */
function reform(T,form){
  const on=T.slots.filter(s=>s.p&&!s.out).map(s=>s.p),off=T.slots.filter(s=>s.p&&s.out).map(s=>s.p),old=T.slots,ab=new Set(T.slots.filter(s=>s.abs).map(s=>s.p.id));
  const ns=mkSlots(form,T.ins),gk=old.find(s=>s.pos==="GOL"&&s.p&&!s.out);
  if(gk){ns.find(s=>s.pos==="GOL").p=gk.p;on.splice(on.indexOf(gk.p),1)}
  const pairs=[];on.forEach(p=>ns.forEach((s,i)=>{if(!s.p&&(s.pos!=="GOL"||!gk))pairs.push([ovrAt(p,s.pos)+(canPlay(p,s.pos)?8:0),p,i])}));
  pairs.sort((a,b)=>b[0]-a[0]);const done=new Set();
  pairs.forEach(([v,p,i])=>{if(done.has(p.id)||ns[i].p)return;ns[i].p=p;done.add(p.id)});
  off.forEach(p=>{const s=ns.slice().reverse().find(x=>!x.p);if(s){s.p=p;s.out=true;s.abs=ab.has(p.id)}});
  ns.forEach(z=>{if(!z.p)z.hole=true});
  T.form=form;T.slots=ns;
}
function openNeeds(S){return S.slots.filter(s=>!s.p).map(s=>s.pos)}
const mkLegAny=(team,l)=>l[4]?mkPlayer(team,l[1].split("/")[0],false,l[2],{nm:l[0],pos:l[1].split("/"),adj:rAdj(l[4]),leg:true}):mkLeg(team,l);
const mkLeg=(team,l)=>mkPlayer(team,l[1].split("/")[0],false,l[2],{name:l[0],pos:l[1].split("/"),boost:l[3]?l[3].split(","):[]});
function mkOffer(S,team){
  team=team||pickTeam(S.pool);
  const used=new Set();[...S.slots.map(s=>s.p),...S.bench].forEach(p=>{if(p&&!p.leg)p.name.split(" ").slice(1).length&&used.add(p.name.split(" ").slice(1).join(" "))});
  const L=fyS(legAll(team).filter(l=>!S.taken.includes(l[0]))).slice(0,(q=>q<0.5?0:q<0.9?1:2)(Math.random()));
  if(S.mode==="carr")squad(S).forEach(p=>used.add(p.name.split(" ")[0]));
  const needs=openNeeds(S),poss=[];
  if(needs.length){const u=[...new Set(needs)];poss.push(pick(u));poss.push(pick(needs));if(u.length>2)poss.push(pick(u))}
  const all=["ZAG","LAT","VOL","MEI","PON","ATA","ZAG","MEI","ATA","GOL"];
  while(poss.length<7-L.length)poss.push(pick(all));
  let gk=L.some(l=>l[1]==="GOL")?1:0;for(let i=0;i<poss.length;i++)if(poss[i]==="GOL"){if(gk){const of=["ZAG","LAT","VOL","MEI","PON","ATA"],f=of.filter(x=>needs.includes(x));poss[i]=pick(f.length&&i<3?f:of)}gk=1}
  const star=L.length||Math.random()<0.4?-1:R(0,6);
  const ru=new Set(squad(S).map(p=>p.name));
  const players=[...L.map(l=>mkLegAny(team,l)),...poss.map((ps,i)=>{const r=rostPick(team,ps,ru);return mkPlayer(team,ps,!r&&i===star,r&&r.rat||0,r||{used})})].sort((a,b)=>b.ovr-a.ovr);
  if(S.mode==="carr")players.forEach(p=>carInit(p));
  return {team,players};
}
function canPlay(p,pos){return p.pos.includes(pos)}
function dests(S,p){
  const d=[];S.slots.forEach((s,i)=>{if(!s.p&&canPlay(p,s.pos))d.push("s"+i)});
  S.bench.forEach((b,i)=>{if(!b)d.push("b"+i)});return d;
}
function newRun(form,ins,mode,pool){
  mode=mode||"copa";
  const S={mode,rules:RULES[mode],pool:pool||(mode==="temp"?CLUBS:TEAMS),form,ins:Object.assign(Z(),ins),slots:mkSlots(form,ins),bench:Array(NB).fill(null),coins:4,round:1,sel:null,stage:0,ent:0,taken:[],spin:true,takers:{fk:null,ck:null,pk:null}};
  S.offer=mkOffer(S);return S;
}
/* sketch 48: na Carreira o entrosamento começava em 5% e chegava a 12% em 30 jogos (o adversário tem 0). Agora começa em 2, vai até 9 e leva 45 jogos pra encher. */
const ENT0=2,ENTMAX=9,ENTGP=45;
function entros(S){
  const ps=S.slots.filter(s=>s.p&&!s.out).map(s=>s.p);let sum=0;
  for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++){
    if(ps[i].team===ps[j].team)sum+=3;else if(ps[i].country===ps[j].country)sum+=1;}
  if(S.car)return +Math.min(ENTMAX,ENT0+Math.min(1.5,sum*0.075)+(ps.length?ps.reduce((a,p)=>a+Math.min(p.gp||0,ENTGP),0)/ps.length/ENTGP*5.5:0)).toFixed(1);
  const chem=S.rules&&S.rules.chem&&ps.length?ps.reduce((a,p)=>a+Math.min(p.gp||0,8),0)/ps.length*0.6:0;
  return +Math.min(12,Math.min(8,sum*0.4)+chem).toFixed(1);
}
const BAND=g=>g<0?[76,84]:g===0?[78,84]:g===1?[82,86]:g===2?[84,88]:[86,91];
function mkOpp(stage,used){
  const b=BAND(stage);let c=TEAMS.filter(t=>t[2]>=b[0]&&t[2]<=b[1]&&!used.includes(t[0]+t[1]));if(!c.length)c=TEAMS.filter(t=>!used.includes(t[0]+t[1]));
  const t=pick(c);return mkOppFrom(t,clamp(t[2]+OPPB+(stage<0?-1:stage*OPPS)+R(-1,1),66,97));
}
function rollPlan(O){fitHist(O);let r=Math.random()*100,plan=Object.keys(O.hist)[0];for(const k in O.hist){if(r<O.hist[k]){plan=k;break}r-=O.hist[k]}O.plan=plan;O.ins=planIns(plan);setRoles(O)}
function oppReset(O){rollPlan(O);O.form=O.form0;O.slots=mkSlots(O.form0,O.ins);O.slots.forEach((z,i)=>{z.p=O.roster.slots[i]});O.bench=O.roster.bench.slice();
  [...O.roster.slots,...O.roster.bench].forEach(p=>{p.sta=100;p.hurt=false;p.moral=0});O.fixed=[];O.subs=0;O.ref=0}
function mkOppFrom(t,base){
  const keys=Object.keys(PLANS),hist={};keys.forEach(k=>hist[k]=R(4,18));const dom=pick(keys);hist[dom]+=R(40,60);
  const tot=keys.reduce((a,k)=>a+hist[k],0);keys.forEach(k=>hist[k]=rd(hist[k]/tot*100));
  const form=pick(PFIT[dom]||Object.keys(FORMS));fitHist({form,hist});
  let r=Math.random()*100,plan=dom;for(const k of keys){if(r<hist[k]){plan=k;break}r-=hist[k]}
  const ins=planIns(plan),slots=mkSlots(form,ins);
  const un=new Set(),ru=new Set();const LG=legAll(t).sort((a,b)=>b[2]-a[2]),lgU=new Set();
  slots.forEach(s=>{const l=LG.find(x=>!lgU.has(x[0])&&x[1].split("/")[0]===s.pos)||LG.find(x=>!lgU.has(x[0])&&x[1].split("/").includes(s.pos));
    if(l){lgU.add(l[0]);s.p=mkLegAny(t,[l[0],l[1],clamp(rd(base+(l[2]-t[2])*0.7),70,99),l[3],l[4]]);return}
    const r=rostPick(t,s.pos,ru,true);s.p=mkPlayer(t,s.pos,false,r&&r.rat?clamp(rd(base+(r.rat-t[2])*0.7)+R(-1,1),60,98):clamp(base+R(-4,4),60,98),r||{used:un})});
  const ss=slots.filter(x=>x.pos!=="GOL").sort((a,b)=>b.p.ovr-a.p.ovr)[0];
  const bench=[["ZAG","LAT"],["ZAG","LAT"],["VOL","MEI"],["VOL","MEI"],["ATA","PON"]].map(g=>{const c=slots.filter(x=>g.includes(x.pos));const ps=c.length?pick(c).pos:g[0];const r=rostPick(t,ps,ru,true);return mkPlayer(t,ps,false,clamp(base+R(-5,0),60,97),r||{used:un})});
  return {name:t[0]+" "+t[1],key:t[0]+t[1],form,slots,hist,plan,ins,star:ss.p,ent:4,opp:true,bench,fixed:[],subs:0,form0:form,ref:0};
}
let OPPB=-2.5,OPPS=0.6;

/* ============ PERFIL DO TIME ============ */
function mult(T,s){const p=s.p,B=(1+vMor(p.moral||0,T.pm)+(p.en||0)*(T.enk||1)*0.01+((p.pil||0)>0?0.02:0)-(p.sad?0.04:0))*(1+((T.ent||0)+(T.hb||0)+(T.ab||0)+(T.db||0)+(T.sab||0)+(typeof capLb==="function"?capLb(T):(T.lb||0))+(T.fnb||0))/100)*(1+(p.idb||0)/100);
  return (p.hurt?0.6:1)*(0.72+0.28*p.sta/100)*(canPlay(p,s.pos)?1:0.94)*(typeof E341!=="undefined"&&E341.freia?E341.freia(B,T):B)}
function prof(T){
  syncRoles(T);const A=T.slots.filter(s=>s.p&&!s.out).map(s=>({s,p:s.p,pos:s.pos,m:mult(T,s),r:s.role||0})),i=T.ins;
  const av=(l,fn,d)=>l.length?l.reduce((x,y)=>x+fn(y),0)/l.length:d;
  const wav=(l,d)=>{let n=0,w=0;l.forEach(([v,k])=>{n+=v*k;w+=k});return w?n/w:d};
  const at=(x,k)=>x.p.a[k]*x.m,by=(...ps)=>A.filter(x=>ps.includes(x.pos));
  const sec=(ps,ref)=>{const l=by(...ps);return l.length?av(l,x=>ovrAt(x.p,x.pos)*x.m,0)*Math.pow(l.length/ref,0.3):35};
  const zag=by("ZAG"),lat=by("LAT"),vol=by("VOL"),mei=by("MEI"),pon=by("PON"),ata=by("ATA"),gk=by("GOL");
  const wide=[...pon.map(x=>[(at(x,"VEL")+at(x,"PAS"))/2,1]),...lat.map(x=>[(at(x,"VEL")+at(x,"PAS"))/2,0.5+0.3*x.r])];
  const tw=wide.reduce((a,x)=>a+x[1],0);
  const cen=[...mei.map(x=>[at(x,"PAS")*.6+at(x,"FIN")*.4,1+0.3*x.r]),...ata.map(x=>[at(x,"FIN"),.5]),...vol.map(x=>[at(x,"PAS"),.35+(x.r>0?.25:.15)*x.r]),...pon.map(x=>[at(x,"PAS")*.6+at(x,"FIN")*.4,.25+(x.r>0?.35:.15)*x.r])];
  const fk=taker(T,"fk"),pk=taker(T,"pk"),ck=taker(T,"ck"),tv=(k,f)=>k&&k.pos!=="GOL"?f(k.p.a)*mult(T,k):50;
  const aers=A.filter(x=>x.pos!=="GOL").map(x=>at(x,"AER")).sort((a,b)=>b-a).slice(0,3);
  return {
    DEF:sec(["ZAG","LAT"],4),MID:sec(["VOL","MEI"],3.5),ATK:sec(["PON","ATA"],2.5),
    gk:gk.length?gk[0].p.a.GOL*gk[0].m:45,
    zagVEL:av(zag,x=>at(x,"VEL")*(1+0.05*(x.r<0)-0.06*(x.r>0)),50),zagAER:av(zag,x=>at(x,"AER"),50),zagMAR:av(zag,x=>at(x,"MAR")*(1+0.05*(x.r>0)-0.04*(x.r<0)),50),zagFIS:av(zag,x=>at(x,"FIS"),50),
    latDEF:av(lat,x=>(at(x,"MAR")+at(x,"VEL"))/2,av(zag,x=>(at(x,"MAR")+at(x,"VEL"))/2,50)*0.9),
    volMAR:wav([...vol.map(x=>[at(x,"MAR"),1]),...mei.filter(x=>x.r<0).map(x=>[at(x,"MAR"),.5])],av(mei,x=>at(x,"MAR"),50)),
    wide:wav(wide,50)*Math.pow(clamp(tw/1.5,0.4,1.25),0.25),
    cen:wav(cen,50),
    fin:wav([...ata.map(x=>[at(x,"FIN"),1]),...pon.map(x=>[at(x,"FIN"),.7]),...mei.map(x=>[at(x,"FIN"),.5+.3*x.r])],55),
    atkAER:ata.length?Math.max(...ata.map(x=>at(x,"AER"))):50,atkFIS:av(ata,x=>at(x,"FIS"),55),
    atkVEL:av([...ata,...pon],x=>at(x,"VEL"),55),
    build:av([...gk,...zag,...vol],x=>at(x,"PAS"),55),midPAS:av([...vol,...mei],x=>at(x,"PAS"),55),
    fisAll:av(A,x=>at(x,"FIS"),55),sta:av(A.filter(x=>x.pos!=="GOL"),x=>x.p.sta,50),
    setFK:tv(fk,a=>(a.PAS+a.FIN)/2),setCK:tv(ck,a=>a.PAS),fkFIN:tv(fk,a=>a.FIN),pkFIN:pk?pk.p.a.FIN*mult(T,pk):50,aerBest:aers.length?aers.reduce((a,b)=>a+b,0)/aers.length:50
  };
}
function midMod(T,pt,po,O){
  const i=T.ins;let m=1+0.03*i.linha+0.035*i.press+0.025*i.rVol-0.02*(i.rMei||0);
  if(O.ins.press>0){if(i.saida<0)m+=-TB.prMid+clamp((pt.build-po.fisAll)/300,0,0.03);else if(i.saida===0)m-=TB.prMid*0.7}
  else if(i.saida<0)m+=clamp((pt.build-po.fisAll+12)/350,-0.02,0.035);
  if(i.saida>0)m-=0.04;
  if(i.ritmo<0)m+=clamp((pt.midPAS-74)/300,-0.03,TB.cadMid);
  return m;
}
/* números do confronto em cada caminho: [nosso, deles] */
function mu(r,a,d){
  return {lado:[a.wide,d.latDEF,a.atkAER,d.zagAER,(a.fin*.5+a.atkVEL*.3+a.midPAS*.2)*GRK,d.zagMAR*.6+d.zagVEL*.4],dentro:[a.cen,(d.volMAR+d.zagMAR)/2],contra:[a.atkVEL,d.zagVEL],
    longa:[(a.atkAER+a.atkFIS)/2,(d.zagAER+d.zagFIS)/2],parada:[a.aerBest*.6+(a.setFK+a.setCK)/2*.4,d.aerBest],roubada:[a.fisAll,d.build+4],penalti:[a.pkFIN,d.gk]}[r];
}
const TB={cadCon:0.5,prW:1.8,cadVol:0.08,lowCad:0.12,longHi:0.14,prVol:0.12,prMid:0.05,cadMid:0.04,lowAir:0.10,hiLong:0.16,prQ:0.10,chase:0.12,prRB:1.5,prDr:0.16};
/* sketch 46, instrução "Bola na área" (ins.area): como a jogada pelos lados termina. Pelo alto (+1) decide o jogo aéreo do centroavante contra a zaga;
   pelo chão (-1) decidem finalização, velocidade e passe contra marcação e velocidade da zaga; mista (0) é a média das duas, sem bônus nem punição.
   Até o sketch 45 todo cruzamento era pelo alto. GRK iguala a escala das duas contas (medido em times sorteados). AREASET: o que a bola parada ganha pelo alto e perde pelo chão. */
const GRK=1,AREASET=[0.06,0.08];
const areaAir=(ai,m)=>(m[2]*(1+0.06*N(ai.rAta)-0.06*P(ai.rAta)))/m[3],areaGr=(ai,m)=>(m[4]*(1+0.05*P(ai.rAta)))/m[5];
function areaFin(ai,m){const ar=ai.area||0,air=areaAir(ai,m),gr=areaGr(ai,m);return ar>0?Math.pow(air,0.8):ar<0?Math.pow(gr,0.8):Math.pow(air*gr,0.4)}
/* dica pro relatório antes do jogo: onde a bola na área rende mais contra este adversário */
function areaTip(S,O){const a=prof(S),d=prof(O),m=mu("lado",a,d),z={area:0,rAta:S.ins.rAta||0},air=areaAir(z,m),gr=areaGr(z,m),k=air>gr*1.04?1:gr>air*1.04?-1:0;
  return {air,gr,k,atk:rd(a.atkAER),zag:rd(d.zagAER),txt:"Pelo alto, seu centroavante tem "+rd(a.atkAER)+" de jogo aéreo contra "+rd(d.zagAER)+" da zaga deles"+(d.zagAER<a.atkAER-3?" (zaga fraca no alto)":d.zagAER>a.atkAER+3?" (zaga forte no alto)":"")+". "+(k>0?"Hoje a bola na área rende mais pelo alto.":k<0?"Hoje a bola na área rende mais pelo chão.":"Pelo chão e pelo alto rendem parecido hoje.")}}
function routeQ(r,ai,di,a,d){
  const m=mu(r,a,d),b=x=>x?1:0;
  if(r==="lado")return (m[0]*(1+0.06*P(ai.rLat)+0.06*N(ai.rPon)))/(m[1]*(1+0.05*N(di.rLat)-0.04*P(di.rLat))*(1+TB.lowAir*b(di.linha<0&&(ai.area||0)>=0)*((ai.area||0)>0?1:0.5)))*areaFin(ai,m);
  if(r==="dentro")return (m[0]*(1+0.05*P(ai.rVol)+0.05*P(ai.rPon)))/(m[1]*(1+0.05*N(di.rVol)-0.05*P(di.rVol))*(1+0.06*b(di.linha<0))*(1+0.06*b(di.marc>0)));
  if(r==="contra")return (m[0]*(1+0.08*P(ai.rAta)-0.06*N(ai.rAta)))/(m[1]*(1+0.06*b(di.linha<0))*(1-0.06*b(di.marc>0)));
  if(r==="longa")return (m[0]*(1+0.08*N(ai.rAta)))/(m[1]*(1+TB.lowAir*b(di.linha<0)-TB.hiLong*b(di.linha>0)));
  if(r==="parada")return m[0]*(1+AREASET[1]*b((ai.area||0)>0)-AREASET[0]*b((ai.area||0)<0))/(m[1]*(1-0.08*b(di.marc<0)+0.04*b(di.marc>0)));
  return m[0]/m[1]*(1+TB.prQ*b(ai.press>0&&di.saida<0));
}
function routeW(ai,di,a){
  return {lado:[3,1.6,0.5][ai.lado+1],dentro:[0.5,1.6,3][ai.lado+1],
    contra:[0.3,1,2][ai.ritmo+1]*[0.4,1,2.2][di.linha+1]*(ai.ment<0?1.4:1)*(di.ment>0?1.2:1)*(1+0.15*P(di.rLat))*[TB.cadCon,1,1.1][di.ritmo+1],
    longa:[0.1,0.5,1.6][ai.saida+1]*(di.linha>0?1.6:1),parada:0,roubada:[0.1,0.5,TB.prW][ai.press+1]*[1.6,1.3,0.25][di.saida+1]};
}

/* ============ MOTOR DA PARTIDA ============ */
const MS=()=>({g:0,a:0,sh:0,kp:0,df:0,er:0,sv:0,y:0,r:0,f:0});
const newSt=()=>{const o={};SR.forEach(r=>o[r]={n:0,xg:0,g:0});return o};
const squad=S=>[...S.slots.map(s=>s.p),...S.bench,...(S.sent||[]),...(S.res||[])].filter(Boolean);
/* time titular: o que foi montado no pré-jogo. Mudanças durante a partida valem só nela. */
function saveBase(S){const au=S.auto||{};
  S.base={form:S.form,ins:Object.assign({},S.ins),roles:S.slots.map(z=>z.role||0),ids:S.slots.map((z,i)=>au[i]&&z.p&&z.p.id===au[i].rep?au[i].orig:(z.p?z.p.id:null))}}
function restoreBase(S){const b=S.base;if(!b)return;const out=S.res||[],all=squad(S).filter(p=>!out.includes(p)),by={};all.forEach(p=>{by[p.id]=p});
  S.form=b.form;S.ins=Object.assign(Z(),b.ins);const ns=mkSlots(b.form,S.ins),used=new Set();
  ns.forEach((z,i)=>{const p=by[b.ids[i]];if(p&&!used.has(p.id)){z.p=p;used.add(p.id)}z.role=b.roles[i]||0});
  const rest=all.filter(p=>!used.has(p.id));ns.forEach(z=>{if(!z.p)z.p=rest.shift()||null});
  S.slots=ns;S.bench=rest.concat(Array(NB).fill(null)).slice(0,NB);S.sent=[]}
function lineupFix(S){
  if(S.sent&&S.sent.length){S.slots.forEach(z=>{if(!z.p&&S.sent.length)z.p=S.sent.shift()});S.sent=[]}
  S.slots.forEach(s=>{s.out=false;s.abs=false;s.hole=false});S.auto={};S.notes=[];
  squad(S).forEach(p=>{p.sat=p.unav>0;p.hurt=false;p.injN=0});
  S.slots.forEach((s,i)=>{if(s.p&&s.p.unav>0){
    const fit=b=>ovrAt(b,s.pos)+(canPlay(b,s.pos)?8:0),c=S.bench.map((b,k)=>[b,k]).filter(x=>x[0]&&!(x[0].unav>0)).sort((x,y)=>fit(y[0])-fit(x[0]))[0],out=s.p;
    if(c){s.p=c[0];S.bench[c[1]]=out;S.auto[i]={rep:c[0].id,orig:out.id};
      S.notes.push(out.name+" não pode jogar ("+out.why+", "+pl(out.unav,"jogo","jogos")+"). "+c[0].name+" entrou no lugar"+(canPlay(c[0],s.pos)?"":", improvisado de "+POSN[s.pos].toLowerCase())+".")}
    else{s.out=true;s.abs=true;S.notes.push(out.name+" não pode jogar ("+out.why+") e não há reserva disponível. Você entra com um a menos.")}}});
  S.slots.forEach(s=>{if(s.p&&!s.out&&s.p.sta<70)S.notes.push(s.p.name+" começa cansado, com "+rd(s.p.sta)+"% de fôlego.")});
}
function nextAbs(S){const L=[];squad(S).forEach(p=>{const m=p.ms||{};
  if(m.r){if(S.rules.red)L.push(p.name+": suspenso pelo vermelho, 1 jogo")}
  else if(S.rules.susp&&m.y&&(p.yc||0)+1>=SUSN())L.push(p.name+": suspenso pelo "+["","","segundo","terceiro","quarto","quinto"][SUSN()]+" amarelo, 1 jogo");
  if(p.injN)L.push(p.name+": lesão, "+pl(p.injN,"jogo","jogos")+" fora")});return L}
function startMatch(S,opp){
  if(S.base)restoreBase(S);
  lineupFix(S);S.sp={fk:{n:0,g:0},ck:{n:0,g:0}};opp.sp={fk:{n:0,g:0},ck:{n:0,g:0}};
  S.slots.forEach(s=>{if(s.p){s.p.nota=6;s.p.ms=MS()}});S.bench.forEach(b=>{if(b){b.left=false;b.ms=MS();b.nota=null}});
  opp.slots.forEach(s=>{s.p.nota=6;s.p.ms=MS()});opp.bench.forEach(b=>{if(b){b.nota=6;b.ms=MS()}});
  S.st=newSt();opp.st=newSt();S.ent=entros(S);S.form0=S.form;
  return {opp,min:0,tick:0,gf:0,ga:0,xgf:0,xga:0,log:[],subs:0,talk:null,paused:null,done:false,yel:{},gone:[],pens:null,
    domSum:{DEF:0,MID:0,ATK:0},talkNote:"",stats:{shU:0,shT:0,bigU:0,bigT:0,mid:0,onU:0,onT:0,ckU:0,ckT:0,fU:0,fT:0,yU:0,yT:0,rU:0,rT:0},goals:[],p0:prof(S),o0:prof(opp)};
}
function act(T){return T.slots.filter(s=>s.p&&!s.out)}
function scorer(T,r){
  const ar=(T.ins&&T.ins.area)||0;
  const f={lado:ar>0?x=>({ATA:x.AER,PON:.3*x.FIN,MEI:.2*x.FIN}):ar<0?x=>({ATA:x.FIN,PON:.7*x.FIN,MEI:.4*x.FIN}):x=>({ATA:(x.AER+x.FIN)/2,PON:.5*x.FIN,MEI:.3*x.FIN}),dentro:x=>({MEI:x.FIN,ATA:x.FIN,PON:.6*x.FIN,VOL:.15*x.FIN}),
    contra:x=>({ATA:x.VEL,PON:x.VEL,MEI:.3*x.VEL}),longa:x=>({ATA:(x.FIS+x.AER)/2,PON:.2*x.FIS}),
    parada:x=>({ZAG:x.AER*x.AER/80,ATA:x.AER*x.AER/80,VOL:x.AER*x.AER/90,MEI:x.AER*x.AER/100,LAT:x.AER*x.AER/100,PON:x.AER*x.AER/100}),
    roubada:x=>({ATA:x.FIN,MEI:.7*x.FIN,PON:.7*x.FIN})}[r];
  const c=act(T).map(s=>[s,Math.pow(f(s.p.a)[s.pos]||0,1.6)*(s.pos==="MEI"?1+0.6*(s.role||0):1)]).filter(x=>x[1]>0);
  if(!c.length)return pick(act(T).filter(s=>s.pos!=="GOL"))||act(T)[0];
  let t=c.reduce((a,x)=>a+x[1],0),q=Math.random()*t;for(const x of c){if(q<x[1])return x[0];q-=x[1]}return c[0][0];
}
function culprit(T,r){
  const by=(...ps)=>act(T).filter(s=>ps.includes(s.pos)),mn=(l,k)=>l.slice().sort((a,b)=>a.p.a[k]-b.p.a[k])[0];
  if(r==="lado"||r==="contra"&&Math.random()<.4){const l=[];by("LAT").forEach(s=>{l.push(s);if(s.role>0)l.push(s,s)});if(l.length)return pick(l);if(r==="lado")return pick(by("ZAG"))}
  if(r==="dentro")return pick(by("VOL","ZAG"));
  if(r==="contra")return mn(by("ZAG"),"VEL");
  if(r==="longa")return mn(by("ZAG"),"AER");
  if(r==="roubada")return mn(by("ZAG","VOL"),"PAS");
  return null;
}
const GOALLADO=["Tabela pelo lado, bola rasteira na área e gol de ","Jogada pelo lado e gol de ","Cruzamento na área e gol de "];
const GOALUS={lado:"Cruzamento na área e gol de ",dentro:"Jogada por dentro e gol de ",contra:"Contra-ataque e gol de ",longa:"Bola longa, briga na área e gol de ",parada:"Bola parada e gol de ",roubada:"Roubada na saída deles e gol de ",penalti:"Pênalti convertido por "};
const GOALTH={lado:c=>"cruzamento pelo lado de "+c,dentro:c=>"infiltração por dentro, "+c+" não acompanhou",contra:c=>"contra-ataque nas costas de "+c,longa:c=>"bola longa, "+c+" perdeu no alto",parada:()=>"bola parada",roubada:c=>c+" perdeu a bola na saída",penalti:()=>"pênalti"};
function wp(l,f){const c=l.map(s=>[s,Math.max(0.01,f(s))]);let t=c.reduce((a,x)=>a+x[1],0),q=Math.random()*t;for(const x of c){if(q<x[1])return x[0];q-=x[1]}return c[0]&&c[0][0]}
function creatorOf(T,r,sh){
  if(r==="penalti")return null;
  if(r==="parada"){const k=taker(T,"fk");return k&&k!==sh?k:null}
  const ps={lado:["PON","LAT"],dentro:["MEI","VOL","PON"],contra:["MEI","VOL","LAT"],longa:["ZAG","GOL","VOL"],roubada:["VOL","MEI","ATA","PON"]}[r];
  const l=act(T).filter(s=>ps.includes(s.pos)&&s!==sh);if(!l.length)return null;
  return wp(l,s=>Math.pow((r==="roubada"?s.p.a.FIS:s.p.a.PAS)/60,3)*(s.pos==="LAT"&&s.role>0?2:1));
}
function defenderOf(T,r){
  if(r==="penalti")return null;
  const ps={lado:["LAT","ZAG"],dentro:["VOL","ZAG"],contra:["ZAG","LAT"],longa:["ZAG"],parada:["ZAG","VOL"],roubada:["ZAG","VOL"]}[r];
  const l=act(T).filter(s=>ps.includes(s.pos));return l.length?wp(l,s=>Math.pow(s.p.a.MAR/60,3)):null;
}
/* 359: quantos amarelos suspendem, conforme a liga (fora da Carreira offline segue 2) */
const SUSN=()=>typeof R359!=="undefined"&&R359.su?R359.su():2;
function card(T,s,M,isUs,m,direct){
  const K=isUs?"U":"T",id=s.p.id;
  if(direct||M.yel[id]){if(!direct)M.stats["y"+K]++;s.p.nota-=1.5;s.p.ms.r=1;M.stats["r"+K]++;
    if(isUs){const p=s.p;M.gone.push(p);(T.sent=T.sent||[]).push(p);p.wasPos=s.pos;s.p=null;s.hole=true;M.log.unshift({m,c:"bad",t:"Expulso: "+p.name+(direct?" (vermelho direto)":" (segundo amarelo)")+". Ficamos com um a menos"});M.redNow=true;M.alert={k:"red",t:p.name+" foi expulso"+(direct?" com vermelho direto":" pelo segundo amarelo")+". Ficou aberta a vaga de "+POSN[s.pos].toLowerCase()+"."}}
    else{s.out=true;M.log.unshift({m,t:"Expulsão no "+T.name+": "+s.p.name})}}
  else{M.yel[id]=1;s.p.nota-=0.2;s.p.ms.y=1;M.stats["y"+K]++;if(isUs)M.log.unshift({m,t:"Amarelo para "+s.p.name})}
}
function fouls(F,V,pf,pv,M,isUs,m){
  const i=F.ins,K=isUs?"U":"T",lam=0.6*(1+0.3*(i.press>0)-0.15*(i.press<0)+0.25*(i.marc>0)-0.1*(i.marc<0)+0.1*(i.ment<0));
  for(let n=pois(lam);n>0;n--){
    const l=act(F).filter(s=>s.pos!=="GOL");if(!l.length)return;
    const s=wp(l,x=>({VOL:1.4,ZAG:1.2,LAT:1,MEI:.8,PON:.6,ATA:.6}[x.pos])*(x.p.trait==="Esquentado"?(2-(F.pc||0))*((x.p.pil||0)>0?1.5:(x.p.pil||0)<0?0.5:1):1)*(x.pos==="ZAG"&&x.role>0?1.4:1));
    M.stats["f"+K]++;s.p.ms.f++;
    const q=Math.random(),R9=typeof R359!=="undefined"&&R359.vd;if(q<(R9?R359.vd():0.003))card(F,s,M,isUs,m,true);else if(q<(R9?R359.am(M.yel[s.p.id]):0.11)*((s.p.pil||0)>0?1.4:1))card(F,s,M,isUs,m);
    if(Math.random()<0.09)attack(V,F,pv,pf,M,!isUs,m,"fk");
  }
}
function corner(A,D,pa,pd,M,us,m){M.stats["ck"+(us?"U":"T")]++;if(Math.random()<0.16)attack(A,D,pa,pd,M,us,m,"ck")}
function attack(A,D,pa,pd,M,us,m,forced){
  const a=A.ins,d=D.ins,K=us?"U":"T";let r="parada",sp=forced||"",tk=null;
  if(!forced){
    const p=clamp(0.30*Math.pow((0.5*pa.ATK+0.5*pa.MIDm)/(0.5*pd.DEF+0.5*pd.MIDm),2.2)*(1+(d.linha>0?(a.ritmo>0?0.22:a.ritmo===0?0.07:0):0))*(1+0.12*a.ment)*(1+0.06*d.ment)*(1+0.08*a.ritmo)*(d.ritmo<0?1-TB.cadVol-(a.linha<0?TB.lowCad:0):1+0.05*d.ritmo)*(a.saida>0&&d.linha>0?1+TB.longHi:1)*(a.press>0&&d.saida<=0?1+TB.prVol:1),0.04,0.6);
    if(Math.random()>=p)return;
    const w=routeW(a,d,pa);let t=0;ROUTES.forEach(x=>t+=w[x]);let q=Math.random()*t;r="dentro";for(const k of ROUTES){if(q<w[k]){r=k;break}q-=w[k]}
  }
  let xg=clamp((0.09+Math.random()*0.2)*RB[r]*Math.pow(routeQ(r,a,d,pa,pd),1.8)*(pa.fin/pd.gk)*(A.tf||1),0.02,0.75);
  let sh=scorer(A,r);const gk=D.slots.find(s=>s.pos==="GOL");
  if(!forced&&Math.random()<0.045){r="penalti";sh=taker(A,"pk");xg=clamp(0.76+(pa.pkFIN-85)/90-(pd.gk-85)/150,0.5,0.93);
    const c=culprit(D,"dentro");M.stats["f"+(us?"T":"U")]++;if(c){c.p.ms.f++;if(Math.random()<0.3)card(D,c,M,!us,m)}}
  if(sp){tk=taker(A,sp);
    if(sp==="fk"&&Math.random()<0.3){sp="fkd";sh=tk;xg=clamp((0.05+Math.random()*0.1)*Math.pow(pa.fkFIN/pd.gk,2.5),0.02,0.4)}
    else xg=clamp(xg*Math.pow((sp==="ck"?pa.setCK:pa.setFK)/((pa.setFK+pa.setCK)/2),0.5),0.02,0.75);
    A.sp[sp==="ck"?"ck":"fk"].n++}
  if(!sh||!sh.p)return; // sketch 89: time sem ninguém em condição de chutar (raro): o lance morre
  xg=clamp(xg*vShot(sh.p,r,m)*vGk(gk)*(r!=="penalti"&&typeof R359!=="undefined"&&R359.xg?R359.xg():1),0.02,0.95); // sketch 48: perfil e moral nos lances (js/vestiario.js)
  const st=A.st[r];st.n++;st.xg+=xg;if(us)M.xgf+=xg;else M.xga+=xg;
  M.stats["sh"+K]++;if(xg>0.24)M.stats["big"+K]++;
  sh.p.ms.sh++;const cr=sp?(sp!=="fkd"&&tk!==sh?tk:null):creatorOf(A,r,sh);if(cr)cr.p.ms.kp++;
  if(Math.random()<xg){
    st.g++;sh.p.nota+=1;sh.p.ms.g++;if(cr){cr.p.nota+=0.5;cr.p.ms.a++}
    const c=culprit(D,r);if(c){c.p.nota-=0.5;c.p.ms.er++}if(gk.p&&!gk.out)gk.p.nota-=0.3;
    M.stats["on"+K]++;M.goals.push({min:m,us,name:sh.p.name,ast:cr?cr.p.short:"",how:sp==="ck"?"escanteio":sp==="fkd"?"falta direta":sp==="fk"?"falta":RN[r]});if(sp)A.sp[sp==="ck"?"ck":"fk"].g++;
    M.ev.push({us,goal:true,name:sh.p.name,pid:sh.p.id,how:r==="penalti"?"pênalti":sp==="ck"?"escanteio":sp?"falta":RN[r],pen:r==="penalti"});
    if(us){M.gf++;M.log.unshift({m,c:"g",t:sp==="ck"?"Escanteio de "+tk.p.short+" e gol de "+sh.p.name:sp==="fkd"?"Falta direta no gol: "+sh.p.name:sp==="fk"?"Falta levantada por "+tk.p.short+" e gol de "+sh.p.name:(r==="lado"?GOALLADO[((A.ins&&A.ins.area)||0)+1]:GOALUS[r])+sh.p.name+(cr?" (passe de "+cr.p.short+")":"")})}
    else{M.ga++;M.log.unshift({m,c:"g bad",t:"Gol deles ("+sh.p.name+"): "+(sp==="ck"?"escanteio":sp==="fkd"?"falta direta":sp==="fk"?"falta levantada na área":GOALTH[r](c?c.p.name:""))})}
  }else{
    if(Math.random()<0.3+xg)M.stats["on"+K]++;
    const df=defenderOf(D,r);
    if(xg>0.24){
      M.ev.push({us,goal:false,name:sh.p.name,pid:sh.p.id,how:r==="penalti"?"pênalti":sp==="ck"?"escanteio":sp?"falta":RN[r],pen:r==="penalti",gk:gk.p?gk.p.short:""});
      if(gk.p&&!gk.out){gk.p.nota+=0.4;gk.p.ms.sv++}
      if(us){sh.p.nota-=0.2;M.log.unshift({m,t:sh.p.name+(r==="penalti"?" desperdiça o pênalti":" perde chance clara "+(sp==="ck"?"no escanteio":sp?"na falta":r==="roubada"?"depois de roubada":r==="contra"?"no contra-ataque":r==="longa"?"na bola longa":RN[r])+(sh.p.sa&&r!=="penalti"?", querendo resolver sozinho":""))})}
      else if(gk.p&&!gk.out)M.log.unshift({m,t:"Defesaça de "+gk.p.name+" ("+(sp==="ck"?"escanteio":sp?"falta":RN[r])+")"});
    }else if(df){df.p.nota+=0.15;df.p.ms.df++}
    if(!sp&&r!=="penalti"&&Math.random()<0.45)corner(A,D,pa,pd,M,us,m);
  }
}
function drain(T,k,O){const i=T.ins,f=(O&&i.press<0&&O.ins.ritmo<0?1+TB.chase:1)*(1+TB.prDr*(i.press>0)-0.15*(i.press<0))*(1+0.06*(i.ritmo>0))*(1+0.06*(i.marc>0)-0.06*(i.marc<0))*(i.ment>0?1.04:1)*k;
  act(T).forEach(s=>{s.p.sta=Math.max(5,s.p.sta-(1.5+Math.random()*1.4)*f*(s.pos==="GOL"?0.3:1)*(s.pos==="LAT"&&s.role>0?1.1:1)*vDr(s.p))})}
const OFIX={contra:["baixou a linha e segurou os laterais",O=>{O.ins.linha=-1;O.slots.forEach(s=>{if(s.pos==="LAT")s.role=-1})}],
  lado:["segurou os laterais",O=>{O.slots.forEach(s=>{if(s.pos==="LAT")s.role=-1})}],
  dentro:["fechou o meio com volantes marcando e marcação individual",O=>{O.ins.marc=1;O.slots.forEach(s=>{if(s.pos==="VOL")s.role=-1})}],
  longa:["recuou a linha para ganhar a segunda bola",O=>{O.ins.linha=-1}],
  roubada:["passou a sair na bola longa",O=>{O.ins.saida=1}],
  parada:["passou a marcar individual na bola parada",O=>{O.ins.marc=1}]};
const ATKF=["4-3-3","3-4-3","4-2-3-1"],DEFF=["5-4-1","5-3-2","4-1-4-1"];
function oppAI(S,M){if((S.car||S.mode==="duel")&&typeof oppAI2==="function")return oppAI2(S,M);
  const O=M.opp,t=M.tick,d=M.ga-M.gf,DL=S.car?(S.car.dif||0):0;
  if(DL&&(t===1||(DL>1&&(t===7||t===13)))){const mine=planOf(S.ins,S,true);
    if(mine&&O.cp!==mine&&!COUNTER[mine].includes(O.plan)&&Math.random()<(DL>1?0.6:0.35)){O.cp=mine;O.plan=pick((c=>c.length?c:COUNTER[mine])(COUNTER[mine].filter(k=>planFits(k,O.form))));const m0=O.ins.ment;O.ins=planIns(O.plan);if(t>1)O.ins.ment=m0;setRoles(O);O.fixed=[];
      if(t>1)M.log.unshift({m:M.min,t:"O técnico do "+O.name+" leu seu plano e mudou para "+PLANS[O.plan][0].toLowerCase()})}}
  if(!O.ref&&((t===9&&d<=-2)||(t===14&&d!==0))){const f=pick((l=>(c=>c.length?c:l)(l.filter(x=>planFits(O.plan,x))))((d<0?ATKF:DEFF).filter(x=>x!==O.form)));
    if(d<0||Math.random()<0.6){syncRoles(O);reform(O,f);O.ref=1;M.log.unshift({m:M.min,t:"O técnico do "+O.name+" mudou a formação para o "+f+(d<0?" para atacar mais":" para segurar o resultado")})}}
  if(t===9&&d<=-2)O.ins.ment=1;
  if(t===14){if(d<0){O.ins.ment=1;O.ins.linha=Math.max(O.ins.linha,0)}else if(d>0){O.ins.ment=-1;O.ins.linha=-1}}
  if(t===9||t===14||(DL&&t===5)){const r=topRoute(S.st,"xg");
    if(OFIX[r]&&S.st[r].xg>=(DL?0.4:0.6)&&!O.fixed.includes(r)){O.fixed.push(r);OFIX[r][1](O);M.log.unshift({m:M.min,t:"O técnico do "+O.name+" ajustou: "+OFIX[r][0]})}}
  if((t===9||t===12||t===15||t===16)&&O.subs<4){
    const tired=act(O).filter(s=>s.pos!=="GOL"&&s.p.sta<(t===9?55:66)).sort((a,b)=>a.p.sta-b.p.sta)[0];
    if(tired){const bi=O.bench.findIndex(b=>b&&SECTOR[b.pos[0]]===SECTOR[tired.pos]);
      if(bi>=0){const inn=O.bench[bi],out=tired.p;tired.p=inn;O.bench[bi]=null;O.subs++;M.log.unshift({m:M.min,t:"Troca no "+O.name+": entra "+inn.name+", sai "+out.name})}}}
}
/* sketch 60: técnico rival da Carreira com mudanças marcadas por dificuldade.
   Fácil: 1 mudança, no intervalo. Média: 2, aos 25' e no intervalo (as duas aparecem na parada técnica, dá tempo de reagir).
   Difícil: 3, logo depois das paradas (30', 50' e 75'); na parada o olheiro só dá uma pista do que vem (OPIS).
   Cada mudança escolhe a melhor resposta: contra o plano que está dando certo pra você, fechar a jogada por onde você
   mais cria, ou mudar a formação pelo placar. Troca por cansaço segue à parte. Copa e Temporada usam o oppAI antigo. */
const OPT=[[9],[5,9],[6,10,15]],OPH=[[5],[7],[5,9,14]];/* sketch 224: fácil e médio também ganham 1 pista do olheiro antes da mudança do intervalo */
const OPIS={plan:{pressao:"o auxiliar deles está mandando o time subir a marcação",retranca:"o técnico deles pede o time mais recuado, esperando o contra-ataque",posse:"o técnico deles pede calma e toque curto pros meias",area:"o técnico deles chamou os mais altos e apontou para a área",equil:"o técnico deles pede o time mais equilibrado, sem se expor"},
  fix:{contra:"os laterais deles foram chamados no banco: estão preocupados com o seu contra-ataque",lado:"o técnico deles conversa com os laterais, olhando para os seus pontas",dentro:"os volantes deles foram chamados: o seu meio está incomodando",longa:"os zagueiros deles combinam alguma coisa sobre a bola longa",roubada:"o goleiro deles recebeu instrução para sair jogando de outro jeito",parada:"eles estão ensaiando a marcação na bola parada"},
  atk:"um atacante deles está aquecendo, e o técnico gesticula para o time ir para cima",def:"um zagueiro deles está aquecendo, e o técnico pede o time mais fechado","ment+":"o técnico deles gesticula para o time subir e ir para cima","ment-":"o técnico deles pede o time mais recuado, segurando o resultado"};
function oppPick(S,M){const O=M.opp,d=M.ga-M.gf,mine=planOf(S.ins,S,true);
  if(mine&&O.cp!==mine&&COUNTER[mine]&&!COUNTER[mine].includes(O.plan)&&(d<0||M.tick>=9)){const c=COUNTER[mine].filter(k=>planFits(k,O.form));return {k:"plan",v:c.length?pick(c):pick(COUNTER[mine]),mine}}
  const r=topRoute(S.st,"xg");if(OFIX[r]&&S.st[r].xg>=0.3&&!O.fixed.includes(r))return {k:"fix",v:r};
  if(!O.ref&&d!==0){const L=(d<0?ATKF:DEFF).filter(x=>x!==O.form),c=L.filter(x=>planFits(O.plan,x));return {k:d<0?"atk":"def",v:pick(c.length?c:L)}}
  if(mine&&O.cp!==mine&&COUNTER[mine]&&!COUNTER[mine].includes(O.plan)){const c=COUNTER[mine].filter(k=>planFits(k,O.form));return {k:"plan",v:c.length?pick(c):pick(COUNTER[mine]),mine}}
  return {k:d<=0?"ment+":"ment-"}}
function oppDo(S,M,c){const O=M.opp,nm="O técnico do "+O.name;
  if(c.k==="plan"){O.cp=c.mine;O.plan=c.v;const m0=O.ins.ment;O.ins=planIns(O.plan);O.ins.ment=m0;setRoles(O);O.fixed=[];M.log.unshift({m:M.min,c:"opp",t:nm+" leu seu plano e mudou para "+PLANS[O.plan][0].toLowerCase()})}
  else if(c.k==="fix"){O.fixed.push(c.v);OFIX[c.v][1](O);M.log.unshift({m:M.min,c:"opp",t:nm+" ajustou: "+OFIX[c.v][0]})}
  else if(c.k==="atk"||c.k==="def"){syncRoles(O);reform(O,c.v);O.ref=1;if(c.k==="atk")O.ins.ment=1;M.log.unshift({m:M.min,c:"opp",t:nm+" mudou a formação para o "+c.v+(c.k==="atk"?" para atacar mais":" para segurar o resultado")})}
  else{O.ins.ment=c.k==="ment+"?Math.min(1,(O.ins.ment||0)+1):Math.max(-1,(O.ins.ment||0)-1);M.log.unshift({m:M.min,c:"opp",t:nm+(c.k==="ment+"?" adiantou o time":" recuou o time")})}
  M.oppCh=(M.oppCh||0)+1}
function oppAI2(S,M){const O=M.opp,t=M.tick,d=M.ga-M.gf,DL=S.car?S.car.dif||0:(S.dlDif!=null?S.dlDif:1); // sketch 68: no duelo o técnico rival é o da média
  if(DL&&t===1&&S.mode!=="duel"){const mine=planOf(S.ins,S,true);if(mine&&O.cp!==mine&&!COUNTER[mine].includes(O.plan)&&Math.random()<(DL>1?0.6:0.35)){O.cp=mine;O.plan=pick((c=>c.length?c:COUNTER[mine])(COUNTER[mine].filter(k=>planFits(k,O.form))));O.ins=planIns(O.plan);setRoles(O);O.fixed=[]}}
  if(OPH[DL].includes(t)){const c=oppPick(S,M);M.oppNx=c;const h=c.k==="plan"?OPIS.plan[c.v]:c.k==="fix"?OPIS.fix[c.v]:OPIS[c.k];
    M.log.unshift({m:M.min,c:"opp",t:"Olheiro: "+(h||"o técnico deles está anotando alguma coisa, vem mudança por aí")+"."})}
  if(OPT[DL].includes(t)){const c=M.oppNx?M.oppNx:oppPick(S,M);M.oppNx=null;oppDo(S,M,c)}
  if(t===14){if(d<0){O.ins.ment=1;O.ins.linha=Math.max(O.ins.linha,0)}else if(d>0){O.ins.ment=-1;O.ins.linha=-1}}
  if((t===9||t===12||t===15||t===16)&&O.subs<4){
    const tired=act(O).filter(s=>s.pos!=="GOL"&&s.p.sta<(t===9?55:66)).sort((a,b)=>a.p.sta-b.p.sta)[0];
    if(tired){const bi=O.bench.findIndex(b=>b&&SECTOR[b.pos[0]]===SECTOR[tired.pos]);
      if(bi>=0){const inn=O.bench[bi],out=tired.p;tired.p=inn;O.bench[bi]=null;O.subs++;M.log.unshift({m:M.min,t:"Troca no "+O.name+": entra "+inn.name+", sai "+out.name})}}}}
function stepTick(S,M){
  const O=M.opp;M.tick++;M.min=M.tick*5;S.ent=entros(S);M.ev=[];
  const pa=prof(S),po=prof(O);pa.MIDm=pa.MID*midMod(S,pa,po,O);po.MIDm=po.MID*midMod(O,po,pa,S);
  M.cur={us:pa,th:po};M.stats.mid+=pa.MIDm/(pa.MIDm+po.MIDm);
  M.domSum.DEF+=pa.DEF-po.ATK;M.domSum.MID+=pa.MIDm-po.MIDm;M.domSum.ATK+=pa.ATK-po.DEF;
  drain(S,S.fz||1,O);drain(O,0.85,S);
  const m=M.min-R(0,4);
  attack(S,O,pa,po,M,true,m);attack(O,S,po,pa,M,false,m);
  fouls(S,O,pa,po,M,true,m);fouls(O,S,po,pa,M,false,m);
  if(Math.random()<clamp(0.13*pa.ATK/po.DEF,0.05,0.3))corner(S,O,pa,po,M,true,m);
  if(Math.random()<clamp(0.13*po.ATK/pa.DEF,0.05,0.3))corner(O,S,po,pa,M,false,m);
  const L6=typeof LES356!=="undefined"&&LES356.on(S)?LES356:null;/* 356: risco por jogador na Carreira offline */
  if(S.rules.inj&&M.tick<18&&Math.random()<(L6?L6.tick(S):0.014*(S.mz==null?1:S.mz))){
    const c=[];act(S).forEach(s=>{if(s.pos!=="GOL"&&!s.p.hurt)c.push(s,...(s.p.sta<50?[s,s]:[]))});const s=L6?L6.pick(S):pick(c);
    if(s){s.p.hurt=true;s.p.injN=L6?L6.dur(S):Math.random()<(S.mq||0)?1:R(1,2);M.log.unshift({m,c:"bad",t:s.p.name+" sentiu lesão. Em campo ele rende bem menos e a lesão pode piorar"});M.redNow=true;M.alert={k:"inj",t:s.p.name+" sentiu lesão. Em campo ele rende bem menos e a lesão pode piorar."}}
  }
  if(S.rules.inj&&Math.random()<(L6?L6.CF.OM:0.008)){const s=pick(act(O).filter(x=>x.pos!=="GOL"&&!x.p.hurt));
    if(s){const bi=O.subs<4?O.bench.findIndex(b=>b&&SECTOR[b.pos[0]]===SECTOR[s.pos]):-1;
      if(bi>=0){const out=s.p;s.p=O.bench[bi];O.bench[bi]=null;O.subs++;M.log.unshift({m,t:"Lesão no "+O.name+": sai "+out.name+", entra "+s.p.name})}
      else{s.p.hurt=true;M.log.unshift({m,t:"Lesão no "+O.name+": "+s.p.name+" segue no sacrifício"})}}}
  oppAI(S,M);
  if(M.tick===5)M.paused="p1";else if(M.tick===9)M.paused="ht";else if(M.tick===14)M.paused="p2";
  else if(M.redNow&&M.tick<18)M.paused="red";
  M.redNow=false;
  if(M.tick>=18){M.paused=null;finish(S,M)}
}
function finish(S,M){
  M.done=true;
  if(M.gf===M.ga&&M.league){M.win=null}
  else if(M.gf===M.ga){
    if(M.manualPens){M.win=null;M.pensPending=true}
    else{const p=clamp(0.5+(M.cur.us.gk-M.cur.th.gk)/160+(M.cur.us.pkFIN-M.cur.th.pkFIN)/300,0.34,0.66),w=Math.random()<p;
    M.pens=w?pick(["5 a 4","4 a 3","4 a 2"]):pick(["4 a 5","3 a 4","2 a 4"]);M.win=w}
  }else M.win=M.gf>M.ga;
  const d=M.gf-M.ga;
  S.slots.forEach(s=>{if(s.p&&s.p.hurt&&!s.abs)s.p.injN++});
  S.slots.forEach(s=>{if(!s.p||s.abs)return;const p=s.p,k=SECTOR[s.pos];
    p.nota+=d*0.2+clamp(M.domSum[k]/18/10,-0.8,0.8);
    if(p.sta<45)p.nota-=0.4;if(!canPlay(p,s.pos))p.nota-=0.5;
    p.nota=clamp(+p.nota.toFixed(1),3,10)});
  verdict(S,M);
}
/* disputa de pênaltis cobrança a cobrança */
const penP=(p,gk)=>clamp(0.76+(p.a.FIN*(0.85+0.15*p.sta/100)-85)/90-(gk-85)/150,0.5,0.93);
function pensInit(S,M){
  const f=act(S).map(z=>z.p).filter(p=>p.pos[0]!=="GOL").sort((a,b)=>b.a.FIN-a.a.FIN),pk=S.takers&&S.takers.pk,i=f.findIndex(p=>p.id===pk);
  if(i>0)f.unshift(f.splice(i,1)[0]);
  const gu=S.slots.find(z=>z.pos==="GOL"&&z.p&&!z.out),gt=M.opp.slots.find(z=>z.pos==="GOL"&&z.p&&!z.out);
  return {order:f.slice(0,5).map(p=>p.id),kicks:[],su:0,st:0,nu:0,nt:0,done:false,win:null,gkU:gu?gu.p.a.GOL:45,gkT:gt?gt.p.a.GOL:45,gkUn:gu?gu.p.name:"",gkTn:gt?gt.p.name:"",
    opp:act(M.opp).map(z=>z.p).filter(p=>p.pos[0]!=="GOL").sort((a,b)=>b.a.FIN-a.a.FIN)}}
function pensList(S,P){const on=act(S).map(z=>z.p),ch=P.order.map(id=>on.find(p=>p.id===id)).filter(Boolean);
  return ch.concat(on.filter(p=>!ch.includes(p)).sort((a,b)=>b.a.FIN-a.a.FIN))}
function pensNext(S,P){const us=P.nu===P.nt,seq=us?pensList(S,P):P.opp;return {us,p:seq[(us?P.nu:P.nt)%seq.length]}}
/* sketch 65: pênalti mirado. Toque numa das 6 zonas do gol no momento certo do medidor de força.
   A faixa verde do medidor é mais larga pra quem finaliza bem (o atributo continua mandando).
   Forte demais vai pra fora e fraco demais o goleiro pega, quase sempre. Números pra calibrar no playtest. */
const PKC=70,PKHI=93,PKLO=30,PKMISS=0.9,PKG=0.10,PKY=-0.06,PKGUESS=0.18,PKUP=0.12,PKDN=0.18;
const PKZ=[0.04,-0.02,0.04,0.02,-0.06,0.02]; // 0-2 em cima (esq, meio, dir), 3-5 embaixo
const penW=p=>clamp(6+(p.a.FIN-60)*0.25,6,14)*(0.8+0.2*(p.sta||100)/100); // meia largura da faixa verde
function penAim(p,gk,z,v,bk){const base=penP(p,gk)+(bk||0),w=penW(p),col=z%3;
  if(v>PKHI){const ok=Math.random()>PKMISS;return {ok,how:ok?"gol":"fora",q:"forte"}}
  if(v<PKLO){const ok=Math.random()>PKMISS;return {ok,how:ok?"gol":"def",q:"fraco"}}
  const q=Math.abs(v-PKC)<=w?"certo":v>PKC?"forte+":"fraco+",gc=[0,0,1,2,2][Math.floor(Math.random()*5)]; // goleiro: 40% esquerda, 20% fica, 40% direita
  let a=(q==="certo"?PKG:PKY)+PKZ[z]+(gc===col?-PKGUESS*clamp(gk/80,0.7,1.2):0.05);
  const pr=clamp(clamp(base+a,base-PKDN,base+PKUP),0.25,0.96),ok=Math.random()<pr;
  return {ok,how:ok?"gol":(q==="forte+"&&Math.random()<0.6)||(z<3&&col!==1&&Math.random()<0.3)?"fora":"def",q,gc}}
function pensKick(S,P,aim){
  const {us,p}=pensNext(S,P),bk=us&&typeof penCapB==="function"?penCapB(S,p):0,A=us&&aim?penAim(p,P.gkT,aim.z,aim.v,bk):null;
  let ok,how,r;
  if(!us&&aim&&aim.gc!=null){const sc=[0,0,1,2,2][Math.floor(Math.random()*5)],base=penP(p,P.gkU),pr=sc===aim.gc?base-0.25*clamp(P.gkU/80,0.7,1.2):Math.min(0.97,base+0.06);
    ok=Math.random()<pr;how=ok?"gol":sc!==1&&Math.random()<0.2?"fora":"def";r={us,name:p.name,ok,how,z:sc,gc:aim.gc,gk:1}}
  else{ok=A?A.ok:Math.random()<penP(p,us?P.gkT:P.gkU)+bk;how=A?A.how:ok?"gol":Math.random()<0.7?"def":"fora";r={us,name:p.name,ok,how};if(A){r.z=aim.z;r.q=A.q;r.gc=A.gc}}
  P.kicks.push(r);if(us){P.nu++;if(ok)P.su++}else{P.nt++;if(ok)P.st++}
  if(P.nu===P.nt&&P.nu>=5){if(P.su!==P.st){P.done=true;P.win=P.su>P.st}}
  else if(P.nu<=5&&P.nt<=5){if(P.su>P.st+(5-P.nt)){P.done=true;P.win=true}else if(P.st>P.su+(5-P.nu)){P.done=true;P.win=false}}
  return r}
function pensEnd(S,M,P){M.pens=P.su+" a "+P.st;M.win=P.win;M.pensPending=false;verdict(S,M);
  M.main=(P.win?"Classificação":"Eliminação")+" nos pênaltis, "+M.pens+". No jogo, você criou chances para "+f1(M.xgf)+(M.xgf>=1.95?" gols":" gol")+" e eles para "+f1(M.xga)+"."}
function talk(S,M,kind){
  const d=M.gf-M.ga;M.talk=kind;let good=0,bad=0;
  act(S).forEach(s=>{const p=s.p;let v=0;
    if(kind==="cobrar"){v=d<0?3:-1;if(p.trait==="Sensível")v=-4;if(p.trait==="Líder"&&d>=0)v=0}
    if(kind==="acalmar"){v=d<0?1:d===0?2:1;if(p.trait==="Esquentado")v=3}
    if(kind==="elogiar"){v=d>0?3:d===0?1:-2;if(d<0&&p.trait==="Líder")v=-3;if(d<0&&p.trait==="Sensível")v=2}
    if(p.trait==="Frio")v=v/2;p.moral+=v;if(v>0)good++;if(v<0)bad++});
  const nm={cobrar:"A cobrança forte",acalmar:"A conversa calma",elogiar:"O elogio"}[kind];
  M.talkNote=nm+" no intervalo "+(good>bad?"levantou "+good+" jogadores":"não pegou bem com "+bad+" jogadores")+(good&&bad?(good>bad?" e derrubou "+bad:" e levantou "+good):"")+".";
}
const FIX={contra:"Baixar a linha ou segurar os laterais fecha isso.",lado:"Laterais guardando posição ajudam.",dentro:"Volantes destruindo, linha baixa ou marcação individual fecham o meio.",
  longa:"Linha mais baixa ajuda a ganhar essa bola.",parada:"Marcação individual protege melhor na bola parada.",roubada:"Trocar para bola longa tira a pressão deles.",penalti:""};
const FIXL={contra:"Postura defensiva tira o espaço nas costas.",lado:"Um plano mais fechado segura os lados.",dentro:"Um plano mais fechado protege o meio.",longa:"Recuar o time ajuda a ganhar essa bola.",parada:"",roubada:"O plano bola na área sai jogando longo e tira a pressão deles.",penalti:""};
const fixOf=(S,r)=>(S.rules&&!S.rules.fine?FIXL:FIX)[r];
const MUT={lado:m=>"lados "+rd(m[0])+" contra laterais "+rd(m[1])+", e no alto "+rd(m[2])+" contra zaga "+rd(m[3]),dentro:m=>"criação "+rd(m[0])+" contra marcação central "+rd(m[1]),
  contra:m=>"velocidade do ataque "+rd(m[0])+" contra velocidade da zaga "+rd(m[1]),longa:m=>"força do ataque no alto "+rd(m[0])+" contra zaga "+rd(m[1]),
  parada:m=>"bola aérea e batedor "+rd(m[0])+" contra jogo aéreo "+rd(m[1]),penalti:m=>"batedor "+rd(m[0])+" contra goleiro "+rd(m[1]),roubada:m=>"físico de quem pressiona "+rd(m[0])+" contra passe da saída "+rd(m[1]-4)};
function topRoute(st,key){return SR.slice().sort((a,b)=>st[b][key]-st[a][key]||st[b].xg-st[a].xg)[0]}
const COUNTER={pressao:["retranca","area"],posse:["pressao"],retranca:["posse"],area:["retranca","equil"],equil:["posse","pressao"]};
const WHYP={pressao:"sobem a linha e deixam espaço nas costas",posse:"saem tocando curto e sofrem com pressão na saída de bola",retranca:"ficam atrás e cansam correndo atrás de quem roda a bola",area:"vivem de bola alta, que morre contra bloco baixo bem postado",equil:"não têm especialidade e sofrem contra quem controla o meio"};
function planTip(S,O){
  const mine=planOf(S.ins,S,true),c=COUNTER[O.plan],nm=k=>PLANS[k][0].toLowerCase(),alvo=c.map(nm).join(" ou ");
  if(mine&&c.includes(mine))return "Seu plano encaixa contra o "+nm(O.plan)+" deles: eles "+WHYP[O.plan]+". Eu manteria.";
  if(mine&&COUNTER[mine].includes(O.plan))return "Cuidado: o "+nm(O.plan)+" deles é o pior encaixe para o seu "+nm(mine)+". O que mais rende contra eles é "+alvo+".";
  return "Eles jogam no "+nm(O.plan)+": "+WHYP[O.plan]+". O plano que mais rende contra isso é "+alvo+"."}
function auxLines(S,M){
  const L=[],O=M.opp,c=M.cur||{us:prof(S),th:prof(O)},us=c.us,th=c.th;
  if(M.tick>=(S.rv==null?3:S.rv))L.push(planTip(S,O));
  const tr=topRoute(O.st,"xg");
  if(O.st[tr].n>=2)L.push("Eles já chegaram "+O.st[tr].n+" vezes em "+(NOPRE.includes(tr)?"":"jogada ")+RN[tr]+" ("+MUT[tr](mu(tr,th,us))+"). "+fixOf(S,tr));
  const mine=["lado","dentro","contra","longa"],qs={};mine.forEach(r=>qs[r]=routeQ(r,S.ins,O.ins,us,th));
  const used=mine.slice().sort((a,b)=>S.st[b].n-S.st[a].n)[0],best=mine.slice().sort((a,b)=>qs[b]-qs[a])[0];
  if(S.st[used].n>=2&&qs[used]<0.93&&best!==used)L.push("Estamos insistindo em jogo "+RN[used]+", onde levamos a pior ("+MUT[used](mu(used,us,th))+"). O encaixe melhor é "+RN[best]+".");
  else if(qs[best]>1.08)L.push("Nosso melhor caminho hoje é "+RN[best]+" ("+MUT[best](mu(best,us,th))+").");
  const tired=act(S).filter(s=>s.pos!=="GOL").sort((a,b)=>a.p.sta-b.p.sta)[0];
  if(tired&&tired.p.sta<60)L.push(tired.p.name+" ("+POSN[tired.pos].toLowerCase()+") está com "+rd(tired.p.sta)+"% de fôlego. Se tiver troca, é ele.");
  if(us.MIDm&&us.MIDm-th.MIDm<-4)L.push("Estamos perdendo o meio ("+rd(us.MIDm)+" contra "+rd(th.MIDm)+").");
  const imp=act(S).filter(s=>!canPlay(s.p,s.pos));
  if(imp.length)L.push(imp[0].p.name+" está improvisado de "+POSN[imp[0].pos].toLowerCase()+" e rende menos ali.");
  if(S.slots.some(s=>s.out||s.hole))L.push("Com um a menos, postura defensiva costuma ser o mais seguro.");
  if(!L.length)L.push("Jogo equilibrado. Nada gritando nos números.");
  return L.slice(0,3);
}
const f1=x=>x.toFixed(1).replace(".",",");
const pl=(n,s,p)=>n+" "+(n===1?s:p);
function routeLines(st,a,d,ours){
  return SR.filter(r=>st[r].n>0).sort((x,y)=>st[y].xg-st[x].xg).map(r=>{
    const nm=RN[r].charAt(0).toUpperCase()+RN[r].slice(1);
    return nm+": "+pl(st[r].n,"jogada","jogadas")+", "+f1(st[r].xg)+" gol esperado, "+pl(st[r].g,"gol","gols")+". "+(ours?"Seu ":"O ")+"confronto: "+MUT[r](mu(r,a,d))+"."});
}
function choiceLines(S,M){
  const i=S.ins,s=S.st,c=M.opp.st,a=M.p0,o=M.o0,L=[],sum=(st,k)=>SR.reduce((x,r)=>x+st[r][k],0),end=M.cur.us;
  const x=(st,r)=>pl(st[r].n,"jogada","jogadas")+" ("+f1(st[r].xg)+" gol esperado, "+pl(st[r].g,"gol","gols")+")";
  if(i.ment>0)L.push("Postura ofensiva: você criou "+pl(sum(s,"n"),"jogada","jogadas")+" e eles tiveram "+pl(c.contra.n,"contra-ataque","contra-ataques")+".");
  if(i.ment<0)L.push("Postura defensiva: eles criaram "+pl(sum(c,"n"),"jogada","jogadas")+" e você "+sum(s,"n")+".");
  if(i.linha>0)L.push("Linha alta: reforçou o meio e cedeu em contra-ataque "+x(c,"contra")+". Sua zaga tem velocidade "+rd(a.zagVEL)+" contra ataque de "+rd(o.atkVEL)+".");
  if(i.linha<0)L.push("Linha baixa: contra-ataques deles ficaram em "+x(c,"contra")+" e o jogo por dentro em "+x(c,"dentro")+". Em troca você abriu mão de presença no meio.");
  if(i.press>0)L.push("Pressão alta: rendeu em roubadas "+x(s,"roubada")+". O time terminou com "+rd(end.sta)+"% de fôlego médio.");
  if(i.press<0)L.push("Esperar no seu campo: o time terminou com "+rd(end.sta)+"% de fôlego médio e quase não roubou bola na frente ("+s.roubada.n+").");
  if(i.ritmo>0)L.push("Jogo vertical: seus contra-ataques deram "+x(s,"contra")+", e o jogo ficou mais aberto para os dois lados.");
  if(i.ritmo<0)L.push("Jogo cadenciado: passe do seu meio é "+rd(a.midPAS)+". Eles criaram "+pl(sum(c,"n"),"jogada","jogadas")+" no total.");
  if(i.lado<0)L.push("Ataque pelos lados: "+x(s,"lado")+". No alto, seu ataque tem "+rd(a.atkAER)+" contra zaga de "+rd(o.zagAER)+".");
  if((i.area||0)>0)L.push("Bola na área pelo alto: as jogadas pelos lados deram "+x(s,"lado")+" e a bola parada "+x(s,"parada")+". Jogo aéreo do seu centroavante: "+rd(a.atkAER)+" contra "+rd(o.zagAER)+" da zaga deles.");
  if((i.area||0)<0)L.push("Bola na área pelo chão: as jogadas pelos lados deram "+x(s,"lado")+". Sua finalização é "+rd(a.fin)+" contra marcação de "+rd(o.zagMAR)+" da zaga deles. A bola parada rendeu um pouco menos: "+x(s,"parada")+".");
  if(i.lado>0)L.push("Ataque por dentro: "+x(s,"dentro")+". Sua criação é "+rd(a.cen)+" contra marcação central de "+rd((o.volMAR+o.zagMAR)/2)+".");
  if(i.saida<0)L.push("Saída em toque curto: eles roubaram na sua saída "+x(c,"roubada")+". O passe da sua saída é "+rd(a.build)+".");
  if(i.saida>0)L.push("Bola longa: "+x(s,"longa")+". Eles quase não roubaram na sua saída ("+c.roubada.n+"), mas você perdeu posse no meio.");
  if(i.marc>0)L.push("Marcação individual: o jogo por dentro deles ficou em "+x(c,"dentro")+". Custou fôlego e deixou espaço para "+pl(c.contra.n,"contra-ataque","contra-ataques")+".");
  if(i.marc<0)L.push("Marcação por zona: poupou fôlego. Na bola parada eles tiveram "+x(c,"parada")+".");
  const who=(pos,sg)=>{const l=S.slots.filter(z=>z.pos===pos&&z.p&&Math.sign(z.role||0)===sg).map(z=>z.p.short);return l.length?" ("+l.join(", ")+")":""};
  const fk=taker(S,"fk"),pkt=taker(S,"pk");
  const ck=taker(S,"ck"),cb=q=>q.n?pl(q.n,"cobrança perigosa","cobranças perigosas")+", "+pl(q.g,"gol","gols"):"nenhuma cobrança perigosa";
  if(fk)L.push("Faltas com "+fk.p.name+" (passe e finalização "+rd((fk.p.a.PAS+fk.p.a.FIN)/2)+"): "+cb(S.sp.fk)+".");
  if(ck)L.push("Escanteios com "+ck.p.name+" (passe "+ck.p.a.PAS+"): "+cb(S.sp.ck)+".");
  if(i.rZag>0)L.push("Zagueiros saindo pra caçar"+who("ZAG",1)+": o jogo por dentro deles ficou em "+x(c,"dentro")+" e os contra-ataques em "+x(c,"contra")+".");
  if(i.rZag<0)L.push("Zagueiros na sobra"+who("ZAG",-1)+": os contra-ataques deles ficaram em "+x(c,"contra")+" e o jogo por dentro em "+x(c,"dentro")+".");
  const mm=S.slots.filter(z=>z.pos==="MEI"&&z.p&&z.role>0).reduce((a,z)=>[a[0]+z.p.ms.g,a[1]+z.p.ms.sh],[0,0]);
  if(i.rMei>0)L.push("Meias chegando na área"+who("MEI",1)+": "+pl(mm[1],"finalização","finalizações")+" e "+pl(mm[0],"gol","gols")+" deles, com um pouco menos de controle no meio.");
  if(i.rMei<0)L.push("Meias voltando pra marcar"+who("MEI",-1)+": reforçaram o meio, e o jogo por dentro deles ficou em "+x(c,"dentro")+".");
  if(s.penalti.n&&pkt)L.push("Pênaltis com "+pkt.p.name+" (finalização "+pkt.p.a.FIN+"): cobrou "+s.penalti.n+", fez "+s.penalti.g+".");
  if(S.form0&&S.form0!==S.form)L.push("Você começou no "+S.form0+" e terminou no "+S.form+".");
  if(i.rLat>0)L.push("Laterais apoiando"+who("LAT",1)+": ajudaram no seu jogo pelos lados ("+pl(s.lado.n,"jogada","jogadas")+") e deixaram espaço atrás ("+pl(c.lado.n+c.contra.n,"jogada deles","jogadas deles")+" por ali).");
  if(i.rLat<0)L.push("Laterais guardando posição"+who("LAT",-1)+": eles tiveram "+pl(c.lado.n,"jogada","jogadas")+" pelos lados. Seu ataque por ali teve "+pl(s.lado.n,"jogada","jogadas")+".");
  if(i.rVol>0)L.push("Volantes armando"+who("VOL",1)+": seu jogo por dentro "+x(s,"dentro")+"; o deles por dentro "+x(c,"dentro")+".");
  if(i.rVol<0)L.push("Volantes destruindo"+who("VOL",-1)+": o jogo por dentro deles ficou em "+x(c,"dentro")+".");
  if(i.rPon<0)L.push("Pontas abertos"+who("PON",-1)+": alimentaram o jogo pelos lados, "+x(s,"lado")+".");
  if(i.rPon>0)L.push("Pontas por dentro"+who("PON",1)+": somaram no jogo por dentro, "+x(s,"dentro")+".");
  if(i.rAta<0)L.push("Centroavante de pivô"+who("ATA",-1)+": bola longa "+x(s,"longa")+" e cruzamentos "+x(s,"lado")+".");
  if(i.rAta>0)L.push("Centroavante de velocidade"+who("ATA",1)+": contra-ataques "+x(s,"contra")+". Velocidade do seu ataque "+rd(a.atkVEL)+" contra zaga de "+rd(o.zagVEL)+".");
  if(!L.length)L.push("Você jogou tudo no equilibrado. Nenhuma escolha puxou o jogo para um lado.");
  return L;
}
/* 338: "1 gol de pênalti" não explica um 0 a 2. Com um gol de cada jeito, a súmula lista todos. */
function golsPor(st){const L=SR.concat(["penalti"]).filter((r,i,A)=>A.indexOf(r)===i&&st[r]&&st[r].g).map(r=>st[r].g+" "+({lado:"pelos lados",dentro:"por dentro",contra:"de contra-ataque",longa:"de bola longa",parada:"de bola parada",roubada:"de bola roubada",penalti:"de pênalti"}[r]||RN[r]));return L.length>1?L.slice(0,-1).join(", ")+" e "+L[L.length-1]:L.join("")}
function verdict(S,M){
  const O=M.opp,a=M.p0,o=M.o0,luck=(M.xgf-M.xga)-(M.gf-M.ga);
  M.rUs=routeLines(S.st,a,o,true);M.rTh=routeLines(O.st,o,a,false);M.choices=choiceLines(S,M);
  const ps=S.slots.filter(s=>s.p&&!s.abs).sort((x,y)=>x.p.nota-y.p.nota);M.abs=nextAbs(S);
  const why=s=>s.out?"expulso":s.p.sta<45?"cansou":!canPlay(s.p,s.pos)?"improvisado":s.p.moral<-2?"moral baixa":"dia ruim";
  const top=ps[ps.length-1];
  M.extra=[["Técnica","No apito inicial: sua defesa "+rd(a.DEF)+" contra ataque "+rd(o.ATK)+", meio "+rd(a.MID)+" contra "+rd(o.MID)+", ataque "+rd(a.ATK)+" contra defesa "+rd(o.DEF)+". Entrosamento rendeu +"+f1(S.ent)+"%."],
    ["Individual","Abaixo: "+ps.slice(0,2).map(s=>s.p.name+" "+f1(s.p.nota)+" ("+why(s)+")").join(", ")+". Melhor em campo: "+top.p.name+" "+f1(top.p.nota)+"."],
    ["Sorte","Você criou chances para "+f1(M.xgf)+(M.xgf>=1.95?" gols":" gol")+" e fez "+M.gf+". Eles criaram para "+f1(M.xga)+" e fizeram "+M.ga+". "+(luck>0.9?"O placar foi cruel com você.":luck<-0.9?"O placar foi generoso com você.":"O placar bate com o que foi o jogo.")]];
  {const mine=planOf(S.ins,S,true),nm=k=>PLANS[k][0].toLowerCase(),adjT=mine&&planDist(S.ins,S,true,mine)>1e-9?" com ajustes seus":"";
   M.extra.unshift(["Encaixe dos planos",mine?(COUNTER[O.plan].includes(mine)?"Você terminou com "+nm(mine)+adjT+", o melhor encaixe contra o plano deles ("+nm(O.plan)+").":COUNTER[mine].includes(O.plan)?"Você terminou com "+nm(mine)+adjT+", o pior encaixe contra o plano deles ("+nm(O.plan)+"). Rendia mais "+COUNTER[O.plan].map(nm).join(" ou ")+".":PLANS[mine][0]+" contra "+nm(O.plan)+" é um encaixe neutro. Rendia mais "+COUNTER[O.plan].map(nm).join(" ou ")+"."):"Você jogou com ajuste próprio contra o plano deles ("+nm(O.plan)+"). Os planos que mais rendem contra isso são "+COUNTER[O.plan].map(nm).join(" ou ")+"."])}
  if(M.talkNote)M.extra.push(["Vestiário",M.talkNote]);if(S.car&&S.trn)M.extra.push(["Treino da semana",S.trn]);
  if(M.win===null){M.main="Empate. Você criou chances para "+f1(M.xgf)+(M.xgf>=1.95?" gols":" gol")+" e eles para "+f1(M.xga)+". "+(M.xgf-M.xga>0.7?"Pelo que criou, dava para ter vencido.":M.xga-M.xgf>0.7?"Pelo que eles criaram, o ponto saiu no lucro.":"Resultado justo pelo que foi o jogo.")}
  else if(M.win){const r=topRoute(S.st,"g");M.main=S.st[r].g&&S.st[r].g<M.gf&&S.st[r].g<2?"O que decidiu: seus gols vieram de jeitos diferentes: "+golsPor(S.st)+".":S.st[r].g?"O que decidiu: "+pl(S.st[r].g,"gol seu","gols seus")+" em "+(NOPRE.includes(r)?"":"jogada ")+RN[r]+" ("+MUT[r](mu(r,a,o))+").":"Decidido nos pênaltis, com o jogo travado.";}
  else{const r=topRoute(O.st,"g");M.main=O.st[r].g&&O.st[r].g<M.ga&&O.st[r].g<2?"Principal motivo: os gols deles vieram de jeitos diferentes: "+golsPor(O.st)+". "+fixOf(S,r):O.st[r].g?"Principal motivo: "+pl(O.st[r].g,"gol deles","gols deles")+" em "+(NOPRE.includes(r)?"":"jogada ")+RN[r]+" ("+MUT[r](mu(r,o,a))+"). "+fixOf(S,r):"Decidido nos pênaltis. O jogo em si ficou igual.";
    if(luck>1.2)M.main+=" E faltou pontaria: você criou mais do que o placar mostra.";}
}
function perfBits(s){const p=s.p,m=p.ms,b=[];
  if(m.g)b.push(pl(m.g,"gol","gols"));if(m.a)b.push(pl(m.a,"assistência","assistências"));if(m.sh)b.push(pl(m.sh,"finalização","finalizações"));
  if(m.kp)b.push(pl(m.kp,"chance criada","chances criadas"));if(m.df)b.push(pl(m.df,"desarme","desarmes"));if(m.sv)b.push(pl(m.sv,"defesa difícil","defesas difíceis"));
  if(m.er)b.push(pl(m.er,"falha em gol","falhas em gol"));if(m.f>=3)b.push(m.f+" faltas");if(m.r)b.push("expulso");else if(m.y)b.push("amarelo");
  if(p.hurt||p.injN)b.push("lesionado");if(p.sta<45)b.push("cansou ("+rd(p.sta)+"%)");if(s.pos&&!canPlay(p,s.pos))b.push("improvisado");if(p.moral<=-2)b.push("moral baixa");if(p.moral>=2)b.push("moral alta");
  return b}
function afterMatch(S){
  S.slots.forEach(s=>{if(s.p&&!s.abs)s.p.gp=(s.p.gp||0)+1});S.bench.concat(S.sent||[]).forEach(b=>{if(b&&(b.left||(S.sent||[]).includes(b)))b.gp=(b.gp||0)+1});
  squad(S).forEach(p=>{if(p.sat){p.unav=Math.max(0,p.unav-1);p.sat=false;if(!p.unav)p.why=""}});
  squad(S).forEach(p=>{const m=p.ms||{};
    p.sg=(p.sg||0)+(m.g||0);
    if(m.r){if(S.rules.red){p.unav=1;p.why="suspenso"}}
    else if(S.rules.susp&&m.y){p.yc=(p.yc||0)+1;if(p.yc>=SUSN()){p.yc=0;if(!p.unav){p.unav=1;p.why="suspenso"}}}
    if(!S.rules.inj)p.injN=0;
    if(p.injN){p.unav=Math.max(p.unav||0,p.injN);p.why="lesão";p.injN=0}
    p.en=p.enN||0;p.enN=0;p.pil=p.pilN||0;p.pilN=0;p.sa=p.saN||0;p.saN=0; // efeitos de um jogo só, vindos do vestiário
    p.hurt=false;p.ms=MS()});
  if(S.sent&&S.sent.length){S.slots.forEach(z=>{if(!z.p&&S.sent.length)z.p=S.sent.shift()});S.sent=[]}
  S.slots.forEach(s=>{s.out=false;s.hole=false;if(s.p){s.p.sta=Math.min(100,s.p.sta+55+(S.fr||0));s.p.moral=clamp(s.p.moral*(S.car?0.7:0.5),-5,5)}});S.bench.forEach(b=>{if(b){b.sta=100;b.left=false}})}

/* simula o resto do jogo com um plano e devolve o aproveitamento (vitória 1, empate 0,5) */
function simRest(S,M,plan,n){
  const keep=[S.pool,S.offer,S.season,S.grp],kw=S.car?[S.car.world,S.car.shop,S.car.sa]:null;if(kw){S.car.world=null;S.car.shop=null;S.car.sa=null}S.pool=S.offer=S.season=S.grp=null;
  const s0=JSON.stringify(S),m0=JSON.stringify(M);[S.pool,S.offer,S.season,S.grp]=keep;if(kw){S.car.world=kw[0];S.car.shop=kw[1];S.car.sa=kw[2]}
  let w=0;
  for(let i=0;i<n;i++){const s=JSON.parse(s0),m=JSON.parse(m0);
    if(plan){Object.assign(s.ins,planIns(plan));setRoles(s)}
    if(m.tick===0&&m.opp.hist)rollPlan(m.opp);
    m.paused=null;let guard=0;
    while(!m.done&&guard++<40){stepTick(s,m);m.paused=null}
    w+=m.win===true?1:m.win===null?0.5:0}
  return w/n}
function simPlans(S,M,n){const r={n,plans:{},cur:simRest(S,M,null,n)};for(const k in PLANS)r.plans[k]=simRest(S,M,k,n);return r}
/* ============ COPA: FASE DE GRUPOS ============ */
function mkGroup(S){const used=[],teams=[];for(let i=0;i<3;i++){const O=mkOpp(-1.2,used);used.push(O.key);teams.push(O)}
  S.used=used.slice();
  return {teams,tab:[{name:"Seu time",me:true,pts:0,gf:0,ga:0},...teams.map(O=>({name:O.name,pts:0,gf:0,ga:0,str:O.slots.reduce((a,z)=>a+z.p.ovr,0)/11}))],round:0,done:false,out:false,last:""}}
const grpSort=G=>G.tab.slice().sort((a,b)=>b.pts-a.pts||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf);
function grpApply(S,M){const G=S.grp,r=G.round,add=(a,b,ga,gb)=>{a.gf+=ga;a.ga+=gb;b.gf+=gb;b.ga+=ga;if(ga>gb)a.pts+=3;else if(gb>ga)b.pts+=3;else{a.pts++;b.pts++}};
  add(G.tab[0],G.tab[r+1],M.gf,M.ga);
  const o=[1,2,3].filter(x=>x!==r+1),A=G.tab[o[0]],B=G.tab[o[1]],ga=pois(1.35*Math.exp((A.str-B.str)/14)),gb=pois(1.35*Math.exp((B.str-A.str)/14));add(A,B,ga,gb);
  G.last=A.name+" "+ga+" x "+gb+" "+B.name;G.round++;
  if(G.round===3){const pos=grpSort(G).findIndex(x=>x.me);if(pos<2)G.done=true;else G.out=true}}
/* sketch 62: treino ofensivo/defensivo da Carreira mexe no ataque (T.ta) e na defesa (T.td) do perfil do time */
{const _pf=prof;prof=function(T){const r=_pf(T),a=T.ta||1,d=T.td||1;if(a!==1)["ATK","wide","cen","fin","atkAER","atkVEL","atkFIS"].forEach(k=>{r[k]*=a});if(d!==1)["DEF","zagVEL","zagAER","zagMAR","latDEF","volMAR"].forEach(k=>{r[k]*=d});return r}}
