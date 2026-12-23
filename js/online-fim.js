/* 23/dez: fim de temporada do Campeonato online sem nada da Carreira.
   Sai da tela: Seu bolso, retirar dinheiro, vender o clube, clubes à venda, clubes pro grupo, seleção e copas do offline.
   Fica: como o clube fechou (lucro e valor) e o aviso de caixa no vermelho. Só tela: nenhuma conta muda. */
(function(){if(typeof V==="undefined"||!V.hub)return;
 const OL=()=>{try{return typeof isOL==="function"&&S&&isOL(S)}catch(e){return false}},CB=M208.cutBy;
 const some=(h,m,p)=>{for(let i=0;i<4&&h.includes(m);i++){const n=CB(h,m,p);if(n===h)break;h=n}return h};
 /* a temporada do online dura um mês: "ano" vira "temporada" */
 const tempo=h=>h.replace(/Retrospectiva · ano (\d)/g,"Retrospectiva · temporada $1").replace(/Seleção do ano/g,"Time da temporada").replace(/Dinheiro no ano/g,"Dinheiro na temporada").replace(/fechou o ano/g,"fechou a temporada").replace(/próximo fim de ano/g,"próximo fim de temporada").replace(/\bdo ano que vem\b/g,"da próxima temporada").replace(/\bno ano que vem\b/g,"na próxima temporada").replace(/\bneste ano\b/g,"nesta temporada").replace(/até o fim do ano\b/g,"até o fim da temporada").replace(/Fim do ano (\d+)/g,"Fim da temporada $1");
 const topo=h=>h.replace(/((?:·|,) )ano (\d+)(?!\d| anos)/g,"$1temporada $2");
 /* contrato: 1 ano = 1 temporada */
 const pl2=n=>n+(+n===1?" temporada":" temporadas");
 const contr=h=>topo(h).replace(/contrato de (\d) anos?/g,(m,n)=>"contrato de "+pl2(n)).replace(/renovou por (\d) anos?/g,(m,n)=>"renovou por "+pl2(n)).replace(/>(\d) anos?</g,(m,n)=>+n<8?">"+pl2(n)+"<":m).replace(/por ano extra/g,"por temporada extra").replace(/\bpor ano\b/g,"por temporada").replace(/No ano passado/g,"Na temporada passada").replace(/evoluem todo ano\b/g,"evoluem toda temporada");
 function limpa(h){
  h=some(h,"<h3>Seu bolso</h3>",'<div class="card');h=some(h,"<h3>Clubes para somar ao grupo</h3>",'<div class="card');h=some(h,"<summary>Clubes à venda","<details");
  h=h.replace(/<div class="card[^"]*">\s*<h3[^>]*>(?:(?!<\/h3>)[\s\S])*?Ídolos(?: e [Ss]eleção)?\s*<\/h3>\s*<\/div>/g,"").replace("<h3>Ídolos e Seleção</h3>","<h3>Ídolos</h3>");
  h=h.replace(/<div class="kv">Convocados do seu elenco no ano:[^<]*<\/div>/g,"").replace(/<div class="kv">Copa Nacional: (?:(?!<\/div>)[\s\S])*<\/div>/g,"").replace(/<div class="kv"><b>Vaga na Copa Continental(?:(?!<\/div>)[\s\S])*<\/div>/g,"");
  const k=h.indexOf("<h3>Você é o dono</h3>"),i=k<0?-1:h.lastIndexOf('<div class="card',k);
  if(i>=0){const h2=M208.cutAt(h,i),b=h.slice(i,i+h.length-h2.length),p=(b.match(/<p style="margin:0 0 8px;font-weight:400">[\s\S]*?<\/p>/)||[""])[0],av=S.car.end&&S.car.end.own&&S.car.end.own.warn?`<p class="small planst" style="margin:8px 0 0"><b>Caixa no vermelho.</b> Se a próxima temporada também fechar no vermelho, o clube quebra e você perde ele. Dá pra evitar: venda jogador na janela ou enxugue a folha.</p>`:"";
   h=h2.slice(0,i)+(p?`<div class="card"><h3>Como o clube fechou</h3>${p.replace("margin:0 0 8px","margin:0")}${av}</div>`:"")+h2.slice(i)}
  return tempo(h)}
 {const _h=V.hub;V.hub=function(){let h=_h.apply(this,arguments);try{if(OL()){h=topo(h);if(S.car.phase==="end")h=limpa(h)}}catch(e){logE(e)}return h}}
 for(const t of["cfim","renov","janela"])if(V[t]){const _v=V[t];V[t]=function(){let h=_v.apply(this,arguments);try{if(OL())h=t==="cfim"?limpa(h):contr(tempo(h))}catch(e){logE(e)}return h}}
})();
