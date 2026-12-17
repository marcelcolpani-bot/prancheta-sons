/* sketch 190: coletiva, rodada 8 (revisão 8,4/10). Culpa + cobrança em vitória, vaga só do 3º ao 6º e título pro
   1º e 2º, "clássico" vira "jogo grande", réplica de manter sobre defesa, mais falas nos blocos de fechamento. */
(function(){
 if(typeof CVQ==="undefined")return;
 const Q=id=>CVQ.find(q=>q.id===id);
 const wrapW=(id,f)=>{const q=Q(id);if(!q)return;const w0=q.w;q.w=c=>f(c,w0?w0(c):0)};
 const addX=(id,M)=>{const q=Q(id);if(!q)return;Object.keys(M).forEach(k=>{const a=q.A.find(x=>x.m===k);if(a)M[k].forEach(s=>{if(!a.x.includes(s))a.x.push(s)})})};
 const _head=cvHead;cvHead=function(S,M,C){let h=_head.apply(this,arguments);try{if(M.gf>M.ga&&/assume a culpa e cobra o grupo/.test(h))h=h.replace("assume a culpa e cobra o grupo","assume os erros e cobra o grupo mesmo vencendo");
   else if(M.gf>M.ga&&/assume a culpa$/.test(h))h=h.replace(/assume a culpa$/,"assume os erros mesmo vencendo");
   else if(M.gf===M.ga&&/assume a culpa$/.test(h))h=h.replace(/assume a culpa$/,"assume a culpa pelo tropeço")}catch(e){}return h};
 wrapW("q_vaga",(c,w)=>c.pos>=3&&c.pos<=6?w:0);
 if(!Q("q_titulo"))CVQ.push({id:"q_titulo",s:3,j:"g",w:c=>c.pos<=2&&c.gp>=8&&c.res!=="l"?6:0,
  q:["Em {pos}º na rodada {gp}. Dá pra falar em título?","O time está em {pos}º. A palavra título já entrou no vestiário?"],
  A:[{m:"euforia",x:["Título se fala no fim. Agora é somar.","Ninguém aqui fala disso. A gente fala do próximo jogo."]},
   {m:"prometer",x:["Esse grupo vai brigar até a última rodada.","Vamos brigar. E não é pra ficar em segundo."]},
   {m:"humor",x:["No vestiário a palavra proibida é essa. Quem falar paga multa.","Se eu falar, vocês fazem manchete. Então não falo."]}]});
 const FAMV=["q_vaga","q_titulo","q_sonho","q_lider"];
 const _pick=cvPickQ;cvPickQ=function(c,s,used,C){if(FAMV.some(x=>used.includes(x)))used=used.concat(FAMV);return _pick.call(this,c,s,used,C)};
 CVQ.forEach(q=>q.A.forEach(a=>{a.x=a.x.map(s=>s.replace(/^Clássico se ganha assim/,"Jogo grande se ganha assim").replace(/Clássico é jogo de detalhe/,"Jogo grande é jogo de detalhe"))}));
 const _f=cvF;cvF=function(s,c){return _f(s,c)};
 if(typeof CVREP!=="undefined"){["Os gols saíram de lances isolados. Mantenho.","No conjunto, a defesa foi bem. Mantenho."].forEach(s=>{if(!CVREP[0].x.includes(s))CVREP[0].x.push(s)})}
 addX("f_plan",{explicar:["Quando o meio passou a recuperar a bola mais à frente.","A partir do gol. Ali o adversário teve que abrir.","Quando a gente acertou a marcação pelo lado."],valorizar:["Quando o time mostrou fome. Aí o jogo foi nosso.","A entrega no começo do segundo tempo decidiu."],desviar:["Vou ver o jogo de novo antes de escolher.","Difícil apontar um só. Foi construção."]});
 addX("q_aval",{valorizar:["Encontrei um grupo e hoje vejo um time.","Tem evolução. Quem acompanha vê."],assumir:["Ainda está abaixo do que eu quero.","Me cobro mais do que vocês me cobram."],humor:["Vou deixar a avaliação pra minha mãe. Ela é suspeita.","Me dou nota quando acabar o campeonato."]});
 addX("q_nx",{respeito:["Adversário em boa fase. Respeito total.","Jogo de muita disputa física. Vamos nos preparar."],confianca:["A gente vai pra cima, como sempre.","Com o grupo nesse nível, vamos lá pra vencer."],euforia:["Por hoje chega de futebol. Amanhã eu penso nisso.","Descanso primeiro. Depois vídeo e treino."]});
 addX("q_sem",{euforia:["Feliz e focado. Combinação boa.","Animado, mas ninguém tirou o pé do chão."],valorizar:["Grupo forte. Dá gosto de ver.","Alegre. Um ajudou o outro o jogo todo."],humor:["Animado. Até o massagista dançou.","Feliz. O ônibus vai voltar barulhento."]});
 addX("q_sem_d",{explicar:["Frustrado, que é o normal.","Bravo com o resultado. Isso é bom."],proteger:["Junto, como tem que ser.","Unido e já pensando em reagir."],cobrar:["Os próprios jogadores se cobraram.","Teve conversa franca entre eles."]});
 addX("f_desf",{assumir:["Não uso ausência pra justificar o resultado.","A gente tinha como fazer mais, mesmo sem eles."],explicar:["Claro que sente. Mas faz parte.","São peças importantes. O time sente."],cobrar:["Oportunidade apareceu. Tem que aproveitar."]});
 addX("f_desf_w",{valorizar:["Mostra a força do elenco.","Mostra que ninguém aqui é figurante."],euforia:["Bom sinal, mas quero todos de volta.","Ótimo, e só. Próximo jogo."],explicar:["Mostra que todos sabem o modelo.","Mostra que o treino prepara todo mundo."]});
 addX("f_sub",{proteger:["Ele vem jogando muito. Precisava respirar.","A carga dele está alta. Preservei."]});
 addX("f_vaia",{assumir:["A vaia vem pra mim, e eu entendo.","Pode cobrar o técnico. Eu respondo."]});
 addX("f_young",{proteger:["Vamos com calma. Ele é jovem e precisa crescer no tempo certo.","Sem pressa com o menino. Ele vai ter o espaço dele."]});
})();
