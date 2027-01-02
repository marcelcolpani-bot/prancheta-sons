/* Sobras dos blocos feitos (sketch 45, bloco 3º-d): clube do grupo na Copa Continental e no Mundial (com jogo grande jogado por você),
   patrocínio, melhoria de estrutura (uma por ano) e mercado sugerido pelo técnico, clubes sul-americanos com nome novo (mundo novo e
   save antigo, que troca na virada do ano), torneios da Seleção com nome nosso, cores do clube amador e sala de troféus por país. */
const L = require("../lib");
const toEnd = b => { let g = 0; while (b.scr() !== "cfim" && g++ < 80 && !b.errors.length && !b.ended) L.play(b, 1, {}); return b.scr() === "cfim"; };
const car = (b, x) => b.ev(`(CS||S).car.${x}`);
const CID = /de (Bogotá|Montevidéu|Santiago|Quito|Lima|La Paz|Caracas|Assunção|Medellín|Guayaquil|Cali)/;
module.exports = Bot => {
  let b = new Bot("grupo-3d"); b.check("no início");
  const toHub = () => { let k = 0; while (!(b.scr() === "hub" && b.has("htab")) && k++ < 80 && !b.errors.length) L.step(b); return b.scr() === "hub"; };
  const reopen = nome => { const b2 = new Bot(nome); b2.errors.push(...b.errors); for (const k of Object.keys(b.B.store)) b2.B.store[k] = b.B.store[k]; b2.clicks = b.clicks; b.seen.forEach(s => b2.seen.add(s)); b = b2; b.check("ao reabrir"); return b.tap("resumeSave", d => d.v === "carr") || b.tap("resumeSave"); };
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "2"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  // --- nomes: mundo novo sem cidade real; torneios da Seleção; save antigo troca na virada ---
  if (CID.test(b.ev("JSON.stringify(getSA(S.car).map(k=>k.clubs.map(c=>c.n)))"))) b.fail("nomes", "mundo novo ainda tem clube sul-americano com cidade real");
  if (b.ev("natName(4)") !== "Taça Mundial das Nações" || b.ev("natName(2)") !== "Copa Continental de Seleções") b.fail("Seleção", "nomes dos torneios não trocaram");
  b.ev(`(()=>{const c=S.car;c.sa.forEach((k,i)=>{const o=SACOLD.find(x=>x[0]===k.pais);k.clubs.forEach((cl,j)=>{cl.n=o[2][j][0]})});c.nat={on:false,hist:[{y:0,t:"Copa América",won:true,st:"campeão"}]}})()`);
  if (!CID.test(b.ev("JSON.stringify(S.car.sa.map(k=>k.clubs.map(c=>c.n)))"))) b.fail("teste", "não consegui montar o save antigo com os nomes velhos");
  b.ev("S.car.hist=[{y:0,d:2,club:'x',pos:5},{y:0,d:0,club:'x',pos:1,k:'IT'}];S.car.goal=16;carFix(S)");
  if (b.ev("S.car.nat.hist[0].t") !== "Copa Continental de Seleções") b.fail("Seleção", "título antigo não ganhou o nome novo ao abrir");
  // --- cores do clube amador e sala de troféus ---
  const am = b.ev("(cupFill(S.car,[]).find(e=>e.am)||{}).n||''");
  if (!am) b.fail("amador", "a copa de um país com poucos clubes não tem amador na chave");
  else if (!b.ev(`!!COL[${JSON.stringify(am)}]`) || /#888/.test(b.ev(`flagBg(${JSON.stringify(am)})`))) b.fail("amador", "clube amador sem cores");
  // a cor tem que voltar ao abrir um save (carFix), sem depender de a chave ter sido criada nesta sessão
  if (am && !b.ev(`(()=>{const n=${JSON.stringify(am)},c0=JSON.stringify(COL[n]);delete COL[n];S.car.grp.cups={IT:{br:[{n,am:1,r:60}]}};carFix(S);const ok=JSON.stringify(COL[n])===c0;S.car.grp.cups={};return ok})()`)) b.fail("amador", "a cor do clube amador não volta igual ao reabrir o save");
  L.step(b); toHub();
  let trof = "";
  for (const t of b.btns().filter(x => x.ds.act === "htab")) { b.click(t.ds); if (/Sala de troféus/.test(b.html())) trof = b.html(); }
  if (!trof) b.fail("troféus", "não achei a sala de troféus em nenhuma aba");
  else { if (!/(Serie A|Liga Itálica), Itália/.test(trof)) b.fail("troféus", "título da Itália não aparece com o nome de lá"); if (!/Copa Continental de Seleções/.test(trof)) b.fail("troféus", "sem a taça da Seleção com nome novo"); if (/Copa América|Copa do Mundo/.test(trof)) b.fail("troféus", "ainda mostra nome antigo de torneio"); }
  b.tap("htab", d => d.v === "jogo");
  L.play(b, 1, {});
  if (!toEnd(b)) { b.fail("ano 1", "não chegou no fim do ano"); return b; }
  b.ev("S.car.wal=5000"); b.check("com dinheiro");
  b.click({ act: "ownBuy", i: String(b.ev("S.car.end.sale.findIndex(x=>x.cur)")) });
  b.ev("S.car.goal=16"); L.step(b); toHub();
  if (CID.test(b.ev("JSON.stringify(S.car.sa.map(k=>k.clubs.map(c=>c.n)))"))) b.fail("nomes", "save antigo não trocou os nomes na virada de temporada");
  if (!reopen("grupo-3d-reaberto")) { b.fail("save", "botão Continuar não apareceu"); return b; }
  L.play(b, 1, {});
  if (!toEnd(b)) { b.fail("ano 2", "não chegou no fim do ano"); return b; }
  const fi = b.ev("S.car.end.grp.gsale.findIndex(x=>x.k!==(S.car.pais||'BR')&&x.d===0)");
  if (fi < 0) { b.fail("lista", "sem clube de primeira divisão de fora"); return b; }
  const n2 = b.ev(`S.car.end.grp.gsale[${fi}].n`);
  b.click({ act: "grpBuy", i: String(fi) }); b.click({ act: "grpHire", i: "0", v: "1" });
  b.tap("grpGoal", d => d.v === "cn");
  if (!b.ev("grpN(S.car)")) { b.fail("grupo", "não comprou o clube de fora"); return b; }
  // o clube de fora fica muito forte e classificado: vai longe na Continental
  b.ev(`(()=>{const G=S.car.grp.clubs[0];grpLoc(S.car,G.n).c.r=125;G.contNext=1;G.cash=9000})()`); b.check("classificado");
  if (!/classificado para o ano que vem|Copa (Continental|Novo Mundo|Velho Mundo)/.test(b.html())) b.fail("fim do ano", "sem aviso de classificação");
  b.ev("S.car.goal=16"); L.step(b); if (!toHub()) { b.fail("ano 3", "não chegou na central"); return b; }
  if (!b.ev("!!S.car.grp.clubs[0].ct&&S.car.grp.clubs[0].ct.alive&&S.car.grp.clubs[0].ct.gr.length===3")) { b.fail("continental", "o clube classificado não entrou na Continental: " + b.ev("JSON.stringify(S.car.grp.clubs[0].ct||null)")); return b; }
  b.tap("htab", d => d.v === "grp");
  if (!/Patrocínio e estrutura/.test(b.html()) || !/Copa (Continental|Novo Mundo|Velho Mundo)/.test(b.html())) b.fail("aba Grupo", "faltam patrocínio e estrutura ou a Continental");
  // --- melhoria: uma por ano ---
  const c0 = car(b, "grp.clubs[0].cash");
  if (!b.tap("grpUp", d => d.i === "0" && d.v === "ct")) b.fail("estrutura", "sem botão de melhorar o centro de treinamento");
  if (car(b, "grp.clubs[0].up.ct") !== 1 || !(car(b, "grp.clubs[0].cash") < c0)) b.fail("estrutura", "a melhoria não subiu de nível ou não custou: " + b.ev("gmsg"));
  if (b.has("grpUp")) b.fail("estrutura", "deixou fazer duas melhorias no mesmo ano");
  if (!/já fez a melhoria/.test(b.ev("grpUp(S,0,'com')"))) b.fail("estrutura", "a regra de uma por ano não segurou");
  // --- mercado ---
  if (!b.has("grpMk", d => d.v === "b0") || !b.has("grpMk", d => d.v === "s0")) b.fail("mercado", "janela aberta e sem sugestão de compra e de venda");
  else { const c1 = car(b, "grp.clubs[0].cash"), nb = b.ev("S.car.grp.clubs[0].mk.buy.length");
    b.tap("grpMk", d => d.v === "b0");
    if (!(car(b, "grp.clubs[0].cash") < c1) || b.ev("S.car.grp.clubs[0].mk.buy.length") !== nb - 1 || !(car(b, "grp.clubs[0].rx") > 0)) b.fail("mercado", "a compra não saiu do caixa ou não reforçou o time: " + b.ev("gmsg"));
    const c2 = car(b, "grp.clubs[0].cash"); b.tap("grpMk", d => d.v === "s0");
    if (!(car(b, "grp.clubs[0].cash") > c2)) b.fail("mercado", "a venda não entrou no caixa: " + b.ev("gmsg"));
    if (b.ev("(()=>{const q=gSqOf(S,S.car.grp.clubs[0]);return q.slots.filter(Boolean).length!==11||q.bench.filter(Boolean).length<5})()")) b.fail("mercado", "o elenco ficou torto depois de comprar e vender"); }
  b.tap("htab", d => d.v === "jogo");
  // --- joga até o jogo grande da Continental (semifinal), assume, e segue ---
  let g = 0, saw = false;
  while (g++ < 900 && !b.errors.length && b.scr() !== "cfim") {
    if (b.scr() === "hub" && b.has("grpBig") && b.ev("S.car.grp.big.some(x=>x.t==='cont'&&!x.res&&!x.no)")) { saw = true; break; }
    if (b.scr() === "hub") { let k = 0; while (b.ev("S.car.grp.big.some(x=>x.t!=='cont'&&!x.res&&!x.no)") && b.has("grpBigNo") && k++ < 4) b.click({ act: "grpBigNo", i: String(b.ev("S.car.grp.big.findIndex(x=>x.t!=='cont'&&!x.res&&!x.no)")) }); }
    if (!L.step(b)) break;
  }
  if (!saw) { b.fail("continental", "a oferta da semifinal não apareceu: " + b.ev("JSON.stringify(S.car.grp.clubs[0].ct)")); return b; }
  if (!b.ev("S.car.grp.clubs[0].ct.log.length>=4&&S.car.grp.clubs[0].fin.k>0")) b.fail("continental", "sem jogos no histórico ou sem premiação no caixa");
  b.click({ act: "grpBig", i: String(b.ev("S.car.grp.big.findIndex(x=>x.t==='cont'&&!x.res&&!x.no)")) });
  if (b.scr() !== "nat" || !/Jogo grande/.test(b.html()) || !/Copa (Continental|Novo Mundo|Velho Mundo), semifinal/.test(b.html())) { b.fail("jogo grande", "a tela do jogo grande da Continental não abriu: " + b.scr()); return b; }
  g = 0; while (g++ < 400 && !b.errors.length && !(b.scr() === "hub" && b.ev("!CS"))) { if (!L.step(b)) break; }
  const res = JSON.parse(b.ev("JSON.stringify((S.car.grp.big.find(x=>x.t==='cont'&&x.stage===3)||{}).res||null)"));
  if (!res) { b.fail("jogo grande", "o resultado da semifinal não ficou guardado"); return b; }
  // daqui pra frente deixa tudo com o técnico e vai até o fim do ano
  g = 0; while (g++ < 1200 && !b.errors.length && b.scr() !== "cfim") { if (b.scr() === "hub") { let k = 0; while (b.has("grpBigNo") && k++ < 5) b.tap("grpBigNo"); } if (!L.step(b)) break; }
  if (b.scr() !== "cfim") { b.fail("ano 3", "não chegou no fim do ano"); return b; }
  const ct = JSON.parse(b.ev("JSON.stringify(S.car.grp.clubs[0].ct)")), l3 = ct.log.find(x => x.c === "cont" && x.s === "semifinal");
  if (!l3 || !l3.me || l3.gf !== res.gf || l3.ga !== res.ga) b.fail("jogo grande", "a semifinal não usou o placar que você jogou: " + JSON.stringify([l3, res]));
  if (l3 && l3.win && !ct.log.some(x => x.c === "cont" && x.s === "final")) b.fail("continental", "ganhou a semifinal e a final não foi jogada");
  if (ct.won && !ct.log.some(x => x.c === "mund")) b.fail("mundial", "campeão continental e não jogou o Mundial");
  if (ct.won && !b.ev("S.car.grp.kcs.length")) b.fail("objetivo", "o título continental do clube do grupo não contou pro objetivo");
  if (ct.alive) b.fail("continental", "a campanha não foi fechada até o fim do ano");
  if (!/Copa (Continental|Novo Mundo|Velho Mundo)/.test(b.html())) b.fail("fim do ano", "sem a linha da Continental no cartão do clube");
  if (!/Patrocínio e estrutura/.test(b.html())) b.fail("fim do ano", "sem patrocínio e estrutura no cartão do clube");
  const kb = Math.round(JSON.stringify(b.B.store).length / 1024);
  const n = L.play(b, 2, {});
  b.note = `Continental do clube do grupo: ${ct.mw ? "campeão continental e mundial" : ct.won ? "campeão continental" : "caiu " + ct.out}, semifinal jogada por você (${res.gf} x ${res.ga}); melhoria, compra e venda aprovadas; nomes, cores e troféus conferidos; save com ${kb} KB; jogou mais ${n}`;
  return b;
};
