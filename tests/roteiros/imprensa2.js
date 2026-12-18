/* sketch 71: banco da imprensa ampliado. 30 perguntas por assunto, 8 começos por tom, 5 jeitos por ressalva,
   os 6 assuntos novos aparecendo na hora certa e a coletiva desenhada com cada um. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("imprensa2"); b.check("no início");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec"); b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b; L.step(b); L.play(b, 2);
  const nq = b.ev("Object.keys(PRQ).reduce((a,k)=>a+PRQ[k].reduce((x,L)=>x+L.length,0),0)"); if (nq < 400) b.fail("banco", nq + " perguntas");
  if (b.ev("Object.keys(PRO).every(t=>PRO[t].every(L=>L.length===8))") !== true) b.fail("começos", "não são 8 por tom");
  if (b.ev("Object.keys(PRR).every(r=>PRR[r].x.length===5)") !== true) b.fail("ressalvas", "não são 5 por ressalva");
  // monta cada assunto novo à mão e confere o assunto escolhido
  const base = `(()=>{S.car.prN=9;S.car.prm={};S.vs={ws:0,nw:0};S.car.bids=[];S.car.own=null;squad(S).forEach(p=>{p.hurt=false;p.nota=6;p.ms=MS();if(p.age<=21)p.age=24;if([50,100,150,200,250,300].includes(p.gp||0))p.gp=(p.gp||0)+1});return 1})()`;
  const mk = `({opp:{name:"Rival Distante"},gf:1,ga:1,stats:{},gone:[],label:"Série D, rodada 5",league:true,win:null})`;
  const cases = {
    les: `(()=>{const p=S.slots.map(z=>z.p).sort((a,b)=>b.ovr-a.ovr)[0];p.hurt=true;return prTopic(S,${mk})[0]})()`,
    base: `(()=>{const p=S.slots[5].p;p.age=17;p.gp=2;p.gp0=0;p.nota=7.6;return prTopic(S,${mk})[0]})()`,
    marco: `(()=>{S.slots[3].p.gp=100;return prTopic(S,${mk})[0]})()`,
    clas: `(()=>{S.car.me0=S.car.me0||S.car.me;S.car.me="Clube Atlético Formosura";const r=prTopic(S,Object.assign(${mk},{opp:{name:"União Formosura"}}))[0];S.car.me=S.car.me0;return r})()`,
    boato: `(()=>{S.vs.nw=5;S.car.goal=1;S.season.tab[0].pts=-30;return prTopic(S,${mk})[0]})()`,
    dono: `(()=>{S.car.goal=1;S.season.step=Math.max(S.season.step,Math.floor(S.season.cal.length/3)+1);const st=standing(S.season);if(st.findIndex(c=>c.me)<4){const me=S.season.tab[0];me.pts=-30}return prTopic(S,${mk})[0]})()`
  };
  const got = {};
  for (const k in cases) { b.ev(base); try { got[k] = b.ev(cases[k]); } catch (e) { got[k] = "erro " + e.message; } if (got[k] !== k) b.fail("assunto " + k, "veio " + got[k]); }
  // coletiva de cada assunto novo desenhada na súmula, com resposta montada
  const fake = k => `(()=>{const P=prMake(S,Object.assign(${mk},{}),false);return P})()`;
  let said = 0;
  for (const k of ["les", "clas", "boato"]) {
    b.ev(base); b.ev(cases[k].replace("return prTopic(", "S.prT=prTopic(").replace(")[0]})()", ");return 1})()"));
    const P = b.ev(`(()=>{const M0=${mk};${k === "clas" ? `M0.opp={name:"União Formosura"};S.car.me0=S.car.me0||S.car.me;S.car.me="Clube Atlético Formosura";` : ""}const P=prMake(S,M0,false);if(S.car.me0){S.car.me=S.car.me0}if(!P)return null;P.t="prot";P.r=P.rs[0]||null;P.a="grupo";return {k:P.k,q:P.q,s:prSay(S,P),pol:P.pol}})()`);
    if (!P || P.k !== k || !P.q || /undefined|\{/.test(P.q + P.s)) b.fail("coletiva " + k, JSON.stringify(P)); else said++;
  }
  // sketch 118: só saem perguntas com respostas escritas; nenhuma repete antes de esgotar as escritas do assunto
  const nW = b.ev(`PRM18.gol_f.reduce((a,L)=>a+L.length,0)`);
  const rep = b.ev(`(()=>{const o=prCred(S);o.prUsed=[];const seen=new Set();let r=0;for(let i=0;i<${nW};i++){const x=prPickQ(S,"gol_f");if(seen.has(x[2])||!PRM18.gol_f[x[0]][x[1]])r++;seen.add(x[2])}return r})()`);
  if (rep) b.fail("repetição", rep + " perguntas repetidas em 30");
  L.play(b, 2);
  b.note = `${nq} perguntas; assuntos novos: ${Object.keys(got).filter(k => got[k] === k).join(", ")}; ${said} coletivas montadas; ${nW} perguntas seguidas sem repetir`;
  return b;
};
