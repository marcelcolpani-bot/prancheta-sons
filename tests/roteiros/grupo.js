/* Dono de grupo (sketch 42, bloco 3a): vira dono do clube treinado, compra o segundo clube (de outro país) e o terceiro
   (da mesma divisão do clube treinado), escolhe técnico e objetivo, joga rodadas com a tela da rodada do grupo, dá ordem,
   troca técnico, põe dinheiro, fecha o ano com retirada, aviso de quebra, quebra e venda, e reabre o save no meio.
   O bolso e o caixa são forçados pelo teste nos pontos certos, pra não depender de sorte. */
const L = require("../lib");
const toEnd = b => { let g = 0; while (b.scr() !== "cfim" && g++ < 80 && !b.errors.length && !b.ended) L.play(b, 1, {}); return b.scr() === "cfim"; };
const car = (b, x) => b.ev(`(CS||S).car.${x}`);
module.exports = Bot => {
  let b = new Bot("grupo"); b.check("no início");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "2"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  // três temporadas rápidas pra destravar a compra (o histórico é forçado; a temporada é jogada de verdade)
  b.ev("S.car.hist=[{y:0,d:2,club:'x',pos:5},{y:0,d:2,club:'x',pos:5}];S.car.goal=16");
  L.play(b, 2, {});
  if (b.has("htab", d => d.v === "grp")) b.fail("aba Grupo", "apareceu sem ter grupo");
  if (!toEnd(b)) { b.fail("ano 1", "não chegou no fim do ano"); return b; }
  if (b.has("grpBuy")) b.fail("fim do ano", "quem não é dono não pode somar clube ao grupo");
  b.ev("S.car.wal=5000"); b.check("com dinheiro");
  const cur = b.ev("S.car.end.sale.findIndex(x=>x.cur)");
  if (cur < 0) { b.fail("fim do ano", "o clube atual não está à venda"); return b; }
  b.click({ act: "ownBuy", i: String(cur) });
  if (!b.ev("isOwner(S.car)")) { b.fail("compra", "não virou dono"); return b; }
  // ano 2 como dono de um clube só: no fim aparecem os clubes pra somar
  b.ev("S.car.goal=16"); L.step(b); L.play(b, 1, {});
  if (!toEnd(b)) { b.fail("ano 2", "não chegou no fim do ano"); return b; }
  if (!/Clubes para somar ao grupo/.test(b.html()) || !b.has("grpBuy")) { b.fail("fim do ano 2", "lista de clubes pra somar não apareceu"); return b; }
  if (b.has("cJoin")) b.fail("dono", "dono recebeu convite");
  // segundo clube: um de outro país
  const me = car(b, "me"), fi = b.ev("S.car.end.grp.gsale.findIndex(x=>x.k!==(S.car.pais||'BR'))");
  if (fi < 0) { b.fail("lista", "sem clube de outro país na lista"); return b; }
  const n2 = b.ev(`S.car.end.grp.gsale[${fi}].n`), p2 = b.ev(`S.car.end.grp.gsale[${fi}].price`), w0 = car(b, "wal");
  b.click({ act: "grpBuy", i: String(fi) });
  if (car(b, "me") !== me || b.scr() !== "cfim") b.fail("compra do 2º", "comprar pro grupo não pode mudar o clube treinado nem a tela");
  if (b.ev("grpN(S.car)") !== 1 || Math.abs(w0 - p2 - car(b, "wal")) > 1e-6) b.fail("compra do 2º", "o clube não entrou no grupo ou o preço saiu errado");
  if (!/Novo no grupo/.test(b.html()) || !b.has("grpHire")) b.fail("compra do 2º", "sem a escolha de técnico");
  if (!b.has("grpGoal")) b.fail("objetivo", "a escolha do objetivo não apareceu ao comprar o 2º clube");
  b.tap("grpGoal", d => d.v === "nat2");
  if (car(b, "grp.goal.k") !== "nat2" || b.has("grpGoal")) b.fail("objetivo", "o objetivo não ficou marcado");
  b.click({ act: "grpHire", i: "0", v: "2" });
  if (!(car(b, "grp.clubs[0].mgr.lv") >= 4)) b.fail("técnico", "o técnico escolhido não assumiu");
  // terceiro clube: forçado a ser um da mesma divisão do clube treinado (o caso de adversário de verdade na tabela)
  const n3 = b.ev(`(()=>{const c=S.car,x=c.world[c.div].find(y=>y.n!==c.me);c.end.grp.gsale=[{n:x.n,k:c.pais||"BR",d:c.div,price:1}];return x.n})()`);
  b.check("lista forçada"); b.click({ act: "grpBuy", i: "0" });
  if (b.ev("ownedN(S.car)") !== 3) b.fail("compra do 3º", "o grupo devia ter 3 clubes, tem " + b.ev("ownedN(S.car)"));
  if (b.has("grpBuy") || b.ev("grpBuy(S,0)")) b.fail("teto", "deixou comprar o 4º clube");
  // (o técnico do 3º fica sem escolher: o do meio tem que assumir sozinho)
  // ano 3: rodadas com a tela do grupo
  const toHub = () => { let k = 0; while (!(b.scr() === "hub" && b.has("htab")) && k++ < 60 && !b.errors.length) L.step(b); };
  b.ev("S.car.goal=16"); L.step(b); toHub(); let g = 0;
  if (!b.ev("S.car.grp.clubs.every(G=>G.mgr)")) b.fail("técnico", "clube do grupo começou a temporada sem técnico");
  if (b.ev("Object.keys(S.car.grp.tabs).length") !== 1) b.fail("tabelas", "devia haver 1 tabela resumida (o outro clube está na sua liga), há " + b.ev("Object.keys(S.car.grp.tabs).length"));
  if (!b.tap("htab", d => d.v === "grp")) { b.fail("aba Grupo", "não apareceu: tela " + b.scr() + ", grupo " + b.ev("grpN(S.car)") + ", fase " + car(b, "phase") + ", botões " + L.acts(b).join(" ")); return b; }
  if (!/Seu grupo/.test(b.html()) || !b.has("grpIns") || !b.has("grpSwap") || !b.has("grpPut")) b.fail("aba Grupo", "faltam ordem, troca de técnico ou aporte");
  b.tap("grpIns", d => d.i === "0" && d.v === "fr");
  if (car(b, "grp.clubs[0].ins") !== "fr") b.fail("ordem", "a ordem não ficou marcada");
  b.tap("grpIns", d => d.i === "1" && d.v === "jov");
  b.tap("htab", d => d.v === "jogo");
  // joga uma rodada e vê a tela do grupo
  let seen = false; g = 0;
  while (g++ < 400 && !b.errors.length && (car(b, "played") < 3 || !b.ev("!!(S.car.grp.clubs[1]||{}).rp")) && car(b, "played") < 12) { if (!L.step(b)) break; if (b.scr() === "grupo") { seen = true; if (!/Rodada do grupo/.test(b.html()) || !b.has("grpIns")) b.fail("tela da rodada", "sem placares ou sem ordem"); L.tourScreen(b, {}); b.tap("grpIns", d => d.i === "0" && d.v === "seg"); } }
  if (!seen) b.fail("tela da rodada", "não apareceu depois de uma rodada de liga");
  if (!b.ev(`S.car.grp.clubs.every(G=>G.lr&&G.lr.opp)`)) b.fail("rodada", "clube do grupo sem resultado: " + JSON.stringify(b.ev("JSON.stringify(S.car.grp.clubs.map(G=>G.lr))")));
  if (!(b.ev("S.car.grp.clubs[0].fin.i") > 0 && b.ev("S.car.grp.clubs[0].fin.o") > 0)) b.fail("caixa", "o caixa do clube do grupo não andou na rodada");
  // o placar do clube que está na sua liga tem que bater com a tabela da temporada
  const okRow = b.ev(`(()=>{const G=S.car.grp.clubs[1],r=S.season.tab.find(x=>x.name===G.n);return !!r&&G.rp.gf===r.gf&&G.rp.ga===r.ga})()`);
  if (!okRow) b.fail("mesma liga", "resultado do clube do grupo não bate com a linha da tabela");
  // troca de técnico com multa, e desistência
  toHub();
  b.tap("htab", d => d.v === "grp");
  b.tap("grpSwap", d => d.i === "0");
  if (!b.has("grpHire") || !b.has("grpSwapNo")) b.fail("troca de técnico", "sem as 3 opções ou sem o botão de manter");
  b.tap("grpSwapNo"); if (b.has("grpHire")) b.fail("troca de técnico", "manter não fechou as opções");
  b.tap("grpSwap", d => d.i === "0"); const c0 = car(b, "grp.clubs[0].cash"); b.click({ act: "grpHire", i: "0", v: "0" });
  if (!(car(b, "grp.clubs[0].cash") < c0) || !/multa/.test(b.html())) b.fail("troca de técnico", "a multa não saiu do caixa do clube");
  const c1 = car(b, "grp.clubs[0].cash"); b.tap("grpPut", d => d.i === "0" && d.v === "q");
  if (!(car(b, "grp.clubs[0].cash") > c1)) b.fail("aporte", "o caixa do clube do grupo não subiu");
  b.tap("htab", d => d.v === "jogo");
  // reabre o save no meio do ano: o grupo tem que voltar inteiro
  const b2 = new Bot("grupo-reaberto"); b2.errors.push(...b.errors);
  for (const k of Object.keys(b.B.store)) b2.B.store[k] = b.B.store[k];
  b2.clicks = b.clicks; b.seen.forEach(s => b2.seen.add(s)); b = b2; b.check("ao reabrir");
  if (!b.tap("resumeSave", d => d.v === "carr") && !b.tap("resumeSave")) { b.fail("save", "botão Continuar não apareceu"); return b; }
  if (b.ev("grpN(S.car)") !== 2 || !b.has("htab", d => d.v === "grp")) b.fail("save", "o grupo não voltou do save");
  // fim do ano 3: clube 0 com lucro (retirada), clube 1 no vermelho (aviso). A posição final do clube de fora tem que ser a da tabela resumida
  b.ev("S.car.goal=16;S.car.grp.clubs[0].cash=S.car.grp.clubs[0].cash0+50;S.car.grp.clubs[1].cash=-9999");
  if (!toEnd(b)) { b.fail("ano 3", "não chegou no fim do ano"); return b; }
  const x0 = b.ev("JSON.stringify(S.car.end.grp.clubs[0])"), X0 = JSON.parse(x0);
  if (X0.n !== n2 || !(X0.pos >= 1)) b.fail("fim do ano 3", "clube de fora sem posição: " + x0);
  const moved = b.ev(`(()=>{const c=S.car,x=c.end.grp.clubs[0],L=grpLoc(c,x.n),last=CT[x.k].T.length-1;return L.d===x.d+((x.d<last&&x.pos>13)?1:0)-((x.d>0&&x.pos<=3)?1:0)})()`);
  if (!moved) b.fail("fim do ano 3", "a divisão do clube de fora não seguiu a posição da tabela resumida: " + x0);
  if (!/Aviso de quebra/.test(b.html())) b.fail("aviso", "clube do grupo no vermelho sem aviso");
  const w1 = car(b, "wal");
  if (!b.tap("grpDraw", d => d.i === "0")) b.fail("retirada", "sem botão de retirada no clube com lucro"); else if (!(car(b, "wal") > w1)) b.fail("retirada", "o bolso não cresceu");
  if (b.has("grpDraw", d => d.i === "0")) b.fail("retirada", "deixou retirar duas vezes");
  if (!b.has("grpSell") || !b.has("grpSwap")) b.fail("fim do ano 3", "faltam os botões de vender ou de trocar técnico");
  if (b.has("grpBuy")) b.fail("teto", "com 3 clubes não pode aparecer compra");
  // ano 4: o clube 1 fecha de novo no vermelho e quebra; o clube 0 ganha a liga (força a tabela) e é vendido
  L.step(b); toHub();
  L.play(b, 2, {});
  b.ev("S.car.goal=16;S.car.grp.clubs[1].cash=-9999;(()=>{const G=S.car.grp.clubs[0],t=S.car.grp.tabs[G.k+':'+G.d0];t.rows.find(r=>r.n===G.n).pts=999})()");
  if (!toEnd(b)) { b.fail("ano 4", "não chegou no fim do ano"); return b; }
  if (b.ev("grpN(S.car)") !== 1 || !/O clube quebrou/.test(b.html())) b.fail("quebra", "clube do grupo não quebrou depois de dois anos no vermelho");
  if (!b.ev("S.car.end.grp.clubs[0].champ")) b.fail("campeão", "clube com mais pontos na tabela resumida não foi campeão");
  if (b.ev("S.car.end.grp.clubs[0].d===0") && b.ev("S.car.grp.tit.length") < 1) b.fail("objetivo", "título de primeira divisão não contou pro objetivo");
  if (!b.has("grpBuy")) b.fail("lista", "com vaga no grupo a lista de compra tem que voltar");
  const w2 = car(b, "wal");
  if (!b.tap("grpSell")) b.fail("venda", "sem botão de vender clube do grupo");
  if (b.ev("grpN(S.car)") !== 0 || !(car(b, "wal") > w2) || !/Clube vendido/.test(b.html())) b.fail("venda", "a venda do clube do grupo não funcionou");
  // objetivo cumprido na marra: recompra um clube e força dois títulos em países diferentes
  const fi2 = b.ev("S.car.end.grp.gsale.findIndex(x=>x.k!==(S.car.pais||'BR'))");
  // (se a sorte já cumpriu o objetivo de verdade no ano 4, o prêmio tem que ter sido pago ali; senão, força agora)
  const early = b.ev("!!(S.car.grp.goal&&S.car.grp.goal.done)");
  if (early && !b.ev("!!(S.car.end.grp.goal&&S.car.end.grp.goal.pay>0)")) b.fail("objetivo", "cumprido no ano 4 sem pagar");
  if (fi2 >= 0 && early) { b.click({ act: "grpBuy", i: String(fi2) }); if (!b.has("grpGoal") || b.has("grpGoal", d => d.v === "nat2")) b.fail("objetivo", "depois de cumprir, tem que oferecer só os outros objetivos"); }
  else if (fi2 >= 0) { b.click({ act: "grpBuy", i: String(fi2) });
    b.ev("S.car.grp.tit=[{n:'a',k:'FR',y:1},{n:'b',k:'EN',y:1}]"); L.step(b); L.play(b, 1, {}); b.ev("S.car.goal=16");
    const w3 = car(b, "wal"); if (!toEnd(b)) { b.fail("ano 5", "não chegou no fim do ano"); return b; }
    if (!/Objetivo do grupo cumprido/.test(b.html()) || !(car(b, "wal") >= w3 + 6 - 1e-6)) b.fail("objetivo", "objetivo cumprido não pagou: " + b.ev("JSON.stringify({y:S.car.year,ph:S.car.phase,n:grpN(S.car),own:isOwner(S.car),goal:S.car.grp.goal,tit:S.car.grp.tit,eg:S.car.end&&S.car.end.grp&&S.car.end.grp.goal,ey:S.car.end&&S.car.end.y})") + " w3=" + w3 + " wal=" + car(b,"wal"));
    if (!b.has("grpGoal") || b.has("grpGoal", d => d.v === "nat2")) b.fail("objetivo", "depois de cumprir, tem que oferecer só os outros objetivos"); }
  const n = L.play(b, 3, {});
  if (n < 3) b.fail("depois de tudo", "não conseguiu seguir jogando: jogou " + n + ", tela " + b.scr() + ", ended " + b.ended + ", botões " + L.acts(b).join(" "));
  b.note = `dono de 3 clubes (${n2} fora e ${n3} na mesma liga), rodada do grupo, ordem, troca de técnico, aporte, save reaberto, retirada, quebra, venda e objetivo; ano ${car(b, "year")}`;
  return b;
};
