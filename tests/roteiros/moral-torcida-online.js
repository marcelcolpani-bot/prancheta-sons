/* sketch 260 e 257 (22/dez): explicação de moral e torcida só no Campeonato online; tabela do ranking com gols, empates e saldo. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("moral-torcida-online");
  b.ev("globalThis.SH0=OL246.C0+(2*28+7)*864e5+13*36e5-Date.now();OLSHIFT=SH0");
  b.tap("olcNew"); b.ev(`(()=>{const z=olZ();z.n="Unidos do Teste FC";z.a="o Leão";z.e="Arena";z.c=["#C8382B","#F2EFE4"]})()`); b.tap("olSet", d => d.k === "f" && d.v === "3"); b.tap("olGo"); b.tap("startDraft"); if (!L.draft(b)) return b;
  for (let i = 0; i < 6 && !b.has("spon"); i++) { const x = b.btns()[0]; if (!x) break; b.click(x.ds); } b.tap("spon");
  b.ev("OLSHIFT=SH0+2*864e5;olCatchUp(S);save()"); if (!b.ev("(S.car.moL||[]).length") || !b.ev("(S.car.fanL||[]).length")) b.fail("diário", "jogo não registrou moral e torcida");
  b.ev("clubAct('mt260','mo',{dataset:{v:'mo'}})"); if (b.scr() !== "mt260" || !/Moral do elenco/.test(b.html()) || !/contra o/.test(b.html())) b.fail("moral", b.scr()); b.check("moral");
  b.tap("mt260", d => d.v === "to"); if (!/Apoio da torcida/.test(b.html()) || !/bilheteria/.test(b.html())) b.fail("torcida", "sem a explicação"); b.tap("mt260b"); if (b.scr() !== "hub") b.fail("voltar", b.scr());
  // efeito mostrado = efeito de verdade
  if (b.ev("(()=>{const p=S.slots[0].p,k=p.moral;p.moral=3;const a=mult({},S.slots[0]);p.moral=0;const z=mult({},S.slots[0]);p.moral=k;return Math.round((a/z-1)*1000)})()") !== 30) b.fail("moral", "3 pontos não dão 3%");
  // ranking: sem torcida, tabela com infos; servidor novo, servidor antigo e bots
  b.ev("save();S=null"); b.click({ act: "rkOpen" }); if (/torcida/i.test(b.html().replace(/<style[\s\S]*?<\/style>/g, ""))) b.fail("ranking", "mostra torcida"); if (!/Saldo/.test(b.html()) || !/\d+V \d+E \d+D/.test(b.html())) b.fail("tabela", "sem as infos"); if (!/img\/rank\/0\.webp/.test(b.html())) b.fail("emblema", "não é o novo");
  const T = JSON.parse(b.ev(`JSON.stringify(M257.monta(rkLoad(),M257.wIni(+rkWeek()),M257.wFim(+rkWeek()),[{clube:"Novo",faixa:1,pts:9,jogos:4,v:2,e:1,gf:8,sg:3,eu:false},{clube:"Antigo",faixa:1,pts:7,jogos:3,v:2,sg:2,eu:false}]))`));
  const n = T.find(x => x.c === "Novo"), a = T.find(x => x.c === "Antigo"); if (n.e !== 1 || n.gf !== 8 || a.gf !== null || a.e !== null) b.fail("tabela", JSON.stringify([n, a]));
  for (const x of T.filter(x => x.bot)) if (x.v + x.e > x.j || x.p < x.v * 3 + x.e || x.gf < 0) b.fail("bot", JSON.stringify(x));
  b.tap("rk257t", d => d.v === "faixa"); b.check("faixas");
  b.note = "explicação só na carreira online, tabela completa"; return b;
};
