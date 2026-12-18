/* sketch 146 (08/dez): Explorar com o futebol do mundo (Marcel: "nesse explorar não dá pra ver champions, libertadores,
   mundial... e internacional poderia explorar também"). Duas abas novas no Explorar:
   - Mundo: Copa Elite Sul-Americana, Copa Elite Europa e Mundial de Clubes, todo ano, com ou sem você. Grupos, mata-mata e
     campeão, andando junto com a sua temporada. Se você está numa delas, mostra a sua de verdade.
   - Seleções: o torneio de seleções do ano (Taça Mundial, Liga das Seleções, Copa Continental ou Copa dos Campeões), com
     chave e campeão no fim do ano. Se você treina o Brasil, a campanha do Brasil é a sua.
   As duas guardam os campeões de cada ano. */
try{if(typeof document!=="undefined"&&document.createElement&&document.head){const st=document.createElement("style");st.textContent=
 ".wcG{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}.wcG>div{min-width:0}.wcG>div{background:rgba(255,255,255,.03);border-radius:8px;padding:6px 8px}.wcG h4{margin:0 0 4px;font-size:.72rem;letter-spacing:.08em;text-transform:uppercase;color:#8E9AA7}"+
 ".wcR{display:flex;gap:6px;font-size:.8rem;line-height:1.5}.wcR span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wcR b{min-width:16px;text-align:right}.wcR.q span{font-weight:700}.wcR.me{color:#2EE6C4}"+
 ".wcCh{display:flex;align-items:center;gap:10px;background:rgba(46,230,196,.1);border:1px solid rgba(46,230,196,.4);border-radius:10px;padding:10px 12px;margin:4px 0 10px}.wcCh b{color:#2EE6C4;font-size:1.05rem}"+
 ".wcCt{color:#8E9AA7;font-size:.72rem}";document.head.appendChild(st)}}catch(e){}

const rng146=s=>{let a=s>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const hs146=t=>{let h=7;for(let i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))>>>0;return h};
function pR146(l,r){const L=Math.exp(-l);let k=0,p=1;do{k++;p*=r()}while(p>L);return k-1}
function mt146(a,b,r,ko,force){const g=typeof GL!=="undefined"?GL:1;let ga=pR146(g*1.3*Math.exp((a.r-b.r)/14),r),gb=pR146(g*1.3*Math.exp((b.r-a.r)/14),r),pen=0;
  if(force!=null){if(force===0&&ga<=gb)ga=gb+1;if(force===1&&gb<=ga)gb=ga+1}
  if(ko&&ga===gb)pen=r()<0.5+(a.r-b.r)*0.02?1:2;const w=ga>gb?0:gb>ga?1:pen===1?0:1;return [ga,gb,pen,w]}
/* campo de clubes de um continente: os melhores de cada país */
function fld146(car,co){const Q={BR:6,AR:5,EN:6,ES:6,IT:5,DE:5,FR:4,PT:3,NL:3},L=[];const me=car.pais||"BR";
  const add=(arr,q,ct)=>arr.slice().sort((a,b)=>b.r-a.r).slice(0,q).forEach(c=>L.push({n:c.n,r:c.r,ct}));
  if(CT[me]&&CT[me].co===co)add(car.world[0],Q[me]||4,CT[me].n);
  try{const X=getExt(car);Object.keys(X).forEach(k=>{if(CT[k].co===co)add(X[k].w[0],Q[k]||4,CT[k].n)})}catch(e){}
  if(co==="SA")try{saList(car).forEach(k=>add(k.clubs,4,k.pais))}catch(e){}
  const u=L.filter((x,i)=>L.findIndex(y=>y.n===x.n)===i).sort((a,b)=>b.r-a.r);return u.slice(0,u.length>=32?32:16)}
