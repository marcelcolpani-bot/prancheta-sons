/* sketch 125: duas Carreiras novas nascem com o mesmo mundo (nomes, cores, perfis). */
module.exports = Bot => {
  const b = new Bot("mesmo-mundo"); b.check("no início");
  const r = b.ev(`(()=>{const f=k=>{const W=mkWorld(k);return W[0].map(c=>c.n+"/"+c.c+"/"+(c.pf||"")+"/"+(c.bib?c.bib.eli:"")).sort().join("|")};
    const a=["BR","ES","EN","IT"].map(f),x=Math.random(),b2=["BR","ES","EN","IT"].map(f);return JSON.stringify({same:a.every((v,i)=>v===b2[i]),ex:a[1].slice(0,120)})})()`);
  b.note = r;
  if (!JSON.parse(r || "{}").same) b.fail("mundo", "mundos diferentes: " + r);
  return b;
};
