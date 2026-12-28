/* sketch 86: perfis de jogador (aprovado 22/nov), conquistas, Série A por mérito, faixas de duelo e "achei um problema".
   Perfil percebido em silêncio pelo uso: R Realizador (carreira e estrutura), C Competidor (duelo e desafio), E Espírito livre (loja e personalização),
   W Caçador de recompensas (pacote diário e anúncio premiado), D Disruptor (reportar problema). Nada aparece como rótulo pro jogador:
   só muda o cartão "Pra você" da tela inicial e a ordem das sugestões. Fica só neste aparelho. */
/* arte da Leva 19: folhas 4x4 (conq1, conq2, fama) */
const G19={"../l20/cqc":3};
const ic19=(sh,i,px,cls)=>`<i class="i19${cls?" "+cls:""}" aria-hidden="true" style="width:${px||28}px;height:${px||28}px;background-image:url(img/l19/${sh}.webp);background-size:${(G19[sh]||4)*100}% auto;background-position:${typeof artPos==="function"?artPos(i,G19[sh]||4,G19[sh]||4):"0 0"}"></i>`;
const cqIc=(k,px,off)=>CQN[k]?`<img class="md3${off?" off":""}" src="img/medalhas/m-${k}.webp" width="${px||52}" height="${px||52}" alt="" loading="lazy" decoding="async">`:"";
const PFI={A:8,M:9,V:10,L:11,E:12};
const famIc=(p,px)=>ic19("fama",fameOf(p),px||22);
const pfIc=(p,px)=>ic19("fama",PFI[pfOf(p)],px||22);
const estIc=(l,px)=>ic19("conq2",12+Math.min(3,Math.floor(((l||1)-1)/4)),px||40);
const PFK="prancheta.perfil.v1",CQK="prancheta.conq.v1",BGK="prancheta.bugs.v1";
const lsGet=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||"null");return v==null?d:v}catch(e){return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){logE(e)}};
function pfLoad(){const p=lsGet(PFK,null);return p&&p.c?p:{c:{R:0,C:0,E:0,W:0,D:0},d1:0}}
function pfBump(k,n){const p=pfLoad();p.c[k]=(p.c[k]||0)+(n||1);lsSet(PFK,p)}
function pfTop(){const c=pfLoad().c,ks=Object.keys(c).filter(k=>k!=="D").sort((a,b)=>c[b]-c[a]);return c[ks[0]]>=3?ks:["R","C","E","W"]}
const PFACT={stUp:"R",cJoin:"R",natPlay:"R",dlOpen:"C",dlGo:"C",diaGo:"C",ljOpen:"E",ljVer:"E",mkOpen:"E",mkOk:"E",escUse:"E",czSet:"E",nmOpen:"E",vestOpen:"E",ljEq:"E",ljPack:"W",ljPack2:"W",rwRr:"W",rwOlh:"W",psPega:"W",psOpen:"W"};

