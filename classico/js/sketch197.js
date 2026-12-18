/* sketch 197 (Lote 1, mundo vivo): coletiva de ida e de volta.
   Na ida, a abertura fala de vantagem e do que muda pra volta (nada de "três pontos").
   Na volta, o que vale é o confronto: classificado mesmo perdendo hoje, eliminado mesmo vencendo,
   passou ou caiu nos pênaltis. Placar e diferença das perguntas seguintes passam a ser os do agregado. */
(function(){
 if(typeof CVQ==="undefined"||typeof cvCtx!=="function")return;
 const _cc=cvCtx;cvCtx=function(S,M){const c=_cc.apply(this,arguments);
  try{if(M&&M.leg===1){c.ida=true;c.league=false;c.big=false;c.idaPl=Math.max(M.gf||0,M.ga||0)+" a "+Math.min(M.gf||0,M.ga||0);c.vH=(()=>{try{const T=S.season,ev=T.cal[T.step];for(let k=T.step;k<T.cal.length;k++){const e=T.cal[k];if(e.type===ev.type&&e.stage===ev.stage&&e.leg===2)return isHome(S,e)}}catch(e){}return null})()}
   if(M&&(M.ko1||M.leg))c.cup=true;
   if(M&&M.ko1&&!c.big){c.ko1=true;c.league=false;c.koW=M.win===true;c.koDraw=M.gf===M.ga}
   if(M&&M.leg===2&&M.agg&&M.win!=null){const a=M.agg;c.volta=true;c.res=M.win?"w":"l";c.aggW=M.win;c.gameRes=M.gf>M.ga?"w":M.gf<M.ga?"l":"d";
    c.d=a[0]-a[1];c.pl=Math.max(a[0],a[1])+" a "+Math.min(a[0],a[1]);c.aggTx=a[0]+" a "+a[1];c.gamePl=(M.gf>M.ga?"vitória por ":M.gf<M.ga?"derrota por ":"empate em ")+Math.max(M.gf,M.ga)+" a "+Math.min(M.gf,M.ga);
    c.comeback=false;c.lateWin=false;c.lateLoss=false;c.blown=false}}catch(e){}
  return c};
 const _f=cvF;cvF=function(s,c){s=String(s);if(c&&(c.cup||c.ko1||c.ida||c.volta))s=s.replace(/Os três pontos/g,"A vitória").replace(/os três pontos/g,"a vitória").replace(/Três pontos/g,"Vitória").replace(/três pontos/g,"a vitória");s=s.replace(/\{agg\}/g,c.aggTx||"").replace(/\{gpl\}/g,c.gamePl||"").replace(/\{ipl\}/g,c.idaPl||"")
  .replace(/\{volta\}/g,c.vH===true?"em casa":c.vH===false?"na casa deles":"na volta");return _f.call(this,s,c)};
 const W=60,NQ=[
  {id:"i_w",s:1,j:"r",w:c=>c.ida&&c.d>0?W:0,
   q:["Vitória por {ipl} na ida. A vaga está encaminhada?","Vantagem pra volta, {volta}. Dá pra administrar?","{ipl} na ida. O que muda no time pra volta?"],
   A:[{m:"euforia",x:["Não está encaminhado nada. É metade do caminho. Se a gente entrar na volta achando que passou, vai se arrepender.","Vantagem pequena não decide nada. A volta é outro jogo e a gente vai tratar como final."]},
    {m:"valorizar",x:["O grupo fez um jogo muito sério. Saímos com vantagem porque os jogadores executaram o plano.","Mérito dos jogadores. Foi um jogo de paciência e eles tiveram."]},
    {m:"respeito",x:["{O_op} {v:tem|têm} plenas condições de reverter. Vou cobrar o mesmo nível na volta.","Respeito muito {o_op}. Na volta eles vão vir pra cima e a gente tem que estar pronto."]},
    {m:"provocar",x:["Eles que se preocupem. Quem tem a vantagem somos nós.","A pressão agora é toda deles."]}]},
  {id:"i_d",s:1,j:"g",w:c=>c.ida&&c.d===0?W:0,
   q:["Empate em {ipl} na ida. Fica tudo aberto pra volta, {volta}?","Nada decidido na ida. Qual o plano pra volta?"],
   A:[{m:"explicar",x:["Fica aberto, e a volta {volta} pesa. Quem errar menos passa.","Está tudo igual. A diferença vai estar nos detalhes da volta."]},
    {m:"cobrar",x:["Dava pra ter saído com vantagem. Faltou capricho na frente e eu vou cobrar.","Não fiquei satisfeito. Tivemos chance de abrir e desperdiçamos."]},
    {m:"respeito",x:["{O_op} {v:é|são} um time duro. Empate fora de casa contra eles não é ruim.","Jogo equilibrado, como eu imaginava. A volta vai ser igual."]}]},
  {id:"i_l",s:1,j:"r",w:c=>c.ida&&c.d<0?W:0,
   q:["Derrota por {ipl} na ida. Dá pra reverter {volta}?","Vai precisar tirar a diferença na volta. O time tem força pra isso?","{ipl} na ida. Onde o time errou?"],
   A:[{m:"assumir",x:["A responsabilidade é minha. Errei em algumas escolhas e vou corrigir pra volta.","Eu assumo. O plano não funcionou como eu queria e na volta vai ser diferente."]},
    {m:"valorizar",x:["Confio muito nesse grupo. Já reverteu situação pior e vai brigar até o fim.","Os jogadores sabem o que fazer. A vaga continua viva."]},
    {m:"cobrar",x:["O time não pode dar o que deu. Na volta eu quero outra postura, senão a gente cai.","Teve gente abaixo hoje. Vou cobrar e vou mexer se precisar."]},
    {m:"contestar",x:["Não acho que eles foram tão superiores. O placar foi maior que o jogo.","Saímos atrás, mas o jogo foi equilibrado. A volta é outra história."]}]},
  {id:"v_pass_l",s:1,j:"r",w:c=>c.volta&&c.aggW&&c.gameRes!=="w"&&!c.pens?W:0,
   q:["Classificado mesmo sem vencer hoje ({gpl}). Ficou o susto?","Passou no agregado, {agg}, mas o time sofreu. O que aconteceu?"],
   A:[{m:"explicar",x:["Confronto é de dois jogos. A gente fez o trabalho na ida e hoje soube sofrer quando precisou.","O objetivo era passar e a gente passou. Hoje foi jogo de administrar."]},
    {m:"cobrar",x:["Passamos, mas eu não gostei. O time recuou demais e quase pagou caro.","Fico com a vaga, mas vou cobrar a atuação. Assim não dá pra seguir na copa."]},
    {m:"valorizar",x:["O grupo teve maturidade. Saber segurar também é virtude.","Os jogadores foram inteligentes. Mérito deles."]}]},
  {id:"v_pass",s:1,j:"g",w:c=>c.volta&&c.aggW&&c.gameRes==="w"&&!c.pens?W:0,
   q:["Classificado com {agg} no agregado. O que esse confronto mostrou do time?","Vaga garantida. Qual foi a chave do confronto?"],
   A:[{m:"valorizar",x:["Mostrou um time maduro nos dois jogos. A vaga é dos jogadores.","Foram dois jogos muito sérios. O grupo merece."]},
    {m:"euforia",x:["Fico feliz, mas a copa não acabou. Agora é pensar na próxima fase.","Vaga boa, mas ninguém aqui se ilude. O próximo vai ser mais difícil."]},
    {m:"respeito",x:["{O_op} {v:deu|deram} muito trabalho. Passar por eles tem valor.","Confronto duro. Respeito muito o que {o_op} {v:fez|fizeram}."]}]},
  {id:"v_out_w",s:1,j:"r",w:c=>c.volta&&!c.aggW&&c.gameRes==="w"&&!c.pens?W:0,
   q:["Venceu hoje, mas ficou fora no agregado ({agg}). O que faltou?","Vitória que não bastou. A eliminação foi na ida?"],
   A:[{m:"assumir",x:["A eliminação veio na ida, e lá a responsabilidade foi minha.","Eu assumo. A gente deixou o confronto difícil no primeiro jogo."]},
    {m:"valorizar",x:["O time deu tudo hoje. Saio orgulhoso da entrega, mesmo fora.","Não tenho o que cobrar de hoje. Os jogadores foram valentes."]},
    {m:"cobrar",x:["Faltou um gol, e esse gol a gente perdeu em detalhe. Vou cobrar isso.","Copa não perdoa. Faltou eficiência nos dois jogos."]}]},
  {id:"v_out",s:1,j:"r",w:c=>c.volta&&!c.aggW&&c.gameRes!=="w"&&!c.pens?W:0,
   q:["Eliminado com {agg} no agregado. O que deu errado no confronto?","Fim da linha na copa. Como você explica a eliminação?"],
   A:[{m:"assumir",x:["A responsabilidade é minha. Não consegui fazer o time render nos dois jogos.","Eu assumo a eliminação. Errei na preparação do confronto."]},
    {m:"respeito",x:["{O_op} {v:foi|foram} melhor{v:|es} nos dois jogos. Tem que reconhecer.","Perdemos pra um time que jogou muito bem o confronto."]},
    {m:"cobrar",x:["Faltou entrega em momentos decisivos. Vou conversar com o grupo.","Copa é detalhe, e a gente errou detalhes demais."]}]},
  {id:"v_pens",s:1,j:"g",w:c=>c.volta&&c.pens?W:0,
   q:["Decisão nos pênaltis depois de {agg} no agregado. Como foi viver isso?","Confronto empatado em {agg} e decidido nos pênaltis. O que passou pela cabeça?"],
   A:[{m:"valorizar",x:["Os jogadores tiveram coragem pra bater. O resultado é consequência disso.","Pênalti tem frieza e treino. O grupo se preparou."]},
    {m:"explicar",x:["Pênalti tem um pouco de sorte, mas a gente treinou cada cobrança.","Foram dois jogos iguais. Natural decidir nos pênaltis."]},
    {m:"respeito",x:["Confronto muito equilibrado. Os dois times mereciam seguir.","{O_op} {v:jogou|jogaram} muito. Decidir assim mostra o quanto foi igual."]}]}];
 const K1=[
  {id:"k_w",s:1,j:"r",w:c=>c.ko1&&c.koW&&!c.koDraw&&!c.pens?W:0,
   q:["Classificado com {pl} {no_op}. Como fica a cabeça pra próxima fase?","Mata-mata é jogo único e o time passou. O que decidiu?","Vitória por {pl} e vaga na próxima fase. O que mais te agradou?"],
   A:[{m:"valorizar",x:["O grupo entrou concentrado. Em jogo único não tem segunda chance, e eles entenderam isso.","Mérito dos jogadores. Fizeram um jogo sério do começo ao fim."]},
    {m:"euforia",x:["Fico feliz, mas copa é traiçoeira. A próxima fase é outra história.","Passamos, só isso. Ninguém aqui vai se iludir."]},
    {m:"respeito",x:["{O_op} {v:vendeu|venderam} caro. Jogo de copa é sempre assim.","Respeito muito {o_op}. Foi um jogo duro."]},
    {m:"cobrar",x:["Passamos, mas teve momento em que a gente deu espaço demais. Na próxima fase isso custa a vaga.","Fico com a vaga e com a cobrança: dava pra ter matado o jogo antes."]}]},
  {id:"k_l",s:1,j:"r",w:c=>c.ko1&&!c.koW&&!c.koDraw&&!c.pens?W:0,
   q:["Eliminado em jogo único. O que faltou?","Derrota por {pl} e adeus à copa. Como você explica?","Fim da linha na copa. Dói mais em jogo único?"],
   A:[{m:"assumir",x:["A responsabilidade é minha. Em jogo único não pode errar, e eu errei.","Eu assumo. Não preparei o time como devia."]},
    {m:"respeito",x:["{O_op} {v:foi|foram} melhor{v:|es} hoje. Tem que reconhecer.","Perdemos pra quem jogou melhor."]},
    {m:"cobrar",x:["Faltou entrega num jogo que não permitia isso. Vou conversar com o grupo.","Copa não perdoa desatenção, e a gente foi desatento."]}]},
  {id:"k_dw",s:1,j:"g",w:c=>c.ko1&&c.koDraw&&c.koW&&!c.pens?W:0,
   q:["Empate em {pl} que classifica. Era o plano jogar pelo empate?","O empate bastava e o time passou. Satisfeito?"],
   A:[{m:"explicar",x:["A regra favorecia a gente, e o time soube usar. Não tinha por que se expor.","Era um jogo pra não perder. A gente controlou e passou."]},
    {m:"cobrar",x:["Passamos, mas eu queria mais. Jogar só pelo empate é perigoso.","Fico com a vaga, mas o time foi passivo demais."]},
    {m:"valorizar",x:["O grupo teve maturidade pra segurar o resultado.","Os jogadores entenderam o jogo. Mérito deles."]}]},
  {id:"k_dl",s:1,j:"r",w:c=>c.ko1&&c.koDraw&&!c.koW&&!c.pens?W:0,
   q:["O empate em {pl} eliminou o time. O que faltou pra vencer?","Precisava ganhar e ficou no empate. Onde emperrou?"],
   A:[{m:"assumir",x:["Eu não encontrei o caminho pro gol que a gente precisava. A culpa é minha.","Assumo. Devia ter arriscado antes."]},
    {m:"respeito",x:["{O_op} {v:jogou|jogaram} certinho, do jeito que a regra permitia.","Eles se fecharam bem. Tem que dar mérito."]},
    {m:"cobrar",x:["Faltou coragem na frente. Vou cobrar.","Criamos pouco pra quem precisava vencer."]}]},
  {id:"k_pen",s:1,j:"g",w:c=>c.ko1&&c.pens?W:0,
   q:["Decisão nos pênaltis depois do {pl}. Como foi viver isso?","Jogo único decidido nos pênaltis. O que passou pela cabeça?"],
   A:[{m:"valorizar",x:["Os jogadores tiveram coragem pra bater.","Pênalti tem frieza e treino, e o grupo se preparou."]},
    {m:"explicar",x:["Pênalti tem um pouco de sorte, mas a gente treinou cada cobrança.","Jogo igual, decisão natural nos pênaltis."]},
    {m:"respeito",x:["Foi muito equilibrado. Os dois mereciam seguir.","{O_op} {v:jogou|jogaram} muito. Decidir assim mostra como foi igual."]}]}];
 K1.forEach(q=>{if(!CVQ.some(x=>x.id===q.id))CVQ.push(q)});
 NQ.forEach(q=>{if(!CVQ.some(x=>x.id===q.id))CVQ.push(q)});
})();
