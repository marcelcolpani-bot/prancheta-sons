/* sketch 181 (16/dez): coletiva refeita do zero (Marcel: "frases sem sentido, sem ligação com o jogo e com a frase anterior;
   às vezes nem vejo que tem coletiva").
   Base: estudo de 13 coletivas reais lidas pergunta a pergunta (doc claude/elastico-coletiva-estudo-e-motor-v1.md).
   - 3 perguntas por coletiva, de jornalistas diferentes: abertura pelo resultado, o fato mais forte do jogo e o contexto
     (que pode puxar o que você acabou de responder).
   - Cada pergunta tem respostas ESCRITAS INTEIRAS pra ela, no resultado em que ela aparece. Nada é colado.
     As variações de uma pergunta são paráfrases: qualquer resposta dela serve pra qualquer variação.
   - Cada resposta é um movimento real de técnico (assumir, proteger, explicar, contestar, segurar a euforia, cobrar,
     provocar, prometer, desviar) e o movimento decide o efeito (moral, torcida, credibilidade, rival, promessas).
   - Resposta que afirma um fato é conferida com os números; se for mentira, o repórter rebate com o número.
   - Visual próprio de sala de imprensa e aviso no topo da súmula enquanto a coletiva estiver aberta. */

const CVJ={r:["Rita Couto","Diário da Arquibancada","RC"],b:["Beto Lins","Rádio Vestiário","BL"],g:["Gugu Brasa","TV Bola Cheia","GB"]};
const CVN=3,CVMEM=80;
/* movimento: rótulo e efeito-base. t = tom do motor antigo (usado só pra regras de cobrança/elogio); a = alvo padrão */
const CVMV={
 assumir:["Assumir","prot","eu"],proteger:["Proteger","prot","grupo"],valorizar:["Valorizar","val","grupo"],cobrar:["Cobrar","cob","grupo"],
 provocar:["Provocar","prov",null],prometer:["Prometer","prom",null],desviar:["Desviar","desc",null],euforia:["Pés no chão","eu",null],
 respeito:["Respeitar o rival","resp",null],explicar:["Explicar","exp",null],contestar:["Contestar","exp",null],torcida:["Dar razão à torcida","torc",null],
 humor:["Bom humor","hum",null],confianca:["Confiança","conf",null],cargo:["Respaldo","cargo",null],recuar:["Recuar","recuar",null],manter:["Manter","manter",null]};

/* ---------- contexto do jogo ---------- */
const cvSh=p=>p?(p.short||String(p.name||"").split(" ").slice(-1)[0]||p.name):"";
const cvN1=v=>(Math.round((v||0)*10)/10).toFixed(1).replace(".",",");
const cvCh=n=>n===0?"nenhuma chance clara":n===1?"1 chance clara":n+" chances claras";
function cvNext(S){try{const T=S.season;if(!T||!T.cal)return "";for(let i=(T.step||0)+1;i<T.cal.length;i++){const e=T.cal[i];if(!e||e.type!=="liga")continue;const o=eventOpp(T,e);if(T.tab[o]&&!T.tab[o].me)return T.tab[o].name}}catch(e){}return ""}
function cvMe(S){try{const t=S.season&&S.season.tab&&S.season.tab.find(x=>x.me);if(t&&t.name)return t.name;const c=S.car&&typeof carClub==="function"&&carClub(S.car);return c&&(c.name||c.n)||""}catch(e){return ""}}
function cvGp(S){try{const t=S.season.tab.find(x=>x.me);return t?(t.w||0)+(t.d||0)+(t.l||0):0}catch(e){return 0}}
function cvCtx(S,M){
  const F=prFacts(S,M),car=S.car,gf=M.gf||0,ga=M.ga||0,d=gf-ga,st=M.stats||{};
  const res=M.pens?(M.win?"w":"l"):d>0?"w":d<0?"l":"d";
  const G=(M.goals||[]).slice().sort((a,b)=>a.min-b.min);let su=0,sth=0,behind=false,ahead=false;
  G.forEach(g=>{g.us?su++:sth++;if(su<sth)behind=true;if(su>sth)ahead=true});
  const last=G[G.length-1]||null;
  const sl=S.slots.filter(z=>z.p&&!z.abs&&z.p.nota!=null).map(z=>({p:z.p,pos:z.pos}));
  const byN=sl.slice().sort((a,b)=>b.p.nota-a.p.nota),best=byN[0]||null,worst=byN[byN.length-1]||null;
  const sc={};G.filter(g=>g.us).forEach(g=>{sc[g.name]=(sc[g.name]||0)+1});
  const hatN=Object.keys(sc).sort((a,b)=>sc[b]-sc[a])[0],hat=hatN&&sc[hatN]>=2?sl.find(z=>z.p.name===hatN):null;
  const young=sl.find(z=>(z.p.age||30)<=21&&((z.p.nota||0)>=7.3||sc[z.p.name]))||null;
  const gk=sl.find(z=>z.pos==="GOL"&&(z.p.nota||0)>=7.8)||null;
  const hurt=S.slots.map(z=>z.p).find(p=>p&&(p.hurt||p.injN))||null;
  const red=(M.gone||[])[0]||null;
  let pos=99,n=20;try{pos=prPos(S);n=S.season&&S.season.tab?S.season.tab.length:20}catch(e){}
  const v=S.vs||{},m=car&&car.prm||{};
  const c={S,M,F,res,d,gf,ga,big:typeof isBigM==="function"&&isBigM(M),pens:!!M.pens,league:!!M.league,
    op:M.opp&&M.opp.name||"adversário",pl:Math.max(gf,ga)+" a "+Math.min(gf,ga),me:cvMe(S),
    late:last&&last.min>=85?last:null,mn:last?last.min:90,
    lateWin:res==="w"&&d===1&&last&&last.us&&last.min>=85&&!behind,lateLoss:res==="l"&&d===-1&&last&&!last.us&&last.min>=85,
    comeback:res==="w"&&behind,blown:(res==="l"||res==="d")&&ahead&&!M.pens,
    piece:G.filter(g=>!g.us&&/escanteio|falta/.test(g.how||"")).length,
    best,worst,hat,hatN:hat?sc[hatN]:0,young,gk,hurt,red,redT:(st.rT||0)>0,pol:M.pol&&M.pol.t||"",
    pos,n,ws:v.ws||0,nw:v.nw||0,nx:cvNext(S),prm:m,
    chU:cvCh(F.bigU),chT:cvCh(F.bigT),xg:cvN1(F.xgf)+" a "+cvN1(F.xga),
    good:F.xgf>=F.xga+0.4||F.bigU>F.bigT,bad:F.xga>=F.xgf+0.5||F.bigT>F.bigU+1,
    more:F.bigU>F.bigT||(F.bigU===F.bigT&&F.xgf>F.xga+0.4),even:Math.abs(F.bigU-F.bigT)<=1&&Math.abs(F.xgf-F.xga)<0.6,
    sofr:F.bigT>F.bigU,gp:cvGp(S),
    polq:!M.pol?"":/pênalti/.test(M.pol.t)?"o pênalti a favor de vocês que não foi marcado":/anulou/.test(M.pol.t)?"o gol de vocês anulado por impedimento":/falta/.test(M.pol.t)?"a falta marcada que matou o contra-ataque de vocês":"o lance polêmico",
    nv:res==="l"?"perderam":res==="d"?"só empataram":"ganharam",semv:res==="l"?"mesmo assim perdeu":"saiu sem vitória"};
  c.pn=null;return c}
/* nome curto do clube e artigo ("o Atlântico", "a União", "os Estivadores") */
const CVCLW=["grêmio","atlético","união","real","operário","comercial","nacional","esporte","sport","américa","ypiranga","guarani","independente","internacional","juventude","ferroviário","portuário","estrela","democrata","palestra","racing","sporting","olímpico","cruzeiro","vasco"];
function cvClub(n,me){n=String(n||"");let x=n.replace(/^(Sociedade Esportiva|Associação Atlética|Associação Desportiva|Sport Club|Esporte Clube|Clube Atlético|Clube de Regatas|Grêmio Esportivo|Grêmio Recreativo|Clube|Associação|Sociedade|Esporte|Sport)\s+/i,"").replace(/\s+(Futebol Clube|Esporte Clube|Atlético Clube|Futebol|FC|EC|AC)$/i,"")||n;
  const w=x.split(" ");let o=[w[0]];const f0=w[0].toLowerCase(),gen=CVCLW.includes(f0)&&w.length>1,lim=gen?(me?20:0):14;{for(let i=1;i<w.length&&(o.join(" ")+" "+w[i]).length<=lim;i++)o.push(w[i]);while(o.length>1&&(/^(de|do|da|dos|das|e)$/.test(o[o.length-1])||(o.length<w.length&&/^(São|Santa|Santo|Nova|Novo|Boa|Bom|Vila|Porto|Rio|Vale|Alto|Monte|Campo|Ponta|Praia|Serra)$/.test(o[o.length-1]))))o.pop()}
  const s=o.join(" "),f=o[0].toLowerCase();let a="o";
  if(["união","associação","sociedade","liga","academia","portuguesa","ponte","chapecoense","ferroviária","caldense","juventus"].includes(f)||(/a$/.test(f)&&!/^(atlética)$/.test(f)))a="a";else if(/(es|os)$/.test(f))a="os";else if(/as$/.test(f))a="as";
  return {s,a}}
