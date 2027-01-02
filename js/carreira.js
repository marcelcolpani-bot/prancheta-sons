/* ============ CARREIRA ============ */
RULES.carr=RULES.temp;
/* sketch 57: nomes do Brasil a partir dos 100 mais registrados (2022) e de nomes comuns de jogador adulto; apelido sai do nickSet */
POOLS.CR=[["Miguel", "Arthur", "Gael", "Théo", "Heitor", "Ravi", "Davi", "Bernardo", "Noah", "Gabriel", "Samuel", "Pedro", "Anthony", "Isaac", "Benício", "Benjamin", "Matheus", "Lucas", "Joaquim", "Nicolas", "Lucca", "Lorenzo", "Henrique", "João\xa0Miguel", "Rafael", "Henry", "Murilo", "Levi", "Guilherme", "Vicente", "Felipe", "Bryan", "Matteo", "Bento", "João\xa0Pedro", "Pietro", "Leonardo", "Daniel", "Gustavo", "Pedro\xa0Henrique", "João\xa0Lucas", "Emanuel", "João", "Caleb", "Davi\xa0Lucca", "Antônio", "Eduardo", "Enrico", "Caio", "José", "Enzo\xa0Gabriel", "Augusto", "Mathias", "Vitor", "Enzo", "Cauã", "Francisco", "Rael", "João\xa0Guilherme", "Thomas", "Yuri", "Yan", "Oliver", "Otávio", "João\xa0Gabriel", "Nathan", "Vinícius", "Theodoro", "Valentim", "Ryan", "Luiz\xa0Miguel", "João\xa0Vitor", "Léo", "Thiago", "Tomás", "Martin", "Erick", "Liam", "Josué", "Luan", "Raul", "Kauê", "Luiz\xa0Henrique", "Estevão", "Breno", "Thales", "Israel", "Bruno", "Diego", "Rodrigo", "Wesley", "Everton", "Anderson", "Alisson", "Douglas", "Renan", "Igor", "Kaique", "Jefferson", "Willian", "Ronaldo", "Edson", "Fred", "Marcos", "André", "Fábio", "Fernando", "Ricardo", "Marcelo", "Alexandre", "Leandro", "Juliano", "Wellington", "Washington", "Emerson", "Robson", "Cleiton", "Railan", "Patrick", "Maicon", "Jonathan", "Kelvin", "Iago", "Ramon", "Pablo", "Vagner", "Juninho", "Jorge", "Paulo", "Sérgio", "Márcio", "Cristiano", "Gilberto", "Renato", "Adriano", "Hugo", "Rogério", "Reinaldo", "Valdir", "Adilson", "Claudinei"],
 ["Silva", "Santos", "Oliveira", "Souza", "Rodrigues", "Ferreira", "Alves", "Pereira", "Lima", "Gomes", "Costa", "Ribeiro", "Martins", "Carvalho", "Almeida", "Lopes", "Soares", "Fernandes", "Vieira", "Barbosa", "Rocha", "Dias", "Nascimento", "Andrade", "Moreira", "Nunes", "Marques", "Machado", "Mendes", "Freitas", "Cardoso", "Ramos", "Gonçalves", "Santana", "Teixeira", "Araújo", "Pinto", "Correia", "Batista", "Moura", "Castro", "Campos", "Reis", "Monteiro", "Siqueira", "Xavier", "Prado", "Coelho", "Farias", "Melo", "Cunha", "Brito", "Pires", "Sales", "Aguiar", "Matos", "Medeiros", "Fonseca", "Viana", "Nogueira", "Barreto", "Pacheco", "Teles", "Furtado", "Brandão", "Sampaio", "Queiroz", "Bastos", "Rezende", "Macedo", "Valadares", "Pimentel", "Lacerda", "Figueira", "Antunes", "Borges", "Camargo", "Dantas", "Esteves", "Guedes", "Honorato", "Jardim", "Leitão", "Novaes", "Ornelas", "Peixoto", "Quintela", "Rangel", "Saldanha", "Tavares", "Uchoa", "Amorim", "Bezerra", "Cordeiro", "Duarte", "Fontes", "Gusmão", "Holanda", "Lobato", "Moraes", "Paiva", "Seabra", "Toledo", "Vilela", "Arantes", "Bicalho", "Calado", "Drumond", "Frota", "Garcez", "Lemos", "Mourão", "Pedrosa", "Sarmento", "Trindade", "Albuquerque", "Assis", "Bittencourt", "Cavalcanti", "Damasceno", "Falcão", "Galvão", "Hora", "Lins", "Magalhães", "Meireles", "Neves", "Patrício", "Rios", "Simões", "Torres", "Valente", "Zanetti", "Bianchi", "Rossi", "Tanaka", "Nakamura", "Haddad", "Salomão", "Abreu", "Barros", "Cruz", "Leal", "Maia", "Paz", "Sá", "Vasconcelos"]];
let DIVN=["Série A","Série B","Série C","Série D"],DIVT=[84,78,73,68],LD=3;const UPN=3,RELN=11+NB,POSO=["GOL","ZAG","LAT","VOL","MEI","PON","ATA"];
let CARB=-6;
const CCOL={Alvinegro:["#16181A","#F2EFE4"],Alviverde:["#F2EFE4","#1F8A4C"],Tricolor:["#C8382B","#F2EFE4","#16181A"],"Rubro-Negro":["#C8382B","#16181A"],Alvirrubro:["#F2EFE4","#C8382B"],Celeste:["#7DB7E8","#F2EFE4"],Auriverde:["#F2C230","#1F8A4C"],Alviazul:["#F2EFE4","#2B4C9B"],Aurinegro:["#F2C230","#16181A"],"Grená":["#7A1F2B","#F2EFE4"],Esmeraldino:["#1F8A4C","#0E5C30"],Colorado:["#C8382B","#8E1F17"],"Azulão":["#2B4C9B","#16306B"],"Rubro-Verde":["#C8382B","#1F8A4C"],Auriazul:["#F2C230","#2B4C9B"],"Alvianil":["#F2EFE4","#3F7FBF"]};
const CPL0=["do Agreste","da Serra","do Sertão","do Litoral","da Fronteira","do Cerrado","do Pantanal","da Mata","das Missões","do Recôncavo","da Chapada","do Planalto","da Baixada","do Triângulo","do Cariri","do Pampa","da Campanha","do Oeste","do Norte","do Porto","das Lagoas","do Araguaia","do Xingu","da Mantiqueira","do Seridó","do Jalapão","da Ilha","do Contestado","dos Campos","do Vale","da Capital","do Sul","do Tapajós","da Borborema","do Pajeú","do Mucuri","das Gerais","do Tocantins","da Ibiapaba","do Iguaçu"];
const CREG=["no Agreste","no Sertão","no Litoral","no Cerrado","no Pantanal","no Pampa","no Recôncavo","no Planalto","no Triângulo","no Cariri","na Baixada","na Fronteira"];
function carCols(car){setCtry(car);clxReg(car.world);Object.values(car.ext||{}).forEach(e=>clxReg(e.w));if(car.nk)NICKON=true;car.world.forEach(L=>L.forEach(c=>{COL[c.n]=CCOL[c.c]}));Object.values(car.ext||{}).forEach(e=>e.w.forEach(L=>L.forEach(c=>{COL[c.n]=CCOL[c.c]})));const cs=Object.values(CCOL);(car.pool||[]).forEach((t,i)=>{COL[t[0]]=cs[i%cs.length]})}
/* mkWorld: sketch 53, ver bloco de nomes no fim do arquivo */
const carClub=car=>car.world[car.div].find(c=>c.n===car.me);
const carRank=(W,d,n)=>W[d].slice().sort((a,b)=>b.r-a.r).findIndex(c=>c.n===n)+1;
let LNS=16;const goalOf=rank=>clamp(rank+2,3,LNS-3);
const goalTxt=(g,d,ld)=>g<=3?(d===0?"brigar pelo título, ficando até o 3º lugar":"subir de divisão, ficando até o 3º lugar"):g>=LNS-3&&d<(ld==null?LD:ld)?"não cair, ficando até o "+(LNS-3)+"º lugar":"ficar até o "+g+"º lugar";
function carPool(car){const r=carClub(car).r+CARB,kt=ctOf(car);return fyS((kt.pp||CREG).slice()).slice(0,10).map(g=>["Olheiros "+g,"",r+R(-2,2),kt.pl])}
function carPrep(car){car.cota=cotaOf(car);car.spon=null;car.sponL=sponPick();car.rank=carRank(car.world,car.div,car.me);car.goal=goalOf(car.rank);car.pool=carPool(car);carCols(car)}
function carNew(world,div,me,len,dif,pais){const car={vst:1,nk:1,pais:pais||"BR",dif:dif||0,year:1,div,me,len:len||"curta",world,rep:0,hist:[],phase:"draft"};carPrep(car);car.cash=startCash(car);return car}
function carInit(p,age){p.age=age||pick([18,19,20,21,22,23,23,24,24,25,25,26,26,27,27,28,28,29,30,31,32,33]);p.pot=p.ovr+(p.age<=21?R(3,11):p.age<=24?R(0,5):0);const w=p.name.split(" ");if(w.length>1&&!p.leg)p.short=w[w.length-1];return p}
const isProm=p=>!!p.age&&p.age<=22&&p.pot-p.ovr>=6;
const ageTxt=p=>p.age?p.age+" anos"+(isProm(p)?", promessa":""):"";
/* sketch 84: base e reforço livre com nome do país da liga (antes saía brasileiro em qualquer país); fr = chance de vir de outro país */
function carOrig(car,fr){const loc=car&&car.pais&&car.pais!=="BR"?car.pais:"BR";let k=loc;if(Math.random()<fr){const O=Object.keys(CT).filter(x=>x!==loc);k=O[Math.floor(Math.random()*O.length)]}
  return {pl:k==="BR"?"CR":(CT[k].pl||"CR"),nat:k==="BR"?"Brasil":CT[k].n}}
function carP(car,pos,target,age,used){const o=carOrig(car,.1),p=carInit(mkPlayer([car.me,"",target,o.pl],pos,false,target,{used}),age);if(car&&car.pais&&car.pais!=="BR"||o.nat!=="Brasil")p.nat=o.nat;return p}
function carOpps(car){return car.world[car.div].filter(c=>c.n!==car.me).map(c=>{const sq=sqOk(c.sq)?c.sq:genSq(car,c);delete c.sq;const O=sqTeam(car,c,sq);O.slots.map(z=>z.p).concat(O.bench).forEach(p=>{if(!p.age)carInit(p);p.sg=0});return O})}
function carSeason(S){const car=S.car;saRename(car);S.season=mkSeason(S,car.len,carOpps(car));S.season.tab[0].name=car.me;carCal(S);ensureSq(S);
  squad(S).forEach(p=>{p.gp0=p.gp||0;p.sg=0;p.yc=0;p.unav=0;p.why="";p.injN=0;p.hurt=false;p.sat=false;p.sta=100;p.moral=0});car.fin={sp:0,bi:0,mk:0,o:0};car.pfin={};car.cash0=car.cash;car.lastFin=null;car.played=0;car.bidR=0;car.bids=[];squad(S).forEach(p=>{p.sad=false});car.hs=R(0,1);car.phase="season";carTick(S);grpSeason(S)}
function autoXI(S){const all=squad(S).sort((a,b)=>b.ovr-a.ovr),used=new Set();S.slots=mkSlots(S.form,S.ins);
  const fit=(p,pos)=>ovrAt(p,pos)+(canPlay(p,pos)?8:0)-((pos==="GOL")!==(p.pos[0]==="GOL")?50:0);
  S.slots.slice().sort((a,b)=>(b.pos==="GOL")-(a.pos==="GOL")).forEach(z=>{const c=all.filter(p=>!used.has(p.id)).sort((a,b)=>fit(b,z.pos)-fit(a,z.pos))[0];if(c){z.p=c;used.add(c.id)}});
  const rest=all.filter(p=>!used.has(p.id));S.bench=rest.slice(0,NB).concat(Array(NB).fill(null)).slice(0,NB);S.res=rest.slice(NB);S.sent=[];S.base=null;S.auto={};S.notes=[]}
/* sketch 33: evolução durante a temporada. Cada jogo soma pontos; ao fechar 1 ponto o jogador sobe 1 */
const DEVF={fis:"FIS",fin:"FIN",tat:"PAS"};
function carDev(S,M){const car=S.car;if(!car)return [];const T=S.season,k=30/((T&&T.nr)||30),ct=(stOf(car).ct||1),mgk=mgrOf(car).k,res=M.gf>M.ga?1:M.gf<M.ga?-1:0,on=new Set(S.slots.filter(z=>z.p&&!z.abs).map(z=>z.p.id)),news=[];
  squad(S).forEach(p=>{const a=p.age||26,o=p.ovr,room=(p.pot||o)-o;if(a>29||(a<=25&&room<=0)||(a>25&&(p.dvs||0)>=1))return;
    const played=on.has(p.id)||p.left,n=p.nota;let r=(a<=21?0.06:a<=25?0.035:0.01)*k*(typeof LES356!=="undefined"?LES356.evo(S,p,played):played?1:0.35);
    if(played)r*=n>=7.5?1.6:n>=6.5?1.2:n&&n<5.5?0.6:1;
    r*=(p.moral>=1?1.2:p.moral<=-1?0.75:1)*(p.sad?0.7:1)*(1+0.05*(ct-1))*mgk*(res>0?1.1:res<0?0.95:1)*(isProm(p)?1.25:1);
    p.dx=(p.dx||0)+r;if(p.dx<1)return;p.dx-=1;
    (p.pos[0]==="GOL"?["GOL"]:Object.keys(W[p.pos[0]])).forEach(x=>{p.a[x]=clamp(p.a[x]+1,30,99)});
    const fx=DEVF[car.train];if(fx&&p.pos[0]!=="GOL"&&p.a[fx]<99){p.a[fx]++;if(rd(ovrAt(p,p.pos[0]))>o+1)p.a[fx]--}
    p.ovr=rd(ovrAt(p,p.pos[0]));if(p.ovr>o){p.dvs=(p.dvs||0)+(p.ovr-o);news.push(p.name+" ("+a+" anos) evoluiu: "+o+" para "+p.ovr+".")}});
  car.devN=news;return news}
const devOk=p=>{const a=p.age||26,room=(p.pot||p.ovr)-p.ovr;return !(a>29||(a<=25&&room<=0)||(a>25&&(p.dvs||0)>=1))};
function carGrow(S,n){const car=S.car,ch=[],ret=[],back=[],mcl=car&&car.world.flat().find(c=>c.n===car.me),ctb=0.065*(((mcl&&mcl.st&&mcl.st.ct)||1)-1),mgk=car?mgrOf(car).k:1;
  const up=(p,d)=>{(p.pos[0]==="GOL"?["GOL"]:Object.keys(W[p.pos[0]])).forEach(k=>{p.a[k]=clamp(p.a[k]+d,30,99)});p.ovr=rd(ovrAt(p,p.pos[0]))};
  squad(S).forEach(p=>{const g=(p.gp||0)-(p.gp0||0),sh=g/Math.max(1,n),a=p.age||25,o=p.ovr;
    let d=a<=21?R(0,2)+(p.pot-o>=6?1:0)+(sh>=(car&&!car.ol?.35:.5)||Math.random()<ctb?1:0):a<=25?R(-1,2)+(a<=22&&p.pot-o>=6?1:0)+(sh>=.5||Math.random()<ctb?1:0):a<=29?R(-1,1):a<=32?R(-2,0):R(-4,-1);
    if(a<=23&&Math.random()<0.3*(mgk-1))d++;
    if(d>0&&a<=25)d=Math.max(0,Math.min(d,(p.pot||o)-o));
    const ds=p.dvs||0;if(d>0)d=Math.max(0,d-ds);
    up(p,d);p.age=a+1;p.dv=p.ovr-o+ds;p.dvs=0;p.dx=0;p.gs=g;
    if(car){(p.hy=p.hy||[]).push([car.year,p.ovr,g,p.sg||0]);if(p.hy.length>14)p.hy.shift();p.cg=(p.cg||0)+(p.sg||0);p.sg=0;p.yrs=(p.yrs||0)+1;p.ct=(p.ct==null?ctNew(p):p.ct)-1}
    if(p.dv)ch.push({n:p.name,dv:p.dv,age:p.age,ovr:p.ovr});
    if(p.age>=35&&Math.random()<(p.age-33)*0.3){p.gone=true;ret.push(p.name);if(car)hallAdd(car,p,"aposentou")}});
  S.slots.forEach(z=>{if(z.p&&z.p.gone)z.p=null});S.bench=S.bench.map(b=>b&&b.gone?null:b);S.res=(S.res||[]).filter(p=>!p.gone);
  if(car){(car.loans||[]).forEach(L=>{const p=L.p,a=p.age||20,o=p.ovr,ok=Math.random()<0.85;let d=ok?(a<=21?R(1,2)+(p.pot-o>=6?1:0)+(Math.random()<0.5?1:0):R(0,2)+1):R(0,1);d=Math.max(0,Math.min(d,(p.pot||o)-o));
      up(p,d);p.age=a+1;p.dv=p.ovr-o;(p.hy=p.hy||[]).push([car.year,p.ovr,-1,0]);plog(p,car.year,"emprestado ao "+L.club+(p.dv>0?", voltou "+p.dv+" acima":""));
      Object.assign(p,{gs:0,sg:0,gp0:p.gp||0,ct:Math.max(1,(p.ct==null?2:p.ct)-1),unav:0,why:"",sta:100,moral:0,sad:false,hurt:false,injN:0,left:false,sat:false,ms:MS()});
      (S.res=S.res||[]).push(p);back.push({n:p.name,dv:p.dv,ovr:p.ovr,age:p.age,club:L.club,ok})});car.loans=[]}
  return {ch:ch.sort((a,b)=>b.dv-a.dv),ret,back}}
function carOffers(car,nd,fired,good){const Wd=car.world,rk=k=>Wd[k].slice().sort((a,b)=>b.r-a.r).filter(c=>c.n!==car.me),mk=(c,k)=>{const rank=carRank(Wd,k,c.n);return {n:c.n,d:k,rank,goal:goalOf(rank)}},out=[];
  if(fired){const a=rk(nd).slice(9),k2=nd<LD?nd+1:LD,b=(nd<LD?rk(k2).slice(3,11):rk(LD).slice(5,11));out.push(mk(pick(a),nd));const c=pick(b.filter(x=>x.n!==out[0].n));if(c)out.push(mk(c,k2))}
  else if(good){const td=Math.max(0,nd-1),myr=carClub(car).r,L=rk(td).filter(c=>td<nd||c.r>myr);
    if(L.length){const h=Math.floor(L.length/2);out.push(mk(pick(L.slice(h)),td));
      if(car.rep>=REPOF2&&h>1){const hi=L.slice(1,h).filter(c=>c.n!==out[0].n);if(hi.length)out.push(mk(pick(hi),td))}}
    const fo=forOffer(car);if(fo)out.push(fo)}
  return out}
