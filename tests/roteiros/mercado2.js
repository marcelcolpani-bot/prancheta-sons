/* sketch 102/103: visual novo da Carreira, status à vista, torcida, contrato no último ano, último dia da janela, cláusula de venda futura */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("mercado2");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta"); b.tap("cDif", d => d.v === "0");
  b.tap("go", d => d.to === "setup"); b.tap("plan", d => d.v === "pressao"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  L.step(b);
  if (b.scr() !== "hub") { b.fail("hub", "não chegou no hub"); return b; }
  b.ev("htab='jogo';render()");
  const h = b.html();
  if (!/class="nvNav"/.test(h)) b.fail("menu", "sem menu de baixo");
  if (!/Precisa de você/.test(h)) b.fail("início", "sem Precisa de você");
  if (!/Jornal da rodada/.test(h) || !/class="nvTiles"/.test(h)) b.fail("início", "sem blocos ou jornal");
  /* status: lesionado aparece com ícone no elenco */
  const pid = b.ev("(()=>{const p=squad(S)[2];p.unav=2;p.why='lesão';return p.id})()");
  b.ev("htab='elenco';render()");
  if (!new RegExp('data-id="' + pid + '"[\\s\\S]{0,400}aria-label="Lesão"').test(b.html())) b.fail("status", "lesão sem ícone");
  b.ev(`squad(S).find(p=>p.id===${pid}).unav=0`);
  /* torcida sobe com vitória e o empurrão em casa acompanha */
  const f0 = b.ev("fanOf(S.car)");
  b.ev("S.car.fan=90"); const hb = b.ev("(()=>{const ev={type:'liga',r:0};S.car.hs=0;const O={slots:S.slots.map(z=>({p:z.p})),hist:{}};try{carHome(S,O,ev)}catch(e){}return S.hb})()");
  if (!(hb > 2)) b.fail("torcida", "torcida empolgada não aumentou o empurrão em casa: " + hb);
  b.ev("S.car.fan=" + f0);
  /* contrato no último ano sai mais barato */
  const ct = b.ev(`(()=>{const p=mkList0(S,"liga").find(x=>x.ctEnd);if(!p)return null;const was=p.p.ct;p.p.ct=5;const full=mkList0(S,"liga").find(x=>x.p.id===p.p.id).price;p.p.ct=was;return +(p.price/full).toFixed(2)})()`);
  if (ct != null && Math.abs(ct - 0.62) > 0.02) b.fail("contrato", "desconto errado: " + ct);
  /* último dia da janela gera proposta relâmpago */
  const ul = b.ev(`(()=>{const T=S.season;const w=winLast;winLast=()=>true;S.car.bids=[];carRound(S,T,null,{type:"liga",r:0});winLast=w;return (S.car.bids||[]).filter(b=>b.kind==="ultima").length})()`);
  if (!(ul > 0)) b.fail("último dia", "sem proposta relâmpago");
  /* cláusula de venda futura: 20% da venda vai pro clube de origem */
  const so = b.ev(`(()=>{const p=squad(S).filter(p=>p.pos[0]!=="GOL").sort((a,b)=>a.ovr-b.ovr)[1];p.sellOn={pct:20,c:"Clube X"};const c0=S.car.cash,v=cval(p)*0.7;const e=carSell(S,p.id);return e?e:+((S.car.cash-c0)/v).toFixed(2)})()`);
  if (so !== 0.8) b.fail("cláusula", "repasse errado: " + so);
  /* cláusula na negociação baixa o pedido */
  const ng = b.ev(`(()=>{const it=mkList(S,"all").find(x=>x.s!=="free"&&x.price>=0.5);if(!it)return null;mk.src="all";mk.sel=it.p.id;ngStart(S,it.s,it.p.id);const a=ngFac();NG.so=20;const c=ngFac();NG=null;return +(c/a).toFixed(3)})()`);
  if (ng != null && Math.abs(ng - 0.88) > 0.005) b.fail("cláusula", "fator da cláusula errado: " + ng);
  b.ev("htab='jogo';render()");
  const n = L.play(b, 8, {});
  b.note = `${n} partidas; torcida ${b.ev("fanOf(S.car)")}; contrato ${ct}; relâmpago ${ul}; repasse ${so}; cláusula ${ng}`;
  return b;
};
