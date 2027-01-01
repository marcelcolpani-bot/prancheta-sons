/* sketch 69: dinheiro e desafios (sem tela; telas no js/ui-loja.js).
   Moedas (só cosmético), loja, Premium, pacote diário grátis, regras de anúncio, evento da semana e desafio diário.
   Tudo fica no aparelho em localStorage["prancheta-loja"] e vale pra todos os modos.
   No link, anúncio é uma tela de espera e compra com dinheiro é simulada: no app, os mesmos pontos chamam a Google Play. */

/* ---- catálogo: k = tipo (kit camisa, mold moldura, esc escudo, com comemoração); p = preço em moedas; ev = só em evento; prem = só Premium ---- */
const LJC=[
 {id:"kit-ouro",k:"kit",n:"Preto e ouro",c:["#141414","#D4AF37"],p:120},
 {id:"kit-neon",k:"kit",n:"Neon noturno",c:["#16162A","#39E61A"],p:120},
 {id:"kit-creme",k:"kit",n:"Retrô creme",c:["#EFE6CF","#6B1E1E"],p:90},
 {id:"kit-mar",k:"kit",n:"Céu e mar",c:["#7EC8E3","#0B3D91"],p:90},
 {id:"kit-grena",k:"kit",n:"Grená clássico",c:["#6D1A36","#F2EFE4"],p:90},
 {id:"kit-giz",k:"kit",n:"Listras de giz",c:["#2E3B2F","#F5F5F0"],ev:1},
 {id:"kit-sol",k:"kit",n:"Sol de fim de tarde",c:["#F28C28","#3A1F0B"],ev:1},
 {id:"mold-folha",k:"mold",n:"Folha de ouro",p:150},
 {id:"mold-neon",k:"mold",n:"Neon",p:150},
 {id:"mold-giz",k:"mold",n:"Traço de giz",p:100},
 {id:"mold-rel",k:"mold",n:"Relâmpago",ev:1},
 {id:"mold-campo",k:"mold",n:"Gramado",ev:1},
 {id:"mold-prem",k:"mold",n:"Elástico Premium",prem:1},
 {id:"esc-louro",k:"esc",n:"Coroa de louros",p:100},
 {id:"esc-estrela",k:"esc",n:"Estrelas de campeão",p:120},
 {id:"esc-fita",k:"esc",n:"Fita dourada",p:80},
 {id:"esc-fogo",k:"esc",n:"Anel de fogo",ev:1},
 {id:"esc-raio",k:"esc",n:"Raio",ev:1},
 {id:"com-papel",k:"com",n:"Papel picado",c:["#F2C230","#E5484D","#2F80ED","#27AE60","#FFFFFF"],p:80},
 {id:"com-fogos",k:"com",n:"Fogos",c:["#FF4D2E","#FFD23F","#FFFFFF"],p:120,txt:"É GOL!"},
 {id:"com-band",k:"com",n:"Bandeirão",c:["#16261D","#F2C230"],p:100,txt:"BANDEIRÃO NA ARQUIBANCADA"},
 {id:"com-trovao",k:"com",n:"Trovão",c:["#B9C6FF","#FFFFFF","#6E7BFF"],ev:1,txt:"TROVÃO!"},
 {id:"com-chuva",k:"com",n:"Chuva de prata",c:["#D8D8D8","#FFFFFF","#9AA4AE"],ev:1},
 /* sketch 76: pacotes de som. Trocam a música do menu, da central e do gol (o tema da liga fica por baixo). */
 {id:"som-natal",k:"som",n:"Natal no estádio",p:150},
 {id:"som-carna",k:"som",n:"Carnaval na arquibancada",p:150},
 {id:"som-eletro",k:"som",n:"Pista eletrônica",p:150},
 {id:"som-orq",k:"som",n:"Orquestra de final",prem:1},
 /* 23/dez: 5 só do Patrocínio (um por temporada, a partir de 28/dez) e 3 por moedas */
 {id:"som-samba",k:"som",n:"Samba de arquibancada",r:2,pass:1},{id:"som-decisao",k:"som",n:"Noite de decisão",r:2,pass:1},{id:"som-baile",k:"som",n:"Baile da torcida",r:2,pass:1},
 {id:"som-verao",k:"som",n:"Verão na praia",r:2,pass:1},{id:"som-forro",k:"som",n:"Forró da vitória",r:2,pass:1},
 {id:"som-rock",k:"som",n:"Rock de estádio",p:150},{id:"som-flip",k:"som",n:"Fliperama",p:150},{id:"som-lofi",k:"som",n:"Lo-fi do treinador",p:150}
];
const LJK={kit:"Camisas",mold:"Molduras de card",esc:"Escudo",com:"Comemoração de gol",som:"Pacote de som"};
const ljItem=id=>LJC.find(x=>x.id===id);
/* pacotes de moedas com dinheiro de verdade: compra direta, quantidade fixa (nada sorteado). Preço vem da Google Play no app. */
const LJPK=[[120,"pequeno"],[400,"médio"],[1000,"grande"]];
const LJ0=()=>({v:1,mo:40,prem:false,own:[],eq:{},pk:"",ads:{on:true,m:0,c4:0,last:0,jan:[],n:0},dia:{},evt:{wk:"",n:0,done:false,got:[]},duW:{d:"",n:0},log:[]});
const LJK2="prancheta-loja";
let LJS=null; // cópia em memória (o aparelho pode não ter localStorage)
function ljLoad(){if(LJS)return LJS;let d=null;try{d=JSON.parse(localStorage.getItem(LJK2)||"null")}catch(e){logE(e)}LJS=Object.assign(LJ0(),d&&d.v===1?d:{});LJS.ads=Object.assign(LJ0().ads,LJS.ads||{});LJS.evt=Object.assign(LJ0().evt,LJS.evt||{});return LJS}
function ljSave(){try{localStorage.setItem(LJK2,JSON.stringify(LJS))}catch(e){logE(e)}}
const ljOwn=id=>{const it=ljItem(id),L=ljLoad();return !!it&&(L.own.includes(id)||(it.prem&&L.prem))};
function ljAdd(n,why){const L=ljLoad();L.mo=Math.max(0,L.mo+n);L.log.unshift([Date.now(),n,why]);L.log=L.log.slice(0,30);ljSave();return n}
function ljBuy(id){const it=ljItem(id),L=ljLoad();if(!it)return "Item não existe.";if(ljOwn(id))return "Você já tem.";if(it.ev)return "Esse só sai em evento.";if(it.prem)return "Esse vem com o Premium.";
  if(L.mo<it.p)return "Faltam "+(it.p-L.mo)+" moedas.";L.mo-=it.p;L.own.push(id);L.eq[it.k]=id;ljSave();return ""}
