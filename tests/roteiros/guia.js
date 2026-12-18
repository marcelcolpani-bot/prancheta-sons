/* sketch 94: as 8 dicas antigas saíram (a Taça ensina); nenhuma pode aparecer sozinha. sketch 72: dicas do começo (uma por tela, uma vez só), pular e rever; save claro e lembrete de backup. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("guia"); b.check("no início"); const seen = [];
  const tip = () => { const m = b.html().match(/data-act="tutOk" data-v="([a-z]+)"/); return m ? m[1] : null; };
  const ok = () => { const t = tip(); if (t) { seen.push(t); b.click({ act: "tutOk", v: t }); } return t; };
  if (ok()) b.fail("dica antiga", "a dica da tela inicial ainda aparece");
  b.tap("mode", d => d.v === "carr"); ok(); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec"); b.tap("go", d => d.to === "setup"); ok(); b.tap("startDraft"); ok();
  if (!L.draft(b)) return b; L.step(b); ok();
  // sketch 88: nada de dica no pré-jogo, na parada e na súmula; elas vêm no hub depois do primeiro jogo
  b.tap("prep"); if (tip()) b.fail("dica", "apareceu no pré-jogo"); b.tap("kick"); b.flush(); for (let g = 0; g < 20 && b.scr() === "match" && !b.ev("M.paused"); g++) b.flush(); if (tip()) b.fail("dica", "apareceu na parada");
  for (let g = 0; g < 200 && b.scr() !== "sumula"; g++) if (!L.step(b)) break; if (tip()) b.fail("dica", "apareceu na súmula");
  for (let g = 0; g < 30 && b.scr() !== "hub"; g++) if (!L.step(b)) break;
  for (let k = 0; k < 4 && b.scr() === "hub"; k++) { if (!ok()) break; b.ev("render()") }
  if (seen.length) b.fail("dicas antigas", "apareceram: " + seen.join(", "));
  if (b.scr() === "hub" && tip()) b.fail("dica", "repetiu na central");
  // save claro
  if (!/Salvo às|Ainda não salvo/.test(b.html())) b.fail("save claro", "a central não diz quando salvou");
  b.ev(`(()=>{const L=ljLoad();L.ads.m+=12;ljSave()})()`); b.check("12 partidas depois");
  if (!b.has("bkOut")) b.fail("lembrete de backup", "não apareceu depois de 12 partidas sem backup"); else { b.tap("bkOut"); b.check("depois do backup"); if (/sem backup/.test(b.html())) b.fail("lembrete de backup", "continuou depois do backup"); }
  // pular e rever
  b.ev(`(()=>{TUTM={d:{},off:false};tutSave(TUTM)})()`); b.check("dicas zeradas"); if (!tip()) b.fail("dica", "não voltou depois de zerar");
  b.tap("tutOff"); if (tip()) b.fail("pular", "dica continuou depois de pular"); b.tap("exitSave");
  if (!/Onde fica o seu jogo/.test(b.html())) b.fail("save claro", "tela inicial sem a explicação de onde fica o save");
  if (!b.has("tu2Rev")) b.fail("rever", "sem o botão de rever as dicas"); b.tap("tu2Rev"); if (b.scr() === "bv") b.tap("bvPular"); if (!/Lições/.test(b.html())) b.fail("rever", "tela de rever não abriu");
  b.note = `sem dicas antigas; lembrete de backup some depois do backup; pular e rever ok`;
  return b;
};
