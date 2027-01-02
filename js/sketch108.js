/* sketch 108 (06/dez): seleções de verdade dentro da Carreira, sem amistoso.
   Ciclo de 4 anos: ano 1 Liga das Seleções (finais), ano 2 Copa Continental de Seleções, ano 3 Copa dos Campeões Continentais
   (só pra quem ganhou a Copa Continental), ano 4 Taça Mundial das Nações (só pra quem passou nas Classificatórias).
   6 datas de seleção por ano, 2 jogos cada: Classificatórias nos anos 1 a 3 e Liga das Seleções. Os clubes param nessas semanas.
   Os jogadores convocados do seu clube voltam mais cansados e podem voltar machucados. */
const FIFAF=[0.12,0.26,0.4,0.56,0.72,0.88];
const natStr=S=>{try{const L=natPick(S).filter(x=>x.st).map(x=>x.p.ovr);return L.length?L.reduce((a,b)=>a+b,0)/L.length:80}catch(e){return 80}};
const qualOf=car=>{const c=(car.year||1)-(((car.year||1)%4)+4)%4;car.natQ=car.natQ&&car.natQ.c===c?car.natQ:{c,j:0,pts:0,gf:0,ga:0};return car.natQ};
/* entra no torneio do fim do ano? */
function natIn(car){const k=natKind(car.year||1);if(k==="cc"){const h=((car.nat&&car.nat.hist)||[]).find(x=>x.y===(car.year||1)-1);if(h)return !!h.won;return Math.random()<0.4}
  if(k==="wm"){const q=car.natQ;if(q&&q.c===(car.year||1)-4&&q.j>=6)return q.pts/q.j>=1.55;return true}return true}
/* uma data de seleção: 2 jogos simulados */
function fifaDate(S,ev,quiet){const car=S.car,y=car.year||1,k=natKind(y),qual=k!=="wm"&&ev.n<3,comp=qual?"Classificatórias":"Liga das Seleções",me=natStr(S),out=[];
  const pool=(qual?NATC:NATW).filter(x=>x[0]!=="Brasil");
  for(let g=0;g<2;g++){const o=pick(pool),or=me+o[2]-1.5+R(-2,2),ga=pois(GL*1.3*Math.exp((me-or)/12)),gb=pois(GL*1.3*Math.exp((or-me)/12)),w=ga>gb?3:ga===gb?1:0;
    out.push({o:o[0],gf:ga,ga:gb});if(qual){const q=qualOf(car);q.j++;q.pts+=w;q.gf+=ga;q.ga+=gb}else{car.natLS=car.natLS&&car.natLS.y===y?car.natLS:{y,j:0,pts:0};car.natLS.j++;car.natLS.pts+=w}}
  /* convocados do seu clube */
  let called=[];try{called=natPick(S).filter(x=>x.mine).map(x=>x.p)}catch(e){}
  const hurt=[];called.forEach(p=>{p.sta=Math.max(40,(p.sta||100)-12);p.dg=Math.min(100,(p.dg||0)+10);if(Math.random()<0.05&&!(p.unav>0)){p.unav=R(1,3);p.why="lesão na seleção";hurt.push(p.name)}});
  /* o clube ganha uma taxa por convocado */
  const fee=called.length?called.length*0.02*(car.cota||cotaOf(car))/10:0;if(fee){car.cash+=fee;car.fin=car.fin||{};car.fin.nat=(car.fin.nat||0)+fee}
  const coach=!!(car.nat&&car.nat.on);
  if(quiet){(car.fifaLog=car.fifaLog||[]).push({y,comp,res:out});if(car.fifaLog.length>24)car.fifaLog.shift();return}
  car.fifaN={st:S.season.step,y,comp,coach,res:out,called:called.map(p=>p.name),hurt,fee,q:qual?Object.assign({},qualOf(car)):null};
  (car.fifaLog=car.fifaLog||[]).push({y,comp,res:out});if(car.fifaLog.length>24)car.fifaLog.shift();
  if(S.season)S.season.last=(S.season.last||[]).concat([`Data de seleção (${comp}): `+out.map(r=>`Brasil ${r.gf} x ${r.ga} ${r.o}`).join(", ")+"."])}
