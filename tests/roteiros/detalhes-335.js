/* 24/dez (Silvinho): desafio da semana com uma meta só, contador certo no Início, artigo nos letreiros e textos exatos da loja. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("detalhes-335"), ok = (c, m) => { if (!c) b.fail("detalhes-335", m); };
  b.ev("setup.form='4-4-2';clubAct('chGo')"); b.tap("autoAll"); if (!b.ev("S&&S.season?1:0") && !L.draft(b)) return b;
  let h = b.html();
  ok(!/missão de subir pro/.test(h), "manchete antiga"); ok(!/meta da diretoria/.test(h), "patrocinador com outra meta");
  const m = b.ev("({id:S.car.ch.id,g:S.car.goal,l:S.season.last[0]})"); ok(/^Desafio da semana: /.test(m.l), "resumo: " + m.l);
  if (m.id === "terceira" || m.id === "acesso") ok(m.g <= 4, "meta não é de subir: " + m.g);
  b.ev("(()=>{let n=0;const T=S.season;while(n<3){if(T.cal[T.step].type==='liga')n++;T.step++}save();go('home')})()");
  h = b.html(); const q = (h.match(/chHome[\s\S]{0,400}/) || [""])[0]; ok(/Faltam 7 rodadas/.test(q), "cartão do Início: " + q.replace(/<[^>]+>/g, " ").slice(0, 160));
  ok(b.ev("ARTIGOS.corrige('venceu o Bélgica 1982 por 2 x 0')") === "venceu a Bélgica 1982 por 2 x 0", "artigo");
  b.ev("M=null;S=null;lj.sec='mo';go('loja')"); ok(!/Mais vendido/.test(b.html()), "selo sem venda real");
  b.ev("lj.sec='dest';ljLoad().vit=0;ljLoad().ads.m=0;go('loja')"); h = b.html(); let n = 0;
  h.split('class="lsO"').slice(1).forEach(c => { const y = c.match(/lsPct">−(\d+)%/), z = c.match(/data-act="ljOf"[\s\S]*?<\/button>/); if (!y || !z) return; const k = z[0].replace(/<[^>]+>/g, " ").match(/\d+/g).map(Number).slice(-2); n++; ok(Math.round((1 - k[0] / k[1]) * 100) === +y[1], "desconto " + y[1] + " em " + k); });
  ok(n > 0, "não achou oferta");
  // Pacote Inicial: embaixo antes da primeira vitória, em cima depois
  const pos = () => { const t = b.html(); return t.indexOf("piC") - t.indexOf("<b>Grátis</b>"); };
  ok(pos() > 0, "Pacote Inicial em cima antes de vencer"); b.ev("ljLoad().vit=1;go('loja')"); ok(pos() < 0 && b.html().includes("piC"), "Pacote Inicial não subiu");
  // moeda faltando leva ao pacote e volta
  b.ev("ljLoad().mo=40;lj.sec='col';clubAct('ljVer','k2-f2')"); h = b.html(); ok(/Faltam 460 moedas · ver pacotes/.test(h), "sem o quanto falta");
  b.tap("ljFalta"); h = b.html(); ok(b.scr() === "loja" && /Faltam 460 moedas pra/.test(h) && /menor pacote que cobre é o de 1000/.test(h), "aviso nos pacotes");
  b.ev("payBuy('mo1000');render()"); ok(/Já dá pra levar/.test(b.html()), "não avisou que já dá"); ok(!b.ev("ljOwn('k2-f2')?1:0"), "comprou sozinho");
  b.ev("psSt().xp=17*PSXP;go('passe')"); ok(/Leve [^<]+ agora/.test(b.html()) && b.html().indexOf("psJa") < b.html().indexOf("ps4Tr"), "topo do Patrocínio");
  b.note = "desafio " + m.id + " com meta " + m.g + ", contador, artigo e " + n + " descontos exatos"; return b;
};
