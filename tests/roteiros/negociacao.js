/* sketch 98: negociação no mercado da Carreira (clube e jogador, 2 ofertas cada, olheiro, rival),
   nota por jogo, prêmios da liga e Bola de Ouro no fim do ano. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("negociacao");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta"); b.tap("cDif", d => d.v === "0");
  b.tap("go", d => d.to === "setup"); b.tap("plan", d => d.v === "pressao"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  L.step(b);
  if (b.scr() !== "hub") { b.fail("hub", "não chegou no hub: " + b.scr()); return b; }
  b.ev("S.car.cash=Math.max(S.car.cash,60);if(S.car.bd)S.car.bd.verba=null;/* caixa injetado pelo teste: sem verba da diretoria */if(squad(S).length>=SQN){const p=squad(S).slice(-1)[0];S.bench=S.bench.filter(x=>x!==p)}");
  /* abre um jogador da liga e negocia */
  const id = b.ev(`(()=>{const L=mkList(S,"liga").filter(x=>x.price<20&&x.p.no!==S.car.year);return L.length?L[0].p.id:null})()`);
  if (id == null) { b.fail("mercado", "sem jogador na liga pra negociar"); return b; }
  b.ev(`htab="merc";mk.src="liga";mk.sel=${id};render()`);
  if (!b.has("mBuy")) { b.fail("botão", "sem botão Negociar"); return b; }
  if (!b.has("mFast")) b.fail("botão", "sem Negociação rápida");
  b.tap("mBuy");
  let h = b.html();
  if (!/Negociação:/.test(h)) { b.fail("tela", "a negociação não abriu"); return b; }
  if (!/Olheiro:/.test(h)) b.fail("olheiro", "sem faixa do olheiro na mesa do clube");
  if (!/Oferta 1 de 2/.test(h)) b.fail("ofertas", "sem contador de ofertas");
  /* força: sem rival, oferta acima do pedido passa pra mesa do jogador */
  b.ev("NG.disputa=false");
  b.ev("S.car.cash=Math.max(S.car.cash,NG.ask*1.3);ngOfertaClube(S,ngR1(NG.ask*1.2));save();render()");
  if (b.ev("NG.stage") !== "jog") b.fail("clube", "oferta acima do pedido não foi aceita: " + b.ev("NG.msg"));
  h = b.html();
  if (!/Papel no seu time/.test(h) || !/hance de ele aceitar/.test(h)) b.fail("jogador", "mesa do jogador sem papel ou chance");
  const c1 = b.ev("ngChance(S).c"); b.tap("ngRole", d => d.v === "comp"); const c2 = b.ev("ngChance(S).c");
  if (!(c2 < c1)) b.fail("papel", "composição de elenco não baixou a chance");
  b.tap("ngRole", d => d.v === "tit"); b.ev("NG.sal=1.3;render()");
  const cash0 = b.ev("S.car.cash"), deal = b.ev("NG.deal"), n0 = b.ev("squad(S).length");
  b.ev("Math._r=Math.random;Math.random=()=>0.001"); b.tap("ngJ"); b.ev("Math.random=Math._r");
  if (!b.ev("NG&&NG.ok")) b.fail("assinatura", "não fechou com chance forçada: " + b.ev("NG&&NG.msg"));
  else {
    if (b.ev("squad(S).length") !== n0 + 1) b.fail("elenco", "jogador não entrou no elenco");
    const pago = +(cash0 - b.ev("S.car.cash")).toFixed(2);
    if (Math.abs(pago - deal) > 0.06) b.fail("preço", `pagou ${pago}, combinado ${deal}`);
    if (!b.ev(`(squad(S).find(p=>p.id===${id})||{}).prom`)) b.fail("promessa", "promessa de titular não registrada");
  }
  b.tap("ngX");
  /* rival e recusa: 2 ofertas baixas encerram e marcam recusa */
  const id2 = b.ev(`(()=>{const L=mkList(S,"liga").filter(x=>x.p.no!==S.car.year&&x.price<20&&x.price>=1);return L.length?L[1]?L[1].p.id:L[0].p.id:null})()`);
  if (id2 != null) {
    const e2=b.ev(`(()=>{mk.sel=${id2};const e=ngStart(S,"liga",${id2});if(NG)NG.disputa=true;render();return e})()`);if(e2)b.fail("rival","ngStart: "+e2);
    b.ev("ngOfertaClube(S,ngR1(NG.ask*0.9));save();render()");
    if (!b.ev("NG.rival")) b.fail("rival", "rival não entrou na disputa "+b.ev("JSON.stringify([NG&&NG.stage,NG&&NG.msg,NG&&NG.tc,S.car.cash,NG&&NG.ask])")+" "+b.btns().filter(x=>x.ds.act==="ngC").map(x=>x.raw.slice(0,80)).join("|"));
    if (!/entrou na disputa/.test(b.html())) b.fail("rival", "histórico não mostra a disputa");
    b.ev("ngOfertaClube(S,ngR1(NG.ask*0.9));save();render()");
    if (b.ev("NG.stage") !== "fim" || b.ev(`mkList(S,"liga").find(x=>x.p.id===${id2}).p.no`) !== b.ev("S.car.year")) b.fail("2 ofertas", "não encerrou depois de 2 ofertas");
    b.tap("ngX");
  }
  /* sketch 100: 50% dos direitos + jogador seu na troca, repasse na venda */
  const id3 = b.ev(`(()=>{const L=mkList(S,"all").filter(x=>x.s!=="free"&&x.p.no!==S.car.year&&x.price>=0.3&&x.price<20);return L.length?L[Math.min(2,L.length-1)].p.id:null})()`);
  b.troca = 'id3=' + id3 + ' L=' + b.ev(`mkList(S,'all').length`) + ' cash=' + b.ev('S.car.cash');
  if (id3 != null) {
    b.ev(`(()=>{mk.sel=${id3};const it=mkList(S,"all").find(x=>x.p.id===${id3});mk.src="all";ngStart(S,it.s,${id3});NG.disputa=false;render()})()`);
    const a100 = b.ev("NG.ask"); b.tap("ngPct", d => d.v === "50");
    if (!/O .* fica com 50%/.test(b.html())) b.fail("direitos", "não explicou a fatia do clube de origem");
    b.tap("ngInc"); if (!b.has("ngIncP")) b.fail("troca", "lista do elenco não abriu");
    const cands = b.btns().filter(x => x.ds.act === "ngIncP" && x.ds.v !== "0").map(x => x.ds.v);
    for (const v of cands) { b.click({ act: "ngIncP", v }); if (b.ev("!!NG.inc")) break; if (!b.has("ngIncP")) b.tap("ngInc"); }
    const inc = b.ev("NG.inc?NG.inc.id:null");
    if (inc == null) b.fail("troca", "nenhum jogador do elenco foi aceito na troca: " + b.ev("NG.msg"));
    else if (!/Na troca:/.test(b.html())) b.fail("troca", "card da troca não apareceu");
    const n3 = b.ev("squad(S).length");
    b.ev("ngOfertaClube(S,ngR1(Math.max(0,NG.ask*0.56*1.3-(NG.inc?NG.inc.v:0))));save();render()");
    if (b.ev("NG.stage") !== "jog") b.fail("troca", "oferta com troca não passou: " + b.ev("NG.msg"));
    else { b.ev("Math._r=Math.random;Math.random=()=>0.001"); b.tap("ngJ"); b.ev("Math.random=Math._r");
      if (!b.ev("NG&&NG.ok")) b.fail("troca", "não fechou: " + b.ev("NG.msg"));
      else {
        if (b.ev(`(squad(S).find(p=>p.id===${id3})||{}).dir`) !== 50) b.fail("direitos", "não gravou 50%");
        if (inc != null && b.ev(`squad(S).some(p=>p.id===${inc})`)) b.fail("troca", "jogador da troca ficou no elenco");
        if (b.ev("squad(S).length") !== n3 + (inc != null ? 0 : 1)) b.fail("troca", "tamanho do elenco errado");
        b.tap("ngX");
        b.ev(`(()=>{htab="elenco";render()})()`); b.click({ act: "rSel", id: String(id3) });
        if (!/Seus direitos:<\/b> 50%/.test(b.html())) b.fail("ficha", "ficha sem os direitos");
        b.ev("htab='merc';render()");
        const rep = b.ev(`(()=>{const c0=S.car.cash,p=squad(S).find(p=>p.id===${id3}),v=cval(p)*0.7;const e=carSell(S,${id3});return e?e:+((S.car.cash-c0)/v).toFixed(2)})()`);
        b.troca = "troca+50% ok, repasse " + rep;
        if (typeof rep === "number" && Math.abs(rep - 0.5) > 0.02) b.fail("repasse", "venda de 50% deu " + rep + " do valor");
      }
    }
    if (b.ev("!!NG")) b.tap("ngX");
  }
  b.ev("htab='car';render()");
  if (!/class="stAr"/.test(b.html())) b.fail("setinha", "sem setinha na Estrutura");
  b.ev("htab='jogo';render()");b.note0=b.scr();
  /* temporada inteira: nota por jogo e prêmios */
  /* sketch 99: extrato do caixa com gatilhos */
  const n1 = L.play(b, 6, {});
  b.ev("htab='jogo';render()");
  if (b.scr() === "hub" && b.ev("!!S.car.lastFin") && !/class="card fxC"/.test(b.html())) b.fail("extrato", "card novo do caixa não apareceu");
  const g = b.ev(`(()=>{const T=S.season;S.car.fxS=4;const W=fxWhy(S,T,null,{type:"liga",r:0});return W.so.length&&W.so[0][0]>0})()`);
  if (!g) b.fail("gatilho", "sequência de vitórias não mexeu nos sócios");
  const cap = b.ev(`(()=>{const T=S.season;S.car.fxS=5;S.car.fxPico={y:S.car.year,r:S.car.played||0,n:"X"};const W=fxWhy(S,T,null,{type:"liga",r:0});return Object.values(W).every(a=>Math.abs(a.reduce((s,x)=>s+x[0],0))<=0.2001)})()`);
  if (!cap) b.fail("limite", "gatilho passou de 20%");
  b.ev("S.car.fxS=0;S.car.fxPico=null");
  const n = n1 + L.play(b, 60, {});
  const st = b.ev(`(()=>{const p=squad(S).find(p=>p.ss&&p.ss.j>=3);return p?[p.ss.j,+(p.ss.n/p.ss.j).toFixed(2)]:null})()`);
  const riv = b.ev(`(()=>{let a=0,j=0;S.car.world[S.car.div].forEach(c=>{});const T=S.season;if(!T)return null;T.tab.forEach(r=>{if(r.team)r.team.roster.slots.forEach(p=>{if(p.ss){j+=p.ss.j;a+=p.ss.a}})});return [j,a]})()`);
  b.dist = b.ev(`(()=>{const y=S.car.year-1,f=L=>{L=L.filter(p=>p&&p.ss&&p.ss.y===y&&p.ss.j);return L.length?+(L.reduce((a,p)=>a+p.ss.n/p.ss.j,0)/L.length).toFixed(2)+'/'+L.length:'-'};const R=[];(S.season?S.season.tab:[]).forEach(r=>{if(r.team)R.push(...r.team.roster.slots)});return 'meus '+f(squad(S))+' rivais '+f(R)})()`);
  const prem = b.ev("S.car.prem&&S.car.prem.length?S.car.prem[0].pr.map(x=>x.t).join(', '):''");
  const bdo = b.ev("S.car.bdo?JSON.stringify(S.car.bdo).slice(0,80):''");
  if (!prem || !/Chuteira de Ouro/.test(prem)) b.fail("prêmios", "sem prêmios da liga no fim do ano: " + prem);
  if (!/Craque da liga/.test(prem)) b.fail("prêmios", "sem craque da liga: " + prem);
  if (!b.ev('!!(S.car.fxHist&&S.car.fxHist.f&&S.car.fxHist.f.tv>0)')) b.fail('resumo do ano', 'sem dinheiro por fonte no fim do ano');
  if (!b.ev("(S.car.galaH||[]).length")) b.fail("gala", "sem gala no fim do ano");
  const gh = b.ev(`(()=>{const G=galaMake(S);if(!G)return '';GALA={rev:true};return galaH(G)})()`);
  if (!/Melhor do Mundo/.test(gh) || !/Melhor das Américas/.test(gh) || !/Melhor da Europa/.test(gh)) b.fail("gala", "faltou prêmio na gala");
  if (!/O melhor de cada liga/.test(gh)) b.fail("gala", "sem o melhor de cada liga");
  if (!bdo) b.fail("bola de ouro", "sem Bola de Ouro");
  b.dist=b.ev('S.car.prem&&S.car.prem[0]?JSON.stringify(S.car.prem[0].av):"sem prêmio"');b.note = `${b.troca||'SEM TROCA'} ${b.dist} [${b.note0}] ${n} partidas; nota do time: ${JSON.stringify(st)}; prêmios: ${prem}; Bola de Ouro ok: ${!!bdo}`;
  return b;
};
