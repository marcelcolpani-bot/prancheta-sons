/* sketch 208: o Campeonato online não mostra nada da Carreira offline (presidente, reputação, seleção, copas, mundo lá fora). */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("online-limpo");
  b.tap("olcNew");
  b.ev(`(()=>{const z=olZ();z.n="Unidos do Teste FC";z.a="o Leão";z.e="Estádio do Teste";z.c=["#C8382B","#F2EFE4"]})()`);
  b.tap("olSet", d => d.k === "f" && d.v === "3"); b.tap("olGo"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  for (let i = 0; i < 6 && b.scr() !== "hub"; i++) { const x = b.btns()[0]; if (!x) break; b.click(x.ds); }
  if (b.has("spon")) b.tap("spon");
  b.ev("(()=>{for(let i=0;i<4;i++){try{olPlayOne(S)}catch(e){}}})()");
  const BAN = [/Reputação do técnico/, /presidente\.webp/, /O presidente cobra/, /Sua meta como dono/, /meta da diretoria/, /Copa Nacional:/, /Copa Continental/, /Mundial de Clubes/, /Seleção/, /beira do campo/, /Seu bolso/, /Outros países/, /trocar de time/, /semanas de seleção/, /História do mundo/, />Copas</];
  const hits = [];
  for (const t of ["jogo", "elenco", "merc", "tab", "car", "cal", "champ"]) {
    const h = b.ev(`(()=>{htab='${t}';return V.hub()})()`);
    BAN.forEach(r => { if (r.test(h)) hits.push(t + ": " + r.source); });
  }
  if (hits.length) b.fail("online", "resto da Carreira offline no online: " + hits.join("; "));
  // e o offline continua com tudo
  b.note = "abas conferidas: jogo, elenco, mercado, tabela, clube, calendário, campeões";
  return b;
};
