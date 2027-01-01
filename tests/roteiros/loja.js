/* sketch 69: loja, Premium, pacote diário, anúncios (obrigatórios e premiados), evento da semana, desafio diário e cosméticos. */
const L = require("../lib");
function playTo(b, until) { for (let g = 0; g < 500 && b.scr() !== until && !b.errors.length; g++) { if (!L.step(b)) break; } return b.scr() === until; }
module.exports = async Bot => {
  const b = new Bot("loja"); b.ev(`(()=>{const L=ljLoad();L.ads.on=true;ljSave()})()`); b.check("no início");
  if (!/Desafio diário/.test(b.html()) || !/Loja/.test(b.html())) b.fail("tela inicial", "sem desafio diário ou loja");
  // loja: pacote, compra, uso
  b.tap("ljOpen"); if (b.scr() !== "loja") { b.fail("loja", "não abriu"); return b; }
  const mo0 = b.ev("ljLoad().mo"); b.tap("ljPack"); const mo1 = b.ev("ljLoad().mo"), own1 = b.ev("ljLoad().own.length");
  if (mo1 <= mo0 && !own1) b.fail("pacote diário", "não deu nada"); if (b.has("ljPack")) b.fail("pacote diário", "abriu duas vezes no mesmo dia");
  b.ev(`ljAdd(500,"teste")`); for (const k of ["kit", "mold", "esc", "com"]) { b.click({ act: "ljTab", v: k }); const id = b.ev(`(ljShop("${k}").find(x=>!x.ev&&!x.pass&&!x.prem&&!ljOwn(x.id)&&x.p<=ljLoad().mo)||{}).id`); if (!id) continue; b.click({ act: "ljVer", v: id }); if (b.scr() !== "ljVer") b.fail("prévia", "não abriu a prévia de " + id); const x = b.has("ljBuy") || b.has("ljBuyV"); if (x) b.click(x.ds); b.click({ act: "ljBackL" }); }
  const eq = b.ev("JSON.stringify(ljLoad().eq)"); if (Object.keys(JSON.parse(eq)).length !== 4) b.fail("compra e uso", eq);
  b.click({ act: "ljBuy", v: "kit-giz" }); if (b.ev("ljOwn('kit-giz')")) b.fail("item de evento", "deu pra comprar");
  b.click({ act: "pay", v: "mo400" }); b.tap("ljBack");
  // desafio diário: mesmo time e adversário no mesmo dia, oficial uma vez, treino depois, código comparável
  b.tap("diaOpen"); if (b.scr() !== "dia") { b.fail("desafio", "não abriu"); return b; }
  const day = b.ev("ljDay()"), t1 = b.ev(`JSON.stringify((()=>{const T=diaTeams("${day}");return [T.meu.p,T.op.p,T.op.i]})())`), t2 = b.ev(`JSON.stringify((()=>{const T=diaTeams("${day}");return [T.meu.p,T.op.p,T.op.i]})())`);
  if (t1 !== t2) b.fail("desafio diário", "o mesmo dia gerou times diferentes");
  const t3 = b.ev(`JSON.stringify(diaTeams("2026-01-01").op.p)`); if (t3 === JSON.stringify(JSON.parse(t1)[1])) b.fail("desafio diário", "dias diferentes deram o mesmo adversário");
  b.tap("diaGo"); if (b.scr() !== "pre") { b.fail("desafio", "não foi pra preparação"); return b; }
  if (!playTo(b, "sumula")) { b.fail("desafio", "não chegou na súmula"); return b; } b.tap("diaEnd");
  const of1 = b.ev(`JSON.stringify(diaOf("${day}"))`); if (of1 === "null") b.fail("desafio", "não guardou o oficial");
  if (b.ev("Math.random.name") !== "random") b.fail("sorte com semente", "o Math.random não voltou ao normal");
  b.tap("diaGo"); playTo(b, "sumula"); b.tap("diaEnd"); if (b.ev(`JSON.stringify(diaOf("${day}"))`) !== of1) b.fail("treino", "o treino mudou o oficial");
  const code = b.ev(`diaCode("${day}",{gf:4,ga:0,pw:null},"Silvio")`); b.click({ act: "diaF", v: code });
  const rk = b.ev(`diaRank("${day}")`); if (!rk.some(x => x.n === "Silvio") || rk.length < 6) b.fail("ranking", JSON.stringify(rk.map(x => x.n)));
  b.click({ act: "diaF", v: code.slice(0, -1) + (code.endsWith("x") ? "y" : "x") }); if (!/não confere|cortado/.test(b.ev("lj.msg"))) b.fail("código do desafio mexido", b.ev("lj.msg"));
  const evn = b.ev("evtState().n"); b.tap("ljBack");
  // evento: força a semana do muro e confere a soma e o prêmio
  b.ev(`(()=>{const E=evtState();E.n=0;E.done=false;})()`); const evId = b.ev("evtCur().id");
  const fake = b.ev(`(()=>{const ev=evtCur();const S0={ins:Object.assign(Z(),planIns(ev.id==="contra"?"retranca":ev.id==="posse"?"posse":ev.id==="pressao"?"pressao":"equil"),{area:1}),slots:[]};
    let k=ev.id==="duelos"?"duel":ev.id==="diario"?"dia":"carr";for(let i=0;i<ev.g;i++)ljMatch(S0,{win:true,gf:4,ga:0},k,{first:true});return [(evtState().m||0)>=1,ljOwn(ev.it)]})()`);
  if (!fake[0] || !fake[1]) b.fail("evento da semana", `${evId}: completo ${fake[0]}, item ${fake[1]}`);
  // anúncios: Carreira, 4 partidas; anúncio aparece com teto de 7 minutos; Premium não vê
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec"); b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (b.has("rwRr") === undefined && b.ev("S.coins") === 0) b.fail("troca extra", "sem o botão");
  b.ev("S.coins=0"); b.check("sem trocas"); if (!b.tap("rwRr")) b.fail("troca extra", "sem o botão com as trocas zeradas"); else { if (b.scr() === "ad") { b.flush(); b.tap("adSkip"); } if (b.ev("S.coins") !== 1) b.fail("troca extra", "não ganhou a troca"); }
  if (!L.draft(b)) return b; L.step(b);
  let ads = 0, seen = new Set();
  for (let g = 0; g < 900 && b.ev("S.car.played||0") < 6 && !b.errors.length; g++) { if (b.scr() === "ad") { ads++; seen.add(b.ev("ADQ.k")); b.flush(); if (!b.tap("adSkip")) { b.fail("anúncio", "sem botão de continuar"); break; } continue; } if (b.scr() === "pre" && b.ev("ptab") !== "plano" && b.has("ptab", d => d.v === "plano") && !b.ev("M.olh")) { b.tap("ptab", d => d.v === "plano"); if (b.tap("rwOlh")) { b.flush(); b.tap("adSkip"); if (!b.ev("M.olh") || b.ev("ptab") !== "plano") b.fail("olheiro", "não mostrou o plano deles"); } } if (!L.step(b)) break; }
  const A = b.ev("JSON.stringify(ljLoad().ads)"); const obr = b.ev("ADLOG.filter(k=>k!=='rr'&&k!=='olh'&&k!=='dly'&&k!=='pack')"); obr.forEach(k => seen.add(k)); ads = obr.length;
  if (!ads) b.fail("anúncio obrigatório", "nenhum apareceu em 6 partidas da Carreira " + A);
  if (ads > 1) b.fail("teto de 7 minutos", `${ads} anúncios em menos de 7 minutos`);
  // libera o teto e confere o de 4 partidas
  b.ev(`(()=>{const A=ljLoad().ads;A.last=0;A.c4=4;ljSave()})()`);
  const n4 = b.ev("ADLOG.length");
  for (let g = 0; g < 300 && b.ev("ADLOG.length") === n4 && !b.errors.length; g++) { if (!L.step(b)) break; }
  if (b.scr() === "ad") { b.flush(); b.tap("adSkip"); }
  const k4 = b.ev("ADLOG[ADLOG.length-1]"); seen.add(k4); if (b.ev("ADLOG.length") === n4) b.fail("anúncio depois do teto", "não apareceu"); else if (k4 !== "4p" && k4 !== "jan") b.fail("anúncio de 4 partidas", "veio " + k4);
  // prêmio do dia em dobro
  for (let g = 0; g < 60 && b.scr() !== "hub"; g++) L.step(b); b.tap("htab", d => d.v === "jogo"); let dd = "sem prêmio hoje"; if (b.tap("dClaim")) { const c0 = b.ev("S.car.cash"); if (b.tap("dDbl")) { b.flush(); b.tap("adSkip"); if (!(b.ev("S.car.cash") > c0)) b.fail("prêmio em dobro", "caixa não subiu"); else dd = "prêmio do dia em dobro"; } else b.fail("prêmio em dobro", "sem botão"); }
  // Premium: sem obrigatório
  b.ev(`(()=>{const L=ljLoad();L.prem=true;L.ads.last=0;L.ads.c4=9;ljSave()})()`); let pa = 0; const np = b.ev("ADLOG.length");
  for (let g = 0; g < 300 && !b.errors.length && b.ev("S.car.played||0") < 10; g++) { if (b.scr() === "ad") { pa++; b.flush(); b.tap("adSkip"); continue; } if (!L.step(b)) break; }
  pa += b.ev("ADLOG.length") - np; if (pa) b.fail("Premium", `${pa} anúncio(s) obrigatório(s) com Premium: ${b.ev("ADLOG.slice(" + np + ").join()")}`);
  // cosméticos aplicados
  const cz = b.ev(`(()=>{const p=S.slots[0].p,h=fig(p,{}),e=escH(S.car.me,28),k=pitchKits()[0],it=ljEq("kit");return [/cz-mold/.test(h),/ezR/.test(e),k[0]===it.c[0]]})()`);
  if (cz.some(x => !x)) b.fail("cosméticos", JSON.stringify(cz));
  b.note = `pacote ok, 4 itens comprados e em uso, desafio diário igual no mesmo dia e oficial uma vez, ranking com ${rk.length}, evento "${evId}" completo, anúncios: ${[...seen].join(", ")}; Premium sem anúncio; ${dd}; cosméticos aplicados`;
  return b;
};
