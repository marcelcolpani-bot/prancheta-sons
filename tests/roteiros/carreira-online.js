/* sketch 86: carreira online. Começa na 4ª, joga sozinho às 20h, rodadas atrasadas rodam ao abrir, save separado, vitrine com limite. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("carreira-online");
  b.ev("globalThis.SH0=OL246.C0+(2*28+7)*864e5+13*36e5-Date.now();OLSHIFT=SH0"); // sempre dia 8 do mês, 10h da manhã: o teste não depende do dia nem da hora em que roda
  if (!b.tap("olcNew")) { b.fail("início", "sem botão Começar carreira online"); return b; }
  if (b.ev("setup.cdiv") !== 3) b.fail("divisão", "não começou na 4ª");
  if (/data-act="cClub"/.test(b.html())) b.fail("fundar", "ainda mostra clubes pra escolher");
  b.tap("olGo"); if (b.scr() !== "olnew" || !/nome/.test(b.ev("setup.olMsg"))) b.fail("fundar", "aceitou clube sem nome");
  b.ev(`(()=>{const z=olZ();z.n="Unidos do Teste FC";z.a="o Leão do Teste";z.e="Estádio do Teste";z.c=["#C8382B","#F2EFE4"]})()`);
  b.tap("olSet", d => d.k === "f" && d.v === "3"); b.tap("olGo");
  if (b.scr() !== "setup") b.fail("fundar", "não seguiu pra formação: " + b.ev("setup.olMsg"));
  b.tap("startDraft");
  if (!L.draft(b)) return b;
  if (b.ev("S.car.me") !== "Unidos do Teste FC") b.fail("fundar", "clube não tem o nome escolhido: " + b.ev("S.car.me"));
  if (!b.ev("isOwner(S.car)")) b.fail("fundar", "fundador não é dono");
  if (b.ev("S.car.estN") !== "Estádio do Teste") b.fail("fundar", "estádio sem nome");
  if (b.ev("S.car.cz&&S.car.cz.f") !== 3) b.fail("fundar", "escudo não ficou");
  const rs = b.ev("JSON.stringify([...new Set(S.car.world[3].map(c=>c.r))])");
  if (rs !== "[68]") b.fail("igualdade", "clubes da 4ª com forças diferentes: " + rs);
  if (b.ev("S.car.turbo")) b.fail("igualdade", "começo turbinado no online");
  if (!b.ev("S.car.ol")) b.fail("online", "carreira sem marca online");
  if (b.ev("slotOf(S)") !== "ol") b.fail("save", "não usa o slot online");
  for (let i = 0; i < 6 && b.scr() !== "hub"; i++) { const x = b.btns()[0]; if (!x) break; b.click(x.ds); }
  b.tap("spon"); // o patrocínio é escolhido antes de ver o cartão do jogo
  if (b.has("prep")) b.fail("hub", "botão de jogar continua na carreira online");
  // sketch 209: liga de 14 clubes, 26 rodadas sem copas (cabe no ciclo de 28 dias), plano pré-programado, trava, agenda e prêmios
  // sketch 247: 26 rodadas da liga + copas do online (Supercopa, Taça das Divisões, Copa do País com ida e volta) = 39 jogos no calendário
  if (b.ev("S.season.cal.filter(e=>e.type==='liga').length") !== 26 || b.ev("S.season.cal.filter(e=>e.o247).length") !== 13) b.fail("formato", "não é liga de 26 rodadas + 13 jogos de copa: " + b.ev("S.season.cal.length"));
  if (!/Quando você não está/.test(b.html())) b.fail("ordens", "sem a linha do plano na central");
  b.ev("OL244X.ord=true;OL244X.hr=true;render()"); // sketch 244: o plano e a troca de horário ficam numa linha que abre
  b.tap("olOrd"); if (b.scr() !== "olord") b.fail("ordens", "tela não abriu"); b.tap("olOrdSave"); if (b.scr() !== "hub") b.fail("ordens", "não voltou ao salvar");
  b.ev(`(()=>{const o=ordOf(S.car);o.rules=[{q:"perd",min:60,p:"pressao"},{q:"",min:60,p:"equil"},{q:"",min:60,p:"equil"}];o.sn=2;o.sm=65;o.yel=0})()`);
  const rr = b.ev(`(()=>{const k=JSON.stringify(S.ins);const T=S.season,ev=seasonEvent(T,S),O=evTeam(S,T,ev);oppReset(O);const m=startMatch(S,O);S.ins=Object.assign({},S.ins,planIns("retranca"));m.min=61;m.gf=0;m.ga=1;ordRun(S,m);const p=planOf(S.ins,S,true);m.min=66;ordRun(S,m);const r={p,subs:m.subs,log:m.log.slice(0,3).map(x=>x.t).join(" | ")};S.ins=JSON.parse(k);return JSON.stringify(r)})()`);
  const RR = JSON.parse(rr);
  if (RR.p !== "pressao") b.fail("ordens", "regra de placar não mudou o plano: " + rr);
  if (RR.subs !== 2) b.fail("ordens", "trocas por cansaço não aconteceram: " + rr);
  b.ev("render()");
  if (!b.ev("lsGet(OLAGK,null)&&lsGet(OLAGK,null).me===S.car.me")) b.fail("agenda", "agenda não gravada");
  b.ev("S.car.ol.next=olNow()+5*6e4"); b.tap("olOrd"); b.ev(`clubAct("olOrdSave","",{dataset:{}})`); if (!/travada/.test(b.ev("fmsg"))) b.fail("trava", "ordens salvaram com a rodada a 5 minutos"); b.tap("go", d => d.to === "hub");
  b.ev("S.car.ol.next=olSlot(olNow())");
  // horário combinado: 3 opções, cada um marca 2, o que bater fecha
  b.ev("render()"); if (!/Horário combinado|<b>Horário:<\/b>|<b>Jogo /.test(b.html())) b.fail("horário", "sem card de horário"); // sketch 244: horário vira uma linha no cartão do online
  if (b.ev("olSch(S).opts.length") !== 3 || b.ev("olSch(S).op.length") !== 2) b.fail("horário", "não são 3 opções com 2 do rival");
  const ops = JSON.parse(b.ev("JSON.stringify(olSch(S).opts)"));
  b.tap("olHr", d => +d.v === ops[0]); if (b.ev("olSch(S).ok")) b.fail("horário", "fechou com 1 marcado");
  b.tap("olHr", d => +d.v === ops[2]);
  if (!b.ev("olSch(S).ok")) b.fail("horário", "não fechou com 2 marcados: " + b.ev("fmsg"));
  else { const fx = b.ev("olSch(S).fx"); if (!b.ev(`olSch(S).me.includes(${fx})&&olSch(S).op.includes(${fx})`)) b.fail("horário", "horário fechado não bate com os dois");
    if (b.ev("new Date(S.car.ol.next).getUTCHours()") !== (fx + 3) % 24 && b.ev(`atHour(S.car.ol.next,${fx})>olNow()`)) b.fail("horário", "rodada não foi pro horário fechado");
    b.ev(`ljAdd(100,"teste")`); const m1 = b.ev("ljLoad().mo"), alt = b.ev("olSch(S).opts.find(h=>h!==olSch(S).fx)");
    b.tap("olHrChg", d => +d.v === alt); const ok = b.ev("olSch(S).fx") === alt, paid = m1 - b.ev("ljLoad().mo");
    if (ok && paid !== 20) b.fail("horário", "troca aceita sem cobrar 20"); if (!ok && paid !== 0) b.fail("horário", "troca recusada cobrou"); }
  b.ev("S.car.ol.next=olSlot(olNow())");
  const mo0 = b.ev("ljLoad().mo");
  const s0 = b.ev("S.season.step");
  b.ev("OLSHIFT=SH0+5*864e5"); b.ev("render()");
  const s1 = b.ev("S.season.step"), jg = b.ev("S.season.cal.filter(e=>e.my&&!e.antes).length"); // só os jogos seus (copa em que você já caiu passa sem jogo)
  if (s1 - s0 < 4) b.fail("rodadas", `rodaram ${s1 - s0} de 5 dias`);
  if (!/Desde a última visita/.test(b.html())) b.fail("resumo", "sem o resumo das rodadas");
  if (b.ev("ljLoad().mo") - mo0 < 5 * jg) b.fail("prêmios", "moedas por rodada não entraram: " + (b.ev("ljLoad().mo") - mo0));
  b.ev(`ljAdd(1000,"teste")`); b.ev("htab='merc';render()"); b.tap("vitOpen"); // sketch 244: a vitrine mora no Mercado
  if (b.scr() !== "vit") b.fail("vitrine", "não abriu");
  const n0 = b.ev("squad(S).length+(S.res||[]).length+S.bench.filter(Boolean).length");
  b.tap("vitBuy");
  if (b.ev("vitSt().n") !== 1) b.fail("vitrine", "não comprou");
  b.ev("S.car.vit.taken=0;render()"); b.tap("vitBuy"); if (b.ev("vitSt().n") !== 1) b.fail("vitrine", "passou do limite de 1 por semana");
  if (b.ev("S.car.vit.P.some(p=>p.ovr>vitTeto(S)+1)")) b.fail("vitrine", "jogador acima do teto: " + b.ev("JSON.stringify([S.car.vit.P.map(p=>p.ovr),vitTeto(S)])"));
  b.ev("OLSHIFT=SH0+60*864e5"); b.tap("go", d => d.to === "hub");
  const yr = b.ev("S.car.year"), sc = b.scr(); if (!b.ev("S.car.ol.end")) b.fail("fim", "temporada não acabou em 60 dias"); if (!/Fim de temporada|fim de temporada|Temporada encerrada|cfim/i.test(b.html())) b.note2 = 1;
  b.note = `rodou ${s1 - s0} rodadas em 5 dias, vitrine ok, depois de 60 dias: ano ${yr}, tela ${sc}`;
  if (!["cfim", "hub"].includes(sc)) b.fail("fim", "tela inesperada " + sc);
  // passa pelo fim de ano até voltar ao hub do ano 2
  for (let i = 0; i < 80 && !(b.scr() === "hub" && b.ev("S.car.year") >= 2 && b.ev("seasonEvent(S.season,S)")); i++) { if (b.scr() === "draft") { L.draft(b); continue; } if (!L.step(b)) break; }
  if (b.ev("S.car.year") < 2) b.fail("ano 2", "não passou do fim de ano, tela " + b.scr());
  const nx = b.ev("S.car.ol.next"), now = b.ev("olNow()");
  if (b.ev("S.car.year") >= 2 && nx <= now) b.fail("ano 2", "a próxima rodada não esperou");
  b.check("fim");
  return b;
};
