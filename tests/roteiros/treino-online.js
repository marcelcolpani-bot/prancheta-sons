/* sketch 133: pontos de treino do online, gastos e tetos. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("treino-online"); const n = [];
  b.tap("rkOpen"); b.ev("rkq.nome='Treino FC'"); b.ev('rkNew("Unidos do Teste","4-3-3");render();true');
  if (!b.ev("!!rkLoad().me")) { b.fail("time", "não criou"); return b; }
  if (!/Treino do time/.test(b.html())) b.fail("tela", "sem o card de treino no ranking");
  // joga 1 jogo e ganha PT
  b.tap("rkGo"); b.tap("rkAI"); b.ev("M.gf=2;M.ga=0");
  for (let i = 0; i < 200 && b.scr() !== "rank"; i++) { if (b.has("dlEnd")) { b.tap("dlEnd"); continue } if (!L.step(b)) b.flush(); }
  const pt = b.ev("ptBox(rkLoad()).n"); if (!(pt >= 1)) b.fail("PT", "não ganhou ponto de treino: " + pt); n.push("PT depois do jogo " + pt);
  // dá pontos e gasta
  b.ev("(()=>{const o=rkLoad();ptBox(o).n=100;rkSave(o)})()");
  const i0 = b.ev("rkMe(rkLoad()).o.s[5]"), o0 = b.ev(`rkMe(rkLoad()).o.p[${i0}][5]`);
  b.ev(`PTSEL.rk=${i0};render()`); b.tap("ptGo", d => d.k === "ovr");
  const o1 = b.ev(`rkMe(rkLoad()).o.p[${i0}][5]`); if (!(o1 > o0)) b.fail("overall", "não subiu: " + o0 + " -> " + o1 + " " + b.ev("rkq.msg"));
  b.tap("ptGo", d => d.k === "fit"); if (!b.ev(`(rkMe(rkLoad()).o.fx||{})[${i0}]`)) b.fail("encaixe", "não gravou");
  b.tap("ptHab");
  if (!b.ev(`((rkMe(rkLoad()).o.hb||{})[${i0}]||[]).length`)) b.fail("habilidade", "não gravou: " + b.ev("rkq.msg"));
  // teto individual no Bronze: 82
  b.ev(`(()=>{const o=rkLoad(),t=rkMe(o).o;t.p[${i0}][5]=82;o.me=teamCode(t);rkSave(o)})()`); b.tap("ptGo", d => d.k === "ovr");
  if (!/ninguém passa de 82/.test(b.ev("rkq.msg"))) b.fail("teto", "passou do teto individual: " + b.ev("rkq.msg"));
  // habilidade entra no jogo
  b.tap("rkGo"); b.tap("rkAI"); const hb = b.ev(`(S.dlP||[])[${i0}]&&(S.dlP[${i0}].chx||[]).length`); if (!hb) b.fail("jogo", "habilidade não foi pro jogo");
  b.note = n.join(", ");
  return b;
};
