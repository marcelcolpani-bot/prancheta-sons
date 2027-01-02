/* Dono de grupo, segunda entrega (sketch 43, bloco 3b): copas dos clubes do grupo, ordem "poupar titulares", jogos grandes
   (semifinal de copa e última rodada da liga) jogados por você e deixados com o técnico, save reaberto no meio de um jogo grande,
   caminho da promessa (clube treinado > grupo, grupo > clube treinado, grupo > grupo, limites) e troca do clube treinado
   (para outro país, de volta, e como técnico empregado). Força de clube, pontos e bolso são forçados nos pontos certos. */
const L = require("../lib");
const toEnd = b => { let g = 0; while (b.scr() !== "cfim" && g++ < 80 && !b.errors.length && !b.ended) L.play(b, 1, {}); return b.scr() === "cfim"; };
const car = (b, x) => b.ev(`(CS||S).car.${x}`);
module.exports = Bot => {
  let b = new Bot("grupo-3b"); b.check("no início");
  const toHub = () => { let k = 0; while (!(b.scr() === "hub" && b.has("htab")) && k++ < 80 && !b.errors.length) L.step(b); return b.scr() === "hub"; };
  const reopen = nome => { const b2 = new Bot(nome); b2.errors.push(...b.errors); for (const k of Object.keys(b.B.store)) b2.B.store[k] = b.B.store[k]; b2.clicks = b.clicks; b.seen.forEach(s => b2.seen.add(s)); b = b2; b.check("ao reabrir"); return b.tap("resumeSave", d => d.v === "carr") || b.tap("resumeSave"); };
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "2"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  b.ev("S.car.hist=[{y:0,d:2,club:'x',pos:5},{y:0,d:2,club:'x',pos:5}];S.car.goal=16");
  L.play(b, 1, {});
  if (!toEnd(b)) { b.fail("ano 1", "não chegou no fim do ano"); return b; }
  b.ev("S.car.wal=5000"); b.check("com dinheiro");
  b.click({ act: "ownBuy", i: String(b.ev("S.car.end.sale.findIndex(x=>x.cur)")) });
  if (!b.ev("isOwner(S.car)")) { b.fail("compra", "não virou dono"); return b; }
  b.ev("S.car.goal=16"); L.step(b); L.play(b, 1, {});
  if (!toEnd(b)) { b.fail("ano 2", "não chegou no fim do ano"); return b; }
  const me0 = car(b, "me"), fi = b.ev("S.car.end.grp.gsale.findIndex(x=>x.k!==(S.car.pais||'BR'))");
  if (fi < 0) { b.fail("lista", "sem clube de outro país"); return b; }
  const n2 = b.ev(`S.car.end.grp.gsale[${fi}].n`);
  b.click({ act: "grpBuy", i: String(fi) }); b.click({ act: "grpHire", i: "0", v: "1" });
  const n3 = b.ev(`(()=>{const c=S.car,x=c.world[c.div].find(y=>y.n!==c.me);c.end.grp.gsale=[{n:x.n,k:c.pais||"BR",d:c.div,price:1}];return x.n})()`);
  b.check("lista forçada"); b.click({ act: "grpBuy", i: "0" });
  if (b.ev("ownedN(S.car)") !== 3) { b.fail("grupo", "devia ter 3 clubes"); return b; }
  // o clube de fora fica muito forte: assim ele chega à semifinal da copa com certeza
  b.ev(`grpLoc(S.car,${JSON.stringify(n2)}).c.r=125`);
  b.ev("S.car.goal=16"); L.step(b); if (!toHub()) { b.fail("ano 3", "não chegou na central"); return b; }
  // --- copas montadas ---
  if (!b.ev("S.car.grp.clubs.every(G=>G.cup&&G.cup.alive)")) b.fail("copa", "clube do grupo começou o ano fora da copa");
  if (b.ev("Object.keys(S.car.grp.cups).length") !== 1 || b.ev("Object.values(S.car.grp.cups)[0].br.length") !== 64) b.fail("copa", "a chave do país de fora não foi montada com 64 clubes");
  if (!b.ev(`S.season.ko.nac.br.some(e=>e.n===${JSON.stringify(n3)})`)) b.fail("copa", "o clube do grupo do seu país não está na chave da Copa Nacional");
  b.tap("htab", d => d.v === "grp");
  if (!/Copa (Nacional|Brasileira de Clubes)/.test(b.html()) || !/Caminho da promessa/.test(b.html())) b.fail("aba Grupo", "faltam a copa ou o caminho da promessa");
  // --- ordem nova ---
  if (!b.tap("grpIns", d => d.i === "1" && d.v === "poup")) b.fail("ordem", "sem o botão de poupar titulares");
  if (Math.abs(b.ev("gBon(S.car.grp.clubs[1],1)-gBon(S.car.grp.clubs[1])") - 3) > 1e-9) b.fail("ordem", "poupar titulares não mudou a força na copa e na liga");
  // --- caminho da promessa ---
  if (!b.has("grpMv")) { b.fail("promessa", "janela aberta e sem botão de mover. " + b.ev("JSON.stringify([gWinId(S),S.car.grp.mvy,grpMvWhy(S,'m','0')])")); return b; }
  const sz0 = b.ev("squad(S).length");
  b.ev("(()=>{const p=squad(S).filter(x=>x.pos[0]!=='GOL').sort((a,b)=>a.ovr-b.ovr)[0];squad(S).forEach(x=>{if(x!==p&&x.age<=23)x.age=24});p.age=19;S.car.grp.clubs.forEach(G=>{const q=gSqOf(S,G);q.bench[0].age=20;q.bench[1].age=21})})()"); b.check("garoto");
  const mv1 = b.btns().find(x => x.ds.act === "grpMv" && x.ds.v === "m_0");
  if (!mv1) { b.fail("promessa", "sem botão do clube treinado para o clube de fora"); return b; }
  b.click(mv1.ds);
  if (b.ev("squad(S).length") !== sz0 - 1 || car(b, "grp.mvy") !== 1) b.fail("promessa", "o jogador não saiu do clube treinado: " + b.ev("gmsg"));
  if (!b.ev(`(()=>{const q=gSqOf(S,S.car.grp.clubs[0]);return q.slots.concat(q.bench).some(p=>p.id===${mv1.ds.i})&&q.slots.length===11})()`)) b.fail("promessa", "o jogador não chegou no clube de fora");
  if (b.btns().some(x => x.ds.act === "grpMv" && /0/.test(x.ds.v))) b.fail("promessa", "deixou mover duas vezes com o mesmo clube na mesma janela");
  const mv2 = b.btns().find(x => x.ds.act === "grpMv" && x.ds.v === "1_m");
  if (!mv2) b.fail("promessa", "sem botão do clube da mesma liga para o clube treinado");
  else { b.click(mv2.ds);
    if (b.ev("squad(S).length") !== sz0 || !b.ev(`squad(S).some(p=>p.id===${mv2.ds.i})`)) b.fail("promessa", "o jogador não chegou no clube treinado: " + b.ev("gmsg"));
    if (b.ev(`(()=>{const r=S.season.tab.find(x=>x.name===${JSON.stringify(n3)}),o=r.team;return o.roster.slots.concat(o.roster.bench).some(p=>p.id===${mv2.ds.i})||o.slots.some(z=>!z.p)||o.roster.slots.length!==11})()`)) b.fail("promessa", "o time da tabela ficou com buraco ou ainda tem o jogador"); }
  b.ev("S.car.grp.clubs.forEach(G=>{G.mvw=null})");
  const r3 = b.ev(`(()=>{const p=grpMvList(S,"0")[0];return p?grpMove(S,"0","1",p.id):"sem jogador"})()`);
  if (car(b, "grp.mvy") !== 3) b.fail("promessa", "movimento entre dois clubes do grupo falhou: " + r3);
  b.ev("S.car.grp.clubs.forEach(G=>{G.mvw=null})");
  if (!/limite/.test(b.ev(`(()=>{const p=grpMvList(S,"0")[0];return grpMove(S,"0","1",p.id)})()`))) b.fail("promessa", "passou do limite de 3 por ano");
  b.check("depois dos movimentos"); b.tap("htab", d => d.v === "grp");
  if (b.has("grpMv")) b.fail("promessa", "com o limite do ano estourado ainda mostra botão");
  b.tap("htab", d => d.v === "jogo");
  // --- joga até aparecer o jogo grande da copa (semifinal do clube de fora) ---
  let g = 0, sawCup = false;
  while (g++ < 900 && !b.errors.length && b.scr() !== "cfim") {
    if (b.scr() === "hub" && b.has("grpBig") && b.ev("S.car.grp.big.some(x=>x.t==='nac'&&!x.res&&!x.no)")) { sawCup = true; break; }
    if (!L.step(b)) break;
  }
  if (!sawCup) { b.fail("jogo grande", "a oferta da semifinal não apareceu. Copa: " + b.ev("JSON.stringify(S.car.grp.clubs.map(G=>G.cup))")); return b; }
  if (!b.ev("S.car.grp.clubs[0].cup.log.length>=4&&S.car.grp.clubs[0].fin.c>0")) b.fail("copa", "sem histórico de jogos ou sem premiação no caixa do clube");
  const bi = b.ev("S.car.grp.big.findIndex(x=>x.t==='nac'&&!x.res&&!x.no)");
  b.click({ act: "grpBig", i: String(bi) });
  if (b.scr() !== "nat" || !/Jogo grande/.test(b.html()) || b.ev("squad(S).length") < 16) { b.fail("jogo grande", "a tela do jogo grande não abriu: " + b.scr()); return b; }
  // reabre o save com o jogo grande aberto
  if (!reopen("grupo-3b-reaberto")) { b.fail("save", "botão Continuar não apareceu"); return b; }
  if (b.scr() !== "nat" || !/Jogo grande/.test(b.html())) { b.fail("save", "o jogo grande não voltou do save: " + b.scr()); return b; }
  g = 0; while (g++ < 400 && !b.errors.length && !(b.scr() === "hub" && b.ev("!CS"))) { if (b.scr() === "sumula" && !/Classificado para a final|Eliminado/.test(b.html()) && b.ev("stab") === "res") b.fail("jogo grande", "súmula sem o resultado certo"); if (!L.step(b)) break; }
  const res = JSON.parse(b.ev("JSON.stringify(S.car.grp.big.find(x=>x.t==='nac'&&x.stage===4)||null)"));
  if (!res || !res.res || car(b, "phase") !== "season" || b.ev("!!S.car.natRun")) { b.fail("jogo grande", "o resultado não ficou guardado ou a carreira não voltou"); return b; }
  if (!/Você comandou/.test(b.html())) b.fail("jogo grande", "a central não mostra o jogo que você comandou");
  // segue até a fase ser fechada: o resultado jogado tem que ser o que vale
  g = 0; while (g++ < 300 && !b.errors.length && b.scr() !== "cfim" && !b.ev("S.car.grp.clubs[0].cup.log.some(x=>x.st===4)")) { if (!L.step(b)) break; }
  const l4 = JSON.parse(b.ev("JSON.stringify(S.car.grp.clubs[0].cup.log.find(x=>x.st===4)||null)"));
  if (!l4 || !l4.me || l4.gf !== res.res.gf || l4.ga !== res.res.ga || l4.win !== res.res.win) b.fail("jogo grande", "a fase não usou o resultado que você jogou: " + JSON.stringify([l4, res.res]));
  if (l4 && l4.win) { toHub();
    if (!b.has("grpBigNo")) b.fail("final", "ganhou a semifinal e não veio a oferta da final");
    else { let k = 0; while (b.has("grpBigNo") && k++ < 4) b.tap("grpBigNo"); if (b.has("grpBig")) b.fail("final", "deixar com o técnico não fechou a oferta"); } }
  else if (b.ev("S.car.grp.clubs[0].cup.alive")) b.fail("copa", "perdeu a semifinal e segue na copa");
  // --- última rodada da liga: empata todo mundo em pontos antes da penúltima rodada, pra valer acesso ou título ---
  g = 0; while (g++ < 900 && !b.errors.length && b.scr() !== "cfim") {
    const left = b.ev("(()=>{const T=S.season,e=T.cal.slice(T.step).find(x=>x.type==='liga');return e?T.nr-1-e.r:-1})()");
    if (b.scr() === "hub" && left === 1) break;
    if (!L.step(b)) break;
  }
  b.ev("(()=>{const g=S.car.grp;Object.values(g.tabs).forEach(t=>t.rows.forEach(r=>{r.pts=20}));S.season.tab.forEach(r=>{r.pts=20})})()");
  g = 0; while (g++ < 200 && !b.errors.length && b.scr() !== "cfim") { if (b.scr() === "hub" && b.ev("S.car.grp.big.some(x=>x.t==='liga')")) break; if (!L.step(b)) break; }
  const nl = b.ev("S.car.grp.big.filter(x=>x.t==='liga').length");
  if (nl < 1) b.fail("última rodada", "sem oferta de jogo grande com tudo empatado. " + b.ev("JSON.stringify(S.car.grp.clubs.map(G=>gStake(gInfo(S,G))))"));
  /* sketch 72: se o seu time chegou à final da Copa Nacional, essa final ainda está no calendário e a final do clube do grupo roda junto com ela; aí a conferência fica pro fim do ano (era a falha rara) */
  const cupDone = () => b.ev("S.car.grp.cups[S.car.grp.clubs[0].k].br.length") === 1 && b.ev("S.car.grp.clubs.every(G=>!G.cup.alive)");
  const myFinal = b.ev("!!(S.season.ko&&S.season.ko.nac&&S.season.ko.nac.alive&&S.season.cal.slice(S.season.step).some(e=>e.type==='nac'))");
  if (!myFinal && !cupDone()) b.fail("copa", "a copa não terminou até a última rodada: " + b.ev("JSON.stringify(S.car.grp.clubs.map(G=>G.cup))"));
  const played = [];
  for (let k = 0; k < nl && !b.errors.length; k++) {
    const i = b.ev("S.car.grp.big.findIndex(x=>x.t==='liga'&&!x.res)"); if (i < 0) break;
    b.click({ act: "grpBig", i: String(i) });
    if (b.scr() !== "nat") { b.fail("última rodada", "o jogo grande da liga não abriu"); break; }
    g = 0; while (g++ < 400 && !b.errors.length && !(b.scr() === "hub" && b.ev("!CS"))) { if (b.scr() === "pens") b.fail("última rodada", "jogo de liga foi para os pênaltis"); if (!L.step(b)) break; }
    played.push(JSON.parse(b.ev(`JSON.stringify(S.car.grp.big[${i}])`)));
  }
  // fecha a última rodada e confere que o placar jogado entrou na tabela
  b.ev("S.car.goal=16");
  g = 0; while (g++ < 300 && !b.errors.length && b.scr() !== "cfim" && b.scr() !== "grupo") { if (!L.step(b)) break; }
  if (myFinal) { for (let k = 0; k < 20 && !b.errors.length && b.scr() !== "cfim" && !cupDone(); k++) { if (!L.step(b)) break; } if (!cupDone()) b.fail("copa", "com a sua final no calendário, a copa do grupo não terminou até o fim do ano: " + b.ev("JSON.stringify(S.car.grp.clubs.map(G=>G.cup))")); }
  played.forEach(p => { const lr = JSON.parse(b.ev(`JSON.stringify(S.car.grp.clubs.find(G=>G.n===${JSON.stringify(p.n)}).lr)`));
    if (!lr || lr.gf !== p.res.gf || lr.ga !== p.res.ga || lr.opp !== p.opp.n) b.fail("última rodada", "o placar que você jogou não entrou na rodada: " + JSON.stringify([lr, p])); });
  if (!toEnd(b)) { b.fail("ano 3", "não chegou no fim do ano"); return b; }
  if (!/Copa (Nacional|Brasileira de Clubes): /.test(b.html()) || !b.has("grpCoach")) b.fail("fim do ano 3", "sem a linha da copa ou sem o botão de treinar outro clube");
  // --- troca o clube treinado para o clube de fora ---
  const ids0 = JSON.parse(b.ev("JSON.stringify(squad(S).map(p=>p.id))")), cash0 = car(b, "cash"), gc = car(b, "grp.clubs[0].cash"), pais0 = car(b, "pais") || "BR";
  b.tap("grpCoach", d => d.i === "0");
  if (car(b, "me") !== n2 || !b.ev("isOwner(S.car)") || car(b, "pais") === pais0 || b.ev("grpN(S.car)") !== 2) { b.fail("troca", "não passou a treinar o clube de fora: " + car(b, "me") + " " + car(b, "pais")); return b; }
  if (Math.abs(car(b, "cash") - gc) > 1e-9 || !b.ev(`S.car.grp.clubs.some(G=>G.n===${JSON.stringify(me0)}&&Math.abs(G.cash-(${cash0}))<1e-9&&G.k===${JSON.stringify(pais0)})`)) b.fail("troca", "os caixas dos dois clubes não acompanharam a troca");
  if (b.ev("squad(S).length") < 16 || b.ev(`squad(S).some(p=>${JSON.stringify(ids0)}.includes(p.id))`)) b.fail("troca", "o elenco não é o do clube novo");
  if (!/Você agora treina/.test(b.html()) || !/precisa de técnico/.test(b.html()) || !b.has("grpHire")) b.fail("troca", "faltam os avisos ou a escolha de técnico do clube antigo");
  if (b.has("ownSell") || b.has("ownDraw") || b.has("cJoin")) b.fail("troca", "sobraram botões do clube antigo");
  b.tap("grpHire", d => d.v === "2");
  L.step(b); if (!toHub()) { b.fail("ano 4", "não chegou na central no clube novo: " + b.scr() + " " + L.acts(b).join(" ")); return b; }
  if (car(b, "me") !== n2 || !b.ev(`S.car.grp.clubs.every(G=>G.mgr)`) || !b.ev(`S.car.grp.clubs.find(G=>G.n===${JSON.stringify(me0)})`)) b.fail("ano 4", "o clube antigo não seguiu no grupo com técnico");
  if (!b.ev(`(()=>{const c=clubFind(S.car,${JSON.stringify(me0)});return sqOk(c.sq)&&c.sq.slots.some(p=>${JSON.stringify(ids0)}.includes(p.id))})()`)) b.fail("ano 4", "o clube antigo perdeu o elenco que tinha com você");
  b.tap("htab", d => d.v === "grp"); L.tourScreen(b, {}); b.tap("htab", d => d.v === "jogo");
  if (L.play(b, 3, {}) < 3) { b.fail("ano 4", "não conseguiu jogar no clube novo"); return b; }
  if (!reopen("grupo-3b-reaberto-2")) { b.fail("save", "botão Continuar não apareceu"); return b; }
  if (car(b, "me") !== n2 || b.ev("grpN(S.car)") !== 2) b.fail("save", "a troca de clube não voltou do save");
  b.ev("S.car.goal=16;S.car.cash=50");
  if (!toEnd(b)) { b.fail("ano 4", "não chegou no fim do ano"); return b; }
  // --- volta para o clube antigo: os jogadores de antes têm que estar lá ---
  const bk = b.ev(`S.car.grp.clubs.findIndex(G=>G.n===${JSON.stringify(me0)})`);
  if (bk < 0) { b.fail("volta", "o clube antigo saiu do grupo: " + b.ev("JSON.stringify(S.car.end.grp.clubs)")); return b; }
  b.click({ act: "grpCoach", i: String(bk) });
  if (car(b, "me") !== me0 || (car(b, "pais") || "BR") !== pais0) { b.fail("volta", "não voltou para o clube antigo"); return b; }
  const kept = b.ev(`squad(S).filter(p=>${JSON.stringify(ids0)}.includes(p.id)).length`);
  if (kept < 8) b.fail("volta", "só " + kept + " jogadores de antes estavam no clube");
  b.btns().filter(x => x.ds.act === "grpHire" && x.ds.v === "1").forEach(x => { if (b.has("grpHire", d => d.i === x.ds.i)) b.click(x.ds); });
  L.step(b); if (!toHub()) { b.fail("ano 5", "não chegou na central de volta ao clube antigo"); return b; }
  if (L.play(b, 2, {}) < 2) { b.fail("ano 5", "não conseguiu jogar de volta no clube antigo"); return b; }
  b.ev("S.car.goal=16;S.car.cash=50");
  if (!toEnd(b)) { b.fail("ano 5", "não chegou no fim do ano"); return b; }
  // --- técnico empregado que assume um clube seu ---
  if (!b.tap("ownSell")) { b.fail("empregado", "sem botão de vender o clube treinado"); return b; }
  const gn = b.ev("grpN(S.car)"), tgt = car(b, "grp.clubs[0].n");
  if (b.ev("isOwner(S.car)") || !b.has("grpCoach")) { b.fail("empregado", "depois de vender, devia poder assumir um clube do grupo"); return b; }
  b.tap("grpCoach", d => d.i === "0");
  if (car(b, "me") !== tgt || !b.ev("isOwner(S.car)") || b.ev("grpN(S.car)") !== gn - 1 || b.ev(`grpHas(S.car,${JSON.stringify(me0)})`)) b.fail("empregado", "assumir o clube do grupo como empregado deu errado");
  L.step(b); if (!toHub()) { b.fail("ano 6", "não chegou na central"); return b; }
  const n = L.play(b, 3, {});
  if (n < 3) b.fail("depois de tudo", "não conseguiu seguir jogando: jogou " + n + ", tela " + b.scr() + ", botões " + L.acts(b).join(" "));
  b.note = `copa dos clubes do grupo, semifinal jogada por você (${res.res.gf} x ${res.res.ga}), ${played.length} jogo(s) de última rodada, 3 promessas movidas, troca para ${n2}, volta com ${kept} jogadores de antes e troca como empregado; save com ${Math.round(JSON.stringify(b.B.store).length / 1024)} KB`;
  return b;
};