function carEnd(S){
  const car=S.car,T=S.season,st=standing(T),pos=st.findIndex(c=>c.me)+1,d=car.div,Wd=car.world,me=T.tab[0];
  const order=Wd.map((L,k)=>k===d?st.map(c=>L.find(x=>x.n===(c.me?car.me:c.name))):grpOrd(car,car.pais||"BR",k,L)||L.map(c=>[c,c.r+(Math.random()+Math.random()+Math.random()-1.5)*5]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]));
  car.lgCh=order.map(L=>L[0]&&L[0].n);
  order.forEach(L=>L.forEach((c,i)=>{c.r+=(i<4?1:0)-(i>L.length-5?1:0)+(Math.random()<.4?R(-1,1):0)}));
  if(pos===1)order[d].slice(1,5).forEach(c=>{c.r+=1});
  const ups=[],downs=[];for(let k=0;k<LD;k++){downs[k]=order[k].slice(order[k].length-UPN);ups[k+1]=order[k+1].slice(0,UPN)}
  car.world=order.map((L,k)=>L.filter(c=>!(downs[k]||[]).includes(c)&&!(ups[k]||[]).includes(c)).concat(ups[k+1]||[],downs[k-1]||[]));
  car.world.forEach((L,k)=>L.forEach(c=>{c.r=rd(clamp(c.r,DIVT[k]-6,DIVT[k]+(k===0?9:6)))}));
  const up=d>0&&pos<=UPN,down=d<LD&&pos>T.tab.length-UPN,nd=d+(down?1:0)-(up?1:0),goal=car.goal,diff=goal-pos,cup=!!(T.ko?T.ko.nac.won:T.cup.won),kc=!!(T.ko&&T.ko.cont&&T.ko.cont.won),km=!!(T.ko&&T.ko.mund&&T.ko.mund.won);
  const owner=isOwner(car),fired=!owner&&(pos>=goal+4||(down&&goal<=10)),rep0=car.rep||0;
  /* sketch 44: o que soma reputação pesa pela divisão (REPW) e nada fura o teto do currículo (repCap). O que tira continua inteiro. */
  const repW=REPW[Math.min(d,REPW.length-1)],repUp=(Math.max(0,diff)*0.5+(up?3:0)+(pos===1?2:0)+(cup?2:0)+(kc?4:0)+(km?5:0))*repW,repDn=Math.min(0,diff)*0.5-(down?3:0);
  const top=squad(S).slice().sort((a,b)=>(b.sg||0)-(a.sg||0))[0];const topSg=top?top.sg||0:0;
  car.hist.push({y:car.year,d,club:car.me,pos,up,down,cup,kc,km,fired,own:owner||undefined,k:car.pais&&car.pais!=="BR"?car.pais:undefined});const repRaw=rep0+repUp+repDn,repCp=repCap(car);car.rep=clamp(repRaw,-10,repCp);{const mc=car.world.flat().find(c=>c.n===car.me);mc.fans=clamp((mc.fans||1)+(up?.1:0)+(pos===1?.1:0)+(cup?.05:0)+(kc?.15:0)-(down?.15:0),.5,2.5)}car.contNext=!fired&&((d===0&&pos<=2)||cup);if(!fired&&!owner&&pos<=goal)car.freeUp=(car.freeUp||0)+1;
  carFix(S);const ntit=(pos===1?1:0)+(cup?1:0)+(kc?1:0)+(km?1:0),tnm=[pos===1&&"campeão da "+DIVN[d],cup&&"campeão da Copa Nacional",kc&&"campeão continental",km&&"campeão mundial"].filter(Boolean).join(", ");
  if(ntit)squad(S).forEach(p=>{if((p.gp||0)-(p.gp0||0)>0){p.tit=(p.tit||0)+ntit;plog(p,car.year,tnm)}});
  idoYear(S,up,top);const tb=tierSnap(S);carRecY(S,me,top,d);const natN=natYear(S),grow=carGrow(S,car.played||T.cal.length),apN=[],idols=idolNews(S,apN);car.div=nd;rivalKeep(S);saYear(car);extYear(car);
  if(car.cash==null)car.cash=0;PREM.fimLiga(S,T,pos,d);/* 350: 1º, 2º e 3º da liga recebem aqui, no fechamento */
  const u=cunit(d),przL=PREM.pago(car,"liga"),prize=(u*(0.8+(T.tab.length+1-pos)/T.tab.length*1.6)+(up?2*u:0)+(pos===1?u:0)+(cup&&!PREM.recibo(car,"nac")?u:0))*(d===0?TOPK:1);if(car.cash==null)car.cash=0;const dm=DM[car.dif||0],spo=car.spon,bonus=spo&&spo.bonus&&pos<=goal?spo.bonus:0;const przT=prize*dm*(typeof lgPz==="function"?lgPz(car):1);car.cash+=Math.max(0,przT-przL)+bonus;/* 349: desconta o prêmio da liga que já caiu na hora *//* sketch 60: empurrão do acesso: valor de 2 titulares típicos da divisão nova (régua DM da dificuldade) e 1 nível grátis de estrutura */const acc=up?ACCN*cval({ovr:DIVT[nd],age:26})*dm:0;car.cash+=acc;if(up&&!fired&&!owner)car.freeUp=(car.freeUp||0)+1;const pe=carPayEnd(S,{pos,goal,up,cup,kc,km,natN,owner,nd,fired}),ge=grpEnd(S,{pos,d,kc,owner});
  car.end={grp:ge,ow:owner,pay:pe.pay,own:pe.own,sale:pe.sale,broke:pe.broke,back:grow.back,idols,nat:natN,natInv:!car.nat.on&&car.rep>=REPNAT&&!(car.nat.firedY&&car.year-car.nat.firedY<4),bonus,fin:car.fin||{},prize:przT,y:car.year,d,nd,pos,goal,up,down,cup,fired,pts:me.pts,w:me.w,dr:me.d,l:me.l,rep:car.rep-rep0,repHit:repRaw>repCp+0.05,repW,top:top?{n:top.name,sg:topSg}:null,grow,
    ups:(ups[d]||[]).map(c=>c.n),downs:(downs[d]||[]).map(c=>c.n),champ:T.ko?T.ko.nac.champ:T.cup.champ,kc,km,inCont:!!car.inCont,contNext:car.contNext,cp:(car.fin||{}).cp||0,offers:pe.broke?carOffers(car,nd,true,false):owner?[]:carOffers(car,nd,fired,up||pos===1||diff>=5||(cup&&diff>=0))};car.end.tup=tierUps(S,tb);car.end.apn=apN;car.end.acc=acc;
  grpSaleFix(car);car.phase="end";return car.end}
function carNeeds(S){const need={},have={},L=[];FORMS[S.form].flat().forEach(p=>need[p]=(need[p]||0)+1);
  squad(S).forEach(p=>have[p.pos[0]]=(have[p.pos[0]]||0)+1);
  for(const k in need)for(let i=have[k]||0;i<(k==="GOL"?2:need[k]+1);i++)L.push(k);return L}
function mkWindow(S){const car=S.car,lb=stOf(car).base,r=carClub(car).r+CARB,used=new Set(squad(S).flatMap(p=>p.name.split(" "))),all=["ZAG","LAT","VOL","MEI","PON","ATA","ZAG","MEI","ATA","GOL"];
  const poss=n=>{const L=fyS(carNeeds(S)).slice(0,2);while(L.length<n)L.push(pick(all));let g=0;return L.map(p=>p==="GOL"&&g++?pick(["ZAG","MEI","ATA"]):p)};
  const base=()=>({k:"base",pl:poss(5).map(ps=>{const p=carP(car,ps,rd(r-R(1,6)+0.5*(lb-1)),R(17,19),used);p.pot=p.ovr+R(6,14)+rd(0.4*(lb-1));p.log=[[car.year,"subiu da base"]];return p}).sort((a,b)=>b.pot-a.pot)});
  const ref=()=>({k:"ref",pl:poss(5).map((ps,i)=>carP(car,ps,rd(r+(i===0?R(2,5):R(-5,2))),R(23,31),used)).sort((a,b)=>b.ovr-a.ovr)});
  return {i:0,packs:lb>=11?[base(),base(),base(),base(),ref()]:lb>=5?[base(),base(),base(),ref()]:[base(),base(),ref()],log:[]}}
function winTake(S,pin,outId){
  S.res=S.res||[];
  if(outId==null){if(squad(S).length>=SQN)return false;const z=S.slots.find(z=>!z.p);if(z)z.p=pin;else{const i=S.bench.findIndex(b=>!b);if(i>=0&&i<NB)S.bench[i]=pin;else S.res.push(pin)}}
  else{const z=S.slots.find(z=>z.p&&z.p.id===outId);if(z)z.p=pin;else{const i=S.bench.findIndex(b=>b&&b.id===outId);if(i>=0)S.bench[i]=pin;else{const k=S.res.findIndex(b=>b.id===outId);if(k<0)return false;S.res[k]=pin}}}
  return true}
function carStart(S){const car=S.car,r=carClub(car).r,up=[];let g=0;
  if(squad(S).length>=SQN&&!squad(S).some(p=>p.pos[0]==="GOL")){const w=squad(S).sort((x,y)=>x.ovr-y.ovr)[0];S.slots.forEach(z=>{if(z.p===w)z.p=null});S.bench=S.bench.map(b=>b===w?null:b);S.res=(S.res||[]).filter(b=>b!==w)}
  while((squad(S).length<RELN||!squad(S).some(p=>p.pos[0]==="GOL"))&&g++<SQN){const nd=carNeeds(S),gk=squad(S).filter(p=>p.pos[0]==="GOL").length,ps=gk<2?"GOL":nd.length?nd[0]:pick(["ZAG","MEI","ATA"]);
    const p=carP(car,ps,rd(r-R(7,11)+0.5*(stOf(car).base-1)),R(17,19));p.pot=p.ovr+R(4,12);if(!winTake(S,p,null))break;up.push(p.name)}
  autoXI(S);car.win=null;car.up=up;car.end=null;carSeason(S)}
function carStay(S){const car=S.car;car.year++;carPrep(car);car.ren=squad(S).filter(p=>p.ct!=null&&p.ct<=0).map(p=>renAsk(S,p)).concat(acAsk(S));if(car.ren.length){car.phase="renov";car.win=null}else carWin(S)}
function carJoin(S,o){const car=S.car;if(o.x&&o.x!==(car.pais||"BR"))swapTo(car,o.x);{const nc=car.world.flat().find(c=>c.n===o.n);if(nc)delete nc.sq}car.me=o.n;car.div=o.d;car.contNext=false;car.freeUp=0;car.loans=[];car.ren=[];car.year++;carPrep(car);car.cash=startCash(car);car.phase="draft";car.end=null;car.win=null;car.up=[];
  const N=newRun(S.form,S.ins,"carr",car.pool);N.car=car;return N}

/* ---- carreira: dinheiro e mercado ---- */
const cval=p=>{const a=p.age||26;return (typeof LES356!=="undefined"?LES356.cria(p):1)*0.03*(typeof famV==="function"?famV(p):1)*(typeof formV==="function"?formV(p):1)*Math.pow(1.21,p.ovr-62)*(a<=21?1.3:a<=26?1.15:a<=29?1:a<=31?.7:a<=33?.45:.25)*(a<=23?1+Math.max(0,(p.pot||p.ovr)-p.ovr)*0.05:1)};
/* sketch 86: escala real. Por dentro tudo continua na mesma unidade (o equilíbrio não muda); na tela, MK vezes. Clube grande da Série A fatura na casa do bilhão por ano. */
const MK=50;
const money=v=>{v=Math.max(0,v||0)*MK;if(v>=999.5)return "R$ "+(v/1000).toFixed(v>=9995?1:2).replace(".",",")+" bi";if(v>=9.995)return "R$ "+f1(v)+" mi";if(v>=0.9995)return "R$ "+v.toFixed(2).replace(".",",")+" mi";const k=Math.round(v*1000);return k>=1?"R$ "+k+" mil":v>0?"R$ "+Math.max(100,Math.round(v*10000)*100):"R$ 0"};
const cunit=d=>cval({ovr:DIVT[d]-3,age:28});
const startCash=car=>2.5*cval({ovr:carClub(car).r-3,age:28})*[1,0.85,0.7][car.dif||0];
const MINSQ=14;
function carShop(car){if(!car.shop||car.shop.y!==car.year){const t=DIVT[car.div];car.shop={y:car.year,d:{},free:Array.from({length:14+Math.round(1.3*(stOf(car).olh-1))},()=>{const o=carOrig(car,.3),p=carInit(mkPlayer(["Sem clube","",t,o.pl],pick(["GOL","ZAG","ZAG","LAT","VOL","MEI","MEI","PON","ATA","ATA"]),false,clamp(t+R(-9,0),56,97),{}),R(24,34));p.nat=o.nat;return p})}}return car.shop}
function shopDiv(car,d){const sh=carShop(car),n=3+Math.floor((stOf(car).olh-1)/4);if(!sh.d[d]||(sh.d[d][0]&&sh.d[d][0].p))sh.d[d]=car.world[d].filter(c=>c.n!==car.me).flatMap(c=>{const q=getSq(car,c);return shuf(q.slots.concat(q.bench)).slice(0,n).map(p=>({club:c.n,id:p.id}))});
  return sh.d[d].map(x=>{const c=car.world[d].find(k=>k.n===x.club),q=c&&getSq(car,c),p=q&&q.slots.concat(q.bench).find(k=>k.id===x.id);return p?{club:x.club,p,st:q.slots.includes(p)}:null}).filter(Boolean)}
/* sketch 65: "all" junta todo o mercado; cada item leva a origem em s (é por ela que a compra e o aceite são calculados) */
function mkList(S,src){const car=S.car;if(src==="all")return ["liga"].concat(DIVN.map((n,d)=>String(d)).filter(d=>+d!==car.div),["sa","free"]).flatMap(k=>mkList0(S,k).map(x=>Object.assign(x,{s:k})));return mkList0(S,src).map(x=>Object.assign(x,{s:src}))}
function mkList0(S,src){const car=S.car;
  if(src==="sa")return saShop(car).map(x=>({p:x.p,club:x.club,pais:x.pais,price:cval(x.p)*(x.st?1.4:1.15)}));
  if(src==="free")return carShop(car).free.map(p=>({p,club:"Sem clube",price:cval(p)*.75}));
  if(src==="liga")return S.season.tab.slice(1).flatMap(row=>row.team.roster.slots.map(p=>({p,club:row.name,price:cval(p)*1.4*(p.bidUp||1)})).concat(row.team.roster.bench.map(p=>({p,club:row.name,price:cval(p)*1.15*(p.bidUp||1)}))));
  return shopDiv(car,+src).map(x=>({p:x.p,club:x.club,price:cval(x.p)*(x.st?1.4:1.15)*(x.p.bidUp||1)}))}
function txPrep(S){if(S.base)restoreBase(S);S.auto={}}
function carBuy(S,src,id){const car=S.car,it=mkList(S,src).find(x=>x.p.id===id);if(!it)return "Esse jogador não está mais disponível.";
  if(src!=="free"&&!winInfo(S).open)return "A janela está fechada. Fora dela só dá para contratar jogador sem clube.";
  const p=it.p;if(squad(S).length>=SQN)return "Elenco cheio. Venda alguém antes de contratar.";
  if(p.auc!==car.year&&false)return "";if(car.cash<it.price-1e-9)return car.cash<0?"O caixa está no vermelho. Sem contratação até voltar ao azul.":"Falta dinheiro: ele custa "+money(it.price)+" e você tem "+money(car.cash)+".";
  if(p.no===car.year)return p.name+" já recusou sua proposta este ano.";
  if(src!=="free"&&src!=="sa"&&p.auc!==car.year){p.auc=car.year;const hd=src==="liga"?car.div:+src,L=car.world[hd].filter(c=>c.n!==it.club&&c.n!==car.me);
    if(p.ovr>=DIVT[hd]+2&&L.length&&Math.random()<0.4){p.bidUp=1.15+Math.random()*0.25;return "O "+pick(L).n+" também quer "+p.name+" e cobriu a oferta. Agora ele custa "+money(it.price*p.bidUp)+"."}}
  if(Math.random()>acceptP(S,src,it)){p.no=car.year;if(src==="sa"){const w=typeof pfWhy==="function"?pfWhy(car,p,it.pais):null;if(w)return p.name+" recusou: "+w+"."}if(src==="sa")return p.name+" recusou: "+(car.div?"não quer jogar na "+DIVN[car.div]+", "+ctOf(car).em+".":"prefere ficar no "+it.club+".");const hd=src==="liga"?car.div:+src;return p.name+" recusou: "+(hd<car.div?"não quer descer para a "+DIVN[car.div]+".":"prefere ficar no "+it.club+".")}
  if(src==="free")car.shop.free=car.shop.free.filter(x=>x!==p);
  else if(src==="liga"){const row=S.season.tab.find(r=>r.team&&(r.team.roster.slots.includes(p)||r.team.roster.bench.includes(p))),O=row.team;
    const q=carInit(mkPlayer([row.name,"",p.ovr,"CR"],p.pos[0],false,Math.max(56,p.ovr-R(3,6)),{}));q.sg=0;
    [O.roster.slots,O.roster.bench,O.bench].forEach(L=>{const i=L.indexOf(p);if(i>=0)L[i]=q});O.slots.forEach(z=>{if(z.p===p)z.p=q});
    O.star=O.roster.slots.filter(x=>x.pos[0]!=="GOL").sort((a,b)=>b.ovr-a.ovr)[0];row.str=O.roster.slots.reduce((a,x)=>a+x.ovr,0)/O.roster.slots.length}
  else if(src==="sa"){car.shop.sa=car.shop.sa.filter(x=>x.id!==p.id);const c=saFind(car,it.club),q=c&&c.sq;if(q){const rp=()=>natTag(c,mkRep(c.n,p.pos[0],Math.max(56,p.ovr-R(3,6)),R(20,27),c.pl||"HS"));let k=q.slots.findIndex(x=>x.id===p.id);if(k>=0)q.slots[k]=rp();else{k=q.bench.findIndex(x=>x.id===p.id);if(k>=0)q.bench[k]=rp()}}}
  else{car.shop.d[src]=car.shop.d[src].filter(x=>x.id!==p.id);const c=car.world[+src].find(k=>k.n===it.club),q=c&&c.sq;if(q){const rp=()=>mkRep(c.n,p.pos[0],Math.max(56,p.ovr-R(3,6)),R(20,27));let k=q.slots.findIndex(x=>x.id===p.id);if(k>=0)q.slots[k]=rp();else{k=q.bench.findIndex(x=>x.id===p.id);if(k>=0)q.bench[k]=rp()}}}
  if(src==="sa"&&it.pais)p.nat=it.pais;Object.assign(p,{cg:0,tit:0,yrs:0,ct:(p.age||25)>=33?1:(p.age||25)>=30?2:4,wm:1,wf:null,idb:0,idl:0,hy:[],log:[[car.year,"chegou ao "+car.me]],gp:0,gp0:0,sg:0,yc:0,unav:0,why:"",injN:0,hurt:false,sat:false,sta:100,moral:0,nota:6,dv:0,gs:0,left:false,ms:MS()});
  txPrep(S);if(!winTake(S,p,null))return "Elenco cheio. Venda alguém antes de contratar.";if(S.base)saveBase(S);
  car.cash-=it.price;recTx(car,"buy",p,it.price);return ""}
function carSell(S,id){const car=S.car,sq=squad(S),p=sq.find(x=>x.id===id);if(!p)return "Jogador não encontrado.";
  if(!winInfo(S).open)return "A janela está fechada. Venda só com a janela aberta.";
  if(sq.length<=MINSQ)return "O elenco não pode ficar com menos de "+MINSQ+" jogadores.";
  if(p.pos[0]==="GOL"&&sq.filter(x=>x.pos[0]==="GOL").length<2)return p.name+" é o único goleiro do elenco.";
  txPrep(S);dropP(S,id);
  if(S.base)saveBase(S);car.cash+=cval(p)*0.7;recTx(car,"sell",p,cval(p)*0.7);car.note=idolGone(S,p,"foi vendido");car.bids=(car.bids||[]).filter(b=>b.id!==id);return ""}
function carSwap(S,a,b){const res=S.res||[],k=res.findIndex(p=>p.id===a),q=squad(S).find(p=>p.id===b);if(k<0||!q||res.includes(q))return false;const p=res[k];
  txPrep(S);const z=S.slots.find(z=>z.p&&z.p.id===b);if(z)z.p=p;else{const i=S.bench.findIndex(x=>x&&x.id===b);if(i<0)return false;S.bench[i]=p}S.res[k]=q;if(S.base)saveBase(S);return true}
function carUp(S,a){const res=S.res||[],k=res.findIndex(p=>p.id===a);if(k<0)return false;txPrep(S);const p=res[k],z=S.slots.find(z=>!z.p),i=S.bench.findIndex(x=>!x);
  if(z)z.p=p;else if(i>=0&&i<NB)S.bench[i]=p;else return false;S.res.splice(k,1);if(S.base)saveBase(S);return true}
/* ---- janelas e salários ---- */
function winInfo(S){const T=S.season,ev=T.cal.slice(T.step).find(e=>e.type==="liga"),end={open:false,txt:"Janela de transferências fechada até o fim da temporada."};if(!ev)return end;
  const r=ev.r+1,Wn=T.nr>15?[[1,5],[15,18]]:[[1,3],[8,9]],w=Wn.find(x=>r>=x[0]&&r<=x[1]);if(w)return {open:true,txt:"Janela aberta até a rodada "+w[1]+"."};
  const nx=Wn.find(x=>x[0]>r);return nx?{open:false,txt:"Janela fechada. Reabre na rodada "+nx[0]+"."}:end}
/* sketch 57: salário fixo no contrato (p.wf). Só muda quando é negociado: renovação ou pedido de aumento aceito. Antes acompanhava o nível do jogador sozinho. */
const wbase=p=>0.0066*Math.pow(1.21,p.ovr-62)*(p.wm||1)*(p.id!=null&&typeof famW==="function"?famW(p):1);
const wage=p=>{if(p.wf==null)p.wf=wbase(p);return p.wf};
const payroll=S=>squad(S).reduce((a,p)=>a+wage(p),0);
/* correção de 03/12 (IA na Carreira): na 1ª divisão, acima de DIVT[0]+CTOPR, a cota cresce só CTOPS do ritmo. Era o que fazia o caixa do campeão disparar.
   cotaRaw é a cota cheia: continua valendo pro preço da estrutura (stCost) e pro custeio, então a estrutura não fica mais barata. Divisões de baixo: igual a antes. */
const CTOPR=3,CTOPS=0.4;
const cotaRaw=car=>18*wage({ovr:carClub(car).r})*0.9;
const cotaOf=car=>{const r=carClub(car).r,t=DIVT[0]+CTOPR;return car.div===0&&r>t?18*wage({ovr:t+(r-t)*CTOPS})*0.9:cotaRaw(car)};

function simGoals(row,n){const L=row.team&&row.team.roster.slots;if(!L)return;if(typeof R359!=="undefined"&&R359.gols&&R359.on(S))return R359.gols(row,n);for(let k=0;k<n;k++){const w=L.map(p=>p.pos[0]==="GOL"?0:Math.pow(p.a.FIN/60,3)*({ATA:3,PON:2,MEI:1.4}[p.pos[0]]||0.5));let q=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<L.length;i++){q-=w[i];if(q<=0){L[i].sg=(L[i].sg||0)+1;break}}}}
function oppGoals(M){M.opp.slots.map(z=>z.p).concat(M.opp.bench||[]).forEach(p=>{if(p&&p.ms&&p.ms.g)p.sg=(p.sg||0)+p.ms.g})}
function scorers(S,n){const T=S.season,L=squad(S).map(p=>({p,club:T.tab[0].name,me:true}));T.tab.slice(1).forEach(r=>r.team.roster.slots.concat(r.team.roster.bench).forEach(p=>L.push({p,club:r.name})));
  return L.filter(x=>x.p.sg>0).sort((a,b)=>b.p.sg-a.p.sg).slice(0,n)}

