/* 23/dez: feedback da Copa no Jogo Rápido. Sai e continua em toda súmula e pré-jogo sem repetir jogo nem pular fase, dois botões no fim,
   nada de "undefined", artigo certo, pênalti nos dois lados e seleções campeãs fortes. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("copa-rapida"), ok = (c, m) => { if (!c) b.fail("copa-rapida", m); };
  let copas = 0, saidas = 0, maior = 0;
  for (let c = 0; c < 6 && !b.errors.length; c++) {
    if (!c) { b.tap("mode", d => d.v === "copa"); if (b.scr() !== "setup") b.tap("go", d => d.to === "setup"); }
    ok(b.scr() === "setup", "não abriu a montagem: " + b.scr());
    b.tap("startDraft"); if (!L.draft(b)) return b;
    let ant = -1, fim = false;
    for (let j = 0; j < 9 && !fim; j++) {
      ok(b.scr() === "pre", "esperava pré-jogo: " + b.scr());
      const pos = b.ev("S.grp.done?3+S.stage:S.grp.round"); ok(pos === ant + 1, `passo ${ant} foi pra ${pos}`); ant = pos;
      ok(b.has("cpSair"), "pré-jogo sem Salvar e sair");
      if (j % 2) { b.tap("cpSair"); ok(b.scr() === "home", "não saiu"); b.tap("resumeSave", d => d.v === "copa"); ok(b.ev("S.grp.done?3+S.stage:S.grp.round") === pos, "voltou em outro jogo"); saidas++; }
      for (let k = 0; k < 900 && b.scr() !== "sumula"; k++) if (!L.step(b)) break;
      ok(b.scr() === "sumula", "não chegou na súmula: " + b.scr()); const h = b.html();
      ok(!/undefined|NaN/.test(h), "undefined na súmula: " + (h.match(/.{60}(undefined|NaN).{40}/) || [""])[0]);
      ok(!/\b(o|do|no|ao) (Bélgica|Alemanha|Itália|França|Espanha|Argentina|Inglaterra|Holanda|Croácia|Hungria)\b/i.test(h.replace(/<[^>]+>/g, " ")), "artigo errado");
      if (b.has("cont")) { ok(b.has("cpSair"), "súmula sem Salvar e sair"); if (j % 2) b.tap("cont"); else { b.tap("cpSair"); ok(b.scr() === "home", "não saiu da súmula"); b.tap("resumeSave", d => d.v === "copa"); saidas++; } }
      else { fim = true; maior = Math.max(maior, pos); let t = b.html(); if (!b.has("cpOutra")) { for (let k = 0; k < 6 && !b.has("cpOutra"); k++) if (!L.step(b)) break; t = b.html(); }
        ok(b.has("cpOutra") && /Jogar outra Copa/.test(t) && /Voltar ao menu/.test(t), "faltam os dois botões no fim: " + b.scr()); ok(!/Jogar de novo/.test(t), "botão antigo no fim");
        if (c === 5) { b.tap("go", d => d.to === "home"); ok(b.scr() === "home", "não voltou ao menu"); } else b.tap("cpOutra"); }
    }
    ok(fim, "a Copa não acabou"); copas++;
  }
  // pênalti dos dois lados, em 5 escolhas cada
  b.tap("mode", d => d.v === "copa"); if (b.scr() !== "setup") b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b;
  const r = JSON.parse(b.ev(`(()=>{const M0=M,O=M.opp,o={us:0,th:0,g:0,d:0};
    for(let n=0;n<6000&&(o.us<60||o.th<60);n++){const X=startMatch(S,O);M=X;X.min=30;X.ev=X.ev||[];const us=n%2===0;us?attack(S,O,prof(S),prof(O),X,true,30):attack(O,S,prof(O),prof(S),X,false,30);
      if(X.pkC){const c=X.pkC,g=X.ga;c.us?o.us++:o.th++;M230.sim(X,"auto");if(!c.us){X.ga>g?o.g++:o.d++}if(X.pkC)o.preso=1}}M=M0;return JSON.stringify(o)})()`));
  // campeão: a final vencida também fecha com os dois botões
  b.ev("S.grp.done=true;S.stage=3;S.used=[];M=startMatch(S,mkOpp(3,[]));M.label=STAGES[3];go('pre')");
  for (let k = 0; k < 900 && b.scr() !== "sumula"; k++) { if (b.scr() === "match") b.ev("if(M&&!M.done&&M.gf<9)M.gf=9"); if (!L.step(b)) break; }
  ok(b.scr() === "sumula" && b.ev("M.gf>M.ga"), "não venceu a final do teste"); for (let k = 0; k < 6 && !b.has("cpOutra"); k++) if (!L.step(b)) break;
  ok(b.has("cpOutra"), "campeão sem os dois botões: " + b.scr()); ok(!/undefined/.test(b.html()), "undefined no fim do campeão");
  ok(r.us > 0 && r.th > 0 && !r.preso, "pênalti não abriu dos dois lados: " + JSON.stringify(r)); ok(r.g > 0 && r.d > 0, "defesa sem os dois resultados: " + JSON.stringify(r));
  // campeãs entre as mais fortes
  const top = JSON.parse(b.ev(`JSON.stringify(TEAMS.slice().sort((a,b)=>b[2]-a[2]).slice(0,25).map(t=>t[0]+" "+t[1]))`));
  ok(top.slice(0, 3).some(x => /Brasil.*1970|1970.*Brasil/.test(x)), "Brasil 1970 fora do topo: " + top.slice(0, 5).join(", "));
  b.note = `${copas} Copas, ${saidas} saídas e voltas, foi até o passo ${maior}, pênaltis ${JSON.stringify(r)}`;
  return b;
};
