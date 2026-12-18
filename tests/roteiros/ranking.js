/* sketch 92: Liga de ranking com bots. Cria o time igual pra todos, fila cai na IA, pontos 3/1/0, limite de 10 por dia, ciclo semanal. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("ranking");
  if (!/Liga de ranking/.test(b.html())) b.fail("tela inicial", "sem o cartão da Liga de ranking");
  if (/às 20h/.test(b.html())) b.fail("tela inicial", "ainda fala em 20h");
  if (/Carreira online/.test(b.html())) b.fail("tela inicial", "ainda chama de Carreira online");
  b.tap("rkOpen"); if (b.scr() !== "rank") { b.fail("liga", "não abriu"); return b; }
  b.tap("rkCria"); if (b.ev("!!rkLoad().me")) b.fail("time", "criou sem nome");
  b.ev("rkq.nome='Unidos da Prancheta'"); b.tap("rkForm", d => d.v === "4-4-2"); b.tap("rkCria");
  if (!b.ev("!!rkLoad().me")) { b.fail("time", "não criou: " + b.ev("rkq.msg")); return b; }
  const avg = b.ev("Math.round(rkMe(rkLoad()).o.p.slice(0,11).reduce((a,q)=>a+q[5],0)/11)");
  if (Math.abs(avg - 70) > 3) b.fail("igualdade", "time não nasce perto de 70: " + avg);
  b.tap("rkGo"); if (!/Procurando rival/.test(b.html())) b.fail("fila", "sem fila");
  b.tap("rkAI"); if (b.scr() !== "pre") { b.fail("jogo", "não começou: " + b.scr()); return b; }
  if (!/Liga de ranking/.test(b.ev("M.label"))) b.fail("jogo", "rótulo errado");
  for (let i = 0; i < 200 && b.scr() !== "rank"; i++) { if (b.has("dlEnd")) { b.tap("dlEnd"); continue } if (!L.step(b)) b.flush(); }
  if (b.scr() !== "rank") { b.fail("jogo", "não voltou pra liga: " + b.scr()); return b; }
  const o = JSON.parse(b.ev("JSON.stringify(rkLoad())")), x = o.hist[0];
  if (!x) b.fail("pontos", "jogo não registrado");
  else { const exp = x.gf > x.ga ? 3 : x.gf === x.ga && !x.pens ? 1 : x.pens ? x.p : 0; if (o.pts !== x.p || x.p !== exp && !x.pens) b.fail("pontos", "pontos errados: " + JSON.stringify(x) + " " + o.pts); }
  if (b.ev("dlLoad().hist.length")) b.fail("separação", "jogo da liga entrou no histórico do duelo");
  // limite diário: com 10 já jogados, o próximo não vale ponto
  b.ev("(()=>{const o=rkLoad();o.day.n=10;rkSave(o)})()"); const p0 = b.ev("rkLoad().pts");
  b.tap("rkGo"); b.tap("rkAI"); b.ev("M.gf=3;M.ga=0");
  for (let i = 0; i < 200 && b.scr() !== "rank"; i++) { if (b.has("dlEnd")) { b.tap("dlEnd"); continue } if (!L.step(b)) b.flush(); }
  if (b.ev("rkLoad().pts") !== p0) b.fail("limite", "11º jogo do dia valeu ponto");
  // Lote 5: sobe e cai pela série de 10 jogos (18+ pontos sobe). A semana nova só zera a tabela.
  b.ev("(()=>{const o=rkLoad();o.pts=151;o.wk='0';rkSave(o)})()"); b.ev("render()");
  if (b.ev("rkLoad().f") !== 0) b.fail("faixa", "a semana nova mexeu na faixa (agora é pela série de 10)");
  b.ev("(()=>{const o=rkLoad();o.ser={n:9,p:15,h:[]};o.day.n=0;rkSave(o)})()");
  for (let k = 0; k < 3 && b.ev("rkLoad().f") === 0; k++) { b.tap("rkGo"); b.tap("rkAI"); b.ev("M.gf=3;M.ga=0"); for (let i = 0; i < 200 && b.scr() !== "rank"; i++) { if (b.has("dlEnd")) { b.tap("dlEnd"); continue } if (!L.step(b)) b.flush(); } if (b.ev("rkLoad().f") === 0) b.ev("(()=>{const o=rkLoad();o.ser={n:9,p:15,h:[]};o.day.n=0;rkSave(o)})()"); }
  if (b.ev("rkLoad().f") !== 1) b.fail("faixa", "não subiu com a série de 10 fechando em 18 pontos: " + b.ev("JSON.stringify(rkLoad().ser)"));
  if (!/Ranking da faixa Bronze II/.test(b.html())) b.fail("faixa", "tabela não mostra a faixa nova");
  b.note = `time ${avg}, ${o.hist.length} jogo(s), faixa ${b.ev("RKF[rkLoad().f]")}`;
  return b;
};
