/* 360: nomes próprios dos campeonatos, país por país. Carregado antes do editor de nomes (sketch 121), que continua valendo por cima.
   Tudo no feminino, pra frase "vaga na ..." funcionar. Nenhum nome de competição real. */
var NC360={};
(function(){
 const n=(a,b)=>["Liga "+a].concat(["Segunda","Terceira","Quarta"].map(x=>x+" "+b));
 const L={AR:n("do Prata","do Prata"),EN:["Liga dos Lordes","Liga dos Condados","Liga das Vilas","Liga dos Moinhos"],ES:n("Hispânica","Hispânica"),IT:n("Itálica","Itálica"),DE:n("Germânica","Germânica"),FR:n("Gaulesa","Gaulesa"),PT:n("Lusitana","Lusitana"),NL:n("Laranja","Laranja"),TR:n("do Bósforo","do Bósforo"),US:n("das Estrelas","das Estrelas"),MX:n("Asteca","Asteca"),KS:n("do Deserto","do Deserto"),QA:n("do Golfo","do Golfo"),MA:n("do Magrebe","do Magrebe")};
 Object.keys(L).forEach(k=>{if(CT[k])CT[k].dn=L[k]});
 NC360.pais={BR:"Campeonato do Brasil"};
 KN.mund[0]="Mundial Interclubes";
})();
