/* sketch 204 (Lote 3): Diretoria v2. Decisões do Marcel em 16/dez.
   - Presidente com nome, perfil (Ambicioso, Pão-duro, Paciente, Vaidoso, Formador, Torcedor) e eleição a cada 3 anos.
   - 3 ou 4 objetivos por temporada, conforme o perfil; promessas suas viram objetivo com prazo.
   - Barra de confiança (0 a 100) com leitura justa: compara o resultado com o esperado pela força dos times e pelo
     mando; derrota jogando melhor (chances) pesa menos; empate conta; jogo grande e copa pesam mais.
   - Só 3 reuniões por temporada: pré-temporada (metas e verba), meio do ano (balanço; antecipada se a confiança
     despencar) e fechamento (boletim e renovação do seu salário).
   - Negociação calculada: cada pedido tem custo pro clube e valor pro perfil; seu poder de barganha vem da confiança,
     das promessas cumpridas e quebradas, da torcida e da reputação. Resposta: sim, sim com um preço (a moeda que
     mais vale pro perfil), não agora ou não. Uma contraproposta sua por pedido; insistir além do limite custa confiança.
   - Memória: promessa cumprida e quebrada ficam no histórico e mudam as reuniões seguintes; promessa quebrada pesa mais.
   - Clima: com confiança alta você leva 2 pedidos por reunião; baixa, 1, e ele abre cobrando.
   - Salário do técnico: proposta no fechamento (valor, duração, bônus por meta), com pedido de aumento por argumento,
     bônus no lugar de fixo ou testar o mercado. O que você recebe soma no seu patrimônio de técnico.
   Lógica em M204 (sem tela) pra poder ser testada em 200 temporadas. */