function ljEquip(id,k){const L=ljLoad();if(id&&!ljOwn(id))return "Você ainda não tem esse.";if(id)L.eq[ljItem(id).k]=id;else delete L.eq[k];ljSave();return ""}
const ljEq=k=>{const L=ljLoad(),id=L.eq[k];return id&&ljOwn(id)?ljItem(id):null};
/* compra com dinheiro de verdade: no link é simulada (o botão diz isso); no app, chama a cobrança da loja e só entrega depois de confirmada */
const PAY={modo:"teste"};
function payBuy(what){const L=ljLoad();if(what==="prem"){L.prem=true;ljSave();return "Premium ativado (teste, sem cobrança)."}
  const pk=LJPK.find(x=>"mo"+x[0]===what);if(pk){ljAdd(pk[0],"pacote "+pk[1]);return pk[0]+" moedas na conta (teste, sem cobrança)."}return "Compra desconhecida."}
function payUndo(){const L=ljLoad();L.prem=false;ljSave();return "Premium desligado (só existe no teste)."}

/* ---- pacote diário grátis: uma vez por dia; moedas ou um item que você ainda não tem. É grátis, então pode ter sorte (nunca é vendido) ---- */
/* correção de 03/12 (auditoria da IA): moedas do pacote diário eram R(15,40); agora LJPKD. O Premium continua dobrando. */
const LJPKD=[3,9];
const ljDay=()=>dlyDay();
const ljPackOk=()=>ljLoad().pk!==ljDay();
function ljPack(dbl){const L=ljLoad();if(!ljPackOk())return null;L.pk=ljDay();const fora=LJC.filter(x=>!x.ev&&!x.prem&&!ljOwn(x.id)&&x.p<=100);
  let r;if(fora.length&&Math.random()<0.15){const it=pick(fora);L.own.push(it.id);r={item:it.id,mo:0}}else{const n=R(LJPKD[0],LJPKD[1])*(dbl||L.prem?2:1);L.mo+=n;r={mo:n}}
  L.log.unshift([Date.now(),r.mo||0,"pacote diário"]);ljSave();return r}

