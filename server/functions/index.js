/* Servidor do Campeonato online do Elástico FC (Firebase Cloud Functions, Node 20).
   Fonte da verdade do online. O celular só mostra e pede; quem decide é aqui, com as regras de ol-regras.js
   (o mesmo arquivo que o jogo usa hoje com os bots).

   Coleções do Firestore
     paises/{pais}                         { nome, cicloAtual }
     paises/{pais}/ligas/{ligaId}          { ciclo, nivel 0..3, ordem 1..n, clubes:[clubeId x14] }
     clubes/{clubeId}                      { dono: uid|null (null = bot), pais, nome, escudo, nivel, ligaId, forca, caixa, reservado,
                                             ultimoVisto, status, congeladoDe, elenco:[jogador], plano, horario }
     jogos/{jogoId}                        { pais, ciclo, dia, hora, tipo: liga|opais|osup|otd, fase, perna, casa, fora, estado, placar }
     propostas/{id}                        { pais, comprador, vendedor, jogadorId, valor, t0, vez: "vendedor"|"comprador", fimDaVez,
                                             contras: {comprador:0|1, vendedor:0|1}, estado: aberta|aceita|recusada|vencida|fechada }
     negocios/{id}                         { pais, ciclo, janela, comprador, vendedor, jogadorId, valor, t } (histórico público)
     contadores/{clubeId}_{janela}         { compras, vendas, livres }
     pares/{ciclo}_{clubeA}_{clubeB}       { n }
     livres/{pais}_{ciclo}                 { jogadores:[...] }

   Tudo que escreve passa por aqui (as regras do Firestore bloqueiam escrita direta do celular). */
const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { onSchedule } = require("firebase-functions/v2/scheduler");
const admin = require("firebase-admin");
const R = require("./ol-regras.js");
const motor = require("./motor.js");
admin.initializeApp();
const db = admin.firestore();
const agora = () => Date.now();
const uidDe = req => { if (!req.auth) throw new HttpsError("unauthenticated", "Entre na sua conta."); return req.auth.uid; };
async function meuClube(uid) {
  const q = await db.collection("clubes").where("dono", "==", uid).limit(1).get();
  if (q.empty) throw new HttpsError("failed-precondition", "Funde o seu clube primeiro.");
  return q.docs[0];
}

/* ---------- abriu o app ---------- */
exports.visto = onCall(async req => {
  const uid = uidDe(req), c = await meuClube(uid), d = c.data(), t = agora();
  const antes = R.status(d.ultimoVisto || t, t);
  await c.ref.update({ ultimoVisto: t, status: "ativo" });
  return { status: "ativo", estavaComo: antes };
});

/* ---------- mandar proposta de compra ---------- */
exports.enviarProposta = onCall(async req => {
  const uid = uidDe(req), { vendedorId, jogadorId, valor } = req.data || {};
  return db.runTransaction(async tx => {
    const comp = await meuClube(uid), cRef = comp.ref, c = (await tx.get(cRef)).data();
    const vRef = db.collection("clubes").doc(vendedorId), v = (await tx.get(vRef)).data();
    if (!v) throw new HttpsError("not-found", "Clube não encontrado.");
    const jog = (v.elenco || []).find(p => p.id === jogadorId);
    if (!jog) throw new HttpsError("not-found", "Jogador não está mais nesse clube.");
    const t = agora(), w = R.winOf(t);
    const aberta = await tx.get(db.collection("propostas").where("comprador", "==", cRef.id).where("jogadorId", "==", jogadorId).where("estado", "in", ["aberta", "aceita"]));
    const cont = (await tx.get(db.collection("contadores").doc(cRef.id + "_" + w.id))).data() || {};
    const parId = [w.n, ...[cRef.id, vendedorId].sort()].join("_"), par = (await tx.get(db.collection("pares").doc(parId))).data() || {};
    const err = R.checkOffer({ value: motor.valor(jog), offer: valor, cash: c.caixa, reserved: c.reservado || 0, now: t,
      pendingSameBuyer: !aberta.empty, buysInWindow: cont.compras || 0, pairDealsSeason: par.n || 0,
      sameDevice: !!(c.aparelho && c.aparelho === v.aparelho), sameBilling: !!(c.pagamento && c.pagamento === v.pagamento) });
    if (err) throw new HttpsError("failed-precondition", err);
    const pRef = db.collection("propostas").doc();
    tx.set(pRef, { pais: c.pais, comprador: cRef.id, vendedor: vendedorId, jogadorId, valor, t0: t, vez: "vendedor",
      fimDaVez: t + R.NEG.turn, contras: { comprador: 0, vendedor: 0 }, estado: "aberta", janela: w.id });
    tx.update(cRef, { reservado: (c.reservado || 0) + valor });
    return { id: pRef.id };
  });
});

