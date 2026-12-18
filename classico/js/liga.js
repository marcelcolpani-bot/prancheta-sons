/* sketch 70: Carreira online e liga de amigos (sem tela; telas no js/ui-liga.js).
   Seu clube online tem elenco e caixa próprios, separados da Carreira offline. A liga tem 8 clubes: você, os amigos e,
   nas vagas que faltam, bots. Cada temporada online é curta (7 rodadas, turno único); a tabela zera e o elenco fica.
   Modo local: tudo no aparelho, amigos = bots. Modo servidor: o documento da liga mora no Firebase (net "ligaGet"/"ligaPut"),
   cada dono joga o jogo em que é mandante e o servidor simula o que passar do prazo. */

const OLK="prancheta-online",OLN=8,OLMIN=16,OLMAX=25,OLLK=3,OLPAIR=2,OLFX=[0.8,1.5];
const OLCASH=8,OLWIN=[0.15,0.3,0.6],OLHOME=0.2,OLPRIZE=[6,4.5,3.5,2.8,2.2,1.8,1.4,1]; // em R$ mi: derrota/empate/vitória, mando, prêmio por posição
const OLBOTS=[["Tavinho do Bairro",76,"pressao","Bairro Alto FC"],["Juca Prancheteiro",79,"equil","Prancheteiros AC"],["Dona Cida",81,"posse","Cida Futebol Clube"],["Professor Ruço",84,"retranca","Academia do Ruço"],["Zé da Várzea",77,"area","Várzea Unida"],["Bia Boleira",80,"pressao","Boleiras do Leste"],["Seu Lalo",78,"retranca","Lalo Esporte Clube"]];
let OLS=null;
function olLoad(){if(OLS)return OLS;let d=null;try{d=JSON.parse(localStorage.getItem(OLK)||"null")}catch(e){logE(e)}OLS=d&&d.v===1?d:{v:1,club:null,liga:null};return OLS}
function olSave(){try{localStorage.setItem(OLK,JSON.stringify(OLS))}catch(e){logE(e)}if(typeof net==="function"&&OLS.liga&&OLS.liga.srv)net("ligaPut",OLS.liga)}
const olUid=()=>"j"+Date.now().toString(36)+Math.floor(Math.random()*1e6).toString(36);
/* valor de mercado em R$ mi, pela nota e pela idade */
function olVal(q){const ovr=q[5],age=q[7]||26;let v=Math.pow(Math.max(1,ovr-58),2.3)*0.009;v*=age<=21?1.5:age<=24?1.25:age>=34?0.35:age>=31?0.6:1;return Math.max(0.05,+v.toFixed(2))}
const olAge=q=>q[7]||26;
/* jogadores do time: q[9] guarda um id fixo do jogador online, q[10] a temporada em que chegou (não pode repassar na mesma) */
function olTag(t,season){t.p.forEach(q=>{if(!q[9])q[9]=olUid();if(q[10]==null)q[10]=-1;if(!q[7])q[7]=R(19,31)});return t}
function olReserves(t){const used=new Set([...t.s,...t.b.filter(k=>k>=0)]);return t.p.map((q,i)=>i).filter(i=>!used.has(i))}
/* clube novo a partir de um time sorteado (o do sorteio do duelo vira a base) mais 4 reservas da base */
function olBase(t,nome){["ZAG","LAT","MEI","ATA"].forEach(ps=>{const p=carInit(mkPlayer([nome,"",70,"CR"],ps,false,R(64,70)),R(18,20));p.nat="Brasil";t.p.push(dlPl(p,"Brasil"))});return t}
function olNewClub(nome,team){const t=olTag(JSON.parse(JSON.stringify(team)),0);t.n=nome;t.src="ol";olBase(t,nome);olTag(t,0);
  return {n:nome,team:t,cash:OLCASH,lk:[],hist:[]}}