/* ---- conquistas: ficam guardadas pra sempre neste aparelho, valem pra qualquer carreira ---- */
/* sketch 89: 55 conquistas em 8 grupos. Cada uma: [id, nome, descrição, grupo, folha do ícone, posição]. Progresso em cqProg. */
const CQG=[["car","Carreira"],["tit","Títulos"],["clube","Clube"],["jog","Jogadores"],["jogo","Partidas"],["duel","Duelos"],["ol","Campeonato online"],["meta","Coleção"]];
const CQ=[
 ["acesso","Primeiro acesso","Subir de divisão numa carreira.","car","conq1",0],
 ["acesso3","Elevador","Subir de divisão 3 vezes na mesma carreira.","car","../l20/cqa",0],
 ["serieA","Na elite","Levar um clube até a primeira divisão.","car","conq1",1],
 ["porao","Do porão à elite","Começar na 4ª divisão e chegar à 1ª na mesma carreira.","car","../l20/cqa",1],
 ["anos10","Uma década","Completar 10 temporadas numa carreira.","car","conq1",12],
 ["anos25","Vida inteira","Completar 25 temporadas numa carreira.","car","conq1",13],
 ["fiel","Casa própria","Ficar 10 temporadas seguidas no mesmo clube.","car","../l20/cqa",2],
 ["rodado","Rodado","Treinar 5 clubes diferentes na mesma carreira.","car","../l20/cqa",3],
 ["exterior","Fora de casa","Treinar um clube fora do Brasil.","car","../l20/cqa",4],
 ["recomeco","Recomeço","Ser demitido e depois ganhar um título na mesma carreira.","car","../l20/cqa",5],
 ["liga1","Campeão nacional","Ganhar a primeira divisão.","tit","conq1",2],
 ["liga5","Dinastia","Ganhar a primeira divisão 5 vezes na mesma carreira.","tit","../l20/cqa",6],
 ["copa","Copa no armário","Ganhar a Copa Nacional.","tit","conq1",3],
 ["copa3","Copeiro","Ganhar 3 Copas Nacionais na mesma carreira.","tit","../l20/cqa",7],
 ["dobra","Dobradinha","Primeira divisão e Copa Nacional na mesma temporada.","tit","../l20/cqa",8],
 ["cont","Rei do continente","Ganhar a Copa Continental.","tit","conq1",4],
 ["triplice","Tríplice coroa","Liga, Copa Nacional e Continental na mesma temporada.","tit","../l20/cqa",9],
 ["mund","Campeão do mundo","Ganhar o Mundial de Clubes.","tit","conq1",5],
 ["mund3","Dono do planeta","Ganhar 3 Mundiais na mesma carreira.","tit","../l20/cqa",10],
 ["fora","Passaporte carimbado","Ganhar um título fora do Brasil.","tit","conq1",6],
 ["paises3","Treinador global","Ganhar títulos em 3 países diferentes.","tit","conq1",7],
 ["selecao","Seleção campeã","Ganhar a Copa do Mundo com a seleção.","tit","conq1",8],
 ["dono","Dono do clube","Comprar ou fundar um clube.","clube","conq1",10],
 ["est5","Obra em dia","Deixar as 11 áreas da estrutura no nível 5.","clube","../l20/cqa",11],
 ["est10","Complexo de respeito","Deixar as 11 áreas da estrutura no nível 10.","clube","../l20/cqa",12],
 ["est15","Estrutura completa","Deixar as 11 áreas da estrutura no nível 15.","clube","conq1",11],
 ["casa","Casa cheia","Levar o estádio ao nível 15.","clube","../l20/cqa",13],
 ["visual","Cara própria","Montar a sua camisa ou mudar o escudo.","clube","conq2",0],
 ["lenda","Fábrica de lendas","Ter uma lenda do clube no elenco.","jog","conq1",9],
 ["idolo","Ídolo da torcida","Ter um ídolo do clube no elenco.","jog","../l20/cqa",14],
 ["leal","Camisa no peito","Ter um jogador Leal ao clube com 5 anos de casa.","jog","../l20/cqa",15],
 ["craque","Craque da casa","Ter um jogador com nota 90 ou mais no elenco.","jog","../l20/cqb",0],
 ["joia","Joia rara","Ter um jogador de até 21 anos com nota 85 ou mais.","jog","../l20/cqb",1],
 ["hat","Hat-trick","Um jogador seu marcar 3 gols na mesma partida.","jog","../l20/cqb",2],
 ["vit1","Primeira vitória","Vencer uma partida na Carreira.","jogo","../l20/cqb",3],
 ["vit100","Centenário","Vencer 100 partidas na Carreira (somando todas).","jogo","../l20/cqb",4],
 ["vit500","Máquina de vencer","Vencer 500 partidas na Carreira (somando todas).","jogo","../l20/cqb",5],
 ["gol250","Chuva de gols","Marcar 250 gols na Carreira (somando todas).","jogo","../l20/cqb",6],
 ["gol1000","Mil gols","Marcar 1.000 gols na Carreira (somando todas).","jogo","../l20/cqb",7],
 ["goleada","Goleada","Vencer por 4 gols de diferença.","jogo","../l20/cqb",8],
 ["virada","Virada","Vencer um jogo em que estava perdendo.","jogo","../l20/cqb",9],
 ["muralha","Muralha","Passar 50 jogos sem sofrer gol (somando todos).","jogo","../l20/cqb",10],
 ["pens","Sangue frio","Vencer uma disputa de pênaltis.","jogo","../l20/cqb",11],
 ["duel1","Primeiro duelo","Vencer um duelo.","duel","../l20/cqb",12],
 ["duel10","Duelista","Vencer 10 duelos.","duel","conq1",14],
 ["duel50","Terror dos amigos","Vencer 50 duelos.","duel","conq1",15],
 ["duel100","Lenda dos duelos","Vencer 100 duelos.","duel","../l20/cqb",13],
 ["dSeq","Embalado","Vencer 5 duelos seguidos.","duel","../l20/cqb",14],
 ["freg","Freguês","Vencer o mesmo adversário 5 vezes nos duelos.","duel","../l20/cqb",15],
 ["escada","Topo da escada","Vencer o último degrau da Escada de duelos.","duel","../l20/cqc",0],
 ["semana4","Desafiante","Vencer 4 Desafios da semana.","duel","../l20/cqc",1],
 ["fLenda","Faixa Lenda","Chegar à faixa Lenda nos duelos.","duel","../l20/cqc",2],
 ["olFund","Fundador","Fundar o seu clube na Campeonato online.","ol","../l20/cqc",3],
 ["olAcesso","Subida online","Subir de divisão na Campeonato online.","ol","../l20/cqc",4],
 ["olA","Elite online","Chegar à 1ª divisão na Campeonato online.","ol","../l20/cqc",5],
 ["olTit","Título online","Ganhar um título na Campeonato online.","ol","../l20/cqc",6],
 ["cq25","Colecionador","Fazer 25 conquistas.","meta","../l20/cqc",7],
 ["zerou","Zerou o Elástico","Mundial, estrutura completa e uma lenda na mesma carreira.","meta","conq2",1],
 ["cq50","Completista","Fazer 50 conquistas.","meta","../l20/cqc",8]];
