/* 351: rodapé preso na borda de baixo. Confere a conta que decide se a janela do iOS está deslocada. */
const L = require("../lib");
module.exports = Bot => {
  const b = new Bot("rodape");
  const r = b.ev(`(()=>{const f=RD351.falta,e=[],q=(n,o,v)=>{const g=f(Object.assign({escala:1,topo:0,alt:800,janela:800,base:800},o));if(g!==v)e.push(n+": "+g+" em vez de "+v)};
   q("normal",{},0);q("folga pequena do Safari",{base:776},0);q("janela deslocada pelo teclado",{topo:300},300);q("janela curta",{base:500},300);q("atalho com altura presa",{alt:500,janela:500,cheia:800,base:500},300);
   q("teclado aberto",{campo:true,alt:500,base:500},0);q("zoom de pinça",{escala:1.6,topo:200},0);q("valor absurdo",{topo:900},0);return e})()`);
  b.note = "8 contas"; if (r.length) b.fail("conta", r.join(" | "));
  return b;
};
