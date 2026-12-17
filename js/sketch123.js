/* sketch 123: o mundo jogado de verdade, e a artilharia das copas.
   1. Todas as ligas do mundo (todos os países e divisões) jogam rodada a rodada junto com a sua, em turno e returno,
      com placar de verdade. A tabela, o campeão e quem sobe e cai saem desses jogos.
      Nas ligas em que os clubes têm elenco montado, cada jogo dá gols, assistências e nota pros jogadores.
      Custo: uma rodada do mundo inteiro leva poucos milissegundos; o save guarda só a tabela e os números do ano.
   2. Copas: cada jogo de Copa Nacional, Elite, Prata, Mundial e Supermundial conta gols e assistências por competição.
      O seu jogo conta lance a lance; os jogos das outras chaves ganham placar e autores pela força dos elencos. */

/* ---------- 1. o mundo jogado ---------- */
function wsOf(car){if(!car.wsim||car.wsim.y!==car.year)car.wsim={y:car.year,L:{}};return car.wsim}
function wsPois(l){let L=Math.exp(-l),k=0,p=1;do{k++;p*=Math.random()}while(p>L&&k<9);return k-1}
function wsPair(N,i){const n=N%2?N+1:N,half=n-1,rr=i%half,idx=[...Array(n).keys()],rot=[idx[0]].concat(idx.slice(1).map((_,j)=>1+((j+rr)%(n-1)))),out=[];
  for(let j=0;j<n/2;j++){let a=rot[j],b=rot[n-1-j];if(a>=N||b>=N)continue;if((rr+j)%2)[a,b]=[b,a];if(i>=half)[a,b]=[b,a];out.push([a,b])}return out}
function wsPick(ps,W){const w=ps.map(p=>(W[p.pos[0]]||1)*Math.pow(p.ovr/80,3)),t=w.reduce((a,b)=>a+b,0);let v=Math.random()*t;for(let i=0;i<ps.length;i++){v-=w[i];if(v<=0)return ps[i]}return ps[ps.length-1]}
function wsCredit(car,c,gf,ga,cb){const sq=c&&c.sq;if(!sqOk(sq))return;const y=car.year,xi=sq.slots.filter(Boolean),bn=(sq.bench||[]).filter(Boolean),on=cb?xi.concat(bn.filter(()=>Math.random()<0.3)):xi,G={},A={};
  for(let i=0;i<gf;i++){const s=wsPick(on,EXGW);G[s.id]=(G[s.id]||0)+1;if(Math.random()<0.72){const o=on.filter(p=>p!==s);if(o.length){const a=wsPick(o,EXAW);A[a.id]=(A[a.id]||0)+1}}}
  const res=gf>ga?0.45:gf<ga?-0.4:0,av=xi.reduce((a,p)=>a+p.ovr,0)/Math.max(1,xi.length);
  on.forEach(p=>{const g=G[p.id]||0,a=A[p.id]||0,n=6.3+res+0.9*g+0.5*a+(p.ovr-av)/25+(p.pos[0]==="GOL"||p.pos[0]==="ZAG"?(ga===0?0.5:-0.15*ga):0)+(Math.random()-0.5)*0.8;
    if(cb)cb(p,g,a,n);else{const ws=wsOf(car),P=ws.P=ws.P||{},e=P[p.id]=P[p.id]||[0,0,0,0];e[0]++;e[1]+=g;e[2]+=a;e[3]+=Math.round(clamp(n,3,10)*10)}})}
function wsRound(car,k,d,D,R0){const ws=wsOf(car),key=k+":"+d,N=D.length;let L=ws.L[key];if(!L)L=ws.L[key]={r:0,t:{}};const i=L.r;
  wsPair(N,i).forEach(([a,b])=>{const A=D[a],B=D[b];if(!A||!B)return;const ha=Math.exp((A.r-B.r)/9),ga=wsPois(1.3*ha+0.12),gb=wsPois(1.05/ha);
    [[A,ga,gb],[B,gb,ga]].forEach(([c,f,s])=>{const t=L.t[c.n]=L.t[c.n]||[0,0,0,0,0];t[f>s?0:f===s?1:2]++;t[3]+=f;t[4]+=s});
    if(d===0)try{wsCredit(car,A,ga,gb);wsCredit(car,B,gb,ga)}catch(e){}});L.r++}
function wsTick(S){const car=S.car,T=S.season;if(!car||car.ol||!T)return;const me=car.pais||"BR",{f}=exFrac(),ws=wsOf(car);
  bibWorlds(car).forEach(([k,W])=>W.forEach((D,d)=>{if(k===me&&d===car.div)return;const N=D.length,nr=(N%2?N:N-1)*2,tgt=Math.min(nr,Math.round(nr*f));let L=ws.L[k+":"+d],g=0;
    while((L?L.r:0)<tgt&&g++<nr){wsRound(car,k,d,D);L=ws.L[k+":"+d]}}))}
