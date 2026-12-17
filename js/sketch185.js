/* sketch 185: coletiva, mais variedade nas perguntas e respostas que mais aparecem (revisão: 390 frases distintas em 2.611).
   Mesmo sentido, outras palavras. Índices seguem a ordem das respostas de cada pergunta. */
(function(){
 if(typeof CVQ==="undefined")return;
 const Q=id=>CVQ.find(q=>q.id===id);
 const addQ=(id,L)=>{const q=Q(id);if(q)L.forEach(s=>{if(!q.q.includes(s))q.q.push(s)})};
 const addX=(id,M)=>{const q=Q(id);if(!q)return;Object.keys(M).forEach(k=>{const a=q.A.find(x=>x.m===k);if(a)M[k].forEach(s=>{if(!a.x.includes(s))a.x.push(s)})})};
 addQ("q_nx",["Na próxima rodada tem {o_nx}. Como você projeta esse jogo?","Na sequência vem {o_nx}. Que jogo você espera?","O time já vira a chave pra enfrentar {o_nx}?"]);
 addX("q_nx",{respeito:["Time que joga junto há tempo. Vai exigir muito da gente.","Adversário que pune qualquer erro. Vamos precisar de concentração.","Conheço bem o trabalho deles. Vai ser jogo de detalhe."],
  confianca:["Vamos pra cima. Respeito não é medo.","É jogo pra ganhar. A gente vai com tudo.","Do jeito que esse grupo está, vamos lá buscar a vitória."],
  euforia:["Hoje não. Hoje o grupo recupera. Amanhã a gente pensa nisso.","Deixa o corpo descansar primeiro. A análise começa amanhã cedo.","Calma. Primeiro recuperar, depois estudar."]});
 addQ("q_sem",["Como os jogadores saíram do vestiário?","E o ambiente no grupo depois desse resultado?"]);
 addX("q_sem",{euforia:["Contente, mas ninguém aqui está se achando.","Alegre, e já pensando no próximo. É o perfil desse grupo."],valorizar:["Muito unido. Ganhar assim fortalece o grupo.","Leve. O grupo está acreditando no que faz."],humor:["Barulhento. Mas hoje pode.","O roupeiro reclamou da bagunça. Bom sinal."]});
 addQ("q_sem_d",["Como os jogadores saíram do vestiário?","E o ambiente no grupo depois desse resultado?"]);
 addX("q_sem_d",{explicar:["Quieto. Todo mundo sabe que dava pra mais.","Frustrado, o que é bom. Mostra que ninguém se conforma."],proteger:["Junto. Nessas horas o grupo se protege.","Firme. Ninguém está apontando o dedo pra ninguém."],cobrar:["Exigente. Eles mesmos se cobraram lá dentro.","Cobrança entre eles, do jeito certo."]});
 addQ("q_tor",["E pro torcedor que veio, qual é o recado?","O que você fala pra quem esteve na arquibancada hoje?"]);
 addX("q_tor",{valorizar:["Muito obrigado. Eles empurram a gente.","Que sigam junto. A força deles chega no campo."],prometer:["Que acreditem. A gente ainda vai dar muita alegria.","Continuem com a gente. A resposta vai vir."],desviar:["Prefiro falar com eles em campo.","O melhor recado é o próximo jogo."]});
 addQ("f_sub",["Você mexeu cedo no {pn}. O que pesou?","Por que o {pn} não voltou pro segundo tempo do mesmo jeito?"].slice(0,1));
 addX("f_sub",{explicar:["Precisava mudar o desenho, e ele era a peça que saía.","Questão de encaixe. O jogo pedia outro tipo de jogador ali."],proteger:["Ele vinha de uma sequência pesada. Foi pra preservar.","Estava cansado. Não quis arriscar uma lesão."],cobrar:["Esperava mais dele hoje. Ele vai ter a chance de mostrar.","Faltou intensidade. A troca foi por desempenho."]});
 addQ("f_hat",["Mais uma noite especial do {pn}, com {n} gols. Ele vive o melhor momento?"]);
 addX("f_hat",{valorizar:["É o momento dele. Merece cada gol.","Faz o simples, e o simples vira gol. Grande fase."]});
 addQ("f_seqw",["São {ws} vitórias seguidas. Onde esse time pode chegar?"]);
 addX("f_seqw",{valorizar:["Na base do trabalho. Ninguém aqui inventa nada.","Grupo fechado e treino bem feito. É isso."],euforia:["Sequência é bom, mas campeonato é longo.","Não estou contando vitória. Estou contando jogos que faltam."],humor:["Se eu soubesse, engarrafava e vendia.","Superstição eu não conto, senão perde a graça."]});
 addQ("f_plan",["Qual foi a chave da vitória pra você?"]);
 addX("f_plan",{explicar:["Quando a gente encaixou a pressão. Dali pra frente foi nosso.","O momento em que o meio passou a ganhar as divididas."],valorizar:["A conversa do intervalo. O time voltou outro.","Quando o grupo entendeu o plano. Aí ficou fácil."],desviar:["Vou rever o jogo antes de apontar um lance só.","Prefiro analisar com calma. Foi uma soma de coisas."]});
 addQ("f_pol",["E o lance polêmico, {polq}? Como você viu?"]);
 addX("f_pol",{contestar:["Pra mim foi claro. Quem viu de fora viu igual.","Lance capital. Mudou a história do jogo."],explicar:["Arbitragem eu deixo pra quem é de arbitragem.","Prefiro olhar pro que dependia de nós."],desviar:["Não vi direito do banco. Vou rever.","Vou olhar a imagem antes de falar qualquer coisa."]});
 addQ("o_der",["Por que o time perdeu hoje?"]);
 addX("o_der",{assumir:["Erro meu. O time foi pra campo do jeito que eu pedi.","A conta é minha. Eu escolhi o caminho."],contestar:["A atuação foi melhor que o placar. Faltou o gol.","Futebol às vezes não premia quem cria mais."],cobrar:["Faltou atitude, e atitude não se negocia.","Errou-se muito passe simples. Assim não dá."],proteger:["Ninguém aqui vai ser crucificado por uma derrota.","Perdemos todos juntos. E vamos levantar juntos."]});
 addQ("o_emp",["Empate. Fica satisfeito com o ponto?"]);
 addX("o_emp",{explicar:["Fomos mais perigosos e não vencemos. Fica o lamento.","Merecíamos mais. Criamos pra isso."],respeito:["Jogo bem dividido. O empate é coerente.","Os dois times tiveram chances. Resultado justo."],cobrar:["Faltou decisão na frente. Isso precisa melhorar.","O ataque pode mais. Vou cobrar."],valorizar:["Não teve um que se escondeu. Gostei da entrega.","A atitude foi boa. O resultado, nem tanto."]});
 addQ("o_vit",["Vitória. Qual é a sua leitura do jogo?"]);
 addX("o_vit",{valorizar:["Os jogadores fizeram o que foi treinado. Mérito deles.","Gostei do comportamento coletivo. Foi um time."],cobrar:["Ganhamos, mas não fiquei satisfeito com tudo.","Vitória, sim. Atuação perfeita, não."],euforia:["Três pontos e só. Semana que vem tem mais.","Ganhou, ótimo. Não muda nada no trabalho."],explicar:["Fomos melhores. O resultado é justo.","Tivemos mais domínio e as melhores chances."]});
 addQ("q_press",["Você teme perder o emprego?","Como fica a sua situação no cargo depois de hoje?"]);
 addX("q_press",{cargo:["Ninguém me falou nada. Eu sigo trabalhando.","Converso com a diretoria todo dia. Estou tranquilo."],torcida:["Entendo a cobrança. Ela é legítima.","O torcedor tem razão. A gente deve mais."],prometer:["A resposta vem em campo. E vem logo.","Me deem o próximo jogo. Vocês vão ver outro time."]});
 addQ("f_young_l",["Mesmo perdendo, o {pn} se destacou aos {age} anos. Ele merece sequência?"]);
 addX("f_young_l",{valorizar:["Merece. Ele mostrou que está pronto.","Vai ter sequência. Quem joga assim, joga."],proteger:["Vou cuidar dele. Não quero colocar responsabilidade demais num garoto.","No tempo dele. Ele é jovem e está aprendendo."],cobrar:["Se ele joga assim com {age} anos, os mais velhos não têm desculpa.","É um recado pros experientes."]});
 addX("f_cargo",{cargo:["Não penso nisso. Penso no treino de amanhã.","Fugir não é do meu feitio."],assumir:["Técnico vive de resultado. Sei disso melhor que ninguém.","Se for pra sair, que seja trabalhando até o fim."],confianca:["Tenho conversado com a diretoria e me sinto apoiado."],humor:["Se eu soubesse o futuro, estaria rico."]});
 addX("f_vaia",{torcida:["Quem cobra é porque se importa. Eles têm razão.","Vaia merecida. O time não correspondeu."],proteger:["Vaiem a mim, não aos jogadores.","Os meninos precisam de apoio agora. A cobrança é comigo."],assumir:["A vaia é minha. Eu aceito."],prometer:["A torcida vai voltar a aplaudir. Eu garanto o trabalho."]});
 addX("f_prox",{assumir:["Não entreguei. Reconheço.","A palavra foi dada e não cumpri. A cobrança é justa."],explicar:["O placar não veio, mas o time mudou de atitude."],desviar:["O que combinei com o grupo fica lá dentro."]});
 addX("f_desf",{assumir:["Desfalque não explica tudo. A gente podia mais.","Não vou me esconder atrás das ausências."],explicar:["Pesou, claro. Mas não é desculpa.","Muda o time inteiro. Mas a gente tem que se virar."],cobrar:["Quem entrou precisa estar pronto. Essa é a regra."]});
})();