/* ---- anúncios: regra aprovada em 17/nov. Obrigatórios só em pausa natural; teto 1 a cada 7 min e 8 por sessão; pular depois de 15 s;
   nunca nas 3 primeiras partidas; Premium não vê. Opcionais (premiados) são escolha do jogador. ---- */
const ADGAP=7*60*1000,ADMAX=8,ADSKIP=15,ADFIRST=3,ADEVERY=4;
let ADSESS=0;
function adCan(){const L=ljLoad(),A=L.ads;return !L.prem&&A.on&&A.m>=ADFIRST&&ADSESS<ADMAX&&Date.now()-(A.last||0)>=ADGAP}
function adMatch(){const A=ljLoad().ads;A.m++;A.c4++;ljSave()}
function adShown(k,key){const A=ljLoad().ads;A.last=Date.now();A.n=(A.n||0)+1;ADSESS++;if(k==="4p")A.c4=0;if(k==="jan"&&key){A.jan.push(key);A.jan=A.jan.slice(-6)}ljSave()}

/* ---- evento da semana: um tema por semana (segunda a domingo), prêmio cosmético que só sai ali ---- */
const EVW=[
 {id:"contra",n:"Semana do contra-ataque",d:"Vença 3 jogos com o plano Retranca e contra-ataque.",g:3,t:c=>c.win&&c.plan==="retranca",it:"kit-giz"},
 {id:"area",n:"Semana da bola aérea",d:"Vença 3 jogos com a Bola na área em Pelo alto.",g:3,t:c=>c.win&&c.area>0,it:"com-trovao"},
 {id:"muro",n:"Semana do muro",d:"Termine 3 jogos sem sofrer gol.",g:3,t:c=>c.ga===0,it:"esc-fogo"},
 {id:"goleada",n:"Semana da goleada",d:"Vença 2 jogos por 3 gols ou mais.",g:2,t:c=>c.gf-c.ga>=3,it:"mold-rel"},
 {id:"pressao",n:"Semana da pressão",d:"Vença 3 jogos com Pressão alta.",g:3,t:c=>c.win&&c.plan==="pressao",it:"kit-sol"},
 {id:"duelos",n:"Semana dos duelos",d:"Jogue 4 duelos, contra amigos ou amigos de teste.",g:4,t:c=>c.kind==="duel",it:"esc-raio"},
 {id:"diario",n:"Semana do desafio",d:"Jogue o desafio diário em 4 dias diferentes.",g:4,t:c=>c.kind==="dia"&&c.first,it:"mold-campo"},
 {id:"posse",n:"Semana da posse",d:"Vença 3 jogos com Posse de bola.",g:3,t:c=>c.win&&c.plan==="posse",it:"com-chuva"}
];
const EVMO=50;
function wkOf(d){d=d||new Date();const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());const dw=(x.getDay()+6)%7;x.setDate(x.getDate()-dw);return x}
const wkKey=d=>{const m=wkOf(d);return m.getFullYear()+"-"+String(m.getMonth()+1).padStart(2,"0")+"-"+String(m.getDate()).padStart(2,"0")};
function evtCur(d){const m=wkOf(d),i=Math.floor((m.getTime()-new Date(2026,0,5).getTime())/(7*864e5));return EVW[((i%EVW.length)+EVW.length)%EVW.length]}
function evtState(){const L=ljLoad(),k=wkKey();if(L.evt.wk!==k){L.evt={wk:k,n:0,done:false,got:L.evt.got||[]};ljSave()}return L.evt}
const evtLeft=()=>{const m=wkOf();m.setDate(m.getDate()+7);return Math.max(1,Math.ceil((m-new Date())/864e5))};
/* uma partida terminou: soma no evento da semana, conta pros anúncios e paga moedas do duelo */
function ljMatch(S,M,kind,extra){const E=evtState(),ev=evtCur();adMatch();
  const c=Object.assign({kind,win:M.win===true||(M.gf>M.ga),gf:M.gf,ga:M.ga,plan:planOf(S.ins,S,true),area:S.ins.area||0},extra||{});let msg="";
  if(globalThis.R353&&R353.sem&&R353.sem())msg=R353.semN(E,ev,!!ev.t(c));else if(!E.done&&ev.t(c)){E.n++;if(E.n>=ev.g){E.done=true;const L=ljLoad();if(!L.own.includes(ev.it)){L.own.push(ev.it);ljAdd(EVMO,"evento: "+ev.n);msg="Evento completo: "+ljItem(ev.it).n+" e "+EVMO+" moedas."}else{ljAdd(EVMO*2,"evento: "+ev.n);msg="Evento completo: "+EVMO*2+" moedas."}E.got.push(ev.id)}else msg=ev.n+": "+E.n+" de "+ev.g+"."}
  if(kind==="duel"&&c.win){const L=ljLoad();if(L.duW.d!==ljDay())L.duW={d:ljDay(),n:0};if(L.duW.n<3){L.duW.n++;ljAdd(5,"vitória em duelo");msg+=(msg?" ":"")+"+5 moedas pela vitória."}}
  ljSave();return msg}