const RR146=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];
function koRun146(T,ids,r,fix){const R=[];let cur=ids;while(cur.length>1){const p=[],nx=[];for(let i=0;i<cur.length;i+=2){const a=T[cur[i]],b=T[cur[i+1]];const f=fix?fix(a,b,R.length):null;const x=mt146(a,b,r,true,f);p.push([cur[i],cur[i+1]].concat(x));nx.push(x[3]===0?cur[i]:cur[i+1])}R.push({n:cur.length,p});cur=nx}return {R,champ:cur[0]}}
function grpRk146(T,g,gm,mdMax){const tb={};g.forEach(i=>tb[i]={i,p:0,gf:0,ga:0,j:0});gm.forEach(([md,a,b,ga,gb])=>{if(md>mdMax||!tb[a]||!tb[b])return;const A=tb[a],B=tb[b];A.j++;B.j++;A.gf+=ga;A.ga+=gb;B.gf+=gb;B.ga+=ga;if(ga>gb)A.p+=3;else if(gb>ga)B.p+=3;else{A.p++;B.p++}});
  return Object.values(tb).sort((x,y)=>y.p-x.p||(y.gf-y.ga)-(x.gf-x.ga)||y.gf-x.gf||T[y.i].r-T[x.i].r)}
function cup146(car,co,y){const T=fld146(car,co),r=rng146(hs146(co+":"+y+":"+(car.nk||"")));const ord=T.map((_,i)=>i);
  /* potes: um de cada nível por grupo */
  const nG=T.length/4,pots=[0,1,2,3].map(k=>ord.slice(k*nG,(k+1)*nG).sort(()=>r()-0.5)),groups=[...Array(nG)].map((_,g)=>pots.map(p=>p[g]));
  const gm=[];groups.forEach(g=>{for(let leg=0;leg<2;leg++)RR146.forEach((rd,k)=>rd.forEach(([x,y])=>{const a=leg?g[y]:g[x],b=leg?g[x]:g[y];const s=mt146(T[a],T[b],r,false);gm.push([leg*3+k+1,a,b,s[0],s[1]])}))});
  const st=groups.map(g=>grpRk146(T,g,gm,6)),ko=[];for(let g=0;g<nG;g+=2){ko.push(st[g][0].i,st[g+1][1].i,st[g+1][0].i,st[g][1].i)}
  const K=koRun146(T,ko,r);return {co,y,T,groups,gm,R:K.R,champ:T[K.champ].n,vice:T[K.R[K.R.length-1].p[0][0]===K.champ?K.R[K.R.length-1].p[0][1]:K.R[K.R.length-1].p[0][0]].n}}
function mund146(car,y,sa,eu){const r=rng146(hs146("mund:"+y));const pick=(c,n)=>{const t=c.T.find(x=>x.n===n);return {n,r:t?t.r:84,ct:t?t.ct:""}};
  const T=[pick(sa,sa.champ),pick(eu,eu.vice),pick(eu,eu.champ),pick(sa,sa.vice)];const K=koRun146(T,[0,1,2,3],r);return {y,T,R:K.R,champ:T[K.champ].n}}
const NK146={wm:16,cont:8,ln:4,cc:4};
function nat146(car,y){const k=natKind(y),n=NK146[k],r=rng146(hs146("nat:"+y));const src=(k==="cont"?NATC:NATW).map(x=>({n:x[0],r:84+x[2]+(r()-0.5)*2}));
  let T=[{n:"Brasil",r:84+(r()-0.5)*2}].concat(src).sort((a,b)=>b.r-a.r).slice(0,n);if(!T.some(t=>t.n==="Brasil"))T[T.length-1]={n:"Brasil",r:83};
  let br=[1,2];while(br.length<n)br=br.flatMap(x=>[x,br.length*2+1-x]);const seed=br.map(x=>x-1);/* chave: 1º contra último, 1º e 2º só na final */
  const E=car.natEnd&&car.natEnd.y===y?car.natEnd:null,wins=E?(E.log||[]).filter(x=>x&&x.win).length:null;
  const fix=E?(a,b,ri)=>{const ia=a.n==="Brasil",ib=b.n==="Brasil";if(!ia&&!ib)return null;const bw=E.won||ri<wins;return ia?(bw?0:1):(bw?1:0)}:null;
  const K=koRun146(T,seed,r,fix);return {y,k,t:natName(y),T,R:K.R,champ:T[K.champ].n,mine:!!E}}
