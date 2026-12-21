/* motor.js: o jogo dentro do servidor.
   Carrega os mesmos arquivos do celular (copiados por preparar.js pra pasta jogo/) num navegador de mentira,
   do mesmo jeito que os testes automáticos fazem (tests/run.js). Assim a partida do servidor é a mesma do celular.

   O que está pronto: carregar o motor, valor de jogador, calendário do mês (liga + copas), posições,
   bots na régua da divisão, livres, envelhecer.
   O que falta ligar no dia do servidor: montar o time de cada clube a partir do save que o celular manda
   (clubes/{id}.save, o mesmo JSON que o jogo grava hoje no aparelho) e chamar startMatch/stepTick, como olPlayOne faz. */
const fs = require("fs"), path = require("path"), vm = require("vm");
let CTX = null;
function jogo() {
  if (CTX) return CTX;
  const pasta = path.join(__dirname, "jogo"), ordem = JSON.parse(fs.readFileSync(path.join(pasta, "ordem.json"), "utf8"));
  const store = {}, app = { innerHTML: "", addEventListener() {}, querySelectorAll: () => [], querySelector: () => null };
  const sb = { console, Math, JSON, Date, Promise, Set, Map, Array, Object, String, Number, Boolean, Error, RegExp, parseInt, parseFloat, isNaN, isFinite,
    setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, requestAnimationFrame: () => 0,
    document: { getElementById: id => (id === "app" ? app : null), querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, documentElement: { dataset: {}, style: {} }, head: { appendChild() {} }, body: { appendChild() {}, classList: { add() {}, remove() {}, toggle() {} } } },
    localStorage: { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
    navigator: { webdriver: true }, window: { scrollTo() {}, addEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }) } };
  sb.globalThis = sb; CTX = vm.createContext(sb);
  ordem.forEach(f => { try { vm.runInContext(fs.readFileSync(path.join(pasta, f), "utf8"), CTX, { filename: f }); } catch (e) { console.warn("motor:", f, e.message); } });
  return CTX;
}
const ev = (code, vars) => { const c = jogo(); Object.assign(c, vars || {}); return vm.runInContext(code, c); };

exports.valor = p => ev("cval(__p)", { __p: p });

/* partida entre dois clubes. Hoje: modelo de força (o mesmo dos jogos entre bots, simLg). No dia do servidor: o motor completo. */
exports.partida = (casa, fora, j) => {
  const fa = casa.forca || 70, fb = fora.forca || 70, mando = j.tipo === "liga" || j.perna ? 1.2 : 0;
  const pois = l => { let k = 0, p = Math.exp(-l), s = p; const u = Math.random(); while (u > s && k < 9) { k++; p *= l / k; s += p; } return k; };
  const gf = pois(0.97 * 1.35 * Math.exp((fa + mando - fb) / 14)), ga = pois(0.97 * 1.35 * Math.exp((fb - fa - mando) / 14));
  return { gf, ga, pens: null, log: [] };
};

/* calendário do ciclo n: 26 rodadas (turno e returno de 14) + copas, nos dias e horas de ol-regras */
exports.calendario = async (db, pais, n, R) => {
  const ligas = await db.collection("paises").doc(pais).collection("ligas").where("ciclo", "==", n).get();
  let lote = db.batch(), k = 0;
  const flush = async () => { if (k) { await lote.commit(); lote = db.batch(); k = 0; } };
  for (const l of ligas.docs) {
    const ids = l.data().clubes.slice(), N = ids.length, idx = [...Array(N).keys()], turno = [];
    for (let r = 0; r < N - 1; r++) { const pr = []; for (let i = 0; i < N / 2; i++) pr.push([idx[i], idx[N - 1 - i]]); turno.push(pr); idx.splice(1, 0, idx.pop()); }
    turno.concat(turno.map(pr => pr.map(([a, b]) => [b, a]))).forEach((pr, r) => pr.forEach(([a, b]) => {
      lote.set(db.collection("jogos").doc(), { pais, ciclo: n, liga: l.id, tipo: "liga", rodada: r, dia: R.roundDay(r),
        quando: R.dayAt(n, R.roundDay(r), R.LIGA_H), casa: ids[a], fora: ids[b], estado: "marcado" }); k++;
    }));
    if (k > 400) await flush();
  }
  await flush();
  /* copas: a chave é sorteada no dia de cada fase (a função de copa lê R.cupEvents() e R.CUPMODE) */
  await db.collection("paises").doc(pais).collection("copas").doc(String(n)).set({ eventos: R.cupEvents(), modo: R.CUPMODE });
};

exports.posicoes = async (db, pais, n) => {
  const out = {}, ligas = await db.collection("paises").doc(pais).collection("ligas").where("ciclo", "==", n).get();
  for (const l of ligas.docs) {
    const t = {}; l.data().clubes.forEach(id => (t[id] = { pts: 0, sg: 0, gf: 0 }));
    const js = await db.collection("jogos").where("liga", "==", l.id).where("estado", "==", "jogado").get();
    js.docs.forEach(d => { const j = d.data(), [a, b] = j.placar, A = t[j.casa], B = t[j.fora]; if (!A || !B) return;
      A.gf += a; B.gf += b; A.sg += a - b; B.sg += b - a; if (a > b) A.pts += 3; else if (b > a) B.pts += 3; else { A.pts++; B.pts++; } });
    Object.entries(t).sort((x, y) => y[1].pts - x[1].pts || y[1].sg - x[1].sg || y[1].gf - x[1].gf).forEach(([id], i) => (out[id] = i + 1));
  }
  return out;
};

/* bots: força da régua da divisão (DIVT do jogo); não evoluem nem compram */
exports.criarBots = async (db, pais, n) => {
  const DIVT = ev("DIVT"), ligas = await db.collection("paises").doc(pais).collection("ligas").where("ciclo", "==", n).get();
  for (const l of ligas.docs) {
    const d = l.data(), ids = d.clubes.slice(); let mud = false;
    for (let i = 0; i < ids.length; i++) if (String(ids[i]).startsWith("bot:")) {
      const ref = db.collection("clubes").doc();
      await ref.set({ dono: null, pais, nome: ev("pick(CLUBS)[0]") + " " + (i + 1), nivel: d.nivel, ligaId: l.id, forca: DIVT[d.nivel] || 68, caixa: 0, elenco: [] });
      ids[i] = ref.id; mud = true;
    }
    if (mud) await l.ref.update({ clubes: ids });
  }
};

exports.livres = async (db, pais, n, F) => {
  const DIVT = ev("DIVT"), cap = DIVT[F.capLevel], L = [];
  for (let i = 0; i < F.perMonth; i++) L.push(ev(`(()=>{const p=carInit(mkPlayer(["De fora","",${cap},"CR"],pick(["GOL","ZAG","LAT","VOL","MEI","PON","ATA"]),false,clamp(${cap}-R(0,9),52,${cap}),{}),R(19,33));p.fora=1;return JSON.parse(JSON.stringify(p))})()`));
  await db.collection("livres").doc(pais + "_" + n).set({ jogadores: L });
};

exports.envelhecer = async (db, pais) => {
  const cs = await db.collection("clubes").where("pais", "==", pais).get(), lote = db.batch();
  cs.docs.forEach(d => { const c = d.data(); if (!c.dono || !c.elenco) return; lote.update(d.ref, { elenco: c.elenco.map(p => Object.assign(p, { age: (p.age || 25) + 1 })) }); });
  await lote.commit();
};

/* depois do jogo: tabela vem dos placares (posicoes); aqui entram cansaço, cartões, lesões e o avanço da chave de copa */
exports.depois = async () => {};
