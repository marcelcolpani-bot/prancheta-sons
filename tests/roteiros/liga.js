/* sketch 70: Carreira online e liga de amigos com bots. Cria clube (sorteio), cria liga, joga a temporada inteira,
   mercado livre, proposta a bot (travas), proposta de bot, intocável, troca de relacionados, virada de temporada. */
const L = require("../lib");
function playTo(b, until) { for (let g = 0; g < 500 && b.scr() !== until && !b.errors.length; g++) { if (!L.step(b)) break; } return b.scr() === until; }
module.exports = async Bot => {
  const b = new Bot("liga"); b.check("no início");
  if (!b.tap("olOpen")) { b.fail("tela inicial", "sem a Carreira online"); return b; }
  b.click({ act: "olNew", v: "Grêmio" }); if (b.scr() !== "liga" || !/nome com pelo menos|lembra um clube/.test(b.ev("ol.msg"))) b.fail("nome real", "aceitou 'Grêmio': " + b.ev("ol.msg"));
  b.click({ act: "olNew", v: "Unidos da Prancheta" }); if (b.scr() !== "setup") { b.fail("criar clube", "não foi pro sorteio"); return b; }
  b.tap("startDraft"); if (!L.draft(b)) return b;
  if (b.scr() !== "liga" || !b.ev("olLoad().club")) { b.fail("clube", "não criou, tela " + b.scr()); return b; }
  if (b.ev("olLoad().club.team.p.length") !== 22) b.fail("elenco inicial", b.ev("olLoad().club.team.p.length") + " jogadores");
  if (b.ev("dlLoad().me")) b.fail("duelo", "o sorteio do clube online virou time de duelo");
  b.click({ act: "olLiga", v: "Liga da firma" }); const Lg = b.ev("olLoad().liga"); if (!Lg || Lg.clubs.length !== 8 || Lg.fx.length !== 7) { b.fail("liga", "não criou certo"); return b; }
  // cada clube joga uma vez contra cada outro
  const pairs = new Set(); Lg.fx.flat().forEach(([h, a]) => pairs.add([h, a].sort().join("-"))); if (pairs.size !== 28) b.fail("tabela de jogos", pairs.size + " confrontos, esperava 28");
  b.click({ act: "olJoin", v: "PRL-ABC123" }); await new Promise(r => setTimeout(r, 20)); b.check("entrar");
  // mercado livre
  b.click({ act: "olTab", v: "mercado" }); const cash0 = b.ev("olLoad().club.cash"); const fb = b.has("olBuyF"); if (fb) { b.click(fb.ds); if (!(b.ev("olLoad().club.cash") < cash0)) b.fail("mercado livre", b.ev("ol.msg")); }
  // repasse: quem acabou de chegar não pode ser vendido
  const nid = b.ev("(t=>t.p[t.p.length-1][9])(olLoad().club.team)"); b.click({ act: "olSell", v: nid }); if (!/não dá pra repassar|chegou nesta temporada/.test(b.ev("ol.msg"))) b.fail("trava de repasse", b.ev("ol.msg"));
  // proposta a bot: abaixo da faixa recusada pela trava, no valor o bot pode recusar o titular, 150% leva
  b.click({ act: "olCl", i: "1" }); const tgt = b.ev(`(()=>{const L=olLoad().liga,t=L.clubs[1].team;const q=t.p.filter(q=>q[10]!==L.season).sort((a,b)=>a[5]-b[5])[0];return q[9]})()`);
  const low = b.ev(`olOffer(olLoad().liga,1,"${tgt}",0.01)`); if (!low.err || !/faixa/.test(low.err)) b.fail("faixa de preço", JSON.stringify(low));
  b.ev(`olLoad().club.cash=200`); b.click({ act: "olOf", v: tgt, k: "1.5" }); if (!/é seu/.test(b.ev("ol.msg"))) b.fail("proposta a bot", b.ev("ol.msg"));
  const n2 = b.ev(`(()=>{const L=olLoad().liga,t=L.clubs[1].team;const q=t.p.filter(q=>q[10]!==L.season).sort((a,b)=>a[5]-b[5]);const r1=olOffer(L,1,q[0][9],+(olVal(q[0])*1.5).toFixed(2));const r2=olOffer(L,1,q[1][9],+(olVal(q[1])*1.5).toFixed(2));return [r1.ok||r1.err||r1.no,r2.ok||r2.err||r2.no]})()`);
  if (!/Limite/.test(n2[1]) && !/Limite/.test(n2[0])) b.fail("limite por clube", JSON.stringify(n2));
  // intocável e troca de relacionados
  b.click({ act: "olTab", v: "elenco" }); const t0 = b.ev("JSON.stringify(olLoad().club.team.s)");
  const ids = b.ev("(t=>[t.p[t.s[3]][9],t.p[olReserves(t)[0]][9]])(olLoad().club.team)"); b.click({ act: "olSel", v: ids[0] }); b.click({ act: "olSel", v: ids[1] });
  if (b.ev("JSON.stringify(olLoad().club.team.s)") === t0) b.fail("troca de relacionados", b.ev("ol.msg"));
  ["olLk"].forEach(a => { const x = b.ev("olLoad().club.team.p.slice(0,4).map(q=>q[9])"); x.forEach(id => b.click({ act: a, v: id })); });
  if (b.ev("olLoad().club.lk.length") !== 3) b.fail("intocáveis", "deveria parar em 3, ficou " + b.ev("olLoad().club.lk.length"));
  // temporada inteira
  b.click({ act: "olTab", v: "rodada" }); let jogos = 0, bids = 0;
  for (let r = 0; r < 7 && !b.errors.length; r++) {
    if (!b.tap("olPlay")) { b.fail("rodada", "sem botão de jogar na rodada " + (r + 1)); break; }
    if (!playTo(b, "sumula")) { b.fail("partida", "não chegou na súmula"); break; }
    if (!b.has("olEnd")) { b.fail("súmula", "sem Fechar o jogo"); break; }
    b.tap("olEnd"); jogos++;
    const open = b.ev(`olLoad().liga.of.map((o,k)=>[o,k]).filter(x=>x[0].para==="me"&&x[0].st==="aberta").map(x=>x[1])`);
    if (open.length) { bids++; b.click({ act: "olTab", v: "propostas" }); b.click({ act: "olBid", i: String(open[0]), v: bids % 2 ? "1" : "0" }); b.click({ act: "olTab", v: "rodada" }); }
  }
  const res = b.ev("Object.keys(olLoad().liga.res).length"); if (res !== 28) b.fail("rodadas", `${res} jogos com resultado, esperava 28`);
  const tab = b.ev("olTab(olLoad().liga)"); const sumJ = tab.reduce((a, c) => a + c.w + c.d + c.l, 0); if (sumJ !== 56) b.fail("tabela", "soma de jogos " + sumJ);
  b.click({ act: "olTab", v: "tabela" }); b.click({ act: "olTab", v: "hist" });
  const age0 = b.ev("olLoad().club.team.p[0][7]"); b.click({ act: "olTab", v: "rodada" }); if (!b.tap("olNext")) b.fail("virada", "sem o botão de nova temporada");
  const L2 = b.ev("olLoad().liga"); if (L2.season !== 2 || Object.keys(L2.res).length || L2.camp.length !== 1) b.fail("virada", JSON.stringify([L2.season, Object.keys(L2.res).length, L2.camp.length]));
  if (b.ev("olLoad().club.team.p[0][7]") !== age0 + 1) b.fail("idade", "não fez aniversário");
  // a escalação usada no jogo fica guardada; o jogo abre de novo
  b.tap("olPlay"); playTo(b, "sumula"); b.tap("olEnd");
  const sz = b.ev("localStorage.getItem('prancheta-online').length");
  b.note = `${jogos} jogos da temporada 1, ${bids} proposta(s) de bot respondida(s), campeão ${(L2.camp[0]||{}).n}, você em ${b.ev("(olLoad().club.hist[0]||{}).pos")}º; save online com ${Math.round(sz / 1024)} KB`;
  return b;
};
