/* Copia as regras e o motor do jogo pra dentro da pasta das functions antes do deploy
   (o Firebase só sobe o que está em server/functions). Rodar: npm run preparar */
const fs = require("fs"), path = require("path");
const RAIZ = path.join(__dirname, "..", ".."), DEST = path.join(__dirname, "jogo");
fs.mkdirSync(DEST, { recursive: true });
fs.copyFileSync(path.join(RAIZ, "js", "ol-regras.js"), path.join(__dirname, "ol-regras.js"));
const html = fs.readFileSync(path.join(RAIZ, "index.html"), "utf8");
const lista = [...html.matchAll(/<script src="(js\/[^"]+)"/g)].map(m => m[1]).filter(f => !/kz-|ol-api/.test(f));
lista.forEach(f => fs.copyFileSync(path.join(RAIZ, f), path.join(DEST, path.basename(f))));
fs.writeFileSync(path.join(DEST, "ordem.json"), JSON.stringify(lista.map(f => path.basename(f))));
console.log("copiados", lista.length, "arquivos do jogo + ol-regras.js");
