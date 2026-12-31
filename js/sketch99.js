/* sketch 99 (30/nov): o caixa conta a história (pedido do Marcel).
   O que acontece no campo mexe nas rendas, sempre de 5% a 20% por fonte, pra ser tempero e não dificuldade:
   artilheiro ou craque da liga no elenco puxa TV e camisa; briga no topo e sequência de vitórias enchem estádio e sócios;
   sequência ruim esvazia; contratação famosa dá pico de loja; premiado do ano passado valoriza o patrocínio.
   Extrato da rodada por fonte, com setinha contra a média e o motivo; resumo do ano na tela de fim de temporada. */
const FXK=[["tv","TV"],["sp","Patrocínio"],["bi","Bilheteria"],["so","Sócios"],["mk","Loja e marketing"]];
function fxLeague(S){const car=S.car,T=S.season,y=car.year,L=[];if(!T)return L;
  T.tab.forEach(r=>{const me=r.me||r.name===car.me,ps=me?squad(S):r.team&&r.team.roster?r.team.roster.slots.concat(r.team.roster.bench).filter(Boolean):[];ps.forEach(p=>L.push({p,me}))});return L}
/* gatilhos da rodada: {k:[[pct,motivo],...]} */
function fxWhy(S,T,M,ev){const car=S.car,y=car.year,out={tv:[],sp:[],bi:[],so:[],mk:[]},add=(k,v,t)=>out[k].push([v,t]);
  const L=fxLeague(S),mine=squad(S);
  if(L.length){const art=L.slice().sort((a,b)=>(b.p.sg||0)-(a.p.sg||0))[0];if(art&&art.me&&(art.p.sg||0)>=3){add("tv",0.10,art.p.name+" é o artilheiro da liga");add("mk",0.08,"camisa do artilheiro "+art.p.name)}
    const ok=L.filter(x=>x.p.ss&&x.p.ss.y===y&&x.p.ss.j>=4),mvp=ok.sort((a,b)=>b.p.ss.n/b.p.ss.j-a.p.ss.n/a.p.ss.j)[0];if(mvp&&mvp.me&&(!art||mvp.p!==art.p))add("tv",0.06,mvp.p.name+" tem a melhor nota da liga")}
  const pos=standing(T).findIndex(c=>c.me)+1,nt=T.tab.length;
  if(pos&&pos<=3){add("tv",0.06,"seu jogo é dos mais vistos: "+pos+"º na tabela");if(isHome(S,ev))add("bi",0.12,"time brigando lá em cima");add("so",0.05,"torcida animada com a campanha")}
  else if(pos&&pos>nt-4){add("tv",-0.05,"lá embaixo na tabela, o jogo passa menos");if(isHome(S,ev))add("bi",-0.08,"time na zona de baixo")}
  const s=car.fxS||0;
  if(s>=3){if(isHome(S,ev))add("bi",0.08,pl(s,"vitória seguida","vitórias seguidas"));add("so",0.06,pl(s,"vitória seguida","vitórias seguidas"));add("mk",0.05,"fase boa vende mais")}
  else if(s<=-3){if(isHome(S,ev))add("bi",-0.12,pl(-s,"derrota seguida","derrotas seguidas"));add("so",-0.08,"torcida cansada de perder")}
  const pk=car.fxPico;if(pk&&pk.y===y&&(car.played||0)-pk.r<4)add("mk",0.15,"camisa de "+pk.n+", reforço famoso");
  const aw=mine.filter(p=>p.awdY&&p.awdY===y-1).length;if(aw)add("sp",Math.min(0.1,0.05*aw),pl(aw,"premiado","premiados")+" do ano passado no elenco");
  const ca=mine.filter(p=>p.awdY&&p.awdY===y-1)[0];if(ca)add("mk",0.06,"camisa de "+ca.name+", premiado do ano passado");
  Object.keys(out).forEach(k=>{let t=out[k].reduce((a,x)=>a+x[0],0);const lim=t>0?0.2:-0.2;if(Math.abs(t)>0.2){const f=lim/t;out[k]=out[k].map(x=>[x[0]*f,x[1]])}});
  return out}
{const _cr=carRound;carRound=function(S,T,M,ev){const car=S.car;let W=null;try{W=fxWhy(S,T,M,ev)}catch(e){logE(e)}
  const r=_cr.apply(this,arguments);
  try{const L=car.lastFin;if(L&&W){let add=0;const why={};car.fxB=car.fxB&&car.fxB.y===car.year?car.fxB:{y:car.year};
      FXK.forEach(([k])=>{const base=L[k]||0,pc=W[k].reduce((a,x)=>a+x[0],0);if(!base||!pc){why[k]=[];return}const ex=base*pc;L[k]+=ex;add+=ex;if(car.fin)car.fin[k]=(car.fin[k]||0)+ex;why[k]=W[k];
        W[k].forEach(x=>{const lab=x[1].replace(/^.*?(artilheiro|melhor nota|brigando|mais vistos|vitórias? seguidas?|derrotas? seguidas?|reforço famoso|premiad[oa]s?).*$/,"$1");const key=k+"|"+lab;car.fxB[key]=(car.fxB[key]||0)+base*x[0]})});
      car.cash+=add;car.lastWhy=why;
      const A=car.fxA=car.fxA&&car.fxA.y===car.year?car.fxA:{y:car.year,n:0};A.n++;FXK.concat([["o"]]).forEach(([k])=>{A[k]=(A[k]||0)+(L[k]||0)})}}catch(e){logE(e)}
  try{if(M&&ev&&ev.type==="liga"){const s=car.fxS||0;car.fxS=M.win===true?Math.max(0,s)+1:M.win===false?Math.min(0,s)-1:0}}catch(e){}
  return r}}