function wsRows(car,k,d){const ws=car.wsim;if(!ws||ws.y!==car.year)return null;const L=ws.L[k+":"+d];if(!L||!L.r)return null;const D=exW(car,k)[d]||[];
  return D.map(c=>{const t=L.t[c.n]||[0,0,0,0,0];return {n:c.n,c,pts:3*t[0]+t[1],w:t[0],d:t[1],l:t[2],gf:t[3],ga:t[4],me:c.n===car.me}}).sort((a,b)=>b.pts-a.pts||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf)}
{const _cr=carRound;carRound=function(S,T,M,ev){const r=_cr.apply(this,arguments);try{if(ev&&ev.type==="liga")wsTick(S)}catch(e){logE(e)}return r}}
/* fim do ano: a ordem de cada liga é a da tabela jogada (vale pro campeão, acesso e rebaixamento) */
{const _go=grpOrd;grpOrd=function(car,k,d,L){const o=_go.apply(this,arguments);if(o)return o;try{if(car&&!car.ol){const rows=wsRows(car,k,d);if(rows&&rows.length===L.length){const m=new Map(L.map(c=>[c.n,c]));const out=rows.map(r=>m.get(r.n)).filter(Boolean);if(out.length===L.length)return out}}}catch(e){logE(e)}return null}}
/* o Explorar passa a ler o mundo jogado */
{const _et=exTable;exTable=function(car,k,d){if(!exReal(car,k,d)){const rows=wsRows(car,k,d);if(rows)return rows}return _et.apply(this,arguments)}}
{const _ep=exPlayers;exPlayers=function(car,k,d){if(d===0&&!exReal(car,k,d)&&wsRows(car,k,d)){const D=exW(car,k)[d]||[],y=car.year;if(D.some(c=>sqOk(c.sq))){const out=[];
    D.forEach(c=>{if(!sqOk(c.sq))return;const P=(car.wsim&&car.wsim.P)||{};c.sq.slots.concat(c.sq.bench||[]).filter(Boolean).forEach(p=>{const s=P[p.id];out.push({p,c:c.n,j:s?s[0]:0,g:s?s[1]:0,a:s?s[2]:0,nt:s&&s[0]?s[3]/10/s[0]:null,me:false})})});return out}}
  return _ep.apply(this,arguments)}}

/* ---------- 2. artilharia das copas ---------- */
function cupOf(car,t){if(!car.cupS||car.cupS.y!==car.year)car.cupS={y:car.year};const C=car.cupS;C[t]=C[t]||{};return C[t]}
function cupAdd(car,t,p,club,g,a,n){if(!p||!p.id)return;const C=cupOf(car,t),x=C[p.id]=C[p.id]||{n:p.short||p.name,pos:p.pos[0],c:club,j:0,g:0,a:0,s:0};x.j++;x.g+=g||0;x.a+=a||0;x.s=Math.round((x.s+(n||6))*10)/10;x.c=club}
function cupNm(t){try{if(KN[t]&&KN[t][0])return KN[t][0]}catch(e){}return {nac:"Copa Nacional",cont:"Copa Elite",pra:"Copa Prata",mund:"Mundial de Clubes",smund:"Supermundial"}[t]||t}
function cupClub(car,n){const x=bibClub(car,n);if(x)return x.c;try{for(const k of getSA(car))for(const c of k.clubs)if(c.n===n)return c}catch(e){}return null}
function cupSim(car,t,an,bn,ga,gb){[[an,ga,gb],[bn,gb,ga]].forEach(([n,f,s])=>{if(n===car.me)return;const c=cupClub(car,n);if(!c)return;if(!sqOk(c.sq))return;
  wsCredit(car,c,f,s,(p,g,a,nt)=>cupAdd(car,t,p,n,g,a,nt))})}
