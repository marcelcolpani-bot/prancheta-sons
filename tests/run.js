/* Teste automático do Prancheta.
   Carrega os arquivos de src/js na mesma ordem do index.html, dentro de um navegador de mentira,
   e joga o jogo clicando nos botões que a tela desenha. Qualquer erro ao desenhar uma tela ou
   ao tratar um clique derruba o teste.
   Uso: node tests/run.js            (roda tudo)
        node tests/run.js carreira   (só um roteiro)
*/
const fs = require("fs"), path = require("path"), vm = require("vm");
const SRC = (fs.existsSync(path.join(__dirname, "..", "src", "index.html")) ? path.join(__dirname, "..", "src") : path.join(__dirname, ".."));

function mkBrowser() {
  const timers = [];
  let tid = 1;
  const handlers = {};
  const app = {
    _html: "",
    set innerHTML(v) { this._html = String(v); },
    get innerHTML() { return this._html; },
    addEventListener(t, f) { (handlers[t] = handlers[t] || []).push(f); },
    querySelectorAll() { return []; },
    querySelector() { return null; },
  };
  const store = { "prancheta-loja": JSON.stringify({ v: 1, ads: { on: false } }) }; // sketch 69: anúncio de teste desligado nos roteiros antigos (o loja.js liga de novo)
  const sandbox = {
    console, Math, JSON, Date, Promise, Set, Map, Array, Object, String, Number, Boolean, Symbol, Error, TypeError, RegExp,
    Uint8Array, parseInt, parseFloat, isNaN, isFinite, Infinity, NaN, encodeURIComponent, decodeURIComponent,
    TextEncoder, TextDecoder, atob: s => Buffer.from(s, "base64").toString("binary"), btoa: s => Buffer.from(s, "binary").toString("base64"),
    setTimeout: (f, ms) => { const id = tid++; timers.push({ id, f, ms: ms || 0 }); return id; },
    clearTimeout: id => { const i = timers.findIndex(t => t.id === id); if (i >= 0) timers.splice(i, 1); },
    setInterval: () => 0, clearInterval: () => {},
    requestAnimationFrame: () => 0,
    document: { getElementById: id => (id === "app" ? app : null), querySelector: () => null, addEventListener() {}, hidden: false, querySelectorAll: () => [], documentElement: { dataset: {}, style: {} } },
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
    navigator: { webdriver: true },
  };
  sandbox.window = { scrollTo() {}, addEventListener() {}, matchMedia: () => ({ matches: false, addEventListener() {} }) };
  sandbox.globalThis = sandbox;
  const ctx = vm.createContext(sandbox);
  return { ctx, app, timers, handlers, store };
}

function load(B) {
  const html = fs.readFileSync(path.join(SRC, "index.html"), "utf8");
  const files = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1])
    .filter(f => !/^js\/kz-/.test(f)); // login, nuvem e analytics (js/kz-*.js) só existem no navegador de verdade
  if (!files.length) throw new Error("index.html sem scripts");
  for (const f of files) vm.runInContext(fs.readFileSync(path.join(SRC, f), "utf8"), B.ctx, { filename: f });
  return files;
}

/* lê os botões que a tela desenhou */
function buttons(html) {
  const out = [];
  const re = /<(button|a|summary|div|span|li|label|input|select)\b([^>]*\bdata-act="[^"]*"[^>]*)>/g;
  let m;
  while ((m = re.exec(html))) {
    const attrs = m[2], ds = {};
    for (const a of attrs.matchAll(/\bdata-([a-z0-9-]+)="([^"]*)"/g)) ds[a[1].replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = a[2].replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&lt;/g, "<");
    const disabled = /\sdisabled(\s|=|$)/.test(attrs);
    out.push({ ds, disabled, raw: attrs });
  }
  return out;
}