function cvArt(n,dflt,me,other){if(!n)return {o:dflt,do:"d"+dflt,no:"n"+dflt,pro:"pr"+dflt,O:dflt.charAt(0).toUpperCase()+dflt.slice(1)};let k=cvClub(n,me);if(other&&!me){const ow=String(other).toLowerCase().split(/\s+/).filter(x=>x.length>3);if(k.s.toLowerCase().split(/\s+/).some(x=>x.length>3&&ow.includes(x))){const x=String(n).replace(/^(Sociedade Esportiva|Associação Atlética|Associação Desportiva|Sport Club|Esporte Clube|Clube Atlético|Clube de Regatas|Grêmio Esportivo|Grêmio Recreativo|Clube|Associação|Sociedade|Esporte|Sport)\s+/i,"").replace(/\s+(Futebol Clube|Esporte Clube|Atlético Clube|Futebol|FC|EC|AC)$/i,"");k={s:x,a:k.a}}}const a=k.a,s=k.s;
  return {o:a+" "+s,do:"d"+a+" "+s,no:"n"+a+" "+s,pro:(a==="o"?"pro":a==="a"?"pra":a==="os"?"pros":"pras")+" "+s,O:a.toUpperCase().slice(0,1)+a.slice(1)+" "+s,s}}
function cvF(s,c){const p=c.pp,O=cvArt(c.op,"o adversário",0,c.me),X=cvArt(c.nx,"o próximo adversário",0,c.me),E=cvArt(c.me,"o time",1),pl=/^(os|as) /.test(O.o);
  return String(s).replace(/\{v:([^|}]*)\|([^}]*)\}/g,(m,a,b)=>pl?b:a).replace(/\{o_op\}/g,O.o).replace(/\{do_op\}/g,O.do).replace(/\{no_op\}/g,O.no).replace(/\{pro_op\}/g,O.pro).replace(/\{O_op\}/g,O.O)
  .replace(/\{o_nx\}/g,X.o).replace(/\{no_nx\}/g,X.no).replace(/\{do_me\}/g,E.do).replace(/\{no_me\}/g,E.no).replace(/\{o_me\}/g,E.o)
  .replace(/\{pl\}/g,c.pl).replace(/\{mn\}/g,c.mn).replace(/\{nw\}/g,c.nw).replace(/\{ws\}/g,c.ws).replace(/\{chP\}/g,()=>{const F=c.F||{},u=F.bigU||0,t=F.bigT||0;if(u===t)return (u===0?"nenhum dos dois times teve chance clara":"as chances claras empataram em "+u)+", e os gols esperados foram de "+cvN1(F.xgf)+" a "+cvN1(F.xga);return (u===0?"vocês não tiveram nenhuma chance clara":"vocês tiveram "+cvCh(u))+", e "+O.o+" "+(t===0?(pl?"não tiveram nenhuma":"não teve nenhuma"):(pl?"tiveram ":"teve ")+cvCh(t))}).replace(/\{nv\}/g,c.nv||"").replace(/\{semv\}/g,c.semv||"").replace(/\{polq\}/g,c.polq||"o lance polêmico").replace(/\{chU\}/g,c.chU).replace(/\{chT\}/g,c.chT).replace(/\{xg\}/g,c.xg)
  .replace(/\{pos\}/g,c.pos).replace(/\{pol\}/g,c.pol||"o lance polêmico").replace(/\{pn\}/g,p?cvSh(p):"ele").replace(/\{age\}/g,p&&p.age||"").replace(/\{n\}/g,c.nn||"")}

/* ---------- banco de perguntas ----------
   s: em que pergunta entra (1 abertura, 2 fato, 3 contexto); j: jornalista; w(c): peso (0 = não entra); p(c): jogador da pergunta
   q: variações (paráfrases); A: respostas {m: movimento, x: variações, a: alvo, chk(c): fato afirmado é verdade?, why(c), fx: extra, k: chave antiga} */
