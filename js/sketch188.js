/* sketch 188: coletiva, rodada 6 (revisão 7,9/10). Zona só na zona, chances empatadas decidem pelo xG e recuo neutro,
   perguntas e respostas casadas nas famílias novas, jogo grande com uma pergunta só e obrigatória, autor de gol não é
   cobrado por desempenho, "temporada acabou" só no fim, promessa de título conforme a tabela, banco e calendário. */
(function(){
 if(typeof CVQ==="undefined")return;
 const Q=id=>CVQ.find(q=>q.id===id);
 const wrapW=(id,f)=>{const q=Q(id);if(!q)return;const w0=q.w;q.w=c=>f(c,w0?w0(c):0)};
 const addX=(id,M)=>{const q=Q(id);if(!q)return;Object.keys(M).forEach(k=>{const a=q.A.find(x=>x.m===k);if(a)M[k].forEach(s=>{if(!a.x.includes(s))a.x.push(s)})})};
 const scored=(c,p)=>!!p&&(c.M.goals||[]).some(g=>g.us&&g.name===p.name);
 /* contexto: empate de chances decide pelo xG; banco e calendário */
 const _ctx=cvCtx;cvCtx=function(S,M){const c=_ctx.apply(this,arguments);try{const F=c.F;
   if(F.bigU===F.bigT&&F.xgf>=F.xga-0.3){c.more=true;c.tieOk=true}
   const sq=squad(S),on=new Set(S.slots.filter(z=>z.p).map(z=>z.p.id));
   const best=sq.filter(p=>!on.has(p.id)&&!(p.unav>0)&&p.pos[0]!=="GOL").sort((a,b)=>(b.ovr||0)-(a.ovr||0))[0];
   const xi=S.slots.filter(z=>z.p).map(z=>z.p.ovr||0).sort((a,b)=>a-b);
   if(best&&xi.length>=3&&(best.ovr||0)>=xi[xi.length-3])c.benched=best;
   const T=S.season;if(T&&T.cal){const e=T.cal[(T.step||0)+1];c.midweek=!!(e&&e.type&&e.type!=="liga")}
   c.total=Math.max(10,(c.n-1)*2);
   const lastG=(M.goals||[]).filter(g=>!g.us).sort((a,b)=>b.min-a.min)[0];c.lateMin=lastG?lastG.min:0}catch(e){}return c};
 /* recuo: neutro quando as chances empataram */
 const _f=cvF;cvF=function(s,c){s=String(s);if(c&&c.F&&/\{rec\}/.test(s)&&c.F.bigU===c.F.bigT)s=s.replace(/\{rec\}/g,["Foi mais equilibrado do que eu falei. Reconheço.","Justo. O jogo foi mais parelho do que eu disse."][(c.gf+c.ga)%2]);
  if(c&&c.F&&/\{chTx\}/.test(s))s=s.replace(/\{chTx\}/g,c.F.bigT===0?"não {v:criou|criaram} nenhuma chance clara":"{v:criou|criaram} {chT}");return _f(s,c)};
 const fpc=Q("f_piece");if(fpc)fpc.A.forEach(a=>{if(a.chk)a.why=c=>"{O_op} {chTx} e {v:fez|fizeram} "+c.ga+(c.ga===1?" gol":" gols")});
 /* 1. zona só na zona */
 wrapW("f_bigw_z",(c,w)=>c.z4||c.pos>c.n-6?w:0);
 const bz=Q("f_bigw_z");if(bz)bz.A.forEach(a=>{a.x=a.x.map(s=>s.replace("Depois disso é zona de rebaixamento de novo.","Depois disso a tabela volta a cobrar.").replace("A gente ainda está na zona de perigo","A gente ainda está na parte de baixo").replace("Goleada não tira ninguém do buraco","Goleada não resolve a tabela"))});
 /* 3. perguntas casadas com as respostas */
 const fl=Q("f_late_l");if(fl)fl.q=["O gol deles saiu aos {mn}. Faltou concentração no fim?","Levar gol aos {mn} minutos: faltou concentração?"];
 const qc=Q("q_class");if(qc)qc.q=["Vitória em jogo grande. Isso vale mais que três pontos?","Uma vitória dessas vale mais que os três pontos?"];
 const cl=Q("o_cl_l");if(cl)cl.q=cl.q.map(s=>/O que faltou\?/.test(s)?"Derrota no jogo grande. Como você recebe?":s);
 /* 4. jogo grande: uma pergunta e obrigatória */
 const FBIG=["o_cl_w","o_cl_l","o_cl_d","q_class"];
 const _pick=cvPickQ;cvPickQ=function(c,s,used,C){if(c.big&&s>=2&&!FBIG.some(x=>used.includes(x))){const q=c.res==="w"?Q("q_class"):Q("q_big_nw");if(q&&q.w(c)>0)return q}return _pick.apply(this,arguments)};
 if(!Q("q_big_nw"))CVQ.push({id:"q_big_nw",s:3,j:"r",w:c=>c.big&&c.res!=="w"?6:0,
  q:["Era o jogo mais importante do ano. O que fica dele?","Num jogo desse tamanho, o time esteve à altura?"],
  A:[{m:"assumir",x:["Fica a dor e a responsabilidade, que é minha.","Não estivemos à altura, e a conta começa por mim."]},
   {m:"valorizar",x:["Esteve. Faltou o resultado, não faltou time.","O grupo competiu de igual pra igual. Isso fica."]},
   {m:"torcida",x:["Fica a frustração do torcedor, que eu entendo.","O torcedor merecia outro final."]}]});
 /* 5. quem marcou não é cobrado por desempenho na troca */
 const fs=Q("f_sub");if(fs)fs.A.forEach(a=>{if(a.m==="cobrar")a.w=c=>scored(c,c.subOut)?0:1});
 if(fs&&!fs.A.some(a=>a.m==="explicar"&&a.sc)){fs.A.push({m:"explicar",sc:1,w:c=>scored(c,c.subOut)?1:0,x:["Já tinha feito o dele. Precisava de outra característica pro resto do jogo.","Fez o gol e cumpriu. Mexi pela parte física."]})}
 const _fair=cvFair;cvFair=function(S,M,a,pp,c){if(a==="jog"&&pp&&c&&scored(c,pp))return false;return _fair.apply(this,arguments)};
 /* 6. temporada acabou só no fim */
 wrapW("q_acabou",(c,w)=>c.gp>=Math.round(c.total*0.7)?w:0);
 /* 7. promessa de título conforme a tabela */
 wrapW("f_tit",(c,w)=>c.pos<=6?w:0);
 if(!Q("f_tit2"))CVQ.push({id:"f_tit2",s:2,j:"r",k:"cob",w:c=>c.prm&&c.prm.tit&&c.pos>6&&c.res!=="w"?14:0,
  q:["Você falou em título. Em {pos}º, isso ainda faz sentido?","O título que você prometeu ainda é possível na {pos}ª posição?"],
  A:[{m:"recuar",x:["Fui otimista demais. Hoje a meta é outra, e eu assumo isso.","Falei cedo. O momento pede pé no chão."],fx:{cr:2}},
   {m:"manter",x:["Mantenho. Tem muito campeonato pela frente.","Enquanto der matematicamente, eu acredito."],fx:{cr:-2}},
   {m:"desviar",x:["Agora é pensar no próximo jogo.","Título a gente discute no fim."]}]});
 /* banco e calendário (temas do estudo) */
 [{id:"f_banco",s:2,j:"b",w:c=>c.benched&&c.res!=="w"?3:0,p:c=>c.benched,
   q:["Por que o {pn} começou no banco?","A torcida estranhou o {pn} no banco. O que aconteceu?"],
   A:[{m:"explicar",x:["Escolha pro tipo de jogo. Ele vai ter os minutos dele.","O plano pedia outra característica. Não é nada com ele."]},
    {m:"proteger",a:"jog",x:["Poupei. Ele vinha de sequência pesada.","Estava com uma carga alta. Preferi preservar."]},
    {m:"cobrar",a:"jog",x:["Quem está melhor no treino joga. Ele sabe o que precisa fazer.","Ele precisa me dar mais na semana. A porta está aberta."]}]},
  {id:"q_rod",s:3,j:"g",w:c=>c.midweek?5:0,
   q:["Tem copa no meio da semana. Vai poupar titulares?","Com jogo de copa daqui a pouco, como fica o rodízio?"],
   A:[{m:"explicar",x:["Vamos ver quem recupera. A decisão sai no último treino.","Rodízio sempre, mas sem perder a força. Ninguém vai pra copa pra perder."]},
    {m:"prometer",x:["Vamos com o que temos de melhor. Copa se respeita.","Força máxima. A gente quer avançar."]},
    {m:"proteger",x:["Vou cuidar de quem está no limite. Lesão agora custa caro.","Tem jogador no vermelho. Esse eu preservo."]}]}].forEach(q=>{if(!Q(q.id))CVQ.push(q)});
 /* variedade */
 addX("q_vaga",{prometer:["Vamos brigar até o fim. O grupo merece.","Dá, e a gente vai buscar."],euforia:["Tabela agora não. Próximo jogo.","Vaga se discute no fim. Agora é somar."],valorizar:["Os jogadores colocaram a gente aí. Mérito deles.","Se estamos nessa posição, é pelo trabalho do grupo.","Eles merecem sonhar. Trabalharam pra isso."]});
 addX("q_class",{valorizar:["Vale confiança, e confiança ganha campeonato.","Vale ver o jogador acreditando ainda mais."],euforia:["Vale três pontos. O resto é festa do torcedor.","Pra mim vale o mesmo. Pra torcida, vale muito mais."],provocar:["Vale a semana de alegria pro nosso torcedor."]});
 addX("o_cl_w",{valorizar:["É do torcedor. Ele vive esse jogo de outro jeito.","Essa é pra quem sofreu na arquibancada."],euforia:["Três pontos. Grandes, mas três pontos.","Comemora hoje. Amanhã é outro jogo."]});
 addX("f_desf",{explicar:["Mexeu no time todo. Mas não vou me apoiar nisso.","Faz diferença, claro. Mas o time tinha como fazer mais."]});
})();
