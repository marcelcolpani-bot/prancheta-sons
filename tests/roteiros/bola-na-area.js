/* Dificuldades e "Bola na área" (sketch 46): a instrução nova aparece no ajuste fino (antes do sorteio e antes do jogo), o plano pronto
   "Bola na área" marca "Pelo alto", save antigo sem a instrução abre em "Mista", o relatório do adversário diz onde rende mais,
   a conta do motor muda com a opção, e o ajuste de dificuldade chega no adversário da partida. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("bola-na-area"); b.check("no início");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "2"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta"); b.tap("cDif", d => d.v === "2");
  b.tap("go", d => d.to === "setup");
  // antes do sorteio: plano pronto marca "Pelo alto"; ajuste fino tem a instrução logo depois de "Por onde ataca"
  b.tap("plan", d => d.v === "area");
  if (b.ev("setup.ins.area") !== 1) b.fail("plano pronto", "o plano Bola na área não marcou Pelo alto");
  if (b.ev("planOf(setup.ins,null,false)") !== "area") b.fail("plano pronto", "o plano Bola na área deixou de ser reconhecido");
  b.tap("fine");
  if (!b.has("ins", d => d.k === "area")) b.fail("ajuste fino", "sem a instrução Bola na área");
  if (b.ev("INS.findIndex(x=>x[0]==='area')-INS.findIndex(x=>x[0]==='lado')") !== 1) b.fail("ajuste fino", "a instrução nova não ficou junto de Por onde ataca");
  b.tap("ins", d => d.k === "area" && d.v === "-1");
  if (b.ev("setup.ins.area") !== -1) b.fail("ajuste fino", "tocar em Pelo chão não mudou a instrução");
  b.tap("plan", d => d.v === "equil"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  L.step(b);
  // save antigo: sem a instrução, abre em Mista e joga
  b.ev("delete S.ins.area;if(S.base&&S.base.ins)delete S.base.ins.area;save()");
  const c = new Bot("bola-na-area-antigo"); c.errors.push(...b.errors);
  for (const k of Object.keys(b.B.store)) c.B.store[k] = b.B.store[k];
  c.check("ao reabrir");
  if (!c.tap("resumeSave", d => d.v === "carr") && !c.tap("resumeSave")) { c.fail("save antigo", "botão Continuar não apareceu"); return c; }
  let k = 0; while (c.scr() !== "pre" && k++ < 20) L.step(c);
  if (c.scr() !== "pre") { c.fail("pré-jogo", "não cheguei na preparação: " + c.scr()); return c; }
  if (c.ev("M.opp.db") !== c.ev("DIFB[2]") || !(c.ev("DIFB[0]") < c.ev("DIFB[1]") && c.ev("DIFB[1]") < c.ev("DIFB[2]"))) c.fail("dificuldade", "o ajuste da dificuldade difícil não chegou no adversário: " + c.ev("M.opp.db"));
  c.tap("ptab", d => d.v === "plano");
  if (!/bola na área rende mais|rendem parecido hoje/.test(c.html())) c.fail("relatório", "a aba Plano não diz onde a bola na área rende mais");
  if (!c.has("fine")) c.fail("pré-jogo", "sem o botão do ajuste fino");
  if (!/aria-pressed="true"/.test((c.html().match(/data-k="area" data-v="0"[^>]*/) || [""])[0])) { c.tap("fine"); }
  if (c.ev("S.ins.area") !== 0) c.fail("save antigo", "a instrução devia nascer em Mista, veio " + c.ev("S.ins.area"));
  if (!/data-k="area" data-v="0" aria-pressed="true"/.test(c.html())) c.fail("save antigo", "o ajuste fino não mostra Mista marcada");
  // a conta muda com a opção: zaga deles fraca no alto favorece "Pelo alto", forte favorece "Pelo chão"
  const q = (zag, ar) => c.ev(`(()=>{const a=prof(S),d=prof(M.opp);d.zagAER=${zag};return routeQ("lado",Object.assign(Z(),{area:${ar}}),Z(),a,d)})()`);
  if (!(q(45, 1) > q(45, 0) && q(45, 0) > q(45, -1))) c.fail("motor", "contra zaga fraca no alto, Pelo alto devia render mais que Mista e Mista mais que Pelo chão");
  if (!(q(99, -1) > q(99, 0) && q(99, 0) > q(99, 1))) c.fail("motor", "contra zaga forte no alto, Pelo chão devia render mais");
  c.tap("ins", d => d.k === "area" && d.v === "1");
  const n = L.play(c, 3, {});
  if (c.ev("S.ins.area") !== 1) c.fail("instrução", "Pelo alto não ficou guardado depois dos jogos");
  c.clicks += b.clicks; b.seen.forEach(s => c.seen.add(s));
  c.note = `instrução no ajuste fino, plano pronto em Pelo alto, save antigo em Mista, relatório e conta do motor conferidos; ${n} partidas em Pelo alto no difícil`;
  return c;
};
