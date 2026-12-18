/* sketch 130: demissão a qualquer momento com salve, sem clube, assumir no meio do ano, pacote só da base, coletiva cobrando o juiz. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("demissao"); const n = [];
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec"); b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b; L.step(b);
  b.ev("TC=false;typeof TU2!=='undefined'&&(TU2=false)");
  L.play(b, 14, {});
  b.ev("S.car.dif=1");
  const toHub = () => { let k = 0; while (!(b.scr() === "hub" && b.has("htab")) && k++ < 80) L.step(b); };
  toHub();
  const y0 = b.ev("S.car.year"), me0 = b.ev("S.car.me"), st0 = b.ev("S.season.step");
  if (b.ev("S.car.gpc") < 12) b.fail("contagem", "jogos no comando não contaram: " + b.ev("S.car.gpc"));
  // força a pressão e roda uma rodada perdida
  b.ev("S.car.hot=6;S.car.goal=1;S.car.hold=0;S.car.fire={y:S.car.year,pos:15,goal:1};htab='jogo';render()");
  if (!b.has("rescFato")) b.fail("salve", "sem as opções de salve");
  b.tap("rescFato"); if (b.ev("!!S.car.fire") || !(b.ev("S.car.hold") > 0)) b.fail("salve", "fato novo não segurou o técnico");
  b.ev("S.car.fire={y:S.car.year,pos:15,goal:1};render()");
  if (b.has("rescFato")) b.fail("salve", "fato novo apareceu duas vezes na mesma temporada");
  b.tap("rescNo"); if (!b.ev("!!S.car.job")) { b.fail("sem clube", "não ficou sem clube"); return b; }
  if (!/Você está sem clube/.test(b.html())) b.fail("sem clube", "tela não apareceu");
  b.tap("jobWait"); b.tap("jobWait");
  if (!b.has("jobTake")) b.ev("S.car.job.offs=jobOffs(S,true);render()");
  if (!b.tap("jobTake")) { b.fail("convite", "sem convite pra assumir"); return b; }
  if (!L.draft(b)) { b.fail("draft", "não montou o elenco do clube novo"); return b; }
  toHub();
  const r = b.ev("({y:S.car.year,me:S.car.me,step:S.season.step,pts:S.season.tab.reduce((a,x)=>a+x.pts,0),goal:S.car.goal})");
  if (r.y !== y0) b.fail("ano", "o ano mudou ao assumir no meio: " + y0 + " -> " + r.y);
  if (r.me === me0) b.fail("clube", "continuou no mesmo clube");
  if (!(r.step > 0 && r.pts > 0)) b.fail("tabela", "clube novo começou com a tabela zerada");
  b.ev("S.car.dif=0");
  n.push("ano " + r.y, "assumiu " + r.me + " na etapa " + r.step + " (antes " + st0 + "), meta " + r.goal);
  // pacote sem veterano
  const pk = b.ev("mkWindow(S).packs.map(p=>p.k).join(',')"); if (/ref/.test(pk)) b.fail("pacote", "veterano de fora ainda vem: " + pk); n.push("pacotes " + pk);
  // coletiva
  const cx = b.ev("(()=>{const M0={gf:1,ga:1,xgf:1,xga:1,pol:{t:'pênalti'},stats:{},gone:[],opp:{name:'X'},win:false};S.slots.forEach(z=>{if(z.p)z.p.nota=7});const P={k:'seq_n',jj:{op:'X'},t:'cob',a:'grupo',r:'juiz',pol:-1,j:0,done:false};return prGo(S,M0,P)})()");
  if (/injusta/.test(cx)) b.fail("coletiva", "cobrar o juiz ainda vira cobrança injusta: " + cx); n.push("coletiva: " + String(cx).slice(0, 80));
  b.note = n.join(", ");
  return b;
};