const CVQ=[
 /* ===== 1. ABERTURA ===== */
 {id:"o_gol_w",s:1,j:"g",w:c=>c.res==="w"&&c.d>=3&&!c.big&&c.F.bigU>=c.F.bigT?10:0,
  q:["{pl} {no_op}! Dá pra dizer que foi a melhor atuação do time no ano?","Vitória por {pl}. O que esse placar diz sobre o momento do time?","Que noite! {pl} {no_op}. Como você avalia?"],
  A:[{m:"euforia",x:["Foi uma noite muito boa, mas goleada não ganha campeonato. Amanhã a gente volta pro chão e começa a pensar {no_nx}.","Fico feliz, mas o futebol cobra rápido de quem se acha. Pés no chão, que o campeonato é longo."]},
   {m:"valorizar",x:["O mérito é todo dos jogadores. Fizeram exatamente o que a gente treinou na semana, com intensidade do começo ao fim.","Os jogadores foram perfeitos no que a gente pediu. Essa vitória é deles."]},
   {m:"respeito",x:["Respeito muito {o_op}. O placar foi largo, mas eles nunca desistiram do jogo, e isso tem que ser reconhecido.","Placar desses não diminui {o_op}. Foi um dia em que tudo deu certo pra gente."]},
   {m:"provocar",x:["Recado dado. Quem quiser ganhar da gente vai ter que suar muito.","Hoje ficou claro quem estava mais preparado. {O_op} {v:vai|vão} lembrar desse jogo."]}]},
 {id:"o_gol_eng",s:1,j:"r",w:c=>c.res==="w"&&c.d>=3&&!c.big&&c.F.bigT>c.F.bigU?10:0,
  q:["Placar largo, mas {o_op} {v:criou|criaram} bastante. O placar engana?","Vitória por {pl}, mas {o_op} {v:teve|tiveram} mais chances claras. O placar engana?"],
  A:[{m:"respeito",x:["Engana um pouco. Eles tiveram as chances deles, e a gente foi muito eficiente na frente.","Não foi fácil. Eles criaram, o nosso goleiro apareceu e a gente aproveitou as nossas."]},
   {m:"contestar",x:["Não engana. Gol é o que vale, e a gente fez quando teve a chance."],hl:"Técnico {do_me} defende a goleada"},
   {m:"cobrar",a:"def",x:["Fico com a vitória, mas vou cobrar o espaço que a defesa deu. Contra time melhor, isso custa caro."]}]},
 {id:"o_vit",s:1,j:"r",w:c=>c.res==="w"&&c.d>=1&&c.d<=2&&!c.big&&!c.pens&&!c.comeback&&!c.lateWin&&!c.sofr?10:0,
  q:["Vitória por {pl}. O que mais te agradou e o que ainda preocupa?","Três pontos contra {o_op}. Como você avalia a atuação?","Vitória por {pl}. Foi o jogo que você planejou?"],
  A:[{m:"valorizar",x:["Gostei muito da entrega. O grupo entendeu o plano e executou. Os três pontos são deles.","O time foi muito consistente. Fez o que a gente treinou e mereceu o resultado."]},
   {m:"cobrar",x:["Ganhamos, mas tem coisa pra corrigir. Teve momento em que a gente deixou {o_op} gostar do jogo, e isso eu vou cobrar.","Não vou mentir: dava pra matar o jogo antes. Vitória é bom, mas eu vou cobrar a falta de capricho."]},
   {m:"euforia",x:["Vitória é sempre bom, mas não dá pra achar que está tudo resolvido. É seguir trabalhando, jogo a jogo.","Três pontos importantes, só isso. A gente não pode se iludir com uma vitória."]},
   {m:"explicar",x:["Foi uma vitória justa. Criamos mais e fomos melhores na maior parte do tempo.","Resultado merecido. A gente teve mais chances e controlou o jogo."],chk:c=>c.more,why:c=>"{chP}"}]},
 {id:"o_sofr",s:1,j:"r",w:c=>c.res==="w"&&c.d>=1&&c.d<=2&&!c.big&&!c.pens&&!c.comeback&&c.sofr?10:0,
  q:["Vitória, mas {o_op} {v:criou|criaram} mais. Foi sorte?","{O_op} {v:teve|tiveram} mais chances, e quem ganhou foram vocês. Como explicar?","Três pontos, mas com muito sufoco. Dá pra comemorar uma vitória assim?"],
  A:[{m:"contestar",x:["Não foi bonito, mas a gente soube sofrer, e saber sofrer também é qualidade. Time que quer brigar lá em cima ganha jogo assim."],hl:"Técnico {do_me} defende vitória sofrida"},
   {m:"respeito",x:["Tem que ser honesto: eles foram melhores em boa parte do jogo. Levamos os três pontos, mas eu não saio satisfeito com a atuação."]},
   {m:"valorizar",x:["Quando não dá pra jogar bonito, tem que ter caráter. E esse grupo teve. Ninguém se escondeu."]}]},
 {id:"o_vir",s:1,j:"b",w:c=>c.res==="w"&&c.comeback&&!c.pens?14:0,
  q:["Virada! Como você explica a reação do time?","O time saiu atrás e virou. O que mudou?","Que virada contra {o_op}! De onde veio essa força?"],
  A:[{m:"valorizar",x:["O mérito é deles. Pedi calma, pedi pra continuar fazendo o que a gente treinou, e eles mostraram muita personalidade.","Esse grupo não se entrega. Saiu atrás e foi buscar, com coragem. O mérito da virada é todo deles."]},
   {m:"cobrar",fair:1,x:["Fico feliz com a reação, mas não posso aceitar o começo. Não dá pra dar vantagem e depois sair correndo atrás.","Virar é bonito, mas eu preferia não precisar. O começo foi ruim e isso vai ser corrigido."]},
   {m:"humor",x:["Não precisava de tanta emoção, né? Mas é bom saber que o grupo tem força pra buscar.","Meu coração não aguenta muitos jogos assim. Mas que bom que terminou desse jeito."]}]},
 {id:"o_fim_w",s:1,j:"g",w:c=>c.lateWin&&!c.big?14:0,
  q:["Gol aos {mn} minutos! Já estava conformado com o empate?","A vitória só veio aos {mn}. Como é viver um final desses no banco?","Decidido aos {mn} do segundo tempo. Foi no detalhe?"],
  A:[{m:"valorizar",x:["Esse grupo joga até o apito. O gol no fim é fruto de quem não desistiu.","O mérito é de quem acreditou até o fim. O time tinha perna pra buscar."]},
   {m:"humor",x:["Meu coração não aguenta muitos jogos assim. Mas é desse jeito que a torcida gosta.","Pode ter certeza que eu perdi uns dois anos de vida nesse final. Valeu a pena."]},
   {m:"euforia",x:["Foi no detalhe. Fico feliz, mas a gente precisa resolver os jogos antes, sem depender do último minuto."]}]},
 {id:"o_emp",s:1,j:"r",w:c=>c.res==="d"&&!c.big&&!c.pens?10:0,
  q:["Empate com {o_op}. Ponto ganho ou dois perdidos?","Como você avalia esse empate?","{pl} com {o_op}. Que gosto fica?"],
  A:[{m:"explicar",x:["Fica gosto de dois pontos perdidos. Criamos mais e merecíamos sair com a vitória.","Dois pontos perdidos. A gente foi melhor e não soube transformar isso em gol."],chk:c=>c.more,why:c=>"{chP}"},
   {m:"respeito",x:["É um ponto que a gente tem que respeitar. {O_op} também {v:jogou|jogaram}, e o empate foi justo.","Foi um jogo equilibrado. O empate retrata bem o que aconteceu."],chk:c=>c.even,why:c=>"{chP}"},
   {m:"cobrar",a:"atk",x:["Não saio satisfeito. Faltou capricho no último passe e isso eu vou cobrar do ataque.","Chegamos, mas não finalizamos bem. O ataque sabe que pode mais."]},
   {m:"valorizar",x:["Saio orgulhoso da atitude. O resultado podia ser melhor, mas ninguém se poupou.","O time não se escondeu em nenhum momento. O resultado não foi o ideal, mas a entrega foi."]}]},
 {id:"o_der",s:1,j:"r",w:c=>c.res==="l"&&c.d>=-2&&!c.big&&!c.pens?10:0,
  q:["Derrota por {pl}. Onde o time errou?","Como você explica essa derrota para {o_op}?","O que deu errado hoje?"],
  A:[{m:"assumir",x:["A responsabilidade é minha. Eu escolho o time e a forma de jogar, então a derrota começa por mim.","Eu assumo. O plano não funcionou, e quem montou o plano fui eu."]},
   {m:"contestar",x:["Não acho que jogamos mal. Criamos mais que {o_op}, mas faltou eficácia. O futebol às vezes é assim.","O resultado não mostra o jogo. A gente teve as melhores chances e não converteu."],chk:c=>c.more,why:c=>"{chP}"},
   {m:"cobrar",x:["Faltou intensidade. O time entrou abaixo do que pode e eu vou cobrar isso lá dentro.","Teve muito erro bobo. Assim não dá pra ganhar de ninguém, e o grupo sabe disso."]},
   {m:"proteger",x:["Não vou crucificar ninguém. A gente ganha junto e perde junto, e amanhã volta a trabalhar.","Num dia ruim é fácil apontar o dedo. Eu prefiro abraçar o grupo e corrigir no treino."]}]},
 {id:"o_gol_l",s:1,j:"r",w:c=>c.res==="l"&&c.d<=-3&&!c.pens?12:0,
  q:["Derrota por {pl}. Como se explica um placar desses?","{pl} para {o_op}. O que aconteceu?","Derrota pesada, {pl}. Qual a sua leitura?"],
  A:[{m:"assumir",x:["Não tem explicação que diminua isso. Foi um resultado muito ruim, e a responsabilidade é minha. Peço desculpa ao torcedor."]},
   {m:"proteger",x:["Num dia desses o mais fácil é apontar o dedo pra jogador. Não vou fazer isso. A gente se fecha e responde em campo."]},
   {m:"cobrar",x:["Teve gente que não entrou em campo hoje. Isso vai ser conversado de forma dura, lá dentro."]},
   {m:"explicar",x:["O jogo mudou com a expulsão. Com um a menos por tanto tempo, ficou muito difícil."],w:c=>c.red?3:0}]},
 {id:"o_cl_w",s:1,j:"g",w:c=>c.big&&c.res==="w"&&!c.pens?16:0,
  q:["Vitória sobre {o_op}! Ganhar esse jogo tem outro sabor?","O que essa vitória sobre {o_op} significa?","Jogo grande, vitória. O que você diz pra torcida hoje?"],
  A:[{m:"valorizar",x:["É pra torcida. Ela vive esse jogo a semana inteira e merecia essa alegria.","Essa é do torcedor. A gente sabe o tamanho desse jogo pra ele."],fx:{f:0.01}},
   {m:"provocar",x:["Hoje a cidade é nossa. {O_op} {v:vai|vão} ter que ouvir por um bom tempo.","Jogo grande se ganha assim. {O_op} {v:sabe|sabem} disso agora."]},
   {m:"euforia",x:["Vale muito, mas vale os mesmos três pontos. Amanhã a gente já pensa {no_nx}."]}]},
 {id:"o_cl_l",s:1,j:"r",w:c=>c.big&&c.res==="l"&&!c.pens?16:0,
  q:["Perder {pro_op} pesa mais. Como você recebe essa derrota?","Derrota no jogo grande. O que faltou?","O torcedor esperava muito desse jogo. O que você diz a ele?"],
  A:[{m:"assumir",x:["Pesa, e eu sei. A responsabilidade é minha, e eu entendo a frustração de todo mundo."]},
   {m:"torcida",x:["Sei o que esse jogo significa pro torcedor. Ele tem todo o direito de estar chateado, e eu também estou."]},
   {m:"prometer",x:["No próximo encontro vai ser diferente. Podem me cobrar."]},
   {m:"contestar",x:["Fomos melhores e não ganhamos. Isso dói mais ainda, mas o caminho está certo."],chk:c=>c.more,why:c=>"{chP}"}]},
 {id:"o_cl_d",s:1,j:"b",w:c=>c.big&&c.res==="d"&&!c.pens?16:0,
  q:["Empate no jogo grande. Fica um gosto de quê?","Empate com {o_op}. Satisfeito?","{pl} contra {o_op}. Como você sai desse jogo?"],
  A:[{m:"valorizar",x:["Saio orgulhoso. Foi um jogo de muita entrega dos dois lados, e o meu time não se escondeu."]},
   {m:"explicar",x:["Dava pra ganhar. Criamos mais e faltou só o último toque."],chk:c=>c.more,why:c=>"{chP}"},
   {m:"respeito",x:["Foi um empate justo. {O_op} {v:é muito forte|são muito fortes}, e a gente soube jogar de igual pra igual."]}]},
 {id:"o_pen_w",s:1,j:"b",w:c=>c.pens&&c.res==="w"?18:0,
  q:["Classificação nos pênaltis! Foi no coração?","Passou nos pênaltis. Como você viveu aquela disputa?"],
  A:[{m:"valorizar",x:["Pênalti também é treino. Os meninos bateram com muita confiança, e o mérito é deles."]},
   {m:"humor",x:["Confesso que não consegui olhar algumas cobranças. Mas valeu cada segundo."]},
   {m:"euforia",x:["No tempo normal a gente podia ter resolvido antes. Mas mata-mata é isso, e quem passou fomos nós."]}]},
 {id:"o_pen_l",s:1,j:"r",w:c=>c.pens&&c.res==="l"?18:0,
  q:["Eliminação nos pênaltis. Dá pra culpar a loteria?","Caiu nos pênaltis. O que fica dessa eliminação?"],
  A:[{m:"assumir",x:["Não é loteria, é responsabilidade. Eu escolhi os cobradores, então a eliminação também é minha."]},
   {m:"proteger",x:["Quem bateu e errou teve coragem de ir pra bola. Ninguém aqui vai apontar o dedo pra ele."]},
   {m:"contestar",x:["Jogamos de igual pra igual. A eliminação dói, mas não apaga o que o time fez."],hl:"Técnico {do_me} defende o time após a eliminação"}]},

 /* ===== 2. FATO DO JOGO ===== */
 {id:"f_prox",s:2,j:"r",k:"cob_prox",w:c=>c.prm&&c.prm.proxDue&&c.res!=="w"?40:0,
  q:["Você prometeu uma resposta neste jogo. Ela não veio. O que mudou?","Você tinha prometido reação. Não aconteceu. Como fica a sua palavra?"],
  A:[{m:"assumir",x:["Não cumpri, e reconheço. A resposta não veio e a cobrança é justa."]},
   {m:"contestar",x:["O resultado não veio, mas a postura mudou. E eu sei que me cobram pelo resultado."],chk:c=>!c.bad,why:c=>"{chP}",hl:"Técnico {do_me} diz que a postura mudou"},
   {m:"desviar",x:["O que eu falo pro grupo fica lá dentro. Aqui eu prefiro falar do jogo."]}]},
 {id:"f_fica",s:2,j:"g",k:"fica",w:c=>c.prm&&c.prm.ficaGone?40:0,pn:c=>({name:c.prm.ficaGone}),
  q:["Você garantiu que o {pn} ficava, e ele foi vendido. O torcedor foi enganado?"],
  A:[{m:"assumir",x:["Eu disse e acreditava nisso. O futebol muda rápido, e quem dá a cara aqui sou eu."]},
   {m:"explicar",x:["Chegou uma proposta que mudava a vida dele e ajudava o clube. Não dava pra segurar."]},
   {m:"desviar",x:["Isso é assunto da diretoria. Eu cuido de quem está aqui."]}]},
 {id:"f_tit",s:2,j:"r",k:"cob",w:c=>c.prm&&c.prm.tit&&c.big&&c.res==="l"?30:0,
  q:["Você prometeu título. Depois de hoje, mantém?"],
  A:[{m:"manter",x:["Mantenho. Uma derrota não muda o que esse grupo pode fazer."]},
   {m:"recuar",x:["Falei no calor do momento. Hoje é hora de trabalhar, não de prometer."]},
   {m:"desviar",x:["Agora é pensar no próximo jogo. Título se discute no fim."]}]},
 {id:"f_red",s:2,j:"r",w:c=>c.red?(c.res==="w"?12:22):0,p:c=>c.red,
  q:["O {pn} foi expulso e o time ficou com um a menos. Faltou cabeça?","A expulsão do {pn} custou caro?","Como você viu a expulsão do {pn}?"],
  A:[{m:"proteger",a:"jog",x:["Foi um lance de jogo. O {pn} é intenso e às vezes passa do ponto. Vou conversar com ele, mas não vou expor ninguém aqui."]},
   {m:"cobrar",a:"jog",x:["Não pode acontecer. Num jogo desses a gente não pode ficar com um a menos por um lance evitável, e ele sabe disso."],fair:1},
   {m:"contestar",x:["O cartão foi rigoroso demais. Pra mim era, no máximo, amarelo."],fx:{f:0.005,cr:-1},hl:"Técnico {do_me} reclama da expulsão"}]},
 {id:"f_blown",s:2,j:"r",w:c=>c.blown?9:0,
  q:["O time estava na frente e deixou escapar. O que aconteceu?","Vocês saíram na frente e não seguraram. Faltou maturidade?"],
  A:[{m:"assumir",x:["Eu demorei pra mexer. Quando o jogo pediu proteção, eu não dei, e isso está na minha conta."]},
   {m:"cobrar",a:"def",x:["Faltou maturidade pra segurar o resultado. A defesa recuou demais e chamou o adversário."],fair:1},
   {m:"proteger",x:["O grupo deu tudo. Às vezes o adversário cresce e a gente não consegue segurar. Vamos aprender com isso."]}]},
 {id:"f_late_l",s:2,j:"g",w:c=>c.lateLoss?10:0,
  q:["O gol deles saiu aos {mn}. Faltou concentração no fim?","Perder aos {mn} minutos dói mais?"],
  A:[{m:"cobrar",x:["Faltou, sim. Jogo só acaba quando o juiz apita, e a gente desligou antes."],fair:1},
   {m:"assumir",x:["As trocas que eu fiz no fim não deram certo. Esse gol também é meu."]},
   {m:"respeito",x:["{O_op} {v:teve|tiveram} o mérito de acreditar até o fim. Dói, mas tem que reconhecer."]}]},
 {id:"f_dom",s:2,j:"b",w:c=>c.res!=="w"&&c.F.xgf>=c.F.xga+0.8&&c.F.bigU>=c.F.bigT+2?9:0,
  q:["Foram {chU} contra {chT}. Por que o time não converte?","O time criou muito e {semv}. Falta pontaria?"],
  A:[{m:"valorizar",x:["O mais difícil é criar, e isso a gente está fazendo. O gol vai sair, eu não tenho dúvida."]},
   {m:"cobrar",a:"atk",x:["Chance clara tem que virar gol. Vou cobrar mais capricho na finalização."],fair:1},
   {m:"humor",x:["Se eu soubesse a resposta, já tinha resolvido. A gente treina finalização todo santo dia."]}]},
 {id:"f_piece",s:2,j:"r",w:c=>c.piece>=2||(c.piece>=1&&c.res==="l")?8:0,
  q:["Gol sofrido em bola parada de novo. É falta de treino?","{O_op} {v:marcou|marcaram} de bola parada. A marcação falhou?"],
  A:[{m:"assumir",x:["É responsabilidade da comissão. A gente treina, mas claramente não está funcionando, e eu vou mudar."]},
   {m:"cobrar",a:"def",x:["A marcação é individual. Cada um tem o seu homem, e hoje teve gente que dormiu."],fair:1},
   {m:"contestar",x:["Foi detalhe. No resto do jogo a defesa foi muito bem."],chk:c=>c.F.bigT<=2,why:c=>"{chP}"}]},
 {id:"f_hat",s:2,j:"g",w:c=>c.hat&&c.res!=="l"?9:0,p:c=>c.hat&&c.hat.p,nn:c=>c.hatN,
  q:["O {pn} marcou {n} vezes. É o melhor momento dele?","{n} gols do {pn} hoje. Como você vê a fase dele?"],
  A:[{m:"valorizar",a:"jog",x:["Está voando. Trabalha muito no dia a dia e hoje colheu. Fico muito feliz por ele."]},
   {m:"proteger",x:["Ele merece o destaque, mas os gols nascem do trabalho de todo mundo. Não gosto de destacar um só."]},
   {m:"humor",x:["Fez {n} e ainda reclamou que podia ter feito mais um. É desse tipo de jogador que eu gosto."]}]},
 {id:"f_young",s:2,j:"b",w:c=>c.young&&!c.hat&&c.res!=="l"?8:0,p:c=>c.young&&c.young.p,
  q:["O {pn} tem {age} anos e foi um dos melhores em campo. Ele vira titular?","Com {age} anos, o {pn} jogou com muita personalidade. Dá pra contar com ele sempre?"],
  A:[{m:"valorizar",a:"jog",x:["Tem muito talento e cabeça boa. Está pronto pra ajudar sempre que o time precisar."]},
   {m:"proteger",a:"jog",x:["Calma com o garoto. Ele tem {age} anos e precisa crescer sem pressão. A gente vai cuidar dele."]},
   {m:"prometer",x:["Pode anotar esse nome. Ele vai ser titular desse time por muito tempo."]}]},
 {id:"f_young_l",s:2,j:"b",w:c=>c.young&&c.res==="l"?7:0,p:c=>c.young&&c.young.p,
  q:["Mesmo na derrota, o {pn}, de {age} anos, foi dos poucos que se salvaram. Ele ganha mais espaço?"],
  A:[{m:"valorizar",a:"jog",x:["Ganha. Ele mostrou que está pronto, e quem rende joga."]},
   {m:"proteger",a:"jog",x:["Não quero jogar o peso de uma derrota nas costas de um garoto de {age} anos. Ele vai crescer no tempo dele."]},
   {m:"cobrar",x:["Se um menino de {age} anos consegue jogar assim, os mais experientes têm que dar mais."],fair:1}]},
 {id:"f_worst",s:2,j:"r",w:c=>c.res!=="w"&&c.worst&&(c.worst.p.nota||6)<=5.2&&!(c.worst.pos==="GOL"&&c.ga<=1)?8:0,p:c=>c.worst&&c.worst.p,
  q:["O {pn} teve uma noite difícil. Ele segue com a sua confiança?","A atuação do {pn} foi muito criticada. Ele continua no time?"],
  A:[{m:"proteger",a:"jog",x:["Total. Ninguém joga mal porque quer. Ele tem a minha confiança e vai dar a volta por cima."],nx:"q_prot"},
   {m:"cobrar",a:"jog",x:["Ele sabe que pode render mais. Vamos conversar, e a resposta tem que vir no treino."],nx:"q_cob"},
   {m:"desviar",x:["Não vou falar de individual. O resultado é do time inteiro."]}]},
 {id:"f_gk",s:2,j:"b",w:c=>c.gk&&c.res!=="l"?7:0,p:c=>c.gk&&c.gk.p,
  q:["O {pn} fez defesas importantes. Ele segurou o resultado?","Noite de gala do {pn} no gol. Foi o melhor em campo?"],
  A:[{m:"valorizar",a:"jog",x:["Segurou, sim. Goleiro bom é o que aparece quando o time mais precisa, e ele apareceu."]},
   {m:"assumir",x:["Se ele precisou aparecer tanto, é porque a gente deu espaço demais. Isso eu tenho que corrigir."]},
   {m:"humor",x:["Vou ter que pagar um almoço pra ele essa semana. Mereceu."]}]},
 {id:"f_hurt",s:2,j:"b",w:c=>c.hurt?6:0,p:c=>c.hurt,
  q:["O {pn} saiu machucado. Já tem notícia?","Preocupa a lesão do {pn}?"],
  A:[{m:"explicar",x:["Ainda é cedo. O departamento médico avalia amanhã, mas me preocupa, sim."]},
   {m:"proteger",a:"jog",x:["Torço pra não ser nada. É um jogador importante, e o grupo sente quando ele não está."]},
   {m:"desviar",x:["Não vou especular. Amanhã sai o boletim do departamento médico."]}]},
 {id:"f_pol",s:2,j:"g",w:c=>c.pol?(c.res==="w"&&c.d>=2?2:18):0,
  q:["Como você viu {polq}?","Sobre {polq}: o árbitro errou?"],
  A:[{m:"contestar",x:["Pra mim foi claro. Um lance desses muda o jogo, e o árbitro precisa estar mais atento."],fx:{f:0.01,cr:-1},hl:"Técnico {do_me} reclama da arbitragem"},
   {m:"explicar",x:["Não vou falar de arbitragem. A gente tem que fazer a nossa parte, e é nisso que eu foco.","Vi o lance, mas prefiro falar do que o meu time fez em campo."]},
   {m:"desviar",x:["Vou rever com calma antes de falar. Do banco, na hora, é difícil."]}]},
 {id:"f_redT",s:2,j:"r",w:c=>c.redT&&c.res!=="w"?10:0,
  q:["{O_op} {v:jogou|jogaram} com um a menos e mesmo assim vocês {nv}. Por quê?","Com um a mais, o que faltou pra vencer?"],
  A:[{m:"assumir",x:["Errei na leitura. Com um a mais, eu tinha que ter adiantado o time mais cedo."]},
   {m:"cobrar",x:["Faltou ocupar os espaços. Com um a mais o jogo pede paciência, e a gente teve pressa."],fair:1},
   {m:"respeito",x:["{O_op} se {v:fechou|fecharam} muito bem. Mérito deles também."]}]},
 {id:"f_seqw",s:2,j:"g",w:c=>c.ws>=3&&c.res==="w"?7:0,
  q:["São {ws} vitórias seguidas. Qual é o segredo?","{ws} jogos ganhando. O que mudou nesse time?"],
  A:[{m:"valorizar",x:["Não tem segredo: trabalho e um grupo que acredita no que faz."]},
   {m:"euforia",x:["Sequência boa não ganha nada sozinha. A gente pensa só no próximo jogo."]},
   {m:"humor",x:["Se eu contar o segredo, os outros técnicos copiam. Mas é trabalho, só isso."]}]},
 {id:"f_plan_d",s:2,j:"b",w:c=>c.res==="d"?3:0,
  q:["Em que momento o jogo escapou?","O que faltou pra transformar o empate em vitória?"],
  A:[{m:"explicar",x:["Quando a gente recuou demais. Chamou o adversário e perdeu o controle."]},
   {m:"cobrar",a:"atk",fair:1,x:["Na finalização. Chance boa tem que virar gol, e hoje não virou."]},
   {m:"assumir",x:["Talvez eu tenha mexido tarde. Esse empate também passa por mim."]}]},
 {id:"f_plan",s:2,j:"b",w:c=>c.res==="w"?2:0,
  q:["Qual foi o momento que decidiu o jogo pra você?","Em que momento você sentiu que o jogo estava na mão?"],
  A:[{m:"explicar",x:["Quando a gente ganhou as segundas bolas no meio-campo. Ali o jogo mudou de cara."]},
   {m:"valorizar",x:["A volta do intervalo. O time entendeu o que eu pedi e voltou mais ligado."]},
   {m:"desviar",x:["Teve vários. Prefiro rever o jogo com calma antes de apontar um."]}]},
 {id:"f_plan_l",s:2,j:"b",w:c=>c.res==="l"?3:0,
  q:["O que faltou pra buscar o resultado?","Na sua visão, o que faltou hoje?"],
  A:[{m:"cobrar",a:"atk",x:["Faltou agressividade na frente. A gente chegou pouco na área."],fair:1},
   {m:"assumir",x:["Faltou eu mexer antes. Demorei pra mudar o desenho."]},
   {m:"explicar",x:["Faltou o último passe. A gente chegou, mas não concluiu bem."]}]},

 /* ===== 3. CONTEXTO ===== */
 {id:"q_prot",s:3,j:"g",fu:1,p:c=>c.pp,
  q:["Mas a torcida pegou no pé do {pn}. Não é hora de tirar ele do time?"],
  A:[{m:"proteger",a:"jog",x:["Não. Eu não mudo de opinião por uma noite ruim."]},
   {m:"explicar",x:["Vou ver como ele está na semana, como faço com todos. Quem estiver melhor joga."]},
   {m:"cobrar",a:"jog",x:["Ele precisa responder. A confiança está lá, mas o lugar no time é de quem rende."]}]},
 {id:"q_cob",s:3,j:"b",fu:1,p:c=>c.pp,
  q:["Essa cobrança em público não pode derrubar o {pn}?"],
  A:[{m:"manter",x:["Ele é adulto e sabe que eu cobro porque acredito nele."]},
   {m:"recuar",x:["Talvez eu tenha falado demais. Vou conversar com ele olho no olho."]},
   {m:"desviar",x:["O que eu tenho pra falar com ele eu falo lá dentro."]}]},
 {id:"q_press",s:3,j:"r",w:c=>c.res!=="w"&&c.nw>=3?16:0,
  q:["São {nw} jogos sem vencer e a torcida protestou. O seu cargo está ameaçado?","A torcida pediu a sua saída. Você se sente respaldado?"],
  A:[{m:"cargo",x:["Me sinto respaldado. Ninguém da diretoria me falou nada, e eu sigo trabalhando como sempre."]},
   {m:"torcida",x:["O torcedor tem razão de cobrar. Ele paga, vem ao estádio e merece mais do que a gente está entregando."]},
   {m:"prometer",x:["A reação começa no próximo jogo. Podem me cobrar."]}]},
 {id:"q_sonho",s:3,j:"g",w:c=>c.res==="w"&&c.gp>=5&&c.pos<=4&&(c.ws>=2||c.d>=2)&&c.good?9:0,
  q:["A torcida já fala em título. Dá pra sonhar?","Com esse futebol, o time é candidato?"],
  A:[{m:"euforia",x:["Sonhar é de graça, mas o campeonato é longo. A gente pensa no próximo jogo."]},
   {m:"prometer",x:["Esse grupo tem condição de brigar por tudo, e vai brigar."]},
   {m:"humor",x:["O torcedor pode sonhar à vontade. Eu tenho que acordar cedo pra treinar."]}]},
 {id:"q_z4",s:3,j:"r",w:c=>c.league&&c.gp>=5&&c.n>=8&&c.pos>c.n-4?12:0,
  q:["O time está na zona de rebaixamento. Como sair dessa?","Você acredita que dá pra escapar da zona?"],
  A:[{m:"assumir",x:["Trabalhando mais e falando menos. A responsabilidade de tirar o time daí é minha."]},
   {m:"proteger",x:["Com esse grupo. Eu confio nesses jogadores, e é com eles que a gente vai sair."]},
   {m:"prometer",x:["Esse time não vai cair. Pode escrever."]}]},
 {id:"q_lider",s:3,j:"b",w:c=>c.league&&c.gp>=5&&c.pos===1&&c.res!=="l"&&c.nw<3?9:0,
  q:["Vocês estão na liderança. Pesa ser o time a ser batido?","Na liderança, o peso aumenta?"],
  A:[{m:"euforia",x:["Liderança agora não vale nada. Vale lá no fim."]},
   {m:"valorizar",x:["Não pesa. Esse grupo gosta de responsabilidade."]},
   {m:"provocar",rv:"none",x:["Pesa pra quem está atrás."],hl:"Técnico {do_me} manda recado aos rivais"}]},
 {id:"q_nx",s:3,j:"b",w:c=>c.nx&&c.nx!==c.op?5:0,
  q:["O próximo jogo é contra {o_nx}. O que dá pra esperar?","Já dá pra pensar {no_nx}?"],
  A:[{m:"respeito",x:["Adversário duro, bem treinado. Vai ser mais um jogo difícil.","Time organizado, que sabe o que quer. Vamos estudar bem."]},
   {m:"confianca",x:["Respeito, mas a gente vai pra ganhar. Não tem outro pensamento.","Vai ser duro, mas a gente vai lá pra buscar os três pontos."]},
   {m:"euforia",x:["Primeiro descansar. Amanhã a gente começa a estudar {o_nx}, que vai ser duro."]}]},
 {id:"q_reac",s:3,j:"r",w:c=>c.res==="l"?3:0,
  q:["O que precisa mudar já pro próximo jogo?","Qual é a primeira coisa que você vai mudar a partir de amanhã?"],
  A:[{m:"cobrar",fair:1,x:["Atitude. Tática a gente ajusta, mas atitude não se treina, se cobra."]},
   {m:"assumir",x:["Começa por mim. Vou rever as minhas escolhas e o jeito de jogar."]},
   {m:"explicar",x:["Detalhes: bola parada, último passe e concentração. É isso que a gente vai treinar."]}]},
 {id:"q_sem",s:3,j:"b",w:c=>c.res==="w"?3:0,
  q:["Como fica o grupo pra semana que vem?","Qual é o clima no vestiário agora?"],
  A:[{m:"euforia",x:["Feliz, mas sabendo que nada está ganho. Amanhã já é outra semana de trabalho.","Leve, mas com os pés no chão. Vitória não pode virar acomodação."]},
   {m:"valorizar",x:["Confiante. Quando o grupo vê o trabalho dando resultado, ele acredita ainda mais.","Muito bom. É um grupo que se ajuda, e isso aparece em campo."]},
   {m:"humor",x:["Feliz e querendo folga amanhã. Vou ver se o preparador físico deixa.","Tem música alta lá dentro. Hoje eu deixo."]}]},
 {id:"q_sem_d",s:3,j:"b",w:c=>c.res==="d"?3:0,
  q:["Como fica o grupo pra semana que vem?","Qual é o clima no vestiário agora?"],
  A:[{m:"explicar",x:["Chateado. A gente queria os três pontos, e o grupo sabe disso.","Incomodado, e tem que estar. Ninguém aqui gosta de empatar."]},
   {m:"proteger",x:["Fechado. O resultado não veio, mas ninguém aqui baixa a cabeça.","Unido. Quando o resultado não vem, o grupo se fecha ainda mais."]},
   {m:"cobrar",fair:1,x:["Cobrando uns aos outros, que é o que tem que acontecer. Empate não pode virar costume."]}]},
 {id:"q_tor",s:3,j:"g",w:c=>2,
  q:["Que recado você deixa pro torcedor?","O que você diz pro torcedor que veio hoje?"],
  A:[{m:"valorizar",x:["Obrigado pelo apoio. Esse grupo joga por eles.","Que continue empurrando. A gente sente cada grito lá de dentro."],fx:{f:0.005}},
   {m:"prometer",x:["Que continue com a gente. Vai valer a pena.","Pode confiar. Esse time ainda vai dar muita alegria."]},
   {m:"desviar",x:["O recado a gente dá em campo.","Recado eu não mando. Eu trabalho."]}]}
];
const cvQ=id=>CVQ.find(q=>q.id===id);

