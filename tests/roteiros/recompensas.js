/* 353: recompensas que duram o período. Perfis de 28 dias, conversão dos pontos antigos, Prorrogação, três marcas, virada e quem já ganhou não perde. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("recompensas"), ok = (c, m) => { if (!c) b.fail("recompensas", m); }, J = x => JSON.parse(b.ev(`JSON.stringify(${x})`));
  // perfis: partidas por dia e simulada ou não, 47% de vitórias, 28 dias
  const perf = (n, sim) => { let t = 0, w = 0, k = 0; for (let d = 0; d < 28; d++) for (let i = 1; i <= n; i++) { k++; const v = Math.floor(k * .47) > w; if (v) w++; t += b.ev(`R353.pontos(${i},${v},${sim})`); } return t; };
  const P = { casual4: perf(4), casual7: perf(7), reg12: perf(12), reg21: perf(21), vic40: perf(40), vic68: perf(68), sim480: perf(480, true) }, niv = x => x / 220;
  ok(niv(P.casual4) >= 9 && niv(P.casual7) <= 18, "casual fora da faixa: " + niv(P.casual4) + " a " + niv(P.casual7)); ok(niv(P.reg21) >= 21 && niv(P.reg21) <= 25, "regular: " + niv(P.reg21));
  const dia = 30 * 220 / (P.vic40 / 28); ok(dia >= 21 && dia <= 27, "viciado fecha no dia " + dia); ok(niv(P.sim480) < 20 && Math.abs(P.vic68 - P.vic40) < 60, "só simulando: " + niv(P.sim480));
  const T = J(`(()=>{let ok0;const g=JSON.stringify(ljLoad()),_D=Date,o={};let TT=0;const DT={P2:"2027-01-05",P3:"2027-01-27",P4:"2027-02-25"},vai=d=>{TT=_D.parse(d+"T15:00:00Z")};globalThis.Date=class extends _D{constructor(...a){if(a.length)super(...a);else super(TT)}static now(){return TT}};vai(DT.P2);
   const zera=(id,x)=>{vai(DT[id]);const L=ljLoad();L.own=[];L.mo=0;L.psD=null;L.ps=Object.assign({id,r:1,xp:0,prem:false,f:[],p:[]},x||{});psSt()};
   zera("P2",{r:0,xp:60*13+30});o.velha=[PSXP,psSt().xp,psNivel()];psSt();o.velha.push(psSt().xp);zera("P3");R353.partida({},true);R353.partida({j3:1},false);o.nova=[PSXP,psSt().xp];
   /* temporada que já corre: quem estava no 30 continua no 30 e começa a Prorrogação do zero */
   zera("P2",{r:0,xp:5200});o.fica=[psNivel(),R353.n(psSt())];for(let i=0;i<8;i++)R353.partida({},true);o.ex=[R353.n(psSt()),psSt().xp];
   /* prêmios da Prorrogação */
   psSt().px=110*15;const m0=ljLoad().mo;clubAct("psTudo","",{dataset:{}});o.tudo=[!!ljOwn("com-taca"),!!ljOwn("com-disco"),psPend168(),!!ljOwn("com-pipa")];for(let i=10;i<15;i++)clubAct("r3Pen",i+":"+(i%3),{dataset:{}});const P=psSt(),g5=Object.values(P.k).filter(Boolean).length;o.pen=[!!ljOwn("com-disco")&&!!ljOwn("com-caram"),psPend168(),ljLoad().mo-m0-(120-0)-(24+g5*4+(5-g5)*2)];const m1=ljLoad().mo;clubAct("r3Pen","14:1",{dataset:{}});clubAct("r3Pega","0",{dataset:{}});o.dup=ljLoad().mo-m1;
   scr="passe";o.tela=[/Prorrogação/.test(V.passe()),/Acréscimos/.test(V.passe())];
   /* virada sem pegar: entra sozinho, pela régua da temporada que acabou */
   zera("P2",{r:0,xp:1800,px:110*12});vai(DT.P3);const L1=ljLoad();psSt();o.vira=[L1.own.includes("com-taca"),L1.own.length,L1.mo,PSXP,psNivel()];
   zera("P3",{xp:220*10});vai(DT.P4);psSt();o.vira3=[ljLoad().own.length,ljLoad().mo];
   /* evento da semana */
   vai("2027-01-01");ok0=R353.sem();vai("2026-12-27");o.antes=[ok0,R353.sem()];const E={wk:"2027-01-04",n:0,done:false,got:[]},ev=EVW.find(x=>x.id==="posse");ljLoad().own=[];ljLoad().mo=0;const R=[];for(let d=5;d<10;d++){vai("2027-01-0"+d);for(let i=0;i<5;i++)R353.semN(E,ev,true);R.push([E.n,E.m||0,ljLoad().mo])}o.sem=R;o.it=!!ljOwn("com-chuva");o.fim=E.done;
   {const V={n:3,done:true,got:[]};R353.semH(V,ev);o.conv=[V.m,V.done,V.n]}o.ch=[R353.desafio("a"),R353.desafio("a"),R353.desafio("b")];globalThis.Date=_D;LJS=JSON.parse(g);ljSave();psSt();return o})()`);
  const igual = (n, v) => ok(JSON.stringify(T[n]) === JSON.stringify(v), n + ": " + JSON.stringify(T[n]));
  igual("velha", [220, 2970, 13, 2970]); igual("nova", [220, 35]); igual("fica", [30, 0]); igual("ex", [1, 6600]); igual("tudo", [true, false, 5, true]); igual("pen", [true, 0, 0]); igual("dup", 0); igual("conv", [1, false, 3]); igual("antes", [true, false]); igual("tela", [true, true]);
  ok(T.vira[0] && T.vira[2] >= 120 && T.vira[3] === 220 && T.vira[4] === 0, "virada: " + T.vira); igual("vira3", [2, 40]);
  igual("sem", [[3, 1, 10], [6, 1, 10], [9, 2, 25], [12, 2, 25], [15, 3, 50]]); ok(T.it && T.fim, "evento não fechou"); igual("ch", [15, 0, 15]);
  b.note = `níveis em 28 dias: casual ${Math.floor(niv(P.casual4))} a ${Math.floor(niv(P.casual7))}, regular ${Math.floor(niv(P.reg12))} a ${Math.floor(niv(P.reg21))}, viciado fecha no dia ${Math.ceil(dia)}, só simulando ${Math.floor(niv(P.sim480))}`; return b;
};