const CQN=Object.fromEntries(CQ.map(x=>[x[0],x]));
const CQSK="prancheta.conqs.v1";
function cqsLoad(){const o=lsGet(CQSK,null);return o&&o.b?o:{w:0,g:0,cs:0,b:{}}}
function cqBest(o,k,v){if(v>(o.b[k]||0))o.b[k]=v}
function cqLoad(){return lsGet(CQK,{})}
function cqGive(id){const q=cqLoad();if(q[id]||!CQN[id])return false;q[id]=Date.now();lsSet(CQK,q);if(typeof ljToast==="function")ljToast("Conquista: "+CQN[id][1]+".");
  const n=Object.keys(q).filter(k=>CQN[k]).length;if(n>=25&&!q.cq25)cqGive("cq25");if(n>=50&&!q.cq50)cqGive("cq50");return true}
/* progresso [feito, meta] das conquistas que se contam */
const CQP={acesso3:["ups",3],liga5:["liga",5],copa3:["copa",3],mund3:["mund",3],anos10:["anos",10],anos25:["anos",25],fiel:["fiel",10],rodado:["clubes",5],
  vit100:["w",100],vit500:["w",500],gol250:["g",250],gol1000:["g",1000],muralha:["cs",50],duel10:["dw",10],duel50:["dw",50],duel100:["dw",100],dSeq:["dseq",5],freg:["freg",5],semana4:["sem",4],cq25:["cq",25],cq50:["cq",50]};