/* ---------- responder: aceitar, recusar ou contrapropor (uma de cada lado) ---------- */
exports.responderProposta = onCall(async req => {
  const uid = uidDe(req), { id, acao, valor } = req.data || {};
  return db.runTransaction(async tx => {
    const pRef = db.collection("propostas").doc(id), p = (await tx.get(pRef)).data();
    if (!p || p.estado !== "aberta") throw new HttpsError("failed-precondition", "Essa proposta não está mais aberta.");
    const eu = (await meuClube(uid)).id, lado = eu === p.vendedor ? "vendedor" : eu === p.comprador ? "comprador" : null;
    if (!lado || p.vez !== lado) throw new HttpsError("permission-denied", "Não é a sua vez nessa negociação.");
    const t = agora();
    if (R.offerExpired({ t0: p.t0, turnEnd: p.fimDaVez }, t)) { await vencer(tx, pRef, p); return { estado: "vencida" }; }
    const cRef = db.collection("clubes").doc(p.comprador), c = (await tx.get(cRef)).data();
    if (acao === "recusar") { tx.update(pRef, { estado: "recusada" }); tx.update(cRef, { reservado: Math.max(0, (c.reservado || 0) - p.valor) }); return { estado: "recusada" }; }
    if (acao === "contra") {
      if (p.contras[lado] >= R.NEG.maxCounter) throw new HttpsError("failed-precondition", "Você já usou a sua contraproposta.");
      const outro = lado === "vendedor" ? "comprador" : "vendedor", dif = valor - p.valor;
      if (lado === "comprador" && dif > (c.caixa - (c.reservado || 0))) throw new HttpsError("failed-precondition", "Falta dinheiro livre.");
      tx.update(pRef, { valor, vez: outro, fimDaVez: t + R.NEG.turn, ["contras." + lado]: 1 });
      tx.update(cRef, { reservado: (c.reservado || 0) + dif });
      return { estado: "aberta", vez: outro };
    }
    if (acao === "aceitar") { await fechar(tx, pRef, p, cRef, c); return { estado: "fechada" }; }
    throw new HttpsError("invalid-argument", "Ação desconhecida.");
  });
});

async function vencer(tx, pRef, p) {
  const cRef = db.collection("clubes").doc(p.comprador), c = (await tx.get(cRef)).data();
  tx.update(pRef, { estado: "vencida" }); tx.update(cRef, { reservado: Math.max(0, (c.reservado || 0) - p.valor) });
}
async function fechar(tx, pRef, p, cRef, c) {
  const vRef = db.collection("clubes").doc(p.vendedor), v = (await tx.get(vRef)).data(), t = agora(), w = R.winOf(t);
  if (!w.open) throw new HttpsError("failed-precondition", "A janela fechou.");
  const jog = (v.elenco || []).find(x => x.id === p.jogadorId);
  if (!jog) throw new HttpsError("not-found", "O jogador já saiu.");
  const errV = R.checkSell({ now: t, boughtWindow: jog.janelaChegada, sellsInWindow: 0, pairDealsSeason: 0 });
  if (errV) throw new HttpsError("failed-precondition", errV);
  jog.janelaChegada = w.id;
  tx.update(vRef, { elenco: v.elenco.filter(x => x.id !== p.jogadorId), caixa: v.caixa + p.valor });
  tx.update(cRef, { elenco: (c.elenco || []).concat([jog]), caixa: c.caixa - p.valor, reservado: Math.max(0, (c.reservado || 0) - p.valor) });
  tx.update(pRef, { estado: "fechada" });
  const inc = (ref, campo) => tx.set(ref, { [campo]: admin.firestore.FieldValue.increment(1) }, { merge: true });
  inc(db.collection("contadores").doc(p.comprador + "_" + w.id), "compras");
  inc(db.collection("contadores").doc(p.vendedor + "_" + w.id), "vendas");
  inc(db.collection("pares").doc([w.n, ...[p.comprador, p.vendedor].sort()].join("_")), "n");
  tx.set(db.collection("negocios").doc(), { pais: p.pais, ciclo: w.n, janela: w.id, comprador: p.comprador, vendedor: p.vendedor, jogadorId: p.jogadorId, valor: p.valor, t });
}

