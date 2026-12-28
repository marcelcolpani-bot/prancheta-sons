/* 336: aviso e comemoração de título. Joga temporadas inteiras com placar forçado e cobra:
   anunciou título ou acesso = terminou campeão ou subiu; terminou campeão = festa uma vez só; aviso "ganhou, é campeão" nunca mente. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("titulos");
  b.tap("mode", d => d.v === "carr"); b.tap("cPais", d => d.v === "BR"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec");
  if (b.scr() !== "setup") b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b;
  for (let i = 0; i < 30 && b.scr() !== "hub"; i++) if (!L.step(b)) break;
  const r = b.ev(`(()=>{const R={err:[],liga:0,acesso:0,copa:0,avisoOk:0,cedo:0,emp:0,temp:0,final:0};const base=JSON.stringify(S);
   for(let q=0;q<60;q++){const forca=[.45,.6,.72,.85,.97][q%5];S=JSON.parse(base);const car=S.car;if(q%3){car.div=q%3===1?1:0;car.me=car.world[car.div][4].n}carCal(S);S.season=S.season||{};S.tq=[];const T=S.season;if(!T.cal){R.err.push("sem calendario");break}
    let g=0,ganhouLiga=null,ganhouAc=null,av=null,copas=0,ult="";
    while(g++<120){const ev=seasonEvent(T,S);if(!ev)break;const a=TIT.aviso(S);if(a&&/undefined|NaN|null/.test(JSON.stringify([a.h,a.b,a.s])))R.err.push("texto "+JSON.stringify(a));if(a&&a.b==="Vale a taça")R.final++;
     const O=evTeam(S,T,ev);oppReset(O);M=startMatch(S,O);const x=Math.random();let gf=x<forca?2:x<forca+.15?1:0,ga=x<forca?0:1;const copa=ev.type!=="liga"&&!isGrp(T,ev);
     M.gf=gf;M.ga=ga;M.done=true;M.win=gf>ga?true:gf<ga?false:null;if(copa&&M.win===null&&ev.leg!==1){M.win=Math.random()<.5;M.pens="4 x 3"}if(ev.leg===2)M.agg=[gf,ga];
     const n0=S.tq.length,ap=TIT.apito(true),K=T.ko&&T.ko[ev.type],w0=!!(K&&K.won);seasonApply(T,S,M);const nv=S.tq.slice(n0);
     if(nv.length>1)R.err.push("duas festas no mesmo jogo "+JSON.stringify(nv));
     if(ap&&!nv.some(z=>z.k===ap.k))R.err.push("apito anunciou e a rodada não confirmou "+JSON.stringify([ap,nv]));
     if(a&&a.b==="Ganhou, é campeão"){if(gf>ga){if(!nv.some(z=>z.liga))R.err.push("aviso de título mentiu");else R.avisoOk++}else if(gf===ga&&/empate também/.test(a.s)){if(!nv.some(z=>z.liga))R.err.push("empate não bastou");else R.emp++}}
     if(a&&a.b==="Ganhou, subiu"&&gf>ga&&!nv.some(z=>z.liga||z.acesso))R.err.push("aviso de acesso mentiu");
     if(!w0&&K&&K.won){copas++;if(!nv.length)R.err.push("copa sem festa "+ev.type)}
     nv.forEach(z=>{if(z.liga){if(ganhouLiga)R.err.push("liga festejada duas vezes");ganhouLiga=z;if(z.ant>0)R.cedo++}else if(z.acesso){if(ganhouAc)R.err.push("acesso duas vezes");ganhouAc=z}else R.copa++})}
    const pos=standing(T).findIndex(c=>c.me)+1;R.temp++;
    if((pos===1)!==!!ganhouLiga)R.err.push("terminou em "+pos+" e festa="+JSON.stringify(ganhouLiga));if(ganhouLiga)R.liga++;
    if(car.div>0&&pos<=UPN&&!ganhouAc&&!ganhouLiga)R.err.push("subiu sem festa");if(ganhouAc){R.acesso++;if(pos>UPN)R.err.push("festejou acesso e não subiu")}}
   S=JSON.parse(base);M=null;return R})()`);
  b.note = JSON.stringify(r); if (r.err.length) b.fail("título", r.err.slice(0, 5).join(" | "));
  for (const [k, n] of [["liga", 8], ["acesso", 3], ["copa", 5], ["avisoOk", 3], ["cedo", 3], ["final", 3]]) if (r[k] < n) b.fail("cobertura", k + " só " + r[k]);
  /* sala: cada competição com a sua taça, sem repetir */
  const t = b.ev(`["Série A","Série B","Série C","Série D","Copa Nacional","Copa Elite Sul-Americana","Copa Continental Prata","Mundial de Clubes","Supermundial de Clubes","Supercopa","Campeonato Estadual","Copa Continental de Seleções","Taça Mundial das Nações","Copa dos Campeões Continentais","Liga das Seleções","Copa do País","Supercopa do País","Taça das Divisões"].map(TIT.taca)`);
  if (new Set(t).size !== t.length) b.fail("taças", "duas competições com a mesma taça: " + t.join(" "));
  const nomes = b.ev(`Object.keys(KN).filter(k=>k!=="fifa").map(k=>[k,KN[k][0],TIT.taca(KN[k][0])])`); nomes.forEach(([k, n, x]) => { if (k !== x) b.fail("taças", `${k} (${n}) virou ${x}`); });
  return b;
};
