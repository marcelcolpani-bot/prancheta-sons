/* sketch 258: 2ª e 3ª camisa e aba Estilo no online, lance com o dedo no ranking, relógio das paradas, aviso do draft na tela inicial. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("estilo-online");
  b.ev("globalThis.SH0=OL246.C0+(2*28+7)*864e5+13*36e5-Date.now();OLSHIFT=SH0");
  b.tap("olcNew"); b.ev(`(()=>{const z=olZ();z.n="Unidos do Teste FC";z.a="o Leão";z.e="Arena";z.c=["#C8382B","#F2EFE4"]})()`); b.tap("olSet", d => d.k === "f" && d.v === "3"); b.tap("olGo"); b.tap("startDraft");
  if (!b.ev("M258.montando(S)")) b.fail("draft", "não reconheceu o time em montagem"); if (!L.draft(b)) return b;
  for (let i = 0; i < 6 && !b.has("spon"); i++) { const x = b.btns()[0]; if (!x) break; b.click(x.ds); } b.tap("spon"); if (b.ev("M258.montando(S)")) b.fail("draft", "time pronto ainda aparece em montagem");
  b.ev("(()=>{const L=ljLoad();L.mo=300;L.own.push('kit-ouro','mold-neon');ljSave()})();htab='car'"); b.check("clube");
  // camisas
  if (!b.tap("k3T", d => d.v === "1")) b.fail("camisas", "sem Principal, Segunda e Terceira"); b.tap("olKit", d => d.v === "kit-ouro"); if (b.ev("S.car.kits[0].lj") !== "kit-ouro" || b.ev("!!ljEq('kit')")) b.fail("camisas", "a da loja não foi pra segunda");
  if (b.ev("M258.cor(S.car,1).join()") !== "#141414,#D4AF37") b.fail("camisas", "cor da segunda: " + b.ev("M258.cor(S.car,1).join()")); b.tap("kitPick", d => d.v === "1"); if (b.ev("!!S.car.kits[0].lj")) b.fail("camisas", "modelo do clube não tirou a da loja"); b.tap("k3T", d => d.v === "2"); b.tap("k3T", d => d.v === "0");
  // estilo
  if (/Salário e bolso/.test(b.html()) && /tecX/.test(b.html())) b.fail("estilo", "ainda tem salário"); if (!b.tap("es258", d => d.v === "mold-neon") || b.ev("(ljEq('mold')||{}).id") !== "mold-neon") b.fail("estilo", "não usou a moldura");
  b.tap("es258x", d => d.v === "mold"); if (b.ev("!!ljEq('mold')")) b.fail("estilo", "não voltou ao padrão"); const mo = b.ev("ljLoad().mo"), it = b.btns().find(x => x.ds.act === "ljVer"); if (!it) b.fail("estilo", "sem item da loja"); else { b.click(it.ds); if (b.scr() !== "ljVer" || b.ev("ljLoad().mo") !== mo) b.fail("estilo", "o primeiro toque gastou moeda"); b.tap("ljBackL"); if (b.scr() !== "hub") b.fail("estilo", "voltar da loja foi pra " + b.scr()); }
  // lance no ranking
  b.ev("save();S=null"); b.click({ act: "rkOpen" }); if (!b.has("tq258")) b.fail("lance", "sem o liga e desliga"); b.tap("tq258"); if (!/Desligado/.test(b.html())) b.fail("lance", "não desligou"); b.tap("tq258");
  b.tap("rkGo"); b.tap("rkAI"); if (b.ev("M211.on(S,M)") !== true || b.ev("M230.on(S,M)") !== true) b.fail("lance", "ranking sem lance"); if (b.ev("M258.meu()") !== "Unidos do Teste FC") b.fail("lance", "nome do time: " + b.ev("M258.meu()"));
  // relógio: a parada acaba sozinha
  b.ev("scr='match';M.paused='ht';M.tick=9;globalThis.T0=Date.now()"); let r = JSON.parse(b.ev("JSON.stringify([M258.passo(T0),M258.passo(T0+60000)])")); if (!r[0] || r[0].tot !== 90 || Math.round(r[1].left) !== 30) b.fail("relógio", "intervalo: " + JSON.stringify(r)); b.ev("M.paused=null"); if (b.ev("M258.passo(Date.now())") !== null) b.fail("relógio", "conta com o jogo rolando");
  if (b.ev("(()=>{const k=S;S={mode:'copa',car:null};M.paused='ht';const r=M258.passo(Date.now());S=k;M.paused=null;return r})()") !== null) b.fail("relógio", "entrou no jogo offline");
  b.note = "camisas 1, 2 e 3, estilo, lance no ranking e relógio"; return b;
};
