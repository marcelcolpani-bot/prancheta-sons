/* Vestiário com perfil psicológico (sketch 48): todo jogador com perfil; fala pro grupo + conversas a sós no intervalo e depois do jogo;
   perfil "a conhecer" revelado pela conversa; resultado no "O que o vestiário achou"; discurso repetido; salto alto e Pé no chão;
   energia do Motivar no jogo seguinte; fato novo depois de sequência ruim; entrosamento novo; save antigo sem perfis. */
const L = require("../lib");
module.exports = Bot => {
  let b = new Bot("vestiario"); b.check("no início");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "2"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  if (b.ev("squad(S).some(p=>!VR[p.trait])")) b.fail("perfis", "tem jogador sem um dos 7 perfis");
  if (b.ev("squad(S).filter(p=>pKnown(p)).length")) b.fail("perfis", "elenco novo já começa com perfil conhecido");
  if (b.ev("TRAITS.length") !== 7) b.fail("perfis", "a lista não tem 7 perfis");
  // --- intervalo: fala pro grupo + 1 a sós, aplicada quando o jogo volta ---
  let g = 0, ht = false;
  while (g++ < 300 && !b.errors.length) {
    if (b.scr() === "match" && b.ev("M.paused") && b.has("tab", d => d.v === "vest")) { ht = true; break; }
    if (b.scr() === "sumula") break;
    if (!L.step(b)) break;
  }
  if (!ht) { b.fail("intervalo", "não achei a aba Vestiário no intervalo"); return b; }
  b.tap("tab", d => d.v === "vest");
  if (!b.has("vi", d => d.v === "motivar") || !b.has("vip")) { b.fail("intervalo", "a conversa de intervalo não tem as falas e a lista"); return b; }
  b.tap("vi", d => d.v === "motivar");
  const pid = b.btns().find(x => x.ds.act === "vip").ds.v;
  b.tap("vip", d => d.v === pid); b.tap("vii", d => d.v === "apoiar");
  if (b.ev(`M.vi.ind[${pid}]`) !== "apoiar") b.fail("intervalo", "a conversa a sós não ficou marcada");
  b.tap("resume"); b.flush();
  if (!b.ev("M.talkDone") || !b.ev(`!!squad(S).find(p=>p.id==${pid}).pk`)) b.fail("intervalo", "a conversa não foi aplicada ao voltar pro jogo, ou não revelou o perfil");
  if (!b.ev("S.slots.some(z=>z.p&&(z.p.en||0)>0)")) b.fail("intervalo", "Motivar no intervalo não deu energia pro segundo tempo");
  // --- depois do jogo ---
  g = 0; while (b.scr() !== "sumula" && g++ < 300 && !b.errors.length) L.step(b);
  if (b.scr() !== "sumula") { b.fail("súmula", "não cheguei na súmula: " + b.scr() + " " + L.acts(b).join(" ")); return b; }
  if (!/Quem jogou/.test(b.html()) || b.btns().filter(x => x.ds.act === "vp").length !== 7) b.fail("súmula", "o vestiário não mostra as 7 opções e a lista de quem jogou");
  if (!/Dica:/.test(b.html())) b.fail("súmula", "sem dica pra quem está aprendendo");
  if (!/Como cada perfil reage/.test(b.html())) b.fail("súmula", "sem a tabela de perfis nos detalhes");
  b.tap("vp", d => d.v === "motivar");
  const L2 = b.btns().filter(x => x.ds.act === "vpp").slice(0, 3).map(x => x.ds.v);
  L2.forEach((id, i) => { b.tap("vpp", d => d.v === id); b.tap("vpi", d => d.v === ["cobrar", "elogiar", "apoiar"][i]); });
  if (b.ev("Object.keys(M.vp.ind).length") !== 3) b.fail("súmula", "as três conversas a sós não ficaram marcadas");
  if (!/vale menos/.test(b.html())) b.fail("súmula", "a terceira conversa a sós não avisa que vale menos");
  b.tap("vpp", d => d.v === L2[2]); b.tap("vpi", d => d.v === "x");
  if (b.ev("Object.keys(M.vp.ind).length") !== 2) b.fail("súmula", "desfazer a conversa a sós não funcionou");
  b.tap("cont");
  let k = 0; while (b.scr() !== "hub" && k++ < 20) L.step(b);
  if (!/O que o vestiário achou/.test(b.html())) b.fail("central", "sem o resultado da conversa na aba Jogo");
  if (!b.ev(`[${L2.slice(0, 2).join(",")}].every(id=>squad(S).find(p=>p.id==id).pk)`)) b.fail("perfil", "a conversa a sós não revelou o perfil");
  if (!b.ev("squad(S).some(p=>(p.en||0)>0)")) b.fail("motivar", "Motivar depois do jogo não deu energia pro próximo jogo");
  // --- discurso repetido ---
  if (b.ev("vRep(S,'pos','motivar')") >= 1) b.fail("discurso repetido", "repetir a fala não perdeu força");
  if (b.ev("vRep(S,'pos','apoiar')") !== 1) b.fail("discurso repetido", "fala diferente perdeu força");
  // --- entrosamento novo e perfil que se revela com 3 jogos ---
  if (b.ev("entros(S)") > b.ev("ENTMAX") || b.ev("entros(S)") < b.ev("ENT0")) b.fail("entrosamento", "fora da faixa nova: " + b.ev("entros(S)"));
  L.play(b, 2, {});
  if (b.ev("squad(S).filter(p=>(p.vj||0)>=3&&!pKnown(p)).length")) b.fail("perfil", "jogador com 3 jogos no clube continua a conhecer");
  // --- salto alto e Pé no chão ---
  b.ev("S.vs.sa=2;S.vs.ws=3");
  if (b.ev("(()=>{const o=prof(S);return 1})()") !== 1) b.fail("teste", "prof falhou");
  if (b.ev("vSalto(S,1,4,'pe')") !== 0) b.fail("salto alto", "Pé no chão não zerou o salto alto");
  if (b.ev("(S.vs.sa=0,vSalto(S,1,4,'elogiar'))") < 1) b.fail("salto alto", "goleada com elogio não subiu o salto alto");
  // --- fato novo ---
  b.ev("S.vs.nw=8");
  k = 0; while (b.scr() !== "hub" && k++ < 20) L.step(b);
  b.tap("htab", d => d.v === "jogo");
  if (!b.has("fato")) b.fail("fato novo", "5 jogos sem vencer e o botão não apareceu");
  else { const m0 = b.ev("squad(S).reduce((a,p)=>a+(p.moral||0),0)"); b.tap("fato");
    if (!(b.ev("squad(S).reduce((a,p)=>a+(p.moral||0),0)") > m0) || b.ev("S.fn.n") !== 5 || b.has("fato")) b.fail("fato novo", "não subiu a moral, não ligou o empurrão ou deixou usar de novo");
    if (!/Fato novo/.test(b.html())) b.fail("fato novo", "sem o aviso depois de usar"); }
  L.play(b, 1, {});
  if (b.ev("S.fn.n") !== 4) b.fail("fato novo", "o empurrão não diminuiu depois do jogo: " + b.ev("S.fn.n"));
  // --- save antigo: sem perfis e sem a marca do vestiário ---
  b.ev("squad(S).forEach(p=>{p.trait='';delete p.pk;delete p.vj});delete S.car.vst;delete S.vs;save()");
  const c = new Bot("vestiario-antigo"); c.errors.push(...b.errors);
  for (const kk of Object.keys(b.B.store)) c.B.store[kk] = b.B.store[kk];
  c.check("ao reabrir");
  if (!c.tap("resumeSave", d => d.v === "carr") && !c.tap("resumeSave")) { c.fail("save antigo", "botão Continuar não apareceu"); return c; }
  if (c.ev("squad(S).some(p=>!VR[p.trait]||!pKnown(p))")) c.fail("save antigo", "jogador sem perfil ou com perfil escondido depois de abrir o save antigo");
  const t1 = c.ev("JSON.stringify(squad(S).map(p=>p.trait))");
  const n = L.play(c, 2, {});
  c.clicks += b.clicks; b.seen.forEach(s => c.seen.add(s));
  c.note = `intervalo com Motivar e 1 a sós; pós-jogo com 3 a sós e um desfeito; perfis revelados; discurso repetido; salto alto; fato novo; save antigo com perfis fixos; mais ${n} jogos`;
  return c;
};
