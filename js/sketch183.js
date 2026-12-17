/* sketch 183: coletiva, rodada 3 (estudo de 101 coletivas reais, notes/coletivas.md).
   1) contexto novo: mando, pressão no cargo, Z4, substituição, desfalques, sair atrás, goleada, meta da diretoria;
   2) perguntas novas que apareceram sempre no estudo (por que tirou fulano, vaias, cargo, desfalques, sair atrás,
      pior derrota, goleada na zona, meta, reforços, base, avaliação do trabalho, aplauso na derrota, mudar o estilo);
   3) mais jeitos de falar a mesma resposta (3 a 4 por resposta) e mais jeitos de perguntar. */
(function(){
 if(typeof CVQ==="undefined"||typeof cvCtx!=="function")return;
 const nm=p=>p?(p.short||String(p.name||"").split(" ").slice(-1)[0]):"";
 /* ---------- contexto ---------- */
 const _ctx=cvCtx;
 cvCtx=function(S,M){const c=_ctx.apply(this,arguments);try{
   const car=S.car||{},G=(M.goals||[]).slice().sort((a,b)=>a.min-b.min),sq=typeof squad==="function"?squad(S):[];
   c.home=M.home===true;c.hot=car.hot||0;c.ult=!!car.ult;c.fire=!!car.fire;
   c.z4=c.pos<99&&c.n>=8&&c.pos>c.n-4;c.goal=car.goal||0;
   c.firstBehind=!!(G[0]&&!G[0].us&&G[0].min<=25);
   /* substituição: primeira troca do jogo, antes dos 75 */
   const lg=(M.log||[]).slice().reverse().find(l=>/^Troca: entra .+, sai /.test(l.t||"")&&(l.m||90)<=75);
   if(lg){const out=(lg.t.match(/, sai ([^(]+?)( \(improvisado\))?$/)||[])[1];const p=out&&sq.find(x=>x.name===out.trim());if(p){c.subOut=p;c.subM=lg.m||45}}
   /* desfalques entre os 14 melhores do elenco */
   const top=sq.slice().sort((a,b)=>(b.ovr||0)-(a.ovr||0)).slice(0,14);const un=top.filter(p=>(p.unav||0)>0);c.unavN=un.length;c.unavTop=un[0]||null;
   const yg=sq.filter(p=>(p.age||30)<=20);c.youngN=yg.length;
 }catch(e){}return c};
 const _f=cvF;
 cvF=function(s,c){s=String(s).replace(/\{sm\}/g,(c&&c.subM)||"").replace(/\{nd\}/g,(c&&c.unavN)||0).replace(/\{goal\}/g,(c&&c.goal)||"").replace(/\{gp\}/g,(c&&c.gp)||0);return _f(s,c)};

 /* ---------- perguntas novas ---------- */
 const NQ=[
 {id:"f_sub",s:2,j:"r",w:c=>c.subOut&&c.subOut.id!=null?6:0,p:c=>c.subOut,
  q:["Por que você tirou o {pn} aos {sm}?","O {pn} saiu aos {sm} minutos. Foi técnico ou físico?","A substituição do {pn} surpreendeu. O que você viu?"],
  A:[{m:"explicar",x:["O jogo pedia outra característica naquele setor. Não foi nada contra ele, foi leitura de jogo.","Precisava de mais gente chegando na área, e o desenho com ele não deixava. Foi escolha tática.","Mudei a forma de jogar e ele era quem saía pra isso acontecer. Ele entende."]},
   {m:"proteger",a:"jog",x:["Ele já estava pendurado e o jogo ficou quente. Preferi preservar.","Estava sentindo o desgaste da sequência. Tirei antes que virasse lesão.","Ele vinha bem. Tirei pra cuidar dele, não pra castigar."]},
   {m:"cobrar",a:"jog",x:["Não estava rendendo o que eu esperava. Ele sabe disso e vai ter a chance de responder.","Hoje não foi o dia dele. Precisava de mais intensidade ali, e eu mexi.","Ele pode muito mais do que mostrou. A troca foi por isso, e eu falei pra ele."]}]},
 {id:"f_vaia",s:2,j:"b",w:c=>c.home&&c.res==="l"&&(c.nw>=2||c.z4)?11:c.home&&c.res==="d"&&c.nw>=3?7:0,
  q:["O time saiu vaiado de campo. Como você recebe isso?","A torcida vaiou e xingou no fim. Ela tem razão?","Vaias em casa de novo. O que você diz pro torcedor?"],
  A:[{m:"torcida",x:["O torcedor está certo. Ele vem, paga ingresso, e a gente não entregou. Pode vaiar.","Tem todo o direito. Hoje o time foi digno de vaia, e eu sou o primeiro a reconhecer.","Vaia faz parte. Quem ama cobra, e hoje a gente mereceu ser cobrado."]},
   {m:"proteger",x:["Entendo a frustração, mas vaiar jogador durante o jogo não ajuda ninguém. Peço que vaiem a mim.","Pode vaiar o técnico. Os jogadores estão dando a vida e precisam do apoio pra sair dessa.","Os meninos sentem. Se for pra cobrar alguém, cobrem a mim."]},
   {m:"assumir",x:["A vaia é pra mim, e eu aceito. Sou eu que escolho o time e a forma de jogar.","Eu não levo pro lado pessoal, mas a responsabilidade é minha. A resposta tem que vir de mim primeiro."]},
   {m:"prometer",x:["A gente vai virar essa vaia em aplauso. Não sei quando, mas vai.","Peço paciência por mais algumas rodadas. Esse grupo vai responder."]}]},
 {id:"f_cargo",s:3,j:"r",w:c=>(c.fire||c.ult)&&c.res!=="w"?16:c.hot>=3&&c.res==="l"?9:0,
  q:["A diretoria deu um ultimato. Você teme pelo cargo?","Você pensa em entregar o cargo?","Se perder o próximo, você sai?"],
  A:[{m:"cargo",x:["Não vou fugir. Vim pra resolver e vou ficar até o último dia que me deixarem trabalhar.","Entregar o cargo nunca. Quem desiste não serve pra esse clube.","Não trabalho pensando em demissão. Trabalho pensando no próximo jogo."]},
   {m:"assumir",x:["Quem decide é a diretoria. Eu sei que técnico vive de resultado, e o meu não está bom.","Se a diretoria achar que eu não sirvo, vou entender. Até lá, trabalho com tudo.","Conforto não existe com essa sequência. Sei onde estou pisando."]},
   {m:"confianca",x:["Tenho conversado com a diretoria todo dia. O respaldo existe, e eu sinto isso.","O presidente sabe o que estamos construindo. Eu me sinto respaldado."]},
   {m:"humor",x:["Se eu responder que sim, vocês fazem manchete. Se eu responder que não, também. Então eu vou treinar.","Pergunta isso pro presidente. Eu só sei escalar o time."]}]},
 {id:"f_desf",s:2,j:"g",w:c=>c.unavN>=3?(c.res==="w"?6:8):0,
  q:["O time jogou com {nd} desfalques. Isso pesou?","Foram {nd} ausências importantes. Dá pra explicar o resultado por aí?"],
  A:[{m:"assumir",w:c=>c.res!=="w"?1:0,x:["Não uso desfalque como desculpa. Quem entrou tinha condição de fazer mais, e eu também.","Desfalque todo time tem. Não vou me esconder atrás disso."]},
   {m:"explicar",x:["Pesou, claro. Mexe no entrosamento e na rotação. Mas é o que temos, e a gente segue.","Perder {nd} jogadores importantes muda o time. Não é desculpa, é um fato."]},
   {m:"valorizar",x:["Quem entrou respondeu muito bem. Isso mostra que o elenco está vivo.","Esse é o lado bom: quem estava esperando mostrou que tem condição de jogar."]},
   {m:"cobrar",w:c=>c.res!=="w"?1:0,x:["Quem entra tem que estar pronto. Oportunidade não volta toda semana."],fair:1}]},
 {id:"f_back",s:2,j:"b",w:c=>c.firstBehind&&c.res!=="w"?7:c.firstBehind&&c.comeback?0:0,
  q:["O time saiu atrás de novo. Isso gera ansiedade?","Tomar gol cedo virou rotina. Por quê?"],
  A:[{m:"explicar",x:["Gera. Sair atrás dá pressa, e com pressa a gente erra o último passe.","Quando sai atrás, o time quer resolver tudo numa jogada só. É isso que a gente precisa trabalhar."]},
   {m:"cobrar",x:["Não pode começar o jogo dormindo. Isso é atenção, e atenção se cobra.","Gol cedo é desatenção. Vou cobrar isso de forma dura."],fair:1},
   {m:"assumir",x:["Talvez eu esteja errando a preparação. Se acontece sempre, o problema começa em mim.","A gente começa mal e isso passa pela forma como eu preparo o time. Vou mudar."]}]},
 {id:"f_bigl",s:2,j:"r",w:c=>c.d<=-4?13:0,
  q:["Foi a pior derrota sua no comando?","Uma derrota dessas pode passar em branco?"],
  A:[{m:"assumir",x:["Talvez a pior. E não pode passar inocentemente por ninguém, a começar por mim.","Estou indignado. Uma derrota dessas tem que doer, e tem que ensinar."]},
   {m:"cobrar",x:["Não admito. Teve gente que desistiu do jogo, e isso eu não aceito.","Isso vai ser conversado olho no olho. Perder faz parte, entregar o jogo não."],fair:1},
   {m:"proteger",x:["Dói, mas não vou jogar o grupo no fogo. A gente se fecha e responde no próximo.","É hora de abraçar, não de apontar. Esse grupo já deu muita alegria."]},
   {m:"explicar",w:c=>c.red?1:0,x:["O jogo acabou na expulsão. Com um a menos tanto tempo, o placar cresceu."]}]},
 {id:"f_bigw_z",s:2,j:"g",w:c=>c.res==="w"&&c.d>=3&&(c.z4||c.pos>=c.n-6)?10:0,
  q:["Goleada, mas o time ainda está lá embaixo. Dá pra relaxar?","Esse resultado muda o momento do time na tabela?"],
  A:[{m:"euforia",x:["Relaxar nunca. A gente ainda está na zona de perigo, e o próximo vale a mesma coisa.","Pés no chão. Goleada não tira ninguém do buraco, sequência tira."]},
   {m:"valorizar",x:["Muda a confiança. O grupo precisava de uma noite assim pra acreditar de novo.","Muda a cabeça do jogador. Ele volta a ver que pode."]},
   {m:"humor",x:["Hoje eu deixo comemorar. Amanhã cedo é treino, e não tem perdão.","Pode comemorar até a meia-noite. Depois disso é zona de rebaixamento de novo."]}]},
 {id:"f_meta",s:3,j:"r",w:c=>c.goal&&c.pos<99&&c.gp>=8&&c.pos>c.goal+3?8:0,
  q:["A meta da diretoria é terminar em {goal}º, e hoje vocês estão em {pos}º. Ainda dá?","Faltando o que falta, a meta de {goal}º lugar ainda é realista?"],
  A:[{m:"prometer",x:["Dá. Tem muito ponto em jogo e esse grupo vai buscar.","Ainda dá, e eu vou brigar por ela até a última rodada."]},
   {m:"explicar",x:["É passo a passo. Primeiro sair de onde estamos, depois olhar pra cima.","Não adianta olhar pra meta agora. Adianta ganhar o próximo."]},
   {m:"assumir",x:["Estamos abaixo do combinado, e eu sei disso. Sou cobrado por isso e acho justo.","A meta foi acertada comigo. Se não chegar, a conta é minha."]}]},
 {id:"q_ref",s:3,j:"b",w:c=>c.res!=="w"&&c.gp>=4?4:0,
  q:["O elenco precisa de reforços?","Você já pediu contratações à diretoria?"],
  A:[{m:"explicar",x:["Precisa, e eu já passei as posições pra diretoria. Agora depende de dinheiro.","Alguns setores precisam de peça. A diretoria sabe quais, a gente conversa todo dia."],hl:"Técnico {do_me} pede reforços"},
   {m:"confianca",x:["Eu trabalho com quem tenho aqui. Confio nesse grupo.","Antes de pedir alguém, eu quero tirar o máximo de quem está aqui."]},
   {m:"desviar",x:["Contratação a gente trata internamente.","Não falo de mercado aqui. Isso é conversa com a diretoria."]}]},
 {id:"q_base",s:3,j:"g",w:c=>c.youngN>=2&&!c.young?3:0,
  q:["A torcida pede mais garotos da base. Eles vão ter espaço?","Por que os meninos da base jogam tão pouco?"],
  A:[{m:"prometer",x:["Vão. Tem menino ali pronto pra ajudar, e ele vai jogar.","Vão ter espaço, sim. A base é a alma do clube."]},
   {m:"proteger",x:["Vão, mas sem queimar etapa. Colocar garoto num momento delicado pode estragar um talento.","No momento certo. Jogo decidido é o lugar certo pra estrear menino."]},
   {m:"explicar",x:["Idade não importa. Quem render no treino joga, seja garoto ou veterano.","Eles treinam com a gente todo dia. Quando estiverem melhores que os outros, jogam."]}]},
 {id:"q_aval",s:3,j:"r",w:c=>c.gp>=6?3:0,
  q:["Como você avalia o seu trabalho até aqui?","Depois de {gp} jogos, você está satisfeito?"],
  A:[{m:"valorizar",x:["O trabalho fala por si. Olha como o time era e como está.","Vejo evolução. Não está tudo certo, mas não está tudo errado."]},
   {m:"assumir",x:["Os números ainda não estão bons, e técnico é avaliado por número. Sei disso.","Não estou satisfeito. Quero mais e sei que posso entregar mais."]},
   {m:"humor",x:["Quem avalia são vocês e a torcida. Eu só trabalho.","Se eu me der nota alta, vocês vão dizer que é arrogância. Então eu passo."]}]},
 {id:"q_apl",s:3,j:"g",w:c=>c.home&&c.res==="l"&&c.more&&c.nw<3?8:0,
  q:["Mesmo com a derrota, a torcida aplaudiu o time. O que isso diz?","O torcedor aplaudiu na saída. Como você viu isso?"],
  A:[{m:"valorizar",x:["Diz que ele entendeu o jogo. O time deu tudo e só faltou o gol.","É o ponto mais positivo da noite. A torcida viu a entrega."]},
   {m:"torcida",x:["Esse torcedor é diferente. Mereciam sair daqui com a vitória.","Agradeço demais. Isso pesa na cabeça do jogador, de um jeito bom."]},
   {m:"cobrar",x:["Aplauso não dá ponto. Fico feliz, mas a gente precisa transformar isso em vitória."]}]},
 {id:"q_estilo",s:3,j:"b",w:c=>c.res!=="w"&&c.more&&c.nw>=2?7:0,
  q:["Não está na hora de mudar o estilo de jogo?","Com esses resultados, você pensa em mudar a forma de jogar?"],
  A:[{m:"manter",x:["Mudar pra quê? Pra criar menos chance e ver se ganha? A convicção fica.","A gente cria muito. O problema não é o jeito de jogar, é a bola entrar."]},
   {m:"recuar",x:["Posso ajustar uma coisa ou outra. Teimosia não é convicção.","Toda ideia precisa de ajuste. Vou mexer sem perder a essência."]},
   {m:"explicar",x:["Os números mostram que o caminho está certo. Foram {chU} contra {chT} hoje."],chk:c=>c.more,why:c=>"{chP}"}]}
 ];
 NQ.forEach(q=>{if(!CVQ.some(x=>x.id===q.id))CVQ.push(q)});
 /* q_press e f_cargo falam do mesmo assunto: q_press só quando não há ultimato */
 const qp=CVQ.find(q=>q.id==="q_press");if(qp){const w0=qp.w;qp.w=c=>(c.fire||c.ult)?0:(w0?w0(c):0)}

 /* ---------- mais jeitos de perguntar ---------- */
 const EQ={o_gol_w:["Goleada {no_op}. Esse é o time que você quer?"],o_vit:["Como você viu a vitória sobre {o_op}?"],o_emp:["Empate em {pl}. Foi justo?"],
  o_der:["Derrota para {o_op}. Qual é a sua leitura do jogo?"],o_vir:["Saiu atrás e virou. O que mais te agradou?"],
  o_fim_w:["Gol aos {mn}. Foi sorte ou merecimento?"],o_cl_w:["Vitória no jogo grande. É uma noite diferente?"],o_cl_l:["Derrota no jogo grande. Dói mais que as outras?"],
  f_red:["A expulsão do {pn} mudou o jogo?"],f_dom:["{chU} e nenhum gol que resolvesse. O que falta?"],f_piece:["Mais um gol de bola parada. Onde está o erro?"],
  f_worst:["O {pn} vive uma fase ruim. Como você lida com isso?"],f_hurt:["Qual é a situação do {pn}?"],q_nx:["E agora, {o_nx}. Como chega o time?"],
  q_z4:["A zona de rebaixamento assusta?"],q_tor:["Qual é a mensagem pro torcedor hoje?"]};
 Object.keys(EQ).forEach(id=>{const q=CVQ.find(x=>x.id===id);if(q)EQ[id].forEach(s=>{if(!q.q.includes(s))q.q.push(s)})});

 /* ---------- mais jeitos de responder (mesmo sentido, outras palavras) ---------- */
 const EX={
  o_gol_w:[["Noite boa, só isso. Goleada vale os mesmos três pontos.","Amanhã eu já cobro os erros. Teve coisa ruim no meio dessa goleada também."],
   ["Quando o grupo entende a ideia, fica fácil. Os jogadores estão de parabéns.","Mérito deles. Eu só organizo, quem joga são eles."],
   ["Não gosto de humilhar ninguém. {O_op} {v:tem|têm} história e vai se levantar."],
   ["Quem duvidava desse time pode rever os conceitos.","Que sirva de aviso pro campeonato."]],
  o_gol_eng:[["Fomos eficientes, e eficiência também é qualidade. Mas eles jogaram.","O placar está bonito pra gente, mas o jogo foi mais duro do que parece."],["O placar diz o que aconteceu. Gol é o que conta."],["Não dá pra deixar um adversário criar tanto. Vou corrigir isso na semana."]],
  o_vit:[["O grupo foi solidário o tempo todo. É isso que ganha jogo.","Gostei da atitude. Ninguém se poupou."],["Ganhamos, mas eu saio com uma lista de coisas pra corrigir.","O resultado foi bom, a atuação nem tanto. Vou ser chato nos treinos."],["Três pontos, cabeça no próximo. Não tem festa.","Ganhou, comemora hoje, amanhã esquece."],["Fomos superiores. O placar reflete o jogo.","Merecemos. Tivemos mais a bola e as melhores chances."]],
  o_sofr:[["Tem vitória que é de raça, não de futebol. Essa foi uma delas.","Saber sofrer é a diferença entre time que briga em cima e time que fica no meio."],["Saio com os três pontos e com a cabeça quente. A gente jogou abaixo.","Não dá pra se enganar. Eles foram melhores e a gente teve sorte também."],["O caráter desse grupo apareceu hoje. Foi feio, mas foi junto.","Teve suor. Quando a bola não flui, o coração tem que aparecer."]],
  o_vir:[["Não abaixaram a cabeça. Isso é coisa de time grande.","Personalidade. Saíram atrás e não se assustaram."],["Gostei da virada, odiei o começo. Não dá pra dar esse presente.","A virada esconde um começo ruim. Eu não vou esconder."],["Precisava de tanto drama? Meu cardiologista vai me cobrar.","Virada é bonita de ver na televisão. No banco é outra história."]],
  o_fim_w:[["Esse grupo não desiste. O gol no fim é prêmio pra quem acreditou.","Até o último minuto. Esse é o perfil desse time."],["Meu coração não está preparado pra isso toda semana.","Se continuar assim, vou ter que treinar o coração também."],["Saiu no fim, mas tinha que ter saído antes. Vamos melhorar isso."]],
  o_emp:[["O time foi melhor e não converteu. Fica o gosto de vitória perdida.","Saio chateado. O jogo estava pra gente e não ganhamos."],["Empate justo. Os dois tiveram os seus momentos.","Jogo parelho. Um ponto pra cada é o retrato fiel."],["Na frente faltou decisão. Vou cobrar o ataque, que pode mais.","Faltou o último toque. Isso o ataque sabe que tem que melhorar."],["Gostei da atitude. Faltou o resultado, a entrega estava lá.","A cabeça do time esteve no lugar o jogo inteiro. O resultado é que não veio."]],
  o_der:[["Começa por mim. Quem escolhe o caminho sou eu.","Coloquem na minha conta. A forma de jogar foi decisão minha."],["Não perdemos por jogar mal. Perdemos por não converter.","O jogo foi nosso em boa parte, mas futebol se decide na área."],["Entramos abaixo. Isso eu não aceito e vou cobrar lá dentro.","Muito erro bobo. Contra time organizado, isso custa a partida."],["Perder dói, mas o grupo não vai ser crucificado por mim.","Hoje é dia de abraçar. Amanhã é dia de corrigir."]],
  o_gol_l:[["Peço desculpa ao torcedor. Não tem como defender um resultado desses.","Foi muito ruim. A responsabilidade começa no banco."],["Não vou expor ninguém. Dia ruim acontece, e o grupo vai responder.","Fácil seria crucificar jogador. Não vou fazer isso."],["Teve quem se escondeu hoje. Lá dentro a conversa vai ser outra.","Não posso aceitar uma entrega dessas. Vai ser conversado."],["A expulsão mudou tudo. A partir dali o jogo foi outro."]],
  o_cl_w:[["Essa vitória é do torcedor. Ele esperou a semana inteira por isso.","Pra quem sofre na arquibancada. Hoje a festa é deles."],["Hoje quem manda na cidade somos nós.","Clássico se ganha assim, e {o_op} {v:sabe|sabem} disso."],["Vale três pontos como qualquer outro. A gente comemora e volta ao trabalho."]],
  o_cl_l:[["É na minha conta. Clássico é jogo de detalhe, e eu errei detalhes.","Eu sei o que isso significa. A culpa começa em mim."],["O torcedor tem todo o direito de estar bravo. Eu também estou.","Entendo a frustração. Ninguém aqui está feliz."],["Vai ter revanche, e vai ser diferente.","Anotem: no próximo encontro a história muda."],["Jogamos melhor e perdemos. É o pior jeito de perder."]],
  o_cl_d:[["O time não se escondeu num jogo pesado. Saio orgulhoso.","Entrega dos dois lados. Gostei do que vi."],["Tivemos as melhores chances. Faltou definir."],["Empate justo contra um adversário forte. Fica de bom tamanho."]],
  o_pen_w:[["Quem bateu, bateu com personalidade. Isso a gente treina.","Mérito dos batedores. E do goleiro, claro."],["Não olhei metade das cobranças. Olhei pro céu."],["Podia ter resolvido antes, mas mata-mata é assim. Passamos."]],
  o_pen_l:[["Eu escolhi a ordem dos batedores. A eliminação é minha também."],["Errar pênalti é de quem tem coragem de bater. Ele vai ter todo o meu apoio."],["Fizemos um jogo de igual pra igual. Caímos de pé."]],
  f_prox:[["Prometi e não entreguei. A cobrança é justa."],["A postura foi outra, mesmo sem o resultado."],["O que eu falo no vestiário fica no vestiário."]],
  f_fica:[["Eu acreditava naquilo quando falei. Dou a cara por isso."],["Foi uma proposta boa pra todos. Não dava pra segurar."],["Venda é com a diretoria. Eu treino quem está aqui."]],
  f_tit:[["Mantenho. Uma derrota não muda o tamanho desse grupo."],["Talvez eu tenha falado cedo demais. Agora é trabalhar."],["Título se conversa em dezembro."]],
  f_red:[["É um jogador de muita entrega. Às vezes passa do ponto. Vamos conversar internamente.","Não vou crucificar. Foi um lance de jogo, ele já sabe que errou."],["Foi infantil e prejudicou todo mundo. Ele sabe.","Num jogo desses, um lance desses não pode acontecer."],["Foi rigoroso. Pra mim, amarelo resolvia.","O árbitro exagerou. Mas o time precisava se proteger melhor depois."]],
  f_blown:[["Mexi tarde. Quando o jogo pediu, eu não dei a resposta."],["Faltou maturidade. Com o resultado na mão, a gente recuou e chamou."],["O adversário cresceu e a gente não segurou. Aprendizado."]],
  f_late_l:[["Desligamos antes do apito. Isso não pode acontecer."],["As trocas do fim não funcionaram. Esse gol é meu também."],["Eles acreditaram até o fim. Tenho que reconhecer."]],
  f_dom:[["Criar é o mais difícil. O gol vai sair.","A bola teimou em não entrar. Mas o caminho é esse."],["Chance clara é pra fazer. Vou cobrar o capricho.","Precisa de mais calma na hora de finalizar."],["Se eu tivesse a fórmula, vendia. A gente treina finalização todo dia."]],
  f_piece:[["A comissão vai rever tudo da bola parada. Está na nossa conta."],["Marcação individual. Hoje teve gente que perdeu o seu homem."],["Foi um detalhe num jogo em que a defesa foi bem."]],
  f_hat:[["Vive um momento lindo. É fruto de muito trabalho."],["Ele fez os gols, mas o time inteiro trabalhou pra isso."],["Fez {n} e queria mais um. Esse é o espírito."]],
  f_young:[["É talentoso e tem cabeça. Pode contar com ele."],["Vamos com calma. Ele tem {age} anos e precisa crescer sem peso."],["Anota o nome. Vai dar muito o que falar."]],
  f_young_l:[["Ganha espaço, sim. Quem rende joga."],["Não vou colocar peso de derrota num garoto."],["Se o menino consegue, os experientes têm que dar mais."]],
  f_worst:[["Todo jogador tem dia ruim. Ele segue com a minha confiança.","Ninguém erra porque quer. Vai dar a volta por cima."],["Ele sabe que pode mais. A resposta vem no treino.","Vamos conversar. Ele tem condição de render outra coisa."],["Não falo de individual depois de derrota. O resultado é do time."]],
  f_gk:[["Apareceu quando o time mais precisou. Goleiro de verdade."],["Se ele trabalhou tanto, a defesa deu espaço demais. Isso é comigo."],["Vou pagar o almoço dele a semana inteira."]],
  f_hurt:[["O departamento médico avalia amanhã. Preocupa, sim."],["Torço pra não ser nada. Ele faz muita falta."],["Prefiro esperar os exames antes de falar."]],
  f_pol:[["Foi claro. Um lance desses muda o jogo.","Pra mim, erro grave. E não é a primeira vez."],["Arbitragem não é desculpa. A gente tinha que ter resolvido antes.","Não vou falar do árbitro. Vou falar do meu time."],["Quero ver de novo com calma antes de opinar."]],
  f_redT:[["Errei na leitura. Com um a mais, tinha que adiantar o time mais cedo."],["Faltou paciência pra rodar a bola. A gente teve pressa."],["Eles se fecharam muito bem. Tem mérito deles."]],
  f_seqw:[["Trabalho e um grupo que acredita. Não tem mágica."],["Sequência não ganha nada sozinha. Próximo jogo."],["Se eu contar, os outros copiam."]],
  f_plan_d:[["Quando a gente recuou. Ali o jogo virou deles."],["Na finalização. Faltou matar o jogo."],["Talvez eu tenha mexido tarde."]],
  f_plan:[["Quando a gente dominou o meio. Ali eu senti que dava."],["Na volta do intervalo. O time voltou outro."],["Teve vários. Quero rever antes de escolher um."]],
  f_plan_l:[["Faltou chegar mais na área."],["Faltou eu mudar antes. Demorei."],["Faltou o último passe."]],
  q_prot:[["Uma noite ruim não apaga o que ele fez."],["Quem estiver melhor na semana joga. Vale pra ele e pra todos."],["Ele precisa responder em campo. O espaço é de quem rende."]],
  q_cob:[["Eu cobro porque confio. Ele sabe disso."],["Talvez eu tenha exagerado. Vou falar com ele pessoalmente."],["Isso fica entre mim e ele."]],
  q_press:[["Me sinto respaldado. Sigo trabalhando como sempre.","Tenho o apoio da diretoria. A cobrança faz parte."],["A torcida tem razão. A gente está entregando pouco.","Quem paga ingresso tem direito de cobrar."],["A resposta começa no próximo jogo.","Me cobrem no próximo jogo."]],
  q_sonho:[["Sonhar é livre. Eu prefiro pensar no próximo jogo."],["Esse grupo vai brigar por tudo, sem medo."],["O torcedor sonha, eu acordo cedo pra treinar."]],
  q_z4:[["Saindo com trabalho, e a responsabilidade é minha."],["Com esses jogadores. Eu confio neles."],["Esse time não cai."]],
  q_lider:[["Liderança só vale no fim."],["Esse grupo gosta de ser o alvo."],["Pesa pra quem está atrás de nós."]],
  q_nx:[["Jogo duro, adversário bem organizado. Respeito."],["Vamos pra ganhar, como sempre."],["Primeiro descansar. Depois a gente estuda."]],
  q_reac:[["Atitude. O resto se ajusta."],["Começa por mim. Vou rever tudo."],["Bola parada, último passe e concentração."]],
  q_sem:[["Clima bom, mas com os pés no chão."],["Confiante. O trabalho está aparecendo."],["Tem samba no vestiário hoje. Amanhã acaba."]],
  q_sem_d:[["Incomodado. Ninguém aqui gosta de empatar."],["Unido. O grupo se fecha quando o resultado não vem."],["Cobrando uns aos outros. É assim que tem que ser."]],
  q_tor:[["Obrigado. A gente sente cada grito."],["Continuem com a gente. Vai valer a pena."],["O recado é dentro de campo."]]};

 /* ajustes de coerência achados na geração */
 const fr=CVQ.find(q=>q.id==="f_red");if(fr)fr.q=["O {pn} foi expulso. Faltou cabeça?","Como você viu a expulsão do {pn}?","A expulsão do {pn} complicou o jogo?","A expulsão do {pn} mudou o jogo?"];
 const fp=CVQ.find(q=>q.id==="f_plan");if(fp){const w0=fp.w;fp.w=c=>(c.lateWin||c.comeback||(c.d===1&&c.mn>=80))?0:(w0?w0(c):0)}
 Object.keys(EX).forEach(id=>{const q=CVQ.find(x=>x.id===id);if(!q)return;EX[id].forEach((L,i)=>{const a=q.A[i];if(!a||!L)return;L.forEach(s=>{if(!a.x.includes(s))a.x.push(s)})})});
})();
