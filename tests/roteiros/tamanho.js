/* sketch 76: save enxuto. Carreira no Brasil com os 14 países: o save precisa caber com folga no aparelho
   e ler de volta idêntico ao que estava na memória. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("tamanho"); b.tap("mode", d => d.v === "carr"); b.tap("cPais", d => d.v === "BR"); b.tap("cDiv", d => d.v === "1"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta"); b.tap("go", d => d.to === "setup"); b.tap("startDraft"); L.draft(b); L.play(b, 2, {});
  const r = JSON.parse(b.ev(`(()=>{const v=localStorage.getItem(SKM("carr"))||"";const t0=Date.now();svStr({S});const t1=Date.now();svParse(v);const t2=Date.now();
    const C=x=>x&&typeof x==="object"?(Array.isArray(x)?"["+x.map(C).join(",")+"]":"{"+Object.keys(x).filter(k=>x[k]!==undefined&&typeof x[k]!=="function").sort().map(k=>k+":"+C(x[k])).join(",")+"}"):JSON.stringify(x);
    return JSON.stringify({kb:Math.round(v.length/1024),w:t1-t0,r:t2-t1,ok:C(svParse(v).S)===C(JSON.parse(JSON.stringify(S))),old:svParse(JSON.stringify({S})).S.car.me===S.car.me})})()`));
  if (!r.ok) b.fail("save", "save enxuto não voltou idêntico");
  if (!r.old) b.fail("save", "save antigo (sem enxugar) não abre");
  if (r.kb > 2500) b.fail("save", "save grande demais: " + r.kb + " KB");
  b.note = `save da carreira com 14 países: ${r.kb} KB, grava ${r.w} ms, lê ${r.r} ms, volta idêntico`;
  return b;
};
