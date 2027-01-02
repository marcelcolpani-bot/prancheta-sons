/* 360: títulos e rebaixamentos do passado, nomes dos campeonatos, save antigo e rebaixamento dentro da carreira. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("biblia-real"), falta = (c, m) => { if (!c) b.fail("biblia", m); };
  b.tap("mode", d => d.v === "carr"); b.tap("cPais", d => d.v === "BR"); b.tap("cDiv", d => d.v === "3"); b.tap("cClub"); b.tap("cTec");
  if (b.scr() !== "setup") b.tap("go", d => d.to === "setup"); b.tap("startDraft"); if (!L.draft(b)) return b;
  for (let i = 0; i < 30 && b.scr() !== "hub"; i++) if (!L.step(b)) break;
  while (b.has("drawOk") || b.has("spon")) { if (b.has("drawOk")) b.tap("drawOk"); else b.tap("spon"); }
  const r = b.ev(`(()=>{const R={err:[]},E=(c,m)=>{if(!c)R.err.push(m)};const car=S.car;bibEnsure(car);const W=Object.fromEntries(bibWorlds(car)),so=(k,x)=>W[k].flat().reduce((a,c)=>a+(c.bib&&c.bib[x]||0),0);
   /* somas que batem com o número de edições */
   [["BR","lig",71],["BR","cop",38],["EN","lig",127],["ES","lig",95],["IT","lig",122],["IT","cop",78],["PT","lig",92],["PT","cop",86],["TR","lig",70],["US","lig",30],["AR","cop",15]].forEach(([k,x,n])=>E(so(k,x)===n,k+" "+x+" soma "+so(k,x)+" e não "+n));
   const sa=getSA(car).flatMap(k=>k.clubs).reduce((a,c)=>a+(c.bib&&c.bib.eli||0),0);E(so("BR","eli")+so("AR","eli")+sa===67,"Copa Novo Mundo soma "+(so("BR","eli")+so("AR","eli")+sa));E(so("US","eli")+so("MX","eli")===0&&so("MX","cac")>20,"continental do norte misturado");
   const h=bibHistH(S);E((h.match(/<div/g)||[]).length===(h.match(/<\\/div>/g)||[]).length&&!/undefined|NaN/.test(h),"html da história");E(/Mais rebaixados/.test(h)&&/A história do seu clube/.test(h),"história sem rebaixados ou sem o seu clube");
   /* nomes */
   Object.keys(CT).forEach(k=>{E(k==="BR"||CT[k].dn&&/^Liga /.test(CT[k].dn[0]),"liga sem nome em "+k);E(NACN[k]&&/^(Copa|Taça) /.test(NACN[k]),"copa sem nome em "+k);[0,1].forEach(d=>E(TIT.taca(divNm(k,d))==="liga"+d,"taça de "+divNm(k,d)+": "+TIT.taca(divNm(k,d))));E(TIT.taca(NACN[k])==="nac","taça de "+NACN[k]+": "+TIT.taca(NACN[k]))});
   const nm=Object.keys(CT).flatMap(k=>(CT[k].dn||[]).slice(0,2).concat(NACN[k]));E(new Set(nm).size===nm.length,"nome repetido");
   ["SA","EU","AA"].forEach(c=>{E(TIT.taca(coNm(c))==="cont"&&TIT.taca(praNm(c))==="pra","taça continental "+c)});
   scr="hub";for(const t of ["jogo","tab","cal","champ","car","exp"]){htab=t;const h=V.hub().replace(/<[^>]*>/g,"");const x=h.match(/Copa Nacional|Copa Elite|Copa Continental(?! de Sele)|Mundial de Clubes|Copa do Mundo/);E(!x,"nome velho em "+t+": "+(x&&h.slice(Math.max(0,x.index-40),x.index+40)))}
   /* save de antes: sem os números novos, volta a ter os mesmos */
   const A=W.BR[0].map(c=>c.n+JSON.stringify(c.bib)).join(),X=W.EN[1].map(c=>c.n+JSON.stringify(c.bib||0)).join();delete car.b3;Object.values(W).forEach(D=>D.flat().forEach(c=>{if(!c.bib)return;if(c.bib.l)c.bib={l:c.bib.l,lig:99,t:c.bib.t};else delete c.bib}));bibEnsure(car);E(W.BR[0].map(c=>c.n+JSON.stringify(c.bib)).join().length===A.length&&so("BR","lig")===71&&so("EN","lig")===127,"save antigo não acertou: "+so("BR","lig")+" "+so("EN","lig"));
   /* cai dentro do jogo: conta */
   const a=BR360.na1(car),p=W.BR[0][19],q=W.BR[1][0];W.BR[0][19]=q;W.BR[1][0]=p;const v0=BR360.de(car,p,"BR").reb;BR360.quedas(car,a);E(BR360.de(car,p,"BR").reb===v0+1,"queda não contou");W.BR[0][19]=p;W.BR[1][0]=q;p.qd=0;htab="jogo";go("hub");return R})()`);
  r.err.slice(0, 8).forEach(e => falta(false, e)); b.note = "somas por competição, nomes de 15 países, save antigo e queda"; return b;
};
