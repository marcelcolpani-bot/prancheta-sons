/* sketch 233 (18/dez): maquetes novas do complexo. As peças novas têm a base do prédio a ~28% da altura,
   contando de baixo; o encaixe antigo (87px fixos) deixava tudo torto. Aqui cada peça ancora pelo centro da base. */
(function(){if(typeof CPXH==="undefined")return;Object.keys(CPXH).forEach(k=>{CPXH[k]=400})})();
(function(){if(typeof CPX==="undefined")return;CPX.forEach(r=>{r[5]=Math.round(r[5]*1.25);r[4]=r[4]+5})})();
