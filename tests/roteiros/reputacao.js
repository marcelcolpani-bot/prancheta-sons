/* Reputação do técnico (sketch 44): peso por divisão, tetos por currículo, save antigo acima do teto,
   textos de "o que falta" na aba Clube e no fim do ano. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("reputacao"); b.check("no início");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  // tetos por currículo, com históricos montados à mão
  const cap = (hist, extra) => b.ev(`repCap(Object.assign({div:3,hist:${JSON.stringify(hist)},nat:{hist:[]}},${JSON.stringify(extra || {})}))`);
  const casos = [
    [[{ d: 3, pos: 1, up: true }], null, 8, "campeão da 4ª divisão"],
    [[{ d: 1, pos: 1, up: true, cup: true }], null, 8, "campeão e copa na 2ª divisão"],
    [[], { div: 0 }, 13, "treinando na 1ª divisão"],
    [[{ d: 0, pos: 5 }], null, 13, "já treinou na 1ª"],
    [[{ d: 0, pos: 1 }], null, 17, "título de liga na 1ª"],
    [[{ d: 0, pos: 9, cup: true }], null, 17, "copa na 1ª"],
    [[{ d: 0, pos: 2, kc: true }], null, 19, "1 continental"],
    [[{ d: 0, pos: 2, kc: true }, { d: 0, pos: 3, kc: true }], null, 30, "2 continentais"],
    [[{ d: 0, pos: 2, kc: true }], { nat: { hist: [{ won: true }] } }, 30, "1 continental e 1 título com a Seleção"],
  ];
  for (const [h, x, want, nome] of casos) { const got = cap(h, x); if (got !== want) b.fail("teto", `${nome}: esperado ${want}, veio ${got}`); }
  // repAdd não fura o teto
  if (b.ev("(()=>{const c={div:3,hist:[],rep:7};repAdd(c,5);return c.rep})()") !== 8) b.fail("repAdd", "prêmio furou o teto de 8");
  // aba Clube mostra o que falta
  L.step(b);
  let viu = false;
  for (const t of b.btns().filter(x => x.ds.act === "htab")) { b.click(t.ds); if (/Teto de hoje: 8/.test(b.html()) && /falta treinar na primeira divisão/.test(b.html())) viu = true; }
  if (!viu) b.fail("tela", "nenhuma aba da central mostra o teto e o que falta");
  b.tap("htab", d => d.v === "jogo");
  // temporada inteira na Série D: a conta do fim do ano bate com a regra e respeita o teto
  let g = 0; while (b.scr() !== "cfim" && g++ < 60 && !b.errors.length) L.play(b, 1, {});
  if (b.scr() !== "cfim") { b.fail("temporada", "não chegou no fim do ano"); return b; }
  const e = b.ev("JSON.parse(JSON.stringify({pos:S.car.end.pos,goal:S.car.end.goal,up:S.car.end.up,down:S.car.end.down,cup:S.car.end.cup,rep:S.car.end.rep,now:S.car.rep,d:S.car.end.d}))");
  const diff = e.goal - e.pos, want = Math.min(8, (Math.max(0, diff) * 0.5 + (e.up ? 3 : 0) + (e.pos === 1 ? 2 : 0) + (e.cup ? 2 : 0)) * b.ev("REPW[3]") + Math.min(0, diff) * 0.5 - (e.down ? 3 : 0));
  if (Math.abs(e.now - Math.max(-10, want)) > 0.01) b.fail("conta do ano", `meta ${e.goal}, ficou em ${e.pos}: esperado ${want.toFixed(2)}, veio ${e.now}`);
  if (!/Teto de hoje|Nível mundial/.test(b.html())) b.fail("fim do ano", "sem o texto do teto");
  // save antigo com reputação acima do teto: cai pro teto ao abrir
  L.play(b, 1, {});
  b.ev("S.car.rep=13.5;save()");
  const c = new Bot("reputacao-antigo"); c.errors.push(...b.errors);
  for (const k of Object.keys(b.B.store)) c.B.store[k] = b.B.store[k];
  c.check("ao reabrir");
  if (!c.tap("resumeSave", d => d.v === "carr") && !c.tap("resumeSave")) { c.fail("save antigo", "botão Continuar não apareceu"); return c; }
  const r = c.ev("S.car.rep"), cp = c.ev("repCap(S.car)");
  if (r > cp) c.fail("save antigo", `reputação ${r} ficou acima do teto ${cp}`);
  const n = L.play(c, 2, {});
  c.clicks += b.clicks; b.seen.forEach(s => c.seen.add(s));
  c.note = `Série D: meta ${e.goal}, ficou em ${e.pos}, reputação foi a ${e.now.toFixed(2)}; save com 13,5 abriu com ${r} (teto ${cp}) e jogou mais ${n}`;
  return c;
};
