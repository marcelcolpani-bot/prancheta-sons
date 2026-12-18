/* sketch 76: som por liga, canto da torcida e pacote de som.
   Os áudios de verdade não rodam aqui: o teste finge a lista de arquivos (som-dados) e um Audio de mentira,
   e confere que o jogo escolhe o arquivo certo, toca o canto no gol do ídolo, mostra a letra e não quebra sem áudio. */
const L = require("../lib");
module.exports = async Bot => {
  const b = new Bot("som");
  // 1. sem nenhum áudio novo no link: nada muda e nada quebra
  b.tap("mode", d => d.v === "carr"); b.tap("cPais", d => d.v === "TR"); b.tap("cDiv", d => d.v === "1"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta"); b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) { b.fail("sorteio", "não montou o time na Turquia"); return b; }
  if (b.scr() !== "hub") { b.fail("central", "não chegou na central"); return b; }
  b.ev(`htab="jogo";LIGSND.clear();Object.keys(CANTO).forEach(k=>delete CANTO[k]);Object.keys(GRITO).forEach(k=>delete GRITO[k]);PKSND.clear()`); if (b.ev("musPick()") !== "central") b.fail("trilha", "sem tema da liga devia tocar a central de sempre: " + b.ev("musPick()"));
  const p0 = b.ev(`(()=>{const p=squad(S)[0];apGive(S,p,2);render();return p.id})()`);
  if (!/A torcida fez um canto novo/.test(b.html())) b.fail("canto novo", "o aviso não apareceu na central");
  b.click({ act: "canto", id: String(p0) }); // sem Audio e sem arquivo: só a letra
  // 2. com os arquivos: tema da liga, canto no gol do ídolo e grito do sobrenome
  // som extra não baixado: nada toca mesmo com os arquivos no link
  b.ev(`(()=>{LIGSND.add("TR");CANTO.BR={d:10,t:[3,6.5]}})()`);
  if (b.ev("musPick()") !== "central") b.fail("download opcional", "tema da liga tocou sem baixar");
  b.ev(`go("home")`); b.tap("ljOpen"); b.click({ act: "ljTab", v: "som" });
  if (!/Som das ligas e cantos da torcida/.test(b.html()) || !b.has("sxGet")) b.fail("download opcional", "sem o card de baixar na loja");
  b.click({ act: "sxGet", v: "ligas" }); await new Promise(r => setTimeout(r, 20)); b.flush && b.flush();
  if (!b.ev(`sxOn("ligas")`)) b.fail("download opcional", "baixar não ligou o som das ligas");
  b.ev(`(()=>{lj.back="hub";})()`); b.tap("ljBack"); b.ev(`htab="jogo";scr="hub";render()`);
  b.ev(`(()=>{LIGSND.add("TR");CANTO.BR={d:10,t:[3,6.5]};const p=squad(S).find(x=>x.id===${p0});const sn=String(p.full||p.name).trim().split(/\\s+/).pop();GRITO[sn]=[0,0,.8];
    sndOn=true;window.__aud=[];Audio=function(src){this.src=src;this.volume=1;this.paused=true;this.currentTime=0;this.play=()=>{this.paused=false;window.__aud.push(src);return Promise.resolve()};this.pause=()=>{this.paused=true}};})()`);
  if (b.ev("musPick()") !== "liga-TR" || b.ev(`TRK["liga-TR"]`) !== "liga/TR") b.fail("trilha", "tema da Turquia não entrou na central");
  const nm = b.ev(`cantoNome(squad(S).find(x=>x.id===${p0})).k`); if (!nm) b.fail("grito", "sobrenome do ídolo não achado na folha");
  const letra = b.ev(`JSON.stringify(cantoLetra(squad(S).find(x=>x.id===${p0}),"${nm}"))`);
  if (!JSON.parse(letra).some(l => l.includes(nm)) && !JSON.parse(letra).some(l => /Ele é|do nosso coração/.test(l))) b.fail("letra", letra);
  const g = b.ev(`cantoGol({us:true,pid:${p0}})`); if (!g) b.fail("gol do ídolo", "o canto não tocou no gol");
  if (b.ev(`golA&&golA.src`) !== "snd/canto/BR.mp3") b.fail("canto", "base errada: " + b.ev(`golA&&golA.src`));
  if (b.ev("musPick()") !== "") b.fail("canto", "a trilha não abriu espaço pro canto");
  b.ev(`golA.onended()`); if (b.ev("cantoOn")) b.fail("canto", "não terminou");
  const outro = b.ev(`squad(S).find(x=>!x.ap).id`); if (b.ev(`cantoGol({us:true,pid:${outro}})`)) b.fail("gol comum", "jogador comum ganhou canto");
  if (b.ev(`cantoGol({us:false,pid:${p0}})`)) b.fail("gol do rival", "canto tocou em gol do adversário");
  // 3. nome editado fora da folha: base toca e o nome aparece
  if (b.ev(`cantoNome({id:1,name:"Zéquinha",full:"Zéquinha Inventado Xyz"}).d`) !== "Zéquinha") b.fail("nome fora da folha", "não caiu no nome do jogador");
  b.tap("cantoOk"); if (/A torcida fez um canto novo/.test(b.html())) b.fail("canto novo", "o aviso não fechou");
  if (!/Ouvir o canto da torcida/.test(b.ev(`apEdH(squad(S).find(x=>x.id===${p0}))`))) b.fail("ficha", "sem botão do canto na ficha do ídolo");
  // 4. pacote de som: compra, uso, troca menu, central e gol
  b.ev(`(()=>{PKSND.add("som-natal");ljAdd(500,"teste")})()`); b.ev(`go("home")`); b.tap("ljOpen");
  b.click({ act: "ljTab", v: "som" }); b.click({ act: "ljVer", v: "som-natal" }); if (!b.has("somOuvir")) b.fail("loja", "sem prévia do pacote de som");
  b.click({ act: "somOuvir", v: "som-natal" }); b.click({ act: "ljBuy", v: "som-natal" });
  if (b.ev(`ljEq("som")&&ljEq("som").id`) !== "som-natal") b.fail("pacote de som", "comprou e não ficou em uso");
  await new Promise(r => setTimeout(r, 20));
  if (!b.ev(`sxOn("som-natal")`)) b.fail("pacote de som", "comprar não baixou o pacote");
  b.ev(`(()=>{somPv&&somPv.onended&&somPv.onended()})()`);
  b.ev(`scr="home"`); if (b.ev("musPick()") !== "pk-som-natal-menu") b.fail("pacote de som", "menu não trocou: " + b.ev("musPick()"));
  if (b.ev("golSrc()") !== "snd/pack/som-natal-gol.mp3") b.fail("pacote de som", "gol não trocou");
  b.ev(`(()=>{ljEquip(null,"som")})()`); if (b.ev("golSrc()") !== "snd/gol.mp3") b.fail("pacote de som", "não voltou ao padrão");
  b.ev(`go("home")`);
  b.note = `tema da Turquia na central, canto no gol do ídolo com grito de "${nm}", letra na tela, aviso de canto novo, pacote de Natal no menu e no gol`;
  return b;
};