function cqProg(id){const p=CQP[id];if(!p)return null;const o=cqsLoad(),q=cqLoad();let v=p[0]==="w"||p[0]==="g"||p[0]==="cs"?o[p[0]]:p[0]==="cq"?Object.keys(q).filter(k=>CQN[k]).length:(o.b[p[0]]||0);return [Math.min(v||0,p[1]),p[1]]}
function cqCheck(S){try{const car=S&&S.car,o=cqsLoad();if(car){const H=car.hist||[];
  const ups=H.filter(h=>h.up).length,nl=H.filter(h=>h.d===0&&h.pos===1).length,nc=H.filter(h=>h.cup).length,nm=H.filter(h=>h.km).length;
  cqBest(o,"ups",ups);cqBest(o,"liga",nl);cqBest(o,"copa",nc);cqBest(o,"mund",nm);cqBest(o,"anos",H.length);
  let run=0,best=0;H.forEach((h,i)=>{run=i&&H[i-1].club===h.club?run+1:1;if(run>best)best=run});cqBest(o,"fiel",best);
  const cls=new Set(H.map(h=>h.club).concat(car.me?[car.me]:[]));cqBest(o,"clubes",cls.size);
  if(ups)cqGive("acesso");if(ups>=3)cqGive("acesso3");const inA=car.div===0||H.some(h=>h.d===0);if(inA)cqGive("serieA");
  if(inA&&H.length&&H[0].d===3)cqGive("porao");if(H.length>=10)cqGive("anos10");if(H.length>=25)cqGive("anos25");if(best>=10)cqGive("fiel");if(cls.size>=5)cqGive("rodado");
  if(car.pais&&car.pais!=="BR"||H.some(h=>h.k))cqGive("exterior");
  const tit=h=>h.pos===1&&h.d===0||h.cup||h.kc||h.km;const fi=H.findIndex(h=>h.fired);if(fi>=0&&H.slice(fi+1).some(tit))cqGive("recomeco");
  if(nl)cqGive("liga1");if(nl>=5)cqGive("liga5");if(nc)cqGive("copa");if(nc>=3)cqGive("copa3");if(H.some(h=>h.d===0&&h.pos===1&&h.cup))cqGive("dobra");
  if(H.some(h=>h.kc))cqGive("cont");if(H.some(h=>h.d===0&&h.pos===1&&h.cup&&h.kc))cqGive("triplice");if(nm)cqGive("mund");if(nm>=3)cqGive("mund3");
  const ps=new Set(H.filter(tit).map(h=>h.k||"BR"));if([...ps].some(k=>k!=="BR"))cqGive("fora");if(ps.size>=3)cqGive("paises3");
  if(car.nat&&(car.nat.hist||[]).some(x=>x.won&&/copa do mundo/i.test(x.t||"")))cqGive("selecao");
  const sq=S.slots&&typeof squad==="function"?squad(S):[];
  const leg=sq.some(p=>idolOf(p)>=3);if(leg)cqGive("lenda");if(sq.some(p=>idolOf(p)>=2))cqGive("idolo");
  if(sq.some(p=>pfOf(p)==="L"&&(p.yrs||0)>=5))cqGive("leal");if(sq.some(p=>p.ovr>=90))cqGive("craque");if(sq.some(p=>(p.age||30)<=21&&p.ovr>=85))cqGive("joia");
  if(H.some(h=>h.own)||car.own)cqGive("dono");const st=stOf(car),lv=k=>STK.every(x=>st[x]>=k);if(lv(5))cqGive("est5");if(lv(10))cqGive("est10");const full=lv(STMAX);if(full)cqGive("est15");if(st.est>=STMAX)cqGive("casa");
  if(car.cz||car.kit)cqGive("visual");
  if(H.some(h=>h.km)&&full&&(leg||(car.hall||[]).length))cqGive("zerou");
  if(car.ol){cqGive("olFund");if(ups)cqGive("olAcesso");if(inA)cqGive("olA");if(H.some(tit))cqGive("olTit")}
  if(inA){const p=pfLoad();if(!p.d1){p.d1=1;lsSet(PFK,p)}}}
  if(o.w>=1)cqGive("vit1");if(o.w>=100)cqGive("vit100");if(o.w>=500)cqGive("vit500");if(o.g>=250)cqGive("gol250");if(o.g>=1000)cqGive("gol1000");if(o.cs>=50)cqGive("muralha");
  if(typeof dlLoad==="function"){const d=dlLoad(),H=d.hist||[],won=e=>e.gf>e.ga||(e.gf===e.ga&&e.pw===1),w=H.filter(won).length+(d.wOld||0);
    let sq=0;for(const e of H){if(won(e))sq++;else break}const T={};H.filter(won).forEach(e=>{T[e.vs]=(T[e.vs]||0)+1});const fr=Math.max(0,...Object.values(T));
    cqBest(o,"dw",w);cqBest(o,"dseq",sq);cqBest(o,"freg",fr);cqBest(o,"sem",(d.sem&&d.sem.won||[]).length);
    if(w>=1)cqGive("duel1");if(w>=10)cqGive("duel10");if(w>=50)cqGive("duel50");if(w>=100)cqGive("duel100");if(o.b.dseq>=5)cqGive("dSeq");if(o.b.freg>=5)cqGive("freg");
    if(typeof ESC!=="undefined"&&d.esc&&d.esc.top>=ESC.length)cqGive("escada");if(o.b.sem>=4)cqGive("semana4");if(w>=FX[FX.length-1][0])cqGive("fLenda")}
  lsSet(CQSK,o)}catch(e){if(typeof console!=="undefined")console.warn("conquistas",e)}}
