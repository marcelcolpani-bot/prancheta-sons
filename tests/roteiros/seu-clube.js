/* Lote 5: Seu Clube online. Funda o clube no Campeonato online e confere: tela Seu Clube com os dois bolsos e o ciclo de 28 dias,
   patrocínio diário (acumula até 3), presente do dia, evento do mês, Copa do Elenco (máx. 3 jogos por jogador, nada passa pro clube),
   amistoso (3 por dia, nada passa pro clube), ranking jogando com o Seu Clube (teto da faixa), série de 10 e prêmio do mês,
   "Patrocínio da temporada" no lugar de "Passe da temporada", e o Campeonato começando temporada no início do ciclo. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("seu-clube");
  if (!b.tap("olcNew")) { b.fail("início", "sem botão do Campeonato online"); return b; }
  b.ev(`(()=>{const z=olZ();z.n="Unidos do Teste FC";z.a="o Leão";z.e="Estádio do Teste";z.c=["#C8382B","#F2EFE4"]})()`);
  b.tap("olSet", d => d.k === "f" && d.v === "3"); b.tap("olGo"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  b.ev("save()");
  const cash0 = b.ev("S.car.cash");
  b.ev("go('home')"); b.ev("S=null;M=null;render()");
  if (!/Seu Clube/.test(b.html())) b.fail("início", "sem o atalho do Seu Clube no bloco online");
  b.ev("go('seuclube')");
  const h = b.html();
  if (!/Unidos do Teste FC/.test(h) || !/Dinheiro do clube/.test(h) || !/Moedas da loja/.test(h)) b.fail("tela", "Seu Clube sem nome ou sem os dois bolsos");
  if (!/dia \d+ de 28/.test(h)) b.fail("relógio", "sem o ciclo de 28 dias");
  /* um prêmio diário só no online (sketch 208): o Seu Clube aponta pro Prêmio do dia e o patrocínio do contrato */
  if (!/Prêmio do dia fica no Início/.test(b.ev("V.seuclube()"))) b.fail("diário", "Seu Clube ainda com patrocinador/presente próprios");
  const c0 = b.ev("loadSave('ol').S.car.cash"), m0 = b.ev("ljLoad().mo"); b.ev("clubAct('scSpon')"); b.ev("clubAct('scGift')");
  if (b.ev("loadSave('ol').S.car.cash") !== c0 || b.ev("ljLoad().mo") !== m0) b.fail("diário", "bônus diário duplicado ainda paga");
  const sp = 0, mo1 = m0, mo0 = m0;
  /* Copa do Elenco: joga até acabar; nenhum jogador passa de 3 jogos; o clube não muda */
  const sq0 = b.ev("JSON.stringify(squad(loadSave('ol').S).map(p=>[p.id,p.sta,p.unav||0,(p.ms||{}).g||0]))");
  const rest = b.ev("(()=>{const L=squad(loadSave('ol').S).slice().sort((a,b)=>b.ovr-a.ovr).slice(0,2).map(p=>p.id);L.forEach(id=>M206.ceRest(id));return L})()");
  if (!/data-act="ceRest"/.test(b.ev("V.seuclube()"))) b.fail("Copa do Elenco", "sem os chips de escalação");
  for (let i = 0; i < 6 && b.has("scCe"); i++) b.tap("scCe");
  const usedRest = b.ev(`(()=>{const {ce}=M206.ceSt();return ${JSON.stringify(rest)}.map(id=>ce.u[id]||0)})()`);
  if (usedRest.some(x => x > 0)) b.fail("Copa do Elenco", "jogador de descanso entrou em campo: " + JSON.stringify(usedRest));
  const ce = b.ev("(()=>{const {ce}=M206.ceSt();return {g:ce.g.length,max:Math.max(0,...Object.values(ce.u)),done:ce.done}})()");
  if (!ce.g) b.fail("Copa do Elenco", "nenhum jogo jogado");
  if (ce.max > 3) b.fail("Copa do Elenco", "jogador entrou em " + ce.max + " jogos");
  /* amistoso: 3 por dia */
  for (let i = 0; i < 4; i++) b.tap("scAm", d => d.v === "igual");
  const am = b.ev("M206.xLoad().am"); if (!am || am.n !== 3) b.fail("amistoso", "limite diário errado: " + JSON.stringify(am));
  const sq1 = b.ev("JSON.stringify(squad(loadSave('ol').S).map(p=>[p.id,p.sta,p.unav||0,(p.ms||{}).g||0]))");
  if (sq0 !== sq1) b.fail("separação", "Copa do Elenco ou amistoso mexeu no elenco do Seu Clube");
  /* evento do mês recebeu os jogos da Copa do Elenco */
  const ev = b.ev("M206.xLoad().ev"); if (!ev || ev.cyc !== b.ev("M206.cyc().n")) b.fail("evento", "evento do mês não contou nada");
  /* ranking com o Seu Clube, com teto da faixa */
  const rk = b.ev(`(()=>{const o=rkLoad();o.f=0;rkSave(o);const t=rkMe(o);if(!t||t.err)return null;const xi=t.o.s.map(i=>t.o.p[i][5]);return {n:t.o.n,avg:xi.reduce((a,x)=>a+x,0)/xi.length,max:Math.max(...t.o.p.map(q=>q[5])),cap:RKCAP[0]}})()`);
  if (!rk || rk.n !== "Unidos do Teste FC") b.fail("ranking", "ranking não usa o Seu Clube: " + JSON.stringify(rk));
  else if (rk.avg > rk.cap[0] + 0.5 || rk.max > rk.cap[1]) b.fail("ranking", "teto da faixa não aplicado: " + JSON.stringify(rk));
  /* teto de verdade: infla o Seu Clube (+20 em tudo) e mede a força no motor */
  const inf = b.ev(`(()=>{const d=loadSave('ol');squad(d.S).forEach(p=>{Object.keys(p.a).forEach(k=>{p.a[k]=Math.min(99,p.a[k]+20)});p.ovr=Math.round(ovrAt(p,p.pos[0]))});const str=svStr(d);mem.ol=str;SAVEIO.set(SKM('ol'),str);
    const o=rkLoad();o.f=0;rkSave(o);const t=rkMe(o).o,X=sOfTeam(t),L=X.slots.filter(z=>z.p);return {motor:L.reduce((a,z)=>a+ovrAt(z.p,z.pos),0)/L.length,max:Math.max(...squad(X).map(p=>ovrAt(p,p.pos[0]))),cap:RKCAP[0]}})()`);
  b.note2 = "teto com clube inflado: motor " + inf.motor.toFixed(1) + " (teto " + inf.cap[0] + "), maior " + inf.max.toFixed(1);
  if (inf.motor > inf.cap[0] + 1.5) b.fail("ranking", "teto não vale no motor: " + JSON.stringify(inf));
  if (inf.max > inf.cap[1] + 1.5) b.fail("ranking", "teto individual não vale no motor: " + JSON.stringify(inf));
  /* liga com amigos joga com o Seu Clube; mercado entre amigos desligado */
  const lg = b.ev(`(()=>{const D=olLoad();if(!D.club){const g=M206.olGet();const t=teamOf(JSON.parse(JSON.stringify(g.S)),{n:'x'});D.club=olNewClub('Clube Velho',t)}if(!D.liga)D.liga=olNewLiga('Liga Teste',D.club);olSave();const ok=M206.ligaSync();return {ok,n:olLoad().club.team.n,ids:olLoad().club.team.p.length,sq:squad(M206.olGet().S).length}})()`);
  if (!lg.ok || lg.n !== "Unidos do Teste FC" || lg.ids !== lg.sq) b.fail("liga", "liga não joga com o Seu Clube: " + JSON.stringify(lg));
  b.ev("go('liga')"); b.ev("olAct('olSell','x',null)"); if (!/mercado entre amigos entra/.test(b.ev("ol.msg"))) b.fail("liga", "mercado entre amigos não ficou desligado");
  /* prêmio do mês das divisões: ciclo anterior com melhor faixa Prata III */
  const pz = b.ev(`(()=>{const o=rkLoad();o.cyc=M206.cyc().n-1;o.cb=3;rkSave(o);const m0=ljLoad().mo;S=null;return m0})()`);
  /* rodar um jogo de ranking dispara o fechamento do ciclo */
  b.ev("go('rank')"); b.tap("rkGo"); b.tap("rkAI");
  for (let i = 0; i < 200 && b.scr() !== "rank"; i++) { if (b.has("dlEnd")) { b.tap("dlEnd"); continue } if (!L.step(b)) b.flush(); }
  const mo2 = b.ev("ljLoad().mo");
  if (!(mo2 - pz >= 125)) b.fail("divisões", "prêmio do mês não veio (esperado 125 pela Prata III): +" + (mo2 - pz));
  if (b.ev("rkLoad().ser&&rkLoad().ser.n") !== 1) b.fail("divisões", "série de 10 não contou o jogo");
  /* Patrocínio da temporada */
  b.ev("go('loja')"); const lj = b.html();
  if (/Passe da temporada/.test(lj)) b.fail("patrocínio da temporada", "ainda aparece Passe da temporada");
  /* Campeonato online: temporada nova começa no início do ciclo */
  const nx = b.ev("(()=>{const t=Date.now(),e=olMonth(t),c=M206.cyc(t);return {ok:Math.abs(e-(c.end-12*36e5+OLHR*36e5))<1,dias:(e-t)/864e5}})()");
  if (!nx.ok || nx.dias > 28.5 || nx.dias < 0) b.fail("relógio", "Campeonato não começa no ciclo: " + JSON.stringify(nx));
  b.note = `patrocínio +${sp}, presente +${mo1 - mo0}, Copa do Elenco ${ce.g} jogo(s) (máx ${ce.max} por jogador), ranking com o Seu Clube média ${rk && rk.avg.toFixed(1)} (teto ${rk && rk.cap[0]}), prêmio do mês +${mo2 - pz}; ${b.note2}`;
  return b;
};
