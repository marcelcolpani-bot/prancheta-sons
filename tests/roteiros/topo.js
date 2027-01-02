/* 358: ficar no topo dá trabalho. Aumento depois de título, reserva bom, ídolo veterano e clube rico. Só na Carreira offline. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("topo"), falta = (c, m) => { if (!c) b.fail("topo", m); };
  b.tap("mode", d => d.v === "carr"); b.tap("cPais", d => d.v === "BR"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec");
  if (b.scr() !== "setup") b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b;
  for (let i = 0; i < 30 && b.scr() !== "hub"; i++) if (!L.step(b)) break;
  while (b.has("drawOk") || b.has("spon")) { if (b.has("drawOk")) b.tap("drawOk"); else b.tap("spon"); }
  const r = b.ev(`(()=>{const R={err:[]},E=(c,m)=>{if(!c)R.err.push(m)};const _rd=render;const car=S.car;
   if(S.base)restoreBase(S);squad(S).forEach((p,i)=>{p.gs=30;p.ct=3;p.pf="A";p.age=26;p.yrs=1;p.gp=10;p.cg=0;p.tit=0;wage(p)});car.ren=[];
   const h=o=>car.hist=[Object.assign({y:car.year,d:0,club:car.me,pos:5},o)];
   h({});E(!acAsk(S).length,"pediu aumento sem título");h({pos:1,club:"Outro"});E(!acAsk(S).length,"título de outro clube contou");
   h({pos:1});let A=acAsk(S);E(A.length===3&&A.every(x=>x.tit===1&&x.raise>=.1&&x.raise<=.4),"1 título: "+JSON.stringify(A));h({pos:1,kc:1,km:1});const A3=acAsk(S);E(A3.length===3&&A3[0].raise>A[0].raise,"3 títulos não pesam mais");
   squad(S).forEach(p=>{p.raiseY=car.year-1});E(!acAsk(S).length,"quem ganhou aumento pediu de novo");squad(S).forEach(p=>delete p.raiseY);
   car.ol={};E(!acAsk(S).some(x=>x.tit||x.vet),"valeu no online");car.ol=null;delete car.ol;
   /* veterano */
   const v=S.slots[4].p;v.age=33;v.yrs=7;v.dv=-2;A=acAsk(S);E(A.filter(x=>x.vet).length===1&&A.find(x=>x.vet).id===v.id,"veterano não pediu conversa");
   car.ren=A;car.phase="renov";car.cash=500;const t=V.renov();E((t.match(/data-act="t8V"/g)||[]).length===3&&(t.match(/data-act="t8Pr"/g)||[]).length===3&&!/renAll/.test(t)&&/Com acesso ou título/.test(t)&&!/Com o acesso, pede/.test(t),"tela de contratos");
   E((t.match(/<div/g)||[]).length===(t.match(/<\\/div>/g)||[]).length,"div aberta na tela de contratos");R.ids=A.map(x=>x.id);R.v=v.id;car.cash=0;E(/data-act="t8Pr"[^>]*disabled/.test(V.renov()),"prêmio sem dinheiro");car.cash=500;go("renov");return R})()`);
  r.err.forEach(e => falta(false, e)); if (b.errors.length) return b;
  const [x, y, z] = r.ids.filter(i => i !== r.v), w = i => b.ev(`wage(squad(S).find(p=>p.id===${i}))`), w0 = [x, y, z, r.v].map(w), c0 = b.ev("S.car.cash");
  b.tap("t8Pr", d => +d.id === x); falta(w(x) === w0[0] && b.ev("S.car.cash") < c0, "prêmio único");
  b.tap("renOk", d => +d.id === y); falta(w(y) > w0[1] * 1.09 && b.ev(`squad(S).find(p=>p.id===${y}).raiseY===S.car.year`), "aumento");
  b.tap("renNo", d => +d.id === z); falta(b.ev(`squad(S).find(p=>p.id===${z}).nra===1`), "recusa");
  falta(b.has("renGo") === undefined || !!b.btns().find(q => q.ds.act === "t8V"), "seguiu sem decidir o veterano");
  b.tap("t8V", d => +d.id === r.v && d.v === "g"); falta(Math.abs(w(r.v) / w0[3] - .7) < .01 && !b.ev("S.car.ren.length"), "mentor do grupo");
  const q = b.ev(`(()=>{const R={err:[]},E=(c,m)=>{if(!c)R.err.push(m)};const car=S.car,v=squad(S).find(p=>p.id===${r.v});car.phase="season";
   E(/Mentor do grupo/.test(fichaH(v)),"ficha sem o papel");
   /* mentor puxa o garoto do setor */
   const g=S.bench.find(p=>p&&p.pos[0]!=="GOL");g.age=19;g.pos=v.pos.slice();const e1=LES356.evo(S,g,true);v.ex=null;const e0=LES356.evo(S,g,true);E(e1>e0*1.1,"mentor não ajuda "+e1+" "+e0);
   /* último ano: se aposenta e a torcida responde */
   T358.vet(S,v,"a");const mc=car.world.flat().find(c=>c.n===car.me);mc.fans=1;v.gp0=300;v.gp=330;v.tit=4;const s0=svStr({S}),n0=(car.hall||[]).length;carGrow(S,40);E(!squad(S).some(p=>p.id===v.id)&&mc.fans>1.03,"não se aposentou "+mc.fans);E((car.hall||[]).length>n0&&car.hall.slice(-1)[0].why==="aposentou","fora da galeria");S=svParse(s0).S;
   /* reserva bom */
   squad(S).forEach(p=>{p.sad=false;p.age=26;p.pf="A";p.gp0=0;p.gp=9;p.unav=0;delete p.ex;delete p.arr;delete p.prM});const c2=S.car,rs=S.bench.find(p=>p&&p.pos[0]!=="GOL");c2.hist=[];c2.played=9;rs.gp=1;rs.age=32;const lv=T358.nivel(S);rs.ovr=Math.ceil(lv)+3;
   M=startMatch(S,evTeam(S,S.season,seasonEvent(S.season,S)));M.gf=M.ga=1;M.win=null;carRec(S,M);E(rs.sad&&rs.sadW==="joga pouco"&&rs.resY===c2.year,"reserva bom calado: "+c2.played+" "+rs.ovr+" "+lv);
   /* clube rico */
   squad(S).forEach(p=>{p.sad=false;p.pf="A";p.prV=null});c2.hist=[{y:1,d:0,club:c2.me,pos:1}];let ok=0;const st=svStr({S});for(let i=0;i<40&&!ok;i++){S=svParse(st).S;S.season.step=0;S.car.pre={y:S.car.year,w:1};S.car.asK="";S.car.bids=[];S.car.played=0;carTick(S);if((S.car.bids||[]).some(z=>z.rico&&z.wants))ok=1}E(ok,"clube rico não veio");
   const i=S.car.bids.findIndex(z=>z.rico),bd=S.car.bids[i],p=i>=0&&squad(S).find(z=>z.id===bd.id);if(p){htab="merc";mk.tab="bids";scr="hub";const H=V.hub();E(/data-act="t8C"/.test(H),"sem botão de cobrir");R.i=i;R.p=p.id;R.w=wage(p);go("hub");htab="merc";mk.tab="bids";render()}return R})()`);
  q.err.forEach(e => falta(false, e)); if (b.errors.length) return b;
  b.tap("t8C", d => +d.i === q.i); const f = b.ev(`(()=>{const p=squad(S).find(z=>z.id===${q.p});return {w:wage(p),sad:!!p.sad,b:(S.car.bids||[]).some(z=>z.id===p.id)}})()`);
  falta(f.w > q.w * 1.14 && !f.sad && !f.b, "cobrir a proposta " + JSON.stringify([q.w, f])); b.check("depois de cobrir");
  b.note = "aumento, prêmio, recusa, mentor, último ano, reserva, clube rico e cobertura"; return b;
};