/* ---- copas da carreira: Nacional, Continental e Mundial ---- */
const KN={nac:["Copa Nacional",["1ª fase","2ª fase","oitavas","quartas","semifinal","final"],[.01,.02,.04,.08,.15,.30]],cont:["Copa Continental",["grupo, jogo 1","grupo, jogo 2","grupo, jogo 3","quartas","semifinal","final"],[.15,.15,.15,.5,.8,1.4]],mund:["Mundial de Clubes",["semifinal","final"],[1.5,3]]};
const FORC=[["Azul e Ouro de Buenos Aires","HS",["#2B4C9B","#F2C230"]],["Alvirrubro de Buenos Aires","HS",["#F2EFE4","#C8382B"]],["Vermelho de Avellaneda","HS",["#C8382B","#8E1F17"]],["Aurinegro de Montevidéu","HS",["#F2C230","#16181A"]],["Tricolor de Montevidéu","HS",["#F2EFE4","#2B4C9B","#C8382B"]],["Alvinegro de Assunção","HS",["#F2EFE4","#16181A"]],["Verde de Medellín","HS",["#1F8A4C","#F2EFE4"]],["Azul de Bogotá","HS",["#2B4C9B","#F2EFE4"]],["Branco de Quito","HS",["#F2EFE4","#C8382B"]],["Amarelo de Guayaquil","HS",["#F2C230","#16181A"]],["Azul de Santiago","HS",["#2B4C9B","#C8382B"]],["Alvinegro de Santiago","HS",["#F2EFE4","#16181A"]],["Grená de Lima","HS",["#7A1F2B","#F2EFE4"]],["Celeste de La Paz","HS",["#7DB7E8","#F2EFE4"]],["Vinho de Caracas","HS",["#7A1F2B","#16181A"]]];
const EURC=[["Branco de Madri","HS",["#F2EFE4","#F2C230"]],["Vermelho de Manchester","EN",["#C8382B","#16181A"]],["Azul e Grená de Barcelona","HS",["#2B4C9B","#7A1F2B"]],["Rubro-Negro de Milão","IT",["#C8382B","#16181A"]],["Vermelho de Munique","DE",["#C8382B","#F2EFE4"]],["Celeste de Manchester","EN",["#7DB7E8","#F2EFE4"]]];
FORC.concat(EURC).forEach(c=>{COL[c[0]]=c[2]});
/* correção de 03/12: TOPK corta a premiação de quem está na 1ª divisão (fim de ano, Copa Nacional, Continental e Mundial). Divisões de baixo: igual. */
const TOPK=0.6;
const koPrize=(car,t,k)=>(car.div===0&&t!=="est"?TOPK:1)*/* 21/dez: estadual é um torneio só (times de todas as séries), prêmio igual pra todos */18*wage({ovr:DIVT[0]})*0.9*DM[car.dif||0]*KN[t][2][k]*(typeof lgPz==="function"?(t==="nac"?lgPz(car):t==="cont"?(CONTM[ctOf(car).co]||1):1):1);
const shuf=a=>fyS(a.slice());
function carCal(S){const car=S.car,T=S.season,long=T.nr>15,lg=T.cal.filter(e=>e.type==="liga"),at={},put=(r,e)=>{(at[r]=at[r]||[]).push(e)};
  (long?[2,6,10,15,20,26]:[1,3,5,8,10,13]).forEach((r,k)=>put(r,{type:"nac",stage:k}));
  if(car.contNext){(long?[4,8,12,18,22,25]:[2,4,6,9,11,12]).forEach((r,k)=>put(r,{type:"cont",stage:k}));put(long?28:14,{type:"mund",stage:0});put(long?29:14,{type:"mund",stage:1})}
  T.cal=[];lg.forEach((e,i)=>{T.cal.push(e);(at[i]||[]).forEach(x=>T.cal.push(x))});
  T.cup={alive:false,won:false,champ:null,in:[]};
  T.ko={nac:{alive:true,br:shuf(cupFill(car,car.world.flatMap((L,d)=>L.map(c=>({n:c.n,r:c.r,pl:c.pl||"CR",d})))))}};
  if(car.contNext){T.ko.cont=contInit(car);T.ko.mund={alive:false}}
  car.inCont=!!car.contNext;car.contNext=false}
function koOpp(K,me,ev){if(K.grp&&!K.grp.done&&ev)return K.grp.teams[ev.stage+1];const i=K.br.findIndex(e=>e.n===me);return i<0?null:K.br[i^1]}
function koTeam(S,T,K,ev){const car=S.car,e=koOpp(K,car.me,ev),row=T.tab.find(r=>r.team&&r.name===e.n);if(row)return row.team;
  if(e.g){const c=clubFind(car,e.n);if(c)return sqTeam(car,c,getSq(car,c))} /* correção de 03/12: clube do seu grupo no Mundial joga com o elenco dele */
  if(e.d!=null){const c=car.world.flat().find(x=>x.n===e.n);if(c)return sqTeam(car,c,getSq(car,c))}
  if(e.sa){const c=saFind(car,e.n);if(c)return sqTeam(car,c,getSq(car,c))}
  if(!K.opp||K.opp.name!==e.n){const O=mkOppFrom([e.n,"",e.r,e.pl],clamp(e.r+R(-1,1)+((car.dif||0)>1?1:0),58,97));O.name=e.n;O.key=e.n;O.slots.map(z=>z.p).concat(O.bench).forEach(p=>{carInit(p);p.sg=0});O.roster={slots:O.slots.map(s=>s.p),bench:O.bench.slice()};K.opp=O}
  return K.opp}
function evTeam(S,T,ev){return T.ko&&T.ko[ev.type]?koTeam(S,T,T.ko[ev.type],ev):T.tab[eventOpp(T,ev)].team}
function koAdvance(K,me,myWin){if(!K.br||K.br.length<2)return;const fx=K.fix||{},nx=[],nz=()=>(Math.random()+Math.random()+Math.random()-1.5)*6;
  for(let k=0;k<K.br.length;k+=2){const a=K.br[k],b=K.br[k+1];if(!b){nx.push(a);continue}
    if(me&&(a.n===me||b.n===me))nx.push(myWin?(a.n===me?a:b):(a.n===me?b:a));else if(fx[a.n]!=null||fx[b.n]!=null)nx.push(fx[a.n]!=null?(fx[a.n]?a:b):(fx[b.n]?b:a));else nx.push(a.r+nz()>=b.r+nz()?a:b)}
  K.fix=null;K.br=nx;if(nx.length===1){K.done=true;K.champ=nx[0].n;if(me&&nx[0].n===me)K.won=true}}
function contInit(car){const f=contField(car),K={alive:true,grp:{teams:[{n:car.me,r:0,pl:"CR"},f[0],f[1],f[2]],tb:{}},og:[f.slice(3,7),f.slice(7,11),f.slice(11,15)]};K.grp.teams.forEach(e=>K.grp.tb[e.n]={pts:0,gf:0,ga:0});return K}
const grpRank=K=>!(K&&K.grp)?[]:K.grp.teams.slice().sort((a,b)=>{const x=K.grp.tb[a.n],y=K.grp.tb[b.n];return y.pts-x.pts||(y.gf-y.ga)-(x.gf-x.ga)||y.gf-x.gf});
const isGrp=(T,ev)=>!!(ev&&(ev.type==="cont"||ev.type==="pra")&&T.ko&&T.ko[ev.type]&&T.ko[ev.type].grp&&ev.stage<3);
function contGroup(S,T,M,ev){const car=S.car,tp=ev.type,cn=KN[tp][0],K=T.ko[tp],G=K.grp,tb=G.tb,add=(a,b,ga,gb)=>{const x=tb[a.n],y=tb[b.n];x.gf+=ga;x.ga+=gb;y.gf+=gb;y.ga+=ga;if(ga>gb)x.pts+=3;else if(gb>ga)y.pts+=3;else{x.pts++;y.pts++}};
  const opp=G.teams[ev.stage+1],rest=G.teams.filter((e,i)=>i>0&&i!==ev.stage+1);
  add(G.teams[0],opp,M.gf,M.ga);const ga=pois(GL*1.3*Math.exp((rest[0].r-rest[1].r)/14)),gb=pois(GL*1.3*Math.exp((rest[1].r-rest[0].r)/14));add(rest[0],rest[1],ga,gb);
  T.last.push(cn+", grupo: "+((typeof S!=="undefined"&&S&&S.car&&S.car.me)?S.car.me:"Seu time")+" "+M.gf+" x "+M.ga+" "+opp.n);T.last.push(cn+", grupo: "+rest[0].n+" "+ga+" x "+gb+" "+rest[1].n);
  let pz=M.gf>M.ga?koPrize(car,tp,ev.stage):M.gf===M.ga?koPrize(car,tp,ev.stage)*.4:0;K.opp=null;
  if(ev.stage===2){const q=grpRank(K).slice(0,2),inq=q.some(e=>e.n===car.me),nz=()=>(Math.random()+Math.random()-1)*5;
    const br=shuf(q.concat(K.og.flatMap(g=>g.map(e=>[e,e.r+nz()]).sort((a,b)=>b[1]-a[1]).slice(0,2).map(x=>x[0])))),i=br.findIndex(e=>e.n===q[0].n),j=br.findIndex(e=>e.n===q[1].n);
    if((i^1)===j){const k=(j+2)%8;[br[j],br[k]]=[br[k],br[j]]}
    K.br=br;G.done=true;if(inq){pz+=koPrize(car,tp,0)*2;T.last.push("Você passou da fase de grupos da "+cn+".")}else{K.alive=false;T.last.push("Você ficou na fase de grupos da "+cn+".")}}
  if(pz){car.cash+=pz;car.fin=car.fin||{};car.fin.cp=(car.fin.cp||0)+pz;T.last.push("Premiação: "+money(pz)+".")}}
function koApply(S,T,M,ev){if(isGrp(T,ev)){contGroup(S,T,M,ev);return}const car=S.car,K=T.ko[ev.type],inf=KN[ev.type],won=!!M.win;
  T.last.push(inf[0]+", "+inf[1][ev.stage]+": "+((typeof S!=="undefined"&&S&&S.car&&S.car.me)?S.car.me:"Seu time")+" "+M.gf+" x "+M.ga+" "+M.opp.name+(M.pens?" (pênaltis "+M.pens+")":""));
  PREM.ko(S,T,ev,M);/* 349: título, vice e 3º pagam por js/premio.js, uma vez só (já pagos no apito, aqui não repete) */if(won&&!PREM.final(T,ev)){const pz=koPrize(car,ev.type,ev.stage);car.cash+=pz;car.fin=car.fin||{};car.fin.cp=(car.fin.cp||0)+pz;T.last.push("Premiação por passar de fase: "+money(pz)+".")}else if(!won)K.alive=false;
  grpCupPre(S,T,ev);if(typeof grpMundPre==="function")grpMundPre(S,T,ev);koAdvance(K,car.me,won);grpCupPost(S,T,ev);if(typeof grpMundPost==="function")grpMundPost(S,T,ev,M);K.opp=null;
  if(K.won){K.alive=false;T.last.push("Você é campeão: "+inf[0]+"!");
    if(ev.type==="cont"){T.ko.mund={alive:true,br:shuf([{n:car.me,r:0,pl:"CR"}].concat(mundField(car)))};T.last.push("Vaga no Mundial de Clubes garantida, no fim da temporada.");if(typeof grpMundJoin==="function")grpMundJoin(S,T)}}}
const koTxt=K=>!K?"":K.won?"campeão":K.alive&&K.grp&&!K.grp.done?"na fase de grupos":K.alive?"na disputa":K.br?"eliminado":"fora";
/* 356: elenco até 40 na Carreira offline; no online, 25 */
Object.defineProperty(globalThis,"SQN",{configurable:true,get:()=>typeof S!=="undefined"&&S&&S.car&&!S.car.ol?40:25});
/* ---- estrutura do clube, patrocínio, mando e dificuldade ---- */
const DM=[1,0.85,0.7],DIFN=["Fácil","Média","Difícil"],DIFT=["Mais dinheiro. O adversário rende um pouco menos e reage pouco ao que você faz.","15% menos dinheiro. O adversário rende no nível dele, tenta ler seu plano antes do jogo e reage mais cedo ao que você faz.","30% menos dinheiro. O adversário rende um pouco mais, quase sempre entra com o plano que encaixa contra o seu, reage de novo durante o jogo e tem elenco um pouco mais forte."];
const STK=["est","soc","com","mkt","base","ct","olh","aux","med","fis","psi"],STN={est:"Estádio",soc:"Sócio-torcedor",com:"Comercial",mkt:"Marketing",base:"Base",ct:"Centro de treinamento",olh:"Scouting",aux:"Auxiliar técnico",med:"Departamento médico",fis:"Preparação física",psi:"Psicólogo"},STC=[0.153,0.198,0.258,0.336,0.435,0.567,0.735,0.954,1.242,1.611,2.094,2.721,3.534,4.59],STMAX=15;
const STD={est:"Bilheteria em todo jogo em casa pela liga. Cada nível aumenta o estádio e soma 22% do valor inicial, e rende mais com o time no alto da tabela.",soc:"Mensalidade dos sócios, toda rodada: é uma das maiores receitas. Cada nível soma 20% do valor inicial, e a torcida cresce com acesso e título e encolhe com rebaixamento.",com:"Atrai patrocínio melhor: cada nível sobe todas as propostas em 15%. Vale a partir do próximo contrato.",mkt:"Camisas e produtos, toda rodada. Cada nível soma 25% do valor inicial, e a rodada depois de uma vitória rende 50% a mais. Cada ídolo do clube no elenco soma 3%, e cada lenda 6%.",base:"A garotada chega melhor e com mais potencial a cada nível. No nível 5 vem um pacote a mais por ano, e no 11 mais um.",ct:"Ajuda quem joga pouco: a cada nível, 6,5% de chance de o jovem ganhar o bônus de evolução mesmo sem jogar metade do ano. E o treino da semana fica 3% mais forte por nível.",olh:"Scouting: os olheiros leem o adversário e o mercado. Cada nível deixa mais certeira a leitura do plano de hoje do adversário (nunca 100%), traz mais opções de jogadores, estima melhor o potencial (crava a partir do nível 14), o perfil e a chance de aceitar, e sugere no hub onde investir o caixa.",aux:"Treino tático: mais 0,13% de entrosamento por nível, por fora do teto. E ele descobre o plano do adversário mais cedo: aos 10 minutos no nível 5, aos 5 no nível 10 e antes do jogo no nível 15.",med:"4% menos lesão por nível, e mais chance de a lesão custar só 1 jogo.",fis:"O time cansa 1,7% menos por nível durante o jogo e recupera mais fôlego entre uma partida e outra.",psi:"A moral baixa pesa 5,5% menos por nível, e jogador esquentado faz menos falta."};
function stOf(car){const c=carClub(car),v=clamp(rd(1+(3-car.div)*2+(8-carRank(car.world,car.div,c.n))/5),1,9);if(!c.st)c.st={};STK.forEach(k=>{if(c.st[k]==null)c.st[k]=c.st.est!=null?Math.min(v,c.st.est):v});return c.st}
function carPerks(S){const st=stOf(S.car);S.ab=0.13*(st.aux-1);S.rv=[3,3,3,3,2,2,2,2,2,1,1,1,1,1,0][st.aux-1];S.mz=1-0.04*(st.med-1);S.mq=0.055*(st.med-1);S.fz=1-0.017*(st.fis-1);S.fr=1.3*(st.fis-1);S.pm=0.055*(st.psi-1);S.pc=0.065*(st.psi-1);const tr=trainFx(S.car),car=S.car,pl=car.played||0;S.ab+=tr.ent;S.fz*=1-tr.sta;S.tf=1+tr.fin;S.ta=1+tr.atk;S.td=1+tr.def;
  if(car.fisN===pl&&car.fisX){S.fz*=1-car.fisX;S.fisB=1}else S.fisB=0;
  if(tr.k==="fis"){car.fisN=pl+1;car.fisX=tr.nxt;if(car.fisT!==pl){car.fisT=pl;S.slots.forEach(z=>{if(z.p)z.p.sta=Math.max(40,z.p.sta*(1-tr.sta0))})}}
  S.trn=TRN[tr.k][0]+": "+trainTxt(tr)+"."+(S.fisB?" Treino físico da semana passada: cansa "+f1(car.fisX*100)+"% mais devagar hoje.":"")}
/* o treino puxa um atributo de quem jogou (5% de chance por jogo, +1) */
const TRGA={of:[["ATA","PON","MEI"],["FIN","VEL"]],df:[["ZAG","LAT","VOL"],["MAR","AER"]],fis:[["ZAG","LAT","VOL","MEI","PON","ATA"],["FIS"]],tat:[["ZAG","LAT","VOL","MEI","PON","ATA"],["PAS"]],fin:[["ATA","PON"],["FIN"]]};
function trainGrow(S){const car=S.car,g=TRGA[car&&car.train];if(!g)return;squad(S).forEach(p=>{if(p.nota==null||!g[0].includes(p.pos[0])||Math.random()>=0.05)return;const k=pick(g[1]);if(p.a[k]<99){p.a[k]++;p.ovr=rd(ovrAt(p,p.pos[0]));p.trg=(p.trg||0)+1}})}
const stCost=(car,k)=>{const l=stOf(car)[k];return l>=STMAX?null:cotaRaw(car)*STC[l-1]*(k==="est"?1.3:1)};
function stUp(S,k){const car=S.car,c=stCost(car,k);if(c==null)return "Já está no nível máximo.";if(car.freeUp>0){car.freeUp--;stOf(car)[k]++;return ""}if(car.cash<c-1e-9)return "Falta dinheiro: custa "+money(c)+" e o caixa tem "+money(Math.max(0,car.cash))+".";car.cash-=c;stOf(car)[k]++;return ""}
const SPON=[["Force Line","",1.1],["Gudi Music","música",1.08],["Good Music","música",1.04],["Brandão Esportes","esportes",1.04],["Cia de Moda","moda",1],["Vacoupani","bolsas e acessórios",1]];
const sponPick=()=>{const L=fyS(SPON.map((x,i)=>i)).slice(0,3);return L};
const sponOffers=car=>{if(!car.sponL)car.sponL=sponPick();const U=(car.cota||cotaOf(car))*DM[car.dif||0],f=1+0.15*(stOf(car).com-1),T=[{k:"fixo",t:"Fixo garantido",fix:0.5,bonus:0,win:0},{k:"meta",t:"Com bônus por meta",fix:0.36,bonus:0.34,win:0},{k:"vit",t:"Por vitória",fix:0.3,bonus:0,win:0.045}];
  return T.map((o,i)=>{const c=SPON[car.sponL[i]],m=U*f*c[2];return {k:o.k,t:o.t,co:c[0],seg:c[1],n:c[0]+" ("+o.t.toLowerCase()+")",fix:o.fix*m,bonus:o.bonus*m,win:o.win*m}})};
function isHome(S,ev){if(!ev||ev.type!=="liga")return null;const h=(S.season?S.season.tab.length:NT)-1,b=((ev.r%h)+(S.car.hs||0))%2===0;return ev.r>=h?!b:b}
/* sketch 60: DIFB -4 / -1,5 / -0,5 (era -4,5 / -2,5 / -1,5). sketch 46: DIFB é o ajuste de rendimento do adversário nos seus jogos, em %, por dificuldade (fácil, média, difícil). Calibrado por simulação. */
const DIFB=[-4,-1.5,-0.5];
function carHome(S,O,ev){carPerks(S);const h=isHome(S,ev);S.hb=h===true?2:0;O.hb=h===false?2:0;O.db=DIFB[S.car.dif||0]||0;vPre(S,O,ev);S.fnb=S.fn&&S.fn.n>0?FNB*S.fn.k*S.fn.n/FNJ:0;rivMood(S,O);return h}
/* correção de 03/12: custeio da estrutura, só na 1ª divisão. Cada nível acima de CULV custa por ano CUSK da cota cheia (estádio 1,3x),
   corrigido pelo dinheiro do país (lgPz elevado a 1,5: liga rica fatura mais com estrutura e paga mais pra manter). Sai rodada a rodada, junto com os salários. */
const CULV=10,CUSK=0.067;
const cuOf=(car,T)=>{if(car.div!==0)return 0;const st=stOf(car),n=STK.reduce((a,k)=>a+Math.max(0,st[k]-CULV)*(k==="est"?1.3:1),0);if(!n)return 0;const g=typeof lgPz==="function"?Math.pow(lgPz(car),1.5):1;return CUSK*cotaRaw(car)*DM[car.dif||0]*g*n/T.nr};
const gateOf=(car,T,pos)=>0.3*(car.cota||0)*DM[car.dif||0]/(T.nr/2)*(1+0.22*(stOf(car).est-1))*(0.7+0.6*(T.tab.length-pos)/(T.tab.length-1));
const socOf=(car,T)=>0.3*(car.cota||0)*DM[car.dif||0]/T.nr*(1+0.2*(stOf(car).soc-1))*(carClub(car).fans||1);
const mktOf=(car,T,won)=>0.2*(car.cota||0)*DM[car.dif||0]/T.nr*(1+0.25*(stOf(car).mkt-1))*(won?1.5:0.9)*(1+0.03*(car.idN||0));
function carRound(S,T,M,ev){const car=S.car;if(car.cota==null)car.cota=cotaOf(car);if(car.cash==null)car.cash=0;
  const nr=T.nr,sp=car.spon||sponOffers(car)[0],pos=standing(T).findIndex(c=>c.me)+1,won=!!M&&M.win===true;
  const a=sp.fix/nr+(won?sp.win*15/nr:0),b=isHome(S,ev)?gateOf(car,T,pos):0,c=mktOf(car,T,won),so=socOf(car,T),tv=tvOf(car,T),o=payroll(S)/nr;
  const cu=cuOf(car,T);car.cash+=a+b+c+so+tv-o-cu;{const sr=salOf(car)/nr,pf=car.pfin=car.pfin||{};car.wal=(car.wal||0)+sr;pf.sal=(pf.sal||0)+sr}const f=car.fin=car.fin&&car.fin.sp!=null?car.fin:{sp:0,bi:0,mk:0,o:0};f.sp+=a;f.bi+=b;f.mk+=c;f.so=(f.so||0)+so;f.tv=(f.tv||0)+tv;f.o+=o;f.cu=(f.cu||0)+cu;car.lastFin={sp:a,bi:b,mk:c,so,tv,o,cu}}
/* ---- mercado vivo: recusa, propostas pelos seus jogadores e elenco rival que continua ---- */
const potW=car=>[4,4,4,3,3,3,2,2,2,1,1,1,1,0,0][stOf(car).olh-1];
function potTxt(car,p){const a=p.age||25,room=(p.pot||p.ovr)-p.ovr,w=potW(car);
  return a<=25&&room>0?(w?"Os olheiros estimam que ele chega a algo entre "+Math.max(p.ovr,p.pot-w)+" e "+(p.pot+w)+".":"Os olheiros cravam: ele chega a "+p.pot+".")+" Hoje é "+p.ovr+".":a<=25?"Já está perto do teto dele.":a<=29?"Está no auge. Pode oscilar um ponto por ano.":a<=32?"Passou dos 30: tende a cair até 2 pontos por ano.":"Fim de carreira: cai de 1 a 4 pontos por ano e pode se aposentar a partir dos 35."}
