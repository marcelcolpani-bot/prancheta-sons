/* sketch 120: bíblia do mundo, sub-17 e investidores.
   Confere os gigantes por país, o sub-17 de 12 garotos crescendo, a escolha dos 3 na janela e as compras de clube na virada. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("biblia"); b.check("no início");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "1"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  const gig = b.ev(`(()=>{const car=(CS||S).car;getExt(car);const o={};bibWorlds(car).forEach(([k,W])=>{o[k]=W[0].filter(c=>c.bib&&c.bib.t==="G").length});return JSON.stringify(o)})()`);
  const g = JSON.parse(gig || "{}");
  ["BR", "ES", "IT", "EN"].forEach(k => { if ((g[k] || 0) < 4) b.fail("gigantes", `${k} com ${g[k]} gigantes`) });
  ["DE", "FR", "NL", "PT"].forEach(k => { if ((g[k] || 0) < 3) b.fail("gigantes", `${k} com ${g[k]} gigantes`) });
  const cor = b.ev(`(()=>{const car=(CS||S).car;const x=bibWorlds(car).flatMap(([k,W])=>W[0].map((c,i)=>[k,c]));let bad=0;x.forEach(([k,c])=>{if(!c.bib)return;const e=BIB[k].find(b=>b[0]===c.bib.l);if(e&&e[7]&&e[7].split(" ").includes(c.c))bad++});return bad})()`);
  if (cor) b.fail("cores", `${cor} clubes com a cor proibida`);
  const s0 = b.ev(`(()=>{const car=(CS||S).car;const s=s17Of(car);return s.kids.length+":"+s.kids.reduce((a,p)=>a+p.ovr,0)})()`);
  let n = 0;
  for (let i = 0; i < 16 && !b.errors.length && b.ev("(CS||S).car.year") <= 2; i++) n += L.play(b, 10);
  const s1 = b.ev(`(()=>{const car=(CS||S).car;const s=s17Of(car);return s.kids.length+":"+s.kids.reduce((a,p)=>a+p.ovr,0)})()`);
  const yr = b.ev("(CS||S).car.year"), inv = b.ev("Object.keys((CS||S).car.bibInv||{}).length"), nw = b.ev("((CS||S).car.bibN||[]).length"), hist = b.ev("bibHistH(CS||S).length");
  const up = b.ev(`[].concat((CS||S).slots.map(z=>z.p),(CS||S).bench,(CS||S).res||[]).filter(p=>p&&(p.log||[]).some(l=>/sub-17/.test(l[1]))).length`);
  b.note = `${n} partidas, ano ${yr}; gigantes ${gig}; sub-17 ${s0} -> ${s1}; ${up} subiram; ${inv} grupos investidores; ${nw} manchetes; história ${hist} chars`;
  if (yr < 2) b.fail("anos", `parou no ano ${yr}`);
  if (!inv) b.fail("investidores", "nenhuma compra de clube");
  if (!hist) b.fail("história", "sala da história vazia");
  return b;
};
