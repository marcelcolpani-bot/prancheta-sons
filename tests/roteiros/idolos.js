/* Ídolo, apelido e lenda; card em 6 níveis; bandeira na faixa do nome; camisetas no campinho (sketch 50). */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("idolos"); b.check("no início");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;

  // 1. nível do card pelas regras: bronze, prata, ouro, promessa, ídolo, lenda
  const tier = o => b.ev(`cardTier(Object.assign({pos:["MEI"],a:{},age:26,yrs:0,gp:0,ovr:60,pot:60},${JSON.stringify(o)}))`);
  const casos = [[{ ovr: 65 }, "bronze"], [{ ovr: 74 }, "prata"], [{ ovr: 83 }, "ouro"], [{ age: 20, ovr: 66, pot: 80 }, "promessa"],
    [{ gp: 240, yrs: 3 }, "idolo"], [{ gp: 420, yrs: 6 }, "lenda"], [{ leg: true, ovr: 70 }, "lenda"]];
  const idf0 = b.ev("IDF"); b.ev("IDF=1");
  for (const [o, want] of casos) { const got = tier(o); if (got !== want) b.fail("nível do card", `${JSON.stringify(o)}: esperado ${want}, veio ${got}`); }
  b.ev("IDF=" + idf0);
  // cada nível sai com a classe certa no card, e a faixa do nome tem bandeira
  const ids = b.ev("squad(S).slice(0,2).map(p=>p.id)");
  b.ev(`(()=>{const p=squad(S).find(x=>x.id===${ids[0]});p.nat="Itália"})()`);
  const h1 = b.ev(`fig(squad(S).find(x=>x.id===${ids[0]}),{tag:"span"})`);
  if (!/class="fig t-(bronze|prata|ouro|promessa|idolo|lenda)/.test(h1)) b.fail("card", "sem classe de nível");
  if (!/<svg class="flg"/.test(h1) || !/title="[^"]*Itália/.test(h1)) b.fail("faixa do nome", "sem bandeira da Itália");
  if (!/<svg class="flg"/.test(b.ev(`fig(squad(S).find(x=>x.id===${ids[1]}),{tag:"span"})`))) b.fail("faixa do nome", "brasileiro sem bandeira");

  // 2. troca de moldura: subiu de nível desde a última vez que apareceu, anima uma vez
  b.ev(`(()=>{const p=squad(S).find(x=>x.id===${ids[1]});p.cvt="bronze";p.ovr=Math.max(p.ovr,81);p.pot=p.ovr;p.age=27})()`);
  const a1 = b.ev(`fig(squad(S).find(x=>x.id===${ids[1]}),{tag:"span"})`), a2 = b.ev(`fig(squad(S).find(x=>x.id===${ids[1]}),{tag:"span"})`);
  if (!/ up/.test(a1) || !/fOld[^"]*t-bronze/.test(a1)) b.fail("troca de moldura", "não animou de bronze pra ouro");
  if (/ up/.test(a2)) b.fail("troca de moldura", "animou duas vezes");

  // 3. dois jogadores perto do topo: um vira ídolo e outro lenda no fim do ano
  const [idI, idL] = b.ev("squad(S).filter(p=>p.pos[0]!=='GOL').slice(2,4).map(p=>p.id)");
  b.ev(`(()=>{const q=squad(S),i=q.find(x=>x.id===${idI}),l=q.find(x=>x.id===${idL});Object.assign(i,{gp:Math.round(240/IDF),yrs:2,idl:1});Object.assign(l,{gp:Math.round(430/IDF),yrs:5,idl:2,fg:1,fj:1,fw:1})})()`);
  L.step(b);
  let g = 0; while (b.scr() !== "cfim" && g++ < 120 && !b.errors.length) L.play(b, 1, {});
  if (b.scr() !== "cfim") { b.fail("temporada", "não chegou no fim do ano"); return b; }
  const e = b.ev(`JSON.parse(JSON.stringify({apn:S.car.end.apn,tup:S.car.end.tup,i:(squad(S).find(x=>x.id===${idI})||{}).ap,l:(squad(S).find(x=>x.id===${idL})||{}).ap}))`);
  if (!e.i || e.i.t !== 2) b.fail("ídolo", "não ganhou apelido de ídolo: " + JSON.stringify(e.i));
  if (!e.l || e.l.t !== 3 || e.l.n !== "o Homem da Final") b.fail("lenda", "apelido de lenda devia vir do gol em final: " + JSON.stringify(e.l));
  if (!(e.apn || []).includes(idI) || !(e.apn || []).includes(idL)) b.fail("fim do ano", "apelidos novos fora da lista do ano");
  if (!(e.tup || []).some(x => x.id === idI && x.to === "idolo")) b.fail("fim do ano", "ídolo novo fora de 'Subiram de nível'");
  const hf = b.html();
  if (!/Subiram de nível/.test(hf) || !/class="fig t-idolo[^"]* up/.test(hf)) b.fail("fim do ano", "sem o card do ídolo subindo de nível");
  if (!/Nasceu uma lenda/.test(hf) || !/Novo ídolo/.test(hf) || !/class="fita t-lenda"/.test(hf)) b.fail("fim do ano", "sem os blocos de apelido novo");

  // 4. sortear outro, escrever o seu, e apelido de craque real recusado
  const n0 = e.i && e.i.n;
  b.tap("apRoll", d => d.id === String(idI));
  const n1 = b.ev(`squad(S).find(x=>x.id===${idI}).ap.n`);
  if (!n1 || n1 === n0) b.fail("sortear", `apelido não mudou (${n0})`);
  b.click({ act: "apSet", id: String(idI), v: "Fenômeno" });
  if (b.ev(`squad(S).find(x=>x.id===${idI}).ap.n`) !== n1 || !/craque de verdade/.test(b.html())) b.fail("escrever", "aceitou apelido de craque real");
  b.click({ act: "apSet", id: String(idI), v: "o Xerife da Várzea" });
  const own = b.ev(`JSON.parse(JSON.stringify(squad(S).find(x=>x.id===${idI}).ap))`);
  if (own.n !== "o Xerife da Várzea" || !own.own) b.fail("escrever", "apelido escrito não ficou: " + JSON.stringify(own));
  b.click({ act: "apSet", id: String(idI), v: "<b>x</b>" + "a".repeat(40) });
  if (b.ev(`squad(S).find(x=>x.id===${idI}).ap.n`) !== "o Xerife da Várzea") b.fail("escrever", "aceitou apelido longo demais");

  // 5. lenda que sai: galeria com apelido e camisa aposentada
  b.ev(`(()=>{const p=squad(S).find(x=>x.id===${idL});hallAdd(S.car,p,"aposentou")})()`);
  const hall = b.ev("JSON.parse(JSON.stringify(S.car.hall[S.car.hall.length-1]))");
  if (hall.ap !== "o Homem da Final" || !hall.ret) b.fail("galeria", "sem apelido ou camisa aposentada: " + JSON.stringify(hall));
  b.ev("save()");

  // 6. save reaberto: apelido escrito continua
  const c = new Bot("idolos-reaberto"); c.errors.push(...b.errors);
  for (const k of Object.keys(b.B.store)) c.B.store[k] = b.B.store[k];
  c.check("ao reabrir");
  if (!c.tap("resumeSave", d => d.v === "carr") && !c.tap("resumeSave")) { c.fail("save", "botão Continuar não apareceu"); return c; }
  if (c.ev(`(squad(S).find(x=>x.id===${idI})||{ap:{}}).ap.n`) !== "o Xerife da Várzea") c.fail("save", "apelido escrito sumiu ao reabrir");
  let k = 0; while (c.scr() === "cfim" || c.scr() === "renov" || c.scr() === "janela" || c.scr() === "draft") { if (c.scr() === "draft") { if (!L.draft(c)) break; continue; } if (!L.step(c) || k++ > 40) break; } // demitido no fim do ano: monta elenco novo
  // sala de troféus com camisa aposentada; álbum com a ficha e o editor
  for (let q = 0; q < 5 && c.scr() === "hub" && c.has("spon"); q++) L.step(c);
  if (c.scr() === "hub") {
    c.tap("htab", d => d.v === "tro");
    if (!/Camisa aposentada/.test(c.html()) || !/o Homem da Final/.test(c.html())) c.fail("sala de troféus", "sem camisa aposentada ou apelido");
    c.tap("htab", d => d.v === "elenco");
    c.click({ act: "rSel", id: String(idI) });
    if (squad_has(c, idI) && !/data-act="apRoll"/.test(c.html())) c.fail("ficha", "ficha do ídolo sem o editor de apelido");
    c.tap("htab", d => d.v === "jogo");
  } else c.fail("central", "não voltou pra central depois do fim do ano (tela " + c.scr() + ")");

  // 7. campinho com camisetas: chega na partida e confere
  let m = 0; while (c.scr() !== "match" && m++ < 30 && !c.errors.length) L.step(c);
  if (c.scr() === "match") {
    const hp = c.ev("pitchH()");
    if (!/class="pd u[^"]*"[^>]*><svg viewBox="0 0 20 20"/.test(hp) || !/class="pd t[^"]*"[^>]*><svg viewBox="0 0 20 20"/.test(hp)) c.fail("campinho", "sem camisetas dos dois times");
    const k2 = c.ev("pitchKits()");
    if (c.ev(`colDist(${JSON.stringify(k2[0][0])},${JSON.stringify(k2[1][0])})`) < 90) c.fail("campinho", "camisas dos dois times parecidas demais: " + JSON.stringify(k2));
  } else c.fail("campinho", "não chegou na partida: tela " + c.scr() + " " + L.acts(c).join(" "));
  const n = L.play(c, 2, {});
  c.clicks += b.clicks; b.seen.forEach(s => c.seen.add(s));
  c.note = `ídolo (${n1} → o Xerife da Várzea) e lenda (o Homem da Final) no fim do ano, troca de moldura, galeria com camisa aposentada, camisetas no campinho; jogou mais ${n}`;
  return c;
};
function squad_has(c, id) { return c.ev(`squad(S).some(x=>x.id===${id})`); }
