/* sketch 89: conquistas ampliadas, duelos (perfil, Escada, Desafio da semana), escalar o melhor time, volta do intervalo */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("sketch89");
  const n = b.ev("CQ.length"); if (n < 55) b.fail("conquistas", "só " + n);
  if (b.ev("new Set(CQ.map(x=>x[0])).size") !== n) b.fail("conquistas", "id repetido");
  if (b.ev("CQ.filter(x=>!CQG.some(g=>g[0]===x[3])).length")) b.fail("conquistas", "conquista sem grupo");
  b.tap("cqOpen"); if (b.scr() !== "conq") b.fail("conquistas", "tela não abriu");
  b.tap("cqF", d => d.v === "duel"); if (!/Escada/.test(b.html()) || /Dinastia/.test(b.html())) b.fail("conquistas", "filtro por grupo não funcionou");
  b.tap("go", d => d.to === "home");
  // duelo: perfil, escada e desafio
  b.tap("dlOpen"); if (b.scr() !== "duel") { b.fail("duelo", "não abriu"); return b; }
  for (const t of ["Faixa Bronze", "Escada de duelos", "Desafio da semana"]) if (!b.html().includes(t)) b.fail("duelo", "sem " + t);
  b.tap("dlSort"); b.tap("startDraft"); if (!L.draft(b)) return b;
  for (let i = 0; i < 10 && b.scr() !== "duel"; i++) L.step(b);
  if (!b.ev("!!dlMe()")) { b.fail("duelo", "time sorteado não virou time de duelo: " + b.scr()); return b; }
  // degrau 1: força a vitória
  b.tap("escGo", d => d.v === "0"); if (b.scr() !== "pre") { b.fail("escada", "não começou o degrau: " + b.scr()); return b; }
  b.ev("S.slots.forEach(z=>{if(z.p)Object.keys(z.p.a).forEach(k=>z.p.a[k]=99)})");
  for (let i = 0; i < 200 && b.scr() !== "duel"; i++) { if (b.has("dlEnd")) { b.tap("dlEnd"); continue } if (!L.step(b)) b.flush(); }
  const top = b.ev("(dlLoad().esc||{}).top||0"), last = b.ev("dlLoad().hist[0]");
  if (last && last.gf > last.ga && top !== 1) b.fail("escada", "venceu e não subiu: " + JSON.stringify(last));
  if (!/Seguidas|seguidas/.test(b.html())) b.fail("perfil", "sem números do duelista");
  b.ev("cqCheck({})"); if (last && last.gf > last.ga && !b.ev("!!cqLoad().duel1")) b.fail("conquistas", "primeiro duelo vencido sem conquista");
  b.tap("dlBack");
  // carreira: escalar o melhor time e volta do intervalo
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "2"); b.tap("cClub"); b.tap("cTec"); b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  for (let i = 0; i < 10 && b.scr() !== "pre"; i++) L.step(b);
  if (b.scr() !== "pre") { b.fail("pré", "não chegou: " + b.scr()); return b; }
  b.ev("(()=>{const s=S.slots.find(z=>z.pos!=='GOL'&&z.p),i=S.bench.findIndex(p=>p&&p.ovr<s.p.ovr-3);if(i>=0){const t=s.p;s.p=S.bench[i];S.bench[i]=t}})()");
  if (!b.tap("autoXI")) b.fail("pré", "sem botão Escalar o melhor time");
  if (b.ev("S.slots.filter(z=>z.p).length") !== 11) b.fail("pré", "escalação ficou incompleta");
  if (b.ev("new Set(S.slots.map(z=>z.p&&z.p.id).concat(S.bench.filter(Boolean).map(p=>p.id))).size") !== b.ev("S.slots.filter(z=>z.p).length+S.bench.filter(Boolean).length")) b.fail("pré", "jogador duplicado");
  b.tap("kick");
  for (let i = 0; i < 40 && !(b.scr() === "match" && b.ev("M&&M.paused==='ht'")); i++) { if (b.scr() !== "match") break; if (b.has("resume") && !b.ev("M.paused==='ht'")) { b.tap("resume"); continue } b.ev("M.paused||stepTick(S,M)"); b.flush(); }
  const v = b.ev("SAVEIO.get(LIVEK)");
  if (b.ev("M&&M.paused") === "ht") {
    if (!v || !/"ht"/.test(v)) b.fail("intervalo", "não guardou o intervalo");
    const sc = b.ev("[M.gf,M.ga].join('x')"), op = b.ev("M.opp.name");
    b.ev(`LIVEHT=JSON.parse(SAVEIO.get(LIVEK));M=startMatch(S,M.opp)`);
    if (b.ev("[M.gf,M.ga].join('x')") !== sc || b.ev("M.paused") !== "ht" || !b.ev("M.tick")) b.fail("intervalo", "não voltou do intervalo");
  } else b.fail("intervalo", "não chegou ao intervalo: "+b.scr()+" "+b.ev("M&&M.paused"));
  b.note = `${n} conquistas, escada degrau ${top}, escalação, intervalo`;
  return b;
};