/* time do bot: mesmo nome, mesmo time em qualquer aparelho */
function olBotTeam(b){const rs=rngPush("olbot:"+b[0]);try{const t=botTeamX([b[0],b[1],b[2]],b[3]);t.src="bot";olBase(t,t.n);return olTag(t,-1)}finally{rngPop(rs)}}
/* tabela de jogos: método do círculo, 8 clubes, 7 rodadas, mando alternando */
function olFix(n,seed){const ids=[...Array(n).keys()],rs=rngPush("fx:"+seed);try{fyS(ids)}finally{rngPop(rs)}const R2=[],a=ids.slice();
  for(let r=0;r<n-1;r++){const g=[];for(let i=0;i<n/2;i++){const h=a[i],w=a[n-1-i];g.push(r%2?[w,h]:[h,w])}R2.push(g);a.splice(1,0,a.pop())}return R2}
function olNewLiga(nome,club){const id="L"+olUid(),clubs=[{id:"me",n:club.n,dono:"Você",me:1}];
  OLBOTS.slice(0,OLN-1).forEach((b,i)=>{const t=olBotTeam(b);clubs.push({id:"b"+i,n:t.n,dono:b[0],bot:1,team:t,cash:OLCASH,lk:[]})});
  return {id,nome:nome||"Liga dos amigos",code:"PRL-"+id.slice(1,7).toUpperCase(),season:1,rd:0,clubs,fx:olFix(OLN,id+":1"),res:{},mov:[],of:[],camp:[],srv:NETCFG.modo==="fb",prazo:Date.now()+864e5}}
const olClubT=(L,c)=>c.me?olLoad().club.team:c.team;
/* classificação */
function olTab(L){const T=L.clubs.map((c,i)=>({i,name:c.n,dono:c.dono,me:!!c.me,bot:!!c.bot,pts:0,w:0,d:0,l:0,gf:0,ga:0}));
  for(const k in L.res){const [r,h,a]=k.split(":").map(Number),x=L.res[k],H=T[h],A=T[a];H.gf+=x[0];H.ga+=x[1];A.gf+=x[1];A.ga+=x[0];
    if(x[0]>x[1]){H.w++;H.pts+=3;A.l++}else if(x[1]>x[0]){A.w++;A.pts+=3;H.l++}else{H.d++;A.d++;H.pts++;A.pts++}}
  return T.sort((a,b)=>b.pts-a.pts||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf||a.i-b.i)}
const olMeI=L=>L.clubs.findIndex(c=>c.me);
function olMyGame(L){if(L.rd>=L.fx.length)return null;const me=olMeI(L),g=L.fx[L.rd].find(x=>x[0]===me||x[1]===me);return g?{h:g[0],a:g[1],home:g[0]===me,opp:g[0]===me?g[1]:g[0]}:null}
/* fecha a rodada: guarda o seu jogo, simula os outros (no servidor, só os que passarem do prazo), paga bilheteria e prêmio */
function olRound(L,mine){const r=L.rd,me=olMeI(L),out=[];
  L.fx[r].forEach(([h,a])=>{const k=r+":"+h+":"+a;if(L.res[k])return;let x;
    if(mine&&(h===me||a===me))x=[mine.gh,mine.ga];else{const s=dlSim(olClubT(L,L.clubs[h]),olClubT(L,L.clubs[a]),L.id+":"+k);x=[s.gf,s.ga]}
    L.res[k]=x;out.push([h,a,x]);[[h,x[0],x[1],1],[a,x[1],x[0],0]].forEach(([i,f,g,hm])=>{const c=L.clubs[i],gain=OLWIN[f>g?2:f===g?1:0]+(hm?OLHOME:0);if(c.me)olLoad().club.cash+=gain;else c.cash=(c.cash||0)+gain})});
  L.rd++;L.prazo=Date.now()+864e5;if(r%2===1)olBotMarket(L);if(L.rd%2===0)olBotBid(L);return out}