/* o seu jogo de copa: conta o que aconteceu em campo, dos dois lados; os outros jogos da mesma fase ganham placar e autores */
{const _sa=seasonApply;seasonApply=function(T,S,M){const ev=T&&T.cal&&T.cal[T.step];let snap=null;
  try{if(S&&S.car&&ev&&ev.type!=="liga"&&T.ko&&T.ko[ev.type]){const K=T.ko[ev.type];snap={br:(K.br||[]).slice(),tb:K.grp&&K.grp.tb?JSON.parse(JSON.stringify(K.grp.tb)):null}}}catch(e){}
  const r=_sa.apply(this,arguments);
  try{const car=S&&S.car;if(snap&&car&&!car.ol&&M){const t=ev.type,res=M.gf>M.ga?0.45:M.gf<M.ga?-0.4:0;
      S.slots.map(z=>z.p).concat(S.bench).forEach(p=>{if(p&&p.ms&&p.nota!=null)cupAdd(car,t,p,car.me,p.ms.g||0,p.ms.a||0,p.nota)});
      if(M.opp&&M.opp.slots)M.opp.slots.map(z=>z.p).forEach(p=>{if(p)cupAdd(car,t,p,M.opp.name,(p.ms&&p.ms.g)||0,(p.ms&&p.ms.a)||0,p.nota!=null?p.nota:6.3-res)});
      const K=T.ko&&T.ko[t];if(K){
        if(snap.tb&&K.grp&&K.grp.tb){Object.keys(K.grp.tb).forEach(n=>{if(n===car.me||(M.opp&&n===M.opp.name))return;const a=snap.tb[n],b=K.grp.tb[n];if(!a||!b)return;const gf=b.gf-a.gf,ga=b.ga-a.ga;if(gf||ga)cupSim(car,t,n,"",gf,ga)})}
        else if(snap.br.length>1&&K.br){const won=new Set((K.br||[]).map(e=>e.n));for(let i=0;i<snap.br.length;i+=2){const a=snap.br[i],b=snap.br[i+1];if(!a||!b||a.n===car.me||b.n===car.me)continue;
          const aw=won.has(a.n),w=R(1,3),l=R(0,w-1);cupSim(car,t,a.n,b.n,aw?w:l,aw?l:w)}}}}}catch(e){logE(e)}return r}}
function cupH(car){const C=car.cupS&&car.cupS.y===car.year?car.cupS:null,ts=C?Object.keys(C).filter(t=>t!=="y"):[];
  if(!ts.length)return `<div class="card exC"><h3>Copas</h3><p class="small muted" style="margin:0">A artilharia de cada copa aparece aqui depois do primeiro jogo dela.</p></div>`;
  const t=ts.includes(EX.cup)?EX.cup:ts[0],L=Object.entries(C[t]).map(([id,x])=>Object.assign({id:+id},x));
  const key=EX.t==="ass"?(x=>x.a*100+x.g):EX.t==="nota"?(x=>x.j>=2?x.s/x.j:-1):(x=>x.g*100+x.a),R2=L.filter(x=>key(x)>0).sort((a,b)=>key(b)-key(a)).slice(0,20);
  const v=x=>EX.t==="ass"?x.a:EX.t==="nota"?nf(x.s/x.j):x.g,lb=EX.t==="ass"?"assist.":EX.t==="nota"?"nota":"gols";
  return `<div class="card exC"><div class="exK">${ts.map(x=>`<button class="chip" data-act="exCup" data-v="${x}" aria-pressed="${x===t}">${esc(cupNm(x))}</button>`).join("")}</div>
   <div class="tabs sm">${[["art","Artilheiros"],["ass","Assistências"],["nota","Notas"]].map(([x,tt])=>`<button data-act="exT" data-v="${x}" aria-selected="${(EX.t==="tab"?"art":EX.t)===x}">${tt}</button>`).join("")}</div>
   ${R2.length?R2.map((x,i)=>`<div class="exP${x.c===car.me?" me":""}"><b>${i+1}</b><span><b>${esc(x.n)}</b><small>${esc(x.pos)} · ${esc(x.c)}</small></span><span class="exN">${x.j} j · ${x.g} g · ${x.a} a</span><i>${v(x)}<small>${lb}</small></i></div>`).join(""):`<p class="small muted">Ninguém marcou ainda.</p>`}</div>`}
{const _hd=exHead;exHead=function(car){return `<div class="exK"><button class="chip" data-act="exMode" data-v="liga" aria-pressed="${!EX.cupOn}">Ligas</button><button class="chip" data-act="exMode" data-v="copa" aria-pressed="${!!EX.cupOn}">Copas do ano</button></div>`+(EX.cupOn?"":_hd.apply(this,arguments))}}
{const _sc=exScrH;exScrH=function(S){if(EX.cupOn){const car=S.car;return exHead(car)+cupH(car)}return _sc.apply(this,arguments)}}
{const _c=clubAct;clubAct=function(a,v,b){
  if(a==="exMode"){EX.cupOn=v==="copa";if(EX.cupOn&&EX.t==="tab")EX.t="art";EX.club=null;EX.pid=null;render();return true}
  if(a==="exCup"){EX.cup=v;render();return true}
  return _c.apply(this,arguments)}}
