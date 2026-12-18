/* ============ TEMPORADA ============ */
const NT=16,CUPN=["oitavas","quartas","semifinal","final"];
const row0=(name,x)=>Object.assign({name,pts:0,w:0,d:0,l:0,gf:0,ga:0},x);
const GL=0.97; /* sketch 138: média de gols mais baixa */
function pois(l){let k=0,p=Math.exp(-l),s=p,u=Math.random();while(u>s&&k<9){k++;p*=l/k;s+=p}return k}
const GRR=[[[0,3],[1,2]],[[0,2],[3,1]],[[0,1],[2,3]]];
function mkSeason(S,len,opps){const NT=opps?opps.length+1:16;
  const seen=new Set(),cl=[];
  if(!opps)for(const t of fyS(CLUBS.slice())){if(seen.has(t[0]))continue;seen.add(t[0]);cl.push(t);if(cl.length===NT-1)break}
  const tab=[row0("Seu time",{me:true})];
  if(opps)opps.forEach(O=>tab.push(row0(O.name,{team:O,str:O.slots.reduce((a,s)=>a+ovrAt(s.p,s.pos),0)/11})));
  cl.forEach(t=>{const O=mkOppFrom(t,clamp(t[2]-SEAB+R(-1,1),74,95));O.roster={slots:O.slots.map(s=>s.p),bench:O.bench.slice()};
    tab.push(row0(O.name,{team:O,str:O.slots.reduce((a,s)=>a+ovrAt(s.p,s.pos),0)/11}))});
  const idx=[...Array(NT).keys()],rounds=[];
  for(let r=0;r<NT-1;r++){const pr=[];for(let i=0;i<NT/2;i++)pr.push([idx[i],idx[NT-1-i]]);rounds.push(pr);idx.splice(1,0,idx.pop())}
  const long=len==="longa",all=long?rounds.concat(rounds.map(pr=>pr.map(([a,b])=>[b,a]))):rounds,cal=[];
  const cupAt=long?{2:["g",0],5:["g",1],8:["g",2],13:["ko",1],19:["ko",2],25:["ko",3]}:{2:["ko",0],5:["ko",1],8:["ko",2],11:["ko",3]};
  all.forEach((pr,r)=>{cal.push({type:"liga",r,pairs:pr});const c=cupAt[r];if(c)cal.push(c[0]==="g"?{type:"copa",phase:"g",gr:c[1]}:{type:"copa",phase:"ko",stage:c[1]})});
  const sh=fyS([...Array(NT).keys()]),cup={alive:true,won:false,champ:null,in:long?[]:sh};
  if(long){cup.groups=[0,1,2,3].map(g=>sh.slice(g*4,g*4+4));cup.gt={};sh.forEach(i=>cup.gt[i]={pts:0,gf:0,ga:0})}
  return {len:long?"longa":"curta",nr:all.length,tab,cal,step:0,cup,last:[]};
}
const evLabel=ev=>KN[ev.type]?KN[ev.type][0]+", "+KN[ev.type][1][ev.stage]:ev.type==="liga"?"Rodada "+(ev.r+1):ev.phase==="g"?"Copa, grupo, jogo "+(ev.gr+1):"Copa, "+CUPN[ev.stage];
function gAdd(T,a,b,ga,gb){const x=T.cup.gt[a],y=T.cup.gt[b];x.gf+=ga;x.ga+=gb;y.gf+=gb;y.ga+=ga;if(ga>gb)x.pts+=3;else if(gb>ga)y.pts+=3;else{x.pts++;y.pts++}}
const gSort=(T,g)=>g.slice().sort((a,b)=>{const x=T.cup.gt[a],y=T.cup.gt[b];return y.pts-x.pts||(y.gf-y.ga)-(x.gf-x.ga)||y.gf-x.gf});
let SEAB=0;
const standing=T=>T.tab.slice().sort((a,b)=>b.pts-a.pts||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf);
function cupSim(T,myWin){
  const nx=[],c=T.cup.in;
  for(let k=0;k<c.length;k+=2){const a=c[k],b=c[k+1];
    if(a===0||b===0){nx.push(myWin?0:(a===0?b:a))}
    else{const A=T.tab[a],B=T.tab[b],ga=pois(GL*1.35*Math.exp((A.str-B.str)/14)),gb=pois(GL*1.35*Math.exp((B.str-A.str)/14));nx.push(ga>gb?a:gb>ga?b:(Math.random()<0.5?a:b))}}
  T.cup.in=nx;if(nx.length===1){T.cup.champ=T.tab[nx[0]].name;if(nx[0]===0)T.cup.won=true}
}
function seasonEvent(T,S){
  while(T.step<T.cal.length){const e=T.cal[T.step],K=T.ko&&T.ko[e.type];
    if(e.type==="copa"&&!T.cup.alive){cupSim(T,false);T.step++}else if(K&&!K.alive){if(S&&S.car)grpCupPre(S,T,e);if(!K.done)koAdvance(K,null,false);if(S&&S.car)grpCupPost(S,T,e);T.step++}else break}
  return T.cal[T.step]||null}
