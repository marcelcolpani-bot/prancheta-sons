/* sketch 94: primeira experiência como Taça de Pré-Temporada. Abertura com escolha de plano, 3 jogos de grupo, final ou 3º lugar,
   no máximo 2 intervenções de ensino por jogo (nenhuma na final), resumo só com o registrado, passeio curto; nada vai pro save. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("tutorial");
  if (!/Jogar a Taça/.test(b.html())) b.fail("oferta", "tela inicial sem oferta da Taça");
  b.tap("tu2Start"); if (b.scr() !== "tut2" || !b.ev("TC&&TC.step==='abre'")) { b.fail("abrir", "não abriu: " + b.scr()); return b; }
  const h0 = b.html();
  if (!/3 jogos e a final/.test(h0)) b.fail("abertura", "sem a linha da Taça");
  if ((h0.match(/data-act="tcPlan"/g) || []).length !== 3) b.fail("abertura", "não tem os 3 planos");
  if (/data-v="equil"[^>]*tcPlan|tcPlan[^>]*data-v="equil"/.test(h0)) b.fail("abertura", "equilibrado destacado");
  if (/O capitão/.test(h0)) b.fail("abertura", "capitão apareceu na abertura");
  if ((h0.match(/class="tcC"/g) || []).length !== 11) b.fail("abertura", "não mostrou as 11 cartas");
  if (b.has("tcKick")) b.fail("abertura", "dá pra começar sem escolher o plano");
  b.tap("tcPlan", d => d.v === "retranca");
  if (b.ev("planOf(S.ins,S,true)") !== "retranca") b.fail("abertura", "plano não ficou");
  if (b.ev("fast")||b.ev("spdNow()")!==0) b.fail("ritmo", "a Taça devia começar na velocidade lenta (sketch151)");
  b.tap("tcKick"); if (b.scr() !== "match") { b.fail("jogo 1", "não começou direto: " + b.scr()); return b; }
  const ens = [], ban = [];
  const jogo = n => {
    let seen = 0;
    for (let i = 0; i < 400 && b.scr() !== "tut2"; i++) {
      if (b.scr() === "match" && b.ev("M&&M.paused")) { if (/tcBan/.test(b.html())) seen++;
        if (n === 0 && b.ev("M.paused") === "ht") b.ev(`S.ins=Object.assign({},S.ins,planIns("posse"))`);
        if (n === 2 && b.ev("M.paused") === "p2" && b.ev("M.subs") === 0) { b.ev(`(()=>{const t=act(S).filter(s=>s.pos!=="GOL").sort((a,c)=>a.p.sta-c.p.sta)[0],bi=S.bench.findIndex(x=>x&&!x.left);if(t&&bi>=0){const o=t.p;t.p=S.bench[bi];S.bench[bi]=o;o.left=true;M.subs++}})()`) }
        if (n === 2 && b.ev("M.paused") === "ht") b.ev(`(M.vi=M.vi||{ind:{}}).k="motivar"`);
      }
      if (b.has("dlEnd")) { b.tap("dlEnd"); continue }
      if (!L.step(b)) b.flush();
    }
    ens.push(b.ev(`TC?TC.ens[${n}]:-1`)); ban.push(seen);
  };
  jogo(0); if (!b.ev("TC&&TC.step==='taca'")) { b.fail("jogo 1", "não voltou pra Taça: " + b.scr()); return b; }
  if (!/Grupo/.test(b.html()) || b.ev("TC.res.length") !== 2) b.fail("rodada", "rodada 1 sem os 2 jogos");
  if (b.ev("TC.g[0].chg") < 1) b.fail("jogo 1", "mudança de plano não registrada");
  if (!(b.ev("TC.g[0].gf") > b.ev("TC.g[0].ga"))) b.fail("jogo 1", "mexeu no intervalo e não virou: " + b.ev("TC.g[0].gf") + " x " + b.ev("TC.g[0].ga"));
  if (b.ev("S.slots.filter(z=>z.p&&!canPlay(z.p,z.pos)).length")) b.fail("time", "time de demonstração com jogador fora de posição");
  for (let n = 1; n < 3; n++) { b.tap("tcNext"); if (b.scr() !== "pre") { b.fail("jogo " + (n + 1), "não foi pro pré-jogo: " + b.scr()); return b; } b.tap("kick"); jogo(n);
    if (!b.ev("TC&&TC.step==='taca'")) { b.fail("jogo " + (n + 1), "não voltou pra Taça"); return b; } }
  if (b.ev("TC.res.filter(r=>r.g).length") !== 6) b.fail("grupo", "grupo não fechou 6 jogos");
  const fin = b.ev("tcIsFinal()");
  if (!new RegExp(fin ? "Jogar a final" : "Jogar o 3º lugar").test(b.html())) b.fail("chave", "botão da 4ª partida errado");
  b.tap("tcNext"); if (!/Sem dicas agora/.test(b.html())) b.fail("final", "sem o aviso de final sem dicas");
  b.tap("kick"); jogo(3);
  if (!b.ev("TC&&TC.step==='fim'")) { b.fail("final", "não chegou ao fim: " + b.scr()); return b; }
  if (ens.some((e, i) => e > 2) || ens[3] !== 0 || ban[3] !== 0) b.fail("ensino", "intervenções por jogo: " + ens.join(",") + " / banners " + ban.join(","));
  if (ens[0] < 1 || ens[1] < 1) b.fail("ensino", "jogos 1 e 2 sem ensino: " + ens.join(","));
  const hf = b.html();
  if (!/Taça Pré-Temporada/.test(hf) || !/Começar sua carreira/.test(hf)) b.fail("fim", "sem título ou chamada");
  if (b.ev("TC.g.length") !== 4) b.fail("fim", "não registrou as 4 partidas");
  if (b.ev("TC.res.filter(r=>r.n===3).length") !== 2) b.fail("fim", "a outra partida da 4ª rodada não rodou");
  b.tap("tcCarr"); if (b.scr() !== "home" || b.ev("TU2T") !== 0) b.fail("passeio", "passeio não começou");
  if (b.ev("TU2TOUR.length") !== 4) b.fail("passeio", "passeio não tem 4 destaques");
  for (let i = 0; i < 3; i++) b.tap("tu2TNext");
  if (!/Começar a carreira/.test(b.html())) b.fail("passeio", "último passo sem chamada da carreira");
  if (b.ev("tu2Load().st") !== "feito") b.fail("estado", "Taça não ficou como feita");
  if (b.ev("fast")) b.fail("ritmo", "velocidade rápida não voltou ao normal");
  if (b.ev("SMODES.some(m=>loadSave(m))")) b.fail("separação", "Taça gravou save de modo");
  if (b.ev("dlLoad().hist.length")) b.fail("separação", "Taça entrou no histórico do duelo");
  b.tap("tu2TNext");
  if (/Jogar a Taça/.test(b.html()) && /Primeira vez aqui/.test(b.html())) b.fail("oferta", "oferta continua depois de feito");
  b.tap("tu2Rev"); if (b.scr() !== "bv") b.fail("rever", "não abriu as boas-vindas"); b.tap("bvPular"); if (!/Ler o adversário/.test(b.html())) b.fail("rever", "lições novas não apareceram");
  b.note = `4 partidas (${fin ? "final" : "3º lugar"}), ensino por jogo ${ens.join("/")}, resumo e passeio`;
  return b;
};
