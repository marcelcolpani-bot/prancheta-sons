/* 338: bonequinhos no lance, súmula com todos os gols, cores para daltônicos. O desenho não pode gastar sorteio nem mudar chance. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("bonecos");
  b.tap("mode", d => d.v === "carr"); b.tap("cPais", d => d.v === "BR"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec");
  if (b.scr() !== "setup") b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b;
  for (let i = 0; i < 30 && b.scr() !== "hub"; i++) if (!L.step(b)) break;
  const r = b.ev(`(()=>{const R={lances:0,err:[],iguais:0,sum:0};const O=S.season.tab.filter(c=>!c.me&&c.team).map(c=>c.team),mr=Math.random;M205.tqMode=()=>2;const S0=JSON.stringify(S);
   for(let i=0;i<60;i++){S=JSON.parse(S0);const o=O[i%O.length];oppReset(o);M=startMatch(S,o);M.league=true;S.ent=entros(S);let g=0;
    while(!M.done&&g++<120){if(M.tqC){let n=0;const k=JSON.stringify([M.tqC.xg]);scr="match";V.match();/* a 1ª vez monta o lance */Math.random=()=>{n++;return mr()};let h="";try{h=V.match()}finally{Math.random=mr}
      if(M.paused==="tq"){R.lances++;if(n)R.err.push("desenhar gastou "+n+" sorteios");if(!/id="tqK" class="bnG"/.test(h))R.err.push("sem goleiro desenhado");if((h.match(/class="bnC"/g)||[]).length<3)R.err.push("poucos bonecos");if(/undefined|NaN/.test(h.slice(h.indexOf('id="tq211"'))))R.err.push("texto quebrado no lance");
       const q=pitchKits();if(!h.includes(q[0][0])||!h.includes(q[1][0]))R.err.push("cor do time não aparece")}
      if(JSON.stringify([M.tqC.xg])!==k)R.err.push("mudou a chance");M211.sim(M,"auto")}else if(M.paused){M.paused=null;M.pkC=null}else stepTick(S,M)}
    if(M.done&&M.win===false&&M.ga>1&&/Principal motivo: 1 gol deles/.test(M.main))R.err.push("1 gol explicando "+M.ga);if(/jeitos diferentes/.test(M.main||""))R.sum++}
   const D=[["#C8382B","#1F8A4C"],["#1F8A4C","#7A1F2B"],["#F2C230","#8FBF3F"]];clubAct("daltT","",{dataset:{}});R.dalt=typeof CLA!=="undefined"&&CLA.dist?D.map(([x,y])=>Math.round(CLA.dist(x,y))):[];S=JSON.parse(S0);M=null;scr="hub";return R})()`);
  b.note = JSON.stringify(r); [...new Set(r.err)].slice(0, 6).forEach(e => b.fail("bonecos", e));
  if (r.lances < 30) b.fail("cobertura", "só " + r.lances + " lances"); if (!r.sum) b.fail("cobertura", "nenhuma súmula com jeitos diferentes");
  return b;
};