/* ---------- monta a coletiva ---------- */
function cvMem(S){const o=prCred(S);return o.cvU=o.cvU||[]}
function cvRecent(c){try{return prCred(c.S).cvL||[]}catch(e){return []}}
function cvPickQ(c,s,used,C){const rec=cvRecent(c),pids=C?C.qs.map(x=>x.pid).filter(x=>x!=null):[],said=C?C.log.map(x=>x.a).join(" "):"";
  const L=CVQ.filter(q=>q.s===s&&!q.fu&&!used.includes(q.id)).map(q=>{let w=q.w?q.w(c):0;if(w<=0)return [q,0];
    if(rec.includes(q.id))w*=s===3?0.15:0.5;
    if(q.p){const p=q.p(c);if(p&&p.id!=null&&pids.includes(p.id))w=0}
    if(q.id==="q_nx"&&c.nx&&said.includes(cvClub(c.nx).s))w=0;
    if(q.id==="q_sonho"&&used.includes("f_seqw"))w=0;
    return [q,w]}).filter(x=>x[1]>0);if(!L.length)return null;
  const top=Math.max(...L.map(x=>x[1]));let C2=L;if(s===1)C2=L.filter(x=>x[1]===top);else if(Math.random()<0.7)C2=L.filter(x=>x[1]>=top*0.8);
  let t=C2.reduce((a,x)=>a+x[1],0)*Math.random();for(const x of C2){t-=x[1];if(t<=0)return x[0]}return C2[C2.length-1][0]}