/* contadores de partida da Carreira: vitórias, gols, jogos sem sofrer gol, goleada, virada, pênaltis, hat-trick */
function cqMatch(S,M){try{if(!S||!S.car||!M)return;const o=cqsLoad(),w=M.win===true;o.g+=M.gf||0;if(w)o.w++;if(!M.ga)o.cs++;lsSet(CQSK,o);
  if(w&&M.gf-M.ga>=4)cqGive("goleada");if(w&&M._bh)cqGive("virada");if(w&&M.pens)cqGive("pens");
  const c={};(M.goals||[]).forEach(x=>{if(x.us)c[x.name]=(c[x.name]||0)+1});if(Object.values(c).some(n=>n>=3))cqGive("hat")}catch(e){logE(e)}}
/* faixa do duelo: pelo seu próprio histórico. O ranking público entra com o servidor. */
const FX=[[0,"Bronze"],[5,"Prata"],[15,"Ouro"],[40,"Elite"],[80,"Lenda"]];
function dlFaixa(){const d=typeof dlLoad==="function"?dlLoad():{hist:[]},w=(d.hist||[]).filter(e=>e.gf>e.ga||(e.gf===e.ga&&e.pw===1)).length+(d.wOld||0);let i=0;FX.forEach((f,k)=>{if(w>=f[0])i=k});return {w,n:FX[i][1],next:FX[i+1]?FX[i+1][0]-w:0,nn:FX[i+1]?FX[i+1][1]:""}}

/* ---- Série A por mérito: abre pra sempre quando você leva um clube à primeira divisão. Atalho: anúncio (vale pra esta carreira) ou Premium. ---- */
const d1Ok=()=>!!(pfLoad().d1||(typeof ljLoad==="function"&&ljLoad().prem)||setup.d1);
let cqBack="home";
/* mesmo que o toque em "Série A" faz em ui-acoes.js (lá não é clubAct, então repito aqui) */
function d1Pick(){const L=setup.cworld[0].slice().sort((x,y)=>y.r-x.r);setup.cdiv=0;setup.cclub=null;setup.copts=[pick(L.slice(1,4)),pick(L.slice(6,10)),pick(L.slice(11,15))].map(c=>{const rank=L.indexOf(c)+1;return {n:c.n,rank,goal:goalOf(rank)}});if(scr==="cnew")render()}
let cqF="all";
V.conq=function(){const q=cqLoad(),n=CQ.filter(x=>q[x[0]]).length,G=CQG.filter(g=>cqF==="all"||cqF===g[0]);
  const row=x=>{const on=q[x[0]],p=on?null:cqProg(x[0]);return `<div class="cqI${on?" on":""}">${cqIc(x[0],52,!on)}<div><b>${esc(x[1])}</b><span>${esc(x[2])}${on?" Feita em "+new Date(on).toLocaleDateString("pt-BR")+".":""}</span>${p&&p[0]>0?`<i class="pvB cqB"><i style="width:${Math.round(p[0]/p[1]*100)}%"></i></i><small class="muted">${p[0]} de ${p[1]}</small>`:""}</div></div>`};
  return `<div class="top"><h2>Conquistas</h2><button class="back" data-act="go" data-to="${cqBack}">Voltar</button></div>
 <div class="card" style="margin-top:0"><p style="margin:0 0 6px"><b>${n} de ${CQ.length}</b> conquistas. Valem pra qualquer carreira e ficam neste aparelho.</p><i class="pvB"><i style="width:${Math.round(n/CQ.length*100)}%"></i></i></div>
 <div class="tabs sm cqT"><button data-act="cqF" data-v="all" aria-selected="${cqF==="all"}">Todas</button>${CQG.map(g=>{const L=CQ.filter(x=>x[3]===g[0]),k=L.filter(x=>q[x[0]]).length;return `<button data-act="cqF" data-v="${g[0]}" aria-selected="${cqF===g[0]}">${g[1]} ${k}/${L.length}</button>`}).join("")}</div>
 ${G.map(g=>{const L=CQ.filter(x=>x[3]===g[0]);return `<h3 class="sec">${g[1]}</h3><div class="cqL">${L.filter(x=>q[x[0]]).concat(L.filter(x=>!q[x[0]])).map(row).join("")}</div>`}).join("")}`};
