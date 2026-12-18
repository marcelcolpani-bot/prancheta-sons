/* Sketch 57: aba Time (escalação fora do jogo vale no jogo seguinte), plano com setas, camisa da temporada
   (só antes do 1º jogo), técnico escolhido, complexo do clube com obra, clube personalizado pelo dono e nome novo
   entrando na virada do ano. */
const L = require("../lib");
const toEnd = b => { let g = 0; while (b.scr() !== "cfim" && g++ < 80 && !b.errors.length && !b.ended) L.play(b, 1, {}); return b.scr() === "cfim"; };
module.exports = Bot => {
  const b = new Bot("clube"); b.check("no início");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  L.step(b); // patrocínio
  if (b.scr() !== "hub") { b.fail("central", "não chegou na central, tela " + b.scr()); return b; }
  // aviso da camisa na aba Jogo e escolha na aba Clube
  if (!/Camisa nova da temporada/.test(b.html())) b.fail("camisa", "aviso da camisa nova não apareceu antes do 1º jogo");
  b.tap("htab", d => d.v === "car");
  if (!b.has("kitPick")) b.fail("camisa", "modelos da diretoria não apareceram");
  b.click({ act: "kitPick", v: "2" });
  const k1 = b.ev("JSON.stringify(S.car.kit)");
  if (!/"p":/.test(k1 || "")) b.fail("camisa", "escolha não gravou: " + k1);
  b.click({ act: "kitE", k: "p", v: "1" }); b.click({ act: "kitE", k: "c0", v: "#2B4C9B" }); b.click({ act: "kitSave" });
  if (b.ev("S.car.kit.c[0]") !== "#2B4C9B" || b.ev("S.car.kit.p") !== 1) b.fail("camisa", "camisa montada não gravou");
  if (b.ev("pitchKits()[0][2]") !== 1) b.fail("camisa", "campinho não usa o padrão da camisa");
  // técnico
  if (!b.has("tecSet")) b.fail("técnico", "escolha do técnico não apareceu");
  b.click({ act: "tecSet", v: "5" });
  if (b.ev("S.car.tec") !== 5 || !/tsp tecM" role="img" aria-label="técnico 5"/.test(b.html())) b.fail("técnico", "rosto não gravou ou não aparece");
  // complexo e obra
  if (!/img\/cpx\/terreno\.webp/.test(b.html()) || !/img\/cpx\/estadio-1\.webp/.test(b.html())) b.fail("complexo", "mapa do complexo não apareceu");
  b.ev("S.car.cash=1e9;S.car.freeUp=0;stOf(S.car).est=2;render()");
  b.click({ act: "stUp", v: "est" });
  if (b.ev("stOf(S.car).est") !== 3) b.fail("complexo", "melhoria não subiu o estádio");
  if (!b.ev("!!CPXA&&CPXA.k==='estadio'&&CPXA.up===false")) b.fail("complexo", "obra não marcada (nível 3 ainda é fase 1)");
  b.click({ act: "stUp", v: "est" });
  if (!b.ev("!!CPXA&&CPXA.up&&CPXA.to===2") || !/estadio-2\.webp/.test(b.html()) || !/class="cpO fi"/.test(b.html())) b.fail("complexo", "fase nova do estádio sem inauguração");
  // personalizar: técnico empregado não pode; dono pode
  if (b.has("czSet")) b.fail("personalizar", "técnico empregado conseguiu mexer no escudo");
  b.ev("S.car.own={n:S.car.me,y:S.car.year,paid:0,warn:0};render()");
  b.click({ act: "czSet", k: "f", v: "3" }); b.click({ act: "czT", v: "cor" }); b.click({ act: "czSet", k: "c0", v: "#C8382B" });
  if (b.ev("S.car.cz.f") !== 3 || b.ev("COL[S.car.me][0]") !== "#C8382B" || !/img\/esc\/formas\.webp[^"]*mask-position:28\.57% 0/.test(b.html())) b.fail("personalizar", "escudo ou cor não aplicou");
  b.click({ act: "czT", v: "nome" });
  const old = b.ev("S.car.me");
  b.click({ act: "czName", v: "Unidos da Prancheta" });
  if (b.ev("S.car.cz.nn") !== "Unidos da Prancheta") b.fail("personalizar", "nome pendente não gravou");
  // aba Time: troca reserva x titular e confere que vale no jogo seguinte
  b.tap("htab", d => d.v === "elenco");
  if (!b.has("subIn") || !/Escalação/.test(b.html())) b.fail("aba Time", "editor de escalação não apareceu");
  const bi = b.ev("S.bench.findIndex(p=>p&&!(p.unav>0))"), inn = b.ev(`S.bench[${bi}].id`), si = b.ev("S.slots.findIndex(z=>z.p&&z.pos!=='GOL')");
  b.click({ act: "subIn", i: String(bi) }); b.click({ act: "subOut", i: String(si) });
  if (b.ev(`S.slots[${si}].p.id`) !== inn || b.ev(`S.base&&S.base.ids[${si}]`) !== inn) b.fail("aba Time", "troca não foi para a escalação base");
  b.click({ act: "subOut", i: "1" }); b.click({ act: "subOut", i: "2" });
  // tática na aba Time vale no jogo seguinte
  b.click({ act: "reform", v: "4-3-3" }); b.click({ act: "plan", v: "retranca" });
  if (b.ev("S.base.form") !== "4-3-3" || b.ev("S.base.ins.ment") !== -1) b.fail("aba Time", "formação ou plano não foram para a base");
  if (!/Como pensar o plano/.test(b.html()) || !/class="pb"/.test(b.html())) b.fail("aba Time", "dicas ou lousa não apareceram");
  const inn2 = b.ev("S.slots.find(z=>z.pos!=='GOL'&&z.p).p.id");
  b.tap("htab", d => d.v === "jogo"); b.tap("prep");
  if (b.ev("S.form") !== "4-3-3" || b.ev("S.ins.ment") !== -1) b.fail("aba Time", "jogo não começou com a formação e o plano da aba Time");
  L.play(b, 1, { stopAt: "match" });
  const used = b.ev(`(()=>{const h=(S.car&&S.season)?1:0;return squad(S).find(p=>p.id===${inn}).gp||0})()`);
  if (!(used > 0)) b.fail("aba Time", "quem entrou na escalação pela aba Time não jogou");
  // plano com setas na preparação: já passou pelo pre (tourScreen); confere a função direto
  if (!/class="pb"/.test(b.ev("planBoard()"))) b.fail("plano", "lousa do plano não desenhou");
  // salário fixo: subir de nível não muda o salário
  const sp = b.ev("(()=>{const p=squad(S)[3];const w=wage(p);p.ovr+=5;return [w,wage(p)]})()");
  if (sp[0] !== sp[1]) b.fail("salário", "subir de nível mudou o salário sozinho");
  // virada do ano: nome novo entra
  b.ev("S.car.goal=16");
  if (!toEnd(b)) { b.fail("fim do ano", "não chegou"); return b; }
  L.step(b); let g = 0; while (b.scr() !== "hub" && g++ < 12) L.step(b);
  if (b.ev("S.car.me") !== "Unidos da Prancheta" || b.ev("S.season.tab[0].name") !== "Unidos da Prancheta" || !b.ev("!!carClub(S.car)")) b.fail("nome novo", "não entrou na temporada nova: " + b.ev("S.car.me"));
  if (b.ev("COL['Unidos da Prancheta']&&COL['Unidos da Prancheta'][0]") !== "#C8382B") b.fail("nome novo", "cores não acompanharam o nome");
  if (!b.ev(`S.car.hist.some(h=>h.club===${JSON.stringify(old)})`)) b.fail("nome novo", "histórico perdeu o nome antigo");
  if (!b.ev("!!S.car.spon")) L.step(b);
  if (!/Camisa nova da temporada/.test(b.html())) b.fail("camisa", "aviso não voltou na virada: tela "+b.scr()+" aba "+b.ev("htab")+" passo "+b.ev("S.season.step")+" kit "+b.ev("JSON.stringify(S.car.kit)")+" ano "+b.ev("S.car.year"));
  L.play(b, 3, {});
  b.note = `camisa, técnico, obra, escudo, nome "${old}" virou "${b.ev("S.car.me")}"`;
  return b;
};