/* fim da temporada online: prêmio por posição, idade e evolução, tabela zera, elenco fica */
function olSeasonEnd(L){const T=olTab(L),me=olLoad().club,ch=T[0];L.camp.push({s:L.season,n:ch.name,dono:ch.dono,me:ch.me,pos:T.findIndex(x=>x.me)+1});
  T.forEach((x,i)=>{const c=L.clubs[x.i],p=OLPRIZE[i]||1;if(c.me)me.cash+=p;else c.cash=(c.cash||0)+p});
  me.hist.push({s:L.season,pos:T.findIndex(x=>x.me)+1,pts:T.find(x=>x.me).pts});
  [me.team,...L.clubs.filter(c=>!c.me).map(c=>c.team)].forEach(olAgeUp);
  L.season++;L.rd=0;L.res={};L.fx=olFix(OLN,L.id+":"+L.season);L.of=[];return {pos:T.findIndex(x=>x.me)+1,camp:ch.name}}
function olAgeUp(t){t.p.forEach(q=>{const a=olAge(q);q[7]=a+1;const d=a<=21?R(1,3):a<=24?R(0,2):a<=29?R(-1,1):a<=32?R(-2,0):R(-3,-1);if(!d)return;
  q[3]=q[3].map((v,i)=>i===6?(q[2].startsWith("GOL")?clamp(v+d,20,99):v):clamp(v+d,20,99));q[5]=clamp(q[5]+d,40,99)})}
/* ---- mercado: livres (gerados pela liga e rodada) e jogadores dos outros clubes ---- */
function olFree(L){const rs=rngPush("free:"+L.id+":"+L.season+":"+Math.floor(L.rd/2));try{const L2=[];
  ["GOL","ZAG","ZAG","LAT","LAT","VOL","VOL","MEI","MEI","PON","PON","ATA","ATA","ZAG","MEI","ATA"].forEach(ps=>{const p=carInit(mkPlayer(["Mercado","",76,"CR"],ps,false,R(66,84)),R(18,33));p.nat="Brasil";const q=dlPl(p,"Brasil");q[9]="f"+L.id+L.season+L.rd+L2.length;q[10]=-1;L2.push(q)});
  return L2.filter(q=>!(L.sold||[]).includes(q[9]))}finally{rngPop(rs)}}
function olAddP(t,q,season){q=q.slice();q[10]=season;t.p.push(q);return t.p.length-1}
function olDropP(t,idx){const q=t.p[idx];const si=t.s.indexOf(idx);if(si>=0){const res=olReserves(t).filter(i=>i!==idx);const pos=t.p[idx][2].split("/")[0];
    const best=res.map(i=>[i,t.p[i]]).filter(([i,x])=>x[2].split("/").includes(pos)).sort((a,b)=>b[1][5]-a[1][5])[0]||res.map(i=>[i,t.p[i]]).sort((a,b)=>b[1][5]-a[1][5])[0];
    if(best)t.s[si]=best[0];else{const bi=t.b.findIndex(k=>k>=0&&k!==idx);t.s[si]=t.b[bi];t.b[bi]=-1}}
  const bi=t.b.indexOf(idx);if(bi>=0){const res=olReserves(t).filter(i=>i!==idx).sort((a,b)=>t.p[b][5]-t.p[a][5]);t.b[bi]=res.length?res[0]:-1}
  ["c","vc"].forEach(k=>{if(t[k]===idx)t[k]=-1});t.tk=t.tk.map(k=>k===idx?-1:k);
  t.p.splice(idx,1);const fix=k=>k>idx?k-1:k;t.s=t.s.map(fix);t.b=t.b.map(fix);t.c=fix(t.c);t.vc=fix(t.vc);t.tk=t.tk.map(fix);return q}