let bugTx="",bugMsg="";
V.bug=function(){const L=lsGet(BGK,[]);
  return `<div class="top"><h2>Achei um problema</h2><button class="back" data-act="go" data-to="home">Voltar</button></div>
 <div class="card" style="margin-top:0"><p style="margin:0 0 8px">Viu algo errado, uma conta estranha ou um jeito de quebrar o jogo? Conta aqui. Quem acha brecha ajuda a deixar o jogo melhor pra todo mundo.</p>
 <textarea id="bugT" rows="5" style="width:100%;font:inherit;padding:8px;border-radius:8px;border:1px solid var(--line)" placeholder="O que aconteceu e em qual tela">${esc(bugTx)}</textarea>
 <button class="btn" data-act="bugOk" style="margin-top:8px">Guardar e copiar</button>${bugMsg?`<p class="small" style="margin:8px 0 0;font-weight:600">${esc(bugMsg)}</p>`:""}
 <p class="muted small" style="margin:8px 0 0">Fica guardado neste aparelho e vai pra área de transferência, pronto pra mandar pra gente. ${L.length?"Você já guardou "+pl(L.length,"aviso","avisos")+" neste aparelho. Pra chegar até a gente, cole o texto copiado numa mensagem.":""} Quem manda o primeiro aviso ganha o emblema de testador.</p></div>`};
{const _h=V.home;V.home=function(){const h=_h.apply(this,arguments);try{return h.replace(/(<div class="modes art">)/,pvH()+"$1")}catch(e){return h}}}
function pvH(){if(!PVCQ){PVCQ=1;try{SMODES.forEach(m=>{const d=loadSave(m);if(d&&d.S&&d.S.car)cqCheck(d.S)})}catch(e){logE(e)}}
  const top=pfTop(),q=cqLoad(),n=CQ.filter(x=>q[x[0]]).length,f=dlFaixa(),pk=typeof ljPackOk==="function"&&ljPackOk();
  const fi=FX.findIndex(x=>x[1]===f.n),fn=FX[fi+1],fp=fn?Math.round((f.w-FX[fi][0])/(fn[0]-FX[fi][0])*100):100;
  const T={R:["cqOpen",ic19("conq1",2,52),"Conquistas",n+" de "+CQ.length,Math.round(n/CQ.length*100)],C:["dlOpen",ic19("conq2",4+fi,52),"Duelo","Faixa "+f.n,fp],
    E:["ljOpen",ic19("conq2",0,52),"Loja",pk?"Pacote grátis hoje":"Camisas e escudos"],W:["ljOpen",ic19("conq2",11,52),"Pacote grátis",pk?"Disponível hoje":"Volta amanhã"]};
  const ks=[...new Set(["R"].concat(top.slice(0,3)))].filter((k,i,a)=>!(k==="W"&&a.includes("E"))).slice(0,3);
  const tile=(x,k)=>`<button class="pvT${k===0?" pvH":""}" data-act="${x[0]}">${x[1]}<b>${x[2]}</b><small>${x[3]}</small>${x[4]!=null?`<i class="pvB"><i style="width:${x[4]}%"></i></i>`:""}</button>`;
  return `<div class="pvC"><div class="pvTop"><b>Pra você</b><span>do jeito que você joga</span></div><div class="pvG">${ks.map((k,i)=>tile(T[k],i)).join("")}${tile(["bugOpen",ic19("conq2",2,52),"Achei um","problema"],9)}</div></div>`}