var M204={};
(function(){
 /* 338 (29/dez): dono de clube não tem presidente, reunião, veto nem confiança da diretoria (decisão do Marcel em 17/nov). */
 const temBd=c=>!!c&&!c.ol&&!c.ch&&!(typeof isOwner==="function"&&isOwner(c));
 if(typeof carSeason!=="function")return;
 const PF={amb:"Ambicioso",pao:"Pão-duro",pac:"Paciente",vai:"Vaidoso",for:"Formador",tor:"Torcedor"},PFK=Object.keys(PF);
 const PFD={amb:"quer título e vaga",pao:"olha caixa e folha",pac:"pensa no projeto de longo prazo",vai:"gosta de jogo grande, manchete e estrela",for:"quer garoto da base jogando e sendo vendido",tor:"vive o humor da arquibancada"};
 /* valor de cada pedido pra cada perfil */
 const VAL={amb:{verba:0.6,meta:-0.8,estr:0.2,prazo:-0.4},pao:{verba:-0.7,meta:0.2,estr:-0.4,prazo:0.3},pac:{verba:-0.3,meta:0.2,estr:0.1,prazo:0.5},
  vai:{verba:0.3,meta:-0.4,estr:0.6,prazo:-0.2},for:{verba:-0.2,meta:0,estr:0.3,prazo:0.25},tor:{verba:0.3,meta:-0.3,estr:0.2,prazo:0}};
 const REQN={verba:"Pedir verba pra janela",meta:"Pedir uma meta mais baixa",estr:"Pedir investimento na estrutura",prazo:"Pedir paciência (mais prazo)"};
 const hsh=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h};
 const presName=(car,k)=>{try{return typeof rvName==="function"?rvName({n:car.me,pl:(carClub(car)||{}).pl},"pres",k||0):"o presidente"}catch(e){return "o presidente"}};
 function bd(car){if(!car.bd){const y=car.year||1,pf=PFK[hsh(car.me+y)%6];
   car.bd={pres:{n:presName(car,0),pf,y0:y,ele:y+3,k:0},conf:60,goals:[],hist:[],mt:{},sal:{k:1,yrs:2,bon:0},msg:{}}}
  if(car.bd.sal&&car.bd.sal.k==null)car.bd.sal={k:1,yrs:car.bd.sal.yrs||2,bon:car.bd.sal.bon||0}
  return car.bd}
 /* salário do técnico: o jogo já paga salOf (sketch 38) toda rodada no seu bolso; o contrato da diretoria é um multiplicador sobre ele */
 function salBase(car){try{return salOf(car)}catch(e){return 1}}
 const salNow=car=>salBase(car)*((bd(car).sal||{}).k||1);M204.salNow=salNow;
 M204.bd=bd;M204.temBd=temBd;M204.PF=PF;
 const mood=c=>c>=70?["satisfeito","😊"]:c>=45?["atento","🙂"]:c>=25?["desconfiado","😐"]:["irritado","😠"];
 M204.mood=mood;
 /* ---------- poder de barganha e decisão ---------- */
 function power(car,B,prom){const y=car.year||1,H=B.hist.filter(h=>y-h.y<=2),kept=H.filter(h=>h.ok).length,brk=H.filter(h=>!h.ok).length;
  const fans=((carClub(car)||{}).fans||1),gv=(B.gv||[]).filter(g=>y-g<=1).length;return -0.45*gv+clamp((B.conf-50)/40,-1.2,1.2)+0.35*Math.min(kept,3)-0.8*brk+clamp((fans-1)*0.5,-0.3,0.3)+Math.min(car.rep||0,10)*0.02+(prom?(brk?-0.3:0.5):0)}
 function amount(car,k){const cota=car.cota||1;if(k==="verba")return cota*0.35;if(k==="estr"){try{const c=stCost(car,bestSt(car));return c==null?null:c}catch(e){return cota*0.4}}return 0}
 function bestSt(car){const pf=bd(car).pres.pf;return pf==="for"?"base":pf==="vai"?"est":pf==="tor"?"soc":"ct"}
 function cost(car,B,k){const cash=Math.max(0,car.cash||0)+(car.cota||1)*0.5;if(k==="verba")return amount(car,k)/cash*1.3;if(k==="estr"){const a=amount(car,k);return a==null?9:a/cash*1.2}
  if(k==="meta")return 0.55;if(k==="prazo")return 0.3+(B.conf<30?0.6:0);return 0}
 function decide(car,k,prom,irk){const B=bd(car),pf=B.pres.pf,y=car.year||1,later=B.later&&B.later.k===k&&B.later.y===y&&B.conf-B.later.c0>=10?0.5:0;
  if(k==="verba"&&B.nov===y)return {s:-9,ans:"nao",nov:1};
  const s=power(car,B,prom)+1.6*VAL[pf][k]-cost(car,B,k)-(irk||0)+later;
  return {s,later:!!later,ans:s>=1.1?"sim":s>=0.05?"preco":s>=-0.7?"naoagora":"nao"}}
 M204.decide=decide;M204.power=power;M204.VAL=VAL;
 /* preço que o perfil cobra */
 function price(car,k){const pf=bd(car).pres.pf,lg=car.goal||8;
  if(k==="verba"||k==="estr"){if(pf==="pao")return {t:"sell",txt:"só se você vender um jogador até o fim da janela"};
   if(pf==="amb")return {t:"meta",txt:"mas a meta sobe 2 posições (passa a ser "+Math.max(1,lg-2)+"º)"};
   if(pf==="for")return {t:"base",txt:"se os garotos (até 21 anos) somarem 10 jogos até o fim do ano"};
   if(pf==="pac")return {t:"prazo",txt:"não tenho esse dinheiro, mas te dou paciência até o fim do ano"};
   if(pf==="vai")return {t:"big",txt:"se você ganhar o próximo jogo grande"};return {t:"home",txt:"se o time ganhar os 2 próximos jogos em casa"}}
  if(k==="meta"){if(pf==="pao")return {t:"nov",txt:"a meta desce, mas sem verba nova este ano"};
   if(pf==="amb")return {t:"copa",txt:"só se você chegar às quartas da Copa Nacional"};
   if(pf==="vai")return {t:"big",txt:"se você ganhar o próximo jogo grande"};
   if(pf==="for")return {t:"base",txt:"desce, e os garotos (até 21 anos) somam 10 jogos até o fim do ano"};
   if(pf==="tor")return {t:"home",txt:"se o time ganhar os 2 próximos jogos em casa"};return {t:"meta1",txt:"desce só 1 posição, não 2"}}
  if(k==="prazo"){if(pf==="amb")return {t:"meta+1",txt:"você ganha prazo, mas a meta sobe 1 posição"};
   if(pf==="pao")return {t:"semref",txt:"você ganha prazo, mas sem reforço até o fim da janela"};
   if(pf==="vai")return {t:"big",txt:"se você ganhar o próximo jogo grande"};
   if(pf==="for")return {t:"base",txt:"se os garotos (até 21 anos) somarem 10 jogos até o fim do ano"};
   if(pf==="tor")return {t:"home",txt:"se o time ganhar os 2 próximos jogos em casa"};return {t:"semref",txt:"você ganha prazo, mas sem reforço até o fim da janela"}}
  return {t:"nada",txt:""}}
 /* ---------- objetivos ---------- */
 function mkGoals(S){const car=S.car,B=bd(car),pf=B.pres.pf,y=car.year,G=[];
  G.push({id:"liga",k:"liga",txt:"Terminar a liga em "+(car.goal||8)+"º ou melhor",v:car.goal||8,w:2});
  if(pf==="amb")G.push({id:"copa",k:"copa",txt:"Chegar às quartas da Copa Nacional",v:3,w:1});
  else if(pf!=="pac")G.push({id:"copa",k:"copa",txt:"Chegar às oitavas da Copa Nacional",v:2,w:1});
  if(pf==="pao"){const c0=car.cash0!=null?car.cash0:(car.cash||0);G.push({id:"cx",k:"cx",txt:"Terminar o ano com pelo menos "+money(c0*0.9)+" em caixa (90% dos "+money(c0)+" do começo)",w:1})}
  if(pf==="for")G.push({id:"base",k:"base",txt:"Garotos de até 21 anos somarem 20 jogos",v:20,w:1});
  if(pf==="vai")G.push({id:"big",k:"big",txt:"Vencer 2 jogos grandes",v:2,w:1});
  if(pf==="tor")G.push({id:"tor",k:"tor",txt:"Torcida terminar o ano maior do que começou",w:1});
  if(pf==="pac")G.push({id:"pac",k:"base",txt:"Dar 10 jogos aos garotos de até 21 anos",v:10,w:1});
  G.push({id:"folha",k:"folha",txt:"Folha de salários até "+money(payroll(S)*1.15)+" por ano",v:payroll(S)*1.15,w:1});
  G.forEach(g=>{g.y=y;g.done=0});return G}
 function prog(S,g){const car=S.car,T=S.season,B=bd(car);
  if(g.k==="liga"){const pos=standing(T).findIndex(r=>r.me)+1;return {now:pos+"º",ok:pos<=g.v}}
  if(g.k==="copa"){const st=(T.cal||[]).filter(e=>e.type==="nac"&&e.my).reduce((a,e)=>Math.max(a,e.stage),-1),alive=T.ko&&T.ko.nac&&T.ko.nac.alive;const reach=alive?st+1:st;return {now:reach>=0?KN.nac[1][Math.min(reach,5)]:"ainda não jogou",ok:reach>=g.v}}
  if(g.k==="cx")return {now:money(car.cash||0)+" de "+money((car.cash0||0)*0.9)+" necessários",ok:(car.cash||0)>=(car.cash0||0)*0.9};
  if(g.k==="base"){const n=squad(S).filter(p=>(p.age||25)<=21).reduce((a,p)=>a+Math.max(0,(p.gp||0)-(p.gp0||0)),0);return {now:n+" jogos",ok:n>=g.v}}
  if(g.k==="big"){const n=B.bigW&&B.bigW.y===car.year?B.bigW.n:0;return {now:n+" vitória"+(n===1?"":"s"),ok:n>=g.v}}
  if(g.k==="tor"){const f=(carClub(car)||{}).fans||1;return {now:Math.round(f*100)+"%",ok:f>=(B.fans0||f)}}
  if(g.k==="folha"){const p=payroll(S);return {now:money(p),ok:p<=g.v}}
  if(g.k==="sell")return {now:(B.sold||0)>(g.s0||0)?"vendeu":"ainda não",ok:(B.sold||0)>(g.s0||0)};
  if(g.k==="home"){return {now:(g.n||0)+" de 2",ok:(g.n||0)>=2}}
  if(g.k==="next")return {now:g.res==null?"falta jogar":g.res?"venceu":"não venceu",ok:!!g.res};
  return {now:"",ok:false}}
 M204.prog=prog;M204.mkGoals=mkGoals;
 /* ---------- confiança: leitura justa jogo a jogo ---------- */
 const avgXI=T=>{try{const L=(T.slots||[]).filter(z=>z.p).map(z=>ovrAt(z.p,z.pos));return L.length?L.reduce((a,b)=>a+b,0)/L.length:70}catch(e){return 70}};
 function confDelta(S,M){const car=S.car,B=bd(car),d=avgXI(S)-avgXI(M.opp||{}),h=M.home===true?0.35:M.home===false?-0.35:0,p=1/(1+Math.exp(-(d/5+h))),E=0.25+2.5*p;
  const pts=M.gf>M.ga?3:M.gf===M.ga?1:0;let x=(pts-E)*3;
  if(pts===0&&(M.xgf||0)>(M.xga||0))x*=0.4; /* perdeu jogando melhor */
  if(pts===3&&(M.xga||0)>(M.xgf||0)+0.8)x*=0.7; /* ganhou sendo dominado */
  if(typeof isBigM==="function"&&isBigM(M))x*=1.5;if(!M.league&&M.win===false)x-=d>3?4:2;if(!M.league&&M.win===true)x+=1.5;
  return clamp(x,-9,7)}
 M204.confDelta=confDelta;
 function setConf(S,v,why){const car=S.car,B=bd(car),c0=B.conf;if(v>90&&v>c0)v=Math.max(c0,90)+(v-Math.max(c0,90))*0.25;B.conf=clamp(Math.round(v),0,100);
  /* recado do presidente ao cruzar faixas */
  const band=c=>c>=70?3:c>=45?2:c>=25?1:0;if(band(B.conf)!==band(c0)){const P=B.pres.n,t=band(B.conf)>band(c0)?["","O presidente "+P+" ligou: \"agora sim, estou enxergando o time que eu queria\".","O presidente "+P+": \"gostei da reação. Continue assim\".","O presidente "+P+" elogiou o trabalho em público."][band(B.conf)]:["O presidente "+P+" perdeu a paciência: \"desse jeito, não dá\".","O presidente "+P+" está desconfiado: \"preciso ver resultado\".","O presidente "+P+" cobrou em particular: \"o time caiu de produção\".",""][band(B.conf)];
   if(t){car.note=(car.note||"")+" "+t;try{bibNews(car,t)}catch(e){}}}
  return B.conf}
 M204.setConf=setConf;
 /* ---------- reuniões ---------- */
 function openMt(S,k,early){const car=S.car,B=bd(car),y=car.year,mt=B.mt[y]=B.mt[y]||{};if(mt[k])return;mt[k]="open";
  B.cur={k,y,left:B.conf>=60?2:1,log:[],early:!!early,pend:null,used:{},at:car.played||0};
  if(k==="pre"){B.verba=Math.max(0,(car.cash||0)*0.6);B.cash0=car.cash||0;B.teto=payroll(S)*1.15;B.vy=y;B.spent=0;B.over=0;B.overT=0}
  if(k==="mid"){try{const G=B.goals.filter(g=>g.y===y),ok=G.filter(g=>prog(S,g).ok).length,pos=standing(S.season).findIndex(r=>r.me)+1;B.cur.log.push("Balanço da metade do ano: "+ok+" de "+G.length+" metas no caminho, "+pos+"º na liga, caixa de "+money(car.cash||0)+".");if(B.later&&B.later.y===y)B.cur.log.push("\"Você me pediu "+REQN[B.later.k].replace(/^Pedir /,"")+" na pré-temporada. "+(B.conf-B.later.c0>=10?"Desde então você mostrou resultado.":"Ainda não vi o resultado que eu esperava.")+"\"")}catch(e){}}
  const P=B.pres.n,br=B.hist.filter(h=>y-h.y<=2&&!h.ok).length,kp=B.hist.filter(h=>y-h.y<=2&&h.ok).length;
  if(B.conf<45)B.cur.log.push("Ele abre cobrando: \""+(B.conf<25?"Eu não vou esconder: a sua situação aqui está difícil.":"Eu esperava mais.")+"\"");
  if(br)B.cur.log.push("\"Da última vez você prometeu e não entregou. Não esqueci.\"");else if(kp)B.cur.log.push("\"Da última vez você prometeu e entregou. Isso conta.\"")}
 M204.openMt=openMt;
 function ask(S,k,prom){const car=S.car,B=bd(car),C=B.cur;if(!C||C.left<=0)return "Sem mais pedidos nesta reunião.";if(C.used[k])return "Você já fez esse pedido nesta reunião.";
  if(k==="estr"&&amount(car,k)==null)return "A estrutura já está no máximo.";
  C.used[k]=1;C.left--;const r=decide(car,k,prom,C.irk||0),P=B.pres.n,nm=REQN[k].replace(/^Pedir /,"");
  if(r.nov)return log(C,"Você pediu "+nm+". "+P+": \"Combinamos: nada de verba nova este ano.\"");
  const lt=r.later?" Ele lembrou: \"Você mostrou resultado desde a última vez.\"":"";
  if(r.ans==="sim"){if(prom)addProm(S);give(S,k);return log(C,"Você pediu "+nm+(prom?", prometendo uma posição melhor":"")+"."+lt+" "+P+": \""+say(B,"sim",k)+"\""+grantTxt(car,k))}
  if(r.ans==="preco"){const pr=price(car,k);C.pend={k,pr,prom,s:r.s};return log(C,"Você pediu "+nm+(prom?", prometendo uma posição melhor":"")+"."+lt+" "+P+": \"Posso, "+pr.txt+".\"")}
  if(r.ans==="naoagora"){B.later={k,y:car.year,c0:B.conf};return log(C,"Você pediu "+nm+(prom?" (a promessa não foi aceita)":"")+". "+P+": \""+(C.k==="pre"?say(B,"naoagora",k):say(B,"naoagora",k).replace(/ No meio do ano[^.]*\.| Talvez no meio do ano\.| Vamos ver no meio do ano\./,""))+"\"")}
  C.irk=(C.irk||0)+0.3;setConf(S,B.conf-2);return log(C,"Você pediu "+nm+(prom?" (a promessa não foi aceita)":"")+". "+P+": \""+say(B,"nao",k)+"\""+(B.conf<40?" E deixou claro que a cobrança agora é por resultado.":"")+" (confiança −2)")}
 const y0=car=>car.year||1;
 function addProm(S){const car=S.car,B=bd(car),v=Math.max(1,(car.goal||8)-2);B.goals.push({id:"prom"+(car.played||0),k:"liga",txt:"Promessa: terminar em "+v+"º ou melhor",v,w:2,prom:1,y:car.year,done:0})}
 function log(C,t){C.log.push(t);return t}
 /* falas do presidente por perfil, resposta e tipo de pedido (din = verba/estrutura) */
 const SAY={
  amb:{sim:{din:["Sim. Quero esse time brigando lá em cima.","Pode contar. Ambição se paga."],meta:["Tá bom, mas não se acostume."],prazo:["Dou. Mas o topo não espera."]},
   naoagora:{din:["Agora não. Primeiro me mostra que esse time briga lá em cima.","Ganha uns jogos e volta a falar comigo."],meta:["Baixar meta? Eu contratei você pra subir. Agora não."],prazo:["Prazo é luxo. Vamos ver no meio do ano."]},
   nao:{din:["Não. Dinheiro aqui vai pra quem entrega título."],meta:["Não. Meta baixa não combina com este clube."],prazo:["Não. Quem quer ganhar não pede tempo."]}},
  pao:{sim:{din:["Tá. Mas é a última vez este ano.","Libero, e quero ver cada centavo em campo."],meta:["Pode ser. Meta mais baixa é mais barata."],prazo:["Prazo não custa dinheiro. Dou."]},
   naoagora:{din:["O caixa não é infinito. Talvez no meio do ano.","Agora não. Me traz uma venda antes."],meta:["Agora não. Vamos ver como o time anda."],prazo:["Agora não. Vamos ver os números primeiro."]},
   nao:{din:["Não. O caixa não aguenta.","Não. Aqui a gente não gasta o que não tem."],meta:["Não. A meta é a que o orçamento pede."],prazo:["Não. Resultado é cobrado no prazo de sempre."]}},
  pac:{sim:{din:["Pode. Investir no projeto faz sentido."],meta:["Faz sentido. Sem pressa."],prazo:["Prazo eu dou. O projeto é de longo prazo."]},
   naoagora:{din:["Agora não. Primeiro quero ver a ideia funcionando."],meta:["Ainda é cedo pra mexer na meta."],prazo:["Prazo eu dou, mas preciso ver a ideia. No meio do ano a gente fala."]},
   nao:{din:["Não. Não é o momento de gastar."],meta:["Não. A meta é realista."],prazo:["Não. Paciência também tem limite."]}},
  vai:{sim:{din:["Sim! Quero um nome que encha o estádio.","Fechado. Esse clube merece aparecer."],meta:["Vá lá. Mas jogo grande tem que ganhar."],prazo:["Dou o prazo. E quero ganhar o clássico."]},
   naoagora:{din:["Agora não. Me ganha um jogo grande e a gente conversa."],meta:["Agora não. Preciso de uma vitória bonita antes."],prazo:["Ganha um clássico e me pede de novo."]},
   nao:{din:["Não. Primeiro o time precisa ganhar os jogos que aparecem na TV."],meta:["Não. Esse clube tem tamanho."],prazo:["Não. A imprensa já está em cima."]}},
  for:{sim:{din:["Pode. De preferência em quem ainda vai crescer."],meta:["Tá. A base também precisa de tempo."],prazo:["Dou. Formar leva tempo."]},
   naoagora:{din:["Agora não. Antes quero ver os garotos jogando."],meta:["Ainda não. Vamos ver a garotada primeiro."],prazo:["Me mostra a base jogando e a gente fala no meio do ano."]},
   nao:{din:["Não. Dinheiro aqui vai pra base, não pra contratação."],meta:["Não. O time tem gente boa da casa pra chegar lá."],prazo:["Não. Prazo tem limite, até pra quem forma."]}},
  tor:{sim:{din:["Sim. A torcida merece reforço.","Fechado. A arquibancada vai gostar."],meta:["Tá. Mas a torcida não pode sofrer."],prazo:["Dou o prazo. Só não me deixa a torcida virar."]},
   naoagora:{din:["Agora não. Ganha em casa que a torcida empurra e a gente conversa."],meta:["Agora não. A torcida ia achar que desistimos."],prazo:["Agora não. Primeiro reconquista a arquibancada."]},
   nao:{din:["Não. Com a torcida desse jeito, não."],meta:["Não. A torcida não aceita meta menor."],prazo:["Não. A torcida já está cobrando."]}}};
 const kindOf=k=>k==="verba"||k==="estr"?"din":k;
 function say(B,ans,k){try{const L=SAY[B.pres.pf][ans][kindOf(k)];return L[Math.floor(Math.random()*L.length)]}catch(e){return ans==="sim"?"Sim.":ans==="nao"?"Não.":"Agora não."}}
 function grantTxt(car,k){if(k==="verba")return " Entram "+money(amount(car,k))+" no caixa.";if(k==="estr")return " A obra começa já.";if(k==="meta")return " A meta passa a ser "+car.goal+"º.";if(k==="prazo")return " Você ganha folga de algumas rodadas.";return ""}
 function give(S,k,half){const car=S.car,B=bd(car);const f=half?0.5:1;(B.gv=B.gv||[]).push(car.year||1);B.gvAll=(B.gvAll||0)+(half?0.5:1);if(B.gv.length>8)B.gv=B.gv.slice(-8);
  if(k==="verba"){const v=amount(car,k)*f;car.cash=(car.cash||0)+v;B.got=(B.got||0)+v;if(B.verba!=null)B.verba+=v}
  if(k==="estr"){const s=bestSt(car);try{car.freeUp=(car.freeUp||0)+1;stUp(S,s)}catch(e){}}
  if(k==="meta")car.goal=Math.min(((S.season&&S.season.tab.length)||16),(car.goal||8)+(half?1:2));
  if(k==="prazo")car.hold=Math.max(car.hold||0,half?2:4);
  B.goals.forEach(g=>{if(g.id==="liga"&&g.y===car.year)g.v=car.goal})}
 function payPrice(S,pend){const car=S.car,B=bd(car),pr=pend.pr,y=car.year,pl=car.played||0;
  if(pr.t==="sell"){B.goals.push({id:"sell"+pl,k:"sell",s0:B.sold||0,txt:"Vender um jogador até o fim da janela",ate:"jan",w:1,y,done:0,rew:pend.k});return " Fica combinado."}
  if(pr.t==="meta"){car.goal=Math.max(1,(car.goal||8)-2);B.goals.forEach(g=>{if(g.id==="liga"&&g.y===y){g.v=car.goal;g.txt="Terminar a liga em "+car.goal+"º ou melhor"}});give(S,pend.k);return " Meta nova: "+car.goal+"º."+grantTxt(car,pend.k)}
  if(pr.t==="base"){B.goals.push({id:"base"+pl,k:"base",v:10,txt:"Garotos até 21 anos somarem 10 jogos",w:1,y,done:0,pz:1});give(S,pend.k);return grantTxt(car,pend.k)}
  if(pr.t==="prazo"){give(S,"prazo");return " Você ganha folga de algumas rodadas."}
  if(pr.t==="big"){B.goals.push({id:"next"+pl,k:"next",big:1,txt:"Ganhar o próximo jogo grande",w:1,y,done:0,rew:pend.k});return " Se vencer, o pedido sai."}
  if(pr.t==="home"){B.goals.push({id:"home"+pl,k:"home",n:0,txt:"Ganhar os 2 próximos jogos em casa",w:1,y,done:0,rew:pend.k,left:2});return " Se ganhar os dois, o pedido sai."}
  if(pr.t==="copa"){B.goals.push({id:"copa"+pl,k:"copa",v:3,txt:"Chegar às quartas da Copa Nacional",w:1,y,done:0,rew:pend.k,ate:"fim"});return " Se chegar às quartas, a meta desce."}
  if(pr.t==="meta+1"){car.goal=Math.max(1,(car.goal||8)-1);B.goals.forEach(g=>{if(g.id==="liga"&&g.y===y){g.v=car.goal;g.txt="Terminar a liga em "+car.goal+"º ou melhor"}});give(S,"prazo");return " Prazo combinado, e a meta passa a ser "+car.goal+"º."}
  if(pr.t==="nov"){give(S,"meta");B.nov=y;return " Meta nova: "+car.goal+"º, e nada de verba este ano."}
  if(pr.t==="meta1"){give(S,"meta",true);return " Meta nova: "+car.goal+"º."}
  if(pr.t==="semref"){give(S,"prazo");B.semref=y;return " Folga combinada, sem reforço na janela."}
  return ""}
 function answer(S,how){const car=S.car,B=bd(car),C=B.cur;if(!C||!C.pend)return "";const pd=C.pend,P=B.pres.n;C.pend=null;
  if(how==="ok"){if(pd.prom)addProm(S);return log(C,"Você aceitou o preço."+payPrice(S,pd))}
  if(how==="no")return log(C,"Você recusou. "+P+": \"Tudo bem, fica como está.\"");
  /* contraproposta: metade do pedido sem o preço */
  if(pd.s>=(HALF[B.pres.pf]||0.7)){give(S,pd.k,true);setConf(S,B.conf-2);return log(C,"Você propôs a metade sem condição. "+P+": \""+(B.pres.pf==="pao"?"Metade. E não me peça mais nada este ano.":"Fechado, metade. Mas fico de olho.")+"\" (confiança −2)"+(pd.k==="verba"?" Entram "+money(amount(car,"verba")*0.5)+".":""))}
  setConf(S,B.conf-3);return log(C,"Você propôs metade sem condição. "+P+": \"Não. E não gostei da insistência.\" (confiança −3)")}
 const HALF={pao:1.0,amb:0.8,vai:0.75,tor:0.7,for:0.65,pac:0.55};M204.HALF=HALF;
 function closeMt(S){const car=S.car,B=bd(car),C=B.cur;if(!C)return;B.mt[C.y]=B.mt[C.y]||{};B.mt[C.y][C.k]="done";B.lastLog=C.log.slice(-6);B.cur=null}
 M204.ask=ask;M204.answer=answer;M204.closeMt=closeMt;M204.price=price;
 /* ---------- avaliação de objetivo com prazo e promessa ---------- */
 function settle(S,g,ok,why){const car=S.car,B=bd(car);if(g.done)return;g.done=ok?1:-1;
  if(g.prom&&g.any){setConf(S,B.conf+(ok?3:-5))}else if(g.prom){B.hist.push({y:car.year,ok,t:g.txt});setConf(S,B.conf+(ok?6:-12))}
  if(ok&&g.rew){give(S,g.rew);car.note=(car.note||"")+" Objetivo cumprido ("+g.txt.toLowerCase()+"): o presidente liberou o que você pediu."}
  if(!ok&&g.rew)car.note=(car.note||"")+" Não deu ("+g.txt.toLowerCase()+"): o pedido não sai."
  if(!ok&&g.pz){setConf(S,B.conf-3);car.note=(car.note||"")+" O presidente "+B.pres.n+" cobrou: \"Combinamos que os garotos iam jogar, e não jogaram.\" (confiança −3)"}}
 M204.settle=settle;
 /* ---------- ganchos ---------- */
 const _cs=carSeason;carSeason=function(S){const r=_cs.apply(this,arguments);
  try{const car=S.car;if(car&&temBd(car)){const B=bd(car);B.goals=B.goals.filter(g=>g.y>=car.year-1&&g.done);B.goals=B.goals.concat(mkGoals(S));B.fans0=(carClub(car)||{}).fans||1;B.s0=B.sold||0;
    B.conf=clamp(Math.round(B.conf*0.6+60*0.4),0,100);openMt(S,"pre")}}catch(e){try{logE(e)}catch(x){}}return r};
 const _cr=carRec;carRec=function(S,M){const r=_cr.apply(this,arguments);
  try{const car=S.car;if(!car||!temBd(car)||!M)return r;const B=bd(car);
   if(B.cur&&B.cur.k==="pre"&&(car.played||0)>=1)closeMt(S);
   setConf(S,B.conf+confDelta(S,M));
   const win=M.gf>M.ga,big=(typeof isBigM==="function"&&isBigM(M))||(M.opp&&standing(S.season).slice(0,4).some(x=>x.name===M.opp.name));
   if(big&&(win||M.win===true)){B.bigW=B.bigW&&B.bigW.y===car.year?B.bigW:{y:car.year,n:0};B.bigW.n++}
   B.goals.filter(g=>!g.done&&g.y===car.year).forEach(g=>{
    if(g.k==="next"&&big){settle(S,g,win||M.win===true)}
    if(g.k==="copa"&&g.rew&&prog(S,g).ok)settle(S,g,true)
    if(g.k==="home"&&M.league&&M.home===true){g.left--;if(win)g.n=(g.n||0)+1;if(g.n>=2)settle(S,g,true);else if(g.left<=0)settle(S,g,false)}});
   /* ultimato e emergência pela confiança (o fluxo de demissão do sketch 130 continua dono da decisão) */
   if((car.played||0)>=12){if(B.conf<12)car.hot=Math.max(car.hot||0,typeof FIREHOT!=="undefined"?FIREHOT:5);else if(B.conf<22)car.hot=Math.max(car.hot||0,typeof ULTHOT!=="undefined"?ULTHOT:3)}
   /* reunião do meio: na 2ª janela, ou antes se a confiança despencar */
   const mt=B.mt[car.year]||{},k=M198&&M198.wkey?M198.wkey(S):null;
   if(!mt.mid&&((k&&k.endsWith(":b"))||(B.conf<25&&(car.played||0)>=6)))openMt(S,"mid",!(k&&k.endsWith(":b")));
   /* janela fechou: objetivos "até o fim da janela" */
   if(!(k&&k.endsWith(":b"))&&mt.mid==="done")B.goals.filter(g=>!g.done&&g.ate==="jan").forEach(g=>settle(S,g,prog(S,g).ok));
   if(mt.mid==="open"&&B.cur&&B.cur.k==="mid"&&((!(k&&(k.endsWith(":b")))&&!B.cur.early)||(B.cur.early&&(car.played||0)-B.cur.at>=2)))closeMt(S)
  }catch(e){try{logE(e)}catch(x){}}return r};
 /* salário do contrato: a diferença sobre o salário-base entra no bolso a cada rodada da liga */
 if(typeof carRound==="function"){const _rd=carRound;carRound=function(S,T){const r=_rd.apply(this,arguments);try{const car=S.car;if(car&&temBd(car)&&car.bd&&car.bd.sal&&car.bd.sal.k&&car.bd.sal.k!==1&&!isOwner(car)){const x=salOf(car)*(car.bd.sal.k-1)/(T.nr||30);car.wal=(car.wal||0)+x;const pf=car.pfin=car.pfin||{};pf.sal=(pf.sal||0)+x}}catch(e){}return r}}
 /* venda conta pro objetivo "vender um jogador" */
 const _ba=bidAns;bidAns=function(S,i,ok){const car=S.car,b=(car&&car.bids||[])[i];const r=_ba.apply(this,arguments);try{if(ok&&b&&car&&temBd(car)){const B=bd(car);B.sold=(B.sold||0)+1}}catch(e){}return r};
 /* ---------- fechamento: boletim, salário, eleição ---------- */
 function boletim(S){const car=S.car,B=bd(car),G=B.goals.filter(g=>g.y===car.year);G.forEach(g=>{if(!g.done)settle(S,g,prog(S,g).ok)});
  const W=G.reduce((a,g)=>a+(g.w||1),0)||1,ok=G.filter(g=>g.done===1).reduce((a,g)=>a+(g.w||1),0);return {G,perf:ok/W}}
 function offer(S,perf){const car=S.car,B=bd(car),k0=1,c=B.conf,tit=!!(car.end&&(car.end.pos===1||car.end.cup));
  let k=k0*(0.92+0.26*perf+(tit?0.1:0)),yrs=c>=70?3:c>=45?2:1,bon=0.05;if(perf<0.34&&c<35){k=k0*0.85;yrs=1;bon=0.08}
  k=clamp(k,0.6,2.5);return {k,yrs,bon,last:perf<0.34&&c<35,tit}}
 const oV=(car,o)=>salBase(car)*o.k;
 M204.offer=offer;
 function argPow(S,arg){const car=S.car,e=car.end||{},B=bd(car);if(arg==="metas")return (B.bol&&B.bol.perf>=0.67)?0.8:-0.3;if(arg==="titulo")return (e.pos===1||e.cup)?1.1:-0.5;
  if(arg==="proposta")return (e.offers&&e.offers.length)?1.0:-0.8;if(arg==="torcida")return ((carClub(car)||{}).fans||1)>=(B.fans0||1)?0.5:-0.3;return 0}
 function renew(S,how,arg){const car=S.car,B=bd(car),R=B.ren;if(!R||R.done)return "";const P=B.pres.n,pf=B.pres.pf,pow=power(car,B,false);
  if(how==="ok"){R.done=1;B.sal={k:R.o.k,yrs:R.o.yrs,bon:R.o.bon};return "Você assinou: "+money(oV(car,R.o))+" por ano, "+pl(R.o.yrs,"ano","anos")+", bônus de "+Math.round(R.o.bon*100)+"% por meta batida."}
  if(how==="mais"){if(R.mais)return "Você já pediu mais uma vez.";R.mais=1;const s=pow+argPow(S,arg)-(pf==="pao"?0.6:0)+(pf==="amb"&&arg==="titulo"?0.3:0);
   if(s>=(pf==="pac"?0.8:0.6)&&pf!=="pao"){R.o.k*=1.12;return P+": \"Justo. Subo 12%.\" Agora: "+money(oV(car,R.o))+" por ano."}
   if(s>=0.6&&pf==="pao"){R.o.bon+=0.08;return P+": \"Fixo maior eu não dou. Bônus por meta, sim: sobe 8 pontos.\" Bônus agora "+Math.round(R.o.bon*100)+"%."}
   if(s>=0){R.o.bon+=0.05;return P+": \"Fixo não, mas aumento o bônus por meta.\" Bônus agora "+Math.round(R.o.bon*100)+"%."}
   setConf(S,B.conf-3);return P+": \"Não tenho como. A proposta é essa.\" (confiança −3)"}
  if(how==="bonus"){if(R.bon)return "Já trocado.";R.bon=1;R.o.k*=0.9;R.o.bon+=pf==="pao"?0.12:0.08;return P+": \""+(pf==="pao"?"Assim eu gosto.":"Pode ser.")+"\" Fixo "+money(oV(car,R.o))+", bônus "+Math.round(R.o.bon*100)+"% por meta."}
  if(how==="mercado"){if(R.mer)return "Você já testou o mercado.";R.mer=1;const off=(car.end&&car.end.offers)||[];
   if(off.length&&B.conf>=55){R.o.k*=1.15;setConf(S,B.conf-4);return "Você contou que tem proposta do "+off[0].n+". "+P+": \"Não quero te perder.\" Cobriu: "+money(oV(car,R.o))+" por ano. (confiança −4)"}
   setConf(S,B.conf-(off.length?8:10));return off.length?P+": \"Se quiser ir, a porta está aberta.\" A proposta dele fica igual. (confiança −8)":P+": \"Que proposta? Não tem ninguém atrás de você.\" (confiança −10)"}
  return ""}
 M204.renew=renew;
 const _ce=carEnd;carEnd=function(S){const car=S.car;let bol=null;try{if(car&&temBd(car)){bol=boletim(S)}}catch(e){}
  const r=_ce.apply(this,arguments);
  try{if(car&&temBd(car)&&bol){const B=bd(car),y=car.year;
   /* paga o ano: salário + bônus por meta */
   const nOk=bol.G.filter(g=>g.done===1).length,bonus=salNow(car)*(B.sal.bon||0)*nOk;car.wal=(car.wal||0)+bonus;B.paid={y,v:salNow(car)+bonus,b:bonus,n:nOk};
   B.bol={y,perf:bol.perf,G:bol.G.map(g=>({t:g.txt,ok:g.done===1,now:prog(S,g).now}))};B.sal.yrs=Math.max(0,B.sal.yrs-1);
   const e=car.end||{},tit=e.pos===1||e.cup;B.ren=null;
   if(!e.fired&&(B.sal.yrs<=0||tit)){B.ren={o:offer(S,bol.perf),done:0,mid:B.sal.yrs>0};if(B.ren.mid){B.ren.o.yrs=Math.max(B.ren.o.yrs,B.sal.yrs)}}
   B.mt[y]=B.mt[y]||{};B.mt[y].end="open";
   /* eleição a cada 3 anos */
   if(y>=B.pres.ele){const keep=B.conf>=55&&bol.perf>=0.5||Math.random()<0.25;
    if(keep){B.pres.ele=y+3;bibNews(car,B.pres.n+" é reeleito presidente do "+car.me+".")}
    else{const old=B.pres.n,k=(B.pres.k||0)+1,pf=PFK[hsh(car.me+y+k)%6];B.pres={n:presName(car,k),pf,y0:y+1,ele:y+4,k};B.conf=55;B.hist=[];
     bibNews(car,"Eleição no "+car.me+": "+B.pres.n+" ("+PF[pf].toLowerCase()+") vence e substitui "+old+".")}}}}catch(e){try{logE(e)}catch(x){}}
  return r};
 /* coletiva: credibilidade mexe um pouco na confiança; promessa na coletiva vira objetivo */
 if(typeof cvAnswer==="function"){const _ca=cvAnswer;cvAnswer=function(S,M,k){let mv=null;try{const C=M&&M.cv,Q=C&&C.qs[C.i];mv=Q&&Q.A[k]?(cvAns(Q,k)||{}).m:null}catch(e){}
  const c0=S.car&&typeof prCred==="function"?prCred(S).cred:null;const r=_ca.apply(this,arguments);
  try{const car=S.car;if(car&&temBd(car)){const B=bd(car);if(c0!=null){const dc=prCred(S).cred-c0;if(dc)setConf(S,B.conf+dc*0.3)}
   if(mv==="prometer")B.goals.push({id:"cv"+(car.played||0),k:"next",txt:"Promessa na coletiva: vencer o próximo jogo",w:1,y:car.year,done:0,prom:1,any:1})}}catch(e){}
  return r}}
 /* promessa da coletiva: o próximo jogo, qualquer que seja */
 const _cr2=carRec;carRec=function(S,M){const car=S.car;let pend=[];try{if(car&&temBd(car)&&car.bd)pend=car.bd.goals.filter(g=>!g.done&&g.any&&g.y===car.year)}catch(e){}
  const r=_cr2.apply(this,arguments);try{pend.forEach(g=>settle(S,g,M.gf>M.ga||M.win===true))}catch(e){}return r};

 /* trocou de clube: diretoria nova (outro presidente, confiança do zero, sem histórico) */
 if(typeof carJoin==="function"){const _cj=carJoin;carJoin=function(S){const old=S.car&&S.car.me;const r=_cj.apply(this,arguments);try{if(S.car&&S.car.me!==old){const sal=S.car.bd&&S.car.bd.sal;delete S.car.bd;bd(S.car).sal={k:1,yrs:2,bon:0}}}catch(e){}return r}}
 /* verba da janela e teto da folha valem de verdade */
 const _cb=carBuy;carBuy=function(S,src,id){const car=S.car,B=car&&temBd(car)?bd(car):null,y=car&&car.year;
  try{if(B&&B.semref===y&&src!=="free"&&typeof winInfo==="function"&&winInfo(S).open)return "Você combinou com o presidente: sem reforço nesta janela.";
   if(B&&B.verba!=null&&B.vy===y&&src!=="free"){const it=mkList(S,src).find(x=>x.p.id===id);if(it&&B.verba>0&&B.conf<70){const inc=vendasJan(car,B),lim=B.verba*2.5+inc;if((B.spent||0)+it.price>lim)return "O presidente vetou: com essa compra a janela passa de "+money(lim)+" (2,5 vezes a verba de "+money(B.verba)+(inc>0?" mais "+money(inc)+" que entrou de vendas":"")+"). Venda alguém, negocie mais barato ou suba a confiança pra 70."}}}catch(e){}
  const c0=car?car.cash:0,n0=car?squad(S).length:0,r=_cb.apply(this,arguments);
  try{if(B&&squad(S).length>n0){const gasto=Math.max(0,c0-car.cash);B.spent=(B.spent||0)+gasto;
    if(B.verba!=null&&B.vy===y&&B.spent>B.verba+vendasJan(car,B)&&!B.over){B.over=1;setConf(S,B.conf-3);bdNote(car,"O presidente "+B.pres.n+" reclamou: \"Passou da verba que combinamos.\" (confiança −3)")}
    if(B.teto&&B.vy===y&&payroll(S)>B.teto&&!B.overT){B.overT=1;setConf(S,B.conf-3);bdNote(car,"O presidente "+B.pres.n+": \"A folha passou do teto.\" (confiança −3)")}}}catch(e){}
  return r};
 /* dinheiro que entrou desde a reunião (vendas, prêmios) volta pra verba: vendeu, pode reinvestir */
 function vendasJan(car,B){const c0=B.cash0!=null?B.cash0:(B.verba||0)/0.6;return Math.max(0,(car.cash||0)+(B.spent||0)-c0)}
 function bdNote(car,t){try{bibNews(car,t)}catch(e){}try{if(typeof fmsg!=="undefined")fmsg=(fmsg?fmsg+" ":"")+t}catch(e){}}
 /* recado do presidente pelo perfil */
 function msgP(S,M){const car=S.car,B=bd(car),pf=B.pres.pf,pl=car.played||0;if(B.msgAt&&pl-B.msgAt<4)return;let t=null;const P=B.pres.n,win=M.gf>M.ga,lose=M.gf<M.ga;
  if(pf==="vai"&&lose&&typeof isBigM==="function"&&isBigM(M))t="O presidente "+P+" (vaidoso) não engoliu a derrota no jogo grande: \"Esse jogo a gente não podia perder.\"";
  if(pf==="vai"&&win&&typeof isBigM==="function"&&isBigM(M))t="O presidente "+P+" foi ao vestiário: \"Isso é jogo grande. Parabéns.\"";
  if(pf==="for"){const deb=squad(S).find(p=>(p.age||25)<=21&&(p.gp||0)-(p.gp0||0)===1&&S.slots.some(z=>z.p===p));if(deb)t="O presidente "+P+" (formador) gostou de ver "+deb.name+" jogando: \"É isso que eu quero ver.\""}
  if(pf==="pao"&&(car.cash||0)<(car.cash0||0)*0.7&&!B.cashW){B.cashW=car.year;t="O presidente "+P+" (pão-duro) chamou o financeiro: \"O caixa está caindo rápido demais.\""}
  if(pf==="amb"){const pos=standing(S.season).findIndex(r=>r.me)+1;if(pos<=4&&B.top4!==car.year&&pl>=5){B.top4=car.year;t="O presidente "+P+" (ambicioso): \"G4. É aqui que eu quero esse time.\""}}
  if(pf==="tor"){const f=(carClub(car)||{}).fans||1;if(f<(B.fans0||f)*0.95&&B.fanW!==car.year){B.fanW=car.year;t="O presidente "+P+" (torcedor) sentiu a arquibancada: \"A torcida está indo embora. Preciso de vitória.\""}}
  if(pf==="pac"&&lose&&(car.lossRun||0)>=3)t="O presidente "+P+" (paciente) ligou: \"Calma. O projeto é maior que essa fase.\"";
  if(t){B.msgAt=pl;car.note=(car.note||"")+" "+t;try{bibNews(car,t)}catch(e){}}}
 const _cr3=carRec;carRec=function(S,M){const car=S.car;try{if(car&&!car.ol&&!car.ch)car.lossRun=M.gf<M.ga?(car.lossRun||0)+1:0}catch(e){}const r=_cr3.apply(this,arguments);try{if(car&&temBd(car)&&car.bd)msgP(S,M)}catch(e){}return r};
 /* ---------- telas ---------- */
 const bar=c=>`<div style="height:8px;border-radius:6px;background:var(--line,#2C3845);overflow:hidden;margin:4px 0 2px"><div style="height:100%;width:${c}%;background:${c>=70?"#3BB273":c>=45?"#2EE6C4":c>=25?"#9FD8FF":"#E2786B"}"></div></div>`;
 function headH(car){const B=bd(car),m=mood(B.conf);return `<p class="small" style="margin:0"><b>${esc(B.pres.n)}</b>, presidente (${PF[B.pres.pf]}: ${PFD[B.pres.pf]}). Humor: ${m[0]}. Eleição no ano ${B.pres.ele}.</p><p class="small" style="margin:6px 0 0">Confiança da diretoria: <b>${B.conf}</b>/100</p>${bar(B.conf)}`}
 function goalsH(S){const car=S.car,B=bd(car),G=B.goals.filter(g=>g.y===car.year);if(!G.length)return "";
  return `<p class="small" style="margin:8px 0 2px"><b>Objetivos do ano</b></p>`+G.map(g=>{const p=prog(S,g),me=g.k==="liga"&&!g.done&&S.season.tab.find(r=>r.me),T0=S.season,t0=g.done?"":me&&me.w+me.d+me.l===0?"começa na 1ª rodada":g.k==="copa"&&!(T0.cal||[]).some((e,i)=>e.type==="nac"&&e.my)&&T0.ko&&T0.ko.nac&&T0.ko.nac.alive?"começa na 1ª fase":(g.k==="big"||g.k==="base")&&!p.ok&&T0.step===0?"começa no 1º jogo do ano":"",st=g.done===1?"✔":g.done===-1?"✘":p.ok?"no caminho":"abaixo";return `<div class="kv small">${g.prom?"<b>Promessa:</b> ":""}${esc(g.txt.replace(/^Promessa: /,""))} · <span class="muted">${t0?t0:esc(p.now)+" · "+st}</span></div>`}).join("")}
 function mtH(S){const car=S.car,B=bd(car),C=B.cur;if(!C)return "";const ttl=C.k==="pre"?"Reunião de pré-temporada":C.early?"Reunião antecipada com a diretoria":"Reunião do meio do ano";
  const btn=(k,lb,v)=>`<button class="chip" data-act="bdAsk" data-v="${k}${v?":p":""}"${C.used[k]||C.left<=0?" disabled":""}>${lb}</button>`;
  const verbaTxt=C.k==="pre"?`<p class="small" style="margin:6px 0 0">Verba pra janela: ${money(B.verba||0)}, mais o que entrar de vendas (passou disso, ele reclama; passou de 2,5 vezes, ele veta, a não ser que a confiança esteja em 70 ou mais). Teto da folha: ${money(B.teto||payroll(S)*1.15)} por ano.</p>`:"";
  return `<div class="card main bdC"><h3 style="margin:0 0 6px">${ttl}</h3>${headH(car)}${verbaTxt}${goalsH(S)}
   ${C.log.length?`<div style="margin-top:8px">${C.log.map(t=>`<p class="small" style="margin:4px 0">${esc(t)}</p>`).join("")}</div>`:""}
   ${C.pend?`<div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap"><button class="chip" data-act="bdAns" data-v="ok">Aceitar o preço</button><button class="chip" data-act="bdAns" data-v="half">Contraproposta: metade, sem condição</button><button class="chip" data-act="bdAns" data-v="no">Deixar pra lá</button></div>`
    :`<p class="small muted" style="margin:8px 0 4px">${C.left>0?"Você pode fazer "+pl(C.left,"pedido","pedidos")+" nesta reunião. Prometer uma posição melhor ajuda, mas vira objetivo e é cobrado.":"Sem mais pedidos nesta reunião."}</p>
   ${C.left>0?`<div class="row" style="gap:6px;flex-wrap:wrap">${btn("verba","Pedir verba")}${btn("verba","Pedir verba prometendo resultado",1)}${btn("meta","Pedir meta mais baixa")}${btn("estr","Pedir investimento na estrutura")}${btn("prazo","Pedir paciência")}</div>`:""}`}
   <button class="btn alt" data-act="bdEnd" style="margin-top:10px">Encerrar a reunião</button></div>`}
 function bdCardSmall(S){const car=S.car,B=bd(car);return `<div class="card bdC"><h3 style="margin:0 0 6px">Diretoria</h3>${headH(car)}${goalsH(S)}${B.paid?`<p class="small muted" style="margin:6px 0 0">Seu salário: ${money(salNow(car))} por ano (${pl(B.sal.yrs,"ano","anos")} de contrato, bônus de ${Math.round((B.sal.bon||0)*100)}% por meta batida).</p>`:`<p class="small muted" style="margin:6px 0 0">Seu salário: ${money(salNow(car))} por ano.</p>`}</div>`}
 M204.mtH=mtH;
 {const _vh=V.hub;V.hub=function(){let h=_vh.apply(this,arguments);try{if(S&&S.car&&S.season&&htab==="car"&&!S.car.ol&&!S.car.ch&&!temBd(S.car))return nvTop128(h,`<div class="card bdC"><h3 style="margin:0 0 6px">Você é o dono</h3><p class="small" style="margin:0">Sem presidente, sem veto e sem demissão: compra, venda e obra são decisão sua. O risco também: dois fins de ano seguidos no vermelho e o clube é vendido pra pagar a dívida.</p></div>`);if(!S||!S.car||!temBd(S.car)||S.car.job||!S.season)return h;const car=S.car,B=bd(car);
   if(htab==="jogo"&&B.cur)h=nvTop128(h,mtH(S));else if(htab==="car")h=nvTop128(h,bdCardSmall(S))}catch(e){try{logE(e)}catch(x){}}return h}}
 {const _ca=clubAct;clubAct=function(a,v,b){if(!S||!S.car||!["bdAsk","bdAns","bdEnd","bdRen"].includes(a))return _ca.apply(this,arguments);
  if(a==="bdAsk"){const [k,p]=String(v).split(":");fmsg=ask(S,k,p==="p")}
  if(a==="bdAns")fmsg=answer(S,v);if(a==="bdEnd"){closeMt(S);fmsg="Reunião encerrada."}
  if(a==="bdRen"){const [how,arg]=String(v).split(":");fmsg=renew(S,how,arg)}
  if(typeof save==="function")save();render();return true}}
 /* fechamento no fim do ano */
 {const _vf=V.cfim;V.cfim=function(){let h=_vf.apply(this,arguments);try{const car=S&&S.car;if(!car||!temBd(car)||!car.bd||!car.bd.bol||car.bd.bol.y!==car.year||(car.end&&car.end.fired))return h;const B=car.bd,R=B.ren,o=R?R.o:null,e=car.end||{};
   const args=[["metas","metas batidas"],["titulo","título"],["proposta","proposta de outro clube"],["torcida","torcida"]];
   const c=`<div class="card main bdC"><h3 style="margin:0 0 6px">Fechamento do ano com a diretoria</h3>${headH(car)}
    <p class="small" style="margin:8px 0 2px"><b>Boletim</b> (${Math.round(B.bol.perf*100)}% das metas)</p>${B.bol.G.map(g=>`<div class="kv small">${g.ok?"✔":"✘"} ${esc(g.t)} <span class="muted">· ${esc(g.now)}</span></div>`).join("")}
    <p class="small" style="margin:8px 0 0">Bônus do contrato por metas: ${money(B.paid.b||0)} (${B.paid.n} meta${B.paid.n===1?"":"s"}), já no seu bolso.</p>
    ${!R?`<p class="small" style="margin:10px 0 4px">Seu contrato segue: ${money(salNow(car))} por ano, mais ${pl(B.sal.yrs,"ano","anos")}. A renovação vem no fim do contrato (ou antes, com título).</p>`:`<p style="margin:10px 0 4px"><b>${o.last?"Proposta: último ano pra provar":R.mid?"Título: ele quer renovar antes do fim":"Proposta de renovação"}</b>: ${money(oV(car,o))} por ano, ${pl(o.yrs,"ano","anos")}, bônus de ${Math.round(o.bon*100)}% por meta batida.</p>
    ${R.done?`<p class="small planst">Contrato assinado.</p>`:`<div class="row" style="gap:6px;flex-wrap:wrap"><button class="chip" data-act="bdRen" data-v="ok">Assinar</button>${R.mais?"":args.map(([k,l])=>`<button class="chip" data-act="bdRen" data-v="mais:${k}">Pedir mais (${l})</button>`).join("")}${R.bon?"":`<button class="chip" data-act="bdRen" data-v="bonus">Trocar fixo por bônus</button>`}${R.mer?"":`<button class="chip" data-act="bdRen" data-v="mercado">Testar o mercado</button>`}</div>`}`}</div>`;
   const k=h.indexOf('<div class="card');h=k>=0?h.slice(0,k)+c+h.slice(k):c+h}catch(e){try{logE(e)}catch(x){}}return h}}
 /* assinatura automática se ele seguir sem assinar */
 const _cs2=carSeason;carSeason=function(S){try{const B=S.car&&S.car.bd;if(B&&B.ren&&!B.ren.done){B.ren.done=1;B.sal={k:B.ren.o.k,yrs:B.ren.o.yrs,bon:B.ren.o.bon}}}catch(e){}return _cs2.apply(this,arguments)};
})();