function cvMk(S,c,q,ex){const U=cvMem(S),qi=(()=>{const I=q.q.map((x,i)=>i),f=I.filter(i=>!U.includes(q.id+":"+i));return f.length?f[Math.floor(Math.random()*f.length)]:I.slice().sort((x,y)=>U.indexOf(q.id+":"+y)-U.indexOf(q.id+":"+x))[0]})();
  U.unshift(q.id+":"+qi);prCred(S).cvU=U.slice(0,CVMEM);
  const pp=q.p?q.p(c):q.pn?q.pn(c):(ex&&ex.pp)||null;if(pp&&pp.name&&!pp.id&&q.pn){}const nn=q.nn?q.nn(c):"";
  let A=q.A.map((a,i)=>[a,i]).filter(([a])=>!a.w||a.w(c)>0);
  if(!(ex&&ex.all)){if(A.length>3){const keep=A.filter(([a])=>a.m==="assumir"||a.chk);let rest=A.filter(x=>!keep.includes(x)).sort(()=>Math.random()-0.5);A=keep.slice(0,2).concat(rest).slice(0,3)}}
  A=A.sort(()=>Math.random()-0.5);
  return {id:q.id,j:q.j,qi,pid:pp&&pp.id!=null?pp.id:null,pnm:pp?pp.name:null,page:pp?pp.age:null,nn,A:A.map(([a,i])=>({i,xi:Math.floor(Math.random()*a.x.length)}))}}
