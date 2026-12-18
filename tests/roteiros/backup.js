/* Backup em arquivo: joga 2 partidas na Carreira, gera o backup, estraga o texto do jeito que celular e
   mensageiro estragam (quebra de linha, marca invisível, texto antes) e carrega num jogo zerado.
   Também confere o gunzip próprio contra o do Node e as mensagens de erro (B1 a B6). */
const zlib = require("zlib");
const L = require("../lib");
module.exports = async Bot => {
  const a = new Bot("backup-antes"); a.check("no início");
  a.tap("mode", d => d.v === "carr"); a.tap("cDiv", d => d.v === "2"); a.tap("cClub"); a.tap("cTec"); a.tap("len", d => d.v === "curta");
  a.tap("go", d => d.to === "setup"); a.tap("startDraft");
  if (!L.draft(a)) return a;
  L.play(a, 2, {});
  const played = a.ev("S.car.played"), club = a.ev("S.car.me");
  const str = a.B.store["prancheta-save-v1-carr"];
  const b = new Bot("backup"); b.errors.push(...a.errors); b.check("no início");
  if (!b.has("bkFile")) b.fail("backup", "botão de escolher o arquivo não apareceu");
  // gunzip próprio contra o do Node, em todos os tipos de bloco
  const big = Buffer.from(str, "utf8");
  for (const [nm, buf, opt] of [["dinâmico", big, {}], ["sem compressão", big.subarray(0, 200000), { level: 0 }], ["fixo", Buffer.from("gol gol gol"), {}], ["vazio", Buffer.alloc(0), {}], ["rápido", big, { level: 1 }], ["máximo", big, { level: 9 }]]) {
    b.B.ctx.__gz = new Uint8Array(zlib.gzipSync(buf, opt));
    let out; try { out = Buffer.from(b.ev("gunzip(new Uint8Array(__gz))")); } catch (e) { b.fail("gunzip " + nm, e); continue; }
    if (!out.equals(buf)) b.fail("gunzip " + nm, `saiu diferente (${out.length} contra ${buf.length} bytes)`);
  }
  const load = async txt => { b.B.ctx.__t = txt; await b.ev("bkIn(__t)"); return b.ev("bk.msg"); };
  const code = "PRANCHETA:carr:gz:" + zlib.gzipSync(big).toString("base64");
  // mensagens de erro, cada uma com o seu código
  for (const [want, txt] of [["B1", "   "], ["B2", "oi, segue o arquivo"], ["B3", "PRANCHETA:xpto:gz:AAAA"], ["B4", code.slice(0, Math.floor(code.length * 0.6))], ["B4", "PRANCHETA:carr:zz:AAAA"],
    ["B5", "PRANCHETA:carr:b6:" + Buffer.from("{quebrado").toString("base64")], ["B6", "PRANCHETA:carr:b6:" + Buffer.from('{"S":{"mode":"temp"}}').toString("base64")]]) {
    const m = await load(txt);
    if (!m.includes("código " + want)) b.fail("backup", `esperava o erro ${want}, veio: ${m}`);
    if (b.has("resumeSave")) b.fail("backup", "backup ruim (" + want + ") criou um save");
  }
  // o backup de verdade, maltratado
  const dirty = "﻿Segue meu save:\r\n" + code.replace(/(.{76})/g, "$1\r\n") + "\n\n";
  const m = await load(dirty);
  if (!/^Backup carregado/.test(m)) { b.fail("backup", "não carregou: " + m); return b; }
  b.check("depois de carregar");
  if (!b.tap("resumeSave", d => d.v === "carr")) { b.fail("backup", "botão Continuar não apareceu depois de carregar"); return b; }
  if (b.ev("S.car.played") !== played || b.ev("S.car.me") !== club) b.fail("backup", "voltou diferente do que foi guardado");
  const n = L.play(b, 2, {});
  if (n < 2) b.fail("backup", "não conseguiu continuar jogando depois de carregar");
  b.clicks += a.clicks; a.seen.forEach(s => b.seen.add(s));
  b.note = `carregou o backup de ${club} com ${played} partidas e jogou mais ${n}`;
  return b;
};