function wcY146(car){if(car.wcY&&car.wcY.y===car.year)return car.wcY;const y=car.year,sa=cup146(car,"SA",y),eu=cup146(car,"EU",y);car.wcY={y,sa,eu,mund:mund146(car,y,sa,eu)};return car.wcY}
/* quanto da temporada já andou: 0 a 1 */
function prog146(S){const T=S.season;if(!T||!T.cal||!T.cal.length)return 1;return Math.min(1,T.step/T.cal.length)}
function seasonDone146(S){const T=S.season;return !T||T.step>=T.cal.length||!!(S.car.end)}
/* campeões vão pro histórico quando vira o ano (o da sua copa de verdade vale sobre o simulado) */
{const _cs=carSeason;carSeason=function(S){try{const car=S&&S.car;if(car&&!car.ol&&!car.wcY&&car.year>1&&!(car.wcH||[]).some(h=>h.y===car.year-1)){const y=car.year;car.year=y-1;try{wcY146(car)}finally{car.year=y}}
    if(car&&!car.ol&&car.wcY&&car.wcY.y<car.year){const w=car.wcY,Tk=S.season&&S.season.ko||{};let sa=w.sa.champ,eu=w.eu.champ,mu=w.mund.champ;
    const myCo=ctOf(car).co;if(Tk.cont&&Tk.cont.champ&&!Tk.cont.dummy){if(myCo==="SA")sa=Tk.cont.champ;else if(myCo==="EU")eu=Tk.cont.champ}if(Tk.mund&&Tk.mund.champ&&!Tk.mund.dummy)mu=Tk.mund.champ;
    let nt=null;try{const N=nat146(car,w.y);nt={t:N.t,champ:N.champ}}catch(e){}
    (car.wcH=car.wcH||[]).push({y:w.y,sa,eu,mu,nt});if(car.wcH.length>30)car.wcH.shift();car.wcY=null}}catch(e){logE(e)}const out=_cs.apply(this,arguments);try{if(S&&S.car&&!S.car.ol)wcY146(S.car)}catch(e){logE(e)}return out}}