function cvNew(S,M,o){o=o||{};const c=cvCtx(S,M),Q1=o.q1?cvQ(o.q1):cvPickQ(c,1,[]);if(!Q1)return null;return {v:1,qs:[cvMk(S,c,Q1,o)],i:0,log:[],done:false,all:!!o.all,cr0:prCred(S).cred}}
/* jogador da pergunta, reconstruído a partir do save */
function cvPlayer(S,Q){if(!Q)return null;if(Q.pid!=null){const p=(typeof capAll==="function"?capAll(S):squad(S)).find(x=>x.id===Q.pid)||squad(S).find(x=>x.id===Q.pid);if(p)return p}return Q.pnm?{name:Q.pnm,age:Q.page}:null}
function cvCtxQ(S,M,Q){const c=cvCtx(S,M);c.pp=cvPlayer(S,Q);c.nn=Q.nn;return c}
function cvQText(S,M,Q){if(Q.rep)return Q.rep;const q=cvQ(Q.id);return cvF(q.q[Q.qi]||q.q[0],cvCtxQ(S,M,Q))}
function cvAText(S,M,Q,k){const a=cvAns(Q,k),c=cvCtxQ(S,M,Q);return a?cvF(a.x[Q.A[k].xi]||a.x[0],c):""}
function cvAns(Q,k){if(Q.rep)return CVREP[Q.A[k].i];const q=cvQ(Q.id);return q&&q.A[Q.A[k].i]}

/* réplica quando o que você afirmou não bate com os números */
const CVREP=[{m:"manter",x:["Mantenho. Cada um viu um jogo, e eu vi o meu time melhor."],fx:{cr:-2}},
 {m:"recuar",x:["Tem razão, os números não mentem. Faltou muito hoje e eu preciso reconhecer."],fx:{cr:3}},
 {m:"desviar",x:["Não vou ficar discutindo número. Vamos trabalhar."],fx:{cr:-1}}];
function cvRep(S,why){return {rep:"Com todo o respeito, professor: "+why+". Dá pra sustentar o que você disse?",j:"r",id:"rep",A:CVREP.map((a,i)=>({i,xi:0}))}}

/* ---------- efeitos ---------- */
function cvFair(S,M,a,pp,c){const F=prFacts(S,M);if(a==="jog")return ((pp&&pp.nota)||6)<6.2;
  if(a==="def")return F.nDef<6.2||(c&&(c.ga>=2||c.F.bigT>=3));if(a==="atk")return F.nAtk<6.2||(c&&c.res!=="w"&&!(c.gf>=2));
  return F.nAll<6.2||(c&&(c.res==="l"&&!c.more||c.bad||c.res!=="w"&&c.F.bigT>=c.F.bigU||c.res==="w"&&(c.ga>=2||c.ga>=1&&c.F.bigT>=c.F.bigU-1)))}
function cvEff(S,M,Q,k,dry){
  const A=cvAns(Q,k);if(!A)return {chips:[],out:[],cr:0};const c=cvCtxQ(S,M,Q),car=S.car,o=prCred(S),kk=0.5+o.cred/100,mv=A.m,base=CVMV[mv]||["","",null];
  const a=A.a||base[2]||"grupo",pp=c.pp,chips=[],out=[];let cr=0,f=0,g=0;
  const L=S.slots.filter(z=>z.p).map(z=>z.p),tg=a==="jog"?(pp&&pp.id!=null?[pp]:[]):a==="def"?S.slots.filter(z=>z.p&&PRSEC.def.includes(z.pos)).map(z=>z.p):a==="atk"?S.slots.filter(z=>z.p&&PRSEC.atk.includes(z.pos)).map(z=>z.p):L;
  const nm=a==="jog"?(pp?cvSh(pp):"o jogador"):a==="def"?"a defesa":a==="atk"?"o ataque":"o grupo",nmD=a==="jog"?(pp?"de "+cvSh(pp):"do jogador"):a==="def"?"da defesa":a==="atk"?"do ataque":"do grupo";
  const mor=(ps,fn)=>{if(!dry)ps.forEach(p=>{p.moral=clamp((p.moral||0)+fn(p),-5,5)})};
  if(mv==="assumir"){g+=0.3;cr+=2;chips.push("Grupo +","Credibilidade +2");out.push("o grupo viu você chamar a responsabilidade")}
  if(mv==="proteger"){mor(tg,p=>{const t=perfOf(p);return (t==="Sensível"?0.5:t==="Chinelinho"?-0.05:0.3)*kk});chips.push("Moral "+nmD+" +");out.push(nm+" sentiu o apoio");if(c.res==="l"&&c.d<=-3){f-=0.005;chips.push("Torcida −")}}
  if(mv==="valorizar"){const bad=c.res==="l"&&cvFair(S,M,a,pp,c)&&(Q.id||"").charAt(0)!=="q"&&!/^(k_pen|v_pen)/.test(Q.id||"");mor(tg,p=>{const t=perfOf(p);return (t==="Vaidoso"?0.4:t==="Sensível"?0.35:t==="Chinelinho"?-0.05:0.25)*kk});
    if(bad){cr-=2;chips.push("Moral +","Soa vazio: credibilidade −2");out.push("elogio depois de atuação ruim soou vazio")}else{cr+=1;chips.push("Moral +","Credibilidade +1");out.push(nm+" se sentiu valorizado")}}
  if(mv==="cobrar"){const fair=A.fair||cvFair(S,M,a,pp,c);mor(tg,p=>{const t=perfOf(p);return (t==="Sensível"?-0.6:["Casca grossa","Chinelinho","Líder"].includes(t)?0.2:t==="Vaidoso"?-0.3:t==="Esquentado"?-0.1:-0.3)+(fair?0:-0.2)});
    if(!dry)tg.forEach(p=>{if(perfOf(p)==="Esquentado")p.pil=Math.max(p.pil||0,1)});
    if(fair){cr+=2;if(c.res!=="w")f+=0.01;chips.push("Cobrança justa: credibilidade +2","Sensível sente");out.push("cobrança justa")}else{cr-=4;chips.push("Injusta: "+(a==="grupo"?"o time":nm)+" jogou bem","Credibilidade −4");out.push("cobrança injusta, "+nm+" não gostou")}}
  if(mv==="provocar"&&c.res==="l"&&A.rv==="none"){cr-=2;f-=0.005;chips.push("Tom arrogante depois de derrota: credibilidade −2");out.push("o tom arrogante depois da derrota irritou a torcida")}
  else if(mv==="provocar"){f+=0.02;g+=0.1;const rv=A.rv==="nx"?c.nx:A.rv==="none"?"":c.op;if(!dry&&car&&rv){car.rivB=car.rivB||{};car.rivB[rv]=1}chips.push("Torcida +",rv?(A.rv==="nx"?cvArt(rv).O+({o:" entra embalado",a:" entra embalada",os:" entram embalados",as:" entram embaladas"}[cvClub(rv).a]):"Rival embalado no próximo encontro"):"Os rivais ouviram");out.push(rv?"torcida inflamada, e "+cvArt(rv).o+(/^(os|as) /.test(cvArt(rv).o)?" guardam":" guarda")+" a raiva":"torcida inflamada")}
  if(mv==="prometer"){const crv=c.pos<=4||c.big;if(o.cred<35){cr-=3;chips.push("Credibilidade baixa: vão desconfiar")}
    if(crv){g+=0.3;f+=0.02;chips.push("Torcida e grupo +","Fica anotado e será cobrado");out.push("a torcida comprou a promessa")}else{g+=0.1;f+=0.005;cr-=3;chips.push("Pouca gente acredita: credibilidade −3","Fica anotado");out.push("pouca gente acreditou")}
    if(!dry&&car){const m=car.prm=car.prm||{};if(c.res==="w"&&Q.id!=="q_z4")m.tit=car.year;else m.proxDue=1}}
  if(mv==="desviar"){if(Q.id&&cvQ(Q.id)&&cvQ(Q.id).s===1&&c.res==="l"){cr-=1;chips.push("Fugiu da pergunta: credibilidade −1");out.push("ficou a impressão de fuga")}else if(A.fx&&A.fx.cr<0){out.push("fugir dos números pegou mal")}else{chips.push("Nada muda");out.push("a resposta passou sem barulho")}}
  if(mv==="euforia"){cr+=1;g+=0.05;chips.push("Credibilidade +1","Grupo focado");out.push("o discurso de pés no chão pegou bem")}
  if(mv==="respeito"){cr+=1;chips.push("Credibilidade +1");out.push("a imprensa elogiou o respeito ao adversário")}
  if(mv==="torcida"){f+=0.01;cr+=1;g-=0.05;chips.push("Torcida +","Credibilidade +1");out.push("a torcida se sentiu ouvida")}
  if(mv==="confianca"){f+=0.01;g+=0.05;chips.push("Torcida +","Grupo +");out.push("a torcida gostou da confiança")}
  if(mv==="humor"){g+=0.1;chips.push("Clima leve: grupo +");out.push("a sala riu junto")}
  if(mv==="cargo"){chips.push("Nada muda");out.push("o assunto cargo segue no ar")}
  if(mv==="explicar"&&!A.chk){chips.push("Neutro");out.push("explicação clara, sem polêmica")}
  if(mv==="contestar"&&!A.chk){if(!(A.fx&&A.fx.cr))chips.push("Firme, sem número pra conferir");out.push(A.fx&&A.fx.f?"reclamar agradou a torcida, mas a imprensa torceu o nariz":"a resposta firme dividiu opiniões")}
  if(mv==="manter"){chips.push("Firme");out.push("você manteve a posição")}
  if(mv==="recuar"){g+=0.05;chips.push("Grupo +");out.push("o recuo acalmou o ambiente")}
  if(A.fx){if(A.fx.cr){cr+=A.fx.cr;chips.push("Credibilidade "+(A.fx.cr>0?"+":"−")+Math.abs(A.fx.cr))}if(A.fx.f){f+=A.fx.f;if(!chips.includes("Torcida +"))chips.push("Torcida +")}}
  let lie=null;if(A.chk){const ok=!!A.chk(c);if(ok){cr+=2;out.push("e os números confirmam: "+cvF(A.why?A.why(c):"",c))}else{cr-=4;lie=cvF(A.why?A.why(c):"os números dizem outra coisa",c);out.push("mas os números não batem")}
    chips.push("Afirma um fato: vão conferir")}
  if(!dry){if(g)mor(L,()=>g>0?g*kk:g);if(f&&car){const mc=carClub(car);if(mc)mc.fans=clamp((mc.fans||1)*(1+(f>0?f*kk:f)),.5,2.5)}if(cr>0&&o.cred>=75)cr=Math.max(1,Math.round(cr/2));o.cred=clamp(o.cred+cr,0,100)}
  return {chips,out,cr,lie}}

