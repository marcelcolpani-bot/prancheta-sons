/* 23/dez: na jogadinha e no pênalti (a favor e contra) o nome do time é o mesmo do placar, em todos os modos, mesmo com clube no online. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("nome-lance"), ok = (c, m) => { if (!c) b.fail("nome-lance", m); };
  // clube do online + time de duelo salvos no aparelho, com nome que não pode vazar
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec"); b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b;
  b.ev(`dlSetMe(teamCode(teamOf(JSON.parse(JSON.stringify(S)),{n:"Metalúrgico",src:"ol"})),"ol")`);
  const temMe = b.ev("(()=>{const t=dlMe();return t&&t.o.n})()"); ok(temMe === "Metalúrgico", "preparo do teste: " + temMe);
  const vistos = [];
  const confere = (modo, esperado) => {
    if (b.scr() === "pre") b.tap("kick"); b.ev("clearTimeout(timer);fx=null");
    ok(b.ev("scr") === "match", modo + ": não chegou na partida, " + b.scr());
    const r = JSON.parse(b.ev(`(()=>{const o={},nm=h=>{const m=/class="tqSc"><span>([^<]*)</.exec(h);return m?m[1]:null};const O=M.opp;M.paused=null;const P0=M.paused;
      {M.paused=null;const m=/class="tm"><b>([^<]*)</.exec(V.match());o.placar=m?m[1]:null};const K=[M.pkC,M.tqC,M.paused];
      for(const us of[true,false]){for(let i=0;i<9000&&!(M.pkC&&M.pkC.us===us);i++){M.pkC=null;M.tqC=null;M.ev=[];us?attack(S,O,prof(S),prof(O),M,true,30):attack(O,S,prof(O),prof(S),M,false,30)}if(M.pkC&&M.pkC.us===us){M.paused="pk";o[us?"penalti":"contra"]=nm(V.match())}M.pkC=null;M.paused=null}
      {const M0=M;for(let i=0;i<300&&!M.tqC;i++){M=startMatch(S,O);for(let k=0;k<17&&!M.tqC;k++){M.paused=null;M.pkC=null;stepTick(S,M)}}if(M.tqC)o.lance=nm(V.match());M=M0}
      [M.pkC,M.tqC,M.paused]=K;o.tela=b=>b;delete o.tela;return JSON.stringify(o)})()`));
    vistos.push(modo + ":" + JSON.stringify(r));
    const n = ["penalti", "contra", "lance"].filter(k => r[k]); ok(modo === "tut" || n.length, modo + ": nenhum lance abriu");
    n.forEach(k => { ok(r[k] === r.placar, `${modo} ${k}: "${r[k]}" e o placar diz "${r.placar}"`); ok(!/Metal/.test(r[k]), modo + " vazou o clube do online"); });
    if (esperado) ok(r.placar === esperado, modo + " placar: " + r.placar);
  };
  b.ev("S=null;M=null;diaGo()"); confere("dia");
  b.ev("S=null;M=null;go('home')"); b.tap("mode", d => d.v === "copa"); if (b.scr() !== "setup") b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (L.draft(b)) confere("copa");
  // Taça de Pré-Temporada: mesmo nome do placar
  b.ev("S=null;M=null;go('home');bvAbrir(false)"); b.tap("bvProx"); b.tap("bvPular"); ok(b.scr() === "tut2", "Taça não abriu: " + b.scr());
  b.tap("tcPlan"); b.tap("tcKick"); ok(b.scr() === "match", "Taça não começou: " + b.scr());
  b.ev("clearTimeout(timer)"); { const r = JSON.parse(b.ev(`JSON.stringify([(/class="tm"><b>([^<]*)</.exec(V.match())||[])[1],M258.meu()])`)); vistos.push("taça:" + r); ok(r[0] === r[1] && !/Metal/.test(r[1]), "Taça: placar " + r[0] + ", lance " + r[1]); }
  // seleção
  { const r = b.ev(`(()=>{const k=S;S={mode:"nat",slots:[],nat:{gb:{n:"Itália"}}};const x=M258.meu();S=k;return x})()`); ok(r === "Itália", "seleção: " + r); }
  b.note = vistos.join(" "); return b;
};