/* ---------- tela ---------- */
const ctA146=c=>({"Estados Unidos":"EUA","Inglaterra":"Ing","Holanda":"Hol"})[c]||(c||"").slice(0,3);
const nmS146=n=>typeof nmShort==="function"?nmShort(n):n;
function prH146(T,p,show,me){const [a,b,ga,gb,pen,w]=p;const A=T[a].n,B=T[b].n;return `<div class="cpPr${A===me||B===me?" me":""}"><span class="h ${show?w===0?"w":"l":""}">${esc(nmS146(A))}</span><b class="x">${show?ga+" x "+gb+(pen?" (pên.)":""):"x"}</b><span class="${show?w===1?"w":"l":""}">${esc(nmS146(B))}</span></div>`}
const RN146=n=>n<=2?"Final":n<=4?"Semifinal":n<=8?"Quartas de final":n<=16?"Oitavas de final":"Fase de "+n;
function cupView146(S,C,name){const car=S.car,f=prog146(S),done=seasonDone146(S),me=car.me;
  const mdOn=done?6:Math.max(0,Math.min(6,Math.floor((f-0.05)/0.08)+1)),koOn=done?9:f>=0.88?4:f>=0.8?3:f>=0.72?2:f>=0.62?1:0;
  const nR=C.R.length;let h=`<div class="card"><h3 style="margin:0 0 4px">${esc(name)}</h3><p class="small muted" style="margin:0 0 8px">${C.T.length} clubes · ${[...new Set(C.T.map(t=>t.ct))].length} países</p>`;
  if(koOn>=nR)h+=`<div class="wcCh">🏆<span><b>${esc(C.champ)}</b><br><span class="small muted">campeão do ano ${C.y}</span></span></div>`;
  for(let i=Math.min(koOn,nR)-1;i>=0;i--){const R=C.R[i];h+=`<div class="cpSt">${RN146(R.n)}</div>`+R.p.map(p=>prH146(C.T,p,true,me)).join("")}
  if(koOn<nR&&mdOn>=6){const R=C.R[koOn];h+=`<div class="cpSt">${RN146(R.n)} · próxima fase</div>`+R.p.map(p=>prH146(C.T,p,false,me)).join("")}
  if(mdOn===0)h+=`<p class="small muted">A fase de grupos começa nas próximas semanas. Os grupos já estão sorteados:</p>`;
  const gH=C.groups.map((g,gi)=>{const rk=grpRk146(C.T,g,C.gm,mdOn);return `<div><h4>Grupo ${"ABCDEFGH"[gi]}</h4>${rk.map((x,k)=>`<div class="wcR${mdOn>=6&&k<2?" q":""}"><span>${esc(nmS146(C.T[x.i].n))} <i class="wcCt">${esc(ctA146(C.T[x.i].ct))}</i></span><b>${x.p}</b></div>`).join("")}</div>`}).join("");
  h+=koOn>0?`<details style="margin-top:10px"><summary class="small">Fase de grupos</summary><div class="wcG" style="margin-top:6px">${gH}</div></details>`:`<div class="cpSt">Fase de grupos${mdOn?` · rodada ${mdOn} de 6`:""}</div><div class="wcG">${gH}</div>`;
  return h+`</div>`}
function mundView146(S,W){const f=prog146(S),done=seasonDone146(S),M=W.mund;let h=`<div class="card"><h3 style="margin:0 0 4px">${esc(KN.mund[0])}</h3>`;
  if(!(done||f>=0.95))return h+`<p class="small muted" style="margin:0">Fecha o ano: os campeões e vices das duas Copas Elite. Os nomes saem quando elas terminarem.</p></div>`;
  h+=`<div class="wcCh">🌍<span><b>${esc(M.champ)}</b><br><span class="small muted">campeão do mundo no ano ${M.y}</span></span></div>`;
  for(let i=M.R.length-1;i>=0;i--)h+=`<div class="cpSt">${RN146(M.R[i].n)}</div>`+M.R[i].p.map(p=>prH146(M.T,p,true,S.car.me)).join("");return h+`</div>`}
function natView146(S){const car=S.car,y=car.year,N=nat146(car,y),done=seasonDone146(S)||!!(car.natEnd&&car.natEnd.y===y);
  let h=`<div class="card"><h3 style="margin:0 0 4px">${esc(N.t)}</h3><p class="small muted" style="margin:0 0 8px">ano ${y} · ${N.T.length} seleções${N.mine?" · a campanha do Brasil é a sua":""}</p>`;
  if(!done)return h+`<p class="small muted" style="margin:0 0 6px">Acontece no fim da temporada. Favoritos:</p>${N.T.slice().sort((a,b)=>b.r-a.r).slice(0,6).map((t,i)=>`<div class="wcR"><span>${i+1}. ${esc(t.n)}</span></div>`).join("")}</div>`;
  h+=`<div class="wcCh">🏆<span><b>${esc(N.champ)}</b><br><span class="small muted">campeão do ano ${y}</span></span></div>`;
  for(let i=N.R.length-1;i>=0;i--)h+=`<div class="cpSt">${RN146(N.R[i].n)}</div>`+N.R[i].p.map(p=>prH146(N.T,p,true,"Brasil")).join("");
  const nx=[1,2,3].map(d=>natName(y+d)+" (ano "+(y+d)+")");h+=`<p class="small muted" style="margin:10px 0 0">Próximos: ${esc(nx.join(" · "))}.</p>`;return h+`</div>`}