class Bot {
  constructor(name) { this.name = name; this.B = mkBrowser(); this.errors = []; this.clicks = 0; this.seen = new Set(); this.files = load(this.B); }
  ev(code) { return vm.runInContext(code, this.B.ctx); }
  scr() { return this.ev("scr"); }
  html() { return this.B.app.innerHTML; }
  btns() { return buttons(this.html()).filter(b => !b.disabled); }
  fail(what, e) { this.errors.push(`[${this.name}] ${what}: ${e && e.stack ? e.stack.split("\n").slice(0, 4).join(" | ") : e}`); }
  click(ds) {
    this.clicks++;
    const b = { dataset: ds, disabled: false, getAttribute: k => ds[k.replace(/^data-/, "")] };
    const e = { target: { closest: sel => (sel === "[data-act]" ? b : null) }, preventDefault() {}, stopPropagation() {} };
    try { for (const h of this.B.handlers.click || []) h(e); } catch (err) { this.fail(`clique ${JSON.stringify(ds)} na tela ${this.safeScr()}`, err); return false; }
    return this.check(`depois do clique ${JSON.stringify(ds)}`);
  }
  safeScr() { try { return this.scr(); } catch (e) { return "?"; } }
  /* redesenha a tela atual: é o que pega erro de tela */
  check(when) {
    try { this.ev("render()"); this.seen.add(this.scr()); return true; }
    catch (err) { this.fail(`desenhar a tela ${this.safeScr()} ${when}`, err); return false; }
  }
  /* roda os temporizadores pendentes até esvaziar: a partida anda por temporizador e para sozinha na parada técnica ou no apito final */
  flush(max = 4000) {
    let n = 0;
    while (this.B.timers.length && n++ < max) {
      const t = this.B.timers.shift();
      try { t.f(); } catch (err) { this.fail(`temporizador na tela ${this.safeScr()}`, err); return; }
    }
  }
  has(act, pred) { return this.btns().find(b => b.ds.act === act && (!pred || pred(b.ds))); }
  tap(act, pred) { const b = this.has(act, pred); if (!b) return false; this.click(b.ds); return true; }
  /* clica em todas as abas e seleções da tela, uma de cada, pra desenhar tudo */
  tour(acts, perAct = 40) {
    for (const act of acts) {
      const list = this.btns().filter(b => b.ds.act === act).slice(0, perAct);
      for (const b of list) { if (!this.has(act, d => JSON.stringify(d) === JSON.stringify(b.ds))) continue; this.click(b.ds); }
    }
  }
}

module.exports = { Bot, buttons, mkBrowser, load };

if (require.main === module) {
  const only = process.argv[2];
  const dir = path.join(__dirname, "roteiros");
  /* sketch 65: no link publicado os roteiros viajam juntos em tests/roteiros.json (o link tem teto de 512 arquivos).
     Se a pasta roteiros/ não existir, ela é recriada a partir do pacote. Pra empacotar de novo: node tests/run.js --pack */
  const pack = path.join(__dirname, "roteiros.json");
  if (only === "--pack") { const o = {}; fs.readdirSync(dir).filter(f => f.endsWith(".js")).sort().forEach(f => { o[f] = fs.readFileSync(path.join(dir, f), "utf8"); }); fs.writeFileSync(pack, JSON.stringify(o, null, 0)); console.log("empacotou " + Object.keys(o).length + " roteiros"); process.exit(0); }
  if (!fs.existsSync(dir) && fs.existsSync(pack)) { fs.mkdirSync(dir); const o = JSON.parse(fs.readFileSync(pack, "utf8")); for (const f in o) fs.writeFileSync(path.join(dir, f), o[f]); }
  const files = fs.readdirSync(dir).filter(f => f.endsWith(".js") && (!only || f.startsWith(only)));
  (async () => {
  let bad = 0;
  for (const f of files) {
    const t0 = Date.now();
    let bot;
    try { bot = await require(path.join(dir, f))(Bot); }
    catch (e) { console.log(`FALHOU  ${f}: ${e.stack.split("\n").slice(0, 5).join(" | ")}`); bad++; continue; }
    const ok = !bot.errors.length;
    console.log(`${ok ? "OK    " : "FALHOU"}  ${f}  (${bot.clicks} cliques, telas: ${[...bot.seen].join(", ")}, ${Date.now() - t0} ms)${bot.note ? "  " + bot.note : ""}`);
    bot.errors.slice(0, 12).forEach(e => console.log("   " + e));
    if (bot.errors.length > 12) console.log(`   ... e mais ${bot.errors.length - 12}`);
    if (!ok) bad++;
  }
  console.log(bad ? `\n${bad} roteiro(s) com erro` : "\nTudo certo");
  process.exit(bad ? 1 : 0);
  })();
}
