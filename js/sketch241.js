/* sketch 241 (21/dez, Marcel: "liberar com calma ali, explicar o que é cada coisa assim que a pessoa entra").
   Na primeira vez que a pessoa abre cada parte do jogo, um cartão curto no topo diz o que é aquilo e pra que serve.
   Some com "Entendi" e não volta. "Já sei jogar" some com todos. Não aparece dentro do tutorial (Taça).
   Junto com as lições da 1ª pré-temporada (sketch 117, uma por semana), o começo da carreira vai abrindo uma coisa de cada vez. */
(function(){
 if(typeof V==="undefined")return;
 const K="elastico-intros";
 const ld=()=>{try{return JSON.parse(localStorage.getItem(K)||"{}")||{}}catch(e){return {}}};
 const sv=o=>{try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}};
 const IN={
  "hub:elenco":["Time","Aqui ficam o elenco, a escalação e a tática. Toque num jogador pra ver a ficha dele. O treino da semana também mora aqui."],
  "hub:merc":["Mercado","Onde você contrata e vende, só com a janela aberta. Contratar tem duas conversas: com o clube, pelo preço, e com o jogador, pelo salário e pelo papel no time. O olheiro diz antes a chance de dar certo."],
  "hub:car":["Clube","O dinheiro e a estrutura. Estádio, sócio-torcedor e comercial trazem receita. CT, departamento médico e base deixam o time melhor. Toque num prédio pra ver o que ele faz antes de investir."],
  "hub:tab":["Copas","Todas as competições que você disputa: tabela, chaveamento e artilharia. Dá pra olhar outros países e entrar em qualquer time pra ver o elenco."],
  "hub:time":["Raio-X","Os números do seu time: onde ele é forte, onde sofre e como está o entrosamento. É aqui que você entende por que ganhou ou perdeu."],
  "hub:tro":["Troféus","Seus títulos, recordes e os ídolos que o clube criou com você."],
  "loja":["Loja","Camisas, molduras, escudo, comemoração de gol e sons são só visuais. Na Carreira existem também ajudas pro dia a dia (tratar lesão, churrasco do grupo e desconto na renovação), sempre com limite. No online, a única ajuda é a vitrine de jogadores, pra completar o elenco, também com limite."],
  "vest":["Vestiário","As camisas que você tem. Toque numa pra usar no seu time."],
  "seuclube":["Seu Clube","O clube que você fundou no online. Ele joga em todos os modos online e cresce com os pontos de treino que você ganha jogando."],
  "rank":["Ranking","A liga de ranking: cada série de jogos vale ponto pra subir de faixa. Joga com o Seu Clube."],
  "conq":["Conquistas","Metas do jogo inteiro. Cada uma dá um prêmio quando você completa."]
 };
 const keyOf=()=>{try{if(typeof scr==="undefined")return null;if(S&&S.tut2)return null;if(scr==="hub")return htab&&htab!=="jogo"?"hub:"+htab:null;return scr}catch(e){return null}};
 /* no online a aba de competições é a Liga (sem copas) */
 const INOL={"hub:tab":["Liga","A tabela do seu campeonato online: 14 clubes, uma rodada por dia no horário combinado. Os primeiros sobem, os últimos caem."]};
 const isOl=()=>{try{return typeof isOL==="function"&&S&&isOL(S)}catch(e){return false}};
 const cardH=k=>{const L=(isOl()&&INOL[k])||IN[k];return `<div class="card in241"><small>Primeira vez aqui</small><h3>${L[0]}</h3><p class="small">${L[1]}</p><div class="row"><button class="chip" data-act="in241Ok" data-v="${k}">Entendi</button><button class="chip" data-act="in241All">Já sei jogar</button></div></div>`};
 const put=h=>{const k=keyOf();if(!k||!IN[k])return h;const o=ld();if(o.__all||o[k])return h;
  const m=h.match(/^\s*<div class="(top|heroArt)[\s\S]*?<\/div>(\s*<\/div>)?/);return m?h.replace(m[0],m[0]+cardH(k)):cardH(k)+h};
 for(const n of ["hub","loja","vest","seuclube","rank","conq"]){if(typeof V[n]!=="function")continue;const _v=V[n];V[n]=function(){const h=_v.apply(this,arguments);try{return put(h)}catch(e){logE(e);return h}}}
 if(typeof document!=="undefined"&&document.addEventListener)document.addEventListener("click",e=>{try{const b=e.target.closest&&e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act;
  if(a==="in241Ok"){const o=ld();o[b.dataset.v]=1;sv(o);e.stopPropagation();render()}
  else if(a==="in241All"){const o=ld();o.__all=1;sv(o);e.stopPropagation();render()}}catch(x){logE(x)}},true);
 try{if(typeof document!=="undefined"&&document.head&&document.createElement){const st=document.createElement("style");st.textContent=`
 .in241{border:1px solid rgba(46,230,196,.45)!important;background:linear-gradient(180deg,rgba(46,230,196,.10),rgba(46,230,196,.02))!important}
 .in241 small{font-size:.66rem;letter-spacing:.12em;text-transform:uppercase;color:#2EE6C4;font-weight:700}
 .in241 h3{margin:4px 0 4px}.in241 p{margin:0 0 8px}.in241 .row{gap:8px}
 `;document.head.appendChild(st)}}catch(e){}
})();
