/* Venda de quem está nos relacionados (sketch 49): o melhor de quem estava de fora entra no lugar, no banco ou no time. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("relacionados"); b.check("no início");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "2"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  L.step(b);
  if (!b.ev("(S.res||[]).length")) b.ev("S.res=[mkRep('x','MEI',70,24,'CR'),mkRep('x','ZAG',72,24,'CR'),mkRep('x','GOL',68,24,'CR')]");
  const full = () => b.ev("S.slots.every(z=>z.p)&&S.bench.every(Boolean)");
  if (!full()) { b.fail("início", "relacionados já começaram incompletos"); return b; }
  // vende um reserva do banco
  const r0 = b.ev("S.res.length"), best = b.ev("S.res.slice().sort((x,y)=>y.ovr-x.ovr)[0].id"), bid = b.ev("S.bench.find(Boolean).id");
  b.ev(`carSell(S,${bid})`);
  if (!full()) b.fail("banco", "vendeu um reserva relacionado e a vaga ficou vazia");
  if (b.ev("S.res.length") !== r0 - 1) b.fail("banco", "não puxou ninguém de quem estava de fora");
  if (!b.ev(`S.bench.some(p=>p&&p.id===${best})`) && !b.ev(`S.bench.some(p=>p&&p.pos[0]==='GOL')&&false`)) {
    if (b.ev(`S.res.some(p=>p.id===${best})`) && b.ev(`squad(S).find(p=>p.id==${best}).unav`) == 0) b.fail("banco", "não puxou o melhor de quem estava de fora");
  }
  // vende um titular
  if (b.ev("S.res.length")) {
    const sid = b.ev("S.slots.find(z=>z.p&&z.pos!=='GOL').p.id"); b.ev(`carSell(S,${sid})`);
    if (!full()) b.fail("titular", "vendeu um titular e ficou buraco no time ou no banco");
  }
  // aceitar proposta também repõe
  if (b.ev("S.res.length")) { const pid = b.ev("S.bench.find(Boolean).id"); b.ev(`S.car.bids=[{id:${pid},club:'Teste',price:1}];bidAns(S,0,true)`);
    if (!full()) b.fail("proposta", "aceitou proposta por um relacionado e a vaga ficou vazia"); }
  b.ev("save()");
  const n = L.play(b, 2, {});
  b.note = `venda de reserva e de titular com reposição automática; jogou mais ${n}`;
  return b;
};
