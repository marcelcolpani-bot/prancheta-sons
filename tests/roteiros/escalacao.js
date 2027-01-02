/* 355: desfalques no automático (trocar, desfazer, voltar, perguntar se mudou) e formações salvas (criar, aplicar, editar, renomear, excluir). */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("escalacao");
  b.tap("mode", d => d.v === "carr"); b.tap("cPais", d => d.v === "BR"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec");
  if (b.scr() !== "setup") b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b;
  for (let i = 0; i < 30 && b.scr() !== "hub"; i++) if (!L.step(b)) break;
  while (b.has("drawOk") || b.has("spon")) { if (b.has("drawOk")) b.tap("drawOk"); else b.tap("spon"); }
  const falta = (c, m) => { if (!c) b.fail("escalação", m); };
  /* elenco de 25: reforça fora da lista com um de cada posição */
  b.ev(`(()=>{const u=new Set(squad(S).map(p=>p.id));S.res=S.res||[];["GOL","ZAG","LAT","VOL","MEI","PON","ATA"].forEach((ps,i)=>{const m=JSON.parse(JSON.stringify(squad(S).find(p=>p.pos[0]===ps)||squad(S).find(p=>canPlay(p,ps))));m.id=900000+i;m.name="Fora "+ps;m.short="Fora "+ps;m.pos=[ps];m.unav=0;S.res.push(m)});saveBase(S);S.car.pre={y:1,w:6};htab="jogo";render()})()`);
  const est = () => b.ev(`JSON.stringify([S.slots.map(z=>z.p&&z.p.id),S.bench.map(p=>p&&p.id).sort(),S.res.map(p=>p.id).sort()])`);
  const conta = () => b.ev(`(()=>{const q=squad(S).map(p=>p.id);return q.length===new Set(q).size?q.length:-1})()`);
  const n0 = conta();
  for (let vez = 0; vez < 12; vez++) {
    const e0 = est();
    const sus = b.ev(`(()=>{const t=S.slots.map((z,i)=>i).sort(()=>Math.random()-.5).slice(0,1+${vez}%3),L=t.map(i=>S.slots[i].p);if(${vez}%4===3&&S.bench[0])L.push(S.bench[0]);L.forEach(p=>{p.unav=1;p.why=${vez}%2?"suspenso":"lesão"});htab="jogo";render();return L.map(p=>p.id)})()`);
    falta(/desfalques? no próximo jogo/.test(b.html()), "a barra não avisou do desfalque");
    falta(!!b.tap("sbMenu") && b.has("sbAuto") && b.has("sbMan"), "tocar na barra não abriu as duas opções");
    b.tap("sbAuto");
    falta(b.scr() === "hub" && b.ev("htab") === "jogo", "saiu do menu central");
    falta(b.ev(`S.slots.every(z=>z.p&&(!(z.p.unav>0)||!S.res.concat(S.bench).some(p=>p&&!(p.unav>0)&&canPlay(p,z.pos))))`), "sobrou suspenso entre os titulares, caso " + vez);
    falta(conta() === n0, "jogador sumiu ou dobrou na troca");
    falta(/no lugar de/.test(b.html()), "não mostrou quem entrou no lugar de quem");
    falta(b.ev(`S.slots.filter((z,i)=>z.p.id!==${JSON.stringify(JSON.parse(e0)[0])}[i]).every(z=>canPlay(z.p,z.pos)||!S.res.concat(S.bench).some(p=>p&&!(p.unav>0)&&canPlay(p,z.pos)))`), "entrou alguém fora de posição com opção melhor");
    if (vez % 3 === 0) { b.tap("sbUndo"); falta(est() === e0, "desfazer não voltou igual: " + e0 + " / " + est()); b.tap("sbMenu"); if (!b.has("sbAuto")) b.tap("sbMenu"); b.tap("sbAuto"); }
    if (b.ev(`S.slots.some(z=>z.p.unav>0)`)) { falta(/Ninguém disponível joga/.test(b.html()), "ficou suspenso em campo sem avisar"); b.ev(`(()=>{squad(S).forEach(p=>{p.unav=0;p.why=""});S.car.sbA=[];ESC355.zera();render()})()`); continue; }
    /* muda a vaga no meio do caminho */
    const mexe = vez % 4 === 2; let novo = null;
    if (mexe) novo = b.ev(`(()=>{const e=S.car.sbA.find(x=>x.st.some(s=>s.k==="s")),s=e.st.find(s=>s.k==="s"),o=squad(S).find(p=>p.id===e.o),k=S.slots.findIndex((z,i)=>i!==s.i&&z.pos!=="GOL"&&s.pos!=="GOL");if(k<0)return null;const a=S.slots[k].p;S.slots[k].p=S.slots[s.i].p;S.slots[s.i].p=a;saveBase(S);return [e.o,a.id]})()`);
    b.ev(`(()=>{squad(S).forEach(p=>{p.unav=0;p.why=""});htab="jogo";render()})()`);
    falta(/está (liberado|recuperado)/.test(b.html()), "não avisou que ficou livre");
    for (let g = 0; g < 9 && b.has("sbVolta"); g++) {
      const id = b.btns().find(x => x.ds.act === "sbVolta").ds.id; b.tap("sbVolta", d => d.id === id);
      if (b.has("sbSim")) { falta(mexe, "perguntou sem ter mudado nada"); const a = est(); if (vez % 8 === 2) { b.tap("sbNao"); falta(est() === a, "deixar como está mexeu no time"); } else { b.tap("sbSim"); falta(b.ev(`[...S.slots.map(z=>z.p),...S.bench].some(p=>p&&p.id===${id})`), "confirmei e ele não voltou"); } }
      else if (novo && +id === novo[0]) b.fail("escalação", "desfez minha mudança sem perguntar");
    }
    falta(conta() === n0, "elenco mudou de tamanho na volta");
    if (!mexe) falta(JSON.parse(est())[0].join() === JSON.parse(e0)[0].join(), "a volta não deixou o time como era, caso " + vez);
    b.ev(`(()=>{S.car.sbA=[];render()})()`);
  }
  /* sem ninguém de fora: diz que não deu e não quebra */
  b.ev(`(()=>{const r=S.res;S._r=r;S.res=[];const g=S.slots.find(z=>z.pos==="GOL").p;S._b=S.bench;S.bench=S.bench.map(p=>p&&p.pos[0]==="GOL"?null:p);g.unav=1;g.why="suspenso";saveBase(S);ESC355.zera();render()})()`);
  b.tap("sbMenu"); b.tap("sbAuto"); falta(/Ninguém disponível joga de goleiro/.test(b.html()), "não avisou que falta goleiro");
  b.ev(`(()=>{S.res=S._r;S.bench=S._b;delete S._r;delete S._b;squad(S).forEach(p=>{p.unav=0;p.why=""});saveBase(S);S.car.sbA=[];ESC355.zera();render()})()`);
  /* ---------- formações salvas ---------- */
  b.tap("htab", d => d.v === "elenco"); falta(!!b.tap("fmAba"), "não achei a aba Formações salvas");
  const tit = est(); b.tap("fmJa"); b.tap("fmNv"); falta(b.has("fmSv"), "montar nova não abriu o editor");
  b.tap("fmEn", d => d.v === "res"); b.tap("fmFo", d => d.v === "4-3-3"); b.tap("fmPn", d => d.v === "retranca");
  for (let i = 0; i < 11; i++) { const vazio = b.btns().find(x => x.ds.act === "fmSl" && /vazio/.test(x.raw)); if (!vazio) break; b.click(vazio.ds); if (!b.has("fmPl")) b.tap("fmMais"); b.tap("fmPl"); }
  b.tap("fmSv"); falta(b.ev("S.car.fms.length") === 2, "não salvou a segunda formação"); falta(est() === tit, "montar uma formação mexeu no time de agora");
  for (let i = 0; i < 30; i++) b.ev(`(()=>{const f=JSON.parse(JSON.stringify(S.car.fms[0]));f.id=100+${i};f.n="Extra ${i}";S.car.fms.push(f)})()`);
  b.ev("render()"); falta(b.btns().filter(x => x.ds.act === "fmEd").length === 32, "tem limite de formações"); b.ev("(()=>{S.car.fms=S.car.fms.slice(0,2);render()})()");
  /* aplica no pré-jogo */
  b.ev(`(()=>{S.car.tr=S.car.tr;htab="jogo";render()})()`); b.tap("prep"); falta(b.scr() === "pre" && b.has("fmUse"), "o pré-jogo não mostra as formações (" + b.scr() + ")");
  const alvo = b.ev("S.car.fms[1].ids"); b.tap("fmUse", d => d.id === String(b.ev("S.car.fms[1].id")));
  falta(b.ev(`S.form==="4-3-3"&&planOf(S.ins)==="retranca"&&S.slots.every((z,i)=>z.p.id===S.car.fms[1].ids[i])`), "não aplicou a formação inteira"); falta(conta() === n0, "elenco mudou ao aplicar");
  falta(b.ev(`(()=>{const a=prof(S);return Math.abs(a.ATK-M.p0.ATK)<1e-9})()`), "o pré-jogo ficou com a força do time antigo");
  /* suspenso, machucado e vendido: avisa e troca só aquele */
  const r = b.ev(`(()=>{const f=S.car.fms[0],[a,c,d]=f.ids.slice(1,4);const P=squad(S);P.find(p=>p.id===a).unav=1;P.find(p=>p.id===a).why="suspenso";P.find(p=>p.id===c).unav=2;P.find(p=>p.id===c).why="lesão";dropP(S,d);render();return [a,c,d]})()`);
  b.tap("fmUse", d => d.id === String(b.ev("S.car.fms[0].id"))); const h = b.html();
  falta(/suspenso, 1 jogo/.test(h) && /machucado, 2 jogos/.test(h) && /não está mais no elenco/.test(h), "não avisou suspenso, machucado e vendido");
  falta(b.ev(`S.slots.every(z=>z.p&&!(z.p.unav>0))`), "aplicou com desfalque em campo");
  const antes = b.ev("S.slots.map(z=>z.p.id)"); const tr = b.btns().find(x => x.ds.act === "fmTr");
  if (tr) { b.click(tr.ds); const dep = b.ev("S.slots.map(z=>z.p.id)"); falta(dep.filter((x, i) => x !== antes[i]).length === 1, "trocar um mexeu em mais gente"); falta(dep.includes(+tr.ds.id), "a troca não pôs quem eu escolhi"); } else b.fail("escalação", "sem opção de troca para quem não pode");
  falta(conta() === n0 - 1, "elenco errado depois da troca");
  b.tap("fmUse", d => d.id === "ant"); b.tap("kick"); falta(b.scr() === "match", "não começou o jogo"); for (let i = 0; i < 60 && b.scr() !== "hub"; i++) if (!L.step(b)) break;
  b.ev(`(()=>{if(scr!=="hub")go("hub");htab="elenco";render()})()`); b.tap("fmAba");
  /* editar, renomear, excluir */
  const idx = b.ev("S.car.fms[1].id"); b.tap("fmEd", d => d.id === String(idx)); b.tap("fmFo", d => d.v === "4-4-2"); for (let i = 0; i < 11; i++) { const vz = b.btns().find(x => x.ds.act === "fmSl" && /vazio/.test(x.raw)); if (!vz) break; b.click(vz.ds); if (!b.has("fmPl")) b.tap("fmMais"); b.tap("fmPl"); } b.tap("fmSv");
  falta(b.ev("S.car.fms[1].form") === "4-4-2" && b.ev("S.car.fms.length") === 2, "editar não guardou");
  b.tap("fmRn", d => d.id === String(idx)); b.click({ act: "fmRk", id: String(idx), v: "Reservas <b>da</b> copa" }); falta(b.ev("S.car.fms[1].n") === "Reservas bda/b copa", "renomear: " + b.ev("S.car.fms[1].n"));
  b.tap("fmDl", d => d.id === String(idx)); falta(b.ev("S.car.fms.length") === 2, "excluiu sem perguntar"); b.tap("fmDk"); falta(b.ev("S.car.fms.length") === 1, "não excluiu"); falta(conta() > 0, "excluir mexeu no elenco");
  /* salva e volta */
  falta(b.ev(`(()=>{save();const d=loadSave("carr");return d.S.car.fms.length===1&&d.S.car.fms[0].ids.length===11})()`), "a formação não ficou no save");
  return b;
};