function acceptP(S,src,it){const car=S.car;if(src==="free")return 1;if(src==="sa")return clamp([0.6,0.25,0.05,0][car.div]+(car.rep||0)*REPACC,0,1);const hd=src==="liga"?car.div:+src,dd=car.div-hd;
  let c=dd>=2?0:dd===1?0.35:dd===0?0.85:1;
  if(dd===0&&carRank(car.world,car.div,it.club)<(car.rank||8))c-=0.25;
  if(src==="liga"&&it.price<cval(it.p)*1.3)c+=0.1;
  return clamp(c+(car.rep||0)*REPACC,0,1)}
const accTxt=c=>c>=0.7?"alta":c>=0.35?"média":c>0?"baixa":"nenhuma";
/* sketch 45: proposta de fora vem de um clube que existe no mundo do jogo (1ª divisão de outro país; top=1 só os mais fortes) */
function forBid(car,top){const X=getExt(car),L=Object.keys(X).flatMap(k=>X[k].w[0].slice().sort((a,b)=>b.r-a.r).slice(0,top?3:8));return L.length?pick(L).n:"um clube de fora"}
function mkBids(S){const car=S.car,sq=squad(S),out=[];if(sq.length<=MINSQ+1)return out;
  const n=Math.random()<0.5?1:Math.random()<0.4?2:0,gk=sq.filter(x=>x.pos[0]==="GOL").length;
  const cands=sq.filter(p=>p.pos[0]!=="GOL"||gk>2).sort((a,b)=>cval(b)-cval(a)).slice(0,8);
  for(let k=0;k<n;k++){const p=pick(cands.filter(x=>!out.some(o=>o.id===x.id)));if(!p)break;
    const young=p.age<=23&&(isProm(p)||p.ovr>=DIVT[car.div]),fora=(young&&Math.random()<0.6)||(car.div===0&&Math.random()<0.35);
    if(fora)out.push(Object.assign({id:p.id,club:forBid(car),price:cval(p)*(1.3+Math.random()*0.5),kind:"fora",wants:true},typeof plOffer==="function"?plOffer(car,p,0):{}));
    else{const up=car.div>0&&Math.random()<0.6,d=up?car.div-1:car.div,L=car.world[d].filter(c=>c.n!==car.me&&(up||c.r>=carClub(car).r-1));if(!L.length)continue;
      out.push({id:p.id,club:pick(L).n,price:cval(p)*(1+Math.random()*0.35),kind:up?"acima":"rival",wants:up})}}
  if(car.div===0){const st=sq.filter(p=>p.ovr>=90&&p.pos[0]!=="GOL").sort((a,b)=>b.ovr-a.ovr)[0];if(st&&Math.random()<0.6&&!out.some(o=>o.id===st.id))out.push(Object.assign({id:st.id,club:forBid(car,1),price:cval(st)*(1.3+Math.random()*0.4),kind:"fora",wants:true},typeof plOffer==="function"?plOffer(car,st,1):{}))}
  return out}
/* sketch 65: mercado mais vivo. Com a janela aberta, propostas chegam a cada 2 rodadas (antes só 2 vezes no ano)
   e os rivais da liga negociam entre si toda rodada (MVN por rodada). As notícias ficam em car.mnews e aparecem no Mercado. */
const MVN=[1,3],MVKEEP=10;
function carTick(S){const car=S.car,T=S.season,ev=T.cal.slice(T.step).find(e=>e.type==="liga"),r=ev?ev.r+1:0;
  if(!winInfo(S).open){car.bids=[];return}
  if(car.mvR!==r){car.mvR=r;try{rivMov(S)}catch(e){logE(e)}}
  if(car.bidR!==r&&((T.nr>15?[1,15]:[1,8]).includes(r)||(car.bidR&&r-car.bidR>=2))){car.bidR=r;const nb=mkBids(S),old=(car.bids||[]).filter(b=>squad(S).some(p=>p.id===b.id));car.bids=old.concat(nb.filter(b=>!old.some(o=>o.id===b.id))).slice(0,4)}}
function rivMov(S){const car=S.car,T=S.season,rows=T.tab.slice(1).filter(r=>r.team&&r.team.roster);if(rows.length<3)return;
  const n=R(MVN[0],MVN[1]),news=[];
  for(let k=0;k<n;k++){const buy=pick(rows),sell=pick(rows.filter(r=>r!==buy)),rb=buy.team.roster,rs=sell.team.roster;
    const pool=rs.slots.concat(rs.bench).filter(p=>p&&p.pos[0]!=="GOL");if(!pool.length)continue;const p=pick(pool),pos=p.pos[0];
    const mine=rb.slots.concat(rb.bench).filter(x=>x&&x.pos[0]===pos).sort((a,b)=>a.ovr-b.ovr)[0];if(!mine||mine.ovr>=p.ovr+1)continue;
    const swap=(R,a,b)=>{let i=R.slots.indexOf(a);if(i>=0)R.slots[i]=b;else{i=R.bench.indexOf(a);if(i>=0)R.bench[i]=b}};
    swap(rs,p,mine);swap(rb,mine,p);delete p.bidUp;delete mine.bidUp;
    news.push(p.name+" ("+p.ovr+") saiu do "+sell.name+" para o "+buy.name+(mine.ovr>=p.ovr-4?", numa troca por "+mine.name:", que mandou "+mine.name+" de volta")+".")}
  if(news.length){car.mnews=news.map(t=>"Rodada "+(car.mvR||1)+": "+t).concat(car.mnews||[]).slice(0,MVKEEP)}}
function bidAns(S,i,ok){const car=S.car,b=(car.bids||[])[i];if(!b)return "";const p=squad(S).find(x=>x.id===b.id);car.bids.splice(i,1);if(!p)return "";
  if(!ok){if(b.wants){p.sad=true;return p.name+" queria ir para o "+b.club+" e ficou insatisfeito: rende 4% menos até o fim do ano."}return "Proposta do "+b.club+" recusada. "+p.name+" segue no elenco."}
  txPrep(S);dropP(S,p.id); // sketch 49: mesma saída da venda no mercado, com reposição dos relacionados
  if(S.base)saveBase(S);car.cash+=b.price;recTx(car,"sell",p,b.price);const ign=idolGone(S,p,"foi vendido");car.bids=car.bids.filter(x=>x.id!==p.id);
  const row=S.season.tab.find(r=>r.team&&r.name===b.club);
  if(row){const O=row.team,sl=mkSlots(O.form0,O.ins),idx=sl.map((s,k)=>k).filter(k=>p.pos.includes(sl[k].pos)).sort((x,y)=>O.roster.slots[x].ovr-O.roster.slots[y].ovr)[0];p.sad=false;p.sg=0;
    if(idx!=null&&O.roster.slots[idx].ovr<p.ovr){const old=O.roster.slots[idx];O.roster.slots[idx]=p;O.slots.forEach(s=>{if(s.p===old)s.p=p})}else{const wk=O.roster.bench.map((x,k)=>k).sort((x,y)=>O.roster.bench[x].ovr-O.roster.bench[y].ovr)[0];O.roster.bench[wk]=p;O.bench=O.roster.bench.slice()}
    O.star=O.roster.slots.filter(x=>x.pos[0]!=="GOL").sort((x,y)=>y.ovr-x.ovr)[0];row.str=O.roster.slots.reduce((a,x)=>a+x.ovr,0)/O.roster.slots.length}
  return p.name+" foi para o "+b.club+" por "+money(b.price)+"."+(row?" Ele agora joga contra você.":"")+ign}

/* ---- continuidade total dos elencos e rivais que investem ---- */
const mkRep=(cn,pos,t,age,pl)=>{const q=carInit(mkPlayer([cn,"",t,pl||"CR"],pos,false,clamp(rd(t),56,97),{}),age);q.sg=0;return q};
function genSq(car,c){const O=mkOppFrom([c.n,"",c.r,c.pl||"CR"],clamp(c.r+R(-1,1)+((car.dif||0)>1?1:0),58,96));O.slots.map(z=>z.p).concat(O.bench).forEach(p=>{carInit(p);p.sg=0;natTag(c,p)});return {form:O.form0,slots:O.slots.map(z=>z.p),bench:O.bench.slice()}}
const sqOk=q=>!!(q&&FORMS[q.form]&&q.slots&&q.slots.length===11&&q.slots.every(Boolean));
const getSq=(car,c)=>sqOk(c.sq)?c.sq:(c.sq=genSq(car,c));
function ensureSq(S){const car=S.car,inTab=new Set(S.season?S.season.tab.map(r=>r.name):[]);car.world.forEach(L=>L.forEach(c=>{if(c.n===car.me||inTab.has(c.n)){delete c.sq;return}getSq(car,c)}));getSA(car).forEach(k=>k.clubs.forEach(c=>{if(k.pais==="Argentina")delete c.sq;else getSq(car,c)}));saTag(car);extSq(car)}
function sqTeam(car,c,sq){const O=mkOppFrom([c.n,"",c.r,"CR"],60);O.name=c.n;O.key=c.n;O.form=O.form0=sq.form;rollPlan(O);O.slots=mkSlots(O.form,O.ins);O.slots.forEach((z,i)=>{z.p=sq.slots[i]});O.bench=sq.bench.slice();
  O.star=O.slots.filter(z=>z.pos!=="GOL").sort((a,b)=>b.p.ovr-a.p.ovr)[0].p;O.roster={slots:sq.slots.slice(),bench:sq.bench.slice()};return O}
function evolveSq(car,c,sq,d){const mkR=(pos,t,age)=>natTag(c,mkRep(c.n,pos,t,age,c.pl));const sl=mkSlots(sq.form,null),tgt=c.r+((car.dif||0)>1?1:0);
  const grow=p=>{const a=p.age||26,o=p.ovr;let dv=a<=21?R(0,2):a<=25?R(-1,2):a<=29?R(-1,1):a<=32?R(-2,0):R(-4,-1);if(dv>0&&a<=25)dv=Math.max(0,Math.min(dv,(p.pot||o)-o));
    (p.pos[0]==="GOL"?["GOL"]:Object.keys(W[p.pos[0]])).forEach(k=>{p.a[k]=clamp(p.a[k]+dv,30,99)});p.ovr=rd(ovrAt(p,p.pos[0]));p.age=a+1;p.sg=0;p.no=0;p.auc=0;p.bidUp=0;return p};
  const slots=sq.slots.map((p,k)=>{grow(p);return p.age>=35&&Math.random()<(p.age-33)*0.3?mkR(sl[k].pos,tgt+R(-2,2),R(22,28)):p});
  const bench=sq.bench.map(p=>{grow(p);return p.age>=35?mkR(p.pos[0],tgt+R(-6,-1),R(18,24)):p});
  const avg=()=>slots.reduce((a,p)=>a+p.ovr,0)/slots.length,weak=()=>slots.map((p,i)=>i).sort((x,y)=>slots[x].ovr-slots[y].ovr)[0];
  for(let g=0;g<3&&avg()<tgt-0.5;g++){const k=weak();slots[k]=mkR(sl[k].pos,tgt+R(1,4),R(23,29))}
  if((d<0?c.top:carRank(car.world,d,c.n)<=5)&&avg()<tgt+3){const k=weak();slots[k]=mkR(sl[k].pos,tgt+R(3,6),R(23,28))}
  return {form:sq.form,slots,bench}}
function rivalKeep(S){const car=S.car,T=S.season,flat=car.world.flat();
  T.tab.forEach(row=>{if(!row.team)return;const c=flat.find(x=>x.n===row.name);if(c)c.sq={form:row.team.form0,slots:row.team.roster.slots.slice(),bench:row.team.roster.bench.slice()}});
  car.world.forEach((L,d)=>L.forEach(c=>{if(c.n===car.me){delete c.sq;return}c.sq=evolveSq(car,c,getSq(car,c),d)}))}
/* ---- TV, América do Sul e moral ---- */
const tvOf=(car,T)=>0.12*18*wage({ovr:DIVT[car.div]})*0.9*DM[car.dif||0]*(1+0.05*((car.year||1)-1))/T.nr;
/* nomes antigos (cor mais cidade): ficam só pra save feito antes do sketch 45, que troca de nome na virada de temporada (saRename) */
const SACOLD=[["Argentina",86,[["Azul e Ouro de Buenos Aires",["#2B4C9B","#F2C230"]],["Alvirrubro de Buenos Aires",["#F2EFE4","#C8382B"]],["Vermelho de Avellaneda",["#C8382B","#8E1F17"]],["Rubro-Negro de Rosário",["#C8382B","#16181A"]],["Celeste de Avellaneda",["#7DB7E8","#F2EFE4"]],["Azul-Grená de Boedo",["#2B4C9B","#7A1F2B"]],["Auriazul de Rosário",["#F2C230","#2B4C9B"]],["Alvirrubro de La Plata",["#C8382B","#F2EFE4"]]]],
 ["Uruguai",83,[["Aurinegro de Montevidéu",["#F2C230","#16181A"]],["Tricolor de Montevidéu",["#F2EFE4","#2B4C9B","#C8382B"]],["Violeta de Montevidéu",["#6B3FA0","#F2EFE4"]],["Alviverde de Maldonado",["#F2EFE4","#1F8A4C"]],["Alvinegro de Montevidéu",["#16181A","#F2EFE4"]],["Negro e Azul de Montevidéu",["#16181A","#2B4C9B"]],["Celeste do Cerro",["#7DB7E8","#F2EFE4"]],["Alvirrubro do Prado",["#F2EFE4","#C8382B"]]]],
 ["Colômbia",83,[["Verde de Medellín",["#1F8A4C","#F2EFE4"]],["Azul de Bogotá",["#2B4C9B","#F2EFE4"]],["Vermelho de Cali",["#C8382B","#F2EFE4"]],["Alvirrubro de Barranquilla",["#F2EFE4","#C8382B"]],["Vermelho de Bogotá",["#C8382B","#F2EFE4"]],["Verde de Cali",["#1F8A4C","#F2EFE4"]],["Vermelho de Medellín",["#C8382B","#2B4C9B"]],["Branco de Manizales",["#F2EFE4","#16181A"]]]],
 ["Paraguai",82,[["Alvinegro de Assunção",["#F2EFE4","#16181A"]],["Azul e Grená de Assunção",["#2B4C9B","#7A1F2B"]],["Aurinegro de Luque",["#F2C230","#16181A"]],["Tricolor de Assunção",["#C8382B","#F2EFE4","#2B4C9B"]],["Azul e Ouro de Luque",["#2B4C9B","#F2C230"]],["Listrado de Assunção",["#16181A","#F2EFE4"]],["Azul de Villa Elisa",["#2B4C9B","#F2EFE4"]],["Azul de Itauguá",["#3F7FBF","#F2EFE4"]]]],
 ["Chile",82,[["Azul de Santiago",["#2B4C9B","#C8382B"]],["Alvinegro de Santiago",["#F2EFE4","#16181A"]],["Cruzado de Santiago",["#F2EFE4","#2B4C9B"]],["Verde de Valparaíso",["#1F8A4C","#F2EFE4"]],["Auriazul de Viña del Mar",["#2B4C9B","#F2C230"]],["Laranja de Calama",["#E8772E","#F2EFE4"]],["Celeste de Rancagua",["#7DB7E8","#F2EFE4"]],["Tricolor de La Cisterna",["#C8382B","#1F8A4C","#16181A"]]]],
 ["Equador",82,[["Branco de Quito",["#F2EFE4","#C8382B"]],["Amarelo de Guayaquil",["#F2C230","#16181A"]],["Azul de Guayaquil",["#2B4C9B","#F2EFE4"]],["Negro e Azul do Vale",["#16181A","#2B4C9B"]],["Vermelho de Quito",["#C8382B","#F2EFE4"]],["Auri-Rubro de Quito",["#F2C230","#C8382B"]],["Vermelho de Cuenca",["#C8382B","#16181A"]],["Celeste de Ambato",["#7DB7E8","#F2EFE4"]]]],
 ["Peru",79,[["Grená de Lima",["#7A1F2B","#F2EFE4"]],["Azul e Branco de Lima",["#2B4C9B","#F2EFE4"]],["Celeste de Lima",["#7DB7E8","#F2EFE4"]],["Rubro-Negro de Arequipa",["#C8382B","#16181A"]],["Vermelho de Cusco",["#C8382B","#F2EFE4"]],["Rosa do Callao",["#E87FA6","#16181A"]],["Rubro de Huancayo",["#C8382B","#F2C230"]],["Azul de Trujillo",["#2B4C9B","#F2C230"]]]],
 ["Bolívia",77,[["Celeste de La Paz",["#7DB7E8","#F2EFE4"]],["Aurinegro de La Paz",["#F2C230","#16181A"]],["Azul de Cochabamba",["#2B4C9B","#F2EFE4"]],["Verde de Santa Cruz",["#1F8A4C","#F2EFE4"]],["Celeste de Santa Cruz",["#7DB7E8","#16181A"]],["Violeta de Potosí",["#6B3FA0","#F2EFE4"]],["Rubro de Sucre",["#C8382B","#F2EFE4"]],["Alvirrubro de El Alto",["#F2EFE4","#C8382B"]]]],
 ["Venezuela",77,[["Vinho de Caracas",["#7A1F2B","#16181A"]],["Aurinegro de San Cristóbal",["#F2C230","#16181A"]],["Azul de Maracaibo",["#2B4C9B","#F2EFE4"]],["Vermelho de Caracas",["#C8382B","#F2EFE4"]],["Azul de Puerto Ordaz",["#2B4C9B","#F2C230"]],["Alvinegro de Barinas",["#F2EFE4","#16181A"]],["Alvirrubro de Mérida",["#F2EFE4","#C8382B"]],["Laranja de La Guaira",["#E8772E","#16181A"]]]]];
/* sketch 45: clubes dos demais países sul-americanos com nome inventado, cor mais região, sem cidade */
const SAC=[["Argentina",86,[["Azul e Ouro da Pampa Seca",["#2B4C9B","#F2C230"]],["Alvirrubro da Pampa Alta",["#F2EFE4","#C8382B"]],["Vermelho da Planície do Sul",["#C8382B","#8E1F17"]],["Rubro-Negro do Paraná Médio",["#C8382B","#16181A"]],["Celeste do Cinturão Sul",["#7DB7E8","#F2EFE4"]],["Azul-Grená das Planícies",["#2B4C9B","#7A1F2B"]],["Auriazul do Litoral Médio",["#F2C230","#2B4C9B"]],["Alvirrubro da Baía do Sul",["#C8382B","#F2EFE4"]]]],
 ["Uruguai",83,[["Aurinegro do Rio Negro",["#F2C230","#16181A"]],["Tricolor da Cuchilla Grande",["#F2EFE4","#2B4C9B","#C8382B"]],["Violeta da Costa de Ouro",["#6B3FA0","#F2EFE4"]],["Alviverde das Serras do Leste",["#F2EFE4","#1F8A4C"]],["Alvinegro do Rio Uruguai",["#16181A","#F2EFE4"]],["Negro e Azul da Lagoa Mirim",["#16181A","#2B4C9B"]],["Celeste da Campanha Oriental",["#7DB7E8","#F2EFE4"]],["Alvirrubro das Termas do Norte",["#F2EFE4","#C8382B"]]]],
 ["Colômbia",83,[["Verde da Cordilheira Central",["#1F8A4C","#F2EFE4"]],["Azul da Savana Alta",["#2B4C9B","#F2EFE4"]],["Vermelho do Caribe",["#C8382B","#F2EFE4"]],["Alvirrubro dos Llanos",["#F2EFE4","#C8382B"]],["Vermelho do Magdalena",["#C8382B","#F2EFE4"]],["Verde do Chocó",["#1F8A4C","#F2EFE4"]],["Vermelho do Eixo Cafeeiro",["#C8382B","#2B4C9B"]],["Branco da Amazônia Alta",["#F2EFE4","#16181A"]]]],
 ["Paraguai",82,[["Alvinegro do Chaco Boreal",["#F2EFE4","#16181A"]],["Azul e Grená do Alto Paraná",["#2B4C9B","#7A1F2B"]],["Aurinegro das Missões Guaranis",["#F2C230","#16181A"]],["Tricolor do Rio Paraguai",["#C8382B","#F2EFE4","#2B4C9B"]],["Azul e Ouro do Lago Azul",["#2B4C9B","#F2C230"]],["Listrado da Cordilheira Guarani",["#16181A","#F2EFE4"]],["Azul do Pilcomayo",["#2B4C9B","#F2EFE4"]],["Azul do Ñeembucú",["#3F7FBF","#F2EFE4"]]]],
 ["Chile",82,[["Azul do Atacama",["#2B4C9B","#C8382B"]],["Alvinegro da Araucanía",["#F2EFE4","#16181A"]],["Cruzado dos Lagos do Sul",["#F2EFE4","#2B4C9B"]],["Verde do Pacífico Sul",["#1F8A4C","#F2EFE4"]],["Auriazul do Vale Central",["#2B4C9B","#F2C230"]],["Laranja do Deserto",["#E8772E","#F2EFE4"]],["Celeste da Cordilheira da Costa",["#7DB7E8","#F2EFE4"]],["Tricolor do Estreito do Sul",["#C8382B","#1F8A4C","#16181A"]]]],
 ["Equador",82,[["Branco da Serra Andina",["#F2EFE4","#C8382B"]],["Amarelo da Costa do Pacífico",["#F2C230","#16181A"]],["Azul do Golfo",["#2B4C9B","#F2EFE4"]],["Negro e Azul dos Vulcões",["#16181A","#2B4C9B"]],["Vermelho da Linha do Equador",["#C8382B","#F2EFE4"]],["Auri-Rubro do Oriente",["#F2C230","#C8382B"]],["Vermelho do Páramo",["#C8382B","#16181A"]],["Celeste das Ilhas Encantadas",["#7DB7E8","#F2EFE4"]]]],
 ["Peru",79,[["Grená do Altiplano Peruano",["#7A1F2B","#F2EFE4"]],["Azul e Branco da Costa Central",["#2B4C9B","#F2EFE4"]],["Celeste da Selva Alta",["#7DB7E8","#F2EFE4"]],["Rubro-Negro do Vale dos Vulcões",["#C8382B","#16181A"]],["Vermelho do Vale Sagrado",["#C8382B","#F2EFE4"]],["Rosa do Porto do Pacífico",["#E87FA6","#16181A"]],["Rubro da Serra Central",["#C8382B","#F2C230"]],["Azul da Costa Norte",["#2B4C9B","#F2C230"]]]],
 ["Bolívia",77,[["Celeste do Altiplano",["#7DB7E8","#F2EFE4"]],["Aurinegro dos Yungas",["#F2C230","#16181A"]],["Azul dos Vales",["#2B4C9B","#F2EFE4"]],["Verde do Oriente Boliviano",["#1F8A4C","#F2EFE4"]],["Celeste do Chaco Boliviano",["#7DB7E8","#16181A"]],["Violeta da Montanha de Prata",["#6B3FA0","#F2EFE4"]],["Rubro da Chiquitania",["#C8382B","#F2EFE4"]],["Alvirrubro do Lago Sagrado",["#F2EFE4","#C8382B"]]]],
 ["Venezuela",77,[["Vinho do Ávila",["#7A1F2B","#16181A"]],["Aurinegro dos Andes Venezuelanos",["#F2C230","#16181A"]],["Azul do Lago",["#2B4C9B","#F2EFE4"]],["Vermelho do Litoral Central",["#C8382B","#F2EFE4"]],["Azul do Orinoco",["#2B4C9B","#F2C230"]],["Alvinegro dos Llanos Altos",["#F2EFE4","#16181A"]],["Alvirrubro da Serra Nevada do Norte",["#F2EFE4","#C8382B"]],["Laranja do Caribe Sul",["#E8772E","#16181A"]]]]];
