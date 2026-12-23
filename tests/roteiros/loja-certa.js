/* 23/dez: tudo que se compra faz o que diz. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("loja-certa"), ok = (c, m) => { if (!c) b.fail("loja-certa", m); }, J = x => JSON.parse(b.ev(`JSON.stringify(${x})`));
  const T = J(`(()=>{const o=[];for(let n=0;n<14;n++){const t=LJOK.trilha(n);o.push({p:t.p.map(x=>x.it||0).filter(Boolean),f:t.f.map(x=>x.it||0).filter(Boolean),mo:t.p.reduce((a,x)=>a+(x.mo||0),0)})}return o})()`);
  T.forEach((t, n) => { ok(t.p.length === 20 && t.f.length === 6 && t.mo === 400, "tamanho da trilha " + n + ": " + t.p.length + "/" + t.f.length + "/" + t.mo); ok(new Set(t.p.concat(t.f)).size === 26 || n < 2, "repetido dentro da temporada " + n); });
  for (let n = 3; n < 14; n++) { const a = new Set(T[n - 1].p.concat(T[n - 1].f)), r = T[n].p.concat(T[n].f).filter(x => a.has(x)); ok(!r.length, `temporada ${n} repete da anterior: ${r}`); }
  const novos = []; { const v = new Set(); for (let n = 2; n < 8; n++) { novos.push(T[n].p.filter(x => !v.has(x)).length); T[n].p.forEach(x => v.add(x)); } }
  ok(novos.every(x => x >= 12), "poucos itens novos: " + novos);
  ["som-samba", "som-decisao", "som-baile", "som-verao", "som-forro"].forEach((x, i) => ok(T[i + 2].p.includes(x) && T.filter(t => t.p.includes(x)).length === 1, "som fora da trilha: " + x));
  { const fs = require("fs"), path = require("path"); J("[...PKSND]").forEach(x => { ["menu", "central", "gol"].forEach(k => ok(fs.existsSync(path.join(__dirname, "../../snd/pack", x + "-" + k + ".mp3")), "sem arquivo " + x + "-" + k)); ok(b.ev(`!!ljItem("${x}")&&SOMIX["${x}"]!=null&&SOMSZ["${x}"]>5e5`), "cadastro do som " + x); }); }
  ok(/Patrocínio/.test(b.ev('ljBuy("som-samba")')) && !b.ev('ljOwn("som-samba")'), "som exclusivo saiu à venda");
  // vira a temporada sem pegar: entra sozinho; repetido vira moeda; grátis não leva o pago
  const r = J(`(()=>{const L=ljLoad(),g=JSON.stringify(L);const n=+psId().slice(1);const f=(prem,own)=>{L.own=own||[];L.mo=0;L.ps={id:"P"+(n-1),xp:PSXP*10,prem,f:[],p:[]};psSt();return [L.own.length,L.mo,L.ps.id===psId(),!!L.psAv]};const a=f(true),c=f(false),d=f(true,LJOK.trilha(n-1).p.map(x=>x.it).filter(Boolean));
    L.psAv="";LJS=JSON.parse(g);ljSave();return {a,c,d}})()`);
  ok(r.a[0] >= 8 && r.a[1] >= 120 && r.a[2] && r.a[3], "prêmio alcançado se perdeu: " + r.a); ok(r.c[0] === 2, "grátis levou item pago: " + r.c); ok(r.d[1] > r.a[1], "repetido não virou moeda: " + r.d);
  // extrato e cobrança
  const e = J(`(()=>{const L=ljLoad();L.mo=500;const n=L.log.length;const it=LJC.find(x=>x.p===60&&!ljOwn(x.id));ljBuy(it.id);const a=[L.log[0][1]];PAY.modo="real";L.prem=false;const m=L.mo;payBuy("prem");payBuy("mo2500");psSt().prem=false;payBuy("passe");clubAct("piBuy","",{dataset:{}});clubAct("piBuy","",{dataset:{}});a.push(L.prem,L.mo-m,psSt().prem,!!L.pini);PAY.modo="teste";payBuy("prem");a.push(L.prem,ljOwn("som-orq"),ljOwn("mold-prem"));payUndo();return a})()`);
  ok(e.join() === "-60,false,0,false,false,true,true,true", "extrato ou cobrança: " + e);
  // verba de emergência: 60 moedas, dois toques, sem moeda não entrega
  b.tap("mode", d => d.v === "carr"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec"); b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b;
  const v = J(`(()=>{const c=S.car,L=ljLoad(),t=()=>clubAct("rescBuy","",{dataset:{}}),o=[];c.fire={pos:18,goal:5};c.gpc=20;L.mo=59;const k=c.cash;t();t();o.push(!!c.fire,L.mo);L.mo=100;t();o.push(L.mo);const h=fireH(S);o.push(/Confirmar: gastar 60 moedas/.test(h)&&!/de graça/.test(h));t();o.push(!c.fire,L.mo,c.cash>k,c.hold,L.log[0][1]);return o})()`);
  ok(v.join() === "true,59,100,true,true,40,true,4,-60", "verba de emergência: " + v);
  b.note = `14 temporadas de trilha, itens novos ${novos}, virada, repetido, extrato e cobrança`; return b;
};
