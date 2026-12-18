/* Técnico e dono (sketch 38): salário no bolso, clubes à venda, comprar o clube atual, aviso de quebra,
   pôr dinheiro, quebra e volta a técnico empregado; depois comprar outro clube, retirar lucro e vender.
   O bolso e o caixa são forçados pelo teste nos pontos certos, pra não depender de sorte. */
const L = require("../lib");
const toEnd = b => { let g = 0; while (b.scr() !== "cfim" && g++ < 80 && !b.errors.length && !b.ended) L.play(b, 1, {}); return b.scr() === "cfim"; };
const car = (b, x) => b.ev(`(CS||S).car.${x}`);
module.exports = Bot => {
  const b = new Bot("dono"); b.check("no início");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  L.play(b, 3, {}); for (let z = 0; z < 8 && !(car(b, "wal") > 0); z++) L.play(b, 1, {});
  // empregado: salário caindo no bolso e cartão na aba Clube
  if (!(car(b, "wal") > 0)) b.fail("salário", "bolso não cresceu depois de 3 partidas: " + car(b, "wal"));
  b.tap("htab", d => d.v === "car");
  if (!/Seu bolso/.test(b.html()) || !/Salário:/.test(b.html())) b.fail("aba Clube", "cartão do bolso com salário não apareceu");
  if (b.has("ownPut")) b.fail("aba Clube", "técnico empregado não pode pôr dinheiro no clube");
  b.tap("htab", d => d.v === "jogo");
  // fim do ano 1 sem ser demitido: força campanha boa o bastante
  b.ev("S.car.goal=16");
  if (!toEnd(b)) { b.fail("ano 1", "não chegou no fim do ano"); return b; }
  if (!/Clubes à venda/.test(b.html())) b.fail("fim do ano", "lista de clubes à venda não apareceu");
  if (b.has("ownBuy")) b.fail("fim do ano", "botão de compra liberado sem dinheiro no bolso");
  // trava: só compra quem já fechou 3 temporadas de carreira, mesmo com dinheiro
  for (let y = 1; y < 3; y++) {
    b.ev("S.car.wal=500"); b.check("com dinheiro, ano " + y);
    if (b.has("ownBuy") || !/Ainda não dá para comprar/.test(b.html())) b.fail("trava", "compra liberada no fim do ano " + y);
    if (b.ev("ownBuy(S,0)") !== null) b.fail("trava", "a compra passou por fora do botão no ano " + y);
    b.ev("S.car.wal=0"); L.step(b); L.play(b, 1, {}); b.ev("S.car.goal=16");
    if (!toEnd(b)) { b.fail("ano " + (y + 1), "não chegou no fim do ano"); return b; }
  }
  b.ev("S.car.wal=500"); b.check("com dinheiro no bolso");
  if (/Ainda não dá para comprar/.test(b.html())) b.fail("trava", "continuou travado no fim do ano 3");
  const cur = b.ev("S.car.end.sale.findIndex(x=>x.cur)");
  if (cur < 0) { b.fail("fim do ano", "o clube atual não está à venda"); return b; }
  const w0 = car(b, "wal"), pr = b.ev(`S.car.end.sale[${cur}].price`);
  b.click({ act: "ownBuy", i: String(cur) });
  if (!b.ev("isOwner(S.car)")) { b.fail("compra", "não virou dono do clube atual"); return b; }
  if (Math.abs(w0 - pr - car(b, "wal")) > 1e-6) b.fail("compra", "o preço não saiu do bolso certo");
  if (!/O clube é seu/.test(b.html()) || b.has("cJoin") || b.has("ownBuy")) b.fail("compra", "tela depois da compra errada");
  // ano 2 como dono: sem salário, aba Clube com botão de pôr dinheiro, fecha no vermelho e recebe o aviso
  L.play(b, 2, {});
  const w1 = car(b, "wal"); L.play(b, 2, {});
  if (car(b, "wal") !== w1) b.fail("dono", "dono recebeu salário");
  b.tap("htab", d => d.v === "car");
  if (!/Você é o dono/.test(b.html())) b.fail("aba Clube", "não mostra que é dono");
  const c0 = car(b, "cash"); if (!b.tap("ownPut", d => d.v === "q")) b.fail("aba Clube", "sem botão de pôr dinheiro"); else if (!(car(b, "cash") > c0)) b.fail("pôr dinheiro", "o caixa não subiu");
  b.tap("htab", d => d.v === "jogo");
  b.ev("S.car.cash=-9999"); b.ev("S.car.goal=1");
  if (!toEnd(b)) { b.fail("ano 2", "não chegou no fim do ano"); return b; }
  if (car(b, "end.fired")) b.fail("dono", "dono foi demitido");
  if (!b.ev("isOwner(S.car)") || !/Aviso de quebra/.test(b.html())) b.fail("aviso", "fechou no vermelho e o aviso de quebra não apareceu");
  if (b.has("cJoin")) b.fail("dono", "dono recebeu convite de outro clube");
  if (!b.has("ownSell") || !b.has("ownPut")) b.fail("aviso", "faltam os botões de vender o clube ou de pôr dinheiro");
  // ano 3 ainda no vermelho: quebra, perde o clube e recebe propostas
  L.step(b); L.play(b, 1, {}); b.tap("htab", d => d.v === "car");
  if (!/Aviso de quebra/.test(b.html())) b.fail("aviso", "aba Clube não repete o aviso durante o ano");
  b.tap("htab", d => d.v === "jogo"); b.ev("S.car.cash=-9999");
  if (!toEnd(b)) { b.fail("ano 3", "não chegou no fim do ano"); return b; }
  if (!car(b, "end.broke") || b.ev("isOwner(S.car)") || !/O clube quebrou/.test(b.html())) b.fail("quebra", "não quebrou depois de dois anos no vermelho");
  if (b.has("cStay") || !b.has("cJoin")) b.fail("quebra", "depois da quebra tem que sobrar só proposta de outro clube");
  // de volta a empregado (já com mais de 3 temporadas): compra outro clube (herda o elenco de lá, sketch145)
  b.ev("S.car.wal=500"); b.check("com dinheiro de novo");
  const oth = b.ev("S.car.end.sale.findIndex(x=>!x.cur)");
  if (oth < 0) { b.fail("venda", "sem clube à venda depois da quebra"); return b; }
  const nm = b.ev(`S.car.end.sale[${oth}].n`);
  b.click({ act: "ownBuy", i: String(oth) });
  if (b.scr() !== "hub" || car(b, "me") !== nm || !b.ev("isOwner(S.car)")) { b.fail("compra", "comprar outro clube não levou ao clube novo como dono"); return b; }
  L.play(b, 2, {});
  // fecha no azul com lucro: retira e vende
  b.ev("S.car.cash=S.car.cash0+50");
  if (!toEnd(b)) { b.fail("ano 4", "não chegou no fim do ano"); return b; }
  const w2 = car(b, "wal");
  if (!b.tap("ownDraw")) b.fail("retirada", "sem botão de retirada com lucro e caixa no azul"); else if (!(car(b, "wal") > w2)) b.fail("retirada", "o bolso não cresceu");
  if (b.has("ownDraw")) b.fail("retirada", "deixou retirar duas vezes");
  const w3 = car(b, "wal");
  if (!b.tap("ownSell")) b.fail("venda", "sem botão de vender o clube");
  if (b.ev("isOwner(S.car)") || !(car(b, "wal") > w3) || !/Clube vendido/.test(b.html())) b.fail("venda", "a venda não funcionou");
  if (!b.has("cStay")) b.fail("venda", "depois de vender tem que dar pra seguir como empregado");
  const n = L.play(b, 3, {});
  if (n < 3) b.fail("depois da venda", "não conseguiu seguir jogando");
  if (!(b.ev("salOf(S.car)") > 0)) b.fail("depois da venda", "voltou a empregado sem salário");
  b.note = `comprou, quebrou, comprou outro, retirou e vendeu; terminou no ano ${car(b, "year")} com ${b.ev("money(S.car.wal)")} no bolso`;
  return b;
};
