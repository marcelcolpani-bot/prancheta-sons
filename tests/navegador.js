/* Teste em navegador simulado (jsdom): abre o src/index.html de verdade, com os arquivos carregados
   pelas tags <script>, e clica nos botões com eventos reais do DOM. Precisa de: npm i jsdom
   Uso: node tests/navegador.js */
const path = require("path"), fs = require("fs");
let JSDOM, VirtualConsole;
try { ({ JSDOM, VirtualConsole } = require("jsdom")); } catch (e) { console.log("jsdom não instalado (npm i jsdom). Pulei este teste."); process.exit(0); }
const errors = [];
const vc = new VirtualConsole();
vc.on("jsdomError", e => errors.push("erro da página: " + (e.detail && e.detail.stack ? e.detail.stack.split("\n").slice(0, 3).join(" | ") : e.message)));
vc.on("error", e => errors.push("console.error: " + e));
const file = path.join(__dirname, "..", fs.existsSync(path.join(__dirname, "..", "src")) ? "src" : ".", process.argv[2] || "index.html");
JSDOM.fromFile(file, { runScripts: "dangerously", resources: "usable", pretendToBeVisual: true, virtualConsole: vc }).then(dom => {
  const w = dom.window, d = w.document;
  w.scrollTo = () => {};
  w.addEventListener("load", () => {
    const app = d.getElementById("app");
    const click = sel => { const el = app.querySelector(sel); if (!el) { errors.push("não achei o botão " + sel); return false; } el.dispatchEvent(new w.MouseEvent("click", { bubbles: true })); return true; };
    const steps = [];
    const snap = t => steps.push(`${t}: ${app.querySelectorAll("[data-act]").length} botões, ${app.innerHTML.length} caracteres`);
    snap("tela inicial");
    if (!app.innerHTML.length) errors.push("a tela inicial veio vazia");
    click('[data-act="mode"][data-v="carr"]'); snap("nova carreira");
    click('[data-act="cDiv"][data-v="3"]'); click('[data-act="cClub"]'); click('[data-act="cTec"]'); click('[data-act="go"][data-to="setup"]'); snap("tática");
    click('[data-act="startDraft"]'); snap("sorteio");
    const css = [...d.styleSheets].length, links = d.querySelectorAll('link[rel="stylesheet"][href^="css/"]').length;
    console.log(steps.join("\n"));
    console.log(`scripts carregados: ${d.querySelectorAll("script[src]").length}, folha de estilo própria: ${links}`);
    console.log(errors.length ? "FALHOU\n  " + errors.join("\n  ") : "OK: a página abre e responde a cliques reais");
    process.exit(errors.length ? 1 : 0);
  });
}).catch(e => { console.log("FALHOU ao abrir: " + e.message); process.exit(1); });
setTimeout(() => { console.log("FALHOU: a página não terminou de carregar em 20 s\n  " + errors.join("\n  ")); process.exit(1); }, 20000);
