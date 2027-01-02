/* 357 (02/jan/2027, Marcel): os tutoriais num guia só. "Explicadinho, com calma, aos poucos, não tudo de uma vez."
   - UM ensino por vez: a tela escurece, um ponto fica aceso e uma frase curta diz pra que serve. Dá pra pular sempre.
   - Cada coisa na hora em que ela aparece ou passa a servir. Na 1ª pré-temporada, um assunto por semana.
   - O jogo ABRE aos poucos pra quem é novo: Início, central e pré-jogo começam curtos. Nada fica preso: dá pra abrir antes.
   - Pergunta no começo: nunca jogou (aprende do zero) ou já conhece manager (só o que é diferente aqui).
   - Quem já tinha save não perde nada de vista: só vê uma vez o que é novidade, uma por jogo.
   - Guia do técnico: tudo explicado por assunto, pra abrir quando quiser.
   Substitui na tela as lições em cartão (sketch 117), o passeio do Início (93/94) e os cartões "Primeira vez aqui" das 4 abas (241). */
var G357={};
(function(){
 const real=typeof document!=="undefined"&&!!document.head&&typeof document.createElement==="function"&&!!document.body&&typeof requestAnimationFrame==="function";
 if(typeof V==="undefined")return;
 const K="elastico-guia",ABRE={loja:1,rap:1,sem:3,ext:3,on:5};G357.ABRE=ABRE;
 const ld=()=>{try{return JSON.parse(localStorage.getItem(K)||"null")}catch(e){return null}},sv=()=>{try{localStorage.setItem(K,JSON.stringify(G))}catch(e){}};
 const temSave=()=>{try{return SMODES.some(m=>loadSave(m))}catch(e){return false}};
 let G=ld();if(!G||G.v!==1){const vet=temSave()||!!tu2Load().st;G={v:1,x:vet?"vet":"",j:0,d:{},off:0,tudo:0,qk:"",sk:0};if(real)sv()}
 G357.st=()=>G;G357.set=o=>{Object.assign(G,o);sv()};
 const q=s=>typeof s==="function"?s():document.querySelector(s),vis=e=>!!(e&&(e.offsetParent!==null||getComputedStyle(e).position==="fixed"));
 const ol=()=>{try{return isOL(S)}catch(e){return false}},carr=()=>!!(S&&S.car&&S.mode==="carr"&&!ol()&&!S.tut2&&!(typeof TC!=="undefined"&&TC)),hub=t=>scr==="hub"&&carr()&&(!t||htab===t);
 const novo=()=>G.x==="novo"&&!G.off,guia1=()=>novo()&&!G.tudo&&carr()&&(S.car.year||1)===1;
 const wk=()=>{const c=S.car,T=S.season,p=typeof preOf==="function"&&T?preOf(c,T):null;return c.year+":"+(T?T.step:0)+":"+(p?p.w:"x")};
 const limpo=()=>!q('[data-act="drawOk"]')&&!q('[data-act="spon"]')&&!q(".e5M");
 /* ---------- lições ---------- */
 const FILA=["hub1","time","merc","dir","clube","copas"]; /* uma por semana da 1ª pré-temporada */
 const prox=()=>FILA.find(id=>!G.d[id]),vez=id=>prox()===id&&G.qk!==wk(),livre=id=>!!G.d[id]||vez(id);
 const txt=(sel,re)=>()=>[...document.querySelectorAll("#app "+sel)].find(e=>vis(e)&&re.test((e.textContent||"").trim())),card=s=>()=>{const e=q(s);return e&&(e.closest(".card")||e)};
 const sad=()=>squad(S).some(p=>p.sad),taca=()=>tu2Load().st==="feito";
 const N=["novo"],NJ=["novo","joga"],T3=["novo","joga","vet"];
 const L=[
  /* Início */
  {id:"h0",x:N,w:()=>scr==="home"&&!G.j&&!q('[data-act="resumeSave"]'),s:[['[data-act="mode"][data-v="carr"]',"<b>Carreira</b> é o coração do jogo: você assume um clube pequeno e vai subindo. Toque pra começar a sua."]]},
  {id:"h1",x:N,w:()=>scr==="home"&&G.j>=ABRE.loja,s:[[".pvC","Abriu! <b>Conquistas</b> são metas que dão prêmio. Na <b>Loja</b> tem um pacote grátis todo dia. Ela vende aparência, não força.","Entendi"],[".off219","Sem tempo pra Carreira? Aqui tem jogo rápido: uma <b>Copa do Mundo</b> ou uma <b>temporada</b> só.","Entendi"]]},
  {id:"h3",x:N,w:()=>scr==="home"&&G.j>=ABRE.ext,s:[[".chHome","Abriu o <b>Desafio da semana</b>: uma situação difícil, em save separado. Muda toda segunda.","Entendi"],['[data-act="psOpen"]',"E o <b>Patrocínio da temporada</b>: jogar dá pontos, os pontos sobem de nível e cada nível dá um prêmio. A linha grátis já vale.","Entendi"]]},
  {id:"h5",x:N,w:()=>scr==="home"&&G.j>=ABRE.on,s:[['.dr218:not(.off219)',"Abriu o <b>online</b>. Em <b>Meu clube</b> é um jogo por dia, com hora marcada. <b>Contra amigos</b> é por código. No <b>Ranking</b>, partidas rápidas valendo faixa.","Entendi"]]},
  /* criar a carreira */
  {id:"c1",x:N,w:()=>scr==="cnew",s:[[card('[data-act="cPais"]'),"Escolha o <b>país</b> e a <b>divisão</b>. Pra aprender, vá de Brasil, Série D: você começa pequeno e sobe.","Entendi"]]},
  {id:"c2",x:N,w:()=>scr==="cnew"&&!!q('[data-act="cClub"]'),s:[[card('[data-act="cClub"]'),"Três clubes querem você. O mais forte tem time melhor, e a diretoria dele <b>cobra mais</b>.","Entendi"],[".cnDif","Primeira vez? Comece no <b>Fácil</b>: mais dinheiro, e o rival reage pouco ao que você faz.","Entendi"]]},
  {id:"s1",x:N,w:()=>scr==="setup",s:[[()=>q("#app .grid5")&&q("#app .grid5").closest(".card"),"A <b>formação</b> diz quantos jogam em cada setor. Na dúvida, 4-4-2. Dá pra trocar quando quiser.","Entendi"],[txt(".card",/^Plano de jogo/i),"O <b>plano</b> é o jeito de jogar. Equilibrado não tem ponto fraco: é bom pra começar.","Entendi"]]},
  {id:"d1",x:N,w:()=>scr==="draft",s:[["#app .pack .plist","Cada pacote traz jogadores e você fica com <b>um</b>. O número grande é a nota; a sigla é a posição. Deslize pra ver todos.","Entendi"],["#app .board","Aqui estão as <b>vagas</b> do seu time. Escolha quem joga na posição que falta.","Entendi"],[txt("button",/^Completar o time/),"Não quer escolher um por um? Este botão <b>completa o time</b> por você.","Entendi"]]},
  /* primeira semana */
  {id:"sort",x:N,w:()=>hub("jogo")&&!!q('[data-act="drawOk"]'),s:[['[data-act="drawOk"]',"Saiu o <b>sorteio</b> da copa: esse é o seu rival. Pode fechar."]]},
  {id:"spon",x:N,w:()=>hub()&&!!q('[data-act="spon"]')&&!q('[data-act="drawOk"]'),s:[[()=>q('[data-act="spon"]')&&q('[data-act="spon"]').closest(".modes"),"Hora do <b>patrocínio</b>. Fixo é dinheiro certo. Os outros pagam mais se você vencer ou bater a meta.","Entendi"]]},
  {id:"hub1",x:N,w:()=>hub("jogo")&&limpo()&&vez("hub1"),s:[["#app .v2Hero","Esta é a sua central. Aqui em cima fica sempre o <b>próximo jogo</b>.","Entendi"],["#app .nvSec","O que <b>precisa de você</b> aparece aqui. Resolveu, some.","Entendi"],["#app .dock .btn","Este botão sempre <b>anda pra frente</b>. Antes da estreia são 6 semanas de preparação: uma de cada vez.","Entendi"]]},
  {id:"time",x:N,w:()=>hub()&&limpo()&&vez("time"),s:[['.nvNav [data-act="htab"][data-v="elenco"]',"Esta semana: o <b>seu time</b>. Toque em Time."],["#app .tEd .board","Os titulares ficam no campo e os reservas embaixo. Toque num reserva e depois num titular pra <b>trocar os dois</b>.","Entendi"],[()=>{const e=txt("details",/^Treino da semana/)();return e},"Todo jogo tem um <b>treino</b> antes. Equilibrado é seguro. Abra quando quiser mudar o foco ou a intensidade.","Entendi"]]},
  {id:"merc",x:N,w:()=>hub()&&limpo()&&vez("merc"),s:[['.nvNav [data-act="htab"][data-v="merc"]',"Abriu o <b>Mercado</b>. Toque pra ver."],["#app .mkT","O <b>caixa</b> é o que você pode gastar. Todo jogador a mais pesa na folha de salários.","Entendi"],[()=>q('[data-act="mTab"][data-v="buy"]'),"Contratar tem duas conversas: o <b>preço</b>, com o clube, e o <b>salário</b>, com o jogador. O olheiro avisa a chance antes.","Entendi"]]},
  {id:"dir",x:N,w:()=>hub()&&limpo()&&vez("dir"),s:[['.nvNav [data-act="htab"][data-v="jogo"]',"Esta semana: o <b>presidente</b> te espera. Toque em Início.",0,()=>htab==="jogo"],["#app .ms220","Esta é a <b>meta do ano</b>. Cumprir segura o seu emprego.","Entendi"],["#app .bdC","E este é o <b>presidente</b>: ele libera a verba e cobra. Você pode fazer 2 pedidos. Prometeu, ele cobra.","Entendi"]]},
  {id:"clube",x:N,w:()=>hub()&&limpo()&&vez("clube"),s:[['.nvNav [data-act="htab"][data-v="car"]',"Abriu o <b>Clube</b>. Toque pra ver."],["#app .fnC","Aqui está o que <b>entra</b> e o que <b>sai</b> do caixa a cada rodada.","Entendi"],['[data-act="v2seg"][data-v="est"]',"Em <b>Estrutura</b> você investe: estádio e sócios dão dinheiro; treino, médico e base melhoram o time.","Entendi"]]},
  {id:"copas",x:N,w:()=>hub()&&limpo()&&vez("copas"),s:[['.nvNav [data-act="htab"][data-v="tab"]',"Última parada antes da estreia: <b>Copas</b>. Toque pra ver."],["#app .cpK","Você disputa mais de uma competição. Escolha aqui pra ver a tabela ou o chaveamento.","Entendi"],['[data-act="htab"][data-v="cal"]',"No <b>Calendário</b> dá pra ver as semanas com dois jogos. São elas que cansam o time.","Entendi"]]},
  /* primeiro jogo */
  {id:"pre1",x:N,w:()=>scr==="pre"&&carr()&&M&&!M.tick&&ptab==="adv",s:[[()=>q("#app .advG")&&q("#app .advG").closest(".card"),"Antes de todo jogo, olhe <b>como eles jogam</b>. O plano com mais % é o que deve vir.","Entendi"],["#app .d3C","Aqui está a chance do <b>seu plano encaixar</b> no deles. Está baixa? Troque na aba Plano.","Entendi"],['#app [data-act="kick"]',"Tudo certo? <b>Comece o jogo</b>."]]},
  {id:"par1",x:N,w:()=>scr==="match"&&carr()&&M&&M.paused==="p1"&&!taca(),s:[["#app .shG.best","O jogo para 3 vezes pra você decidir. Dá pra dar um <b>grito</b>, e ele vale até a próxima parada. Toque no indicado."],['#app [data-act="tab"][data-v="tat"]',"Em <b>Tática</b> você muda o plano. Perdendo, vá pra cima. Ganhando, feche.","Entendi"],['#app [data-act="resume"]',"Pronto: <b>volte pro jogo</b>."]]},
  {id:"ht1",x:N,w:()=>scr==="match"&&carr()&&M&&M.paused==="ht"&&!taca(),s:[[txt('[data-act="tab"]',/^Vesti/),"No intervalo abre o <b>Vestiário</b>: uma fala pro grupo ou pra um jogador. Cada um reage do seu jeito.","Entendi"]]},
  {id:"p21",x:N,w:()=>scr==="match"&&carr()&&M&&M.paused==="p2"&&!taca(),s:[[txt('[data-act="tab"]',/^Elenco/),"Quem cansa rende menos. Em <b>Elenco</b> você troca: toque no reserva e depois em quem sai. São 5 por jogo.","Entendi"]]},
  {id:"sum1",x:N,w:()=>scr==="sumula"&&carr(),s:[["#app .card.main","Ganhou ou perdeu? Aqui está o <b>principal motivo</b>, em uma frase.","Entendi"],[()=>{const e=[...document.querySelectorAll("#app h3")].find(h=>vis(h)&&/^Vestiário/i.test(h.textContent.trim()));return e&&e.closest(".card")},"Depois do jogo cabe <b>uma fala</b>. A certa levanta o grupo; repetir sempre a mesma perde efeito.","Entendi"]]},
  {id:"rep1",x:N,w:()=>scr==="report"&&carr(),s:[[()=>[...document.querySelectorAll("#app .card")].find(e=>vis(e)&&/^Principal motivo/.test(e.textContent.trim())),"A análise é comprida e <b>não precisa ler tudo</b>. Comece por esta frase; o resto é pra quando quiser entender um jogo.","Entendi"]]},
  /* o que abre depois do primeiro jogo */
  {id:"cara",x:T3,nv:1,j:1,w:()=>scr==="pre"&&carr()&&M&&!M.tick&&!!q("#app .famC"),s:[[card("#app .famC"),"Cada plano tem 3 números: se <b>ganha do plano deles</b>, se <b>serve pro seu elenco</b> e quanto o time <b>já treinou</b>. Usar um plano treina ele.","Entendi"]]},
  {id:"jeito",x:T3,nv:1,j:2,w:()=>scr==="pre"&&carr()&&M&&!M.tick&&!!q("#app .j3B"),s:[["#app .j3D .j3B","Três jeitos de jogar. <b>Simular</b>: o auxiliar joga por você, mais rápido. <b>Técnico</b>: você comanda. <b>Técnico + chutes</b>: você também bate os lances, as faltas e os pênaltis.","Entendi"]]},
  {id:"mania",x:T3,nv:1,j:3,w:()=>scr==="pre"&&carr()&&M&&!M.tick&&!!q("#app .e1P"),s:[["#app .e1P","O técnico deles tem <b>manias</b>, e estuda você: se repetir sempre o mesmo plano, ele vem preparado.","Entendi"]]},
  {id:"risco",x:T3,nv:1,j:2,w:()=>hub("elenco")&&!!q("#app .board .r6S.r1,#app .board .r6S.r2"),s:[["#app .r6Lg","Jogar toda vez <b>cansa e machuca</b>. Triângulo amarelo é atenção; quadrado vermelho é risco alto. Toque no jogador pra ver o motivo e dê folga.","Entendi"]]},
  {id:"inten",x:T3,nv:1,j:3,w:()=>hub("elenco")&&vis(q("#app .r6I")),s:[["#app .r6I","O treino tem <b>intensidade</b>. Leve descansa. Forte evolui mais e machuca mais: deixe pra semana sem jogo no meio.","Entendi"]]},
  {id:"fms",x:T3,nv:1,j:3,w:()=>hub("elenco")&&!!q('[data-act="fmAba"]'),s:[['[data-act="fmAba"]',"Em <b>Formações salvas</b> você monta um time reserva e chama ele inteiro com um toque no pré-jogo.","Entendi"]]},
  {id:"conv",x:T3,nv:1,j:3,w:()=>hub()&&["elenco","time","plnj","fms"].includes(htab)&&sad(),s:[['[data-act="cvAba"]',"Alguém está insatisfeito e rende menos. Em <b>Conversas</b> você escolhe o tom e negocia até ele fechar com você.","Entendi"]]},
  {id:"desf",x:T3,nv:1,j:1,w:()=>hub("jogo")&&limpo()&&!!q('[data-act="sbMenu"]'),s:[['[data-act="sbMenu"]',"Tem gente fora do próximo jogo. Toque aqui: dá pra <b>substituir todos de uma vez</b> e desfazer se não gostar.","Entendi"]]},
  {id:"torc",x:T3,nv:1,j:2,w:()=>scr==="match"&&carr()&&M&&M.paused&&!!q("#app .e1T"),s:[["#app .e1T","Em casa, uma vez por jogo, dá pra <b>chamar a torcida</b>. Guarde pra hora que precisa. Torcida brava pode vaiar.","Entendi"]]},
  {id:"sub17",x:T3,nv:1,j:6,w:()=>hub("car")&&vis(q("#app .s17C")),s:[["#app .s17C","A garotada cresce aqui o ano todo e no fim do ano <b>até 3 sobem</b>. Cria da base vale pouco até jogar: 25 jogos no time, ou emprestado, e o preço fica cheio.","Entendi"]]},
  {id:"jan",x:NJ,w:()=>scr==="janela",s:[[()=>q("#app .pack"),"Começo de ano: escolha quem <b>sobe da base</b>. Olhe o potencial, não só a nota. Ele precisa jogar pra chegar lá.","Entendi"]]},
  {id:"ren",x:NJ,w:()=>scr==="renov",s:[[()=>q("#app .card"),"Contratos no fim. <b>Renove</b> quem importa. Quem você não renovar sai de graça.","Entendi"]]},
  {id:"pat",x:T3,w:()=>scr==="passe",s:[["#app .ps4Hero","Jogar dá <b>pontos</b>; os pontos sobem de nível. As primeiras partidas do dia valem cheio.","Entendi"],["#app .ps4Lg","Cada nível tem dois prêmios: o de cima é <b>grátis</b>, o de baixo é da trilha paga. Passou do 30, começa a Prorrogação.","Entendi"]]},
  {id:"fest",x:T3,nv:1,j:3,w:()=>scr==="loja"&&!q("#app .in241"),s:[['[data-act="ljSec"][data-v="col"]',"Em <b>Coleção</b> ficam camisas, escudos e a <b>Festa do gol</b>. Toque em \"Ver a festa\" antes de escolher.","Entendi"]]},
  {id:"duelo",x:NJ,w:()=>scr==="duel",s:[["#app .dl176T","Escolha com que time você entra. Depois é só mandar o <b>código</b> pro seu amigo.","Entendi"]]}
 ];
 G357.L=L;
 /* ---------- motor ---------- */
 let C=null,mk="",quer=0,tent=0;
 const chave=()=>S&&S.car&&S.season?wk():scr;
 const serve=l=>!G.d[l.id]&&l.x.includes(G.x)&&(G.x!=="novo"||(l.j||0)<=G.j)&&!(l.nv&&mk===chave());
 const ocupado=()=>!!(document.querySelector(".r6M,.ngW,.ovl,#ov,.modal,.sheet,[role=dialog]:not(#g357 *)")&&vis(document.querySelector(".r6M,.ngW,.ovl,#ov,.modal,.sheet")))||(typeof TC!=="undefined"&&!!TC)||(typeof CM!=="undefined"&&CM.on)||(typeof fx!=="undefined"&&!!fx);
 function acha(){for(const l of L){if(!serve(l))continue;let ok=false;try{ok=l.w()}catch(e){ok=false}if(ok&&l.s.some((s,i)=>!(s[3]&&s[3]())&&vis(q(s[0]))&&(i===0||l.s.slice(0,i).every(y=>y[3]&&y[3]()))))return l}return null}
 function ui(){let o=document.getElementById("g357");if(o)return o;o=document.createElement("div");o.id="g357";
  o.innerHTML='<div class="cmB"></div><div class="cmB"></div><div class="cmB"></div><div class="cmB"></div><div class="cmR"></div><div class="cmP" role="dialog" aria-live="polite"><div class="cmH"><span class="cmN"></span><button class="cmSk" type="button">Pular</button></div><p class="cmX"></p><div class="cmBt"><button class="cmOk g355ok btn" type="button"></button><button class="cmNo btn" type="button"></button></div></div>';
  document.body.appendChild(o);o.querySelector(".cmOk").addEventListener("click",()=>{if(quer){quer=0;G.off=1;sv();some();render();return}passo()});
  o.querySelector(".cmNo").addEventListener("click",()=>{quer=0;G.sk=-99;sv();some();render()});
  o.querySelector(".cmSk").addEventListener("click",()=>{if(quer){quer=0;some();return}const l=C&&C.l;if(!l)return;fim(l);G.sk++;sv();if(G.sk===3){quer=1;C=null;desenha();return}render()});return o}
 const some=()=>{const o=document.getElementById("g357");if(o)o.style.display="none";C=null};
 function fim(l){G.d[l.id]=1;if(FILA.includes(l.id)&&S&&S.car)G.qk=wk();if(l.nv)mk=chave();sv();some()}
 function passo(){if(!C)return;C.i++;tent=0;if(C.i>=C.l.s.length){const nv=C.l;fim(nv);render();return}some2();setTimeout(passa,60);setTimeout(passa,420)}
 const some2=()=>{const o=document.getElementById("g357");if(o)o.style.display="none"};
 /* na tela certa? */
 const ainda=()=>{if(!C)return false;if(C.i>0)return scr===C.scr;try{return !!C.l.w()}catch(e){return false}};
 function passa(){if(!real)return;if(G.off||!G.x||quer||!document.body){if(!quer)some();return}
  if(ocupado()){some2();return}
  if(C&&!ainda())some();
  if(!C){const l=acha();if(!l){some2();return}C={l,i:0,scr,el:null,vi:-1};tent=0}
  while(C.l.s[C.i]&&C.l.s[C.i][3]&&C.l.s[C.i][3]())C.i++;if(!C.l.s[C.i]){fim(C.l);return}let st=C.l.s[C.i],el=q(st[0]);
  if(!vis(el)){if(++tent<9){some2();setTimeout(passa,160);return}if(C.i+1<C.l.s.length){C.i++;tent=0;passa();return}fim(C.l);return}
  if(C.vi!==C.i||C.el!==el){const nov=C.vi!==C.i;C.vi=C.i;C.el=el;if(nov){some2();const r=el.getBoundingClientRect();if(!el.closest(".dock,.nvNav"))el.scrollIntoView({block:r.height>innerHeight*.45?"start":"center"});if(r.height>innerHeight*.45)scrollBy(0,-16);setTimeout(()=>{if(!C||C.el!==el)return;
     /* coberto por outra coisa: espera */
     const z=el.getBoundingClientRect(),h=document.elementFromPoint(Math.min(innerWidth-2,Math.max(1,z.left+z.width/2)),Math.min(innerHeight-2,Math.max(1,z.top+Math.min(z.height/2,40))));if(h&&!el.contains(h)&&!h.contains(el)&&!h.closest("#g357")){if(++tent<9){C.vi=-1;setTimeout(passa,250)}else some();return}desenha()},50);return}}
  desenha()}
 function desenha(){const o=ui();
  if(quer){o.style.display="block";const B=o.querySelectorAll(".cmB");B.forEach((b,i)=>b.style.cssText=i?"display:none":"left:0;top:0;width:100vw;height:100vh");o.querySelector(".cmR").style.display="none";const P=o.querySelector(".cmP");o.querySelector(".cmN").textContent="Guia";o.querySelector(".cmX").innerHTML="Quer <b>desligar as explicações</b>? Tudo continua no Guia do técnico, no Início e na central.";o.querySelector(".cmOk").style.display="block";o.querySelector(".cmOk").textContent="Desligar";o.querySelector(".cmNo").style.display="block";o.querySelector(".cmNo").textContent="Continuar vendo";o.querySelector(".cmSk").style.display="none";P.style.top=Math.max(20,innerHeight/2-110)+"px";return}
  if(!C||!C.el||!C.el.isConnected)return;const st=C.l.s[C.i],el=C.el;o.style.display="block";o.querySelector(".cmSk").style.display="";o.querySelector(".cmNo").style.display="none";
  const B=o.querySelectorAll(".cmB"),R=o.querySelector(".cmR"),P=o.querySelector(".cmP"),W=innerWidth,H=innerHeight,r=el.getBoundingClientRect(),p=7;R.style.display="";B.forEach(b=>b.style.display="");
  o.querySelector(".cmN").textContent=C.l.s.length>1?`${C.i+1} de ${C.l.s.length}`:C.l.nv&&G.x!=="novo"?"Novidade":"Guia";o.querySelector(".cmX").innerHTML=st[1];const k=o.querySelector(".cmOk");k.style.display=st[2]?"block":"none";k.textContent=st[2]||"";
  const ph=P.offsetHeight||150;let x0=Math.max(0,r.left-p),y0=Math.max(0,r.top-p),x1=Math.min(W,r.right+p),y1=Math.min(H,r.bottom+p);
  /* alvo alto: acende só o começo dele, pra sobrar lugar pro texto */
  if(y1-y0>H-ph-60)y1=Math.max(y0+90,H-ph-40);
  const set=(e,l,t,w,h)=>{e.style.left=l+"px";e.style.top=t+"px";e.style.width=Math.max(0,w)+"px";e.style.height=Math.max(0,h)+"px"};
  set(B[0],0,0,W,y0);set(B[1],0,y1,W,H-y1);set(B[2],0,y0,x0,y1-y0);set(B[3],x1,y0,W-x1,y1-y0);set(R,x0,y0,x1-x0,y1-y0);R.style.pointerEvents=st[2]?"auto":"none";
  P.style.top=(y1+14+ph<H-10?y1+14:Math.max(10,y0-14-ph))+"px"}
 G357.alvo=()=>{if(!C)return null;const s=C.l.s[C.i];return !s[2]&&typeof s[0]==="string"?s[0]:null};G357.atual=()=>C&&C.l.id;
 if(real){
  const ag=()=>{setTimeout(passa,70);setTimeout(passa,480)};
  {const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(C&&scr!==C.scr)some();depois()}catch(e){logE(e)}ag();return r}}
  addEventListener("resize",()=>C&&desenha());addEventListener("scroll",()=>{if(C&&C.vi===C.i)desenha()},{passive:true});
  document.addEventListener("click",e=>{try{
    if(C&&C.el&&!C.l.s[C.i][2]&&C.el.contains(e.target)){setTimeout(()=>passo(),40);return}
    /* aba que ainda não chegou: explica e deixa abrir */
    const b=e.target.closest&&e.target.closest('.nvNav [data-act="htab"]');if(b&&b.classList.contains("g7lk")&&!C){e.stopPropagation();e.preventDefault();tranca(b.dataset.v)}}catch(x){logE(x)}},true);
  const TX={merc:["Mercado","É onde você contrata e vende. Na próxima semana a gente passa por lá."],car:["Clube","Dinheiro, estádio e estrutura. Chega daqui a pouco, antes da estreia."],tab:["Copas","Tabela, chaveamento e calendário. Chega antes da estreia."]};
  function tranca(v){const t=TX[v];if(!t)return;let o=document.getElementById("g7T");if(o)o.remove();o=document.createElement("div");o.id="g7T";o.className="r6M";o.innerHTML=`<div class="card"><h3>${t[0]}</h3><p class="small">${t[1]}</p><div class="e5B"><button class="btn alt" type="button" data-x="0">Esperar</button><button class="btn alt" type="button" data-x="1">Ver agora</button></div></div>`;
   o.addEventListener("click",e=>{const x=e.target.closest("[data-x]");if(!x&&e.target!==o)return;o.remove();if(x&&x.dataset.x==="1"){const id={merc:"merc",car:"clube",tab:"copas"}[v];G.d[id]=1;G.ab=(G.ab||[]).concat([v]);sv();sub=null;swp=null;htab=v;render();scrollTo(0,0)}});document.body.appendChild(o)}
  const esc9=(e,c)=>{if(e)e.classList.toggle("g7h",!!c)},todos=(s,c)=>document.querySelectorAll("#app "+s).forEach(e=>esc9(e,c));
  /* ---------- o que aparece ---------- */
  function depois(){const A=document.getElementById("app");if(!A)return;
   /* conta os jogos de verdade */
   if(scr==="sumula"&&M&&M.done&&!M.g7&&!(typeof TC!=="undefined"&&TC)&&!(S&&S.tut2)){M.g7=1;G.j++;sv()}
   if(scr==="home")inicio(A);if(scr==="hub"&&carr())central(A);if(scr==="pre"&&carr()&&M&&!M.tick)prejogo(A);if(scr==="cnew"&&novo()&&!G.j){const t=A.querySelector('[data-act="turbo"]');esc9(t&&t.closest(".card"),1);todos(".mc3",1)}
   /* lição em cartão que o guia substitui */
   if(G.x&&!G.off&&scr==="hub"&&carr()){todos(".tuP",1);if(guia1()||C)todos(".tu2T",1);if(novo()&&["elenco","merc","car","tab"].includes(htab))todos(".in241",1)}}
  function inicio(A){const c=s=>A.querySelector(":scope > "+s),j=G.j,f=novo()&&!G.tudo,cont=!!A.querySelector('[data-act="resumeSave"]');
   if(f&&cont&&j<ABRE.on&&!G.chk){G.chk=1;try{const d=loadSave("carr");if(d&&d.S&&d.S.car&&((d.S.car.year||1)>1||(d.S.car.played||0)>=12)){G.tudo=1}}catch(e){}sv()}
   const h=(k,...L)=>L.forEach(e=>esc9(e,f&&!G.tudo&&j<ABRE[k])),h3=re=>[...A.querySelectorAll(":scope > h3.sec")].find(e=>re.test(e.textContent));
   h("loja",c(".pvC"));h("rap",c(".off219"));h("sem",c(".chHome"));h("ext",h3(/^Extras/),c(".exd219"),c(".v2Grid"));h("on",h3(/^Online/),c(".dr218:not(.off219)"));
   /* ajustes num lugar só, pra todo mundo */
   if(!A.querySelector(".aj357")){const d=document.createElement("details");d.className="card aj357";d.innerHTML="<summary><b>Ajustes</b> <span class=\"muted small\">som, gráficos, nomes e backup</span></summary>";const P=[c(".pvCh")].concat([...A.querySelectorAll(":scope > .row")].filter(r=>r.querySelector('[data-act="snd"],[data-act="nmOpen"],[data-act="daltT"]')),[...A.querySelectorAll(":scope > details")].filter(x=>/^Backup/.test(x.textContent.trim()))).filter((e,i,a)=>e&&a.indexOf(e)===i);
    const pe=c(".ach219")||[...A.querySelectorAll(":scope > p")].pop();if(P.length&&pe){pe.before(d);P.forEach(e=>d.appendChild(e))}
    const g=document.createElement("button");g.className="btn alt g7g";g.dataset.act="tu2Rev";g.textContent="Guia do técnico: como tudo funciona";d.before(g);A.querySelectorAll('.chip[data-act="tu2Rev"]').forEach(e=>e.classList.add("g7h"));const m=A.querySelector(".mais222");if(m&&![...m.children].some(e=>e.tagName!=="SUMMARY"&&!e.classList.contains("g7h")))m.classList.add("g7h")}
   const old=A.querySelector(".g7V");if(old)old.remove();
   if(f&&j<ABRE.on){const R=[["loja","Loja, Conquistas e jogos rápidos"],["ext","Desafio da semana e Patrocínio"],["on","Online: contra amigos e ranking"]].filter(x=>j<ABRE[x[0]]);const d=document.createElement("div");d.className="card g7V";d.innerHTML=`<h3>O jogo vai abrindo</h3>${R.map(x=>`<div class="g7L"><span>${x[1]}</span><small>${ABRE[x[0]]-j===1?"falta 1 jogo":"faltam "+(ABRE[x[0]]-j)+" jogos"}</small></div>`).join("")}<button class="chip" data-act="g7tudo">Abrir tudo agora</button>`;(A.querySelector(".g7g")||A.lastElementChild).before(d)}}
  function central(A){const f=guia1(),t=A.querySelector(".v2Top");if(t&&!t.querySelector(".g7q")){const b=document.createElement("button");b.className="v2Ic g7q";b.dataset.act="tu2Rev";b.setAttribute("aria-label","Guia do técnico");b.textContent="?";(t.querySelector(".v2Bell")||t.lastElementChild).before(b)}
   const nav={merc:"merc",car:"clube",tab:"copas"};document.querySelectorAll('.nvNav [data-act="htab"]').forEach(b=>{const k=nav[b.dataset.v],lk=f&&k&&!livre(k)&&!(G.ab||[]).includes(b.dataset.v);b.classList.toggle("g7lk",!!lk)});
   if(htab!=="jogo")return;
   todos(".bdC",f&&!livre("dir"));todos(".nvNd[data-v=\"merc\"]",f&&!livre("merc"));todos(".more222,.dly",f&&G.j<1);
   const S9=A.querySelector(".nvSec");if(S9){const n=[...S9.querySelectorAll(".nvNd,.e5L")].filter(e=>!e.classList.contains("g7h")).length,h=S9.querySelector(".nvH");if(h&&f)h.textContent=h.textContent.replace(/·\s*\d+/,n?"· "+n:"");esc9(S9,f&&!n)}
   const p=txt("button",/^Pular a pré-temporada/)();if(p&&f&&prox()){esc9(p.closest(".row")||p,1);todos(".pj219",1)}}
  function prejogo(A){if(!novo()||G.tudo||(S.car.year||1)>1)return;const j=G.j,c=e=>e&&e.closest(".card");
   esc9(c(A.querySelector(".famC")),j<1&&ptab==="adv");todos(".rpC",j<1);esc9(txt(".card",/^Onde o jogo se decide/i)(),j<1);todos(".e1P",j<3);todos(".j3D .j3B,.j3D .j3T",j<2)}
  const s=document.createElement("style");s.textContent=`
 .g7h{display:none!important}#g357{position:fixed;inset:0;z-index:190;display:none;pointer-events:none}#g357 .cmB{position:fixed;background:rgba(4,5,7,.78);pointer-events:auto}
 #g357 .cmR{position:fixed;border:2px solid #2EE6C4;border-radius:16px;box-shadow:0 0 0 5px rgba(46,230,196,.2),0 0 26px rgba(46,230,196,.4);box-sizing:border-box}
 #g357 .cmP{position:fixed;left:14px;right:14px;max-width:460px;margin:0 auto;background:#E9EEF3;color:#0B0E13;border-radius:18px;padding:12px 16px 16px;pointer-events:auto;box-shadow:0 12px 32px rgba(0,0,0,.5);animation:g7e .22s ease-out}
 @keyframes g7e{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}html[data-rm="1"] #g357 .cmP{animation:none}@media (prefers-reduced-motion:reduce){#g357 .cmP{animation:none}}
 #g357 .cmH{display:flex;justify-content:space-between;align-items:center;min-height:36px}#g357 .cmN{font-size:.86rem;font-weight:700;color:#4A5A66}#g357 .cmSk{border:0;background:none;color:#4A5A66;font:inherit;font-size:.92rem;min-height:44px;min-width:56px;margin:-6px -10px -6px 0;text-decoration:underline}
 #g357 .cmX{margin:0;font-size:1.02rem;line-height:1.45}#g357 .cmX b{font-weight:800}#g357 .cmBt{display:grid;gap:8px}#g357 .cmOk{margin:12px 0 0;width:100%;min-height:48px;background:#0B0E13!important;background-image:none!important;color:#2EE6C4!important;border:0!important;box-shadow:none!important}#g357 .cmNo{display:none;margin:0;width:100%;min-height:46px;background:transparent!important;background-image:none!important;color:#0B0E13!important;border:1.5px solid #0B0E13!important;box-shadow:none!important}
 .nvNav .g7lk{opacity:.42}.g7V h3{margin-bottom:6px}.g7L{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-top:1px solid rgba(255,255,255,.08);line-height:1.35}.g7L small{flex:none;color:#B4C0CB}.g7V .chip{margin-top:10px;min-height:44px}
 #app .g7g{width:100%;margin:0 0 12px}#app .aj357>summary{cursor:pointer;min-height:32px}#app .aj357>*:not(summary){margin-top:10px}.v2Ic.g7q{font-weight:800;font-size:1.05rem}
 .g7A>summary{cursor:pointer;font-weight:800}.g7A p{margin:10px 0 0;line-height:1.45}.g7A p b{display:block}.g7X{display:grid;gap:10px;margin-top:14px}.g7X button{min-height:64px;border-radius:16px;border:1.5px solid rgba(46,230,196,.55);background:rgba(13,20,27,.82);color:#E9EEF3;font:inherit;text-align:left;padding:12px 16px;line-height:1.35}.g7X b{display:block;font-size:1.06rem;color:#2EE6C4}`;document.head.appendChild(s)}
 /* ---------- pergunta do começo ---------- */
 if(real&&V.bv){const _b=V.bv;V.bv=function(){let h=_b.apply(this,arguments);try{if(!BV||BV.rev||BV.i!==BVT.length-1)return h;
   h=h.replace(/<h2 class="bvH">[\s\S]*?<\/h2><p class="bvP">[\s\S]*?<\/p>/,'<h2 class="bvH">Você já jogou de técnico?</h2><p class="bvP">O jogo explica no seu ritmo. Dá pra mudar depois.</p>').replace(/<div class="bvB">[\s\S]*<\/div><\/div>$/,'<div class="g7X"><button data-act="g7xp" data-v="novo"><b>Nunca joguei</b>Aprendo jogando, numa taça de 4 partidas rápidas.</button><button data-act="g7xp" data-v="joga"><b>Já conheço manager</b>Vou direto. Me mostre só o que é diferente aqui.</button></div></div>')}catch(e){logE(e)}return h}}
 /* ---------- guia do técnico ---------- */
 const AJ=[["Começando",[["A central","O próximo jogo fica em cima, e o que precisa de você logo abaixo. O botão verde de baixo sempre anda pra frente."],["Meta do ano","A diretoria cobra uma posição na tabela. Cumprir segura o emprego e libera melhoria de estrutura."],["Reunião com o presidente","Na pré-temporada você faz até 2 pedidos. Prometer resultado ajuda a conseguir, e vira cobrança."]]],
  ["O jogo",[["Três jeitos de jogar","Simular: o auxiliar joga pelas suas ordens, e o time rende um pouco menos. Técnico: você comanda. Técnico + chutes: você também bate os lances, as faltas e os pênaltis."],["As paradas","O jogo para aos 25, no intervalo e aos 70. Em cada uma cabe um grito, troca de plano e substituição."],["Grito","Vale até a próxima parada. A porcentagem é a chance de pegar, e muda com o placar e a moral."],["Chamar a torcida","Só em casa, uma vez por jogo. Torcida contente empurra; torcida brava pode vaiar."],["Lances, faltas e pênaltis","No lance, arraste a bola até o gol ou até um companheiro. Na falta e no pênalti, escolha o canto do gol."],["Súmula e análise","A súmula diz o principal motivo do resultado. A análise completa é opcional."]]],
  ["Plano e treino",[["Como vencer um plano","Todo plano tem um que ganha dele. O pré-jogo mostra o que o rival mais usa e a chance do seu encaixar."],["A cara do time","Três números por plano: contra eles, seu elenco e treino. O melhor é o que está bem nos três."],["Treinar um plano","Usar um plano nos jogos treina ele. Ter dois bem treinados evita que o rival decore você."],["O rival estuda","Se você repete muito o mesmo plano, alguns técnicos vêm com o que ganha dele. Cada técnico tem manias, que você descobre jogando."],["Treino da semana","O foco vale pro próximo jogo. A intensidade muda o cansaço: leve descansa, forte evolui mais e machuca mais."]]],
  ["Elenco",[["Ler o elenco","Em Time, Elenco, troque entre Situação, Números, Atributos e Contrato. Toque num título pra ordenar, nos filtros pra ver suspensos, pendurados e lesionados, e num jogador pra abrir a ficha."],["Cansaço","O fôlego volta com os dias. Com jogo quarta e domingo, não volta inteiro. Veteranos demoram mais."],["Risco de lesão","Verde, amarelo e vermelho. Sobe com jogos seguidos, pouco descanso, idade, volta recente e treino forte. Cai com folga, treino leve e médico bom."],["Ficar no topo","Depois de título, quem jogou bastante pede aumento: dá pra aumentar, pagar um prêmio único ou recusar. Clube rico vem atrás dos melhores, e cobrir a proposta segura o jogador. Ídolo com 32 anos ou mais quer saber qual é o papel dele."],["Reserva bom","Quem seria titular em outro time da liga reclama se quase não joga. Dê jogo pra ele, converse ou venda."],["Quanto dura uma lesão","A maioria fica fora 1 ou 2 jogos. Uma em cada sete passa de 5, e de vez em quando alguém perde meia temporada."],["Cartões e suspensão","Cada liga tem o seu jeito. No Brasil, 3 amarelos suspendem. Na maioria das ligas da Europa, 5. O número aparece na ficha do jogador."],["Por que ele ficou chateado","Banco, dinheiro, cansaço, saudade de casa, adaptação, sonho com a Europa ou vaga na seleção. Cada motivo tem uma saída própria na conversa, e ele lembra do que você prometeu."],["Perseguido pela torcida","Quem joga mal por semanas vira alvo de vaias. Defenda, poupe ou deixe ele resolver. Dois jogos bons mudam tudo. Se ninguém fizer nada, ele pode pedir pra sair."],["Desfalques","Toque no aviso da central pra substituir todos de uma vez. Quando voltam, um toque devolve cada um ao lugar."],["Formações salvas","Guarde quantos times quiser: titular, reserva, ofensivo. No pré-jogo, um toque troca o time inteiro."],["Tamanho do elenco","Na Carreira cabem 40 jogadores. 18 vão pro jogo. Cada um a mais pesa na folha."],["Moral e conversas","Jogador insatisfeito rende menos. Em Time, Conversas, escolha o tom, ofereça algo e feche com ele."],["Capitão","O perfil e a moral do capitão influenciam o time todo."]]],
  ["Base e mercado",[["Sub-17","Os garotos crescem durante o ano e até 3 sobem na virada. Olhe o teto, não só a nota."],["Cria da base","Vale pouco até provar. Com 25 jogos no time, ou emprestado, o preço fica cheio. Jogando, evolui bem mais rápido."],["Contratar","Primeiro o preço com o clube, depois salário e papel com o jogador. Prometeu titular, ele cobra."],["Vender e emprestar","As propostas chegam com a janela aberta. Na ficha dá pra só aceitar empréstimo sem opção de compra."],["Contratos","Quem está no último ano pode sair de graça. Renove antes."],["Querem voltar","Brasileiro lá fora, e gringo que joga longe do país dele, às vezes quer voltar pra casa e aceita ganhar menos. Aparece no alto do mercado quando existe."],["Onde está o dinheiro","Inglaterra é quem mais gasta. De tempos em tempos uma liga rica abre o cofre e leva craques por alguns anos."],["Quantos pontos precisa","Na tabela da 1ª divisão aparece a média de pontos do campeão, do 4º lugar e de quem não cai naquela liga."]]],
  ["Dinheiro e clube",[["De onde vem","Patrocínio, bilheteria, sócios, camisas e prêmios de copa caem durante o ano. O prêmio da liga cai no fim."],["Estrutura","Estádio, sócios, comercial e marketing dão dinheiro. Treino, médico, físico, olheiro e base melhoram o time."],["Dono de clube","Com dinheiro no seu bolso dá pra comprar um clube e depois montar um grupo."]]],
  ["Loja e prêmios",[["Patrocínio da temporada","Jogar dá pontos e sobe de nível, com prêmio em cada um. As primeiras partidas do dia valem cheio. Depois do 30 vem a Prorrogação."],["Festa do gol","O efeito que aparece quando o seu time marca. Dá pra ver cada um antes de escolher."],["Código de nomes","Troque os nomes dos clubes, gere um código e passe pro amigo: ele joga no seu mundo."]]],
  ["Online",[["Campeonato","Todo mundo começa igual e joga uma partida por dia, na hora combinada. Se você não entrar, o plano automático joga."],["Contra amigos","Duelo por código, ou uma liga só de vocês."],["Ranking e desafio diário","Partidas rápidas valendo faixa, e um desafio igual pra todo mundo por dia."]]]];
 G357.AJ=AJ;
 V.guia=function(){return `<div class="top"><h2>Guia do técnico</h2><button class="back" data-act="g7volta">Voltar</button></div><p class="small muted">Toque num assunto. Tudo aqui é curto.</p>${AJ.map(([n,L])=>`<details class="card fold g7A"><summary>${n}</summary>${L.map(x=>`<p class="small"><b>${x[0]}</b>${x[1]}</p>`).join("")}</details>`).join("")}
  <div class="card"><h3>Explicações na tela</h3><p class="small">${G.off?"Estão desligadas.":G.x==="novo"?"Ligadas, do começo.":"Ligadas, só o que é diferente."}</p><div class="e5B">${G.off?`<button class="btn alt" data-act="g7on">Ligar</button>`:`<button class="btn alt" data-act="g7off">Desligar</button>`}<button class="btn alt" data-act="g7de">Ver tudo de novo</button></div>${G.x==="novo"&&!G.tudo&&G.j<ABRE.on?`<button class="chip" data-act="g7tudo" style="margin-top:8px">Abrir todas as áreas do jogo</button>`:""}</div>
  ${G357.v==="hub"?"":`<div class="card"><h3>Treinar de novo</h3><p class="small">A Taça de Pré-Temporada ensina em 4 partidas rápidas. Não mexe na sua Carreira.</p><button class="btn alt" data-act="tu2Start">Jogar a Taça</button></div>`}`};
 {const _c=clubAct;clubAct=function(a,v,b){
  if(a==="tu2Rev"&&real){G357.v=scr==="hub"?"hub":"home";go("guia");return true}
  if(a==="g7volta"){const t=G357.v==="hub"&&S&&S.car?"hub":"home";go(t);return true}
  if(a==="g7off"||a==="g7on"){G.off=a==="g7off"?1:0;if(!G.off)G.sk=0;if(!G.x)G.x="vet";sv();render();return true}
  if(a==="g7de"){G.d={};G.off=0;G.sk=0;G.qk="";if(G.x!=="novo")G.x="joga";mk="";sv();fmsg="";go(G357.v==="hub"&&S&&S.car?"hub":"home");return true}
  if(a==="g7tudo"){G.tudo=1;sv();render();return true}
  if(a==="g7xp"){G.x=v;sv();if(v==="novo")return _c.call(this,"bvFim","",b);BV=null;bvMarca();try{const o=tu2Load();o.st="pulado";tu2Save(o)}catch(e){}go("home");return true}
  if((a==="bvPular"||a==="tu2Pular"||a==="tu2Start")&&!G.x){G.x="novo";sv()}
  const r=_c.apply(this,arguments);
  if(real&&a==="tcCarr"&&TU2T!=null){TU2T=null;render()}
  return r}}
 if(real){try{if(!G.x&&scr==="home"&&(temSave()||tu2Load().st)){G.x="vet";sv()}if(typeof TU2T!=="undefined"&&TU2T!=null)TU2T=null;render()}catch(e){logE(e)}}
})();
