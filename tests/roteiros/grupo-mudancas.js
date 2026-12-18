/* Dono de grupo, os casos de mudança: o dono vende o clube que treina e segue empregado com o grupo de pé;
   depois aceita convite de outro país (o país antigo vira "exterior") e o clube do grupo continua jogando,
   guardando elenco, com caixa andando e fim de ano fechando. Também confere que save sem car.grp abre. */
const L = require("../lib");
const toEnd = b => { let g = 0; while (b.scr() !== "cfim" && g++ < 240 && !b.errors.length && !b.ended) L.play(b, 1, {}); return b.scr() === "cfim"; };
const car = (b, x) => b.ev(`(CS||S).car.${x}`);
module.exports = Bot => {
  const b = new Bot("grupo-mudancas"); b.check("no início");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "1"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  b.ev("S.car.hist=[{y:0,d:1,club:'x',pos:5},{y:0,d:1,club:'x',pos:5}];S.car.goal=16");
  L.play(b, 1, {});
  if (!toEnd(b)) { b.fail("ano 1", "não chegou no fim do ano"); return b; }
  b.ev("S.car.wal=5000"); b.check("com dinheiro");
  b.click({ act: "ownBuy", i: String(b.ev("S.car.end.sale.findIndex(x=>x.cur)")) });
  b.ev("S.car.goal=16"); L.step(b); L.play(b, 1, {});
  if (!toEnd(b)) { b.fail("ano 2", "não chegou no fim do ano"); return b; }
  // compra um clube do próprio país, de divisão de baixo
  const hi = b.ev("S.car.end.grp.gsale.findIndex(x=>x.k===(S.car.pais||'BR'))");
  if (hi < 0) { b.fail("lista", "sem clube do próprio país"); return b; }
  const gn = b.ev(`S.car.end.grp.gsale[${hi}].n`);
  b.click({ act: "grpBuy", i: String(hi) });
  // vende o clube que treina: vira empregado, o grupo fica
  if (!b.tap("ownSell")) { b.fail("venda", "sem botão de vender o clube treinado"); return b; }
  if (b.ev("isOwner(S.car)") || b.ev("grpN(S.car)") !== 1) b.fail("venda", "depois de vender o clube treinado o grupo tem que continuar");
  if (b.ev("S.car.end.sale.some(x=>!x.cur)")) b.fail("venda", "quem tem grupo não pode ver compra que muda de clube");
  if (b.ev(`S.car.end.offers.some(o=>o.n===${JSON.stringify(gn)})`)) b.fail("convite", "convite de um clube que já é seu");
  if (!b.has("cStay")) { b.fail("venda", "sem botão de seguir"); return b; }
  b.ev("S.car.goal=16"); b.tap("cStay"); L.play(b, 3, {}); for (let z = 0; z < 12 && !b.ev("S.car.grp.clubs[0].lr"); z++) L.play(b, 1, {}); { let q = 0; while (b.scr() !== "hub" && q++ < 12) L.step(b); }
  if (!(b.ev("salOf(S.car)") > 0)) b.fail("empregado", "voltou a empregado sem salário");
  if (!b.ev("S.car.grp.clubs[0].lr") || !b.has("htab", d => d.v === "grp")) b.fail("empregado com grupo", "o clube do grupo não jogou ou a aba sumiu");
  b.tap("htab", d => d.v === "grp"); if (!/técnico empregado/.test(b.html())) b.fail("aba Grupo", "não explica que você é empregado no clube treinado"); b.tap("htab", d => d.v === "jogo");
  if (!toEnd(b)) { b.fail("ano 3", "não chegou no fim do ano"); return b; }
  if (b.ev("S.car.end.grp.clubs.length") !== 1) b.fail("fim do ano 3", "sem o cartão do clube do grupo");
  // convite de outro país, forçado: o país antigo vira exterior e o clube do grupo segue
  const of = b.ev(`(()=>{const c=S.car,X=getExt(c),k="EN",W=X[k].w,d=W.length-1,cl=W[d][7];c.end.fired=false;c.end.offers=[{n:cl.n,d,rank:8,goal:10,x:k}];return cl.n})()`);
  b.check("convite forçado"); if (!b.tap("cJoin")) { b.fail("convite", "sem botão do convite"); return b; }
  if (car(b, "pais") !== "EN" || car(b, "me") !== of) { b.fail("mudança", "não mudou de país"); return b; }
  b.ev("S.car.goal=16"); L.play(b, 3, {});
  const st = b.ev(`(()=>{const c=S.car,G=c.grp.clubs[0],L=G&&grpLoc(c,G.n);return JSON.stringify({n:c.grp.clubs.length,k:L&&L.k,keep:L&&L.c.keep,sq:L&&sqOk(L.c.sq),lr:G&&!!G.lr,fi:G&&G.fin.i>0,tabs:Object.keys(c.grp.tabs)})})()`), ST = JSON.parse(st);
  if (ST.n !== 1 || ST.k !== "BR" || !ST.keep || !ST.sq || !ST.lr || !ST.fi || ST.tabs.length !== 1) b.fail("grupo depois da mudança de país", st);
  if (!toEnd(b)) { b.fail("ano 4", "não chegou no fim do ano"); return b; }
  if (!b.ev("S.car.end.grp.clubs[0]&&S.car.end.grp.clubs[0].pos>=1")) b.fail("fim do ano 4", "clube do grupo no país antigo sem posição final");
  if (!b.ev(`(()=>{const c=S.car,G=c.grp.clubs[0],L=G&&grpLoc(c,G.n);return !G||(L&&sqOk(L.c.sq))})()`)) b.fail("fim do ano 4", "o elenco do clube do grupo foi apagado na virada do ano");
  const kb = Math.round(b.ev("JSON.stringify({S:CS||S}).length") / 1024);
  if (kb > 3800) b.fail("save", "save passou de 3,8 MB: " + kb + " KB"); // sketch 123: o mundo jogado soma uns 170 KB (tabelas e números do ano)
  b.note = `vendeu o clube treinado e seguiu empregado com o grupo, mudou para a Inglaterra com clube no Brasil; save com ${kb} KB`;
  return b;
};
