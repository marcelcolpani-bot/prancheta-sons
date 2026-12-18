/* sketch 127: no Mercado (Vender ou emprestar), o botão de empréstimo mostra que o jogador entrou na lista e tira com outro toque. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("emprestar-mercado");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec"); b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b; L.step(b);
  const id = b.ev("(squad(S).find(p=>(p.age||25)<=LOANAGE&&!p.lin)||{}).id");
  if (id == null) { b.fail("jogador", "nenhum jovem no elenco"); return b; }
  b.ev(`htab="merc";mk.tab="sell";mk.sel=${id};render()`);
  if (!/Pôr na lista de empréstimo/.test(b.html())) b.fail("botão", "não mostrou Pôr na lista de empréstimo");
  b.click({ act: "lstEmp", id: String(id) });
  if (!/Na lista de empréstimo ✓/.test(b.html())) b.fail("estado", "o botão não mudou depois do toque");
  if (b.ev(`lstOf(squad(S).find(p=>p.id===${id}),S.car.year)`) !== "emp") b.fail("lista", "não entrou na lista");
  b.click({ act: "lstEmp", id: String(id) });
  if (!/Pôr na lista de empréstimo/.test(b.html())) b.fail("tirar", "não saiu da lista no segundo toque");
  b.note = "botão de empréstimo do Mercado mostra o estado e alterna";
  return b;
};
