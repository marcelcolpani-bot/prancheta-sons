/* 337: a qualidade do chutador aparece na mira. Craque faz bem mais gol que perna de pau, e no dedo ninguém rende menos que no automático. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("mira");
  b.tap("mode", d => d.v === "carr"); b.tap("cPais", d => d.v === "BR"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec");
  if (b.scr() !== "setup") b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b;
  for (let i = 0; i < 30 && b.scr() !== "hub"; i++) if (!L.step(b)) break;
  const r = b.ev(`(()=>{const O=evTeam(S,S.season,seasonEvent(S.season,S)),X=startMatch(S,O),sh=S.slots.find(s=>s.pos==="ATA"),a0=sh.p.a.FIN,R={};
    for(const d of [0,1,2])for(const F of [45,99]){S.car.dif=d;sh.p.a.FIN=F;for(const how of ["olho","auto"]){let g=0;const N=3000;for(let i=0;i<N;i++){X.gf=0;X.log=[];X.ev=[];X.goals=[];X.tqC={A:S,D:O,pa:prof(S),pd:prof(O),us:true,m:30,r:"dentro",sp:"",tk:null,sh,xg:.16,gk:O.slots.find(s=>s.pos==="GOL"),K:"U",n:0};if(!R["r"+d+F])R["r"+d+F]=(X.tqC.geo=M211.geo(X.tqC),M211.raio(X.tqC));M211.sim(X,how);g+=X.gf>0}R[how+d+F]=Math.round(g/N*100)}}sh.p.a.FIN=a0;S.car.dif=0;return R})()`);
  b.note = JSON.stringify(r);
  for (const d of [0, 1, 2]) {
    if (r["olho" + d + 99] < r["olho" + d + 45] + 15) b.fail("mira", "craque e perna de pau quase iguais na dificuldade " + d);
    if (r["olho" + d + 45] <= r["auto" + d + 45]) b.fail("piso", "no dedo o fraco rende menos que no automático na dificuldade " + d);
    if (r["r" + d + 45] < r["r" + d + 99] * 2) b.fail("círculo", "tamanho não mostra a diferença");
  }
  if (!(r.r045 < r.r145 && r.r145 < r.r245)) b.fail("dificuldade", "círculo não cresce");
  return b;
};
