/* 343: três jeitos de jogar, ordens offline, rodada ao vivo e código de nomes. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("jeito");
  b.tap("mode", d => d.v === "carr"); b.tap("cPais", d => d.v === "BR"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec");
  if (!/Código de nomes/.test(b.html()) && b.scr() === "cnew") b.fail("nomes", "sem código de nomes na carreira nova");
  if (b.scr() !== "setup") b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b;
  for (let i = 0; i < 30 && b.scr() !== "hub"; i++) if (!L.step(b)) break;
  for (let i = 0; i < 12 && !b.has("prep"); i++) { if (b.has("wkSkip")) b.tap("wkSkip"); else if (!L.step(b)) break; }
  /* simular pelo Início, um toque por jogo */
  b.ev("J343.set(0);render()"); if (!b.has("j3Sim")) { b.fail("simular", "sem o botão no Início"); return b; }
  let n = 0, toques = 0; const p0 = b.ev("S.car.played");
  for (let i = 0; i < 400 && b.ev("S.car.played") < p0 + 12; i++) { if (b.has("j3Sim")) { b.tap("j3Sim"); toques++; n++; if (b.scr() !== "sumula") b.fail("simular", "foi pra " + b.scr()); else if (!/Partida simulada/.test(b.html())) b.fail("simular", "súmula sem aviso"); } else { if (!L.step(b)) break; toques++; } b.flush(); }
  if (n < 10) b.fail("simular", "só simulou " + n);
  const porJogo = +(toques / n).toFixed(1);
  for (let i = 0; i < 40 && !(b.scr() === "hub" && (b.has("prep"))); i++) { if (b.has("wkSkip")) b.tap("wkSkip"); else if (b.scr() === "sumula") b.tap("cont"); else if (!L.step(b)) break; }
  const r = b.ev(`(()=>{const R={err:[]},E=m=>R.err.push(m);const at=o=>{for(let i=0;i<5&&!M;i++);};
   /* telas e escolha */
   prepJogo();scr="pre";ptab="adv";J343.set(0);let h=V.pre();if(!/Simular a partida/.test(h)||(h.match(/Ver as ordens/g)||[]).length!==1||/Jeito de jogar<\\/h3>/.test(h))E("pré-jogo sem simular");if(/undefined|NaN/.test(h.replace(/<svg[\\s\\S]*?<\\/svg>/g,"").replace(/<h2>undefined/,"")))E("texto quebrado");
   J343.set(1);if(J343.jeito()!==1||M205.tqMode()!==0)E("Técnico ligou os lances");h=V.pre();if(!/data-act="kick"/.test(h)||/Simular a partida/.test(h))E("Técnico sem começar");
   J343.set(2);if(J343.jeito()!==2||!M205.tqMode())E("craque sem lances");
   h=V.j3ord();if(!/Ordens pro auxiliar/.test(h)||!/j3OrdSave/.test(h)||!/j3gr/.test(h))E("tela de ordens");
   /* ordens valem: placar igual depois dos 45 muda o plano */
   {const o=ordOf(S.car);o.rules=[{q:"emp",min:45,p:"posse"},{q:"perd",min:30,p:"area"},{q:"ganh",min:30,p:"retranca"}];let ok=0;for(let i=0;i<14;i++){const s0=JSON.stringify(S);J343.simula();let g=0;while(!M.done&&g++<60){ordRun(S,M);const F=M._ord,d=M.gf-M.ga;if(M.min>=45&&d===0&&!F.r[0])E("ordem do empate não saiu");if(F.r[0])ok++;stepTick(S,M);if(M.pkC||M.tqC)E("simulado parou pra lance");M.paused=null}S=JSON.parse(s0);if(!ok&&i===13)E("nunca empatou depois dos 45?")}}
   /* grave: chama ou resolve */
   {const s0=JSON.stringify(S);for(const gr of ["eu","aux"]){let ch=0;for(let i=0;i<60;i++){S=JSON.parse(s0);S.mz=6;ordOf(S.car).gr=gr;J343.simula();J343.segue();if(!M.done){ch++;if(scr!=="match"||M.paused!=="red")E("parou no lugar errado");clubAct("j3x","",{dataset:{}});M.paused=null;M.alert=null;let g=0;while(!M.done&&g++<9){M.paused=null;loop()}if(!M.done)E("não continuou depois de chamar")}}R[gr]=ch;if(gr==="eu"&&!ch)E("nunca chamou");if(gr==="aux"&&ch)E("auxiliar devia resolver")}S=JSON.parse(s0)}
   /* rodada ao vivo: o que aparece aos 90 é o que vai pra tabela */
   {const T=S.season;while(T.cal[T.step]&&T.cal[T.step].type!=="liga")T.step++;const ev=T.cal[T.step];prepJogo();clubAct("kick","",{dataset:{}});if(!ev.rl)E("rodada não armou");let ant=-1;for(const t of [0,30,60,90]){const X=RV343.agora(t,M.gf,M.ga),g=X.G.length;if(g<ant)E("gol sumiu");ant=g}
    let g=0;while(!M.done&&g++<200){M.paused=null;stepTick(S,M);if(M.pkC)M230.sim(M,"auto");if(M.tqC)M211.sim(M,"auto")}const X=RV343.agora(90,M.gf,M.ga);scr="match";const c=RV343.cartao();if(!/Rodada ao vivo/.test(c))E("sem cartão");
    seasonApply(T,S,M);const tb=standing(T);R.jogos=X.J.length;tb.forEach((q,i)=>{const w=X.tb.find(z=>z.n===q.name);if(w.pts!==q.pts||w.gf!==q.gf||w.ga!==q.ga)E("tabela diferente do ao vivo: "+q.name)});if(X.tb.findIndex(z=>z.me)!==tb.findIndex(z=>z.me))E("posição diferente");if(ev.rl)E("sobrou rodada armada")}
   /* código de nomes: ida e volta, nesta carreira e na próxima */
   {const car=S.car,a=car.world[0][0].n,b2=car.world[1][0].n;const txt=MC343.lista("BR");if(txt.split("\\n").filter(x=>x.includes(" = ")).length!==80)E("lista incompleta");
    const P=MC343.daLista("BR",txt.replace(a+" = ",a+" = Clube Um Teste").replace(b2+" = ",b2+" = Clube Dois Teste"));const q=MC343.aplica(P,car);if(q.q!==2)E("não marcou as trocas: "+JSON.stringify(q));if(car.edQ[a]!=="Clube Um Teste")E("troca errada");
    const cod=MC343.exporta(car);localStorage.removeItem("elastico-mundo");if(mkWorld("BR").flat().some(c=>c.n==="Clube Um Teste"))E("pacote não saiu");const l=MC343.le("oi, olha: "+cod);if(l.err)E("código não abriu: "+l.err);else{MC343.aplica(l.P,null);const W=mkWorld("BR").flat().map(c=>c.n);if(!W.includes("Clube Um Teste")||!W.includes("Clube Dois Teste")||W.includes(a))E("carreira nova sem os nomes")}
    if(MC343.puro(mkWorld)("BR").flat().some(c=>c.n==="Clube Um Teste"))E("nome trocado no mundo de fábrica");if(MC343.le("ELM-lixo").err==null)E("aceitou lixo");
    Object.keys(car.edQ).forEach(o=>edRen(S,o,car.edQ[o]));car.edQ={};const m=MC343.mapa(car);if(m[a]!=="Clube Um Teste")E("perdeu a troca depois da virada");if(MC343.aplica(P,car).q!==0)E("marcou de novo o que já trocou");
    if(mkWorld("BR").flat().some(c=>/^(Grêmio|Operário)\\b/.test(c.n)))E("ainda tem Grêmio ou Operário");localStorage.removeItem("elastico-mundo")}
   J343.set(2);M=null;scr="hub";return R})()`);
  b.note = JSON.stringify(Object.assign({ porJogo }, r)); [...new Set(r.err)].slice(0, 10).forEach(e => b.fail("jeito", e)); return b;
};
