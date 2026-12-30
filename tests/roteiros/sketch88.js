/* sketch 88: consertos da auditoria do Silvinho */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("sketch88");
  // segurança do duelo: nome com marcação vira texto limpo; time impossível é recusado; código com FNV antigo é recusado
  const r = b.ev(`(()=>{const o={v:DLV,k:"t",n:"<img src=x onerror=alert(1)>Time",tc:"x",src:"sort",f:"4-4-2",p:[],s:[],tk:[-1,-1,-1],c:-1,vc:-1};
    for(let i=0;i<16;i++)o.p.push(["Jog"+i,"J"+i,"MEI",DLA.map(()=>70),0,70,"BR",25,null]);o.s=[...Array(11).keys()];
    const c=cdEnc("PR1-",o),t=teamRead(c);const o2=JSON.parse(JSON.stringify(o));o2.p.forEach(q=>q[3]=q[3].map(()=>99));const t2=teamRead(cdEnc("PR1-",o2));
    const j=b64e(JSON.stringify(o)),old="PR1-"+j+"."+fnv("PR1-"+j),t3=teamRead(old);
    return JSON.stringify({n:t.o&&t.o.n,err:t.err||"",imp:t2.err||"",old:t3.err||""})})()`);
  const R = JSON.parse(r);
  if (!R.n || /[<>]/.test(R.n)) b.fail("duelo", "nome com marcação passou: " + r);
  if (!/não existe/.test(R.imp)) b.fail("duelo", "time impossível aceito: " + r);
  if (!/antiga|não confere/.test(R.old)) b.fail("duelo", "código com assinatura velha aceito");
  if (b.ev(`esc("'")`) !== "&#39;") b.fail("esc", "aspas simples sem escape");
  // carreira
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "2"); b.tap("cClub"); b.tap("cTec"); b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  for (let i = 0; i < 8 && b.scr() !== "hub"; i++) L.step(b);
  if (b.ev("STN.olh") !== "Scouting") b.fail("scouting", "nome não mudou");
  if (!(b.ev("scAcc(S)") < 0.95 && b.ev("scAcc(S)") > 0.3)) b.fail("scouting", "precisão fora da faixa");
  b.ev("stOf(S.car).olh=15"); if (b.ev("scAcc(S)") >= 0.95) b.fail("scouting", "nível 15 acerta 100%");
  b.ev("stOf(S.car).olh=1");
  // leal ao clube e marcos da lenda
  b.ev("squad(S)[0].pf='L';squad(S)[0].gp=120");
  if (b.ev("PFN[pfOf(squad(S)[0])]") !== "Leal ao clube") b.fail("leal", "perfil não existe");
  if (!/Caminho da lenda/.test(b.ev("lendaH(squad(S)[0])"))) b.fail("lenda", "sem marcos");
  if (!/✓ 100 jogos/.test(b.ev("lendaH(squad(S)[0])"))) b.fail("lenda", "marco de 100 jogos não marcou");
  // venda com confirmação
  b.ev(`S.car.bids=[{id:squad(S)[1].id,club:"Teste FC",price:1,kind:"rival",wants:false}];htab="merc";render()`);
  const n0 = b.ev("squad(S).length");
  b.ev(`clubAct("bidOk","0",{dataset:{i:"0"}})`);
  if (b.ev("squad(S).length") !== n0) b.fail("venda", "vendeu sem confirmar");
  if (!/Confirma a venda/.test(b.ev("fmsg"))) b.fail("venda", "sem pedido de confirmação");
  // posse conversa com o plano
  if (b.ev(`(()=>{const k=S.ins;S.ins=Object.assign({},k,planIns("posse"));const v=possAdj(S,{opp:{plan:"retranca"}});S.ins=k;return v})()`) <= 0) b.fail("posse", "posse contra retranca sem ajuste");
  // jogo: tutorial não aparece na parada; botão de plano sugerido existe quando o rival está no pior encaixe
  b.ev("htab='jogo';render()");
  for (let i = 0; i < 60 && !(b.scr() === "match" && b.ev("M&&M.paused&&M.tick>=3")); i++) { if (b.scr() === "match") { b.flush(); continue } L.step(b); }
  if (b.scr() === "match") {
    if (/data-act="tutOk"/.test(b.html())) b.fail("tutorial", "dica dentro da partida");
    b.ev(`(()=>{const mine=planOf(S.ins,S,true)||"posse";M.opp.plan=COUNTER[mine][0];tab="aux";render()})()`);
    if (!b.ev("M.alert||M.paused===\"red\"") && !/Trocar pra|Ver a tática/.test(b.html())) b.fail("auxiliar", "sem leitura do auxiliar");
  }
  b.note = "duelo limpo, Scouting, leal, lenda, venda confirmada, posse, auxiliar";
  return b;
};
