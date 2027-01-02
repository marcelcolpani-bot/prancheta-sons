/* 359: tela de elenco: visões, filtros, ordem, ficha com abas, troca de relacionados, cartões guardados e líderes da liga. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("elenco"), falta = (c, m) => { if (!c) b.fail("elenco", m); };
  b.tap("mode", d => d.v === "carr"); b.tap("cPais", d => d.v === "BR"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec");
  if (b.scr() !== "setup") b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b;
  let n = 0; for (let i = 0; i < 1500 && n < 6 && !b.errors.length; i++) { if (!L.step(b)) break; n = b.ev("S&&S.car&&S.car.played||0"); }
  for (let i = 0; i < 60 && b.scr() !== "hub"; i++) if (!L.step(b)) break;
  const r = b.ev(`(()=>{const R={err:[]},E=(c,m)=>{if(!c)R.err.push(m)};if(S.base)restoreBase(S);const sq=squad(S),y=S.car.year,A=S.season.tab.slice(1).flatMap(r=>r.team?r.team.roster.slots:[]);
   const so=(L,k)=>L.reduce((a,p)=>a+(p.ss&&p.ss.y===y&&p.ss[k]||0),0);R.am=so(A,"am");R.meu=so(sq,"am");R.sh=so(sq,"sh");R.n=S.car.played;
   E(R.sh>0,"chutes não guardados");E(R.am>20,"amarelos dos rivais: "+R.am);E(sq.some(p=>(p.u5||[]).length),"últimas notas");E(sq.every(p=>!p.u5||p.u5.length<=5),"mais de 5 notas");
   sq.forEach(p=>{E((p.yc||0)<R359.su(),"amarelos pendentes demais")});
   htab="elenco";scr="hub";rsel=null;const par=h=>(h.match(/<div/g)||[]).length===(h.match(/<\\/div>/g)||[]).length;
   E359.VS.forEach(v=>{clubAct("e9V",v[0],{});let h=V.hub();E((h.match(/class="e9L c\\d" data-act="rSel"/g)||[]).length===sq.length,"linhas em "+v[0]);E(par(h)&&!/undefined|NaN/.test(h.slice(h.indexOf('class="card e9"'))),"html "+v[0]);
     v[2].forEach(c=>{clubAct("e9S",c[0],{});const ids=[...V.hub().matchAll(/class="e9L c\\d" data-act="rSel" data-id="(\\d+)"/g)].map(m=>sq.find(p=>p.id===+m[1])),q=ids.map(c[3]);E(q.every((x,i)=>!i||(c[0]==="ct"?q[i-1]<=x:q[i-1]>=x)),"ordem "+c[0]);clubAct("e9S",c[0],{})})});
   const p=sq[2];p.yc=R359.su()-1;p.unav=0;const g=sq[4];g.unav=2;g.why="suspenso";let h=V.hub();E(/data-act="e9F" data-v="pen"/.test(h)&&/data-act="e9F" data-v="sus"/.test(h),"filtros");clubAct("e9F","pen",{});h=V.hub();E((h.match(/class="e9L c\\d" data-act="rSel"/g)||[]).length===sq.filter(q=>!(q.unav>0)&&(q.yc||0)>=R359.su()-1).length,"filtro pendurados");clubAct("e9F","",{});
   rsel=p.id;["res","num","atr","mais"].forEach(t=>{clubAct("e9t",t,{});const h=V.hub();E(/id="selF"/.test(h)&&par(h)&&!/undefined|NaN/.test(h.slice(h.indexOf('id="selF"'))),"ficha "+t);if(t==="res")E(/Pendurado: o próximo amarelo/.test(h),"aviso de pendurado")});
   sq.forEach(q=>{rsel=q.id;["res","num","atr"].forEach(t=>{clubAct("e9t",t,{});const h=rosterH();E(!/undefined|NaN/.test(h)&&par(h),"ficha de "+q.name+" "+t)})});
   rsel=sq[0].id;clubAct("e9N","1",{});E(rsel===sq[1].id,"próximo jogador");clubAct("e9X","",{});E(rsel===null,"voltar pra lista");
   htab="tab";["g","a","n","am","vm"].forEach(k=>{clubAct("l9",k,{});const h=V.hub();E((h.match(/class="card e9 e9l"/g)||[]).length===1&&!/<h3>Artilharia<\\/h3>/.test(h)&&par(h),"líderes "+k)});clubAct("l9","am",{});E((V.hub().match(/class="e9R/g)||[]).length>=5,"líderes de amarelos vazio");
   htab="elenco";rsel=null;const o=(S.res||[])[0];R.o=o&&o.id;R.b=S.bench.filter(Boolean).slice(-1)[0].id;go("hub");htab="elenco";render();
   return R})()`);
  r.err.slice(0, 6).forEach(e => falta(false, e)); if (b.errors.length) return b;
  if (r.o) { b.click({ act: "rSel", id: String(r.o) }); if (b.has("e9T")) { b.tap("e9T"); b.tap("rSel", d => +d.id === r.b); falta(b.ev(`S.bench.some(p=>p&&p.id===${r.o})&&S.res.some(p=>p.id===${r.b})`), "troca pela ficha"); } }
  /* o ano guarda cartões e nota na história */
  const h = b.ev(`(()=>{const y=S.car.year;carEnd(S);const H=squad(S).map(p=>(p.hy||[]).find(h=>h[0]===y)).filter(Boolean);return [H.length,H.filter(x=>x.length===8).length]})()`);
  falta(h[0] > 0 && h[1] > 5, "história do ano: " + h); b.note = `${r.n} jogos: ${r.sh} chutes, ${r.meu} amarelos seus e ${r.am} dos rivais`; return b;
};
