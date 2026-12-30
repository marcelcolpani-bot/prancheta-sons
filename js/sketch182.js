/* sketch 182: nomes de clube mais curtos e fáceis de guardar.
   Pedido do Marcel (16/dez): "Atlético Pedra Branca", "Mar do Sul Futebol Clube".
   - cidades brasileiras curtas (1 a 2 palavras), sem "do Sul/do Norte" pendurado;
   - modelos curtos (sai "Associação Atlética", "Sociedade Esportiva", "Clube Atlético");
   - teto de tamanho por nome (BR 24 letras, outros 26);
   - cada cidade só aparece em um clube do mundo (acaba "Grêmio Pedra Branca" x "Sport Club Pedra Branca").
   Vale pra mundo novo. Save antigo mantém os nomes. */
(function(){
 if(typeof NMB==="undefined")return;
 NMB.BR.c=["Pedra Branca","Mar do Sul","Serra Alta","Barra Nova","Santa Aurora","Lagoa Funda","Morro Azul","Campina Velha","Cachoeira","Ribeirão Dourado","Porto Azul","Taboca","Mirante","Arraial","Tabuleiro","Areia Branca","Três Barras","Salto Grande","Bom Retiro","Varjão","Itaguaçu","Vila Serrana","Lagoa Verde","Pontal","Rio Bonito","Serra Dourada","Sertãozinho Novo","Água Clara","Monte Belo","Vale Verde","Costa Azul","Ilha Grande","Boa Esperança","Brejo Alto","Canavial","Pedra Lisa","Rio Fundo","Santa Clara","São Bento","Terra Roxa"];
 NMB.BR.t=["Atlético {c}","{c} Futebol Clube","{c} Esporte Clube","União {c}","Estrela {c}","Alvorada {c}","Esporte Clube {c}","Ferroviário {c}","Comercial {c}","Independente {c}","Bandeirante {c}","{c} FC","Sport {c}","Nacional {c}","Real {c}"];
 NMB.BR.x=NMB.BR.x.filter(n=>n.length<=22&&!/ da | do /.test(n));
 const MAX=code=>code==="BR"?24:26;
 const cityOf=(B,n)=>B.c.find(c=>n.includes(c));
 NMB.BR.c=NMB.BR.c.concat(["Jacaré","Guará","Cerro Verde","Lajeado","Pinhal","Capim Branco","Sete Lagos","Bananal","Cascalho","Ouro Fino","Barreiro","Coqueiral","Rio Preto Novo","Sapé","Juriti","Ipê","Itapema Nova","Graúna","Mangabeira","Caju","Buriti Alto","Aratu","Bela Aurora","Cana Brava","Pau d'Arco","Ventania","Vila Rica Nova","Maracanã do Sul","Serra Negra","Campo Belo"].filter(c=>!/Maracanã/.test(c)));
 nmNew=function(code,seen,used){const B=NMB[code]||NMB.BR,mx=MAX(code);used.tp=used.tp||new Set();seen.cities=seen.cities||new Set();
  const okX=n=>n.length<=mx&&!seen.has(n)&&!REALBL.includes(n);
  const tryT=()=>{const T=fyS(B.t.slice()).sort((a,b)=>used.tp.has(a)-used.tp.has(b));
    for(const tp of T){const C=fyS(B.c.filter(c=>!seen.cities.has(c)));for(const c of C){const n=tp.replace("{c}",c);if(okX(n))return {n,tp,c}}}return null};
  let r=null;const xs=B.x.filter(okX);
  if(Math.random()<.32&&xs.length)r={n:pick(xs)};else r=tryT()||(xs.length?{n:pick(xs)}:null);
  if(!r){let n,g=0;do{n=pick(B.t).replace("{c}",pick(B.c))}while((seen.has(n)||n.length>mx)&&g++<60);r={n}}
  seen.add(r.n);if(r.c)seen.cities.add(r.c);else{const c2=cityOf(B,r.n);if(c2)seen.cities.add(c2)}if(r.tp)used.tp.add(r.tp);
  let sg=sgOf(r.n),k=0;while(used.has(sg)&&k++<20)sg=sg.slice(0,2)+String.fromCharCode(65+((sg.charCodeAt(2)-64+k)%26));used.add(sg);return {n:r.n,sg}};
})();
