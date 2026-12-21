/* Teste das regras do servidor sem Firebase: país simulado com 300 técnicos ao longo de 6 meses.
   Rodar: node server/functions/teste.js (usa js/ol-regras.js direto) */
const path = require("path");
const R = require(path.join(__dirname, "..", "..", "js", "ol-regras.js"));
let ok = 0, falha = 0; const t = (c, m) => { if (c) ok++; else { falha++; console.log("FALHOU:", m); } };
/* calendário */
const d1 = R.dayAt(1, 1, 12), c1 = R.cycle(d1); t(c1.day === 1 && c1.n === 1, "dia 1 do ciclo 1");
t(R.winOf(R.dayAt(1, 4, 22)).open && !R.winOf(R.dayAt(1, 5, 10)).open && R.winOf(R.dayAt(1, 16, 10)).open && R.winOf(R.dayAt(1, 28, 10)).open, "janelas 1-4, 15-17, 28");
t(R.cupEvents().length === 13, "13 jogos de copa no mês");
/* travas */
const base = { value: 2, cash: 10, reserved: 0, now: R.dayAt(1, 2, 12) };
t(!R.checkOffer({ ...base, offer: 2 }), "proposta normal passa");
t(/50%/.test(R.checkOffer({ ...base, offer: 0.9 })), "abaixo de 50%");
t(/300%/.test(R.checkOffer({ ...base, offer: 6.1 })), "acima de 300%");
t(/reservado/.test(R.checkOffer({ ...base, offer: 3, reserved: 8 })), "dinheiro reservado conta");
t(/Limite de 5/.test(R.checkOffer({ ...base, offer: 2, buysInWindow: 5 })), "5 compras por janela");
t(/mesmo clube/.test(R.checkOffer({ ...base, offer: 2, pairDealsSeason: 2 })), "2 negócios por par");
t(/mesmo aparelho/.test(R.checkOffer({ ...base, offer: 2, sameDevice: true })), "mesmo aparelho");
t(/janela está fechada/.test(R.checkOffer({ ...base, offer: 2, now: R.dayAt(1, 8, 12) })), "janela fechada");
t(/revendido/.test(R.checkSell({ now: base.now, boughtWindow: R.winOf(base.now).id })), "sem revenda na janela");
/* atividade */
const D = R.DAY; t(R.status(0, 3 * D) === "ativo" && R.status(0, 10 * D) === "afastado" && R.status(0, 40 * D) === "congelado", "ativo/afastado/congelado");
/* remontagem: país com técnicos entrando, saindo e subindo */
let clubs = [], id = 0;
const novo = () => ({ id: "h" + id++, human: true, status: "ativo", level: 3, pos: null, force: 60 + Math.random() * 10, perf: 0.5 });
for (let i = 0; i < 300; i++) clubs.push(novo());
for (let mes = 0; mes < 6; mes++) {
  const r = R.remount(clubs.map(c => ({ ...c, pos: null })));
  clubs.forEach(c => { const L = r.levels.findIndex(ls => ls.some(lg => lg.includes(c.id))); if (L >= 0) c.level = L; });
  r.levels.forEach((ligas, L) => {
    t(ligas.slice(0, -1).every(lg => lg.length === 14 && lg.every(x => clubs.find(c => c.id === x && c.human && c.status === "ativo"))), `mês ${mes} nível ${L}: ligas cheias só com humanos ativos`);
    t(ligas.every(lg => lg.length === 14), `mês ${mes} nível ${L}: toda liga com 14`);
    t(ligas.filter(lg => lg.some(x => String(x).startsWith("bot:"))).length <= 1, `mês ${mes} nível ${L}: no máximo 1 liga com bot`);
    ligas.forEach(lg => { const hs = lg.filter(x => !String(x).startsWith("bot:")).map(x => clubs.find(c => c.id === x)).filter(c => c && c.status === "ativo");
      hs.sort((a, b) => R.score(b) - R.score(a)).forEach((c, i) => (c.pos = i + 1)); });
  });
  clubs.forEach(c => { c.force += Math.random() * 3; if (Math.random() < 0.08) c.status = "afastado"; if (Math.random() < 0.03) c.status = "congelado"; });
  for (let i = 0; i < 40; i++) clubs.push(novo());
}
console.log(`ol-regras: ${ok} ok, ${falha} falhas`); process.exit(falha ? 1 : 0);
