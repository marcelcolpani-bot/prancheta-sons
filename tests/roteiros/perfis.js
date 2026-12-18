/* sketch 86: perfil silencioso, conquistas, Série A por mérito, começo turbinado, achei um problema, economia nova. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("perfis");
  if (!b.html().includes("pvG")) b.fail("início", "sem os blocos Pra você");
  b.tap("cqOpen"); if (b.ev("scr") !== "conq") b.fail("conquistas", "não abriu"); b.tap("go", d => d.to === "home");
  b.tap("bugOpen"); b.ev(`bugTx="teste de aviso"`); b.tap("bugOk"); if (b.ev(`lsGet(BGK,[]).length`) !== 1) b.fail("aviso", "não guardou");
  b.tap("go", d => d.to === "home");
  b.ev("for(let i=0;i<5;i++)pfBump('E')"); if (b.ev("pfTop()[0]") !== "E") b.fail("perfil", "não percebeu Espírito livre");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "0");
  if (b.ev("setup.cdiv") === 0) b.fail("Série A", "abriu sem mérito");
  if (!b.html().includes("abre por mérito")) b.fail("Série A", "sem o aviso do cadeado");
  b.ev(`ljLoad().prem=true`); b.tap("d1Ad"); if (b.ev("setup.cdiv") !== 0) b.fail("Série A", "atalho não liberou");
  b.tap("turbo"); if (!b.ev("setup.turbo")) b.fail("turbo", "não marcou");
  b.tap("cClub"); b.tap("cTec"); b.tap("go", d => d.to === "setup"); b.tap("startDraft");L.draft(b);
  if (!b.ev("S&&S.car&&S.car.turbo")) b.fail("turbo", "não aplicou");
  if (b.ev("stOf(S.car).est") < 2) b.fail("turbo", "nível não subiu");
  b.ev(`ljLoad().prem=false`);
  if (!/ bi$/.test(b.ev("money(30)"))) b.fail("escala", "money(30) não mostra bilhão: " + b.ev("money(30)"));
  if (b.ev("lgOf({pais:'EN'}).p") <= b.ev("lgOf({pais:'BR'}).p")) b.fail("países", "Inglaterra sem mais prestígio que o Brasil");
  if (b.ev("fameOf({ovr:90,age:28})") !== 6) b.fail("fama", "90 de força não é Mundial");
  if (b.ev("STC[13]/STC[0]") < 29) b.fail("estrutura", "curva diferente de 30x");
  // transferências entre países: proposta de fora com país e preço pelo dinheiro da liga; motivo da recusa pelo perfil
  const fo = JSON.parse(b.ev(`JSON.stringify(plOffer(S.car,squad(S)[0],0))`));
  if (!fo.pais || !(fo.price > 0)) b.fail("fora", "proposta de fora sem país ou preço");
  if (b.ev(`ctCode("Inglaterra")`) !== "EN") b.fail("fora", "nome do país não vira código");
  if (b.ev(`pfWhy({pais:"BR"},{id:1,pf:"A",ovr:80,age:25},"Inglaterra")`) == null) b.fail("fora", "ambicioso inglês aceitou vir pro Brasil sem motivo");
  b.note = "transferência entre países, Pra você, conquistas, aviso, perfil, cadeado da Série A, turbo, escala bi, países, fama, curva";
  return b;
};
