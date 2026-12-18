/* sketch 123: o mundo jogado rodada a rodada e a artilharia das copas. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("mundo-jogado"); b.check("no início");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "1"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  let n = 0;
  for (let i = 0; i < 2 && !b.errors.length; i++) n += L.play(b, 5);
  const mid = b.ev(`(()=>{const car=(CS||S).car;const t0=Date.now();wsRound(car,"ES",0,exW(car,"ES")[0]);const dt=Date.now()-t0;const ws=car.wsim;const ks=Object.keys(ws.L);
    const es=wsRows(car,"ES",0);const top=exPlayers(car,"ES",0).sort((a,b)=>b.g-a.g)[0];
    return JSON.stringify({ligas:ks.length,rES:ws.L["ES:0"].r,jES:es[0].w+es[0].d+es[0].l,top:top?top.g:0,ms:dt,save:JSON.stringify(car).length,ws:JSON.stringify(car.wsim).length,ext:JSON.stringify(car.ext).length,ssN:JSON.stringify(car.ext).split('"ss":').length})})()`);
  for (let i = 0; i < 16 && !b.errors.length && b.ev("(CS||S).car.year") <= 1; i++) n += L.play(b, 10);
  const end = b.ev(`(()=>{const car=(CS||S).car,y=car.year-1,C=car.champs&&car.champs[y];const cups=car.cupS?Object.keys(car.cupS).filter(k=>k!=="y"):[];
    return JSON.stringify({ano:car.year,campES:C&&C.liga&&C.liga.ES&&C.liga.ES[0],cups,save:JSON.stringify(car).length,ws:JSON.stringify(car.wsim||{}).length,cup:JSON.stringify(car.cupS||{}).length,P:Object.keys((car.wsim&&car.wsim.P)||{}).length,ext:JSON.stringify(car.ext).length,s17x:JSON.stringify(car.s17x||{}).length,bib:JSON.stringify(car.bibN||[]).length})})()`);
  b.note = `${n} partidas; meio ${mid}; fim ${end}`;
  const m = JSON.parse(mid || "{}"), e = JSON.parse(end || "{}");
  if (!(m.ligas > 20)) b.fail("mundo", "poucas ligas simuladas: " + mid);
  if (!(m.top > 0)) b.fail("números", "sem gols na liga de fora: " + mid);
  if (e.ano < 2) b.fail("anos", end);
  return b;
};
