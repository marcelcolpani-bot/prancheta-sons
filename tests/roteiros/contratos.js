/* 336: aviso de contrato acabando abre a tela de contratos e dá pra renovar ali, um ou todos. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("contratos");
  b.tap("mode", d => d.v === "carr"); b.tap("cPais", d => d.v === "BR"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec");
  if (b.scr() !== "setup") b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b;
  for (let i = 0; i < 30 && b.scr() !== "hub"; i++) if (!L.step(b)) break;
  b.ev(`(()=>{const q=squad(S);q.forEach(p=>{p.ct=3;p.sad=0});q.sort((x,y)=>y.ovr-x.ovr).slice(0,4).forEach(p=>p.ct=1);q[3].sad=1;htab="jogo";render()})()`);
  if (!/data-act="ctAbre"/.test(b.ev("nvNeedsH(S)"))) b.fail("aviso", "não abre a tela de contratos");
  b.ev(`clubAct("ctAbre","",{dataset:{}})`);
  if (b.scr() !== "contr") b.fail("aviso", "foi pra " + b.scr());
  if (b.btns().filter(x => x.ds.act === "renE").length !== 3) b.fail("tela", "esperava 3 botões de renovar (o insatisfeito não negocia)");
  const f0 = b.ev("payroll(S)"); b.tap("renEY"); b.tap("renE");
  if (b.scr() !== "contr") b.fail("renovar", "saiu da tela: " + b.scr());
  if (b.ev("squad(S).filter(p=>p.ct<=1).length") !== 3) b.fail("renovar", "não renovou um");
  if (!b.tap("ctTodos")) b.fail("todos", "sem botão"); if (b.ev("squad(S).filter(p=>p.ct<=1).length") !== 1) b.fail("todos", "sobrou contrato");
  if (/undefined|NaN/.test(b.html())) b.fail("texto", "undefined ou NaN na tela");
  b.tap("ctVolta"); if (b.scr() !== "hub") b.fail("voltar", b.scr());
  b.note = "folha " + f0.toFixed(2) + " para " + b.ev("payroll(S)").toFixed(2); return b;
};
