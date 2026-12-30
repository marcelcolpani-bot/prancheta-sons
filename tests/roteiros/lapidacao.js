/* sketches 128 e 129: habilidades, encaixe, gritos, termômetro, mentor, rivais vivos, sorteio, nesta semana, planejador, honra. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("lapidacao"); const n = [];
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec"); b.tap("go", d => d.to === "setup"); b.tap("startDraft");
  if (!L.draft(b)) return b; L.step(b);
  b.ev("TC=false;typeof TU2!=='undefined'&&(TU2=false)");
  // habilidades: todo mundo tem altura/pé, os bons têm habilidade
  const hb = b.ev("(()=>{const sq=squad(S);return {n:sq.filter(p=>habOf(p).length).length,alt:sq.every(p=>hgtOf(p)>=160&&hgtOf(p)<=205),pe:sq.every(p=>FTN[footOf(p)])}})()");
  if (!hb.alt || !hb.pe) b.fail("ficha", "altura/pé faltando"); n.push("com habilidade " + hb.n);
  // efeito: habilidade sobe o número do time e volta ao normal depois
  const ef = b.ev("(()=>{const s=S.slots.find(z=>z.p&&z.pos!=='GOL'),p=s.p,o=p.chx;p.chx=['fin1'];const a=JSON.stringify(p.a),f1=prof(S).fin;p.chx=[];const f0=prof(S).fin;const ok=JSON.stringify(p.a)===a;p.chx=o;return {up:f1>f0,ok}})()");
  if (!ef.up) b.fail("efeito", "habilidade não mexeu no time"); if (!ef.ok) b.fail("efeito", "atributo não voltou");
  // ficha mostra físico e encaixe
  const fh = b.ev("fichaH(squad(S)[0])"); if (!/Físico:/.test(fh) || !/Encaixe no seu plano/.test(fh)) b.fail("ficha", "sem físico/encaixe");
  // treino de habilidade
  b.ev("(()=>{const p=squad(S).find(x=>habOf(x).length<HABMAX&&x.pos[0]!=='GOL'&&HABK.some(k=>HAB[k].ps.includes(x.pos[0])&&!habOf(x).includes(k)&&E340.apto(x,k)));window.__hp=p.id;habTrain(p.id,HABK.find(k=>HAB[k].ps.includes(p.pos[0])&&!habOf(p).includes(k)&&E340.apto(p,k)))})()");
  if (!b.ev("!!squad(S).find(p=>p.id===window.__hp).chT")) b.fail("treino", "não começou o treino de habilidade");
  // planejador e termômetro e mentores
  b.ev("htab='plnj';render()"); if (!/Planejador de elenco/.test(b.html())) b.fail("planejador", "não abriu");
  b.ev("htab='car';render()"); const hc = b.html(); if (!/Torcida/.test(hc) || !/Mentores/.test(hc)) b.fail("clube", "sem termômetro ou mentores");
  b.ev("S.car.hall=(S.car.hall||[]).concat([{n:'Velho Ídolo',pos:'ATA',club:S.car.me,y:1,t:2,nt:0,why:'aposentou'}]);S.car.cash+=1e9;render()");
  b.click({ act: "mentH", v: "Velho Ídolo" }); if (!b.ev("(S.car.ment||[]).length===1")) b.fail("mentor", "não contratou");
  b.ev("htab='jogo';render()");
  // joga a temporada e confere o resto
  let shouted = 0, honra = 0;
  for (let g = 0; g < 2600 && b.ev("S.car.year") < 2; g++) {
    if (b.scr() === "match") { const live = b.ev("M&&!M.done&&!fx"); if (live && !shouted) { b.ev("window.__pz=M.paused;M.paused='p1';render()"); if (b.has("shout")) { b.click({ act: "shout", v: ["inc", "cob", "up"][shouted % 3] }); if (b.ev("!!(M.shP&&Object.keys(M.shP).length&&M.sh)")) shouted++; } b.ev("M.paused=window.__pz;render()"); } }
    if (b.scr() === "hub" && b.has("drawOk")) { n.push("sorteio"); b.tap("drawOk"); continue; }
    if (b.ev("typeof M!=='undefined'&&M&&M.pr&&M.pr.k==='honra'")) honra++;
    if (!L.step(b)) break;
  }
  const ws = b.ev("({rv:Object.keys(S.car.rv||{}).length,news:(S.car.bibN||[]).filter(t=>/técnico|demite|balança|Cadeira|presidente|inaugura|CT novo|investe|renova/.test(t)).length,fl:(S.car.fanL||[]).length,fam:S.car.fam&&S.car.fam.v})");
  if (!shouted) b.fail("gritos", "nunca apareceu o botão de grito"); if (!ws.fl) b.fail("torcida", "termômetro sem motivo registrado");
  if (!ws.rv) b.fail("rivais", "nenhum rival acompanhado");
  n.push("gritos " + shouted, "rivais " + ws.rv, "notícias de rival " + ws.news, "torcida " + ws.fl, "familiaridade " + ws.fam);
  // honra: força um cenário
  const hr = b.ev("(()=>{const M0={win:false,gf:1,ga:1,pens:'3 a 4',label:'Estadual, Semifinal',opp:{name:'X',slots:S.slots.map(z=>({p:{ovr:(z.p?z.p.ovr:70)+10}}))},gone:[],stats:{}};const r=prTopic(S,M0,false);return r&&r[0]})()");
  if (hr !== "honra") b.fail("imprensa", "eliminação honrosa não virou honra: " + hr);
  b.note = n.join(", ");
  return b;
};
