/* sketch 256: treino do dia (grátis e com anúncio), pacotes de jogador ganhos em campo, prêmios do ranking e tetos do online. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("crescimento-online"), n = [];
  b.ev("globalThis.SH0=OL246.C0+(2*28+7)*864e5+13*36e5-Date.now();OLSHIFT=SH0");
  b.tap("olcNew"); b.ev(`(()=>{const z=olZ();z.n="Unidos do Teste FC";z.a="o Leão";z.e="Arena";z.c=["#C8382B","#F2EFE4"]})()`); b.tap("olSet", d => d.k === "f" && d.v === "3"); b.tap("olGo"); b.tap("startDraft"); if (!L.draft(b)) return b;
  for (let i = 0; i < 6 && !b.has("spon"); i++) { const x = b.btns()[0]; if (!x) break; b.click(x.ds); } b.tap("spon");
  b.ev("ljLoad().ads.on=true;ljSave();htab='jogo'"); b.check("início");
  const pt = () => b.ev("ptBox(S.car).n");
  // treino do dia: 1 grátis e 1 com anúncio
  const p0 = pt(); if (b.has("tr256ad")) b.fail("treino", "ofereceu o anúncio antes do grátis");
  if (!b.tap("tr256")) b.fail("treino", "sem o botão no Início"); if (pt() !== p0 + 3) b.fail("treino", "não deu 3 PT");
  b.click({ act: "tr256" }); if (pt() !== p0 + 3) b.fail("treino", "treinou duas vezes de graça");
  b.tap("tr256ad"); if (b.scr() !== "ad") b.fail("anúncio", "não abriu"); if (pt() !== p0 + 3) b.fail("anúncio", "deu o treino antes de assistir");
  b.flush(); b.tap("adSkip"); if (pt() !== p0 + 6 || b.scr() !== "hub") b.fail("anúncio", "não deu o treino extra: " + pt() + " " + b.scr());
  b.click({ act: "tr256ad" }); if (b.scr() === "ad" || pt() !== p0 + 6) b.fail("anúncio", "treino extra duas vezes no dia");
  b.ev("OLSHIFT=SH0-2*864e5"); b.click({ act: "tr256" }); if (pt() !== p0 + 6) b.fail("relógio", "voltar a data liberou treino"); b.ev("OLSHIFT=SH0+864e5"); b.check("amanhã"); if (!b.has("tr256")) b.fail("treino", "não voltou no dia seguinte"); b.ev("OLSHIFT=SH0");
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
  b.ev(`M256.give(S.car,"cra","teste")`); const pA = pt(); b.click({ act: "pk256" }); b.tap("pk256o"); b.tap("pk256t"); if (pt() !== pA) b.fail("troca", "trocou com um toque"); b.tap("pk256t"); if (pt() !== pA + 14) b.fail("troca", "não virou PT"); b.tap("pk256b");
  // elenco cheio: o pacote espera
  b.ev(`(()=>{while(squad(S).length<SQN)S.res.push(carP(S.car,"MEI",60,20));M256.give(S.car,"base","teste")})()`); b.click({ act: "pk256" }); b.tap("pk256o"); b.tap("pk256s", d => d.v === "0"); if (b.has("pk256f")) b.fail("elenco cheio", "deixou ficar"); if (b.ev("S.car.pk.length") !== 1) b.fail("elenco cheio", "perdeu o pacote"); b.ev("S.car.pk=[];S.res=S.res.filter(p=>p.ovr!==60)"); b.tap("pk256b");
  // copas e fim de temporada
  b.ev("S.season.ko=S.season.ko||{};S.season.ko.opais=Object.assign(S.season.ko.opais||{br:[],rnd:[]},{won:true});M256.copas(S);M256.copas(S)"); if (b.ev("S.car.pk.filter(q=>/Copa do País/.test(q.why)).length") !== 1) b.fail("copa", "pacote da copa errado"); b.ev("delete S.season.ko.opais.won;S.car.pk=[];save()");
  // ranking: PT do Seu Clube, prêmio da semana por posição, mínimo de 5 jogos
  b.ev("ptBox(S.car).n=50;save();go('home')"); b.tap("rkOpen"); if (!/50 PT/.test(b.html())) b.fail("ranking", "não mostra os PT do Seu Clube");
  b.tap("ptGo", d => d.v === "olrk" && d.k === "ovr"); if (b.ev("ptBox(M206.olGet().S.car).n") !== 44) b.fail("ranking", "treino não gastou do Seu Clube: " + b.ev("ptBox(M206.olGet().S.car).n"));
  if (!/Prêmios da semana/.test(b.html())) b.fail("ranking", "sem o quadro de prêmios");
  const sem = (pts, wn) => { b.ev(`(()=>{const o=rkLoad();o.wk=String(+rkWeek()-1);o.pts=${pts};o.wn=${wn};o.prz=null;rkSave(o)})()`); const mo = b.ev("ljLoad().mo"); b.ev("render()"); return [b.ev("(rkLoad().prz||{}).pos||0"), b.ev("ljLoad().mo") - mo, b.ev("(M206.olGet().S.car.pk||[]).length")]; };
  let r = sem(500, 4); if (r[0] || r[1] || r[2]) b.fail("semana", "premiou com 4 jogos " + r);
  r = sem(500, 40); if (r[0] !== 1 || r[1] !== 150 || r[2] !== 1) b.fail("semana", "campeão: " + r); if (!/Campeão da semana/.test(b.html())) b.fail("semana", "sem o aviso");
  if (b.ev("M206.olGet().S.car.pk[0].k") !== "cra") b.fail("semana", "campeão sem Pacote Craque"); b.check("de novo"); if (b.ev("M206.olGet().S.car.pk.length") !== 1) b.fail("semana", "premiou duas vezes");
  r = sem(0, 5); if (r[1] !== 20 || r[2] !== 1) b.fail("semana", "participação: " + r);
  // temporada inteira até o ano novo, com campeão
  b.ev("S=M206.olGet().S;go('hub')"); b.ev("OLSHIFT=SH0+21*864e5+6*36e5;olCatchUp(S);S.season.tab.forEach(r=>{if(r.me)r.pts=99});S.car.pk=[];render()");
  for (let i = 0; i < 120 && !(b.scr() === "hub" && b.ev("S.car.year") >= 2); i++) { if (b.scr() === "draft") { L.draft(b); continue; } if (!L.step(b)) break; }
  if (b.ev("S.car.year") < 2) b.fail("temporada", "não virou: " + b.scr() + " " + b.ev("JSON.stringify([S&&S.car&&S.car.ol.end,S&&S.car&&S.car.year])") + L.acts(b).join(" ").slice(0,300)); else if (b.ev("(S.car.pk||[]).filter(q=>/Campeão da 4ª/.test(q.why)).length") !== 1) b.fail("temporada", "sem o pacote do título: " + b.ev("JSON.stringify([S.car.pk,S.car.hist])").slice(0, 300));
  b.ev("go('seuclube')"); if (!/Como o time melhora/.test(b.html())) b.fail("guia", "sem o guia no Seu Clube"); b.check("seu clube");
  b.note = "treino e anúncio ok, pacotes " + n.join(", ") + ", semana, título e copa premiam"; return b;
};