const SAN=SAC.reduce((a,k)=>a+k[2].length,0);
SACOLD.concat(SAC).forEach(k=>k[2].forEach(c=>{COL[c[0]]=c[1]}));
const SAMAP={};SACOLD.forEach((k,i)=>k[2].forEach((c,j)=>{SAMAP[c[0]]=SAC[i][2][j][0]}));
function saRename(car){if(!car.sa)return;let n=0;car.sa.forEach(k=>k.clubs.forEach(c=>{const nw=SAMAP[c.n];if(!nw)return;if(c.sq)c.sq.slots.concat(c.sq.bench||[]).forEach(p=>{if(p&&p.country===c.n)p.country=nw});if(k.champ===c.n)k.champ=nw;c.n=nw;n++}));if(n)car.shop=null}
function getSA(car){if(car.sa&&car.saN===SAN)return car.sa;if(!car.sa)car.sa=[];
  SAC.forEach(([pais,t,L])=>{let k=car.sa.find(x=>x.pais===pais);if(!k){k={pais,t,champ:null,clubs:[]};car.sa.push(k)}
    L.forEach(([n],i)=>{if(!k.clubs.some(c=>c.n===n))k.clubs.push({n,pl:"HS",r:rd(t+2-i*1.1+R(-1,1))})})});car.saN=SAN;return car.sa}
function saTag(car){getSA(car).forEach(k=>k.clubs.forEach(c=>{if(c.sq)c.sq.slots.concat(c.sq.bench).forEach(p=>{if(p&&!p.nat)p.nat=k.pais})}))}
const saFind=(car,n)=>{for(const k of getSA(car)){const c=k.clubs.find(x=>x.n===n);if(c)return c}return extFind(car,n)};
function saYear(car){saList(car).forEach(k=>{const o=k.clubs.map(c=>[c,c.r+(Math.random()+Math.random()-1)*5]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);k.champ=o[0].n;
  o.forEach((c,i)=>{c.r=rd(clamp(c.r+(i===0?1:0)-(i===o.length-1?1:0)+(Math.random()<.3?R(-1,1):0),k.t-5,k.t+6));c.top=i<2;c.sq=evolveSq(car,c,getSq(car,c),-1)})});saTag(car)}
function saShop(car){const sh=carShop(car),n=3+Math.floor((stOf(car).olh-1)/4);if(!sh.sa)sh.sa=forClubs(car).flatMap(({c,pais})=>{const q=getSq(car,c);return shuf(q.slots.concat(q.bench)).slice(0,n).map(p=>({pais,club:c.n,id:p.id}))});
  return sh.sa.map(x=>{const c=saFind(car,x.club),q=c&&getSq(car,c),p=q&&q.slots.concat(q.bench).find(k=>k.id===x.id);return p?{pais:x.pais,club:x.club,p,st:q.slots.includes(p)}:null}).filter(Boolean)}
const moralTxt=m=>m>=2.5?"nas alturas":m>=1?"boa":m>-1?"normal":m>-2.5?"baixa":"no chão";
/* sketch 48: a moral pelo resultado e pela atuação ficou mais fraca (VRES, era 0,8); o que você fala no vestiário entra por vPost (js/vestiario.js) */
const VRES=0.5;
function carMoral(S,M){const res=M.league?(M.gf>M.ga?1:M.gf<M.ga?-1:0):(M.win?1:-1),L=vPlayed(S,M),on=new Set(L.map(p=>p.id)),out=S.res||[],mgk=mgrOf(S.car).k,b0={};let up=0,dn=0;
  const cpt=typeof capP==="function"?capP(S):null,lid=res<0&&cpt&&L.includes(cpt)&&perfOf(cpt)==="Líder"&&(cpt.moral||0)>=1;
  squad(S).forEach(p=>{const m=p.ms||{};let v=0;b0[p.id]=p.moral||0;
    if(on.has(p.id)){v+=res*VRES*(lid&&p!==cpt?0.6:1);if(m.g)v+=0.6;if(p.nota>=7.5)v+=0.5;else if(p.nota&&p.nota<=5.2)v-=0.5;if(p.trait==="Frio")v*=0.5}
    else v-=out.includes(p)?0.5:0.25;
    p.moral=clamp(((p.moral||0)+v)*(on.has(p.id)?1:0.7),-5,5)});
  vPost(S,M,res,mgk);
  squad(S).forEach(p=>{if(p.moral>b0[p.id]+0.01)up++;else if(p.moral<b0[p.id]-0.01)dn++});
  return {up,dn}}
/* ---- sketch 31: contratos, treino, empréstimo, ídolos, técnico, seleção e recordes ---- */
RULES.nat=RULES.copa;
[["Chile",["#C8382B","#F2EFE4","#2B4C9B"]],["Paraguai",["#C8382B","#F2EFE4","#2B4C9B"]],["Equador",["#F2C230","#2B4C9B","#C8382B"]],["Peru",["#C8382B","#F2EFE4","#C8382B"]],["Venezuela",["#7A1F2B","#F2C230"]],["Bolívia",["#1F8A4C","#F2C230","#C8382B"]]].forEach(([n,c])=>{if(!COL[n])COL[n]=c});
const natOf=p=>p.nat||"Brasil";
const ctNew=p=>{const a=p.age||25;return a>=33?R(1,2):a>=30?R(2,3):R(3,5)};
let IDF=1;const IDT=[100,220,400],IDN=["","Querido da torcida","Ídolo do clube","Lenda do clube"];
const idPts=p=>rd((typeof pfOf==="function"&&pfOf(p)==="L"?1.3:1)*(IDF*((p.gp||0)+2*((p.cg||0)+(p.sg||0)))+15*(p.tit||0)+5*(p.yrs||0)));
const IDY=[0,3,6];const idolOf=p=>{const x=idPts(p),y=p.yrs||0;return x>=IDT[2]&&y>=IDY[2]?3:x>=IDT[1]&&y>=IDY[1]?2:x>=IDT[0]?1:0};
const NTT=[60,160],NTN=["","Jogador de seleção","Ídolo da seleção","Lenda da seleção"];
const natPts=p=>3*(p.nc||0)+4*(p.ng||0)+40*(p.nt||0);
const natTier=p=>{const x=natPts(p);return x>=NTT[1]?3:x>=NTT[0]?2:(p.nc||0)>0?1:0};
const plog=(p,y,t)=>{(p.log=p.log||[]).push([y,t]);if(p.log.length>16)p.log.shift()};
/* técnico: status pela reputação e história no clube atual */
/* sketch 44, reputação: peso por divisão no que soma, tetos por currículo e os limiares do que usa a reputação. Tudo num lugar só. */
const REPW=[1,0.7,0.5,0.35],REPCAPS=[8,13,17,19,30],REPNAT=11,REPOF2=4,REPFOR=[5,10,15],REPACC=0.03,REPSAL=20;
/* degrau do currículo: 0 nunca treinou na 1ª divisão; 1 já treinou; 2 tem título de liga ou copa na 1ª; 3 tem 1 título continental; 4 tem 2 (libera nível mundial).
   Título continental = Copa Continental de clubes com o clube que você treina, ou título com a Seleção. */
function repStep(car){const H=car.hist||[],nk=H.filter(h=>h.kc).length+(((car.nat||{}).hist)||[]).filter(h=>h.won).length;
  return nk>=2?4:nk===1?3:H.some(h=>h.d===0&&(h.pos===1||h.cup))?2:(car.div===0||H.some(h=>h.d===0))?1:0}
const repCap=car=>REPCAPS[repStep(car)];
const REPNEXT=["falta treinar na primeira divisão","falta um título de liga ou de copa na primeira divisão","falta um título continental","falta o segundo título continental, que libera o nível mundial",""];
const repInfo=car=>{const s=repStep(car);return {s,cap:REPCAPS[s],next:REPNEXT[s]}};
function repAdd(car,x){car.rep=clamp((car.rep||0)+x,-10,repCap(car));return car.rep}
const MGT=[[20,"Classe mundial"],[14,"Consagrado"],[8,"Respeitado"],[3,"Promissor"],[-99,"Em começo de carreira"]];
const mgrPts=car=>(car.hist||[]).filter(h=>h.club===car.me).reduce((a,h)=>a+1+(h.up?2:0)+(h.pos===1?3:0)+(h.cup?3:0)+(h.kc?5:0)+(h.km?6:0),0);
function mgrOf(car){const rep=car.rep||0,pts=mgrPts(car),cl=pts>=15?2:pts>=8?1:0,wc=rep>=20;
  return {tier:MGT.find(x=>rep>=x[0])[1],wc,cl,pts,k:1+(wc?0.25:rep>=14?0.1:0)+(cl===2?0.25:cl===1?0.1:0)}}
function carFix(S){const car=S.car;if(!car)return;S.vs=S.vs||{sa:0,ws:0,nw:0};if(!car.vst){squad(S).forEach(p=>{perfOf(p);p.pk=1});car.vst=1} // sketch 48: save antigo já conhece o elenco que tem
  car.loans=car.loans||[];car.hall=car.hall||[];car.rec=car.rec||{};car.wal=car.wal||0;car.pfin=car.pfin||{};if((car.rep||0)>repCap(car))car.rep=repCap(car);grpOf(car);if(S.season&&S.season.ko&&S.season.ko.nac)amReg(S.season.ko.nac.br);Object.values(car.grp.cups||{}).forEach(K=>amReg(K.br));(car.grp.big||[]).forEach(b=>amReg([b.opp]));if(car.pais&&car.pais!=="BR")squad(S).forEach(p=>{if(p.nat==null)p.nat=natK(car.pais,p)});car.nat=car.nat||{on:false,hist:[]};(car.nat.hist||[]).forEach(h=>{if(NATOLD[h.t])h.t=NATOLD[h.t]});if(car.natEnd&&NATOLD[car.natEnd.t])car.natEnd.t=NATOLD[car.natEnd.t];if(car.natRun&&car.natRun.nat&&NATOLD[car.natRun.nat.t])car.natRun.nat.t=NATOLD[car.natRun.nat.t];if(!car.train)car.train="eq";IDF=car.len==="curta"?1:0.45;
  let stint=0;for(let i=(car.hist||[]).length-1;i>=0&&car.hist[i].club===car.me;i--)stint++;let idn=0;
  squad(S).forEach(p=>{if(p.ct==null)p.ct=ctNew(p);if(p.yrs==null)p.yrs=(p.gp0||0)>0?clamp(rd(p.gp0/18),1,Math.max(1,stint)):0;
    const t=idolOf(p);p.idb=[0,0,1,2][t]+(natTier(p)>=3?1:0);idn+=t>=3?2:t>=2?1:0});car.idN=idn}
/* treino da semana */
/* sketch 62: todo treino ganha de um lado e paga do outro (o ganho é maior). Equilibrado é a escolha segura, sem custo.
   ent: entrosamento em % (negativo = custo); sta: cansaço mais lento neste jogo (negativo = cansa mais rápido); fin: gol por chance;
   atk/def: ataque e defesa neste jogo; fis: o físico tira fôlego agora (sta0) e dá cansaço mais lento no PRÓXIMO jogo (nxt).
   O manager (mgrOf) e o CT multiplicam só o ganho. trainGrow: o treino puxa um atributo ao longo da temporada. */
const TRN={eq:["Equilibrado"],of:["Ofensivo"],df:["Defensivo"],tat:["Tático"],fin:["Finalização"],fis:["Físico"]};
const TRNI={eq:"i10/icones-treino-1",of:"i12/treino-of",df:"i12/treino-df",tat:"i10/icones-treino-3",fin:"i10/icones-treino-4",fis:"i10/icones-treino-2"};
function trainFx(car){const k=TRN[car.train]?car.train:"eq",m=mgrOf(car).k*(1+0.03*(stOf(car).ct-1));
  const x={k,ent:0,sta:0,fin:0,atk:0,def:0,sta0:0,nxt:0};
  if(k==="eq"){x.ent=0.4*m;x.sta=0.04*m;x.fin=0.015*m}
  else if(k==="of"){x.atk=0.06*m;x.def=-0.02}
  else if(k==="df"){x.def=0.06*m;x.atk=-0.02}
  else if(k==="tat"){x.ent=1.3*m;x.sta=-0.07}
  else if(k==="fin"){x.fin=0.08*m;x.ent=-0.3}
  else if(k==="fis"){x.sta0=0.05;x.nxt=0.3*m}
  return x}
const pn=v=>{const a=Math.round(Math.abs(v)*10)/10;return (a>=10||a%1===0?Math.round(a):f1(a))+"%"};
const trainGC=x=>{const g=[],c=[];
  if(x.atk)(x.atk>0?g:c).push("ataque "+(x.atk>0?"+":"-")+pn(x.atk*100));if(x.def)(x.def>0?g:c).push("defesa "+(x.def>0?"+":"-")+pn(x.def*100));
  if(x.ent)(x.ent>0?g:c).push("entrosamento "+(x.ent>0?"+":"-")+pn(x.ent));if(x.sta)(x.sta>0?g:c).push("o time cansa "+pn(x.sta*100)+(x.sta>0?" mais devagar":" mais rápido"));
  if(x.fin)g.push("gol por chance +"+pn(x.fin*100));if(x.sta0)c.push("entra neste jogo com "+pn(x.sta0*100)+" menos fôlego");if(x.nxt)g.push("no próximo jogo o time cansa "+pn(x.nxt*100)+" mais devagar");
  return {g,c}};
const trainTxt=x=>{const {g,c}=trainGC(x);return (g.length?"ganha "+g.join(", "):"")+(c.length?"; paga: "+c.join(", "):"")};
/* saída de jogador do elenco e galeria de ídolos */
function dropP(S,id){const z=S.slots.find(z=>z.p&&z.p.id===id),gk=(squad(S).find(p=>p.id===id)||{pos:[""]}).pos[0]==="GOL";
  if(z){const fit=b=>ovrAt(b,z.pos)+(canPlay(b,z.pos)?8:0)-((z.pos==="GOL")!==(b.pos[0]==="GOL")?50:0),c=S.bench.map((b,k)=>[b,k]).filter(x=>x[0]).sort((x,y)=>fit(y[0])-fit(x[0]))[0];z.p=c?c[0]:null;if(c)S.bench[c[1]]=null}
  else{const i=S.bench.findIndex(b=>b&&b.id===id);if(i>=0)S.bench[i]=null;else S.res=(S.res||[]).filter(b=>b.id!==id)}
  relFill(S,gk)}
/* sketch 49: vendeu, liberou ou emprestou alguém dos relacionados? O melhor de quem estava de fora entra no lugar (titular sem substituto no banco, ou vaga aberta no banco).
   Goleiro sai, goleiro entra, se houver. Prefere quem pode jogar (sem lesão nem suspensão). */
function relFill(S,gk){const R=S.res=S.res||[],ok=p=>!(p.unav>0),take=p=>{R.splice(R.indexOf(p),1);return p};
  S.slots.forEach(z=>{if(z.p||!R.length)return;const fit=b=>ovrAt(b,z.pos)+(canPlay(b,z.pos)?8:0)-((z.pos==="GOL")!==(b.pos[0]==="GOL")?50:0)+(ok(b)?20:0);z.p=take(R.slice().sort((x,y)=>fit(y)-fit(x))[0]);z.hole=false});
  S.bench.forEach((b,k)=>{if(b||!R.length)return;const hasGk=S.bench.some(x=>x&&x.pos[0]==="GOL"),sc=p=>p.ovr+(ok(p)?20:0)+(gk&&!hasGk&&p.pos[0]==="GOL"?40:0);S.bench[k]=take(R.slice().sort((x,y)=>sc(y)-sc(x))[0])})}
function hallAdd(car,p,why){const t=idolOf(p),nt=natTier(p);if(t<1&&nt<2)return;
  (car.hall=car.hall||[]).push({n:p.name,pos:p.pos[0],club:car.me,y:car.year,gp:p.gp||0,cg:(p.cg||0)+(p.sg||0),tit:p.tit||0,yrs:p.yrs||0,t,nt,nc:p.nc||0,ng:p.ng||0,why,ap:p.ap?p.ap.n:undefined,ret:t>=3?1:undefined});if(car.hall.length>40)car.hall.shift()}
function idolGone(S,p,why){const car=S.car,t=idolOf(p);hallAdd(car,p,why);
  if(t>=2){const mc=car.world.flat().find(c=>c.n===car.me);mc.fans=clamp((mc.fans||1)-0.03*(t-1),.5,2.5);return " A torcida não gostou de ver "+(t>=3?"uma lenda":"um ídolo")+" sair e encolheu "+3*(t-1)+"%."}return ""}
/* renovação de contrato */
function renAsk(S,p){const car=S.car,a=p.age||25,sh=(p.gs||0)/Math.max(1,car.played||1),t=idolOf(p);
  const r=a>=33?-0.15:clamp(Math.round((0.1+Math.max(0,p.dv||0)*0.04+(sh>=0.6?0.1:0)+(p.ovr>=DIVT[car.div]+4?0.1:0)+(p.sad?0.15:0)-(t>=2?0.1:0))*20)/20,0,a>=31?0.1:0.6);
  const mx=a>=33?2:a>=30?3:5;return {id:p.id,raise:r,mn:a>=33?1:2,mx,yrs:Math.min(mx,4)}}
const renYrs=x=>{const mn=x.mn||2,mx=x.mx||5,L=[];for(let y=mn;y<=mx;y++)L.push(y);return L};
const renRaise=x=>x.raise<0?x.raise:Math.max(0,x.raise+0.05*(x.yrs-3));
const renList=S=>(S.car.ren||[]).map(x=>({x,p:squad(S).find(p=>p.id===x.id)})).filter(y=>y.p);
function renAns(S,id,ok){const car=S.car,x=(car.ren||[]).find(r=>r.id===id),p=squad(S).find(q=>q.id===id);car.ren=(car.ren||[]).filter(r=>r.id!==id);if(!x||!p)return "";
  if(x.ac){if(ok){p.wf=wage(p)*(1+x.raise);p.nra=0;return p.name+" ganhou o aumento e passa a receber "+money(wage(p))+" por ano."}p.nra=1;return p.name+" ficou sem o aumento e começa a temporada insatisfeito: rende 4% menos até o fim do ano."}
  if(ok){p.wf=wage(p)*(1+renRaise(x));p.ct=x.yrs;p.sad=false;return p.name+" renovou por "+pl(x.yrs,"ano","anos")+" e passa a ganhar "+money(wage(p))+" por ano."}
  txPrep(S);dropP(S,id);if(S.base)saveBase(S);return p.name+" saiu de graça, sem render nada ao clube."+idolGone(S,p,"saiu no fim do contrato")}
function carWin(S){const car=S.car;car.ren=[];car.phase="win";car.win=mkWindow(S)}
/* empréstimo */
const LOANMAX=4,LOANAGE=23;
function loanOk(S,p){const sq=squad(S);return (p.age||25)>LOANAGE?"Só dá para emprestar jogador de até "+LOANAGE+" anos.":!S.season||!winInfo(S).open?"Janela fechada. Empréstimo só com a janela aberta.":(S.car.loans||[]).length>=LOANMAX?"Você já tem "+LOANMAX+" jogadores emprestados.":sq.length<=MINSQ?"O elenco não pode ficar com menos de "+MINSQ+" jogadores.":p.pos[0]==="GOL"&&sq.filter(x=>x.pos[0]==="GOL").length<2?p.name+" é o único goleiro do elenco.":""}
function loanDest(car){const d=Math.min(LD,car.div+1),my=car.world.flat().find(c=>c.n===car.me),L=car.world[d].filter(c=>c.n!==car.me&&(d>car.div||c.r<my.r));return (L.length?pick(L):pick(car.world[d].filter(c=>c.n!==car.me))).n}
function carLoan(S,id){const car=S.car,p=squad(S).find(x=>x.id===id);if(!p)return "Jogador não encontrado.";const er=loanOk(S,p);if(er)return er;
  txPrep(S);dropP(S,id);if(S.base)saveBase(S);const club=loanDest(car);car.loans=car.loans||[];car.loans.push({p,club,y:car.year});car.bids=(car.bids||[]).filter(b=>b.id!==id);car.lastLoan=club;return ""}
/* recordes */
function carRec(S,M){idoMatch(S,M);const car=S.car,r=car.rec=car.rec||{},d=M.gf-M.ga,y=car.year,o=M.opp.name,c=car.me;
  if(d>0&&(!r.bw||d>r.bw.gf-r.bw.ga||(d===r.bw.gf-r.bw.ga&&M.gf>r.bw.gf)))r.bw={gf:M.gf,ga:M.ga,o,y,c};
  if(d<0&&(!r.wl||d<r.wl.gf-r.wl.ga))r.wl={gf:M.gf,ga:M.ga,o,y,c};
  r.ws=M.win===true?(r.ws||0)+1:0;if(r.ws>(r.wsB||0)){r.wsB=r.ws;r.wsY=y}
  r.ub=M.win===false?0:(r.ub||0)+1;if(r.ub>(r.ubB||0)){r.ubB=r.ub;r.ubY=y}
  squad(S).forEach(p=>{const g=(p.ms||{}).g||0;if(g>=2&&(!r.pg||g>r.pg.g))r.pg={n:p.name,g,o,y}})}
