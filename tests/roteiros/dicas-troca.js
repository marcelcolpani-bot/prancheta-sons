/* 23/dez: dica da substituição (lesionado, normal, sem trocas) e contador de rodadas do Desafio da semana. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("dicas-troca"), ok = (c, m) => { if (!c) b.fail("dicas-troca", m); };
  b.tap("mode", d => d.v === "copa"); if (b.scr() !== "setup") b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b;
  b.tap("kick"); b.ev("clearTimeout(timer);fx=null;M.paused='ht';M.min=45;tab='time';swp=4;sub=null;render()");
  ok(/Toque num reserva para ele entrar no lugar de .*ou em outro titular/.test(b.html()), "titular normal sem as duas opções");
  b.ev("S.slots[4].p.hurt=true;render()"); ok(/Toque num reserva para ele entrar no lugar de <b>[^<]+<\/b>\./.test(b.html()), "lesionado sem a dica da substituição");
  b.ev("M.subs=MAXSUB;render()"); ok(/As substituições acabaram/.test(b.html()) && !/Toque num reserva/.test(b.html()), "promete troca sem ter");
  const r = n => b.ev(`DICA.rod("Faltam 10 rodadas com x",{season:{step:0,cal:Array.from({length:${n}},()=>({type:"liga"}))}})`);
  ok(r(8) === "Faltam 8 rodadas com x" && r(1) === "Última rodada com x", "contador: " + r(8) + " / " + r(1));
  // loja: cada oferta diz o que é, e Premium e trilha paga não se incluem
  b.ev("M=null;S=null;lj.sec='mo';go('loja')"); let h = b.html();
  ok(/Não inclui o Patrocínio da temporada/.test(h) && !/Trilha Premium|sons exclusivos/.test(h), "card do Premium promete o que não dá");
  b.ev("payBuy('prem')"); ok(!b.ev("psSt().prem"), "Premium liberou a trilha"); b.ev("payUndo()");
  b.ev("go('passe')"); h = b.html(); ok(/Não é o Premium/.test(h) && /Trilha paga/.test(h), "Patrocínio sem a explicação");
  b.note = "três dicas, contador e cards da loja"; return b;
};