/* reforço famoso: pico de loja nas 3 rodadas seguintes */
{const _cb=carBuy;carBuy=function(S,src,id){const it=mkList(S,src).find(x=>x.p.id===id),p=it&&it.p;const r=_cb.apply(this,arguments);
  try{if(!r&&p&&S.car&&typeof fameOf==="function"&&fameOf(p)>=4)S.car.fxPico={y:S.car.year,r:S.car.played||0,n:p.name}}catch(e){logE(e)}return r}}
/* extrato da rodada: substitui o card antigo do caixa */
function fxCard(car){const L=car.lastFin;if(!L)return "";const A=car.fxA&&car.fxA.y===car.year&&car.fxA.n>1?car.fxA:null,W=car.lastWhy||{};
  let tin=0;const rows=FXK.map(([k,n])=>{const v=L[k]||0;tin+=v;if(!v&&k==="bi")return `<div class="fxR"><span>${n}</span><b class="muted">jogo fora</b></div>`;if(!v)return "";
    const avg=A?A[k]/A.n:null,ar=avg&&v>avg*1.04?`<i class="up">▲</i>`:avg&&v<avg*0.96?`<i class="dn">▼</i>`:"",w=(W[k]||[]).filter(x=>Math.abs(x[0])>=0.04);
    return `<div class="fxR"><span>${n}${w.length?`<small class="${w[0][0]>0?"up":"dn"}">${w.map(x=>(x[0]>0?"+":"−")+Math.round(Math.abs(x[0])*100)+"%: "+esc(x[1])).join(", ")}</small>`:""}</span><b>${money(v)} ${ar}</b></div>`}).join("");
  const o=L.o||0,sal=tin-o;
  return `<div class="card fxC"><h3>Caixa da última rodada</h3>${rows}<div class="fxR fxO"><span>Salários</span><b>−${money(o)}</b></div>
   <div class="fxR fxT"><span>Saldo da rodada</span><b class="${sal<0?"neg":""}">${sal<0?"−":"+"}${money(Math.abs(sal))}</b></div>
   <p class="muted small" style="margin:6px 0 0">▲▼ contra a média do ano. Caixa agora: ${car.cash<0?"−":""}${money(Math.abs(car.cash))}.</p></div>`}
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(S&&S.car&&htab==="jogo"&&S.car.lastFin){const i=h.indexOf('<div class="card"><h3>Caixa da última rodada</h3>');if(i>=0){const j=h.indexOf('</div></div>',i)+12;h=h.slice(0,i)+fxCard(S.car)+h.slice(j)}}}catch(e){logE(e)}return h}}
/* resumo do ano no fim da temporada */
{const _ce=carEnd;carEnd=function(S){const car=S&&S.car,f=car&&Object.assign({},car.fin||{}),B=car&&car.fxB&&car.fxB.y===car.year?Object.assign({},car.fxB):null;const r=_ce.apply(this,arguments);
  try{if(car&&car.end){f.lg=car.end.prize||0;car.end.fx={f,b:B};car.fxHist={y:car.year,f}}}catch(e){logE(e)}return r}}
{const _vf=V.cfim;V.cfim=function(){const h=_vf.apply(this,arguments),e=S&&S.car&&S.car.end;if(!e||!e.fx||!e.fx.f)return h;const f=e.fx.f;
  const K=[["tv","TV","#3a6ea5"],["sp","Patrocínio","#2e8b57"],["bi","Bilheteria","#2EE6C4"],["so","Sócios","#c05a2c"],["mk","Loja","#8a5ab5"],["cp","Prêmios de copa","#6d7a3a"],["lg","Prêmio da liga","#c9a13a"]];
  const tot=K.reduce((a,[k])=>a+Math.max(0,f[k]||0),0);if(!tot)return h;
  const bar=`<div class="fxBar">${K.filter(([k])=>(f[k]||0)>0).map(([k,n,c])=>`<i style="width:${(f[k]/tot*100).toFixed(1)}%;background:${c}" title="${n}"></i>`).join("")}</div>
   <div class="fxLg">${K.filter(([k])=>(f[k]||0)>0).map(([k,n,c])=>`<span><i style="background:${c}"></i>${n} ${money(f[k])}</span>`).join("")}</div>`;
  const B=e.fx.b,best=B?Object.keys(B).filter(k=>k!=="y").sort((a,b)=>B[b]-B[a])[0]:null;
  const NM={artilheiro:"ter o artilheiro da liga","melhor nota":"ter o craque da liga na nota",brigando:"brigar lá em cima","mais vistos":"brigar lá em cima","reforço famoso":"o reforço famoso"};
  const lab=best&&B[best]>0?best.split("|")[1]:null,bt=lab?(NM[lab]||(/vitória/.test(lab)?"as sequências de vitórias":/premiad/.test(lab)?"os premiados no elenco":lab)):null;
  const card=`<div class="card fxY"><h3>De onde veio o dinheiro</h3>${bar}${bt?`<p class="small" style="margin:8px 0 0"><b>O que mais rendeu:</b> ${esc(bt)}, ${money(B[best])} a mais no ano.</p>`:""}</div>`;
  const k=h.indexOf('<div class="card prC');return k>=0?h.slice(0,k)+card+h.slice(k):h+card}}