/* ---------- responder ---------- */
function cvAnswer(S,M,k){const C=M.cv;if(!C||C.done)return;const Q=C.qs[C.i];if(!Q||!Q.A[k])return;
  const A=cvAns(Q,k),txt=cvAText(S,M,Q,k),qt=cvQText(S,M,Q),e=cvEff(S,M,Q,k,false),o=prCred(S);
  const q=cvQ(Q.id);if(q&&q.k&&S.car&&S.car.prm){const m=S.car.prm;if(q.k==="cob_prox")delete m.proxDue;if(q.k==="fica"){delete m.ficaGone;delete m.fica}if(q.k==="cob")delete m.tit}
  const al=A.a||(CVMV[A.m]||[])[2]||"grupo",pq=cvCtxQ(S,M,Q).pp;C.log.push({j:Q.j,q:qt,a:txt,m:A.m,al,pn:pq?cvSh(pq):"",hl:A.hl||null,lie:!!e.lie,r:(e.out.join(", ")||"").replace(/^./,x=>x.toUpperCase())+(e.out.length?".":"")+(e.cr?(o.cred>=100&&e.cr>0?" Credibilidade no máximo.":" Credibilidade "+(e.cr>0?"+":"−")+Math.abs(e.cr)+" (agora "+Math.round(o.cred)+")."):"")});
  if(S.car)S.car.prN=0;
  /* próxima pergunta */
  const n=C.qs.length,cx0=cvCtxQ(S,M,Q),ids=C.qs.map(x=>x.id),strong=(cx0.red&&!ids.includes("f_red"))||(cx0.pol&&!ids.includes("f_pol")&&!(cx0.res==="w"&&cx0.d>=2)),chain=C.qs.some(x=>x.id==="rep"||(cvQ(x.id)||{}).fu);
  if(n>=CVN&&!(n===CVN&&strong&&chain)){C.done=true;C.hl=cvHead(S,M,C);cvRemember(S,C);return}
  const c=cvCtxQ(S,M,Q),used=C.qs.map(x=>x.id);let nx=null;
  if(e.lie&&Q.id!=="rep")nx=cvRep(S,e.lie);
  else if(A.nx&&cvQ(A.nx)){const pp=c.pp;nx=cvMk(S,c,cvQ(A.nx),{pp})}
  else if(n>=CVN){const qq=cvQ(cx0.red&&!ids.includes("f_red")?"f_red":"f_pol");nx=cvMk(S,c,qq)}
  else{const s=Q.id==="rep"?2:Math.min(3,(q?q.s:2)+1);let qq=cvPickQ(c,s,used,C);if(!qq&&s===2)qq=cvPickQ(c,3,used,C);if(!qq&&s===3)qq=null;if(qq)nx=cvMk(S,c,qq)}
  if(!nx){C.done=true;C.hl=cvHead(S,M,C);cvRemember(S,C);return}
  C.qs.push(nx);C.i=C.qs.length-1}
function cvRemember(S,C){try{const o=prCred(S);o.cvL=C.qs.map(x=>x.id).concat(o.cvL||[]).slice(0,9)}catch(e){}}
function cvEnd(S,M){const C=M.cv;if(!C||C.done)return;C.done=true;C.cut=1;cvRemember(S,C);if(C.log.length===0){prCred(S).cred=clamp(prCred(S).cred-1,0,100)}if(S.car)S.car.prN=0;C.hl=cvHead(S,M,C)}
/* manchete do dia seguinte, pelo movimento mais forte */
const CVHL={assumir:"Técnico {do_me} chama a responsabilidade",proteger:"Técnico {do_me} blinda o elenco",valorizar:"Técnico {do_me} exalta o grupo",cobrar:"Técnico {do_me} cobra o elenco em público",
 provocar:"Técnico {do_me} provoca {o_op}",recado:"Técnico {do_me} manda recado aos rivais",prometer:"Técnico {do_me} faz promessa, e a torcida vai cobrar",desviar:"Técnico {do_me} foge das perguntas",euforia:"Técnico {do_me} pede pés no chão",
 respeito:"Técnico {do_me} elogia {o_op}",explicar:"Técnico {do_me} analisa o jogo com calma",contestar:"Técnico {do_me} defende o time",torcida:"Técnico {do_me} dá razão à torcida",humor:"Coletiva leve e bem-humorada {no_me}",
 cargo:"Técnico {do_me} diz que está respaldado",recuar:"Técnico {do_me} recua depois de pergunta dura",manter:"Técnico {do_me} mantém o discurso",confianca:"Técnico {do_me} mostra confiança"};
const CVHP=["contestar","provocar","prometer","cobrar","assumir","torcida","cargo","desviar","proteger","euforia","respeito","valorizar","explicar","humor","manter","recuar"];
const CVHW={contestar:5,provocar:6,prometer:5,cobrar:4,assumir:4,torcida:4,cargo:4,recuar:3,proteger:3,manter:2,euforia:2,respeito:2,valorizar:2,confianca:2,desviar:1,explicar:1,humor:1};
function cvHead(S,M,C){if(C.cut&&!C.log.length)return "Técnico deixa a sala de imprensa sem responder";
  const c={S,M,F:{},op:M.opp&&M.opp.name||"",nx:"",me:cvMe(S),pl:"",mn:"",nw:"",ws:"",chU:"",chT:"",xg:""};
  if(C.log.some(x=>x.lie)&&!C.log.some(x=>x.m==="recuar"))return cvF("Números desmentem o técnico {do_me}",c);
  const nd=C.log.filter(x=>x.m==="desviar").length;if(nd>=2)return cvF(CVHL.desviar,c);
  let b=null;C.log.forEach(x=>{const w=(CVHW[x.m]||1)+(x.hl?0.5:0);if(x.m!=="desviar"&&(!b||w>b.w))b={w,x}});if(!b)return cvF(CVHL.valorizar,c);
  const k=b.x.m==="provocar"&&!b.x.hl&&/^Pesa pra quem/.test(b.x.a)?"recado":b.x.m;
  if(k==="cobrar"&&!b.x.hl){const w=M.gf>M.ga,t=b.x.al==="jog"&&b.x.pn?b.x.pn:b.x.al==="def"?"a defesa":b.x.al==="atk"?"o ataque":"o elenco";return cvF((w?"Mesmo na vitória, técnico {do_me} cobra ":"Técnico {do_me} cobra ")+t+" em público",c)}
  if(k==="proteger"&&b.x.al==="jog"&&b.x.pn&&!b.x.hl)return cvF("Técnico {do_me} sai em defesa de "+b.x.pn,c);
  if(k==="valorizar"&&b.x.al==="jog"&&b.x.pn&&!b.x.hl)return cvF("Técnico {do_me} exalta "+b.x.pn,c);
  return cvF(b.x.hl||CVHL[k]||CVHL.valorizar,c)}

