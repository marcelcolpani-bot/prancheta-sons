/* sketch 186: coletiva, rodada 5 (revisão 7,2/10). Recuo na direção certa, modéstia não é mentira, chip não entrega
   a conferência, credibilidade não satura, 3 movimentos diferentes por pergunta, troca tardia/expulso, um a mais real,
   plural de 0 e 1, manchete por tema e efeito, piada que caiu mal vira notícia, mais variedade. */
(function(){
 if(typeof CVQ==="undefined")return;
 const Q=id=>CVQ.find(q=>q.id===id);
 const addX=(id,M)=>{const q=Q(id);if(!q)return;Object.keys(M).forEach(k=>{const a=q.A.find(x=>x.m===k);if(a)M[k].forEach(s=>{if(!a.x.includes(s))a.x.push(s)})})};
 const wrapW=(id,f)=>{const q=Q(id);if(!q)return;const w0=q.w;q.w=c=>f(c,w0?w0(c):0)};

 /* contexto: expulso não é substituído */
 const _ctx=cvCtx;cvCtx=function(S,M){const c=_ctx.apply(this,arguments);try{const gone=(M.gone||[]).map(p=>p&&p.id);if(c.subOut&&gone.includes(c.subOut.id))c.subOut=null}catch(e){}return c};
 /* tokens: plural e recuo na direção do erro */
 const num=n=>n===0?"nenhuma":n===1?"uma":String(n);
 const _f=cvF;cvF=function(s,c){s=String(s);if(c){const ns=(c.M&&c.M.subs)||0;s=s.replace(/\{nsT\}/g,ns===1?"uma substituição":ns===0?"nenhuma substituição":ns+" substituições");
   if(c.F)s=s.replace(/\{chVs\}/g,c.F.bigU+" chances claras contra "+num(c.F.bigT));
   const better=c.F&&(c.F.bigU>c.F.bigT||c.F.xgf>c.F.xga+0.4);
   const R=better?["A gente foi melhor, sim. Fui conservador na análise.","É verdade, criamos mais. Fui modesto demais."]:["Eles foram melhores do que eu disse. Reconheço.","Tem razão, os números não mentem. Eles criaram mais e eu preciso reconhecer."];
   s=s.replace(/\{rec\}/g,R[((c.gf||0)+(c.ga||0))%R.length])}return _f(s,c)};
 /* pergunta de ambição quando o técnico foi modesto */
 if(!Q("q_amb"))CVQ.push({id:"q_amb",s:3,j:"r",fu:1,
  q:["Vocês criaram {chVs}. Não fica frustrado com o resultado?","Com tanta chance criada, não dava pra ter ganhado?"],
  A:[{m:"explicar",x:["Fico, claro. Mas prefiro valorizar o que o time construiu.","Dava. Faltou o gol, e o gol é o que decide."]},
   {m:"cobrar",a:"atk",x:["Fico. Criou tanto, tem que matar. Vou cobrar.","Fico muito. Chance clara é pra virar gol."],fair:1},
   {m:"valorizar",x:["Frustrado com o resultado, orgulhoso da atuação.","O caminho é esse. Uma hora a bola entra."]}]});
 /* textos */
 const fb=Q("f_back");if(fb)fb.A.forEach(a=>{a.x=a.x.map(s=>s.replace(/^Gera\. /,""))});
 const fs=Q("f_sub");if(fs)fs.q=fs.q.filter(s=>!/mexeu cedo/.test(s));
 const fpo=Q("f_poucas");if(fpo)fpo.q=["Perdendo pontos, por que você fez só {nsT}?","O time precisava de gás e você fez só {nsT}. Por quê?"];
 const fdm=Q("f_dom");if(fdm)fdm.q=fdm.q.map(s=>s.replace("Foram {nU} chances claras contra {nT}.","Foram {chVs}."));
 /* um a mais de verdade, e uma terceira resposta */
 wrapW("f_redT",(c,w)=>c.red?0:w);
 const frt=Q("f_redT");if(frt&&!frt.A.some(a=>a.m==="proteger"))frt.A.push({m:"proteger",x:["O grupo tentou de tudo. Faltou o gol, não faltou vontade.","Ninguém se poupou. Faltou o último toque."]});
 /* artilheiro: 3 movimentos diferentes */
 const fh=Q("f_hat");if(fh&&!fh.A.some(a=>a.m==="cobrar"))fh.A.push({m:"cobrar",a:"jog",x:["Fez {n}, mas perdeu um que não pode perder. Vou cobrar.","Gostei, mas ele sabe que podia ter saído com mais."]});
 if(fh&&fh.A[1]){fh.A[1].m="proteger";fh.A[1].a="grupo"}

 /* credibilidade: deriva pra baixo quando alta, ganho cai cedo, erro custa mais no alto */
 const _new=cvNew;cvNew=function(S,M,o){try{const p=prCred(S);if(p.cred>72)p.cred=Math.max(72,p.cred-3)}catch(e){}return _new.apply(this,arguments)};
 const _eff=cvEff;cvEff=function(S,M,Qx,k,dry){const o=prCred(S),before=o.cred;const r=_eff.apply(this,arguments);try{
   const A=cvAns(Qx,k),c=cvCtxQ(S,M,Qx);
   if(A&&A.chk&&!A.chk(c)&&(A.m==="respeito"||/justo|equilibrado|parelho/i.test(A.x.join(" ")))&&c.F&&(c.F.bigU>c.F.bigT||c.F.xgf>c.F.xga+0.4)){
     r.lie=null;r.modest=true;r.out=["modéstia demais: a imprensa quer saber se não dava pra mais"];if(!dry)o.cred=before;r.cr=0}
   const rc=(raw)=>raw>0?(before>=92?0:before>=82?Math.max(0,Math.round(raw/3)):before>=68?Math.max(1,Math.round(raw/2)):raw):(before>=80?Math.round(raw*1.5):raw);
   r.chips=r.chips.map(x=>x.replace(/credibilidade ([+−])(\d+)/,(m0,sg,n)=>{const v=rc(sg==="+"?+n:-n);return v===0?"credibilidade já alta: não sobe":"credibilidade "+(v>0?"+":"−")+Math.abs(v)}));
   if(A&&A.chk){r.chips=r.chips.filter(x=>!/redibilidade/.test(x));if(!r.chips.includes("Afirma um fato: vão conferir"))r.chips.push("Afirma um fato: vão conferir")}
 }catch(e){}return r};
 /* depois da resposta modesta, vem a pergunta de ambição */
 const _ans=cvAnswer;cvAnswer=function(S,M,k){const C=M.cv;let modest=false;try{const Qx=C&&C.qs[C.i];if(Qx){const e=cvEff(S,M,Qx,k,true);modest=!!e.modest}}catch(e){}
  const r=_ans.apply(this,arguments);
  try{if(modest&&C&&!C.qs.some(x=>x.id==="q_amb")){const c=cvCtx(S,M);const nx=cvMk(S,c,Q("q_amb"));if(C.done){C.done=false;C.hl=null}else C.qs.pop();C.qs.push(nx);C.i=C.qs.length-1}}catch(e){}
  return r};
 /* 3 movimentos diferentes por pergunta */
 const _mk=cvMk;cvMk=function(S,c,q,ex){const r=_mk.apply(this,arguments);try{if(!r||!q||!q.A)return r;const ok=i=>{const a=q.A[i];return a&&(!a.w||a.w(c)>0)};
   const seen=new Set();r.A.forEach(a=>{const m=q.A[a.i].m;if(seen.has(m)){const alt=q.A.map((x,i)=>i).find(i=>ok(i)&&!seen.has(q.A[i].m)&&!r.A.some(y=>y.i===i));if(alt!=null){a.i=alt;a.xi=Math.floor(Math.random()*q.A[alt].x.length)}}seen.add(q.A[a.i].m)})}catch(e){}return r};

 /* manchete: tema + efeito; piada que caiu mal é notícia */
 const _head=cvHead;cvHead=function(S,M,C){try{const c={S,M,F:{},op:M.opp&&M.opp.name||"",nx:"",me:cvMe(S),pl:"",mn:"",nw:"",ws:"",chU:"",chT:"",xg:""};
   const bad=C.log.find(x=>x.m==="humor"&&/caiu mal/.test(x.r||""));
   if(bad)return cvF(/cargo|ultimato|sai\?|demiss/i.test(bad.q)?"Técnico {do_me} ironiza pergunta sobre demissão e irrita a torcida":"Técnico {do_me} faz piada fora de hora e irrita a torcida",c);
   const as=C.log.filter(x=>x.m==="assumir").length;if(as>=2&&!C.log.some(x=>x.lie))return cvF(["Técnico {do_me} assume a culpa pela derrota","Técnico {do_me} chama a responsabilidade pra si"][(M.gf+M.ga)%2],c);
   const h=_head.apply(this,arguments);
   if(/^Coletiva leve/.test(h)&&(M.gf<M.ga||C.log.filter(x=>x.m==="humor").length<2)){const x=C.log.find(y=>y.m!=="humor"&&y.m!=="desviar")||C.log[0];return cvF((x&&x.m==="assumir")?"Técnico {do_me} chama a responsabilidade":"Técnico {do_me} fala depois do jogo e mantém a linha",c)}
   if(/cobra o elenco em público/.test(h)&&C.log.some(x=>x.m==="assumir"))return cvF("Técnico {do_me} assume a culpa e cobra o grupo",c);
   return h}catch(e){return _head.apply(this,arguments)}};

 /* mais variedade nas campeãs de repetição */
 addX("f_hat",{valorizar:["Está numa fase iluminada. O mérito é dele.","Quando o atacante está confiante, a bola procura ele.","Trabalhou calado quando não fazia gol. Agora colhe.","Não me surpreende. Ele treina assim todo dia."],
  proteger:["Os gols são dele, mas a jogada nasce lá atrás. Mérito de todos.","Fico feliz por ele, e pelo time que criou as chances.","Ele mesmo vai te dizer: sem os companheiros, não faz nenhum."],
  humor:["Já pediu aumento no vestiário. Vou negar.","Ele vai querer bater até lateral agora.","Hoje ele paga o jantar."]});
 addX("f_desf_w",{valorizar:["Que o grupo é maior que qualquer ausência.","Que quem estava no banco estava pronto. É o que eu sempre peço.","Que o elenco está vivo. Isso me deixa tranquilo."],
  euforia:["Foi bom, mas quero o time completo pra sequência.","Ótimo sinal, só isso. Não muda o trabalho."],explicar:["Que treino forte dá resultado. Quem entrou treina como titular.","Que a ideia de jogo não depende de nomes."]});
 addX("f_plan",{explicar:["Quando a gente parou de dar o contra-ataque. Ali eu respirei.","O segundo gol. Ali o jogo ficou nas nossas mãos.","Quando os laterais passaram a apoiar. O jogo abriu."],valorizar:["Quando o time acreditou no plano. Isso é deles.","A atitude depois do primeiro gol. Ninguém relaxou."],desviar:["Não tem um momento só. Vou rever tudo amanhã.","Jogo se decide em vários detalhes. Prefiro analisar."]});
 addX("f_sub",{explicar:["O desenho mudou e a função dele deixou de existir.","Precisei de velocidade naquele lado.","Leitura de jogo. Não teve nada pessoal."],proteger:["Ele está voltando de lesão. Não quis forçar.","Tinha amarelo e o juiz estava rigoroso. Melhor preservar."],cobrar:["O jogo pedia mais do que ele estava dando.","Não foi o dia dele. Acontece, mas eu tinha que mexer."]});
 addX("q_nx",{respeito:["Equipe que joga bem em casa. Vai ser pedreira.","Adversário com bons jogadores. Vamos respeitar muito."],confianca:["Vamos jogar pra vencer, como em todo jogo.","Com essa entrega, a gente vai lá forte."],euforia:["Hoje é recuperar. Amanhã é vídeo e treino.","Por hoje, gelo e descanso. O resto amanhã."]});
 addX("q_sem",{euforia:["Feliz, mas o grupo já sabe que a semana é dura.","Sorrindo, mas sem euforia. Gosto disso."],valorizar:["Confiante. O time está acreditando no trabalho.","O melhor possível. Um grupo que torce um pelo outro."],humor:["Barulhento. O DJ do vestiário caprichou.","Já combinaram o churrasco. Eu não fui convidado."]});
 addX("q_sem_d",{explicar:["Incomodado. Tinha vitória pra buscar.","Com aquela sensação de que faltou pouco."],proteger:["Junto. Ninguém aponta o dedo pra ninguém aqui.","Fechado. O grupo sabe o que fez de bom."],cobrar:["Os líderes já falaram lá dentro. É assim que tem que ser.","Cobrando, e eu gosto disso."]});
 addX("q_tor",{valorizar:["Obrigado por estar com a gente sempre.","Vocês são a força desse time."],prometer:["Fiquem com a gente. Vai valer.","O melhor ainda está por vir."],desviar:["O recado é trabalho. Só isso.","Prefiro responder em campo."]});
 addX("f_seqw",{valorizar:["Constância. O grupo repete o que treina.","Ninguém aqui se acha. Por isso ganha."],euforia:["Está bom, mas o campeonato não acaba amanhã.","Vitória seguida não ganha título sozinha."],humor:["O segredo é o café do roupeiro.","Se eu contar, perde o efeito."]});
 addX("o_der",{assumir:["Eu errei na preparação. Isso é comigo.","Quem perdeu fui eu primeiro. O time seguiu o que eu pedi."],contestar:["Fomos mais perigosos. O gol não saiu.","Jogamos para ganhar. Faltou converter."],cobrar:["Entramos sem intensidade, e intensidade não se negocia.","Erros técnicos demais pra um jogo desses."],proteger:["Não é hora de apontar ninguém. É hora de corrigir.","O grupo merece apoio. A resposta vem no treino."]});
})();
