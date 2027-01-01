/* 352: cada Festa do gol tem o próprio desenho, arte certa e não mexe na escolha de quem comprou. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("festas");
  const r = b.ev(`(()=>{const e=[],C=LJC.filter(x=>x.k==="com"),F=globalThis.FESTA;if(!F)return ["sem FESTA"];
   if(C.length!==16)e.push("itens: "+C.length);C.forEach(x=>{if(!F.ids.includes(x.id))e.push("sem desenho: "+x.id)});
   const I=C.filter(x=>!x.arte);if(I.length!==12||new Set(I.map(x=>x.i)).size!==12)e.push("arte repetida");const q=id=>C.find(x=>x.id===id).i;if(q("com-bal")!==5||q("com-serp")!==4)e.push("arte trocada entre balões e serpentinas");
   const L=ljLoad(),o=L.eq.com;L.eq.com="com-papel";clubAct("ljFesta","com-fogos",{dataset:{}});if(L.eq.com!=="com-papel")e.push("ver a festa mudou a escolhida");if(o)L.eq.com=o;else delete L.eq.com;
   const a=Math.random;let n=0;Math.random=()=>{n++;return a()};try{F.solta(C[0])}finally{Math.random=a}if(n)e.push("gastou o sorteio da partida");return e})()`);
  b.note = "12 festas e 4 exclusivas"; if (r.length) b.fail("festa", r.join(" | "));
  return b;
};
