/* sketch 243 (21/dez, Marcel: "essa coletiva pré-jogo tá no modelo antigo ainda").
   A coletiva de antes do jogo grande passa pro motor novo (o mesmo jeito da coletiva pós-jogo do sketch 181):
   - até 3 perguntas de jornalistas diferentes: abertura sobre a decisão, um tema do momento (craque deles, desfalque seu,
     embalo, fase ruim, plano) e um fecho (torcida ou grupo);
   - cada pergunta tem respostas ESCRITAS INTEIRAS pra ela, cada uma um movimento de técnico; nada colado;
   - o efeito vale pro jogo que vai começar: moral do grupo, torcida, credibilidade, rival embalado se provocar,
     e promessa que fica anotada e é cobrada na coletiva depois do jogo.
   Com o auxiliar cuidando da coletiva (delegação), segue o caminho antigo. */
(function(){
 if(typeof prCard!=="function"||typeof CVJ==="undefined"||typeof cvArt!=="function")return;
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 const sh=p=>p?(typeof cvSh==="function"?cvSh(p):(p.short||p.name)):"";
 function ctx(S,M){const O=M.opp||{},L=String(M.label||""),car=S.car;
  const fase=/semi/i.test(L)?"semifinal":/quartas/i.test(L)?"quartas de final":/oitavas/i.test(L)?"oitavas de final":"final";
  const comp=(L.split(",")[0]||"copa").trim();
  const ov=sl=>{const a=(sl||[]).filter(z=>z.p).map(z=>{try{return ovrAt(z.p,z.pos)}catch(e){return 60}});return a.length?a.reduce((x,y)=>x+y,0)/a.length:60};
  const dif=ov(S.slots)-ov(O.slots);
  const star=(O.slots||[]).filter(z=>z.p&&z.pos!=="GOL").map(z=>({p:z.p,r:(()=>{try{return ovrAt(z.p,z.pos)}catch(e){return 0}})()})).sort((a,b)=>b.r-a.r)[0];
  let des=null;try{const sq=typeof squad==="function"?squad(S):[];des=sq.filter(p=>(p.hurt||p.injN||p.sus)&&!S.slots.some(z=>z.p===p)).sort((a,b)=>(b.ovr||0)-(a.ovr||0))[0]||null}catch(e){}
  const v=S.vs||{};
  return {S,M,op:O.name||"o adversário",me:typeof cvMe==="function"?cvMe(S):"",fase,comp,fin:fase==="final",dif,star:star?star.p:null,des,ws:v.ws||0,nw:v.nw||0}}
 function F(s,c){const O=cvArt(c.op,"o adversário",0,c.me),pl=/^(os|as) /.test(O.o),Fa=c.fase,fa={final:"a final",semifinal:"a semifinal","quartas de final":"as quartas de final","oitavas de final":"as oitavas de final"}[Fa];
  return String(s).replace(/\{v:([^|}]*)\|([^}]*)\}/g,(m,a,b)=>pl?b:a).replace(/\{o_op\}/g,O.o).replace(/\{do_op\}/g,O.do).replace(/\{O_op\}/g,O.O)
   .replace(/\{a_fase\}/g,fa).replace(/\{A_fase\}/g,fa.charAt(0).toUpperCase()+fa.slice(1)).replace(/\{fase\}/g,Fa).replace(/\{comp\}/g,c.comp)
   .replace(/\{meta\}/g,c.fin?"com a taça":"com a vaga").replace(/\{star\}/g,sh(c.star)).replace(/\{des\}/g,sh(c.des)).replace(/\{ws\}/g,c.ws).replace(/\{nw\}/g,c.nw)}
 /* banco: s 1 abertura, 2 tema, 3 fecho; w(c) peso; A: m movimento, x falas, a alvo */
 const Q=[
  {id:"pa_dec",s:1,j:"r",w:c=>4,q:["É {a_fase} da {comp}. Como o time chega pra esse jogo?","{A_fase} contra {o_op}. O que você espera?","Chegou a hora: {a_fase} da {comp}. Como está o vestiário?"],
   A:[{m:"confianca",x:["O time chega pronto. A semana foi boa e todo mundo sabe o tamanho desse jogo.","Chega confiante. A gente trabalhou muito pra estar aqui e não vai desperdiçar."]},
      {m:"euforia",x:["Calma. Se a gente tratar como o jogo da vida, a ansiedade atrapalha. É fazer o que sabe.","É onze contra onze. Quem ficar mais tranquilo leva vantagem, e eu quero o meu time tranquilo."]},
      {m:"respeito",x:["{O_op} não {v:chegou|chegaram} aqui por acaso. Vai ser duro, e a gente respeita muito.","Do outro lado tem um time que merece estar aqui. Vai ser jogo de detalhe."]},
      {m:"prometer",x:["Pode anotar: a gente sai daqui {meta}.","Não vim pra participar. Amanhã a gente sai {meta}."]}]},
  {id:"pa_favop",s:1,j:"b",w:c=>c.dif<=-2?7:0,q:["{O_op} {v:é apontado|são apontados} como {v:favorito|favoritos}. Isso incomoda?","Todo mundo diz que {o_op} {v:é favorito|são favoritos}. Você concorda?"],
   A:[{m:"respeito",x:["Eles têm um elenco melhor no papel, é verdade. Mas favorito não entra em campo."]},
      {m:"confianca",x:["Que digam. A gente gosta de jogar sem favoritismo, tira peso das costas."]},
      {m:"provocar",x:["Favorito é quem ganha. Eles que se preocupem com a gente."]}]},
  {id:"pa_favus",s:1,j:"b",w:c=>c.dif>=2?7:0,q:["Vocês chegam como favoritos. Isso pesa?","O elenco de vocês é melhor no papel. Dá pra dizer que é obrigação ganhar?"],
   A:[{m:"euforia",x:["Favoritismo não ganha jogo. Se a gente entrar achando que está resolvido, perde."]},
      {m:"confianca",x:["Pesa nada. A gente fez campanha pra isso e quer assumir esse papel."]},
      {m:"respeito",x:["Não existe favorito em {fase}. {O_op} vai dar muito trabalho."]}]},
  {id:"pt_star",s:2,j:"g",w:c=>c.star?5:0,q:["Como parar o {star}, o melhor jogador {do_op}?","O {star} é a referência {do_op}. Tem marcação especial pra ele?"],
   A:[{m:"explicar",x:["Ninguém para um jogador desses sozinho. A ideia é fechar os espaços dele com o time inteiro."]},
      {m:"respeito",x:["Joga muito, é diferente. Mas {fase} se ganha com time, não com um nome."]},
      {m:"provocar",x:["Ele que se preocupe com os nossos. A gente também tem quem decida."]}]},
  {id:"pt_des",s:2,j:"r",w:c=>c.des?8:0,q:["Sem o {des}, o que muda pra amanhã?","O {des} está fora. Dá pra suprir essa ausência numa {fase}?"],
   A:[{m:"proteger",x:["Quem entrar está preparado. Eu confio em todo mundo do elenco."]},
      {m:"explicar",x:["Muda a característica, mas o plano é o mesmo. A semana foi pensando nisso."]},
      {m:"desviar",x:["Não uso desfalque como desculpa. Vamos com quem está aqui."]}]},
  {id:"pt_ws",s:2,j:"b",w:c=>c.ws>=3?5:0,q:["São {ws} vitórias seguidas. Esse embalo ajuda numa {fase}?"],
   A:[{m:"confianca",x:["Ajuda, a confiança está lá em cima. Mas é outro jogo, outra história."]},
      {m:"euforia",x:["Sequência não ganha {fase}. Amanhã zera tudo."]},
      {m:"valorizar",x:["Mérito dos jogadores, que estão num momento muito bom. Eles merecem esse jogo."]}]},
  {id:"pt_nw",s:2,j:"r",w:c=>c.nw>=3?7:0,q:["São {nw} jogos sem vencer. {A_fase} pode salvar a temporada?","{nw} jogos sem vitória. O seu trabalho está em jogo amanhã?"],
   A:[{m:"assumir",x:["A responsabilidade é minha. Se não der, quem responde sou eu."]},
      {m:"proteger",x:["O grupo está fechado. Não é hora de procurar culpado, é hora de jogar."]},
      {m:"confianca",x:["Vai virar. Eu vejo o trabalho no dia a dia e sei que esse time responde em jogo grande."]}]},
  {id:"pt_plano",s:2,j:"g",w:c=>4,q:["O que muda no plano pra um jogo desse tamanho?","Vai mexer em alguma coisa pra {a_fase}?"],
   A:[{m:"explicar",x:["Uns ajustes pelo jeito que {o_op} {v:joga|jogam}, mas a base é a mesma que trouxe a gente até aqui."]},
      {m:"desviar",x:["O que muda vocês vão ver amanhã. Não vou entregar nada aqui."]},
      {m:"confianca",x:["Não muda. A gente chegou até aqui jogando assim e vai jogar assim."]}]},
  {id:"pf_torc",s:3,j:"b",w:c=>5,q:["Um recado pro torcedor?","O que você diz pro torcedor que vai ao estádio?"],
   A:[{m:"torcida",x:["Que venha e empurre do começo ao fim. Com eles a gente é mais forte."]},
      {m:"prometer",x:["Que venha preparado pra comemorar."]},
      {m:"euforia",x:["Que apoie independente do placar. {A_fase} é jogo de detalhe, e às vezes a gente vai sofrer."]}]},
  {id:"pf_grupo",s:3,j:"g",w:c=>4,q:["Qual foi a última mensagem que você passou pro grupo?","O que você falou pros jogadores no último treino?"],
   A:[{m:"confianca",x:["Que eles merecem estar aqui. Agora é aproveitar."]},
      {m:"cobrar",x:["Que {fase} não perdoa erro. Concentração nos noventa minutos."]},
      {m:"desviar",x:["O que eu falo pro grupo fica no vestiário."]}]}];
 const LBL={confianca:"Confiança",euforia:"Pés no chão",respeito:"Respeitar o rival",prometer:"Prometer",provocar:"Provocar",explicar:"Explicar",desviar:"Desviar",proteger:"Proteger",assumir:"Assumir",valorizar:"Valorizar",torcida:"Falar com a torcida",cobrar:"Cobrar"};
 const pickQ=(c,s,used)=>{const L=Q.filter(q=>q.s===s&&!used.includes(q.id)).map(q=>[q,q.w(c)]).filter(x=>x[1]>0);if(!L.length)return null;let t=L.reduce((a,x)=>a+x[1],0)*Math.random();for(const x of L){t-=x[1];if(t<=0)return x[0]}return L[L.length-1][0]};
 const mk=q=>{let A=q.A.map((a,i)=>i);if(A.length>3){const pr=A.filter(i=>q.A[i].m==="prometer");A=A.filter(i=>q.A[i].m!=="prometer").sort(()=>Math.random()-0.5).slice(0,3-(pr.length?1:0)).concat(pr.slice(0,1))}
   return {id:q.id,j:q.j,qi:Math.floor(Math.random()*q.q.length),A:A.sort(()=>Math.random()-0.5).map(i=>({i,xi:Math.floor(Math.random()*q.A[i].x.length)}))}};
 const qOf=id=>Q.find(q=>q.id===id);
 function start(S,M){const c=ctx(S,M),q1=pickQ(c,1,[]);if(!q1)return null;return {qs:[mk(q1)],i:0,log:[],done:false}}
 function eff(S,M,m,dry){const c=ctx(S,M),car=S.car,o=prCred(S),kk=0.5+o.cred/100,chips=[];let cr=0,f=0,g=0;
  const L=S.slots.filter(z=>z.p).map(z=>z.p);const mor=(ps,fn)=>{if(!dry)ps.forEach(p=>{p.moral=clamp((p.moral||0)+fn(p),-5,5)})};
  const O=cvArt(c.op,"o adversário",0,c.me);
  if(m==="confianca"){g+=0.15;f+=0.01;chips.push("Grupo +","Torcida +")}
  if(m==="euforia"){cr+=1;g+=0.05;chips.push("Credibilidade +1","Grupo focado")}
  if(m==="respeito"){cr+=1;chips.push("Credibilidade +1","Rival não se inflama")}
  if(m==="provocar"){f+=0.02;g+=0.1;if(!dry&&M.opp)M.opp.db=(M.opp.db||0)+2;chips.push("Torcida +",O.O+(/^(os|as) /.test(O.o)?" entram embalados":" entra embalado"))}
  if(m==="prometer"){g+=0.2;f+=0.02;if(o.cred<35){cr-=3;chips.push("Credibilidade baixa: vão desconfiar")}chips.push("Torcida e grupo +","Fica anotado e será cobrado");if(!dry&&car){const pm=car.prm=car.prm||{};pm.proxDue=1}}
  if(m==="explicar"){cr+=1;chips.push("Credibilidade +1")}
  if(m==="desviar")chips.push("Nada muda");
  if(m==="proteger"){mor(L,p=>{const t=perfOf(p);return (t==="Sensível"?0.45:0.25)*kk});chips.push("Moral do grupo +")}
  if(m==="assumir"){g+=0.3;cr+=2;chips.push("Grupo +","Credibilidade +2")}
  if(m==="valorizar"){mor(L,p=>{const t=perfOf(p);return (t==="Vaidoso"?0.4:0.25)*kk});cr+=1;chips.push("Moral +","Credibilidade +1")}
  if(m==="torcida"){f+=0.015;cr+=1;chips.push("Torcida +","Credibilidade +1")}
  if(m==="cobrar"){mor(L,p=>{const t=perfOf(p);return t==="Sensível"?-0.4:["Casca grossa","Líder"].includes(t)?0.25:0.05});cr+=1;chips.push("Grupo ligado","Sensível sente","Credibilidade +1")}
  if(!dry){if(g)mor(L,()=>g*kk);if(f&&car&&typeof carClub==="function"){const mc=carClub(car);if(mc)mc.fans=clamp((mc.fans||1)*(1+f*kk),.5,2.5)}if(cr>0&&o.cred>=75)cr=Math.max(1,Math.round(cr/2));o.cred=clamp(o.cred+cr,0,100)}
  return chips}
 function head(S,M,C){const c=ctx(S,M),O=cvArt(c.op,"o adversário",0,c.me),ms=C.log.map(x=>x.m);
  if(!C.log.length)return "Técnico cancela a coletiva antes "+(c.fin?"da final":"da "+c.fase);
  if(ms.includes("prometer"))return "Técnico promete sair "+(c.fin?"com a taça":"com a vaga")+" contra "+O.o;
  if(ms.includes("provocar"))return "Técnico provoca "+O.o+" na véspera "+(c.fin?"da final":"do jogo grande");
  if(ms.includes("assumir"))return "Pressionado, técnico chama a responsabilidade antes "+(c.fin?"da final":"da decisão");
  if(ms.includes("respeito"))return "Técnico exalta "+O.o+": \"vai ser jogo de detalhe\"";
  return "Técnico confia no grupo para "+(c.fin?"a final":"a "+c.fase)+" contra "+O.o}
 function card(S,M){const C=M.cvP;if(!C)return "";const o=prCred(S),J=k=>CVJ[k]||CVJ.r,c=ctx(S,M);
  const jh=k=>{const j=J(k);return `<div class="cvJ"><span class="cvAv ${k}">${j[2]}</span><span><b>${esc(j[0])}</b> <i>· ${esc(j[1])}</i></span></div>`};
  const log=C.log.map(x=>`${jh(x.j)}<div class="cvLq">${esc(x.q)}</div><div class="cvLa">${esc(x.a)}</div><div class="cvLr">${esc(x.r)}</div>`).join("");
  let cur="";if(!C.done){const q=C.qs[C.i],qq=q&&qOf(q.id);if(qq){cur=jh(q.j)+`<div class="cvQ">${esc(F(qq.q[q.qi],c))}</div><div class="cvAs">`+q.A.map((x,k)=>{const A=qq.A[x.i];
    return `<button class="cvA" data-act="cvpA" data-v="${k}"><small>${esc(LBL[A.m]||A.m)}</small><span>"${esc(F(A.x[x.xi],c))}"</span><em>${eff(S,M,A.m,true).map(t=>`<i>${esc(t)}</i>`).join("")}</em></button>`}).join("")+`</div><button class="cvEnd" data-act="cvpEnd">Pular a coletiva</button>`}}
  else cur=`<div class="cvHl"><small>Manchete de amanhã</small><b>${esc(C.hl||"")}</b></div>`;
  const N=3;return `<div class="card cv181" id="cvp243"><div class="cvWall">${"Elástico FC · Sala de imprensa · ".repeat(6)}</div><div class="cvTop"><div class="cvMic">🎙</div><div><b>Coletiva antes do jogo</b><small>${C.done?"Coletiva encerrada":"Pergunta "+(C.log.length+1)+" de "+N}${" · credibilidade "+Math.round(o.cred)}</small></div></div><div class="cvBody">${C.log.length?`<div class="cvLog">${log}</div>`:""}${cur}</div></div>`}
 function answer(S,M,k){const C=M.cvP;if(!C||C.done)return;const q=C.qs[C.i],qq=q&&qOf(q.id);if(!qq||!q.A[k])return;const c=ctx(S,M),A=qq.A[q.A[k].i];
  const ch=eff(S,M,A.m,false);C.log.push({j:q.j,q:F(qq.q[q.qi],c),a:F(A.x[q.A[k].xi],c),m:A.m,r:ch.join(" · ")});
  const used=C.qs.map(x=>x.id);let nx=null;for(let s=qq.s+1;s<=3&&!nx;s++){const n=pickQ(c,s,used);if(n)nx=n}
  if(!nx||C.log.length>=3){C.done=true;C.hl=head(S,M,C);return}C.qs.push(mk(nx));C.i=C.qs.length-1}
 /* a coletiva pré-jogo do motor antigo dá lugar a esta */
 const _pc=prCard;prCard=function(P,pre){try{if(pre&&typeof M!=="undefined"&&M&&!(S.car&&S.car.dlg&&S.car.dlg.pr)){if(M.cvP===undefined){try{M.cvP=start(S,M)}catch(e){logE(e);M.cvP=null}}if(M.cvP)return card(S,M)}}catch(e){logE(e)}return _pc.apply(this,arguments)};
 const _ca=clubAct;clubAct=function(a,v,b){
  if(a==="cvpA"||a==="cvpEnd"){if(typeof M==="undefined"||!M||!M.cvP)return true;if(a==="cvpA")answer(S,M,+v);else{const C=M.cvP;if(!C.log.length)prCred(S).cred=clamp(prCred(S).cred-1,0,100);C.done=true;C.hl=head(S,M,C)}
   try{save()}catch(e){}render();try{const el=document.getElementById("cvp243");if(el&&el.scrollIntoView)el.scrollIntoView({block:"start",behavior:"smooth"})}catch(e){}return true}
  return _ca.apply(this,arguments)};
 globalThis.CVP243={ctx,start,answer,Q,F};
})();
