/* 359: números reais por liga (gols, mando, cartões, suspensão), régua de pontos, mercado entre países, motivos novos e histórias. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("realidade"), falta = (c, m) => { if (!c) b.fail("realidade", m); };
  b.tap("mode", d => d.v === "carr"); b.tap("cPais", d => d.v === "BR"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec");
  if (b.scr() !== "setup") b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b;
  for (let i = 0; i < 30 && b.scr() !== "hub"; i++) if (!L.step(b)) break;
  while (b.has("drawOk") || b.has("spon")) { if (b.has("drawOk")) b.tap("drawOk"); else b.tap("spon"); }
  const r = b.ev(`(()=>{const R={err:[]},E=(c,m)=>{if(!c)R.err.push(m)};const car=S.car,T=S.season;if(S.base)restoreBase(S);
   const jogos=k=>{const pa=car.pais;car.pais=k;let g=0,n=0;for(let t=0;t<12;t++)T.cal.filter(e=>e.type==="liga").forEach(ev=>ev.pairs.forEach(([i,j])=>{const [x,y]=simLg(T,i,j,ev);g+=x+y;n++}));car.pais=pa;return g/n};
   const de=jogos("DE"),ar=jogos("AR");R.de=+de.toFixed(2);R.ar=+ar.toFixed(2);E(de>ar+.35,"Alemanha deveria ter mais gols que Argentina "+de+" "+ar);E(de>2.6&&de<3.6&&ar>1.8&&ar<2.8,"gols fora do real");
   Object.keys(CT).forEach(k=>{const g=R359.RG[k];E(g&&g[0]>g[1]&&g[1]>g[2]&&(!g[3]||g[2]>g[3]&&g[3]>g[4]),"régua "+k);const s=car.pais;car.pais=k;E(R359.su()>=3&&R359.su()<=5&&R359.am()>0&&R359.vd()>0,"cartões "+k);car.pais=s});
   /* régua na tabela */
   scr="hub";htab="tab";let h=V.hub();E(!/r9R/.test(h),"régua fora da 1ª divisão");const df=car.dif;car.dif=0;const d0=car.div,W=car.world,ix=W[d0].findIndex(c=>c.n===car.me),tr=()=>{const a=W[0][9];W[0][9]=W[d0][ix];W[d0][ix]=a};tr();car.div=0;h=V.hub();E((h.match(/class="card r9R"/g)||[]).length===1,"régua fora da tabela");E(+(h.match(/Campeão<\\/small><b>(\\d+)/)||[0,0])[1]===Math.round(R359.RG.BR[0]*T.nr),"pontos do campeão");car.div=d0;tr();car.dif=df;htab="jogo";E(!/r9R/.test(V.hub()),"régua em outra aba");
   /* gols divididos */
   const row=T.tab[3];row.team.roster.slots.concat(row.team.roster.bench).forEach(p=>{if(p)p.sg=0});for(let i=0;i<300;i++)simGoals(row,2);const gb=row.team.roster.bench.reduce((a,p)=>a+(p&&p.sg||0),0),gt=row.team.roster.slots.reduce((a,p)=>a+(p.sg||0),0);E(gb+gt===600&&gb>90&&gb<210,"gols do banco "+gb+" "+gt);row.team.roster.slots.concat(row.team.roster.bench).forEach(p=>{if(p)p.sg=0});
   /* destino: craque novo vai mais pra liga rica */
   const w=R359.pesos(car,Object.assign({},squad(S)[3],{ovr:92,age:22,nat:"Brasil"}),"BR");E(w.length>4&&w.every(x=>x[1]>=0&&isFinite(x[1])),"pesos de destino");
   /* motivos: cada um abre conversa, tem saída e termina */
   const p=S.slots[6].p;["cansaço","adaptação","saudade de casa","quer jogar na Europa","vaga na seleção","perseguido pela torcida","quer forçar a saída"].forEach(m=>{["prV","prM","prD","cvD","prB","cvU"].forEach(k=>delete p[k]);p.sad=false;p.raiseY=0;M198.setSad(S,p,2,m);CV339.zera();E(CV339.comeca(p.id)!==false,"não abre: "+m);const h=CV339.tela();E(/cvV/.test(h),"sem opção: "+m);E((h.match(/<div/g)||[]).length===(h.match(/<\\/div>/g)||[]).length,"div: "+m)});CV339.zera();p.sad=false;
   /* vaia: nasce, decide, vira */
   const h9=HS359.H(S);h9.L=[];h9.n=0;car.played=9;p.vaia=car.year;delete p.vh9;S.evts=[];
   const jogo=(nt)=>{M=startMatch(S,evTeam(S,S.season,seasonEvent(S.season,S)));M.gf=1;M.ga=1;M.win=null;squad(S).forEach(q=>{q.ms={g:0,a:0};q.nota=6.2});p.nota=nt;carRec(S,M);car.played=(car.played||0)+1;M=null};
   jogo(6);let o=h9.L.find(x=>x.k==="vaia");E(o&&o.id===p.id,"vaia não virou história");E(HS359.pend(S).length===1&&nvNeeds(S)[0].v==="conv","sem aviso");htab="conv";h=V.hub();E((h.match(/data-act="h9"/g)||[]).length===3,"cartão da vaia");const m0=p.moral||0;clubAct("h9","defende",{dataset:{id:p.id}});E(o.e==="defende"&&p.moral>m0,"defender");
   jogo(7.4);jogo(7.6);E(!HS359.H(S).L.some(x=>x.k==="vaia"),"não virou o jogo "+JSON.stringify(HS359.H(S).L));E(/Das vaias aos aplausos/.test((car.bibN||[]).join()),"sem notícia da virada");
   /* despedida: com e sem festa */
   car.fan=50;const f0=fanG(car);HS359.H(S).L.push({k:"adeus",nm:"Teste Silva",t:3,j:310,g:40,n:car.played,cl:"Clube X"});car.cash=900;htab="conv";h=V.hub();E(/Despedida/.test(h)&&/310 jogos e 40 gols/.test(h),"cartão da despedida");clubAct("h9","hom",{dataset:{id:0}});E(car.cash<900&&fanG(car)===f0+4.5,"homenagem");
   HS359.H(S).L.push({k:"adeus",nm:"Teste Souza",t:1,j:120,g:4,n:car.played,cl:"Clube X"});const f1=fanG(car);clubAct("h9","sem",{dataset:{id:0}});E(fanG(car)<f1,"sem homenagem");
   /* forçar a saída */
   HS359.H(S).L=[{k:"forca",id:p.id,n:car.played,cl:"Clube X"}];p.unav=0;M198.setSad(S,p,3,"quer forçar a saída");clubAct("h9","multa",{dataset:{id:p.id}});E(p.unav===2,"multa");HS359.H(S).L=[{k:"forca",id:p.id,n:car.played,cl:"Clube X"}];clubAct("h9","vende",{dataset:{id:p.id}});E(!HS359.pend(S).length,"vender");HS359.H(S).L=[{k:"forca",id:p.id,n:car.played,cl:"Clube X"}];p.cvD=null;clubAct("h9","fala",{dataset:{id:p.id}});E(!!CV339.st(),"conversa não abriu");CV339.zera();
   /* online fica de fora */
   car.ol={};E(!HS359.pend(S).length&&!R359.on(S),"valeu no online");delete car.ol;
   const t=svStr({S}).length;S=svParse(svStr({S})).S;go("hub");return R})()`);
  r.err.forEach(e => falta(false, e)); if (b.errors.length) return b; b.check("depois das histórias");
  b.note = `gols por jogo DE ${r.de}, AR ${r.ar}; régua, mercado, 7 motivos e 3 histórias`; return b;
};
