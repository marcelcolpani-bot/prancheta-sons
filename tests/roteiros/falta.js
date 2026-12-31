/* 342: falta direta batida por você (canto, curva, força, barreira) e pênalti do jogo em dois passos, como na disputa. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("falta");
  b.tap("mode", d => d.v === "carr"); b.tap("cPais", d => d.v === "BR"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec");
  if (b.scr() !== "setup") b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b;
  for (let i = 0; i < 30 && b.scr() !== "hub"; i++) if (!L.step(b)) break;
  const r = b.ev(`(()=>{const R={err:[]},E=m=>R.err.push(m),S0=JSON.stringify(S);M205.tqMode=()=>1;
   const T=()=>S.season.tab.filter(c=>!c.me&&c.team).map(c=>c.team),novo=i=>{const o=T()[i%15];oppReset(o);M=startMatch(S,o);M.league=true;M.home=true;M.ev=[];return M};
   const falta=(m)=>{const pk=m.pkC;for(let k=0;k<400&&!(m.pkC&&m.pkC.fk);k++){m.pkC=null;m.tqC=null;attack(S,m.opp,prof(S),prof(m.opp),m,true,30,"fk")}return m.pkC&&m.pkC.fk?m.pkC:null};
   /* frequência e efeito no jogo inteiro */
   {let n=0,g={auto:[0,0],best:[0,0],bad:[0,0]};const J=90;for(const md of ["auto","best","bad"])for(let i=0;i<J/3;i++){S=JSON.parse(S0);novo(i);let q=0;while(!M.done&&q++<200){stepTick(S,M);if(M.pkC){const f=!!M.pkC.fk;const x=M230.sim(M,f?md:"auto");if(f)n++;if(M.pkC)E("cobrança presa")}if(M.tqC)M211.sim(M,"auto");M.paused=null}if(!M.done)E("partida não acabou")}R.porJogo=+(n/J).toFixed(2);if(!n)E("nenhuma falta direta em "+J+" jogos")}
   /* conta: muitas cobranças */
   S=JSON.parse(S0);novo(3);for(const md of ["auto","best","bad"]){let G=0,N=1500,o={};for(let i=0;i<N;i++){const c=falta(M);if(!c){E("não gerou falta");break}const g0=M.gf;const x=M230.sim(M,md);o[x.res]=(o[x.res]||0)+1;G+=M.gf-g0;M.goals.length=0;M.log.length=0;M.ev.length=0}R[md]=+(100*G/N).toFixed(1);if(md!=="auto")R[md+"R"]=o}
   if(!(R.best>R.auto*1.2&&R.best<45))E("bem batida rende "+R.best+"% e o automático "+R.auto+"%");if(!(R.bad<R.auto))E("mal batida não custa nada");
   /* o desenho é a regra: barreira segura a rasteira no caminho; curva contorna; existe saída em toda falta */
   {let bat=0,cont=0,sem=0;for(let i=0;i<300;i++){const c=falta(M);const ok=[];for(let z=0;z<6;z++)for(const e of [-1,0,1]){const l=F342.le(c,z,e),p=F342.chance(c,z,e,true);if(l.bate&&p!==0)E("barreira no caminho com chance");if(!l.bate)ok.push(p)}const pz=c.fk.w<0?3:5;if(F342.le(c,pz,0).bate){bat++;if([-1,1].some(e=>!F342.le(c,pz,e).bate))cont++}if(!ok.length)sem++;M.pkC=null}R.geo=[bat,cont,sem];if(bat<250)E("barreira não tapa o canto dela: "+bat);if(cont<bat*.95)E("curva não contorna: "+cont+" de "+bat);if(sem)E("falta sem saída")}
   {const c=falta(M);const rs=F342.bate(c,4,0,98);let f=0;for(let i=0;i<100;i++)if(F342.bate(c,1,0,98).res==="fora")f++;if(f<75)E("forte demais não vai pra fora: "+f)}
   /* telas: escolher o canto não chuta; o botão só abre depois; vale pros dois */
   {const c=falta(M);M.paused="pk";scr="match";c.t0=Date.now();const o=()=>V.match(),h=o();if(!/pkGo230"[^>]*disabled/.test(h))E("falta: Chutar aberto sem canto");if(/undefined|NaN/.test(h.slice(h.indexOf('id="pkOv"'))))E("falta: texto quebrado");if(!/Falta perigosa/.test(h)||(h.match(/fkC342/g)||[]).length!==3)E("tela da falta sem curva");
    clubAct("pk230","0",{dataset:{v:"0"}});if(M.pkC!==c||c.busy)E("falta: tocar no canto já chutou");if(/pkGo230"[^>]*disabled/.test(o()))E("falta: Chutar continuou fechado");clubAct("fkC342","1",{dataset:{v:"1"}});if(c.cv!==1)E("curva não mudou");clubAct("pk230","auto",{dataset:{v:"auto"}});if(M.pkC)E("falta: automático não fechou");M.paused=null}
   /* pênalti: um toque só, no jogo e na disputa */
   {const c=falta(M);delete c.fk;c.r="penalti";c.sp="";M.paused="pk";scr="match";c.t0=Date.now();const h=V.match(),x=h.slice(h.indexOf('id="pkOv"'));if(/pkGo230|Chutar/.test(x)||(x.match(/data-act="pk230"/g)||[]).length!==7)E("pênalti ainda pede segundo toque");if(!/pkMeter/.test(x)||x.indexOf("pkMeter")>x.indexOf("pkGoal"))E("medidor não está em cima do gol");if(/undefined|NaN/.test(x))E("pênalti: texto quebrado");clubAct("pk230","2",{dataset:{v:"2"}});if(!c.busy)E("tocar no canto não chutou");M.pkC=null;M.paused=null}
   {const g=pk;pk={P:pensInit(S,M),phase:"aim",cur:{us:true,name:"X",ph:"aim"},t0:Date.now()};{const h=V.pens();if(/pkKick/.test(h)||/pkGo230|Chutar/.test(h)||(h.match(/data-act="pkZone"/g)||[]).length!==6||/disabled/.test(h.slice(h.indexOf("pkAim"))))E("disputa ainda em dois toques");const n=pk.P.kicks.length;clubAct("pkZone","0",{dataset:{v:"0"}});if(pk.P.kicks.length!==n+1)E("disputa: tocar no canto não chutou");clearTimeout(timer)}pk=g}
   /* desligado: o motor resolve sozinho */
   M205.tqMode=()=>0;novo(2);for(let i=0;i<60;i++){attack(S,M.opp,prof(S),prof(M.opp),M,true,30,"fk");if(M.pkC){E("Lances desligado e a falta parou o jogo");break}}
   S=JSON.parse(S0);M=null;scr="hub";return R})()`);
  b.note = JSON.stringify(r); [...new Set(r.err)].slice(0, 8).forEach(e => b.fail("falta", e)); return b;
};