const fdCoach=car=>!!(car&&car.nat&&car.nat.on);
{const _se=seasonEvent;seasonEvent=function(T,S){let g=0;while(g++<20){const e=T.cal[T.step];if(e&&e.type==="fifa"&&S&&S.car){if(fdCoach(S.car))return e;try{fifaDate(S,e,true)}catch(x){logE(x)}T.step++;continue}const r=_se.apply(this,arguments);const e2=T.cal[T.step];if(e2&&e2.type==="fifa"&&S&&S.car)continue;return r}return _se.apply(this,arguments)}}
/* técnico da seleção: a data de seleção é jogada (2 jogos, vale empate) */
function fdBuild(S,ev){const car=S.car,y=car.year||1,k=natKind(y),qual=k!=="wm"&&ev.n<3,N=natBuild(S),xi=N.nat.xi,pool=shuf((qual?NATC:NATW).filter(x=>x[0]!=="Brasil")).slice(0,2);
  N.nat={t:qual?"Classificatórias":"Liga das Seleções",wc:"fd",k:"fd",fd:{st:S.season.step,qual,y},y,stage:0,xi,log:[],opps:pool.map(c=>({n:c[0],pl:c[1],r:clamp(rd(xi+c[2]-1.5+[0,0.5,1.5][car.dif||0]),60,97)}))};return N}
function fdStart(){const car=S.car,ev=S.season.cal[S.season.step];if(!ev||ev.type!=="fifa")return;car.natRun=fdBuild(S,ev);car.phase="nat";CS=S;S=car.natRun;M=null;save();go("nat")}
function fdEnd(N){const car=S.car,nt=N.nat,y=nt.fd.y,res=nt.log.map(g=>({o:g.o,gf:g.gf,ga:g.ga}));
  res.forEach(r=>{const w=r.gf>r.ga?3:r.gf===r.ga?1:0;if(nt.fd.qual){const q=qualOf(car);q.j++;q.pts+=w;q.gf+=r.gf;q.ga+=r.ga}else{car.natLS=car.natLS&&car.natLS.y===y?car.natLS:{y,j:0,pts:0};car.natLS.j++;car.natLS.pts+=w}});
  const by={};natPool(S).forEach(x=>{by[x.p.id]=x.p});const called=[];squad(N).forEach(q=>{const p=by[q.id];if(!p||!q.tc)return;p.nc=(p.nc||0)+q.tc;p.ng=(p.ng||0)+(q.tg||0);if(q.mine){called.push(p.name);p.sta=Math.max(40,(p.sta||100)-12);p.dg=Math.min(100,(p.dg||0)+12)}});
  const fee=called.length?called.length*0.02*(car.cota||cotaOf(car))/10:0;if(fee){car.cash+=fee;car.fin=car.fin||{};car.fin.nat=(car.fin.nat||0)+fee}
  car.fifaN={st:S.season.step,y,comp:nt.t,coach:true,res,called,hurt:[],fee,q:nt.fd.qual?Object.assign({},qualOf(car)):null};
  (car.fifaLog=car.fifaLog||[]).push({y,comp:nt.t,res});if(car.fifaLog.length>24)car.fifaLog.shift();
  if(S.season.cal[S.season.step]&&S.season.cal[S.season.step].type==="fifa")S.season.step++}
{const _ng=natGo;natGo=function(){const r=_ng.apply(this,arguments);try{if(S&&S.nat&&S.nat.fd&&M){M.league=true;M.label=S.nat.t+", jogo "+(S.nat.stage+1)+" de 2"}}catch(e){}return r}}
{const _nc=natCont;natCont=function(){if(!(S&&S.nat&&S.nat.fd))return _nc.apply(this,arguments);natTally(S,M);afterMatch(S);const nt=S.nat;
  if(nt.stage<nt.opps.length-1){nt.stage++;M=null;save();go("nat");return}
  const N=S;S=CS;CS=null;M=null;delete S.car.natRun;S.car.phase="season";try{fdEnd(N)}catch(e){logE(e)}save();go("hub")}}
{const _rt=resTxt;resTxt=function(){if(S&&S.mode==="nat"&&S.nat&&S.nat.fd&&M)return M.win===true?"Vitória":M.win===false?"Derrota":"Empate";return _rt.apply(this,arguments)}}
/* coloca as 6 datas no calendário */
{const _cc=carCal;carCal=function(S){const r=_cc.apply(this,arguments);try{const car=S.car,T=S.season;if(car.ol)return r;const lg=T.cal.filter(e=>e.type==="liga"),n=lg.length;
  FIFAF.forEach((f,k)=>{const at=lg[Math.min(n-1,Math.round(f*n))];const i=T.cal.indexOf(at);T.cal.splice(i+1,0,{type:"fifa",n:k,stage:0})});T.ko=T.ko||{};T.ko.fifa={alive:true,dummy:1,br:[{n:car.me,r:0,pl:"CR"},{n:"Seleção Brasileira",r:80,pl:"CR"}]};calDates(S)}catch(e){logE(e)}return r}}
{const _cd=calDates;calDates=function(S){_cd.apply(this,arguments);try{S.season.cal.forEach((e,i,A)=>{if(e.type!=="fifa")return;const prev=A.slice(0,i).reverse().find(x=>x.type==="liga");if(prev)e.t=addD(new Date(prev.t),4).getTime()})}catch(e){}}}
KN.fifa=["Data de seleção",["2 jogos"],[0]];
Object.assign(CALC,{fifa:["#9FD7B6","Seleção"]});
/* card no Início depois de uma data de seleção */
function fifaCardH(S){const car=S.car,f=car.fifaN;if(!f||f.y!==car.year||S.season.step-f.st>1)return "";
  return `<div class="card fifaC"><small>Data de seleção · ${esc(f.comp)}</small>${f.res.map(r=>`<div class="kv"><b>Brasil ${r.gf} x ${r.ga} ${esc(r.o)}</b></div>`).join("")}
   ${f.q?`<p class="small muted" style="margin:6px 0 0">Classificatórias: ${f.q.pts} pontos em ${f.q.j} jogos. Passa quem fizer pelo menos 1,55 ponto por jogo no ciclo.</p>`:""}
   ${f.called.length?`<p class="small" style="margin:6px 0 0">Do seu clube: ${f.called.map(esc).join(", ")}${f.fee?". O clube recebeu "+money(f.fee)+" pelas convocações":""}${f.hurt.length?". Voltaram machucados: "+f.hurt.map(esc).join(", "):""}.</p>`:`<p class="small muted" style="margin:6px 0 0">Ninguém do seu clube foi convocado.</p>`}</div>`}
