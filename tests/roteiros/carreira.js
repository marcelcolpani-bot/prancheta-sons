/* Carreira: cria na Série D (temporada curta), monta o time, joga a temporada inteira e entra na seguinte.
   Confere: nenhuma tela quebra, ficha do jogador abre com a barra de evolução, troca desfeita não gasta
   substituição, jogadores evoluem durante a temporada. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("carreira"); b.check("no início");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta"); b.tap("cDif", d => d.v === "0");
  b.tap("go", d => d.to === "setup"); b.tap("plan", d => d.v === "pressao"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  // ficha de um jovem no Álbum tem que mostrar a barra de evolução
  L.step(b); // patrocínio
  if (b.scr() === "hub") {
    b.tap("htab", d => d.v === "elenco");
    const id = b.ev(`(()=>{const p=squad(S).find(p=>(p.age||30)<=21&&(p.pot||p.ovr)>p.ovr);return p?p.id:null})()`);
    if (id != null) { b.click({ act: "rSel", id: String(id) }); if (!/Próximo ponto de evolução/.test(b.html())) b.fail("ficha no Álbum", "barra de evolução não apareceu pra um jovem com potencial"); b.click({ act: "rSel", id: String(id) }); }
    b.tap("htab", d => d.v === "jogo");
  }
  // meia temporada: confere a evolução jogo a jogo antes da virada do ano
  const n1 = L.play(b, 12, { subUndo: true });
  const evo = b.ev(`(()=>{try{const e=squad(S).filter(devOk);return e.length?+e.reduce((a,p)=>a+(p.dvs||0)+(p.dx||0),0).toFixed(2):'sem jogador com espaço pra evoluir'}catch(e){return -1}})()`);
  // resto da temporada, virada do ano e começo da seguinte
  const n = n1 + L.play(b, 34, {});
  const yr = b.ev("S.car?S.car.year:0");
  b.note = `${n} partidas, ano ${yr} da carreira, evolução acumulada em 12 jogos: ${evo}`;
  if (!b.subChecked) b.fail("desfazer troca", "não chegou a testar a troca desfeita");
  if (n < 20) b.fail("temporada", `só jogou ${n} partidas`);
  if (typeof evo === "number" && !(evo > 0)) b.fail("evolução", "ninguém acumulou evolução em 12 jogos");
  if (yr < 2) b.fail("virada de ano", "não chegou na segunda temporada");
  return b;
};
