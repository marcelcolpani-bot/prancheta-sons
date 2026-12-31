/* 349: prêmio de campeonato na hora, uma vez só. Cobre toda competição, 1º, 2º e 3º, fechar o app na súmula, e a conta do fim do ano. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("premio");
  b.tap("mode", d => d.v === "carr"); b.tap("cPais", d => d.v === "BR"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec");
  if (b.scr() !== "setup") b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b;
  for (let i = 0; i < 30 && b.scr() !== "hub"; i++) if (!L.step(b)) break;
  const r = b.ev(`(()=>{const R={err:[],pg:{},liga:{1:0,2:0,3:0,0:0},volta:0,ant:0,fim:0};const base=JSON.stringify(S),q9=(a,b)=>Math.abs(a-b)<1e-6;
   const joga=(gf,ga,pen,ev)=>{const T=S.season,O=evTeam(S,T,ev);oppReset(O);M=startMatch(S,O);M.league=ev.type==="liga"||isGrp(T,ev);M.label=evLabel(ev);M.p0=prof(S);M.o0=prof(M.opp);S.ent=entros(S);M.gf=gf;M.ga=ga;M.done=true;M.win=pen!=null?pen:gf>ga?true:gf<ga?false:null;if(pen!=null)M.pens="4 x 3"};
   const reabre=()=>{const d=loadSave("carr");CS=null;S=d.S;S.rules=RULES.carr;S.pool=S.car.pool;M=null;carCols(S.car);carFix(S);go("hub")};
   const rec=t=>(S.car.prz||[]).filter(x=>x.y===S.car.year&&x.t===t);
   /* 1. cada copa, final ganha no tempo, final nos pênaltis, final perdida, semifinal perdida */
   for(const t of Object.keys(KN)){if(t==="fifa")continue;const u=KN[t][1].length-1;
    for(const [nome,st,gf,ga,pen,lug] of [["campeao",u,2,0,null,1],["penaltis",u,1,1,true,1],["vice",u,0,1,null,2],["terceiro",u-1,0,1,null,3]]){if(st<0)continue;
     S=JSON.parse(base);S.pool=S.car.pool;S.tq=[];S.car.phase="season";const T=S.season,car=S.car,W=car.world.flat().filter(c=>c.n!==car.me),me={n:car.me,r:60,pl:"CR"},br=[me].concat(W.slice(0,Math.pow(2,u-st+1)-1).map(c=>({n:c.n,r:c.r,pl:c.pl||"CR"})));
     T.ko[t]={alive:true,br};T.step=0;T.cal=[{type:t,stage:st,t:Date.now()}].concat(T.cal.filter(e=>e.type==="liga"));const ev=T.cal[0];joga(gf,ga,pen,ev);
     const c0=car.cash,v=PREM.copa(car,t,lug),ph=Math.max(0,...KN[t][2].slice(0,-1).map((_,k)=>koPrize(car,t,k)));go("sumula");
     if(!q9(S.car.cash,c0+v)||!(v>0))R.err.push(t+" "+nome+": caixa no apito "+c0+" > "+S.car.cash+" esperado +"+v);
     if(lug===1&&!(v>ph))R.err.push(t+": título não vale mais que as fases");if(lug>1&&!(v<PREM.copa(car,t,lug-1)))R.err.push(t+": lugar "+lug+" vale demais");
     const x=rec(t);if(x.length!==1||x[0].p!==lug||x[0].n!==KN[t][0]||!q9(x[0].v,v))R.err.push(t+" recibo errado "+JSON.stringify(x));
     if((lug===1)!==(PREM.de({k:t})>0))R.err.push(t+" selo na taça");
     /* fecha o app na súmula, volta: mesma súmula, mesmo caixa */
     reabre();if(scr!=="sumula"||!M||M.gf!==gf||M.ga!==ga){R.err.push(t+" "+nome+": reabriu em "+scr);continue}
     if(!q9(S.car.cash,c0+v)||rec(t).length!==1)R.err.push(t+": pagou de novo ao reabrir");R.volta++;
     go("sumula");go("sumula");M.__pz=0;PREM.apito();if(!q9(S.car.cash,c0+v))R.err.push(t+": pagou de novo ao voltar à tela");
     devRun();carRec(S,M);carMoral(S,M);afterMatch(S);const c2=S.car.cash,b2=S.car.fin.bi||0;seasonApply(S.season,S,M);if(!q9(S.car.cash-c2,(S.car.fin.bi||0)-b2)&&!(lug===1&&t==="cont"))R.err.push(t+" "+nome+": continuar mexeu no caixa em "+(S.car.cash-c2));if(S.car.fim)R.err.push("jogo guardado sobrou");if((lug===1)!==!!S.season.ko[t].won)R.err.push(t+" "+nome+": título perdido na volta");}
    R.pg[t]=1}
   /* 2. caminho automático (sem súmula) paga igual e uma vez, e a súmula + continuar não soma de novo */
   for(const som of [0,1]){S=JSON.parse(base);S.pool=S.car.pool;S.tq=[];const T=S.season,car=S.car,W=car.world.flat().filter(c=>c.n!==car.me);T.ko.sup={alive:true,br:[{n:car.me,r:60,pl:"CR"},{n:W[0].n,r:W[0].r,pl:"CR"}]};T.step=0;T.cal=[{type:"sup",stage:0,t:Date.now()}].concat(T.cal.filter(e=>e.type==="liga"));joga(1,0,null,T.cal[0]);const c0=car.cash,v=PREM.copa(car,"sup",1);if(som)go("sumula");seasonApply(S.season,S,M);if(!q9(S.car.cash,c0+v))R.err.push("sup direto "+som+": "+(S.car.cash-c0)+" x "+v);if(S.car.fim)R.err.push("jogo guardado sobrou")}
   /* 3. temporadas inteiras: liga só paga no fechamento, mesmo com título antecipado, e uma vez só */
   for(let q=0;q<48;q++){S=JSON.parse(base);S.pool=S.car.pool;const car=S.car;car.div=q%4;if(car.div<3)car.me=car.world[car.div][4].n;carCal(S);S.tq=[];S.pq=[];const T=S.season,forca=[.5,.62,.72,.85,.97][q%5];let g=0;
    while(g++<140){const ev=seasonEvent(T,S);if(!ev)break;const x=Math.random();let gf=x<forca?2:x<forca+.15?1:0,ga=x<forca?0:1,copa=ev.type!=="liga"&&!isGrp(T,ev);joga(gf,ga,copa&&gf===ga&&ev.leg!==1?Math.random()<.5:null,ev);const ap=TIT.apito(true),c0=S.car.cash;PREM.apito();if(ap&&ap.liga){if(S.car.cash!==c0)R.err.push("liga pagou antes do fim");if(!PREM.festa({k:"liga"}).includes("cai no fim da temporada"))R.err.push("taça sem aviso");if(ap.ant>0)R.ant++}seasonApply(T,S,M);if(rec("liga").length>1)R.err.push("liga paga duas vezes");
    }if(rec("liga").length)R.err.push("recibo da liga antes do fechamento");
    const pos=standing(T).findIndex(c=>c.me)+1;R.liga[pos<=3?pos:0]++;
    /* a soma do ano tem que bater com a premiação de sempre */
    const d=car.div,n=T.tab.length,u=cunit(d)*(d===0?TOPK:1)*DM[car.dif||0]*lgPz(car),nc=T.ko.nac.won&&!PREM.recibo(car,"nac")?1:0,tot=u*(.8+(n+1-pos)/n*1.6+(d>0&&pos<=UPN?2:0)+(pos===1?1:0)+nc);

    if(d!==3)continue;/* a tabela do teste é da 4ª divisão: só nela o ano fecha */const cl0=car.cash,ac0=ACCN;car.cash=0;carEnd(S);const z=rec("liga")[0];if(pos<=3?(!z||z.p!==pos||!q9(z.v,PREM.liga(car,n,pos,d))||z.n!==DIVN[d]||!(S.pq||[]).some(x=>x.p===pos&&x.n===DIVN[d])):!!z)R.err.push("terminou em "+pos+" e recibo "+JSON.stringify(z));if(!(car.cash>=tot-1e-6))R.err.push("caixa sem o prêmio da liga");const c9=car.cash;PREM.fimLiga(S,T,pos,d);if(car.cash!==c9)R.err.push("liga paga duas vezes");if(!q9(S.car.end.prize,tot))R.err.push("premiação do ano "+S.car.end.prize+" x "+tot);R.fim++;if(!finCardH(S.car).includes("Prêmios de campeonato")&&(S.car.prz||[]).length)R.err.push("extrato sem prêmio")}
   S=JSON.parse(base);M=null;S.car.prz=[];return R})()`);
  b.note = JSON.stringify(r); if (r.err.length) b.fail("prêmio", [...new Set(r.err)].slice(0, 6).join(" | "));
  if (Object.keys(r.pg).length < 9) b.fail("cobertura", "poucas copas"); if (r.volta < 30) b.fail("cobertura", "voltas " + r.volta); for (const k of [1, 2, 3]) if (!r.liga[k]) b.fail("cobertura", "nenhum " + k + "º na liga"); if (!r.ant) b.fail("cobertura", "nenhum título antecipado");
  return b;
};