function fdPendH(S){const ev=S.season.cal[S.season.step];if(!ev||ev.type!=="fifa"||!fdCoach(S.car))return "";const k=natKind(S.car.year||1),qual=k!=="wm"&&ev.n<3,q=qualOf(S.car);
  return `<div class="card main fifaC"><small>Data de seleção · ${evDate(ev)}</small><b style="display:block;font-size:1.15rem">${qual?"Classificatórias":"Liga das Seleções"}: 2 jogos</b><p class="small" style="margin:6px 0 0">Você é o técnico da Seleção. Convoque e jogue. O seu clube não joga nesta semana.${qual?" Classificatórias até agora: "+q.pts+" pontos em "+q.j+" jogos.":""}</p></div>`}
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(S&&S.car&&S.season){const p=fdPendH(S);if(p){if(htab==="jogo"){const i=h.indexOf('<section class="nvSec"');h=i>=0?h.slice(0,i)+p+h.slice(i):p+h}{const m=h.indexOf('<div class="mup"');if(m>=0){let k=m,d=0;const re=/<\/?div\b/g;re.lastIndex=m;let x;while((x=re.exec(h))){if(x[0]==="<div")d++;else{d--;if(!d){k=h.indexOf(">",x.index)+1;break}}}h=h.slice(0,m)+h.slice(k)}}h=h.replace(/<div class="dock">[\s\S]*?<\/div>(?=[\s\S]*<nav class="nvNav")/,'<div class="dock"><button class="btn" data-act="fdGo">Convocar e jogar a data de seleção</button></div>')}}}catch(e){logE(e)}return h}}
{const _c=clubAct;clubAct=function(a,v,b){if(a==="fdGo"&&S&&S.car){fdStart();return true}return _c.apply(this,arguments)}}
{const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(S&&S.car&&S.season&&htab==="jogo"){const c=fifaCardH(S);if(c){const i=h.indexOf('<section class="nvSec"');h=i>=0?h.slice(0,i)+c+h.slice(i):h+c}}}catch(e){logE(e)}return h}}
/* finanças: taxa de convocação entra como receita */
FINI.push(["nat","Convocações da seleção"]);