function carRecY(S,me,top,d){const car=S.car,r=car.rec=car.rec||{},c=car.me;
  if(!r.pts||me.pts>r.pts.v)r.pts={v:me.pts,y:car.year,d,c,len:car.len};
  if(top&&top.sg&&(!r.sg||top.sg>r.sg.g))r.sg={n:top.name,g:top.sg,y:car.year,c};
  squad(S).forEach(p=>{const g=(p.cg||0)+(p.sg||0);if(g>((r.tg||{}).g||0))r.tg={n:p.name,g,c};if((p.gp||0)>((r.tj||{}).j||0))r.tj={n:p.name,j:p.gp,c}})}
function idolNews(S,ap){const car=S.car,out=[];squad(S).forEach(p=>{const t=idolOf(p),n=natTier(p);
  if(t>(p.idl||0)){p.idl=t;if(t>=2){apGive(S,p,t);if(ap&&p.ap)ap.push(p.id)}plog(p,car.year,"virou "+IDN[t].toLowerCase()+(t>=2&&p.ap?", apelido "+p.ap.n:""));out.push(p.name+" virou "+IDN[t].toLowerCase()+(t>=2&&p.ap?" e ganhou o apelido "+p.ap.n:""))}
  if(n>(p.ntl||0)){p.ntl=n;if(n>=2){plog(p,car.year,"virou "+NTN[n].toLowerCase());out.push(p.name+" virou "+NTN[n].toLowerCase())}}});carFix(S);return out}
/* seleção: quem é convocado, ano simulado e torneio com você no comando */
const NQ={GOL:3,ZAG:4,LAT:4,VOL:3,MEI:4,PON:2,ATA:3},NQ1={GOL:1,ZAG:2,LAT:2,VOL:1,MEI:2,PON:2,ATA:1};
const NATC=[["Argentina","HS",0],["Uruguai","HS",-1],["Colômbia","HS",-2],["Chile","HS",-3],["Equador","HS",-3],["Paraguai","HS",-3],["Peru","HS",-4],["Venezuela","HS",-5],["Bolívia","HS",-6]];
const NATW=[["França","FR",0.5],["Espanha","HS",0],["Alemanha","DE",0],["Argentina","HS",0],["Inglaterra","EN",-1],["Itália","IT",-1],["Holanda","NL",-1],["Portugal","PT",-1],["Uruguai","HS",-2],["Croácia","EE",-2],["Dinamarca","DK",-3],["Colômbia","HS",-3],["México","HS",-4],["Japão","JP",-4],["Nigéria","AF",-4]];
const NATS=wc=>wc==="fd"?["jogo 1","jogo 2"]:(wc===true||wc==="wm")?["oitavas","quartas","semifinal","final"]:(wc==="ln"||wc==="cc")?["semifinal","final"]:["quartas","semifinal","final"];
const natKind=y=>["wm","ln","cont","cc"][((y%4)+4)%4];
const natName=y=>({wm:"Taça Mundial das Nações",ln:"Liga das Seleções",cont:"Copa Continental de Seleções",cc:"Copa dos Campeões Continentais"})[natKind(y)]; // sketch 45 e 108: nomes nossos
const NATOLD={"Copa do Mundo":"Taça Mundial das Nações","Copa América":"Copa Continental de Seleções","Mundial de Seleções":"Taça Mundial das Nações"},natDa=t=>(/^Mundial/.test(t)?"do ":"da ")+t,natNa=t=>(/^Mundial/.test(t)?"no ":"na ")+t;
const natDue=S=>!!(S.car&&S.car.nat&&S.car.nat.on&&!(S.car.natEnd&&S.car.natEnd.y===S.car.year)&&(typeof natIn==="function"?natIn(S.car):S.car.year%2===0));
function natPool(S){const car=S.car,T=S.season,L=squad(S).map(p=>({p,club:car.me,mine:true})),seen=new Set(T?T.tab.map(r=>r.name):[]);
  if(T)T.tab.forEach(r=>{if(r.team)r.team.roster.slots.concat(r.team.roster.bench).forEach(p=>L.push({p,club:r.name}))});
  car.world.forEach(D=>D.forEach(c=>{if(c.n===car.me||seen.has(c.n)||!sqOk(c.sq))return;c.sq.slots.concat(c.sq.bench).forEach(p=>L.push({p,club:c.n}))}));
  (car.loans||[]).forEach(x=>L.push({p:x.p,club:x.club,mine:true}));
  Object.values(car.ext||{}).forEach(e=>e.w[0].forEach(c=>{if(sqOk(c.sq))c.sq.slots.concat(c.sq.bench).forEach(p=>L.push({p,club:c.n}))}));
  const pos={};if(T&&car.div===0)standing(T).forEach((r,i)=>{pos[r.me?car.me:r.name]=i});
  L.forEach(x=>{const k=pos[x.club],g=x.p.sg||0;x.b=(k==null?0:k===0?3:k<3?2:k<6?1:0)+(g>=18?2:g>=10?1:0)});
  return L.filter(x=>x.p&&natOf(x.p)==="Brasil")}
function natPick(S){const L=natPool(S).sort((a,b)=>b.p.ovr+b.b-a.p.ovr-a.b),cnt={},out=[];
  L.forEach(x=>{const k=x.p.pos[0];if((cnt[k]||0)<NQ[k]){cnt[k]=(cnt[k]||0)+1;x.st=cnt[k]<=NQ1[k];out.push(x)}});return out}
function natYear(S){const car=S.car,played=!!(car.natEnd&&car.natEnd.y===car.year),tour=!played&&(typeof natIn==="function"?natIn(car):car.year%2===0),wc=car.year%4===0,out={called:[],t:null};
  let games=0,won=false;
  if(tour){const st=NATS(natKind(car.year)),n=st.length;let k=0;while(k<n&&Math.random()<0.58)k++;won=k===n;games=Math.min(n,k+1);out.t={n:natName(car.year),won,st:won?"campeão":"caiu "+(st[k]==="semifinal"||st[k]==="final"?"na ":"nas ")+st[k]}}
  natPick(S).forEach(x=>{const p=x.p,tc=tour?(x.st?games:Math.floor(games/2)):0,c=(x.st?R(2,4):R(0,2))+tc;if(!c)return;
    const g=pois(({ATA:0.45,PON:0.3,MEI:0.15,VOL:0.05,LAT:0.04,ZAG:0.04,GOL:0}[p.pos[0]]||0)*clamp((p.a.FIN||50)/85,0.5,1.2)*c),first=!(p.nc>0);
    p.nc=(p.nc||0)+c;p.ng=(p.ng||0)+g;if(won&&tc)p.nt=(p.nt||0)+1;
    if(x.mine){if(first)plog(p,car.year,"primeira convocação para a Seleção");if(won&&tc)plog(p,car.year,"campeão da "+out.t.n+" com a Seleção");out.called.push({n:p.name,c,g,first,tot:p.nc})}});
  squad(S).forEach(p=>{const n=natOf(p);if(n==="Brasil")return;const k=SAC.find(x=>x[0]===n)||(kt=>kt&&[n,kt.T[0]])(Object.values(CT).find(x=>x.n===n));if(!k||p.ovr<k[1]+2)return;const c=R(2,5),g=pois(0.15*c),first=!(p.nc>0);
    p.nc=(p.nc||0)+c;p.ng=(p.ng||0)+g;if(first)plog(p,car.year,"primeira convocação para a seleção de "+n);out.called.push({n:p.name,c,g,first,tot:p.nc,pais:n})});
  return out}
function natBuild(S){const car=S.car,nk=natKind(car.year),wc=nk==="wm",N=newRun(S.form,S.ins,"nat");N.offer=null;N.spin=false;
  N.res=natPick(S).map(x=>{const q=JSON.parse(JSON.stringify(x.p));return Object.assign(q,{sta:100,unav:0,why:"",hurt:false,injN:0,sat:false,moral:0,sad:false,yc:0,nota:6,ms:MS(),left:false,gone:false,sg:0,gp:0,gp0:0,tc:0,tg:0,idb:0,mine:!!x.mine,clubN:x.club,country:"Brasil"})});
  autoXI(N);
  const xi=N.slots.filter(z=>z.p).reduce((a,z)=>a+ovrAt(z.p,z.pos),0)/11,src=shuf(nk==="cont"?NATC:NATW).sort((a,b)=>a[2]-b[2]),seg=wc?[[0,5],[5,9],[9,12],[12,15]]:(nk==="ln"||nk==="cc")?[[3,8],[0,4]]:[[0,4],[4,7],[7,9]];
  N.nat={t:natName(car.year),wc,k:nk,y:car.year,stage:0,xi,log:[],opps:seg.map(([a,b],i)=>{const c=pick(src.slice(a,b));return {n:c[0],pl:c[1],r:clamp(rd(xi+c[2]+i*0.5-2.5+[0,0.5,1.5][car.dif||0]),60,97)}})};
  return N}
function natOppOf(N){const e=N.nat.opps[N.nat.stage],O=mkOppFrom([e.n,"",e.r,e.pl],e.r);O.name=e.n;O.key=e.n;O.ent=8;O.roster={slots:O.slots.map(s=>s.p),bench:O.bench.slice()};return O}
function natTally(N,M){const on=N.slots.filter(z=>z.p&&!z.abs).map(z=>z.p).concat(N.bench.concat(N.sent||[]).filter(b=>b&&(b.left||(N.sent||[]).includes(b))));
  on.forEach(p=>{p.tc=(p.tc||0)+1;p.tg=(p.tg||0)+((p.ms||{}).g||0)});N.nat.log.push({o:M.opp.name,gf:M.gf,ga:M.ga,pens:M.pens||"",win:!!M.win})}
function natFinish(S,N){const car=S.car,nt=N.nat,n=nt.log.length,last=nt.log[n-1],won=!!(last&&last.win&&n===nt.opps.length),by={},st=NATS(nt.k||nt.wc);natPool(S).forEach(x=>{by[x.p.id]=x.p});
  squad(N).forEach(q=>{const p=by[q.id];if(!p)return;const first=!(p.nc>0)&&q.tc>0;p.nc=(p.nc||0)+(q.tc||0);p.ng=(p.ng||0)+(q.tg||0);if(won)p.nt=(p.nt||0)+1;
    if(q.mine){if(first)plog(p,car.year,"primeira convocação para a Seleção");if(won)plog(p,car.year,"campeão "+natDa(nt.t)+" com a Seleção")}});
  const N0=car.nat=car.nat||{on:true,hist:[]},stx=won?"campeão":"caiu "+(st[n-1]==="semifinal"||st[n-1]==="final"?"na ":"nas ")+st[n-1];
  N0.hist=N0.hist||[];N0.hist.push({y:car.year,t:nt.t,won,st:stx});N0.bad=!won&&n===1?(N0.bad||0)+1:0;
  const dr0=won?(nt.wc?6:(nt.k==="ln"||nt.k==="cc")?2:3):n===1?-1.5:n===nt.opps.length?1:0,rp0=car.rep||0;repAdd(car,dr0);const dr=Math.round((car.rep-rp0)*10)/10;
  const fired=N0.bad>=2;if(fired){N0.on=false;N0.bad=0;N0.firedY=car.year}
  car.natEnd={y:car.year,t:nt.t,won,st:stx,log:nt.log,dr,fired,mine:squad(N).filter(q=>q.mine&&q.tc).map(q=>({n:q.name,c:q.tc,g:q.tg||0}))};delete car.natRun;return car.natEnd}

function recTx(car,k,p,v){const r=car.rec=car.rec||{};if(!r[k]||v>r[k].v)r[k]={n:p.name,v,y:car.year}}
/* ---- visão de elenco: reposição por posição e análise de venda ---- */
function depthOf(S,pos,ex){const st=new Set(S.slots.filter(z=>z.p).map(z=>z.p.id));return squad(S).filter(q=>q.id!==ex&&!st.has(q.id)&&canPlay(q,pos)).sort((a,b)=>ovrAt(b,pos)-ovrAt(a,pos))}
function sellView(S,p,price){const car=S.car,z=S.slots.find(x=>x.p&&x.p.id===p.id),pos=z?z.pos:p.pos[0],pn=POSN[pos].toLowerCase(),L=depthOf(S,pos,p.id),rep=L[0],val=cval(p),a=p.age||25,out=[],t=idolOf(p);
  let v=0; // 0 pode vender, 1 só repondo, 2 segura
  if(z){const me=rd(ovrAt(p,pos));if(!rep){v=2;out.push("É titular de "+pn+" e você não tem ninguém para a vaga. Vendendo, alguém joga improvisado até você contratar.")}
    else{const d=me-rd(ovrAt(rep,pos));if(d>=4){v=1;out.push("É titular de "+pn+". O reserva é "+rep.name+" ("+rd(ovrAt(rep,pos))+"), "+d+" pontos abaixo: o time sente se você não repuser.")}
      else if(d>=2){v=1;out.push("É titular de "+pn+". O reserva é "+rep.name+" ("+rd(ovrAt(rep,pos))+"), "+d+" pontos abaixo: perde um pouco, mas dá para segurar.")}
      else out.push("É titular de "+pn+", mas "+rep.name+" ("+rd(ovrAt(rep,pos))+") entra no mesmo nível.")}}
  else{const st=S.slots.filter(x=>x.pos===pos&&x.p).length;if(!L.length&&st){v=1;out.push("É reserva, mas é o único que cobre a posição de "+pn+". Sem ele, lesão ou suspensão ali vira improviso.")}else out.push("É reserva de "+pn+(L.length?", e ainda sobram "+L.length+" para a posição ("+L.slice(0,2).map(q=>q.name+" "+rd(ovrAt(q,pos))).join(", ")+").":"."))}
  if(p.pos[0]==="GOL"&&squad(S).filter(q=>q.pos[0]==="GOL").length<=2){v=Math.max(v,1);out.push("Você ficaria com um goleiro só.")}
  if(price!=null){const k=price/val-1;out.push(k>=0.25?"A oferta é boa: "+rd(k*100)+"% acima do que ele vale.":k>=0.05?"A oferta está um pouco acima do valor dele.":k>-0.05?"A oferta é o valor dele, sem prêmio.":"A oferta está abaixo do que ele vale.");if(k>=0.4&&v===1)out.push("Com esse dinheiro dá para repor e ainda sobra.")}
  if(isProm(p)){v=Math.max(v,1);out.push("É promessa: ainda deve subir e valer mais.")}else if(a>=30)out.push("Tem "+a+" anos: o valor dele só cai daqui para a frente.");
  if(p.ct!=null&&p.ct<=1)out.push("O contrato acaba este ano. Se não vender agora, na virada ele pede aumento ou sai de graça.");
  if(t>=2)out.push("É "+IDN[t].toLowerCase()+": a torcida encolhe "+3*(t-1)+"% se ele sair.");
  if(squad(S).length<=MINSQ+1)out.push("O elenco está no limite mínimo.");
  return {v,txt:["Pode vender","Só vale se você repuser","Melhor segurar"][v],out,pos}}

/* ---- técnico e dono (sketch 38): bolso pessoal, salário, renda por convocado, comprar clube e quebra ----
   Números de calibragem, todos aqui:
   SALK e SALE: salário por ano = SALK * (cota do clube)^SALE * multiplicador de reputação (1 a 1,8)
   SALB: bônus sobre o salário (meta, acesso, título da liga, copa nacional, continental, mundial)
   PAYG: por jogo de jogador seu em seleção. PAYT: por jogador seu campeão com a seleção. PAYC: por comandar a Seleção (fixo, título)
   CLUBK: preço do clube = CLUBK * cota * (1 + 1% por nível de estrutura) * raiz da torcida; acima de PBIG (R$ mi) só PSOFT do excedente conta (priceK). SELLK: fração do preço ao vender. BROKEK: fração na venda forçada
   OWNDRAW: retirada máxima do dono no fim do ano, sobre o lucro da temporada */
const SALK=0.07,SALE=0.6,SALB={goal:.25,up:.5,liga:.5,cup:.3,kc:1,km:1},PAYG=0.004,PAYT=0.02,PAYC=[0.03,0.1],CLUBK=2.4,SELLK=0.9,BROKEK=0.6,OWNDRAW=0.5,BUYMIN=3,PBIG=20,PSOFT=0.5;
const priceK=v=>v<=PBIG?v:PBIG+(v-PBIG)*PSOFT; // sketch 43: acima de PBIG (R$ mi) o preço cresce pela metade, pra clube grande ficar alcançável
const buyOk=car=>(car.hist||[]).length>=BUYMIN; // só compra clube quem já fechou BUYMIN temporadas de carreira
const cotaC=c=>18*wage({ovr:c.r})*0.9;
const salMult=car=>1+clamp(car.rep||0,0,REPSAL)/REPSAL*0.8; // sketch 44: chega no teto de 1,8 com reputação 20 (era 30), pra compensar a reputação mais lenta
const salAt=(car,c)=>c?SALK*Math.pow(cotaC(c),SALE)*salMult(car):0;
const isOwner=car=>!!(car&&car.own&&car.own.n===car.me);
const salOf=car=>isOwner(car)?0:salAt(car,carClub(car));
const clubFind=(car,n)=>car.world.flat().find(c=>c.n===n)||extFind(car,n);
function clubPrice(car,c,d){const v0=clamp(rd(1+(3-d)*2+(8-carRank(car.world,d,c.n))/5),1,9),st=STK.reduce((a,k)=>a+(((c.st&&c.st[k])||v0)-1),0);return priceK(CLUBK*cotaC(c)*(1+0.01*st)*Math.sqrt(c.fans||1))}
function saleList(car,nd,withCur){const L=[],add=(c,d,cur)=>{if(c&&!L.some(x=>x.n===c.n))L.push({n:c.n,d,price:clubPrice(car,c,d),cur:!!cur})},cheap=(d,k)=>pick(car.world[d].filter(c=>c.n!==car.me).sort((a,b)=>clubPrice(car,a,d)-clubPrice(car,b,d)).slice(0,k));
  if(withCur)add(carClub(car),nd,true);add(cheap(LD,5),LD);if(LD>=1)add(cheap(LD-1,6),LD-1);if(nd<LD-1)add(cheap(nd,6),nd);return L}
function carPayEnd(S,o){const car=S.car,pf=car.pfin=car.pfin||{},out={pay:null,own:null,sale:[],broke:false};car.wal=car.wal||0;
  const called=(o.natN&&o.natN.called)||[],ne=car.natEnd&&car.natEnd.y===car.year?car.natEnd:null,names=new Set(called.map(c=>c.n));(ne?ne.mine:[]).forEach(c=>names.add(c.n));
  const ng=called.reduce((a,c)=>a+c.c,0)+(ne?ne.mine.reduce((a,c)=>a+c.c,0):0),won=!!((o.natN&&o.natN.t&&o.natN.t.won)||(ne&&ne.won)),nch=won?called.filter(c=>!c.pais).length||(ne?ne.mine.length:0):0;
  const nat=PAYG*ng+PAYT*nch,natc=ne?PAYC[0]+(ne.won?PAYC[1]:0):0,base=o.owner?0:salOf(car);
  const bon=base*((o.pos<=o.goal?SALB.goal:0)+(o.up?SALB.up:0)+(o.pos===1?SALB.liga:0)+(o.cup?SALB.cup:0)+(o.kc?SALB.kc:0)+(o.km?SALB.km:0));
  car.wal+=nat+natc+bon;pf.nat=nat;pf.natc=natc;pf.bon=bon;out.pay={sal:pf.sal||0,nat,natc,bon,ncall:names.size,ng};
  if(o.owner){const c=carClub(car),price=clubPrice(car,c,o.nd),profit=car.cash0!=null?car.cash-car.cash0:0;
    if(car.cash<0&&car.own.warn&&!car.ol){const debt=-car.cash,get=Math.max(0,price*BROKEK-debt);car.wal+=get;car.own=null;car.cash=0;car.hist[car.hist.length-1].broke=true;out.broke=true;out.own={broke:true,get,debt}}
    else{car.own.warn=car.cash<0?car.year:0;out.own={profit,draw:car.cash>0&&profit>0?Math.min(OWNDRAW*profit,car.cash):0,warn:car.own.warn,price}}}
  if(!isOwner(car))out.sale=saleList(car,o.nd,!o.fired&&!out.broke);
  return out}
/* compra: o clube atual mantém o elenco; outro clube segue o caminho de um convite (elenco novo por sorteio). Devolve o S que vale daqui em diante */
function ownBuy(S,i){const car=S.car,e=car.end,x=e&&(e.sale||[])[i];if(!x||!buyOk(car)||(car.wal||0)<x.price-1e-9)return null;car.wal-=x.price;const ow={n:x.n,y:car.year+1,paid:x.price,warn:0};
  if(x.cur){car.own=ow;e.offers=[];e.sale=[];e.own={just:true,price:x.price};return S}
  const N=carJoin(S,{n:x.n,d:x.d});N.car.own=ow;return N}
function ownSell(S){const car=S.car,e=car.end;if(!e||!isOwner(car))return false;const price=clubPrice(car,carClub(car),car.div),debt=Math.max(0,-car.cash),get=Math.max(0,price*SELLK-debt);
  car.wal=(car.wal||0)+get;car.own=null;if(car.cash<0)car.cash=0;e.own={sold:true,get,debt};e.offers=carOffers(car,car.div,false,true);e.sale=saleList(car,car.div,false);grpSaleFix(car);return true}
function ownDraw(S){const car=S.car,e=car.end,o=e&&e.own;if(!o||!isOwner(car)||!(o.draw>0)||o.drawn)return 0;const v=Math.min(o.draw,Math.max(0,car.cash));car.cash-=v;car.wal=(car.wal||0)+v;o.drawn=v;return v}
function ownPut(S,k){const car=S.car;if(!isOwner(car))return 0;const v=(car.wal||0)*({q:.25,h:.5,a:1}[k]||0);if(!(v>0))return 0;car.wal-=v;car.cash+=v;if(car.cash>=0){car.own.warn=0;if(car.end&&car.end.own)car.end.own.warn=0}return v}

