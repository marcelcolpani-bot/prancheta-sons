/* 357: guia único. Aqui: textos curtos, sem travessão, ids únicos, tela do guia abre e volta, pergunta do começo. Os passos na tela são testados no navegador. */
module.exports = Bot => {
  const b = new Bot("guia-tecnico"), falta = (c, m) => { if (!c) b.fail("guia", m); };
  const L = b.ev(`G357.L.map(l=>({id:l.id,x:l.x,t:l.s.map(s=>s[1])}))`);
  falta(new Set(L.map(l => l.id)).size === L.length, "lição repetida");
  for (const l of L) { falta(l.t.length <= 4, l.id + " tem passos demais"); for (const t of l.t) { const s = t.replace(/<[^>]+>/g, ""); falta(s.length <= 185, `${l.id}: texto longo (${s.length})`); falta(!/[—–]/.test(s), l.id + ": travessão"); falta(/[.!?]$/.test(s), l.id + ": sem ponto final"); } }
  b.ev(`(()=>{G357.set({x:"novo"});go("guia")})()`); const h = b.html(); const n = b.ev(`G357.AJ.reduce((a,x)=>a+x[1].length,0)`);
  falta(b.scr() === "guia" && n >= 30, "guia incompleto " + n);
  b.ev(`G357.AJ.forEach(g=>g[1].forEach(x=>{if(!V.guia().includes(x[0]))throw new Error("faltou "+x[0])}))`);
  b.tap("g7off"); falta(b.ev("G357.st().off") === 1, "não desligou"); b.tap("g7on"); falta(!b.ev("G357.st().off"), "não ligou");
  b.ev(`G357.set({d:{pre1:1}})`); b.tap("g7de"); falta(b.ev("Object.keys(G357.st().d).length") === 0 && b.scr() === "home", "ver de novo não zerou");
  b.ev(`go("guia")`); b.tap("g7tudo"); falta(b.ev("G357.st().tudo") === 1, "abrir tudo"); b.tap("g7volta"); falta(b.scr() === "home", "voltar");
  b.note = `${L.length} lições, ${L.reduce((a, l) => a + l.t.length, 0)} passos, ${n} assuntos no guia`; return b;
};