/* ---- desafio diário: a data é a semente. Mesmo time seu e mesmo adversário pra todo mundo no dia; a sorte da partida também parte dela ---- */
const DIAR=[80,83];
function diaTeams(day){const rs=rngPush("dia:"+day);try{
    const meu=botTeamX(["Seleção do Dia",DIAR[0]],"Seleção do Dia"),reg=pick(CREG),op=botTeamX(["Desafiante "+reg,DIAR[1],pick(Object.keys(PLANS))],"Desafiante "+reg);
    return {meu,op}}finally{rngPop(rs)}}
/* time de bot com nome fixo (usado no desafio diário) */
function botTeamX(b,nome){const O=mkOppFrom([b[0],"",b[1],"CR"],b[1]);const pl=b[2]&&PLANS[b[2]]?b[2]:O.plan,fm=O.form0;
  const X=newRunLite(fm,planIns(pl),"duel");const all=[...O.slots.map(z=>z.p),...O.bench];X.slots.forEach(z=>{const i=all.findIndex(p=>p&&canPlay(p,z.pos));z.p=i>=0?all.splice(i,1)[0]:all.shift()});
  X.bench=all.concat(Array(NB).fill(null)).slice(0,NB);setRoles(X);[...X.slots.map(z=>z.p),...X.bench].forEach(p=>{if(p)p.nat="Brasil"});return teamOf(X,{n:nome,src:"dia"})}
const diaPts=r=>(r.gf>r.ga||r.pw===1?300:r.gf===r.ga?100:0)+(r.gf-r.ga)*20+r.gf*5;
const DIAMO=[8,10]; // moedas por jogar o oficial do dia e a mais pela vitória (correção de 03/12: era [10,15])
function diaOf(day){const L=ljLoad();return L.dia[day]||null}
function diaSet(day,r){const L=ljLoad();if(L.dia[day])return false;L.dia[day]=r;const ks=Object.keys(L.dia).sort();while(ks.length>40)delete L.dia[ks.shift()];ljSave();return true}
function diaStreak(){const L=ljLoad();let n=0;const d=new Date();for(let i=0;i<60;i++){const k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");if(L.dia[k])n++;else if(i>0)break;d.setDate(d.getDate()-1)}return n}
function diaCode(day,r,nome){return cdEnc("PRD-",{v:1,k:"d",d:day,n:nome||"",gf:r.gf,ga:r.ga,pw:r.pw==null?null:r.pw,pens:r.pens||"",p:diaPts(r)})}
function diaRead(t){const x=cdDec(t,"PRD-");if(x.err)return x;if(!x.o||x.o.k!=="d")return {err:"Esse código não é do desafio diário."};if(x.o.p!==diaPts(x.o))return {err:"A pontuação desse código não confere."};return x}
/* ranking do dia: você, os amigos que mandaram código e os amigos de teste (os bots jogam o mesmo desafio, com sorte própria) */
function diaRank(day){const L=ljLoad(),R=[];const me=L.dia[day];if(me)R.push({n:"Você",p:diaPts(me),gf:me.gf,ga:me.ga,me:1});
  (L.diaF&&L.diaF[day]||[]).forEach(f=>R.push({n:f.n||"Amigo",p:f.p,gf:f.gf,ga:f.ga}));
  const T=diaTeams(day);NBOTS.forEach((b,i)=>{const r=dlSim(T.meu,T.op,"bot"+i+":"+day);R.push({n:b[0],p:diaPts(r),gf:r.gf,ga:r.ga,bot:1})});
  return R.sort((a,b)=>b.p-a.p)}