/* ---- países (sketch 40): Brasil, Argentina e sete países da Europa, cada um com a sua pirâmide ----
   car.pais é o país onde você treina e car.world é a pirâmide dele. As outras ficam em car.ext[código].w.
   DIVN, DIVT e LD (índice da última divisão) são globais trocados por setCtry, chamado em carCols.
   Fora do seu país só a 1ª divisão guarda elenco (é o que aparece no mercado, na Continental e na Seleção);
   as divisões de baixo guardam só a força do clube, pra o save não estourar. */
const DN3=["1ª divisão","2ª divisão","3ª divisão"];
/* sketch 76: continentes. AA = Copa Afro-Asiática (Arábia, Catar, Marrocos). Europa leva 3 por país, Américas 2, Afro-Ásia 8 (são só 3 países). */
const coN=co=>co==="AA"?8:co==="EU"?3:2,coOpp=co=>co==="EU"?"SA":"EU",coNm=co=>co==="EU"?"Copa Elite Europa":co==="AA"?"Copa Elite Afro-Asiática":"Copa Elite Sul-Americana";
const CT={BR:{n:"Brasil",em:"no Brasil",co:"SA",T:[84,78,73,68],dn:["Série A","Série B","Série C","Série D"],pl:"CR"},
 AR:{n:"Argentina",em:"na Argentina",co:"SA",T:[83,77],pl:"HS",pp:["do Pampa Úmido","da Patagônia","do Rio da Prata","dos Andes","de Cuyo","do Chaco","do Litoral Argentino","da Mesopotâmia","do Paraná Baixo","da Terra do Fogo","do Noroeste","das Serras de Córdoba","do Delta","da Puna","do Comahue","dos Vales Calchaquis","da Baía Branca","do Iguaçu Sul"]},
 EN:{n:"Inglaterra",em:"na Inglaterra",co:"EU",T:[88,81,75],pl:"EN",pp:["do Tâmisa","das Midlands","da Costa Norte","do Canal","dos Pântanos","das Colinas do Oeste","do Porto Velho","da Cornualha","do Vale do Severn","dos Lagos","do Estuário","das Docas","da Fronteira Norte","do Mar do Norte","dos Montes Peninos","de Kent Alto","da Baía de Leste","do Vale do Trent"]},
 ES:{n:"Espanha",em:"na Espanha",co:"EU",T:[87,80],pl:"HS",pp:["da Meseta","do Mediterrâneo","dos Pirineus","da Costa Cantábrica","do Vale do Ebro","da Andaluzia Alta","das Astúrias","do Levante","da Serra Nevada","do Guadalquivir","da Mancha Alta","das Ilhas Baleares","da Galícia Norte","do Estreito","da Costa do Sol","de Aragão Velho","do Douro Alto","da Extremadura"]},
 IT:{n:"Itália",em:"na Itália",co:"EU",T:[86,79],pl:"IT",pp:["dos Apeninos","do Adriático","do Tirreno","da Lagoa Vêneta","do Vale do Pó","dos Alpes do Sul","da Costa Lígure","do Vesúvio","da Ilha do Sul","das Colinas Toscanas","do Lácio Antigo","da Planície Padana","do Mar Jônico","das Dolomitas","da Riviera","do Etna","da Calábria Alta","do Lago Maior"]},
 DE:{n:"Alemanha",em:"na Alemanha",co:"EU",T:[86,79],pl:"DE",pp:["do Reno","da Baviera Alta","do Ruhr","da Floresta Negra","do Elba","do Báltico","dos Alpes Bávaros","da Saxônia Baixa","do Meno","do Danúbio","da Vestfália","do Mar do Leste","da Turíngia","do Mosela","do Harz","da Suábia","do Sarre","da Francônia"]},
 FR:{n:"França",em:"na França",co:"EU",T:[85,78],pl:"FR",pp:["do Sena","da Provença","da Bretanha","do Ródano","dos Alpes Franceses","da Normandia","do Loire","da Gasconha","da Alsácia","da Córsega","do Languedoc","da Champanhe","da Borgonha","do Garona","da Lorena","da Costa Azul","da Picardia","do Maciço Central"]},
 PT:{n:"Portugal",em:"em Portugal",co:"EU",T:[82,76],pl:"PT",pp:["do Minho","do Tejo","do Alentejo","do Algarve","das Beiras","do Douro","da Estremadura","dos Açores","da Madeira","do Ribatejo","de Trás-os-Montes","do Sado","do Mondego","da Serra da Estrela","do Litoral Norte","da Costa de Prata","do Vouga","do Guadiana"]},
 NL:{n:"Holanda",em:"na Holanda",co:"EU",T:[82,76],pl:"NL",pp:["da Frísia","do Mar do Norte Baixo","dos Diques","do Reno Baixo","da Zelândia","do Brabante","dos Pôlderes","da Holanda do Norte","do Mosa","da Guéldria","dos Canais","do Limburgo","das Dunas","da Drente","do IJssel","de Utreque Alto","do Flevo","dos Moinhos"]}};
const CTO=["BR","AR","EN","ES","IT","DE","FR","PT","NL"];
/* sketch 106: tamanho real das ligas (clubes por divisão) e 3 divisões em todo país */
const CTN={BR:[20,20,20,20],AR:[20,20,20,20],EN:[20,24,24,24],ES:[20,22,20,20],IT:[20,20,20,20],DE:[18,18,20,20],FR:[18,18,18,18],PT:[18,18,18,18],NL:[18,20,18,18]};
const lnSz=(code,d)=>((CTN[code||"BR"]||[])[d])||16;

const ctOf=car=>CT[(car&&car.pais)||"BR"]||CT.BR;
const divNm=(k,d)=>{const kt=CT[k||"BR"]||CT.BR;return (kt.dn||DN3)[d]};
function setCtry(car){const kt=ctOf(car);DIVT=kt.T;DIVN=kt.dn||DN3.slice(0,kt.T.length);LD=DIVT.length-1;KN.cont[0]=coNm(kt.co);try{LNS=(car.world&&car.world[car.div]&&car.world[car.div].length)||16}catch(e){}}
function getExt(car){const me=car.pais||"BR";car.ext=car.ext||{};CTO.forEach(k=>{if(k!==me&&!car.ext[k])car.ext[k]={w:mkWorld(k),champ:null}});return car.ext}
function extFind(car,n){for(const e of Object.values(car.ext||{}))for(const L of e.w){const c=L.find(x=>x.n===n);if(c)return c}return null}
const natK=(k,p)=>k==="BR"||p.id%8===0?"Brasil":CT[k].n;
const natTag=(c,p)=>{if(c&&c.k&&p&&p.nat==null)p.nat=natK(c.k,p);return p};
const saList=car=>getSA(car).filter(k=>k.pais!=="Argentina");
const forClubs=car=>saList(car).flatMap(k=>k.clubs.map(c=>({c,pais:k.pais}))).concat(CTO.filter(k=>getExt(car)[k]).flatMap(k=>car.ext[k].w[0].map(c=>({c,pais:CT[k].n}))));
const forPais=car=>saList(car).map(k=>k.pais).concat(CTO.filter(k=>getExt(car)[k]).map(k=>CT[k].n));
function extSq(car){const X=getExt(car);Object.keys(X).forEach(k=>{X[k].w.forEach((L,d)=>L.forEach(c=>{if(d>0&&!c.keep){delete c.sq;return}const q=getSq(car,c);q.slots.concat(q.bench).forEach(p=>{if(p&&p.nat==null)p.nat=natK(k,p)})}))})}
function swapTo(car,code){const old=car.pais||"BR";getExt(car);if(!car.ext[code])return;car.ext[old]={w:car.world,champ:null};car.world=car.ext[code].w;delete car.ext[code];car.pais=code;car.shop=null;car.world.forEach(L=>L.forEach(c=>{c.fans=c.fans||1}));setCtry(car)}
/* sketch 45: clube amador da copa tem cores tiradas do próprio nome (sempre as mesmas), registradas ao criar a chave e ao abrir o save (carFix) */
const amCol=n=>{let h=0;for(let i=0;i<n.length;i++)h=(h*31+n.charCodeAt(i))>>>0;const cs=Object.values(CCOL);return cs[h%cs.length]};
const amReg=L=>{(L||[]).forEach(e=>{if(e&&e.am&&!COL[e.n])COL[e.n]=amCol(e.n)});return L};
function cupFill(car,L){const kt=ctOf(car),lo=DIVT[LD]-7-(3-LD)*3,pp=kt.pp||CPL0,seen=new Set(L.map(x=>x.n));let g=0;
  if(L.length>64)L=L.filter(x=>x.n===car.me).concat(L.filter(x=>x.n!==car.me).sort((a,b)=>b.r-a.r)).slice(0,64);while(L.length<64&&g++<2000){const n=pick(["Alvorada","Ferroviário","União","Esportiva","Juventude","Comercial","Industrial","Recreativo"])+" "+pick(pp);if(seen.has(n))continue;seen.add(n);L.push({n,r:lo+R(-3,2),pl:kt.pl,am:1})}return amReg(L)}
function contField(car){const co=ctOf(car).co,X=getExt(car);
  let f=Object.keys(X).filter(k=>CT[k].co===co).flatMap(k=>X[k].w[0].slice().sort((a,b)=>b.r-a.r).slice(0,coN(co)).map(c=>({n:c.n,pl:c.pl||"CR",r:c.r,sa:1})));
  if(co==="SA")f=f.concat(saList(car).flatMap(k=>k.clubs.slice().sort((a,b)=>b.r-a.r).slice(0,2)).map(c=>({n:c.n,pl:"HS",r:c.r,sa:1})));
  return shuf(f).slice(0,15)}
function mundField(car){const co=coOpp(ctOf(car).co),X=getExt(car);
  let L=Object.keys(X).filter(k=>CT[k].co===co).map(k=>X[k].w[0].slice().sort((a,b)=>b.r-a.r)[0]).map(c=>({n:c.n,pl:c.pl||"CR",r:c.r,sa:1}));
  if(co==="SA")L=L.concat(saList(car).map(k=>k.clubs.slice().sort((a,b)=>b.r-a.r)[0]).map(c=>({n:c.n,pl:"HS",r:c.r,sa:1})));
  return L.sort((a,b)=>b.r-a.r).slice(0,3)}
/* convite de outro país: só pra quem fez um bom ano e já tem nome (reputação 8 ou mais) */
function forOffer(car){if((car.rep||0)<REPFOR[0]||Math.random()>0.6)return null;const X=getExt(car),k=pick(Object.keys(X)),W=X[k].w,d=car.rep>=REPFOR[1]?0:W.length-1,L=W[d].slice().sort((a,b)=>b.r-a.r),c=pick(car.rep>=REPFOR[2]?L.slice(0,8):L.slice(6)),rank=L.indexOf(c)+1;
  return {n:c.n,d,rank,goal:goalOf(rank),x:k}}
/* virada de ano fora do seu país: tabela resumida, acesso e queda, elencos envelhecem e se renovam, e os clubes negociam entre si */
function extYear(car){const X=getExt(car);Object.keys(X).forEach(code=>{const e=X[code],T=CT[code].T,last=e.w.length-1;
    const order=e.w.map((L,k)=>grpOrd(car,code,k,L)||L.map(c=>[c,c.r+(Math.random()+Math.random()+Math.random()-1.5)*5]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]));
    order.forEach(L=>L.forEach((c,i)=>{c.r+=(i<4?1:0)-(i>L.length-5?1:0)+(Math.random()<.4?R(-1,1):0)}));e.champ=order[0][0].n;e.chs=order.map(L=>L[0]&&L[0].n);
    const ups=[],downs=[];for(let k=0;k<last;k++){downs[k]=order[k].slice(order[k].length-UPN);ups[k+1]=order[k+1].slice(0,UPN)}
    e.w=order.map((L,k)=>L.filter(c=>!(downs[k]||[]).includes(c)&&!(ups[k]||[]).includes(c)).concat(ups[k+1]||[],downs[k-1]||[]));
    e.w.forEach((L,k)=>L.forEach(c=>{c.r=rd(clamp(c.r,T[k]-6,T[k]+(k===0?9:6)))}));
    e.w[0].forEach((c,i)=>{c.top=i<5;c.sq=evolveSq(car,c,getSq(car,c),-1)});e.w.slice(1).forEach(L=>L.forEach(c=>{if(c.keep)c.sq=evolveSq(car,c,getSq(car,c),-1);else delete c.sq}))});
  extSq(car);worldMoves(car)}
function worldMoves(car){const pool=Object.values(car.ext||{}).flatMap(e=>e.w[0]).filter(c=>sqOk(c.sq)),news=[];
  for(let g=0;g<60&&news.length<8&&pool.length>1;g++){const a=pick(pool),b=pick(pool);if(a===b||b.r<a.r+2)continue;
    const x=a.sq.slots.map((p,i)=>({p,i})).filter(y=>y.p.pos[0]!=="GOL").sort((y,z)=>z.p.ovr-y.p.ovr)[0],sb=mkSlots(b.sq.form,null),j=b.sq.slots.findIndex((q,i)=>sb[i].pos===x.p.pos[0]&&q.ovr<x.p.ovr);if(j<0)continue;
    const sa=mkSlots(a.sq.form,null);b.sq.slots[j]=x.p;a.sq.slots[x.i]=natTag(a,mkRep(a.n,sa[x.i].pos,a.r+R(-3,1),R(20,25),a.pl));news.push(x.p.name+" ("+x.p.ovr+") trocou o "+a.n+" pelo "+b.n)}
  car.wnews=news}
/* ---- sketch 50: ídolo, apelido e lenda; card em 6 níveis ----
   Feitos guardados no jogador (todos opcionais, save antigo abre sem eles):
   p.fg gols em final, p.fj finais jogadas, p.fw finais ganhas, p.acs acessos, p.art artilharias do elenco, p.dsv defesas difíceis (goleiro).
   p.ap = {n: apelido, t: 2 ídolo / 3 lenda, i: índice no banco, own: escrito pelo jogador, y: ano, cl: clube}.
   O banco de apelidos é nosso: nada de apelido de craque real. Quem escreve o próprio também passa pela lista APBAN. */
function idoMatch(S,M){const car=S.car,T=S.season;if(!car||!T||!M)return;const ev=T.cal[T.step];if(!ev)return;
  const K=KN[ev.type],fin=K&&ev.stage===K[1].length-1;
  S.slots.map(z=>z.p).concat(S.bench).forEach(p=>{if(!p||!p.ms)return;const m=p.ms;
    if(m.sv)p.dsv=(p.dsv||0)+m.sv;
    const jog=S.slots.some(z=>z.p===p&&!z.abs)||p.left;
    if(fin&&jog){p.fj=(p.fj||0)+1;if(M.win===true)p.fw=(p.fw||0)+1;if(m.g)p.fg=(p.fg||0)+m.g}})}
function idoYear(S,up,top){squad(S).forEach(p=>{if(up&&(p.gp||0)-(p.gp0||0)>0)p.acs=(p.acs||0)+1});if(top&&(top.sg||0)>=5)top.art=(top.art||0)+1}
/* região do clube: "Alvinegro das Docas" vira "das Docas" */
const apReg=c=>{const m=/\s(d[aoe]s?)\s(.+)$/.exec(c||"");return m?m[1]+" "+m[2]:""};
const APPOS={GOL:["o Paredão","a Muralha","o Gato","o Goleiro de Aço"],ZAG:["o Xerife","o Zagueirão","o Cadeado","o Leão da Área"],LAT:["o Foguete","o Motorzinho","o Trem","o Corredor"],
  VOL:["o Pulmão","o Cão de Guarda","o Guardião do Meio","o Incansável"],MEI:["o Maestro","o Cérebro","o Pé de Seda","o Relojoeiro"],PON:["o Raio","o Bailarino","o Liso","o Ponteiro Veloz"],ATA:["o Canhão","o Faro de Gol","o Artilheiro","o Pé Calibrado"]};
const APATR={VEL:"o Foguete",PAS:"o Pé de Seda",FIN:"o Pé Calibrado",MAR:"o Cadeado",FIS:"o Tanque",AER:"o Cabeça de Aço",GOL:"o Paredão"};
/* apelidos de craques de verdade: não entram nem escritos à mão */
const APBAN=["fenomeno","rei","rei do futebol","baixinho","imperador","animal","divino","galinho","bruxo","pele","mago","kaiser","pibe","pulga","bombardeiro","principe","fenômeno","pelé","príncipe","el pibe","la pulga","sao marcos","são marcos","cabecinha de ouro","cabeca de ouro","cabeça de ouro","dinamite","rei dos gols"];
function apCands(car,p,t){const reg=apReg(car&&car.me),pos=p.pos[0],L=[],add=x=>{if(x&&!L.includes(x))L.push(x)},w=x=>reg?x+" "+reg:x;
  const top=Object.keys(p.a||{}).filter(k=>k!=="GOL"||pos==="GOL").sort((a,b)=>p.a[b]-p.a[a])[0];
  if(t>=3){if((p.fg||0)>=2)add("o Dono das Finais");else if((p.fg||0)===1)add("o Homem da Final");
    if((p.acs||0)>=2)add("o Homem dos Acessos");if((p.tit||0)>=4)add("o Colecionador de Taças");if((p.art||0)>=2)add("o Artilheiro Eterno");
    if(pos==="GOL"&&(p.dsv||0)>=40)add("o Anjo da Guarda");if((p.yrs||0)>=10)add(w("o Eterno"));if((p.cg||0)+(p.sg||0)>=100)add("o Centenário");
    add(w("a Lenda"))}
  if(top)add(w(APATR[top]));(APPOS[pos]||APPOS.MEI).forEach(x=>add(w(x)));
  if(t<3&&(p.fg||0)>=1)add("o Homem da Final");return L}
function apGive(S,p,t){const car=S.car,L=apCands(car,p,t);if(!L.length)return;const i=t>=3?0:((p.id*7)>>>0)%Math.min(L.length,3);
  p.ap={n:L[i],t,i,own:false,y:car.year,cl:car.me}}
function apRoll(S,id){const p=squad(S).find(x=>x.id===id);if(!p||!p.ap)return "";const L=apCands(S.car,p,p.ap.t);if(L.length<2)return "Não há outro apelido no banco para ele.";
  let i=(p.ap.own?-1:p.ap.i)+1;if(L[i%L.length]===p.ap.n)i++;i%=L.length;p.ap.i=i;p.ap.n=L[i];p.ap.own=false;return ""}
