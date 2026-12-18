/* Lote 1 (mundo vivo): os outros jogos da liga têm mando, fase e desfalques.
   Joga duas temporadas curtas e mede os jogos entre outros clubes. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("mundo-vivo"); b.check("no início");
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "1"); b.tap("cClub"); b.tap("cTec"); b.tap("len", d => d.v === "curta");
  b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b;
  b.ev("window.__mv={h:0,d:0,a:0,g:0,n:0,inj:0};{const _s=simLg;simLg=function(T,i,j,ev){const r=_s.apply(this,arguments);const aH=window.lgHomeA(T,ev,i,j),hg=aH?r[0]:r[1],vg=aH?r[1]:r[0];const m=window.__mv;m.n++;m.g+=r[0]+r[1];if(hg>vg)m.h++;else if(hg<vg)m.a++;else m.d++;if((T.tab[i].tmp&&T.tab[i].tmp.n>0))m.inj++;return r}}");
  b.ev("window.__ts={n:0,j:0,w:{}};{const _f=finish;finish=function(S,M){try{if(S&&S.car){const m=window.__ts;m.j++;m.tot=(m.tot||0)+M.log.filter(x=>/^(Troca|Lesão) no /.test(x.t)).length;(M.oppSubs||[]).forEach(x=>{m.n++;m.w[x.why]=(m.w[x.why]||0)+1})}}catch(e){}return _f.apply(this,arguments)}}");
  let n = 0;
  for (let i = 0; i < 16 && !b.errors.length && b.ev("(CS||S)&&(CS||S).car?(CS||S).car.year:9") <= 3; i++) n += L.play(b, 10, {});
  const m = b.ev("window.__mv");
  const p = k => Math.round(m[k] / Math.max(1, m.n) * 100);
  b.note = `${n} partidas; outros jogos: ${m.n}, mandante ${p("h")}% / empate ${p("d")}% / visitante ${p("a")}%, ${(m.g / Math.max(1, m.n)).toFixed(2)} gols por jogo, ${p("inj")}% com desfalque`;
  if (m.n < 100) b.fail("outros jogos", "poucos jogos medidos: " + m.n);
  if (p("h") < 38 || p("h") > 54) b.fail("mando", "vitória do mandante fora da faixa: " + p("h") + "%");
  if (p("h") <= p("a") + 5) b.fail("mando", "mandante não leva vantagem");
  if (m.g / m.n < 2.2 || m.g / m.n > 3.2) b.fail("gols", "gols por jogo fora da faixa");
  if (!m.inj) b.fail("desfalques", "nenhum clube com desfalque");
  const ts = b.ev("window.__ts");
  b.note += `; trocas táticas do rival: ${ts.n} em ${ts.j} jogos (${Object.entries(ts.w).map(([k, v]) => v + "x " + k.split(":")[0].slice(0, 28)).join("; ")})`;
  const tc = b.ev("(()=>{const car=(CS||S).car;const P=car.tcp||{},ids=Object.keys(P);const moved=ids.filter(i=>P[i].h.length>=2).length,fired=ids.filter(i=>P[i].h.some(h=>h.why==='fire')).length,dv=new Set((car.world[car.div]||[]).map(c=>c.n)),own=ids.reduce((a,i)=>a+P[i].h.filter(h=>h.why==='fire'&&dv.has(h.c)).length,0);return {fl:car.fl||{},own,n:ids.length,free:(car.tcf||[]).length,moved,fired,yr:car.year,ex:ids.filter(i=>P[i].h.length>=2).slice(0,3).map(i=>P[i].n+': '+P[i].h.map(h=>h.c+(h.why?'*':'')).join(' > '))}})()");
  b.note += `; demissões por ano na sua divisão: ${JSON.stringify(tc.fl)}; trocas do rival por jogo (total): ${(ts.tot / Math.max(1, ts.j)).toFixed(1)}; técnicos: ${tc.own} demissões na sua divisão, ${tc.n} no mundo, ${tc.fired} demitidos, ${tc.moved} já trocaram de clube, ${tc.free} livres em ${tc.yr - 1} temporadas. Ex.: ${tc.ex.join(" | ")}`;
  if (!tc.n) b.fail("técnicos", "nenhum técnico criado");
  { const v = Object.entries(tc.fl).filter(([y]) => +y < tc.yr).map(([, n]) => n); if (v.some(n => n < 4 || n > 22)) b.fail("técnicos", "demissões por ano fora da faixa 4-22: " + v.join(", ")); }
  if (tc.fired < (tc.yr - 1) * 2) b.fail("técnicos", "poucas demissões: " + tc.fired);
  if (tc.fired > (tc.yr - 1) * 14) b.fail("técnicos", "demissões demais: " + tc.fired);
  if (ts.j > 20 && ts.n < ts.j * 0.5) b.fail("técnico rival", "trocas táticas raras demais: " + ts.n + " em " + ts.j + " jogos");
  if (ts.n > ts.j * 4) b.fail("técnico rival", "trocas demais");
  return b;
};
