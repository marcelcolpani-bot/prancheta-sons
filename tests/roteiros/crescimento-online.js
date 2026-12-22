/* sketch 256: treino do dia (grátis e com anúncio), pacotes de jogador ganhos em campo, prêmios do ranking e tetos do online. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("crescimento-online"), n = [];
  b.ev("globalThis.SH0=OL246.C0+(2*28+7)*864e5+13*36e5-Date.now();OLSHIFT=SH0");
  b.tap("olcNew"); b.ev(`(()=>{const z=olZ();z.n="Unidos do Teste FC";z.a="o Leão";z.e="Arena";z.c=["#C8382B","#F2EFE4"]})()`); b.tap("olSet", d => d.k === "f" && d.v === "3"); b.tap("olGo"); b.tap("startDraft"); if (!L.draft(b)) return b;
  for (let i = 0; i < 6 && !b.has("spon"); i++) { const x = b.btns()[0]; if (!x) break; b.click(x.ds); } b.tap("spon");
  b.ev("ljLoad().ads.on=true;ljSave();htab='jogo'"); b.check("início");
  const pt = () => b.ev("ptBox(S.car).n");
  // treino do dia: grupo (1 pra cada) e individual (2 pra um), cada um com 1 grátis e 1 com anúncio; no máximo 4 por jogador
  b.ev("ordT=()=>squad(S).reduce((a,p)=>a+(p.dvs||0)*100+(p.dx||0),0)"); const tr = () => JSON.parse(b.ev("JSON.stringify([M256.trSt(S.car).g,M256.trSt(S.car).i.length])")).join(), so = () => b.ev("ordT()"), T = (a, k) => b.tap(a, d => d.v === k);
  if (!b.tap("tr259") || b.scr() !== "tr259") b.fail("treino", "não abriu a tela de treino"); if (b.has("tr256ad")) b.fail("treino", "ofereceu o anúncio antes do grátis"); const e0 = so();
  if (!T("tr256", "g") || tr() !== "1,0" || so() <= e0) b.fail("grupo", "não treinou: " + tr()); const e1 = so(); b.click({ act: "tr256", v: "g" }); if (so() !== e1) b.fail("grupo", "treinou duas vezes de graça");
  b.tap("tr256ad", d => d.v === "g"); if (b.scr() !== "ad" || so() !== e1) b.fail("anúncio", "não abriu, ou deu antes"); b.flush(); b.tap("adSkip"); if (tr() !== "2,0" || so() <= e1 || b.scr() !== "tr259") b.fail("anúncio", "grupo: " + tr() + " " + b.scr());
  if (!T("tr256", "i") || tr() !== "2,1") b.fail("individual", "não treinou: " + tr()); const a1 = b.ev("M256.trSt(S.car).i[0]"), e2 = so(); b.ev(`M256.treina("i",true,${a1})`); if (so() !== e2 || tr() !== "2,1") b.fail("individual", "repetiu o jogador");
  if (!b.tap("tr259n")) b.fail("individual", "sem o botão de escolher outro"); b.tap("tr256ad", d => d.v === "i"); b.flush(); b.tap("adSkip"); if (tr() !== "2,2" || b.ev("new Set(M256.trSt(S.car).i).size") !== 2) b.fail("individual", "anúncio: " + tr());
  const e3 = so(); for (const k of ["g", "i"]) { b.click({ act: "tr256ad", v: k }); if (b.scr() === "ad") b.fail("limite", "terceiro treino " + k); b.click({ act: "tr256", v: k }); } if (so() !== e3) b.fail("limite", "passou do limite do dia");
  b.ev("OLSHIFT=SH0-2*864e5"); b.click({ act: "tr256", v: "g" }); if (so() !== e3) b.fail("relógio", "voltar a data liberou treino"); b.ev("OLSHIFT=SH0+864e5"); b.check("amanhã"); if (!b.has("tr256")) b.fail("treino", "não voltou no dia seguinte"); b.ev("OLSHIFT=SH0"); b.tap("tr259b"); if (b.scr() !== "hub") b.fail("treino", "voltar não voltou pro clube");
  // teto da temporada por jogador: garoto de muito potencial +6, 26 a 29 anos +3, acima de 32 +1; e o teto da média da divisão
  const lim = JSON.parse(b.ev(`(()=>{const o=S.car.div;S.car.div=0;const f=(a,pot)=>{const p=carP(S.car,"MEI",60,a);p.pot=pot;p.dvs=0;p.dx=0;const n=[];for(let i=0;i<400;i++)M256.addTp(S,p,2,n);return p.ovr-60};const r=[f(18,85),f(24,63),f(27,60),f(31,60),f(34,60)];S.car.div=o;return JSON.stringify(r)})()`)); if (lim.join() !== "6,3,3,2,1") b.fail("teto da temporada", lim.join());
  if (b.ev(`(()=>{const p=S.slots.find(z=>z.p).p,k=S.slots.map(z=>z.p&&z.p.ovr);S.slots.forEach(z=>{if(z.p)z.p.ovr=80});const r=M256.addTp(S,p,2,[]);S.slots.forEach((z,i)=>{if(z.p)z.p.ovr=k[i]});return r}  )()`) !== "div" && b.ev("olCap(S.car)[1]") <= 80) b.fail("teto", "treinou acima do limite");
  // tetos por divisão
  const caps = b.ev("JSON.stringify([0,1,2,3].map(d=>olCap({div:d})[0]))"); if (caps !== "[82,78,75,72]") b.fail("teto por divisão", caps);
  // pacotes: três à mostra, força dentro da faixa e do teto, fica com um, não vende na temporada
  for (const k of ["base", "tit", "cra"]) {
    b.ev(`S.car.pk=[];M256.give(S.car,"${k}","teste");htab='jogo'`); b.check("pacote"); if (!b.tap("pk256")) { b.fail("pacote", "sem aviso no Início"); continue; }
    b.tap("pk256o"); const P = JSON.parse(b.ev("JSON.stringify(S.car.pk[0].P.map(p=>[p.ovr,p.age,p.pot,p.pos[0],habOf(p).length]))")), A = b.ev("Math.round(avg11(S.slots.filter(z=>z.p).map(z=>z.p.ovr)))"), cf = b.ev(`M256.CF.PK.${k}`);
    if (P.length !== 3 || new Set(P.map(x => x[3])).size !== 3) b.fail("pacote " + k, "não vieram 3 posições: " + JSON.stringify(P));
    if (P.some(x => x[0] > b.ev("olCap(S.car)[1]") || x[0] < A + cf.o[0] - 2 || x[0] > A + cf.o[1] + 2)) b.fail("pacote " + k, `média ${A}, veio ${JSON.stringify(P)}`);
    if (k === "cra" && P.some(x => !x[4])) b.fail("pacote craque", "veio sem habilidade");
    const again = b.ev("JSON.stringify(M256.abre(S,S.car.pk[0]).map(p=>p.id))"); if (again !== b.ev("JSON.stringify(S.car.pk[0].P.map(p=>p.id))")) b.fail("pacote", "abrir de novo trocou os jogadores");
    const sq = b.ev("squad(S).length"); b.tap("pk256s", d => d.v === "1"); b.tap("pk256f"); if (b.ev("squad(S).length") !== sq + 1 || b.ev("S.car.pk.length")) b.fail("pacote " + k, "não entrou no elenco");
    n.push(k + " " + P.map(x => x[0]).join("/")); b.tap("pk256b");
  }
  const id = b.ev("squad(S).find(p=>p.pkY===S.car.year).id"), s0 = b.ev("squad(S).length"); b.ev(`mk.sel=${id}`); b.click({ act: "mSellOk" }); if (b.ev("squad(S).length") !== s0 || !/veio de um pacote/.test(b.ev("fmsg"))) b.fail("trava", "vendeu jogador de pacote");
  b.ev(`M256.give(S.car,"cra","teste")`); const pA = pt(); b.click({ act: "pk256" }); b.tap("pk256o"); b.tap("pk256t"); if (pt() !== pA) b.fail("troca", "trocou com um toque"); b.tap("pk256t"); if (pt() !== pA + 20) b.fail("troca", "não virou PT"); b.tap("pk256b");
  // elenco cheio: o pacote espera
  b.ev(`(()=>{while(squad(S).length<SQN)S.res.push(carP(S.car,"MEI",60,20));M256.give(S.car,"base","teste")})()`); b.click({ act: "pk256" }); b.tap("pk256o"); b.tap("pk256s", d => d.v === "0"); if (b.has("pk256f")) b.fail("elenco cheio", "deixou ficar"); if (b.ev("S.car.pk.length") !== 1) b.fail("elenco cheio", "perdeu o pacote"); b.ev("S.car.pk=[];S.res=S.res.filter(p=>p.ovr!==60)"); b.tap("pk256b");
  // copas e fim de temporada
  b.ev("S.season.ko=S.season.ko||{};S.season.ko.opais=Object.assign(S.season.ko.opais||{br:[],rnd:[]},{won:true});M256.copas(S);M256.copas(S)"); if (b.ev("S.car.pk.filter(q=>/Copa do País/.test(q.why)).length") !== 1) b.fail("copa", "pacote da copa errado"); b.ev("delete S.season.ko.opais.won;S.car.pk=[];save()");
  // ranking: PT do Seu Clube, prêmio da semana por posição, mínimo de 5 jogos
  b.ev("ptBox(S.car).n=50;save();go('home')"); b.tap("rkOpen"); if (!/50 PT/.test(b.html())) b.fail("ranking", "não mostra os PT do Seu Clube"); b.tap("tr259");
  b.tap("ptGo", d => d.v === "olrk" && d.k === "ovr"); if (b.ev("ptBox(M206.olGet().S.car).n") !== 40) b.fail("ranking", "treino não gastou do Seu Clube: " + b.ev("ptBox(M206.olGet().S.car).n")); b.tap("tr259b"); if (b.scr() !== "rank") b.fail("ranking", "treino não voltou pro ranking");
  // ranking 257: 16 faixas, três abas, semana, dia e mês premiam uma vez só
  if (b.ev("RKF.length") !== 16 || b.ev("RKCAP.length") !== 16) b.fail("faixas", "não são 16"); if (!/Sua faixa/.test(b.html()) || !/Prêmios da semana/.test(b.html())) b.fail("ranking", "sem a tela nova");
  for (const t of ["hoje", "faixa", "sem"]) if (!b.tap("rk257t", d => d.v === t)) b.fail("abas", "sem " + t);
  const pks = () => b.ev("(M206.olGet().S.car.pk||[]).map(q=>q.k).join()");
  const sem = (p, j) => { b.ev(`(()=>{const X=M206.olGet();const o=rkLoad();const w=+rkWeek()-1;o.wk=String(w);o.dl="2099-01-01";o.dias={};o.dias[M257.wIni(w)]={p:${p},j:${j},v:0,gf:0,ga:0};delete o.fs;o.prz=null;rkSave(o);M256.withClub(S=>{S.car.pk=[];save()})})()`); const mo = b.ev("ljLoad().mo"); b.ev("render();render()"); return [b.ev("(rkLoad().prz||{}).pos||0"), b.ev("ljLoad().mo") - mo, pks()].join("|"); };
  let r = sem(900, 4); if (r !== "0|0|") b.fail("semana", "premiou com 4 jogos: " + r);
  r = sem(900, 40); if (r !== "1|300|cra,tit") b.fail("semana", "campeão: " + r); if (!/Campeão da semana/.test(b.html())) b.fail("semana", "sem o aviso"); if (!b.ev("ljOwn('mold-camp')")) b.fail("semana", "sem a moldura"); b.check("de novo"); if (pks() !== "cra,tit") b.fail("semana", "premiou duas vezes");
  r = sem(0, 5); if (!/^1[0-6]\|(60|100)\|(base|tit)$/.test(r)) b.fail("semana", "participação: " + r);
  b.ev(`(()=>{const o=rkLoad();o.f=12;o.cb=13;o.cyc=M206.cyc().n-1;o.pzm=null;rkSave(o);M256.withClub(S=>{S.car.pk=[];save()});go("seuclube");go("rank");render()})()`); if (b.ev("rkLoad().f") !== 9 || pks() !== "cra,tit") b.fail("mês", b.ev("rkLoad().f") + " " + pks()); if (!/Melhor faixa: Diamante/.test(b.html())) b.fail("mês", "sem o aviso");
  if (b.ev("(()=>{const o=rkLoad();o.fv=1;o.f=10;rkSave(o);return rkLoad().f})()") !== 12) b.fail("save antigo", "faixa antiga não virou Diamante");
  // temporada inteira até o ano novo, com campeão
  b.ev("S=M206.olGet().S;go('hub')"); b.ev("OLSHIFT=SH0+21*864e5+6*36e5;olCatchUp(S);S.season.tab.forEach(r=>{if(r.me)r.pts=99});S.car.pk=[];render()");
  for (let i = 0; i < 120 && !(b.scr() === "hub" && b.ev("S.car.year") >= 2); i++) { if (b.scr() === "draft") { L.draft(b); continue; } if (!L.step(b)) break; }
  if (b.ev("S.car.year") < 2) b.fail("temporada", "não virou: " + b.scr() + " " + b.ev("JSON.stringify([S&&S.car&&S.car.ol.end,S&&S.car&&S.car.year])") + L.acts(b).join(" ").slice(0,300)); else if (b.ev("(S.car.pk||[]).filter(q=>/Campeão da 4ª/.test(q.why)).length") !== 1) b.fail("temporada", "sem o pacote do título: " + b.ev("JSON.stringify([S.car.pk,S.car.hist])").slice(0, 300));
  b.ev("go('seuclube')"); if (!/Como o time melhora/.test(b.html())) b.fail("guia", "sem o guia no Seu Clube"); b.check("seu clube");
  b.note = "treino e anúncio ok, pacotes " + n.join(", ") + ", semana, título e copa premiam"; return b;
};