let PVCQ=0;
{const _ca=clubAct;clubAct=function(a,v,b){if(PFACT[a])pfBump(PFACT[a]);
  if(a==="cqF"){cqF=v;render();return true}
  if(a==="cqOpen"){cqBack=scr==="conq"?"home":scr;if(S)cqCheck(S);go("conq");return true}
  if(a==="bugOpen"){bugMsg="";go("bug");return true}
  if(a==="bugOk"){const t=((typeof document!=="undefined"&&document.getElementById&&document.getElementById("bugT")||{}).value||bugTx||"").trim();if(!t){bugMsg="Escreva o que aconteceu antes.";render();return true}
    const L=lsGet(BGK,[]);L.push([Date.now(),t.slice(0,2000)]);lsSet(BGK,L.slice(-50));pfBump("D",3);bugTx="";bugMsg="Guardado. Copiado pra área de transferência.";
    try{navigator.clipboard&&navigator.clipboard.writeText("Elástico FC, aviso: "+t)}catch(e){logE(e)}if(L.length===1&&typeof ljToast==="function")ljToast("Emblema de testador liberado.");render();return true}
  if(a==="cDiv"&&+v===0&&!d1Ok()){setup.d1ask=1;render();return true}
  if(a==="d1Ad"){rwAd("d1",()=>{setup.d1=1;setup.d1ask=0;d1Pick()});return true}
  if(a==="turbo"){if(setup.turbo)return true;rwAd("turbo",()=>{setup.turbo=1});return true}
  if(a==="mode"&&v==="carr"){setup.d1=0;setup.d1ask=0;setup.turbo=0}
  return _ca(a,v,b)}}
/* tela de nova carreira: cadeado na primeira divisão e o começo turbinado */
{const _cn=V.cnew;V.cnew=function(){let h=_cn.apply(this,arguments);const ok=d1Ok(),prem=typeof ljLoad==="function"&&ljLoad().prem;
  if(!ok)h=h.replace(/(<button class="chip" data-act="cDiv" data-v="0"[^>]*>)([^<]*)(<\/button>)/,'$1$2 🔒$3');
  const lk=!ok&&setup.d1ask?`<div class="card main"><h3 class="h19">${ic19("conq2",8,40)}A primeira divisão abre por mérito</h3><p style="margin:0 0 10px">Leve um clube até a primeira divisão em qualquer carreira e ela fica aberta pra sempre. Quer começar lá agora?</p><button class="btn" data-act="d1Ad">Liberar nesta carreira (anúncio)</button><p class="muted small" style="margin:8px 0 0">O Premium libera de vez.</p></div>`:"";
  const tb=`<div class="card"><h3 class="h19">${ic19("conq2",3,36)}Começo turbinado</h3><p class="muted small" style="margin:0 0 8px">Um nível a mais em todas as áreas da estrutura, só no começo desta carreira.</p>${setup.turbo?`<p class="small" style="margin:0;font-weight:600">Turbinado: vale quando a carreira começar.</p>`:`<button class="chip" data-act="turbo">Turbinar${prem?" (Premium)":" (anúncio)"}</button>`}</div>`;
  const i=h.lastIndexOf('data-act="cDiv"'),j=i<0?-1:h.indexOf("</div></div>",i);if(j>=0)h=h.slice(0,j+12)+lk+h.slice(j+12);
  return h.replace(/(<div class="card"><h3>Tamanho de cada temporada<\/h3>)/,tb+"$1")}}
{const _ce=carEnd;carEnd=function(S){const r=_ce.apply(this,arguments);cqCheck(S);return r}}
{const _cw=carNew;carNew=function(){const car=_cw.apply(this,arguments);try{if(setup.turbo&&car){const o=stOf(car);STK.forEach(k=>{if(o[k]<STMAX)o[k]++});car.turbo=1;setup.turbo=0}}catch(e){logE(e)}return car}}
if(typeof scr!=="undefined"&&scr==="home")render();