function eventOpp(T,ev){
  if(ev.type==="liga"){const pr=ev.pairs.find(x=>x.includes(0));return pr[0]===0?pr[1]:pr[0]}
  if(ev.phase==="g"){const g=T.cup.groups.find(x=>x.includes(0)),p=GRR[ev.gr].find(q=>g[q[0]]===0||g[q[1]]===0);return g[p[0]]===0?g[p[1]]:g[p[0]]}
  const i=T.cup.in.indexOf(0);return T.cup.in[i^1];
}
/* sketch 56: cada clube guarda os últimos 5 resultados (1 vitória, 0 empate, -1 derrota) pro embalo dos rivais */
function fmAdd(r,v){if(!r)return;(r.fm=r.fm||[]).push(v);if(r.fm.length>5)r.fm.shift()}
/* sketch 193: os jogos dos outros clubes passam por simLg (mando, forma, desfalques). Aqui fica o modelo antigo, de reserva. */
var simLg=function(T,i,j,ev){const a=T.tab[i],b=T.tab[j];return [pois(GL*1.35*Math.exp((a.str-b.str)/14)),pois(GL*1.35*Math.exp((b.str-a.str)/14))]};
function addRes(a,b,ga,gb){fmAdd(a,ga>gb?1:ga<gb?-1:0);fmAdd(b,gb>ga?1:gb<ga?-1:0);a.gf+=ga;a.ga+=gb;b.gf+=gb;b.ga+=ga;if(ga>gb){a.w++;a.pts+=3;b.l++}else if(ga<gb){b.w++;b.pts+=3;a.l++}else{a.d++;b.d++;a.pts++;b.pts++}}
function seasonApply(T,S,M){
  const ev=T.cal[T.step];T.last=[];if(S.car){S.car.played=(S.car.played||0)+1;oppGoals(M);if(ev.type==="liga")carRound(S,T,M,ev)}
  if(T.ko&&T.ko[ev.type]){koApply(S,T,M,ev);T.step++;return}
  if(ev.type==="liga"){
    ev.pairs.forEach(([i,j])=>{const a=T.tab[i],b=T.tab[j];
      if(i===0||j===0){const o=i===0?b:a;addRes(T.tab[0],o,M.gf,M.ga);T.last.unshift("Seu time "+M.gf+" x "+M.ga+" "+o.name)}
      else{const fx=S.car?grpFixRes(S,a.name,b.name,ev.r):null,sp=fx?null:simLg(T,i,j,ev),ga=fx?fx[0]:sp[0],gb=fx?fx[1]:sp[1];addRes(a,b,ga,gb);if(S.car){simGoals(a,ga);simGoals(b,gb)}T.last.push(a.name+" "+ga+" x "+gb+" "+b.name)}});
  }else if(ev.phase==="g"){
    T.cup.groups.forEach(g=>GRR[ev.gr].forEach(([i,j])=>{const a=g[i],b=g[j];
      if(a===0||b===0){const o=a===0?b:a;gAdd(T,0,o,M.gf,M.ga);T.last.unshift("Copa, grupo: Seu time "+M.gf+" x "+M.ga+" "+T.tab[o].name)}
      else{const A=T.tab[a],B=T.tab[b],ga=pois(GL*1.35*Math.exp((A.str-B.str)/14)),gb=pois(GL*1.35*Math.exp((B.str-A.str)/14));gAdd(T,a,b,ga,gb);if(g.includes(0))T.last.push("Copa, grupo: "+A.name+" "+ga+" x "+gb+" "+B.name)}}));
    if(ev.gr===2){const q=T.cup.groups.map(g=>gSort(T,g));T.cup.in=[q[0][0],q[1][1],q[2][0],q[3][1],q[1][0],q[0][1],q[3][0],q[2][1]];T.cup.alive=T.cup.in.includes(0);
      T.last.push(T.cup.alive?"Você passou da fase de grupos da copa.":"Você ficou na fase de grupos da copa.")}
  }else{
    T.last.push("Copa, "+CUPN[ev.stage]+": Seu time "+M.gf+" x "+M.ga+" "+M.opp.name+(M.pens?" (pênaltis "+M.pens+")":""));
    if(!M.win)T.cup.alive=false;cupSim(T,!!M.win);
  }
  if(S.car&&ev.type==="liga")grpRound(S,T,ev);
  T.step++;
}