const olIdx=(t,id)=>t.p.findIndex(q=>q[9]===id);
/* travas: faixa de preço, intocáveis, quem chegou nesta temporada não é repassado, até 2 negócios por temporada com o mesmo clube, elenco entre 16 e 25 */
function olTrava(L,from,to,q,price,dono){const v=olVal(q),lo=+(v*OLFX[0]).toFixed(2),hi=+(v*OLFX[1]).toFixed(2);
  if(price<lo-1e-9||price>hi+1e-9)return "Preço fora da faixa: entre "+money(lo)+" e "+money(hi)+".";
  if((dono.lk||[]).includes(q[9]))return q[1]+" não é negociável (intocável do dono).";
  if(q[10]===L.season)return q[1]+" chegou nesta temporada e não pode ser repassado.";
  const n=L.mov.filter(m=>m.s===L.season&&((m.de===from&&m.para===to)||(m.de===to&&m.para===from))).length;if(n>=OLPAIR)return "Limite de "+OLPAIR+" negócios por temporada com o mesmo clube.";
  return ""}
function olBuyFree(L,id){const me=olLoad().club,q=olFree(L).find(x=>x[9]===id);if(!q)return "Esse jogador já saiu.";const v=olVal(q);
  if(me.team.p.length>=OLMAX)return "Elenco cheio ("+OLMAX+"). Venda alguém antes.";if(me.cash<v)return "Falta dinheiro: ele custa "+money(v)+".";
  me.cash-=v;olAddP(me.team,q,L.season);L.sold=(L.sold||[]).concat(id);L.mov.push({s:L.season,rd:L.rd,de:"Mercado",para:me.n,j:q[1],v});return ""}
function olSellFree(L,id){const me=olLoad().club,t=me.team,i=olIdx(t,id);if(i<0)return "";if(t.p.length<=OLMIN)return "O elenco não pode ficar com menos de "+OLMIN+".";
  const q=t.p[i];if(q[10]===L.season)return q[1]+" chegou nesta temporada: não dá pra repassar.";const v=+(olVal(q)*0.7).toFixed(2);olDropP(t,i);me.cash+=v;me.lk=me.lk.filter(x=>x!==id);L.mov.push({s:L.season,rd:L.rd,de:me.n,para:"Mercado",j:q[1],v});return ""}
/* proposta pra jogador de outro clube. Bot responde na hora; amigo de verdade responde pelo servidor */
function olOffer(L,ci,id,price){const me=olLoad().club,c=L.clubs[ci],t=olClubT(L,c),i=olIdx(t,id);if(i<0)return {err:"Esse jogador já saiu."};const q=t.p[i];
  const tr=olTrava(L,c.n,me.n,q,price,c);if(tr)return {err:tr};if(me.cash<price)return {err:"Falta dinheiro."};if(me.team.p.length>=OLMAX)return {err:"Seu elenco está cheio."};if(t.p.length<=OLMIN)return {err:c.n+" não pode ficar com menos de "+OLMIN+"."};
  if(!c.bot){L.of.push({de:"me",para:ci,id,j:q[1],v:price,st:"aberta"});return {ok:"Proposta enviada pro dono do "+c.n+". Ele responde pelo jogo dele."}}
  const top=t.s.map(k=>t.p[k]).sort((a,b)=>b[5]-a[5]).slice(0,2).map(x=>x[9]),v=olVal(q),need=top.includes(id)?1.3:1.05;
  if(price<v*need-1e-9)return {no:c.dono+" recusou. "+(top.includes(id)?"É um dos titulares que ele mais gosta: só com uns 30% acima do valor.":"Quer pelo menos o valor de mercado e mais um pouco.")};
  olDropP(t,i);olAddP(me.team,q,L.season);me.cash-=price;c.cash=(c.cash||0)+price;L.mov.push({s:L.season,rd:L.rd,de:c.n,para:me.n,j:q[1],v:price});return {ok:q[1]+" é seu por "+money(price)+"."}}
