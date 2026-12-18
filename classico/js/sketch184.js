/* sketch 184: coletiva, rodada 4 (revisão independente 6,4/10 em 16/dez). Correções:
   1 evento principal do jogo sempre entra; 4 a 6 perguntas conforme o peso do jogo; famílias de pergunta (uma só por coletiva)
   2 toda forma de perguntar aceita todas as respostas
   3 só se confere com números o que é mensurável; réplica cita o número certo e tem várias formas
   4 vaia e aplauso não convivem; 5 frases filtradas por resultado; 6 derrota por 3+ nunca deixa a cobrança injusta
   8 "sequência" e "tanto tempo" só quando é verdade; 9 lesão só com lesão real; 10 sem repetir abertura de resposta
   11 humor depois de derrota pesada cai mal; 12 credibilidade mostrada = aplicada, ganho cai quando ela está alta
   13 movimentos reclassificados; 14 manchete por impacto, com várias estruturas e citação; 15 português e gênero de clube
   + perguntas novas: só X trocas, vaga, temporada acabou, peso do clássico. */
(function(){
 if(typeof CVQ==="undefined")return;
 const Q=id=>CVQ.find(q=>q.id===id);
 const setQ=(id,arr)=>{const q=Q(id);if(q)q.q=arr};
 const setX=(id,i,arr)=>{const q=Q(id);if(q&&q.A[i])q.A[i].x=arr};
 const wrapW=(id,f)=>{const q=Q(id);if(!q)return;const w0=q.w;q.w=c=>f(c,w0?w0(c):0)};

 /* ---------- 15. gênero do clube: no Brasil clube é "o", salvo nomes femininos de instituição ---------- */
 const FEM=["união","associação","sociedade","liga","academia","portuguesa","ponte","chapecoense","ferroviária","caldense","juventus","estrela","aurora","esperança","harmonia","concórdia","liberdade","independência","primavera","alvorada"];
 const _club=cvClub;cvClub=function(n,me){const r=_club.apply(this,arguments);try{const f=(r.s||"").split(" ")[0].toLowerCase();if(r.a==="a"&&!FEM.includes(f))r.a="o"}catch(e){}return r};

 /* ---------- tokens novos ---------- */
 const _f=cvF;cvF=function(s,c){s=String(s);if(c&&c.F){s=s.replace(/\{nU\}/g,c.F.bigU).replace(/\{nT\}/g,c.F.bigT)}
  if(c){const rec=c.res==="w"?["Ganhamos, mas os números mostram que eles jogaram tanto quanto a gente. Reconheço.","Justo. O resultado foi nosso, mas o jogo foi mais parelho do que eu disse."]:c.res==="d"?["Tem razão. O jogo foi mais equilibrado do que eu falei.","Os números estão aí. Foi parelho, e eu exagerei."]:["Tem razão, os números não mentem. Faltou muito hoje e eu preciso reconhecer.","Reconheço. Eu vi um jogo melhor do que ele foi."];
   s=s.replace(/\{rec\}/g,rec[(c.gf+c.ga+(c.F.bigU||0))%rec.length])}
  return _f(s,c)};

 /* ---------- 2. formas de perguntar coerentes com todas as respostas ---------- */
 setQ("f_back",["O time saiu atrás de novo. Isso gera ansiedade?","Saindo atrás no placar, o time fica ansioso?"]);
 setQ("f_gk",["O {pn} fez defesas importantes. Ele segurou o resultado?","Noite de gala do {pn}. Ele segurou o resultado?"]);
 setQ("f_bigl",["Foi a pior derrota sua no comando?","Essa foi a derrota mais dura desde que você chegou?"]);
 setQ("f_plan_d",["O que faltou pra transformar o empate em vitória?","Na sua leitura, o que faltou pra vencer hoje?"]);
 setX("f_plan_d",0,["Faltou manter o time adiantado. A gente recuou demais e chamou o adversário.","Faltou coragem no fim. Recuamos e perdemos o controle."]);
 setQ("f_dom",["Foram {nU} chances claras contra {nT}. Por que o time não converte?","O time criou muito e {semv}. Falta pontaria?"]);
 setQ("f_seqw",["São {ws} vitórias seguidas. Qual é o segredo?","{ws} vitórias seguidas. O que mudou nesse time?"]);
 setQ("f_desf",["O time jogou com {nd} desfalques. Isso pesou?","Foram {nd} ausências importantes. Pesou no resultado?"]);
 /* f_desf em vitória vira outra pergunta */
 const fd=Q("f_desf");if(fd){const w0=fd.w;fd.w=c=>c.res==="w"?0:w0(c);fd.A=fd.A.filter(a=>a.m!=="valorizar")}
 if(!Q("f_desf_w"))CVQ.push({id:"f_desf_w",s:2,j:"g",w:c=>c.unavN>=3&&c.res==="w"?7:0,
  q:["Mesmo com {nd} desfalques, o time venceu. O que isso mostra?","Sem {nd} jogadores importantes, vitória. O elenco respondeu?"],
  A:[{m:"valorizar",x:["Mostra que o elenco está vivo. Quem entrou respondeu.","Respondeu. Quem estava esperando mostrou que tem condição."]},
   {m:"euforia",x:["Mostra que dá pra confiar em todo mundo, mas não muda nada. Próximo jogo.","Foi bom, mas eu quero todo mundo de volta logo."]},
   {m:"explicar",x:["Mostra que o treino é igual pra todos. Quem treina como titular joga como titular."]}]});

 /* ---------- 3. só se confere o que é mensurável ---------- */
 const fp=Q("f_prox");if(fp){fp.A.forEach(a=>{if(a.m==="contestar"){delete a.chk;delete a.why;a.m="explicar";a.x=["O resultado não veio, mas a postura foi outra. Eu sei que me cobram pelo resultado.","A atitude mudou. O placar ainda não, e isso é comigo."]}})}
 const fpc=Q("f_piece");if(fpc){fpc.A.forEach(a=>{if(a.chk){a.chk=c=>c.F.bigT<=2&&c.ga<=1;a.why=c=>"{O_op} {v:criou|criaram} {chT} e {v:fez|fizeram} "+c.ga+(c.ga===1?" gol":" gols")}})}
 /* réplica: várias formas e recuo de acordo com o resultado */
 if(typeof CVREP!=="undefined"){CVREP[0].x=["Mantenho. Cada um viu um jogo, e eu vi o meu time melhor.","Número não entra em campo. Eu sei o que vi.","Respeito o número, mas eu estava lá dentro. Mantenho."];
  CVREP[1].x=["{rec}"];CVREP[2].x=["Não vou ficar discutindo número. Vamos trabalhar.","Isso a gente analisa lá dentro, com calma.","Prefiro não entrar nessa discussão agora."]}
 const RQ=["Com todo o respeito, professor: {w}. Dá pra sustentar o que você disse?","Professor, os números dizem outra coisa: {w}. Você mantém?","Só pra registrar: {w}. Isso não contradiz a sua análise?"];
 cvRep=function(S,why){const i=Math.floor(Math.random()*RQ.length);return {rep:RQ[i].replace("{w}",why),j:"r",id:"rep",A:CVREP.map((a,k)=>({i:k,xi:Math.floor(Math.random()*a.x.length)}))}};

 /* ---------- 4. vaia e aplauso não convivem ---------- */
 wrapW("q_apl",(c,w)=>c.z4||c.nw>=2?0:w);
 /* ---------- 5. frases por resultado ---------- */
 const fw=Q("f_worst");if(fw)fw.A.forEach(a=>{a.x=a.x.map(s=>s.replace("Não falo de individual depois de derrota. O resultado é do time.","Não falo de individual. O resultado é do time inteiro."))});
 const frt=Q("f_redT");if(frt)frt.A.forEach(a=>{if(a.m==="respeito")a.w=c=>c.ga<=1?1:0});
 setQ("f_redT",["{O_op} {v:jogou|jogaram} com um a menos e mesmo assim vocês {nv}. Por quê?","Com um a mais, por que o time não ganhou?"]);
 /* 8. frases só quando são verdade */
 CVQ.forEach(q=>q.A.forEach(a=>{a.x=a.x.map(s=>s.replace("Com um a menos por tanto tempo, ficou muito difícil.","Com um a menos, ficou muito difícil.").replace("Com um a menos tanto tempo, o placar cresceu.","Com um a menos, o placar cresceu.").replace("Conforto não existe com essa sequência. Sei onde estou pisando.","Conforto não existe nesse momento. Sei onde estou pisando.").replace("não pode passar inocentemente por ninguém","não pode passar batido por ninguém"))}));
 /* 9. lesão só com lesão de verdade; goleiro expulso não é "noite de gala" */
 wrapW("f_hurt",(c,w)=>c.hurt&&(c.M.log||[]).some(l=>/sentiu lesão|saiu machucado/.test(l.t||"")&&(l.t||"").includes(c.hurt.name))?w:0);
 const fh=Q("f_hurt");if(fh){fh.p=c=>c.hurt}
 wrapW("f_gk",(c,w)=>c.red&&c.gk&&c.red.id===c.gk.p.id?0:w);
 /* 13. movimentos reclassificados */
 const og=Q("o_gol_w");if(og)og.A.forEach(a=>{if(a.m==="euforia")a.x=a.x.map(s=>s==="Amanhã eu já cobro os erros. Teve coisa ruim no meio dessa goleada também."?"Goleada faz bem pro moral, mas a gente não ganhou nada ainda.":s)});
 const os=Q("o_sofr");if(os)os.A.forEach(a=>{if(a.m==="respeito")a.x=a.x.map(s=>s==="Saio com os três pontos e com a cabeça quente. A gente jogou abaixo."?"Eles foram melhores em boa parte, e eu reconheço. Levo os três pontos, mas sem satisfação.":s)});
 const fh2=Q("f_hat");if(fh2&&fh2.A[1])fh2.A[1].m="valorizar";

 /* ---------- perguntas novas (temas que faltavam no estudo) ---------- */
 const NQ=[
  {id:"f_poucas",s:2,j:"b",w:c=>c.res!=="w"&&c.M&&(c.M.subs||0)<=2&&c.M.done?5:0,
   q:["Perdendo pontos, por que você fez só {ns} substituições?","O time precisava de gás e você fez só {ns} trocas. Por quê?"],
   A:[{m:"explicar",x:["Quem estava em campo estava bem. Trocar por trocar não muda jogo.","O banco tinha características que não encaixavam no que o jogo pedia."]},
    {m:"assumir",x:["Talvez eu tenha segurado demais. Revendo, eu mexeria antes.","Pode ser que eu tenha errado. Esse ponto também é meu."]},
    {m:"proteger",x:["Quis preservar quem vem de lesão. Tem jogo daqui a três dias."]}]},
  {id:"q_vaga",s:3,j:"g",w:c=>c.pos<=6&&c.gp>=8&&c.res!=="l"?5:0,
   q:["Vocês estão em {pos}º. Dá pra brigar por vaga?","Já dá pra falar em vaga com o time em {pos}º?"],
   A:[{m:"prometer",x:["Dá, e a gente vai brigar até o fim.","Esse grupo quer, e vai brigar por ela."]},
    {m:"euforia",x:["Ainda não é hora de olhar a tabela. É jogo a jogo.","Se continuar ganhando, a tabela fala por si."]},
    {m:"valorizar",x:["Se estamos aí, é mérito dos jogadores. Eles merecem sonhar."]}]},
  {id:"q_acabou",s:3,j:"b",w:c=>c.gp>=14&&c.pos>4&&c.pos<c.n-4&&c.res!=="w"?4:0,
   q:["Sem chance de título e longe da zona. A temporada acabou pro time?","O que ainda motiva o time nesse meio de tabela?"],
   A:[{m:"cobrar",x:["Acabou pra quem quiser férias. Aqui ainda tem muito ponto em jogo, e eu vou cobrar.","Quem achar que acabou não joga. Simples assim."]},
    {m:"explicar",x:["A meta mudou, mas existe. Cada posição vale dinheiro e vaga.","Terminar bem constrói o ano que vem."]},
    {m:"valorizar",x:["É a hora de dar chance pra quem jogou menos. Isso também é planejamento."]}]},
  {id:"q_class",s:3,j:"g",w:c=>c.big&&c.res==="w"?5:0,
   q:["O que muda no vestiário depois de ganhar um jogo grande desses?","Vitória em jogo grande. Isso vale mais que três pontos?"],
   A:[{m:"valorizar",x:["Muda a confiança. O jogador sai daqui maior do que entrou.","Vale autoestima. E isso não tem preço."]},
    {m:"euforia",x:["Vale três pontos e uma boa semana. Depois disso, acabou.","No vestiário a festa durou dez minutos. Já estamos pensando no próximo."]},
    {m:"provocar",rv:"op",x:["Vale a semana inteira de zoação. E a torcida merece."]}]}];
 NQ.forEach(q=>{if(!Q(q.id))CVQ.push(q)});
 const _f2=cvF;cvF=function(s,c){s=String(s).replace(/\{ns\}/g,(c&&c.M&&c.M.subs)||0);return _f2(s,c)};

 /* ---------- famílias: uma pergunta de cada por coletiva ---------- */
 const FAM=[["f_plan","f_plan_d","f_plan_l","q_reac","q_estilo"],["q_nx","q_sem","q_sem_d","q_tor"],["o_cl_w","o_cl_l","o_cl_d","q_class"],["f_vaia","q_apl","q_tor"],["q_press","f_cargo","q_aval"],["f_dom","f_plan_l","f_plan_d"],["f_desf","f_desf_w"],["q_sonho","q_lider","q_vaga","q_acabou","f_meta"]];
 /* ---------- 1. eventos obrigatórios, por prioridade ---------- */
 const MUST=[["f_red",c=>!!c.red],["f_redT",c=>c.redT&&c.res!=="w"],["f_cargo",c=>(c.ult||c.fire)&&c.res!=="w"],["f_pol",c=>!!c.pol&&!(c.res==="w"&&c.d>=2)],["f_bigl",c=>c.d<=-4],["f_vaia",c=>c.home&&c.res==="l"&&(c.nw>=2||c.z4)],["f_sub",c=>c.subOut&&c.subM<=45],["f_late_l",c=>c.lateLoss],["f_hat",c=>c.hat&&c.res!=="l"],["f_desf",c=>c.unavN>=3&&c.res!=="w"]];
 const _pick=cvPickQ;cvPickQ=function(c,s,used,C){
  if(s>=2){for(const [id,f] of MUST){const q=Q(id);if(q&&!used.includes(id)&&f(c)&&q.w&&q.w(c)>0&&!FAM.some(F=>F.includes(id)&&F.some(x=>x!==id&&used.includes(x))))return q}}
  const blocked=new Set();FAM.forEach(F=>{if(F.some(x=>used.includes(x)))F.forEach(x=>blocked.add(x))});
  return _pick(c,s,used.concat([...blocked]),C)};
 /* número de perguntas pelo peso do jogo */
 const target=c=>{let n=1;if(c.big||c.d<=-3||c.d>=3||c.comeback||c.volta||c.ko1)n++;if(c.ult||c.fire||c.z4||c.red||c.pol)n++;return Math.min(3,n)}; /* Marcel 16/dez: no máximo 3 perguntas */

 /* ---------- 6 e 11 e 12: efeitos ---------- */
 const _fair=cvFair;cvFair=function(S,M,a,pp,c){if(c&&c.d<=-3)return true;if(c&&c.res==="l"&&c.d<=-2&&a!=="jog")return true;return _fair.apply(this,arguments)};
 const realCr=(raw,cred)=>raw>0?(cred>=92?0:cred>=82?Math.max(0,Math.round(raw/3)):cred>=68?Math.max(1,Math.round(raw/2)):raw):(cred>=80?Math.round(raw*1.5):raw);
 const _eff=cvEff;cvEff=function(S,M,Qx,k,dry){const o=prCred(S),before=o.cred;const r0=_eff.call(this,S,M,Qx,k,true);const r=dry?r0:_eff.call(this,S,M,Qx,k,false);try{
   const A=cvAns(Qx,k),c=cvCtxQ(S,M,Qx);let raw=r0.cr||0;r.chips=r0.chips;
   if(A&&A.m==="humor"&&c.res==="l"&&(c.d<=-2||c.hot>=3||c.ult||c.z4)){raw-=2;r.chips=r.chips.filter(x=>!/Clima leve/.test(x)).concat(["Piada fora de hora: torcida −"]);r.out=["a piada caiu mal depois de uma derrota dessas"];if(!dry&&S.car){const mc=carClub(S.car);if(mc)mc.fans=clamp((mc.fans||1)*0.995,.5,2.5)}}
   const real=realCr(raw,before);
   r.chips=r.chips.map(x=>x.replace(/Credibilidade ([+−])\d+/,()=>real===0?"Credibilidade já alta: não sobe":"Credibilidade "+(real>0?"+":"−")+Math.abs(real)));
   if(!dry){o.cred=clamp(before+real,0,100)}r.cr=real}catch(e){}return r};

 /* ---------- 10. sem repetir abertura de resposta na mesma coletiva ---------- */
 const head=s=>String(s).toLowerCase().split(/[ ,.]+/).slice(0,3).join(" ");
 function dedupe(S,M,C,nx){if(!nx||nx.rep)return;const said=new Set(C.log.map(x=>head(x.a)));nx.A.forEach(a=>{const A=(cvQ(nx.id)||{}).A;const ans=A&&A[a.i];if(!ans)return;
   for(let t=0;t<ans.x.length;t++){const txt=cvF(ans.x[a.xi]||ans.x[0],cvCtxQ(S,M,nx));if(!said.has(head(txt)))return;a.xi=(a.xi+1)%ans.x.length}})}
 const CONF=["e os números confirmam: ","os números dão razão: ","o scout confirma: "];

 /* ---------- cvAnswer com tudo acima ---------- */
 cvAnswer=function(S,M,k){const C=M.cv;if(!C||C.done)return;const Qx=C.qs[C.i];if(!Qx||!Qx.A[k])return;
  const A=cvAns(Qx,k),txt=cvAText(S,M,Qx,k),qt=cvQText(S,M,Qx),e=cvEff(S,M,Qx,k,false),o=prCred(S);
  const q=cvQ(Qx.id);if(q&&q.k&&S.car&&S.car.prm){const m=S.car.prm;if(q.k==="cob_prox")delete m.proxDue;if(q.k==="fica"){delete m.ficaGone;delete m.fica}if(q.k==="cob")delete m.tit}
  const nConf=C.log.filter(x=>/confirmam|dão razão|scout confirma/.test(x.r||"")).length;
  const outs=e.out.map(s=>s.replace(/^e os números confirmam: /,CONF[nConf%CONF.length]));
  const al=A.a||(CVMV[A.m]||[])[2]||"grupo",pq=cvCtxQ(S,M,Qx).pp;
  C.log.push({j:Qx.j,q:qt,a:txt,m:A.m,al,pn:pq?cvSh(pq):"",hl:A.hl||null,lie:!!e.lie,qid:Qx.id,
   r:(outs.join(", ")||"").replace(/^./,x=>x.toUpperCase())+(outs.length?".":"")+(e.cr?(o.cred>=100&&e.cr>0?" Credibilidade no máximo.":" Credibilidade "+(e.cr>0?"+":"−")+Math.abs(e.cr)+" (agora "+Math.round(o.cred)+")."):"")});
  if(S.car)S.car.prN=0;
  const c=cvCtxQ(S,M,Qx),used=C.qs.map(x=>x.id),n=C.qs.length,T=target(c);
  let nx=null;
  if(e.lie&&Qx.id!=="rep"&&!C.qs.some(x=>x.id==="rep"))nx=cvRep(S,e.lie);
  else if(A.nx&&cvQ(A.nx)&&n<T+1){nx=cvMk(S,c,cvQ(A.nx),{pp:c.pp})}
  else if(n<T){const s=n>=T-1?3:2;let qq=cvPickQ(c,s,used,C)||cvPickQ(c,s===2?3:2,used,C);if(qq)nx=cvMk(S,c,qq)}
  if(!nx){C.done=true;C.hl=cvHead(S,M,C);cvRemember(S,C);return}
  dedupe(S,M,C,nx);C.qs.push(nx);C.i=C.qs.length-1};

 /* ---------- 14. manchete por impacto ---------- */
 const IMP={q_class:6,f_cargo:10,f_vaia:8,f_red:7,f_pol:5,f_bigl:7,o_cl_l:6,o_cl_w:6,q_z4:6,f_meta:5,q_press:6,f_sub:5,f_worst:5,q_prot:5,q_cob:5,f_young:4,f_hat:4,q_ref:4};
 const MW={provocar:5,prometer:5,cobrar:4,contestar:3,assumir:4,torcida:3,cargo:3,recuar:3,proteger:3,manter:2,euforia:2,respeito:2,valorizar:2,confianca:2,desviar:1,explicar:1,humor:2};
 const quote=s=>{const f=String(s).split(/(?<=[.!?])\s/)[0].replace(/[.]$/,"");return f.length>=12&&f.length<=58?f:null};
 const HT={assumir:["Técnico {do_me} chama a responsabilidade","Técnico {do_me} assume a culpa"],proteger:["Técnico {do_me} blinda o elenco","Técnico {do_me} fecha com o grupo"],
  valorizar:["Técnico {do_me} exalta o grupo","Técnico {do_me} divide o mérito com os jogadores"],cobrar:["Técnico {do_me} cobra o elenco em público"],provocar:["Técnico {do_me} provoca {o_op}"],
  prometer:["Técnico {do_me} faz promessa, e a torcida vai cobrar"],desviar:["Técnico {do_me} foge das perguntas"],euforia:["Técnico {do_me} pede pés no chão","Técnico {do_me} segura a euforia"],
  respeito:["Técnico {do_me} elogia {o_op}"],explicar:["Técnico {do_me} explica as escolhas"],contestar:["Técnico {do_me} defende o time","Técnico {do_me} rebate as críticas"],
  torcida:["Técnico {do_me} dá razão à torcida"],humor:["Coletiva leve e bem-humorada {no_me}"],cargo:["Técnico {do_me} diz que não vai fugir","Técnico {do_me} garante que segue no cargo"],
  recuar:["Técnico {do_me} recua depois de pergunta dura"],manter:["Técnico {do_me} mantém o discurso"],confianca:["Técnico {do_me} diz ter respaldo"]};
 const CTX={f_cargo:"Sob pressão, ",f_vaia:"Depois das vaias, ",f_bigl:"Depois da goleada, ",o_cl_l:"Depois da derrota no jogo grande, ",o_cl_w:"Depois do jogo grande, ",f_red:"Depois da expulsão, "};
 const _head=cvHead;cvHead=function(S,M,C){try{
   if(C.cut&&!C.log.length)return "Técnico deixa a sala de imprensa sem responder";
   if(C.log.some(x=>x.lie)&&!C.log.some(x=>x.m==="recuar"))return _head.apply(this,arguments);
   const c={S,M,F:{},op:M.opp&&M.opp.name||"",nx:"",me:cvMe(S),pl:"",mn:"",nw:"",ws:"",chU:"",chT:"",xg:""};
   if(C.log.filter(x=>x.m==="desviar").length>=2)return cvF(HT.desviar[0],c);
   let b=null;C.log.forEach((x,i)=>{const w=(IMP[x.qid]||1)+(MW[x.m]||1)+(x.hl?1:0)+(x.al==="jog"&&x.pn?1:0);if(x.m!=="desviar"&&(!b||w>b.w))b={w,x}});if(!b)return cvF(HT.valorizar[0],c);
   const x=b.x,r=(M.gf+M.ga+C.log.length)%4;
   if(x.hl&&r!==3)return cvF(x.hl,c);
   const qt=quote(x.a);if(qt&&r<=1&&!/\{/.test(qt)&&["assumir","cobrar","torcida","cargo","prometer","provocar","contestar","manter"].includes(x.m))return "\""+qt+"\", diz técnico "+cvArt(c.me,"o time",1).do;
   if(x.al==="jog"&&x.pn){if(x.m==="cobrar")return cvF((M.gf>M.ga?"Mesmo na vitória, técnico {do_me} cobra ":"Técnico {do_me} cobra ")+x.pn+" em público",c);
    if(x.m==="proteger")return cvF("Técnico {do_me} banca "+x.pn,c);if(x.m==="valorizar")return cvF(x.pn+" ganha moral com o técnico {do_me}",c)}
   const L=HT[x.m]||HT.valorizar,base=L[r%L.length],pre=CTX[x.qid];
   if(pre&&!/^Coletiva/.test(base))return cvF(pre+base.charAt(0).toLowerCase()+base.slice(1),c);
   return cvF(base,c)}catch(e){return _head.apply(this,arguments)}};
})();
