/* Ajudantes dos roteiros: como montar o time no sorteio, passear pelas telas e avançar o jogo. */
const NAV = ["htab", "ptab", "stab", "tab", "mTab", "mPos", "mSort"];
const acts = b => [...new Set(b.btns().map(x => x.ds.act + (x.ds.v ? ":" + x.ds.v : "") + (x.ds.to ? ">" + x.ds.to : "")))];

function draft(b) {
  for (let i = 0; i < 80 && b.scr() === "draft"; i++) {
    let done = false;
    for (const x of b.btns().filter(x => x.ds.act === "selP")) {
      const d = b.ev(`dests(S,S.offer.players.find(x=>x.id===${x.ds.id}))`);
      if (!d.length) continue;
      b.click(x.ds); b.click({ act: d[0][0] === "s" ? "slot" : "bench", i: d[0].slice(1) }); done = true; break;
    }
    if (!done) { b.fail("sorteio travou", "nenhum jogador com vaga. Botões: " + acts(b).join(" ")); return false; }
  }
  return b.scr() !== "draft";
}

/* passa por todas as abas da tela e, em cada uma, toca em alguns jogadores pra abrir a ficha */
function tourScreen(b, o = {}) {
  const scr = b.scr();
  const tabAct = scr === "hub" ? "htab" : scr === "pre" ? "ptab" : scr === "sumula" ? "stab" : scr === "match" ? "tab" : null;
  const tabs = tabAct ? b.btns().filter(x => x.ds.act === tabAct).map(x => x.ds) : [null];
  for (const t of tabs) {
    if (t) { if (!b.has(tabAct, d => d.v === t.v)) continue; b.click(t); }
    if (b.scr() !== scr) return;
    // fichas do Álbum
    for (const x of b.btns().filter(x => x.ds.act === "rSel").slice(0, o.fichas || 6)) { b.click(x.ds); if (b.scr() !== scr) return; }
    const sel = b.btns().find(x => x.ds.act === "rSel" && / on[ "]/.test(x.raw)); if (sel) b.click(sel.ds);
    // mercado: abas, filtros e fichas
    for (const a of ["mTab", "mPos", "mSort"]) for (const x of b.btns().filter(x => x.ds.act === a).slice(0, 8)) { if (b.has(a, d => d.v === x.ds.v)) b.click(x.ds); }
    for (const a of ["mSel", "wSel"]) for (const x of b.btns().filter(x => x.ds.act === a).slice(0, 3)) b.click(x.ds);
    // ficha na escalação (antes do jogo ou na parada): toca e destoca um titular e um reserva
    if (scr === "pre" || scr === "match") for (const a of ["slot", "subOut", "bench", "subIn"]) { const x = b.has(a); if (x && (scr === "pre" || a.startsWith("sub"))) { b.click(x.ds); if (b.has(a, d => d.i === x.ds.i)) b.click(x.ds); } }
  }
  if (tabs[0]) { const first = tabs[0]; if (b.scr() === scr && b.has(tabAct, d => d.v === first.v)) b.click(first); }
}

/* faz uma troca na parada e desfaz na mesma parada: não pode gastar substituição */
function subUndo(b) {
  if (!b.tap("tab", d => d.v === "time")) return null;
  const before = b.ev("M.subs");
  const pair = b.ev(`(()=>{for(let bi=0;bi<S.bench.length;bi++){const p=S.bench[bi];if(!p||p.left||p.hurt||p.pos[0]==="GOL")continue;const si=S.slots.findIndex(z=>z.p&&!z.out&&z.pos!=="GOL"&&canPlay(p,z.pos));if(si>=0)return [bi,si]}return null})()`);
  if (!pair) return null;
  b.click({ act: "subIn", i: String(pair[0]) }); b.click({ act: "subOut", i: String(pair[1]) });
  const mid = b.ev("M.subs");
  if (mid !== before + 1) return { ok: false, why: `a troca não contou (antes ${before}, depois ${mid})` };
  b.click({ act: "subIn", i: String(pair[0]) }); b.click({ act: "subOut", i: String(pair[1]) });
  const after = b.ev("M.subs");
  return { ok: after === before, why: `substituições antes ${before}, depois de trocar ${mid}, depois de desfazer ${after}` };
}

const PREF = ["r6Vai", "t8V", "adSkip", "spon", "pkSeg", "rescNo", "jobTake", "pkGo", "pkKick", "pkZone", "pkGk", "pkPick", "pkEnd", "natYes", "natPlay", "fdGo", "wSkip", "wkSkip", "wkPass", "renAll", "renGo", "renOk", "cStay", "cJoin", "bidNo", "mSellOk", "prep", "kick", "tqGo", "pkGo230", "pk230", "resume", "cont"];
/* dá um passo pra frente no jogo; devolve false se não achou como avançar */
function step(b) {
  // janela da base sem opção de pular: escolhe um garoto e põe numa vaga livre (ou no lugar de alguém)
  if (b.scr() === "janela" && !b.has("wSkip") && b.has("wSel")) {
    const before = b.html();
    if (!b.btns().some(x => x.ds.act === "wSel" && /aria-pressed="true"| on[ "]/.test(x.raw))) b.tap("wSel");
    if (!b.tap("wFree")) b.tap("wOut");
    b.flush();
    if (b.html() !== before || b.scr() !== "janela") return true;
  }
  if (b.scr() === "ad" && !b.has("adSkip")) { b.flush(); b.check("anúncio"); }
  const a = PREF.find(k => b.has(k));
  if (a) { b.tap(a); b.flush(); return true; }
  const g = b.btns().find(x => x.ds.act === "go" && !["home", "cnew", "setup", "report"].includes(x.ds.to));
  if (g) { b.click(g.ds); b.flush(); return true; }
  return false;
}

/* joga até completar `matches` partidas (ou o modo acabar), passeando pelas telas no caminho */
function play(b, matches, o = {}) {
  let played = 0, guard = 0, lastKey = "", same = 0;
  const toured = new Set();
  while (played < matches && guard++ < matches * 60 + 200 && !b.errors.length) {
    const scr = b.scr();
    if (scr === "home") break;
    const paused = scr === "match" ? b.ev("M.paused") : null;
    const key = scr + (paused || "") + "|" + (scr === "hub" ? b.ev("S.car?S.car.played:S.round") : "");
    if (!toured.has(key) && (o.tourAll || !toured.has(scr + (paused ? "p" : "")))) { tourScreen(b, o); toured.add(key); toured.add(scr + (paused ? "p" : "")); }
    if (scr === "match" && paused && o.subUndo && !b.subChecked) { const r = subUndo(b); if (r) { b.subChecked = true; if (!r.ok) b.fail("desfazer troca na mesma parada", r.why); } }
    if (scr === "sumula" && !b.devChecked && b.ev("!!S.car")) { b.devChecked = true; if (!/Evolução/.test(b.html()) && b.ev("stab") === "res") b.fail("súmula da Carreira", "card de Evolução não apareceu"); }
    if (scr === "draft") { if (!draft(b)) break; continue; } // novo clube ou novo elenco
    // análise completa do jogo: abre uma vez e volta
    if (scr === "sumula" && !b.reportSeen && b.has("go", d => d.to === "report")) { b.reportSeen = true; b.tap("go", d => d.to === "report"); tourScreen(b, o); if (!b.tap("go", d => d.to === "sumula")) { b.fail("análise completa", "sem botão pra voltar. Botões: " + acts(b).join(" ")); break; } }
    const wasSum = scr === "sumula";
    if (!step(b)) {
      // fim do modo (eliminado, campeão ou temporada encerrada): só resta voltar pro início
      if (b.has("go", d => d.to === "home")) { if (wasSum) played++; b.ended = true; break; }
      b.fail("travou", `tela ${scr}, sem botão pra avançar. Botões: ${acts(b).join(" ")}`); break;
    }
    if (wasSum && b.scr() !== "sumula") played++;
    const k2 = b.scr() + "|" + acts(b).join(" ") + "|" + (b.scr() === "match" ? b.ev("M.min") : "");
    if (k2 === lastKey) { if (++same > 25) { b.fail("travou", `tela ${b.scr()} não muda. Botões: ${acts(b).join(" ")}`); break; } } else { same = 0; lastKey = k2; }
  }
  return played;
}

module.exports = { acts, draft, tourScreen, subUndo, step, play };