const apClean=s=>String(s==null?"":s).replace(/[<>"'`]/g,"").replace(/\s+/g," ").trim();
const apNorm=s=>apClean(s).toLowerCase().replace(/^(o|a|el|la|il|le|der)\s+/,"");
function apSet(S,id,txt){const p=squad(S).find(x=>x.id===id);if(!p||!p.ap)return "Jogador sem apelido.";const s=apClean(txt);
  if(s.length<2)return "Escreva o apelido com pelo menos 2 letras.";if(s.length>28)return "Apelido com no máximo 28 letras.";
  if(APBAN.includes(apNorm(s))||APBAN.includes(s.toLowerCase()))return "Esse apelido é de um craque de verdade. Escolha outro.";
  p.ap.n=s;p.ap.own=true;return ""}
/* card em 6 níveis: lenda > ídolo > promessa > ouro > prata > bronze */
const TIERS=["bronze","prata","ouro","promessa","idolo","lenda"],TIERN={bronze:"Bronze",prata:"Prata",ouro:"Ouro",promessa:"Promessa",idolo:"Ídolo",lenda:"Lenda"},TIERO=[70,80];
function cardTier(p){const t=p.age!=null&&p.yrs!=null?idolOf(p):0;if(p.leg||t>=3)return "lenda";if(t>=2)return "idolo";if(p.pot!=null&&isProm(p))return "promessa";return p.ovr>=TIERO[1]?"ouro":p.ovr>=TIERO[0]?"prata":"bronze"}
const tierSnap=S=>{const o={};squad(S).forEach(p=>{o[p.id]=cardTier(p)});return o};
function tierUps(S,b){const out=[];squad(S).forEach(p=>{const a=b[p.id],n=cardTier(p);if(a&&a!==n&&TIERS.indexOf(n)>TIERS.indexOf(a))out.push({id:p.id,from:a,to:n})});return out}

/* ---- sketch 53: identidade de nomes (doc claude/prancheta-nomes-identidade-v1.md) ----
   Clube = nome oficial (várias fontes, por país) + apelido (bicho ou símbolo, nunca de clube real) + sigla de 3 letras + símbolo do escudo.
   Só vale pra mundo novo (carreira nova). Save antigo segue com os nomes de antes. */
const NMB={
 BR:{c:["Serra Alta","Barra Nova","Ribeirão Dourado","Pedra Branca do Sul","Vila Serrana","Santa Aurora","São Bento das Águas","Lagoa Funda","Cachoeira Alta","Morro Azul","Campina Velha","Vale do Sossego","Pontal das Garças","Areia Branca do Norte","Porto das Pedras","Boa Vista do Mato","Itaguaçu da Serra","Rio das Antas Novo","Capão Redondo do Sul","Ponte Alta do Leste","Salto Grande do Oeste","Tabuleiro Verde","Três Barras do Norte","Bom Retiro da Mata","Cruz das Almas Novas","Mirante do Sol","Varjão do Oeste","Arraial do Sul","Ipanguaçu Velho","Taboca"],
  t:["Esporte Clube {c}","Atlético {c}","União {c}","Operário de {c}","Ferroviário de {c}","Sport Club {c}","Grêmio {c}","Associação Atlética {c}","Comercial de {c}","Independente de {c}","Bandeirante de {c}","Clube Atlético {c}","Sociedade Esportiva {c}"],
  x:["Fraternal Futebol Clube","Olímpico Futebol Clube","Concórdia Esporte Clube","Esperança Futebol Clube","Aurora Futebol Clube","Independência Esporte Clube","Primavera Atlético Clube","Harmonia Futebol Clube","Progresso Esporte Clube","Liberdade Futebol Clube","Alvorada Esporte Clube","Palmares Esporte Clube","Jequitibá Futebol Clube","Ipê Amarelo Esporte Clube","Aroeira Futebol Clube","Buritis Esporte Clube","Jacarandá Futebol Clube","Mangue Seco Futebol Clube","Praia Clube da Enseada","Porto Azul Futebol Clube","Atlântico da Enseada","Maré Alta Esporte Clube","Lusitano Futebol Clube","Helênico Futebol Clube","Nipônico Esporte Clube","Ítalo Brasileiro Futebol Clube","Hispano Esporte Clube","Tecelagem Futebol Clube","Metalúrgico Esporte Clube","Portuário Futebol Clube","Bancários Esporte Clube","Ceramista Futebol Clube","Cafeeiro Esporte Clube","Estivadores Futebol Clube","Vila Operária Futebol Clube","Bela Aurora Esporte Clube","Vila Serrana Futebol Clube","Cometa Futebol Clube","Farol do Norte Esporte Clube","Sertanejo Futebol Clube"]},
 EN:{c:["Ashbury","Millbrook","Stonebridge","Kingsmoor","Wrexley","Thornfield","Easthaven","Coldwater","Oakhurst","Redcastle","Fairport","Westmere","Blackmoor","Highcliffe","Bramwell","Elmstead","Hollowford","Northgate","Saltmarsh","Ravensby","Copperton","Larkhill","Dunmere","Greywater"],
  t:["{c} Rovers","{c} United","{c} Town","{c} Athletic","{c} Wanderers","{c} Albion","{c} City","Sporting {c}","{c} Rangers","{c} Harriers"],x:["Ironworks Athletic","Dockers United","Railway Wanderers","Mariners Football Club","Saint Aldric's","Old Collegians"]},
 ES:{c:["Villaverde Alta","Torrealba","San Ramiro","Castellar del Río","Montealto","Valdeoro","Peñaclara","Riosol","Santa Brígida del Mar","Alcalá Nueva","Fuentesol","Robledal","Miramar del Norte","Hontanar","Cuevas del Sol","Losares"],
  t:["Real {c}","Deportivo {c}","Unión {c}","Racing de {c}","Sporting de {c}","Club Deportivo {c}","Atlético {c}","Recreativo {c}","Gimnástica de {c}"],x:["Ferroviaria Club","Unión Minera","Atlético Portuario"]},
 IT:{c:["Valdoria","Montecchio Alto","Roccabella","San Vito del Lago","Castelverde","Borgonuovo","Fiumara","Torrebianca","Collefiorito","Pietralunga Nuova","Sanmarzano","Lagonero","Campofiore","Marenzo"],
  t:["AC {c}","US {c}","Virtus {c}","Pro {c}","Audace {c}","Sporting {c}","Atletico {c}","{c} Calcio","Polisportiva {c}"],x:["Aurora Calcio","Fortitudo","Libertas","Concordia Calcio","Juvenilia"]},
 DE:{c:["Waldbach","Hohenberg","Rosental","Brückheim","Talburg","Kronfeld","Lindenhain","Ostermoor","Steinach am See","Eichtal","Bergheide","Moorbach","Falkenau","Sonnwald"],
  t:["SV {c}","FC {c}","Eintracht {c}","Viktoria {c}","Fortuna {c}","1. FC {c}","TuS {c}","SC {c} 09","VfL {c}","Germania {c}"],x:["Sportfreunde Talburg","Union 1921","Rot-Weiß Kronfeld"]},
 FR:{c:["Saint-Clairval","Montrivage","Beaufort-sur-Mer","Valcourt","Rochebelle","Pontmarin","Clairmont-le-Lac","Bellerive","Sainte-Odile","Haut-Sauvage","Mireval","Port-Doré"],
  t:["Olympique de {c}","AS {c}","Stade {c}","FC {c}","Racing {c}","US {c}","Sporting {c}","Étoile de {c}"],x:["Union Sportive Ouvrière","Stade Maritime"]},
 PT:{c:["Vila Formosa","Ribeira Alta","Portomar","Alcoreira","Monte Claro","São Brás da Ribeira","Vale Fundo","Torres Brancas","Póvoa do Sol","Lagos de Cima","Pinhal Novo do Norte","Serra Dourada"],
  t:["Sporting de {c}","Académico de {c}","Desportivo de {c}","Atlético {c}","União de {c}","Clube Desportivo {c}","Grupo Desportivo {c}","Lusitano de {c}"],x:["Operário Lusitano","Marítimo da Ribeira"]},
 NL:{c:["Waterveld","Dijkhaven","Molendam","Rietveen","Oosterhoek","Brugwijk","Zandvoort Noord","Heidebeek","Lindenwaard","Kanaalstad"],
  t:["Sparta {c}","Fortuna {c}","Go Ahead {c}","Quick {c}","VV {c}","SC {c}","Be Quick {c}","Excelsior {c}"],x:["Victoria Noord","Hercules Oost"]},
 AR:{c:["Villa Serrana","Barrio Olmos","Las Acacias","Puerto Bermejo","Villa Esperanza","Los Ombúes","Paso del Molino","Villa Hermosa","Barrio Ferrocarril","Las Lomas del Sur","Villa del Parque Norte","Arroyo Seco Nuevo"],
  t:["Club Atlético {c}","Deportivo {c}","Independiente de {c}","Social y Deportivo {c}","Sportivo {c}","Juventud {c}","Unión {c}","Defensores de {c}","Ferro de {c}"],x:["Talleres Unidos","Atlético Porteño Sur","Estrella del Sur"]}};
/* apelido do clube: [nome, série do símbolo, número do símbolo] (folhas de escudo da Leva 6). Bichos e símbolos sem dono famoso. */
const APC=[["o Farol",1,8],["a Âncora",1,6],["o Vulcão",2,11],["o Touro",2,1],["o Lobo-Guará",2,6],["o Corcel",1,12],["o Martelo",2,7],["a Engrenagem",2,15],["o Carvalho",2,9],["o Jequitibá",1,2],["o Coqueiral",1,13],["a Torre",1,9],["o Navegante",1,16],["o Raio",1,14],["o Sol",1,7],["a Chama",2,3],["o Sino",2,13],["a Bússola",2,2],["a Lua",2,16],["o Trigal",2,8],["a Espada",2,12],["a Chave",2,14],["a Ponte",1,10],["a Montanha",1,4],["a Onda",1,3],["a Coroa",1,15],["o Rio",2,10],["a Garra",2,4]];
/* combinações que lembram clube real: fora do sorteio */
const REALBL=["Esporte Clube Bahia","Esporte Clube Vitória","Grêmio","Sport Club Internacional","Atlético Mineiro","Atlético Paranaense","Atlético Goianiense","Clube Atlético Mineiro","Operário Ferroviário","Juventus","Praia Clube","Esporte Clube Pinheiros","Real Madrid","Real Sociedad","Real Betis","Deportivo La Coruña","Racing de Santander","Sporting de Gijón","Racing Club","Club Atlético Independiente","Independiente","Estrella Roja","Sparta Rotterdam","Fortuna Sittard","Go Ahead Eagles","Excelsior","Olympique de Marseille","Olympique Lyonnais","Racing Strasbourg","Stade Rennais","Sporting Clube de Portugal","Académico de Viseu","Fortuna Düsseldorf","Eintracht Frankfurt","Viktoria Köln","Talleres","Estudiantes"];
const NMCOR={Alvinegro:"Alvinegro",Alviverde:"Alviverde",Tricolor:"Tricolor","Rubro-Negro":"Rubro-Negro",Alvirrubro:"Alvirrubro",Celeste:"Celeste",Auriverde:"Auriverde",Alviazul:"Alviazul",Aurinegro:"Aurinegro","Grená":"Grená",Esmeraldino:"Esmeraldino",Colorado:"Colorado","Azulão":"Azul","Rubro-Verde":"Rubro-Verde",Auriazul:"Auriazul",Alvianil:"Alvianil"};
const NMSTOP=new Set(["de","do","da","dos","das","del","di","la","le","y","e","sur","am","futebol","clube","club","football","esporte","sport","fc","ac","us","sv","sc","vv","tus","vfl","as","1.","calcio","atlético","atletico","athletic","deportivo","sociedade","esportiva","associação","grupo","desportivo","clube"]);
const deac=x=>x.normalize("NFD").replace(/[\u0300-\u036f]/g,"");
function sgOf(n){const w=deac(n).replace(/['’.]/g,"").split(/[\s-]+/).filter(x=>x&&!NMSTOP.has(x.toLowerCase())&&!/^\d+$/.test(x));
  const s=w.length>=3?w[0][0]+w[1][0]+w[2][0]:w.length===2?w[0][0]+w[1].slice(0,2):(w[0]||deac(n)).slice(0,3);return s.toUpperCase().padEnd(3,"X")}
function nmNew(code,seen,used){const B=NMB[code]||NMB.BR;let n,g=0,tp;used.tp=used.tp||new Set();
  /* sketch 84: o mesmo complemento (Swifts, Rovers, Esporte Clube...) não se repete na mesma divisão enquanto houver outro */
  do{tp=null;if(Math.random()<.32&&B.x.length)n=pick(B.x);else{tp=pick(B.t);n=tp.replace("{c}",pick(B.c))}g++}while((seen.has(n)||REALBL.includes(n)||(tp&&used.tp.has(tp)&&g<50))&&g<80);seen.add(n);if(tp)used.tp.add(tp);
  let sg=sgOf(n),k=0;while(used.has(sg)&&k++<20)sg=sg.slice(0,2)+String.fromCharCode(65+((sg.charCodeAt(2)-64+k)%26));used.add(sg);return {n,sg}}
function mkWorld(code){const kt=CT[code||"BR"]||CT.BR,xk=kt===CT.BR?null:{k:code,pl:kt.pl},seen=new Set();NICKON=true;
  return kt.T.map((t,d)=>mkDiv(code,t,seen,xk,lnSz(code,d)))}
function mkDiv(code,t,seen,xk,sz){const L=[],used=new Set(),aps=fyS(APC.slice()),N=sz||NT;for(let i=0;i<N;i++){let c,g=0;do{c=pick(Object.keys(CCOL))}while(L.some(x=>x.c===c)&&g++<60);
    const nm=nmNew(code||"BR",seen,used),ap=aps[i%aps.length],cw=NMCOR[c]||c;L.push(Object.assign({n:nm.n,c,r:rd(t+4-i*8/(N-1)+R(-1,1)),sg:nm.sg,ap:ap[0]+" "+(ap[0].startsWith("a ")?cw.replace(/Negro$/,"Negra").replace(/o$/,"a"):cw),sy:ap[1]+"-"+ap[2]},xk))}return fyS(L)}
/* sketch 61: França, Portugal, Holanda e Argentina ganharam a 2ª divisão. Save antigo recebe a divisão nova ao abrir. */
function worldFix(car){if(!car||!car.world)return;const fix=(code,W)=>{const kt=CT[code];if(!kt||!W||W.length>=kt.T.length)return;const seen=new Set([].concat(...W).map(c=>c.n)),xk=kt===CT.BR?null:{k:code,pl:kt.pl};
    for(let d=W.length;d<kt.T.length;d++)W.push(mkDiv(code,kt.T[d],seen,xk,lnSz(code,d)).map(c=>Object.assign(c,{fans:c.fans||1})))};
  fix(car.pais||"BR",car.world);Object.keys(car.ext||{}).forEach(k=>fix(k,car.ext[k].w))}
/* clube -> sigla, apelido e símbolo, pra tela (escudo, tabela, cabeçalho) */
const CLX={};function clxReg(W){(W||[]).forEach(L=>L.forEach(c=>{if(c.sy)CLX[c.n]={sg:c.sg,ap:c.ap,sy:c.sy}}))}
/* ---- apelido de jogador desde a base ---- */
let NICKON=false;
const NKMAP={"Eduardo": ["Dudu", "Edu"], "José": ["Zé", "Zezinho"], "Leonardo": ["Léo", "Leozinho"], "Rafael": ["Rafinha", "Rafa"], "Guilherme": ["Gui", "Guiga"], "Rodrigo": ["Digão", "Rodriguinho"], "Fernando": ["Nando", "Fernandinho"], "Ricardo": ["Cadu", "Ricardinho"], "Francisco": ["Chico", "Chiquinho"], "Antônio": ["Toninho", "Tonho", "Tonhão"], "Alexandre": ["Xandão", "Xande"], "Vinícius": ["Vini", "Vinição"], "Matheus": ["Teteu", "Matheuzinho"], "Henrique": ["Rique", "Henricão"], "Gabriel": ["Gabi", "Biel"], "Daniel": ["Dani", "Danielzinho"], "Marcelo": ["Celo", "Marcelinho"], "Wellington": ["Tom", "Welton"], "Washington": ["Tinho"], "Juliano": ["Juju"], "Diego": ["Diguinho", "Diegão"], "Felipe": ["Lipe", "Felipão"], "Emerson": ["Mersinho"], "Miguel": ["Miguelzinho", "Miguelito"], "Arthur": ["Tutu", "Arthurzinho"], "Pedro": ["Pedrinho", "Pedrão"], "Lucas": ["Luquinha", "Lucão"], "Davi": ["Davizinho"], "Samuel": ["Samuca"], "Bernardo": ["Bernardinho", "Bê"], "Heitor": ["Heitinho"], "Joaquim": ["Quim", "Quinzinho"], "Isaac": ["Zaque"], "Nicolas": ["Nico"], "Lucca": ["Luquinha"], "Benício": ["Bené"], "Benjamin": ["Ben", "Benja"], "Gustavo": ["Guga", "Gustavinho"], "Augusto": ["Guto"], "Emanuel": ["Manu"], "Otávio": ["Tavinho"], "Thiago": ["Thiaguinho", "Thiagão"], "Bruno": ["Bruninho", "Brunão"], "Vitor": ["Vitinho", "Vitão"], "Caio": ["Caião"], "Breno": ["Breninho"], "Raul": ["Raulzinho"], "Murilo": ["Murilão"], "Yuri": ["Yurão"], "Valentim": ["Tim"], "Theodoro": ["Téo"], "Tomás": ["Tomzinho"], "Sebastião": ["Tião"], "Bento": ["Bentinho"], "Enzo": ["Enzinho"], "Luan": ["Luanzinho"], "Igor": ["Igão"], "Kaique": ["Kaká"], "Douglas": ["Doug"], "Anderson": ["Dinho", "Andinho"], "Edson": ["Edinho"], "Robson": ["Robinho"], "Marcos": ["Marquinhos", "Marcão"], "Paulo": ["Paulinho", "Paulão"], "Jorge": ["Jorginho"], "Sérgio": ["Serginho"], "Renato": ["Renatinho"], "Márcio": ["Marcinho"], "Ronaldo": ["Naldo", "Ronaldinho"], "Hugo": ["Huguinho"], "Fábio": ["Fabinho", "Fabão"], "André": ["Dedé"], "Gilberto": ["Gil", "Giba"], "Reinaldo": ["Rei", "Naldo"], "Rogério": ["Rogerinho"], "Adriano": ["Didi"], "Wesley": ["Wes"], "Everton": ["Tetê"], "Cristiano": ["Cris"], "João Pedro": ["JP", "Jotapê"], "João Vitor": ["JV", "Jotavê"], "João Miguel": ["Joãozinho"], "João": ["Joãozinho", "Jota"], "Pedro Henrique": ["PH", "Pedrinho"], "Luiz Henrique": ["Luizinho"], "Mohamed": ["Mo"], "Mohammed": ["Mo"], "Muhammad": ["Mo"], "Alexander": ["Alex"], "Christopher": ["Chris"], "Matthew": ["Matt"], "Nicholas": ["Nick"], "Javier": ["Javi"], "Alejandro": ["Álex"], "Ignacio": ["Nacho"], "Santiago": ["Santi"], "Giuseppe": ["Peppe"], "Giovanni": ["Gianni"], "Massimiliano": ["Max"], "Johannes": ["Jo"], "Maximilian": ["Max"], "Sebastián": ["Seba"], "Nicolás": ["Nico"], "Guillermo": ["Guille"]};
const nkm=(f,h)=>{const v=NKMAP[f];return v?v[(h>>>3)%v.length]:""};
const NKORIG=["Baiano","Gaúcho","Paraíba","Mineiro","Paulista","Cearense","Capixaba","Goiano","Potiguar","Maranhão","Alagoano","Carioca"];
function nickBR(f,h){const k=h%10,lo=f.toLowerCase(),cv=/[bcdfgjklmnpqrstvxz][aeo]$/.test(lo);
  if(k<=2){if(/son$/.test(lo))return f.slice(0,-3)+"inho";if(/[gc][oa]$/.test(lo))return f.slice(0,-1).replace(/g$/,"gu").replace(/c$/,"qu")+"inho";if(cv)return f.slice(0,-1)+"inho";return nkm(f,h)||f}
  if(k===3){if(/[^aeiou]os$/.test(lo))return f.slice(0,-2)+"ão";if(cv&&f.length>3)return f.slice(0,-1)+"ão";return nkm(f,h)||f}
  if(k<=5&&NKMAP[f])return nkm(f,h);
  if(k===6)return f+" "+NKORIG[h%NKORIG.length];
  if(k===7)return f+" "+["Júnior","Neto","Filho"][h%3];
  return f}
function nickSet(p,pool){if(!NICKON||p.nk||p.leg)return;p.nk=1;const w=p.name.split(" ");if(w.length<2)return;const f=w[0],h=(Math.random()*4294967296)>>>0;let nk="";
  if(pool==="CR"){if(h%100<34)nk=nickBR(f,h>>>7)}
  else if(typeof nickX==="function"){const x=nickX(p,pool,w,h);if(x.nk&&x.nk!==p.name){p.full=p.name;p.name=x.nk}p.short=x.sh;return}
  if(nk&&nk!==p.name){p.full=p.name;p.name=nk;p.short=nk.split(" ").length>1&&!/Júnior|Neto|Filho|Baiano|Gaúcho|Paraíba|Mineiro|Paulista|Cearense|Capixaba|Goiano|Potiguar|Maranhão|Alagoano|Carioca/.test(nk)?nk.split(" ").pop():nk}}

/* sketch 56: rivais deixam de ser "time sem memória".
   RENT: entrosamento dos rivais em % (elenco que já joga junto; o seu vai de 2 a 9 com os jogos).
   RMK: moral por saldo de resultados nos últimos 5 jogos do rival na liga (vitória +1, derrota -1), teto RMX.
   Calibrado por simulação: time 16ª força da Série C no fácil, jogando sem mexer, cai de 0,9 para cerca de 0,75 ponto por jogo. */
const RENT=[6,6,7],RMK=0.7,RMX=3;
function rivMood(S,O){if(!O||!S.car)return;O.ent=RENT[S.car.dif||0]||6;const T=S.season,r=T&&T.tab?T.tab.find(x=>x.name===O.name):null,fm=r&&r.fm?r.fm:[];
  const e=fm.reduce((a,v)=>a+v,0),m=Math.max(-RMX,Math.min(RMX,e*RMK));O.emb={w:fm.filter(v=>v>0).length,l:fm.filter(v=>v<0).length,n:fm.length,m};
  O.slots.map(z=>z.p).concat(O.bench||[]).forEach(p=>{if(p)p.moral=m})}
function embTxt(O){const e=O&&O.emb;if(!e||!e.n)return "";const t=e.n===1?(e.w?"venceu":e.l?"perdeu":"empatou")+" no último jogo":e.w+(e.w===1?" vitória":" vitórias")+" e "+e.l+(e.l===1?" derrota":" derrotas")+(e.n===1?" no último jogo":" nos últimos "+e.n+" jogos");
  return e.m>=1.4?"Vem embalado: "+t+".":e.m<=-1.4?"Vem em crise: "+t+".":"Momento normal: "+t+"."}

/* sketch 57: pedido de aumento depois de subir de divisão. Depende do perfil: o vaidoso pede sempre que jogou;
   líder e esquentado pedem se foram titulares de verdade; os outros, às vezes, se jogaram muito. Casca grossa e frio não pedem.
   Recusar: o jogador fica, mas começa a temporada insatisfeito (rende 4% menos até o fim do ano). */
function acAsk(S){const car=S.car,h=car.hist&&car.hist[car.hist.length-1];if(!h||!h.up)return [];
  return squad(S).filter(p=>p.ct>0).map(p=>{const pf=perfOf(p),g=p.gs||0;let r=0;
    if(pf==="Vaidoso"&&g>=4)r=0.25;else if((pf==="Líder"||pf==="Esquentado")&&g>=8)r=0.15;else if(!["Casca grossa","Frio"].includes(pf)&&g>=10&&Math.random()<0.25)r=0.1;
    return r?{id:p.id,ac:1,raise:r,yrs:p.ct,pf}:null}).filter(Boolean)}

const ACCN=2; // sketch 60: bônus de acesso em titulares típicos da divisão nova

{const _cr=carRound;carRound=function(S,T,M,ev){const r=_cr.apply(this,arguments);if(M)trainGrow(S);return r}}

/* ---- sketch 65: prêmio do dia (Carreira) ----
   Uma vez por dia do aparelho. Sequência de 7 dias que só anda pra frente: faltar um dia não zera nada, só pausa.
   Dias 1 a 6: dinheiro no caixa, em rodadas de cota de TV (DLYTV). Dia 7: o dobro e moral pro elenco inteiro (DLYMOR). Depois recomeça. */
const DLYTV=[2,2,3,3,4,4,6],DLYMOR=0.6;
const dlyDay=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
function dlyOf(car){return car.dly=car.dly||{last:"",n:0,tot:0}}
function dlyCan(S){const car=S&&S.car;return !!(car&&car.phase==="season"&&S.season&&dlyOf(car).last!==dlyDay())}
function dlyVal(S,k){const car=S.car;return tvOf(car,S.season)*DLYTV[k]}
function dlyClaim(S){if(!dlyCan(S))return "";const car=S.car,D=dlyOf(car),k=D.n%7,v=dlyVal(S,k);car.cash+=v;D.last=dlyDay();D.n=k+1;D.tot=(D.tot||0)+1;
  if(car.fin)car.fin.o=(car.fin.o||0)+v;
  if(k===6)squad(S).forEach(p=>{p.moral=clamp((p.moral||0)+DLYMOR,-5,5)});
  return "Prêmio do dia "+(k+1)+": "+money(v)+" no caixa"+(k===6?" e o elenco inteiro mais animado":"")+"."}