/* bot faz proposta por jogador seu a cada 2 rodadas (você aceita ou recusa) */
function olBotBid(L){const me=olLoad().club,t=me.team;if(t.p.length<=OLMIN||L.of.some(o=>o.para==="me"&&o.st==="aberta"))return;
  const rich=Math.max(0,...L.clubs.filter(c=>c.bot).map(c=>c.cash||0)),cands=t.p.filter(q=>!(me.lk||[]).includes(q[9])&&q[10]!==L.season&&q[5]>=70&&olVal(q)*1.05<=rich);if(!cands.length)return;const q=pick(cands);
  const bots=L.clubs.map((c,i)=>[c,i]).filter(([c])=>c.bot&&(c.cash||0)>=olVal(q)*1.05);if(!bots.length)return;const [c,ci]=pick(bots);
  const v=+(olVal(q)*(1.05+Math.random()*0.35)).toFixed(2);if(olTrava(L,me.n,c.n,q,v,me))return;L.of.push({de:ci,para:"me",id:q[9],j:q[1],v,st:"aberta"})}
function olBidAns(L,k,ok){const o=L.of[k];if(!o||o.st!=="aberta")return "";const me=olLoad().club,t=me.team,i=olIdx(t,o.id),c=L.clubs[o.de];
  if(!ok){o.st="recusada";return "Proposta do "+c.n+" recusada."}if(i<0){o.st="cancelada";return "Esse jogador já saiu."}
  const tr=olTrava(L,me.n,c.n,t.p[i],o.v,me);if(tr){o.st="cancelada";return tr}if(t.p.length<=OLMIN){return "O elenco não pode ficar com menos de "+OLMIN+"."}
  const q=olDropP(t,i);olAddP(c.team,q,L.season);me.cash+=o.v;c.cash-=o.v;o.st="aceita";L.mov.push({s:L.season,rd:L.rd,de:me.n,para:c.n,j:q[1],v:o.v});return q[1]+" vendido ao "+c.n+" por "+money(o.v)+"."}
/* bots se reforçam no mercado de vez em quando, pra liga não ficar parada */
function olBotMarket(L){const F=olFree(L);L.clubs.forEach(c=>{if(!c.bot||Math.random()<0.5||c.team.p.length>=OLMAX)return;const t=c.team;
  const weak=t.s.map(k=>[k,t.p[k]]).sort((a,b)=>a[1][5]-b[1][5])[0];if(!weak)return;const pos=weak[1][2].split("/")[0];
  const q=F.find(x=>x[2].split("/").includes(pos)&&x[5]>weak[1][5]&&olVal(x)<=(c.cash||0));if(!q)return;c.cash-=olVal(q);const ni=olAddP(t,q,L.season);t.s[t.s.indexOf(weak[0])]=ni;L.sold=(L.sold||[]).concat(q[9]);
  L.mov.push({s:L.season,rd:L.rd,de:"Mercado",para:c.n,j:q[1],v:olVal(q)})})}
/* intocável: até 3 por clube */
function olLock(id){const me=olLoad().club;me.lk=me.lk||[];if(me.lk.includes(id)){me.lk=me.lk.filter(x=>x!==id);return ""}if(me.lk.length>=OLLK)return "No máximo "+OLLK+" intocáveis.";me.lk.push(id);return ""}
/* troca entre relacionados e reservas (fora do jogo) */
function olSwap(t,a,b){const where=k=>{let i=t.s.indexOf(k);if(i>=0)return ["s",i];i=t.b.indexOf(k);if(i>=0)return ["b",i];return ["r",-1]};const A=where(a),B=where(b);
  if(A[0]==="r"&&B[0]==="r")return false;if(A[0]!=="r")t[A[0]][A[1]]=b;if(B[0]!=="r")t[B[0]][B[1]]=a;return true}
/* entrar numa liga de amigos por código: precisa do servidor */
function olJoinTxt(code){return /^PRL-[A-Z0-9]{4,}$/.test(String(code||"").trim().toUpperCase())?"":"Código de liga inválido."}