function histH146(car,kind){const H=(car.wcH||[]).slice().reverse();if(!H.length)return "";
  const rows=H.slice(0,12).map(x=>kind==="sel"?(x.nt?`<div class="kv"><b>Ano ${x.y}</b> ${esc(x.nt.t)}: ${esc(x.nt.champ)}</div>`:""):`<div class="kv"><b>Ano ${x.y}</b> <span class="small">Sul-Am.: ${esc(nmS146(x.sa))} · Europa: ${esc(nmS146(x.eu))} · Mundial: <b>${esc(nmS146(x.mu))}</b></span></div>`).join("");
  return rows?`<div class="card"><h3 style="margin:0 0 6px">Campeões dos anos anteriores</h3>${rows}</div>`:""}
let WS146="SA";
function mundoH146(S){const car=S.car,W=wcY146(car),myCo=ctOf(car).co,T=S.season,inC=T&&T.ko&&T.ko.cont&&!T.ko.cont.dummy&&typeof cpList143==="function"&&cpList143(S).includes("cont"),inM=T&&T.ko&&T.ko.mund&&!T.ko.mund.dummy&&typeof cpList143==="function"&&cpList143(S).includes("mund");
  const tabs=[["SA",coNm("SA")],["EU",coNm("EU")],["MU",KN.mund[0]]];
  let h=`<div class="exK">${tabs.map(([k,n])=>`<button class="chip" data-act="exWS" data-v="${k}" aria-pressed="${WS146===k}">${esc(n.replace("Copa Elite ",""))}</button>`).join("")}</div>`;
  if(WS146==="MU")h+=inM?`<p class="small muted">Você está no Mundial deste ano:</p>`+cpH143(S,"mund"):mundView146(S,W);
  else{const C=WS146==="SA"?W.sa:W.eu;h+=(inC&&myCo===WS146)?`<p class="small muted">Você está nessa copa este ano:</p>`+cpH143(S,"cont"):cupView146(S,C,coNm(WS146))}
  return h+histH146(car,"club")}
{const _hd=exHead;exHead=function(car){if(EX.w146)return `<div class="exK"><button class="chip" data-act="exMode" data-v="liga" aria-pressed="false">Ligas</button><button class="chip" data-act="exMode" data-v="copa" aria-pressed="false">Copas do ano</button><button class="chip" data-act="exW" data-v="mundo" aria-pressed="${EX.w146==="mundo"}">Mundo</button><button class="chip" data-act="exW" data-v="sel" aria-pressed="${EX.w146==="sel"}">Seleções</button></div>`;
  return _hd.apply(this,arguments).replace(/(<div class="exK">[\s\S]*?Copas do ano<\/button>)/,`$1<button class="chip" data-act="exW" data-v="mundo" aria-pressed="false">Mundo</button><button class="chip" data-act="exW" data-v="sel" aria-pressed="false">Seleções</button>`)}}
{const _sc=exScrH;exScrH=function(S){try{if(EX.w146&&S&&S.car&&!S.car.ol){const car=S.car;return exHead(car)+(EX.w146==="mundo"?mundoH146(S):natView146(S)+histH146(car,"sel"))}}catch(e){logE(e);EX.w146=null}return _sc.apply(this,arguments)}}
{const _c=clubAct;clubAct=function(a,v,b){if(a==="exW"){EX.w146=v;EX.cupOn=false;EX.club=null;EX.pid=null;render();try{window.scrollTo(0,0)}catch(e){}return true}
  if(a==="exWS"){WS146=v;render();return true}if(a==="exMode")EX.w146=null;return _c.apply(this,arguments)}}
