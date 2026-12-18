/* sketch 187: coletiva, mais variantes nas respostas que ainda repetem (zona, meta, expulsão, bola parada, pior em campo,
   goleiro, goleada na zona, avaliação, artilheiro cobrado, réplica). */
(function(){
 if(typeof CVQ==="undefined")return;
 const Q=id=>CVQ.find(q=>q.id===id);
 const addX=(id,M)=>{const q=Q(id);if(!q)return;Object.keys(M).forEach(k=>{const a=q.A.find(x=>x.m===k);if(a)M[k].forEach(s=>{if(!a.x.includes(s))a.x.push(s)})})};
 addX("q_z4",{assumir:["Com trabalho e menos conversa. A conta é minha.","Eu coloquei o time aqui, eu vou tirar. É minha responsabilidade.","Ninguém sai da zona falando. Sai treinando, e eu respondo por isso."],
  proteger:["Esse elenco tem qualidade pra sair. Eu acredito nele.","Com os jogadores que estão aqui. Confio em cada um.","Juntos. Ninguém vai sair dessa sozinho."],
  prometer:["Não vamos cair. Anota.","Esse clube não vai pra baixo comigo.","Vamos sair dessa. Escreve o que eu tô dizendo."]});
 addX("f_meta",{prometer:["Dá. E a gente vai chegar.","Acredito. Tem rodada suficiente pra isso.","Ainda é possível. O grupo sabe o que precisa."],
  explicar:["Uma coisa de cada vez. Primeiro o próximo jogo.","A meta continua. O caminho é ganhar em sequência.","Olhar a tabela agora só atrapalha. Foco no próximo."],
  assumir:["Estou devendo. A meta foi combinada e eu respondo por ela.","Abaixo do esperado, e isso é comigo."]});
 addX("f_red",{proteger:["Ele joga no limite. Às vezes passa. Vou conversar com ele.","Não vou crucificar ninguém. Ele sabe o que fez."],
  cobrar:["Deixou o time na mão. Isso não pode.","Foi desnecessário, e prejudicou todo mundo."],contestar:["Cartão exagerado. Era amarelo, no máximo.","Pra mim, não era vermelho. Mudou o jogo."]});
 addX("f_piece",{assumir:["Bola parada é responsabilidade da comissão. Vamos rever.","Está na nossa conta. O treino não está chegando no jogo."],
  cobrar:["Cada um tem seu homem. Hoje teve quem dormisse.","Atenção na bola parada é obrigação. Faltou."],contestar:["Foi um lance isolado. A defesa foi bem no resto.","Detalhe. No geral a defesa se comportou bem."]});
 addX("f_worst",{proteger:["Dia ruim acontece com todo mundo. Ele tem meu apoio.","Ele vai responder. Confio nele.","Não vou expor ninguém por uma noite."],
  cobrar:["Ele pode mais, e sabe disso.","Precisa render mais. A conversa vai ser lá dentro."],desviar:["Prefiro não individualizar.","Análise individual eu faço internamente."]});
 addX("f_gk",{valorizar:["Fez as defesas que precisava. Grande jogo dele.","Segurou. Quando foi exigido, respondeu."],assumir:["Ele trabalhou demais. Sinal de que eu preciso ajustar a defesa."],humor:["Vou pedir pra ele cobrar pênalti também."]});
 addX("f_bigw_z",{valorizar:["Muda a confiança. O grupo precisava disso.","Dá ânimo. O jogador volta a acreditar."],euforia:["Ainda estamos lá embaixo. Comemora hoje e esquece amanhã.","Foi um jogo. Precisamos de vários assim."],humor:["Hoje dá pra sorrir. Amanhã a tabela volta a assustar."]});
 addX("q_aval",{valorizar:["Vejo um time mais organizado do que encontrei.","A evolução está aí pra quem quiser ver."],assumir:["Ainda estou devendo resultado.","Não estou satisfeito. Dá pra mais."],humor:["Nota? Deixa pros jornalistas.","Eu me dou nota no fim do ano."]});
 addX("f_hat",{cobrar:["Fez {n}, mas eu quero mais. Ele sabe.","Gostei, mas teve chance que ele precisava matar."]});
 addX("f_sub",{proteger:["Vinha de jogo seguido. Precisava poupar.","Preferi não arriscar com ele pendurado."]});
 if(typeof CVREP!=="undefined"){["Cada um viu um jogo. Eu vi o meu time melhor do que o número mostra.","Mantenho o que disse. Estatística não mostra tudo."].forEach(s=>{if(!CVREP[0].x.includes(s))CVREP[0].x.push(s)});
  ["Vou analisar com calma antes de discutir números.","Não é hora de discutir estatística."].forEach(s=>{if(!CVREP[2].x.includes(s))CVREP[2].x.push(s)})}
})();
