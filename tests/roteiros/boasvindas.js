/* sketch 97: boas-vindas de 5 telas antes da Taça (adendo do Silvinho, D18). */
const L = require("../lib");
const T = [["Playbook FC","Bem-vindo, técnico. Monte seu álbum de craques, comande o clube dentro e fora de campo e escreva a sua história.","Vamos lá"],
 ["Você é o técnico","Escolha quem joga, desenhe a tática e mexa no time quando o jogo apertar.","Próximo"],
 ["Seu álbum de craques","Cada jogador é uma carta. Abra pacotes, junte craques e monte o seu time.","Próximo"],
 ["Suas decisões mudam o jogo","Trocar um jogador cansado, mudar a tática ou conversar no vestiário pode virar uma partida. O jogo mostra o que funcionou.","Próximo"],
 ["Comece pela Taça de Pré-Temporada","São 4 partidas rápidas para aprender na prática. Aqui você aprende sem pressão.","Começar a Taça"]];
module.exports = Bot => {
  const b = new Bot("boasvindas");
  if (b.ev("bvVista()")) b.fail("estado", "save novo já marcado como visto");
  b.ev("bvAbrir(false)");
  for (let i = 0; i < 5; i++) {
    const h = b.html();
    if (b.scr() !== "bv") { b.fail("tela " + (i + 1), "fora da sequência: " + b.scr()); return b; }
    T[i].forEach(x => { if (!h.includes(x.replace(/&/g, "&amp;"))) b.fail("texto " + (i + 1), "faltou: " + x) });
    if ((h.match(/<i class="(on)?"><\/i>/g) || []).length !== 5) b.fail("pontos", "não tem 5 pontos na tela " + (i + 1));
    if (!b.has("bvPular")) b.fail("pular", "sem Pular na tela " + (i + 1));
    if (i && !b.has("bvVoltar")) b.fail("voltar", "sem Voltar na tela " + (i + 1));
    if (!i && b.has("bvVoltar")) b.fail("voltar", "Voltar na tela 1");
    if (/img\/[a-z0-9\/-]+\.(png|jpg)/.test(h)) b.fail("arte", "imagem fora das que já existem");
    if (i === 2) { b.tap("bvVoltar"); if (b.ev("BV.i") !== 1) b.fail("voltar", "não voltou"); b.tap("bvProx"); }
    if (i < 4) b.tap("bvProx");
  }
  b.tap("bvFim");
  if (b.scr() !== "tut2" || !b.ev("TC&&TC.step==='abre'")) b.fail("começar", "não abriu a Taça: " + b.scr());
  if (!b.ev("bvVista()")) b.fail("estado", "não marcou como visto");
  b.tap("tu2Pular");
  /* pular no meio também marca e segue pra Taça */
  b.ev("lsSet(BVK,false)"); b.ev("bvAbrir(false)"); b.tap("bvProx"); b.tap("bvPular");
  if (b.scr() !== "tut2" || !b.ev("bvVista()")) b.fail("pular", "pular não seguiu pra Taça ou não marcou");
  b.tap("tu2Pular");
  /* rever: abre na tela 1 e termina nas dicas */
  b.tap("tu2Rev"); if (b.scr() !== "bv" || b.ev("BV.i") !== 0) b.fail("rever", "não abriu na tela 1");
  for (let i = 0; i < 4; i++) b.tap("bvProx");
  if (!/Ver as dicas/.test(b.html())) b.fail("rever", "último botão errado no modo rever");
  b.tap("bvFim"); if (b.scr() !== "tut2rev") b.fail("rever", "não terminou nas dicas: " + b.scr());
  if (b.ev("SMODES.some(m=>loadSave(m))")) b.fail("save", "gravou save de modo");
  b.note = "5 telas com os textos do adendo, voltar, pular, começar a Taça e rever";
  return b;
};