/* ---------- tela ---------- */
try{if(typeof document!=="undefined"&&document.createElement&&document.head){const st=document.createElement("style");st.textContent=
 ".cv181{position:relative;overflow:hidden;padding:0!important;border:1px solid rgba(46,230,196,.35)!important;background:linear-gradient(180deg,#0F1B2E,#0A1322)!important;box-shadow:0 10px 30px rgba(0,0,0,.45)}"+
 ".cv181 .cvWall{height:26px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.05) 0 120px,rgba(46,230,196,.06) 120px 240px);display:flex;align-items:center;overflow:hidden;white-space:nowrap;font:800 .62rem/1 system-ui;letter-spacing:.22em;color:rgba(255,255,255,.28);text-transform:uppercase}"+
 ".cv181 .cvTop{display:flex;align-items:center;gap:10px;padding:12px 14px 8px}.cv181 .cvMic{width:38px;height:38px;border-radius:50%;background:#2EE6C4;color:#111;display:grid;place-items:center;font-size:1.2rem;flex:none;box-shadow:0 0 0 4px rgba(46,230,196,.18)}"+
 ".cv181 .cvTop b{display:block;font-size:1.05rem;letter-spacing:.02em}.cv181 .cvTop small{color:#9FB0C8;font-size:.76rem}.cv181 .cvBody{padding:4px 14px 14px}"+
 ".cv181 .cvJ{display:flex;align-items:center;gap:8px;margin:10px 0 6px}.cv181 .cvAv{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font:800 .7rem/1 system-ui;color:#fff;flex:none}"+
 ".cv181 .cvAv.r{background:#C0392B}.cv181 .cvAv.b{background:#1E8449}.cv181 .cvAv.g{background:#7D3C98}.cv181 .cvJ span{font-size:.78rem;color:#C9D4E3}.cv181 .cvJ span i{font-style:normal;color:#7F8EA3}"+
 ".cv181 .cvQ{background:#1B2A42;border-radius:4px 16px 16px 16px;padding:11px 13px;font-size:1rem;font-weight:700;line-height:1.35;color:#F4F1E6}"+
 ".cv181 .cvAs{display:flex;flex-direction:column;gap:8px;margin-top:10px}.cv181 .cvA{display:block;width:100%;text-align:left;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);border-radius:16px 4px 16px 16px;padding:10px 12px;color:#EDEAE0;cursor:pointer}"+
 ".cv181 .cvA:active{transform:scale(.99)}.cv181 .cvA small{display:block;color:#2EE6C4;font-weight:800;letter-spacing:.08em;text-transform:uppercase;font-size:.64rem;margin-bottom:4px}"+
 ".cv181 .cvA span{display:block;font-size:.93rem;line-height:1.38}.cv181 .cvA em{display:flex;flex-wrap:wrap;gap:4px;margin-top:7px;font-style:normal}.cv181 .cvA em i{font-style:normal;font-size:.68rem;padding:2px 7px;border-radius:99px;background:rgba(255,255,255,.07);color:#B5C2D4}"+
 ".cv181 .cvLog{display:flex;flex-direction:column;gap:6px;margin-bottom:6px}.cv181 .cvLq{font-size:.82rem;color:#B9C4D3;background:rgba(255,255,255,.04);border-radius:4px 12px 12px 12px;padding:7px 10px}"+
 ".cv181 .cvLa{align-self:flex-end;max-width:92%;font-size:.84rem;color:#111;background:#2EE6C4;border-radius:12px 4px 12px 12px;padding:7px 10px;font-weight:600}.cv181 .cvLr{font-size:.74rem;color:#8FA3BD;margin:0 2px 6px}"+
 ".cv181 .cvEnd{display:block;margin:12px auto 0;background:none;border:0;color:#8FA3BD;text-decoration:underline;font-size:.8rem;cursor:pointer}"+
 ".cv181 .cvHl{margin-top:10px;background:#F4F1E6;color:#111;border-radius:6px;padding:10px 12px}.cv181 .cvHl small{display:block;font:800 .62rem/1.2 system-ui;letter-spacing:.14em;text-transform:uppercase;color:#C0392B;margin-bottom:4px}.cv181 .cvHl b{font-size:1rem;line-height:1.25}"+
 ".cvBan{display:flex;align-items:center;gap:10px;width:100%;margin:0 0 10px;padding:10px 14px;border-radius:14px;border:1px solid rgba(46,230,196,.5);background:linear-gradient(90deg,rgba(46,230,196,.22),rgba(46,230,196,.06));color:#F4F1E6;font-weight:800;text-align:left;cursor:pointer;animation:cvP 1.8s ease-in-out infinite}"+
 ".cvBan span{flex:1}.cvBan small{color:#2EE6C4;font-weight:800}@keyframes cvP{0%,100%{box-shadow:0 0 0 0 rgba(46,230,196,.0)}50%{box-shadow:0 0 0 6px rgba(46,230,196,.15)}}";
 document.head.appendChild(st)}}catch(e){}

function cvCard(S,M){const C=M.cv;if(!C)return "";const o=prCred(S),J=k=>CVJ[k]||CVJ.r;
  const jh=k=>{const j=J(k);return `<div class="cvJ"><span class="cvAv ${k}">${j[2]}</span><span><b>${esc(j[0])}</b> <i>· ${esc(j[1])}</i></span></div>`};
  const log=C.log.map(x=>`${jh(x.j)}<div class="cvLq">${esc(x.q)}</div><div class="cvLa">${esc(x.a)}</div><div class="cvLr">${esc(x.r)}</div>`).join("");
  let cur="";if(!C.done){const Q=C.qs[C.i];if(Q){cur=jh(Q.j)+`<div class="cvQ">${esc(cvQText(S,M,Q))}</div><div class="cvAs">`+Q.A.map((x,k)=>{const A=cvAns(Q,k),e=cvEff(S,M,Q,k,true);
    return `<button class="cvA" data-act="cvA" data-v="${k}" data-m="${A.m}"><small>${esc((CVMV[A.m]||[A.m])[0])}</small><span>"${esc(cvAText(S,M,Q,k))}"</span><em>${e.chips.map(t=>`<i>${esc(t)}</i>`).join("")}</em></button>`}).join("")+`</div><button class="cvEnd" data-act="cvEnd">Encerrar a coletiva</button>`}}
  else cur=`<div class="cvHl"><small>Manchete de amanhã</small><b>${esc(C.hl||"")}</b></div>`;
  const tot=C.done?C.log.length:Math.min(CVN,Math.max(C.qs.length,C.log.length+1));
  return `<div class="card cv181" id="cv181"><div class="cvWall">${"Playbook FC · Sala de imprensa · ".repeat(6)}</div><div class="cvTop"><div class="cvMic">🎙</div><div><b>Sala de imprensa</b><small>${C.done?"Coletiva encerrada":"Pergunta "+(C.log.length+1)+(C.log.length+1>CVN?"":" de "+CVN)}${" · credibilidade "+Math.round(o.cred)}</small></div></div><div class="cvBody">${C.log.length?`<div class="cvLog">${log}</div>`:""}${cur}</div></div>`}

/* prH: a súmula passa a mostrar a coletiva nova. Auxiliar na coletiva (sketch117) segue o caminho antigo. */
{const _ph=prH;prH=function(){try{if(typeof M==="undefined"||!M||!PRON)return "";const car=S&&S.car;if(car&&car.dlg&&car.dlg.pr)return _ph.apply(this,arguments);
  if(M.cv===undefined){try{const T=prTopic(S,M,false);if(!T){if(car)car.prN=(car.prN||0)+1;M.cv=null}else M.cv=cvNew(S,M)}catch(e){logE(e);M.cv=null}}
  return M.cv?cvCard(S,M):""}catch(e){logE(e);return ""}}}
{const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="cvA"||a==="cvEnd"){if(typeof M==="undefined"||!M||!M.cv)return true;if(a==="cvA")cvAnswer(S,M,+v);else cvEnd(S,M);save();render();
    try{if(typeof document!=="undefined"&&document.getElementById){const el=document.getElementById("cv181");if(el&&el.scrollIntoView)el.scrollIntoView({block:"start",behavior:"smooth"})}}catch(e){}return true}
  if(a==="cvGo"){try{if(typeof stab!=="undefined"&&stab!=="res"){stab="res";render()}const el=document.getElementById("cv181");if(el&&el.scrollIntoView)el.scrollIntoView({block:"start",behavior:"smooth"})}catch(e){}return true}
  return _ca.apply(this,arguments)}}
/* aviso no topo da súmula enquanto a coletiva estiver aberta (inclusive nas abas Estatísticas e Jogadores) */
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(typeof document==="undefined"||typeof document.createElement!=="function")return r;const root=document.getElementById("app");
  if(!root||!root.querySelector||!root.classList)return r;if(typeof scr==="undefined"||scr!=="sumula"||typeof M==="undefined"||!M||!M.cv||M.cv.done)return r;
  if(root.querySelector("#cv181")||root.querySelector(".cvBan"))return r;const first=root.querySelector(".card");if(!first)return r;
  const bn=document.createElement("button");bn.className="cvBan";bn.setAttribute("data-act","cvGo");bn.innerHTML=`<span>🎙 A imprensa está te esperando</span><small>Responder ›</small>`;
  first.parentNode.insertBefore(bn,first.nextSibling)}catch(e){logE(e)}return r}}
