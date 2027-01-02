/* Países (sketch 40): começa a carreira em cada país, joga temporadas inteiras na Europa com a Copa
   Continental Europeia, muda de país por convite (ida e volta), reabre o save lá fora e confere
   nomes, nacionalidades, mercado do exterior, virada de ano dos outros países e Mundial. */
const L = require("../lib");
const toEnd = b => { let g = 0; while (b.scr() !== "cfim" && g++ < 240 && !b.errors.length && !b.ended) L.play(b, 1, {}); return b.scr() === "cfim"; };
const start = (Bot, name, pais, div) => {
  const b = new Bot(name); b.check("no início"); b.tap("mode", d => d.v === "carr");
  if (!b.tap("cPais", d => d.v === pais)) b.fail("nova carreira", "sem botão do país " + pais);
  if (!b.tap("cDiv", d => d.v === String(div))) b.fail("nova carreira", `sem a divisão ${div} em ${pais}`);
  b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta"); b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  return L.draft(b) ? b : (b.fail("sorteio", "não montou o time em " + pais), b);
};
module.exports = Bot => {
  const all = new Bot("europa"); const merge = b => { all.errors.push(...b.errors); all.clicks += b.clicks; b.seen.forEach(s => all.seen.add(s)); };
  // 1. todo país abre, joga e desenha as telas; nomes não se repetem entre países
  for (const [k, nd] of [["AR", 4], ["EN", 4], ["ES", 4], ["IT", 4], ["DE", 4], ["FR", 4], ["PT", 4], ["NL", 4], ["TR", 4], ["US", 4], ["MX", 4], ["KS", 4], ["QA", 4], ["MA", 4]]) {
    const b = start(Bot, "pais-" + k, k, nd - 1);
    if (!b.errors.length) {
      if (b.ev("S.car.pais") !== k || b.ev("DIVT.length") !== nd || b.ev("LD") !== nd - 1) b.fail("país " + k, "pirâmide errada");
      L.play(b, 3, { tourAll: true });
      const names = b.ev(`JSON.stringify(S.car.world.flat().map(c=>c.n).concat(Object.values(getExt(S.car)).flatMap(e=>e.w.flat().map(c=>c.n)),SAC.flatMap(x=>x[2].map(c=>c[0]))))`);
      const arr = JSON.parse(names); if (new Set(arr).size !== arr.length) b.fail("nomes", "clube com nome repetido entre países");
      if (b.ev("squad(S).some(p=>p.nat==null)")) b.fail("nacionalidade", "jogador do seu elenco sem país em " + k);
      if (b.ev(`Object.keys(S.car.ext).length`) !== b.ev("CTO.length-1") || b.ev("!!S.car.ext[S.car.pais]")) b.fail("mundo", "lista de outros países errada");
      if (b.ev("contField(S.car).length") < 15) b.fail("continental", "Copa Continental com menos de 15 clubes em " + k);
      if (b.ev("mundField(S.car).length") < 3) b.fail("mundial", "Mundial sem rivais em " + k);
      b.tap("htab", d => d.v === "tab"); if (!/Outros países/.test(b.html())) b.fail("aba Tabela", "painel dos outros países não apareceu");
      b.tap("htab", d => d.v === "merc"); b.tap("mTab", d => d.v === "buy");
      if (!b.ev(`mkList(S,"sa").length>100`)) b.fail("mercado", "lista do exterior vazia em " + k);
      b.tap("htab", d => d.v === "jogo");
    }
    merge(b);
  }
  // 2. Itália, 2ª divisão: temporada inteira, virada de ano, e no ano seguinte a Copa Continental Europeia
  const it = start(Bot, "italia", "IT", 1);
  if (!it.errors.length) {
    it.ev("S.car.goal=16"); L.play(it, 2, {});
    if (it.ev("S.season.ko.nac.br.length") !== 64) it.fail("copa nacional", "chave não tem 64 clubes");
    if (!toEnd(it)) it.fail("Itália ano 1", "não chegou no fim do ano");
    else {
      if (!it.ev("Object.entries(S.car.ext).every(([k0,e])=>e.champ&&e.w.every((L,d)=>L.length===lnSz(k0,d)))")) it.fail("virada de ano", "pirâmide de outro país ficou torta");
      if (!it.ev("Object.values(S.car.ext).every(e=>e.w[0].every(c=>sqOk(c.sq))&&e.w.slice(1).every(L=>L.every(c=>!c.sq)))")) it.fail("virada de ano", "elencos de fora fora do combinado (só 1ª divisão guarda elenco)");
      if (!(it.ev("(S.car.wnews||[]).length") > 0)) it.fail("virada de ano", "nenhuma transferência entre clubes de fora");
      it.ev("S.car.contNext=true"); L.step(it); L.play(it, 1, {});
      const K = it.ev("JSON.stringify(S.season.ko.cont?S.season.ko.cont.grp.teams.map(e=>e.n):null)");
      if (K === "null") it.fail("continental", "não entrou na Copa Continental Europeia");
      else if (!it.ev("S.season.ko.cont.grp.teams.slice(1).concat(S.season.ko.cont.og.flat()).every(e=>{const c=extFind(S.car,e.n);return c&&CT[c.k].co==='EU'})")) it.fail("continental", "adversário que não é clube europeu");
      if (it.ev("KN.cont[0]") !== "Copa Velho Mundo") it.fail("continental", "nome da copa errado");
      if (!it.ev("mundField(S.car).length===3&&mundField(S.car).every(e=>!!saFind(S.car,e.n))")) it.fail("mundial", "adversários do Mundial não montam");
      it.ev("S.car.goal=16"); if (!toEnd(it)) it.fail("Itália ano 2", "não chegou no fim do ano: " + it.scr() + " " + it.ev("JSON.stringify([S.season.step,S.season.cal.length,S.season.cal[S.season.step]])") + " " + JSON.stringify(it.errors.slice(0,2)));
    }
  }
  merge(it);
  // 3. Brasil -> Inglaterra por convite -> reabre o save -> volta ao Brasil por convite
  const b = start(Bot, "convite", "BR", 2);
  if (!b.errors.length) {
    b.ev("S.car.goal=16"); if (!toEnd(b)) b.fail("Brasil", "não chegou no fim do ano");
    const brClub = b.ev("S.car.world[0][3].n");
    b.ev(`(()=>{const car=S.car,W=getExt(car).EN.w,c=W[2][5];car.end.fired=false;car.end.offers=[{n:c.n,d:2,rank:6,goal:8,x:"EN"}]})()`); b.check("com convite da Inglaterra");
    if (!/Inglaterra, Liga das Vilas/.test(b.html())) b.fail("convite", "o convite não mostra país e divisão");
    b.tap("cJoin"); if (b.scr() !== "draft") b.fail("convite", "aceitar não levou ao sorteio");
    if (b.ev("S.car.pais") !== "EN" || b.ev("DIVN[2]") !== "Liga das Vilas" || !b.ev("!!S.car.ext.BR&&!S.car.ext.EN") || !b.ev(`!!extFind(S.car,${JSON.stringify(brClub)})`)) b.fail("mudança de país", "o mundo não trocou direito");
    L.play(b, 3, { tourAll: true });
    if (b.ev("squad(S).some(p=>p.nat==null)")) b.fail("nacionalidade", "elenco na Inglaterra com jogador sem país");
    // reabre o save lá fora
    b.ev("save()"); const r = new Bot("convite-reabre"); Object.assign(r.B.store, b.B.store); r.errors.push(...b.errors); r.clicks = b.clicks; b.seen.forEach(s => r.seen.add(s));
    r.check("ao reabrir"); if (!r.tap("resumeSave", d => d.v === "carr")) r.fail("save", "sem botão Continuar");
    if (r.ev("S.car.pais") !== "EN" || r.ev("LD") !== 3 || r.ev("DIVN[0]") !== "Liga dos Lordes") r.fail("save", "reabriu sem o país certo");
    r.ev("S.car.goal=16"); if (!toEnd(r)) r.fail("Inglaterra", "não chegou no fim do ano");
    else {
      if (!/Inglaterra/.test(r.ev("JSON.stringify(S.car.hist[S.car.hist.length-1])").replace('"k":"EN"', "Inglaterra"))) r.fail("histórico", "o ano na Inglaterra não ficou marcado");
      r.ev(`(()=>{const car=S.car,c=getExt(car).BR.w[1][4];car.end.fired=false;car.end.offers=[{n:c.n,d:1,rank:5,goal:7,x:"BR"}]})()`); r.check("com convite do Brasil");
      r.tap("cJoin");
      if (r.ev("S.car.pais") !== "BR" || r.ev("DIVN[0]") !== "Série A" || r.ev("LD") !== 3 || !r.ev("!!S.car.ext.EN&&!S.car.ext.BR")) r.fail("volta ao Brasil", "o mundo não voltou direito");
      const n = L.play(r, 4, { tourAll: true }); if (n < 4) r.fail("volta ao Brasil", "não conseguiu seguir jogando");
    }
    merge(r);
  } else merge(b);
  all.note = `14 países abertos, 2 anos na Itália com Continental Europeia, ida e volta Brasil-Inglaterra com save reaberto`;
  return all;
};