/* ---------- relógio: a cada 5 minutos ---------- */
exports.relogio = onSchedule({ schedule: "every 5 minutes", timeZone: "America/Sao_Paulo" }, async () => {
  const t = agora();
  /* propostas vencidas (prazo da vez ou 2 dias) */
  const ab = await db.collection("propostas").where("estado", "==", "aberta").where("fimDaVez", "<=", t).limit(300).get();
  for (const d of ab.docs) await db.runTransaction(tx => vencer(tx, d.ref, d.data()));
  /* jogos que chegaram na hora */
  const js = await db.collection("jogos").where("estado", "==", "marcado").where("quando", "<=", t).limit(200).get();
  for (const d of js.docs) {
    const j = d.data(), casa = (await db.collection("clubes").doc(j.casa).get()).data(), fora = (await db.collection("clubes").doc(j.fora).get()).data();
    const r = motor.partida(casa, fora, j);  /* o mesmo motor do celular, rodando no servidor */
    await d.ref.update({ estado: "jogado", placar: [r.gf, r.ga], penaltis: r.pens || null, lances: r.log || [] });
    await motor.depois(db, j, casa, fora, r);  /* tabela, cansaço, cartões, lesões, chave da copa */
  }
});

/* ---------- dia 28, 23h50: remontagem e calendário do mês seguinte ---------- */
exports.remontagem = onSchedule({ schedule: "50 23 * * *", timeZone: "America/Sao_Paulo" }, async () => {
  const t = agora(), c = R.cycle(t);
  if (c.day !== R.LEN) return;
  const paises = await db.collection("paises").get();
  for (const p of paises.docs) {
    const clubes = (await db.collection("clubes").where("pais", "==", p.id).get()).docs.map(d => ({ ref: d.ref, ...d.data() }));
    const tab = await motor.posicoes(db, p.id, c.n);  /* posição final de cada clube na sua liga */
    const entrada = clubes.map(k => ({ id: k.ref.id, human: !!k.dono, status: k.dono ? R.status(k.ultimoVisto || 0, t) : "ativo",
      level: k.nivel, pos: tab[k.ref.id], force: k.forca, perf: tab[k.ref.id] ? 1 - (tab[k.ref.id] - 1) / 13 : 0.5 }));
    const out = R.remount(entrada);
    const lote = db.batch();
    out.levels.forEach((ligas, nivel) => ligas.forEach((ids, i) => {
      const lRef = db.collection("paises").doc(p.id).collection("ligas").doc(`${c.n + 1}_${nivel}_${i + 1}`);
      lote.set(lRef, { ciclo: c.n + 1, nivel, ordem: i + 1, clubes: ids });
      ids.filter(id => !String(id).startsWith("bot:")).forEach(id => lote.update(db.collection("clubes").doc(id), { nivel, ligaId: lRef.id }));
    }));
    /* congelados saem; quando voltarem, R.returnLevel(nivel) */
    clubes.filter(k => k.dono && R.status(k.ultimoVisto || 0, t) === "congelado" && !k.congeladoDe).forEach(k => lote.update(k.ref, { congeladoDe: k.nivel, ligaId: null }));
    await lote.commit();
    await motor.criarBots(db, p.id, c.n + 1);          /* "bot:nivel:i" vira clube bot na régua da divisão */
    await motor.calendario(db, p.id, c.n + 1, R);       /* 26 rodadas + copas (R.cupEvents) nos dias e horas certos */
    await motor.livres(db, p.id, c.n + 1, R.FREE);      /* 40 jogadores de fora, teto da 3ª divisão */
    await motor.envelhecer(db, p.id);                   /* +1 ano, base nova */
    await db.collection("paises").doc(p.id).update({ cicloAtual: c.n + 1 });
  }
});
